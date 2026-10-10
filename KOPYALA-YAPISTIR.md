# Lessogro v40 — Eksiksiz dosya kodları

v39 üzerine studio-service.js dosyasını ekleyin; app.js, index.html ve sw.js dosyalarını bütünüyle değiştirin. Yönetici SQL ayrı teslim edilmiştir; web yayınına koymayın. SQL Editor adımı ve kurulum: STUDYO-YETKI-KILAVUZU.md.

## studio-service.js

```javascript
/* Lessogro v40: İçerik Stüdyosu için sunucuda denetlenen erişim ve gönderiler. */
(() => {
    'use strict';

    const ACCESS_TTL = 10000, PAGE_SIZE = 100;
    const EMPTY = Object.freeze({ approved: false, userId: null, username: null });
    const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    let version = 0, accessState = EMPTY, checkedAt = 0, accessJob = null;

    const problem = (code, message) => Object.assign(new Error(message), { code });
    const unavailable = () => problem('STUDIO_UNAVAILABLE', 'Stüdyo bağlantısı doğrulanamadı. Biraz sonra yeniden dene.');
    const changed = () => problem('AUTH_CHANGED', 'Hesap değişti. İşlemi kendi hesabından yeniden başlat.');
    const restricted = () => problem('CREATOR_REQUIRED', 'Bu hesap için içerik üreticisi onayı bulunmuyor.');
    const badPost = () => problem('POST_INVALID', 'Gönderi bilgileri kabul edilmedi. Ders, metin ve dosyaları kontrol et.');

    function announce(reason = 'resolved') {
        window.dispatchEvent(new CustomEvent('lessogro:studio-access', { detail: { ...accessState, reason } }));
    }
    // Rol localStorage'a yazılmaz. Oturum değiştiğinde bekleyen eski yanıtlar da geçersizleşir.
    function clear() {
        ++version;
        accessState = EMPTY;
        checkedAt = 0;
        accessJob = null;
        announce('clear');
    }
    function assertVersion(expected) {
        if (expected !== version) throw changed();
    }
    async function client() {
        try {
            if (!window.SupabaseLeague?.getClient) throw unavailable();
            return await SupabaseLeague.getClient();
        } catch { throw unavailable(); }
    }
    function acceptAccess(value, expected) {
        assertVersion(expected);
        accessState = Object.freeze(value);
        checkedAt = Date.now();
        announce();
        return { ...accessState };
    }
    function translate(error) {
        if (['AUTH_CHANGED', 'STUDIO_UNAVAILABLE', 'CREATOR_REQUIRED', 'POST_INVALID', 'AUTH_REQUIRED'].includes(error?.code)) return error;
        const message = String(error?.message || '');
        if (/CREATOR_NOT_APPROVED|CREATOR_REQUIRED|CREATOR_DENIED|NOT_CREATOR/i.test(message)) return restricted();
        if (/AUTH_REQUIRED|JWT expired|invalid JWT/i.test(message)) return problem('AUTH_REQUIRED', 'İçerik paylaşmak için hesabına yeniden giriş yap.');
        if (/REQUEST_CONFLICT/i.test(message)) return problem('POST_INVALID', 'Gönderi isteğinin içeriği değişti. Formu yeniden gönder.');
        if (/INVALID_POST|INVALID_COURSE|INVALID_TEXT|INVALID_CONTENT_LENGTH|INVALID_REQUEST_ID|INVALID_IMAGE|INVALID_AUDIO|INVALID_MUSIC|INVALID_CLIENT|INVALID_ID/i.test(message)) return badPost();
        return unavailable();
    }

    async function access({ force = false } = {}) {
        if (!force && checkedAt && Date.now() - checkedAt < ACCESS_TTL) return { ...accessState };
        if (accessJob) return accessJob;
        const expected = version;
        const job = (async () => {
            try {
                const c = await client();
                assertVersion(expected);
                // getUser() doğrulamayı Auth sunucusunda yapar; cihazdaki profil erişim kanıtı değildir.
                const result = await c.auth.getUser();
                assertVersion(expected);
                const user = result.data?.user;
                if (result.error) {
                    if (result.error.name === 'AuthSessionMissingError' || result.error.status === 401 || result.error.status === 403) {
                        return acceptAccess({ ...EMPTY }, expected);
                    }
                    throw unavailable();
                }
                if (!user?.id || user.is_anonymous) return acceptAccess({ ...EMPTY }, expected);
                const response = await c.rpc('lessogro_creator_status');
                assertVersion(expected);
                if (response.error) throw response.error;
                const data = response.data;
                const approved = data?.approved === true && data.user_id === user.id &&
                    UUID.test(user.id) && /^[a-z0-9_]{3,20}$/.test(String(data.username || ''));
                return acceptAccess({ approved, userId: user.id, username: approved ? data.username : null }, expected);
            } catch (error) {
                if (version === expected) {
                    accessState = EMPTY;
                    checkedAt = 0;
                    announce();
                }
                throw translate(error);
            }
        })();
        accessJob = job;
        try { return await job; }
        finally { if (accessJob === job) accessJob = null; }
    }

    function validId(value) {
        const id = typeof value === 'number' ? value : typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : NaN;
        if (!Number.isSafeInteger(id) || id <= 1e11) throw badPost();
        return id;
    }
    function newClientId() {
        const secure = window.crypto;
        if (typeof secure?.randomUUID === 'function') return secure.randomUUID();
        if (typeof secure?.getRandomValues !== 'function') throw unavailable();
        const bytes = secure.getRandomValues(new Uint8Array(16));
        bytes[6] = (bytes[6] & 15) | 64;
        bytes[8] = (bytes[8] & 63) | 128;
        const value = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
        return `${value.slice(0, 8)}-${value.slice(8, 12)}-${value.slice(12, 16)}-${value.slice(16, 20)}-${value.slice(20)}`;
    }
    function rowToNote(row) {
        if (!row || !UUID.test(String(row.owner_id || '')) || !/^[a-z0-9_]{3,20}$/.test(String(row.author || '')) ||
            typeof row.course !== 'string' || !row.course.trim() || typeof row.text !== 'string') throw badPost();
        const id = validId(row.id);
        return {
            id, ownerId: row.owner_id, author: row.author, course: row.course, text: row.text,
            img: typeof row.img === 'string' ? row.img : null,
            customAudio: typeof row.custom_audio === 'string' ? row.custom_audio : null,
            musicIndex: Number.isInteger(row.music_index) ? row.music_index : null,
            audioSeed: id, fakeLikes: 0, comments: [], cloudBacked: true,
            createdAt: typeof row.created_at === 'string' ? row.created_at : null
        };
    }

    async function approvedContext() {
        const state = await access({ force: true });
        if (!state.approved || !state.userId) throw restricted();
        return { ...state, version };
    }
    function assertContext(context) {
        assertVersion(context.version);
        if (!accessState.approved || accessState.userId !== context.userId) throw changed();
    }
    async function publish({ clientId, course, text, img = null, customAudio = null, musicIndex = null } = {}) {
        const context = await approvedContext();
        course = String(course || '').trim();
        text = String(text || '').trim();
        if (!UUID.test(String(clientId || '')) || !course || course.length > 128 || text.length < 10 || text.length > 400 ||
            (img != null && (typeof img !== 'string' || img.length > 900000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(img))) ||
            (customAudio != null && (typeof customAudio !== 'string' || customAudio.length > 2100000 || !/^data:audio\/(?:mpeg|mp3|mp4|ogg|wav|x-wav|webm|aac|x-m4a|m4a|flac);base64,[A-Za-z0-9+/]+={0,2}$/.test(customAudio))) ||
            (musicIndex != null && (!Number.isInteger(musicIndex) || musicIndex < 0 || musicIndex > 54))) throw badPost();
        try {
            const c = await client();
            assertContext(context);
            const result = await c.rpc('lessogro_publish_post', {
                p_client_id: clientId, p_course: course, p_text: text,
                p_image: img, p_audio: customAudio, p_music_index: musicIndex
            });
            assertContext(context);
            if (result.error) throw result.error;
            const note = rowToNote(result.data);
            if (note.ownerId !== context.userId || note.author !== context.username) throw changed();
            return note;
        } catch (error) { throw translate(error); }
    }

    // Her sayfa bir öncekinin son kimliğinden devam eder; mevcut yerel veriye dokunmaz.
    async function list() {
        try {
            const c = await client(), rows = [], ids = new Set();
            let before = null;
            for (;;) {
                const result = await c.rpc('lessogro_list_posts', { p_before: before });
                if (result.error) throw result.error;
                if (!Array.isArray(result.data) || result.data.length > PAGE_SIZE) throw unavailable();
                let last = before;
                for (const row of result.data) {
                    const note = rowToNote(row);
                    if ((last != null && note.id >= last) || ids.has(note.id)) throw unavailable();
                    ids.add(note.id);
                    rows.push(note);
                    last = note.id;
                }
                if (result.data.length < PAGE_SIZE) return rows;
                const next = validId(result.data[result.data.length - 1].id);
                if (before != null && next >= before) throw unavailable();
                before = next;
            }
        } catch (error) { throw translate(error); }
    }
    async function remove(value) {
        const id = validId(value), context = await approvedContext();
        try {
            const c = await client();
            assertContext(context);
            const result = await c.rpc('lessogro_delete_post', { p_id: id });
            assertContext(context);
            if (result.error) throw result.error;
            if (typeof result.data !== 'boolean') throw unavailable();
            return result.data;
        } catch (error) { throw translate(error); }
    }
    function canOwn(note) {
        return note?.cloudBacked === true && !!accessState.approved && !!accessState.userId && note.ownerId === accessState.userId;
    }

    window.addEventListener('lessogro:cloud-auth', clear);
    window.addEventListener('lessogro:account-ready', clear);
    window.addEventListener('lessogro:session-changed', clear);
    window.addEventListener('storage', event => {
        if (!event.key || event.key === 'Lessogro_SupabaseAuth_v1' || event.key === 'lessogroSession') clear();
    });
    window.LessogroStudio = Object.freeze({ access, publish, list, remove, canOwn, clear, newClientId,
        snapshot: () => ({ ...accessState }) });
})();
```

## app.js

```javascript
/* Lessogro v40 — Supabase onaylı İçerik Stüdyosu; mevcut akış ve testler korunur.
   HTML'deki mevcut onclick isimleri korunmuştur. */

// ---------- Yardımcılar ----------
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const load = (k, fb) => { try { const v = JSON.parse(StudyStorage.getItem(k)); return v == null ? fb : v; } catch { return fb; } };
// Açılış, seri ve arka plan kayıtları kullanıcıya depolama hatası yağdırmaz.
const store = (k, v) => StudyStorage.setItem(k, JSON.stringify(v));
const shuffle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

function showToast(msg, icon) {
    const t = $('toast');
    if (!t) return;
    t.textContent = '';
    if (icon && window.Ico) { const w = document.createElement('span'); w.className = 'toast-ico'; w.innerHTML = Ico.html(icon, 16); t.appendChild(w); }
    t.appendChild(document.createTextNode(msg));
    t.setAttribute('aria-live', 'polite');
    t.classList.add('active');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove('active'), 2600);
}

// Basit onay penceresi (alert/confirm yerine)
function askConfirm(title, msg, onYes) {
    const wrap = document.createElement('div');
    wrap.className = 'ask-overlay';
    wrap.innerHTML = `<div class="ask-box" role="dialog" aria-modal="true">
        <h4>${esc(title)}</h4><p>${esc(msg)}</p>
        <div class="ask-actions">
            <button class="ask-no">Vazgeç</button>
            <button class="ask-yes">Evet</button>
        </div></div>`;
    document.body.appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add('active'));
    const close = () => { wrap.classList.remove('active'); setTimeout(() => wrap.remove(), 200); };
    wrap.querySelector('.ask-no').onclick = close;
    wrap.querySelector('.ask-yes').onclick = () => { close(); onYes(); };
    wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
}

// ---------- GÖRSEL MOTORU ----------
// Konuya özel Wikimedia/Unsplash kaynakları; kullanıcı fotoğrafları da korunur.
const POOL_ALIAS = { "Uzay": "Astronomi" };
const GRADIENTS = {
    "Tarih":      "linear-gradient(135deg, #2a1b14 0%, #0a0503 100%)",
    "Coğrafya":   "linear-gradient(135deg, #10252b 0%, #030a0d 100%)",
    "Astronomi":  "linear-gradient(135deg, #0d0826 0%, #010008 100%)",
    "Uzay":       "linear-gradient(135deg, #0d0826 0%, #010008 100%)",
    "Biyoloji":   "linear-gradient(135deg, #082415 0%, #010d06 100%)",
    "Sanat":      "linear-gradient(135deg, #2b1124 0%, #0c0209 100%)",
    "Edebiyat":   "linear-gradient(135deg, #241c14 0%, #0a0704 100%)",
    "İngilizce":  "linear-gradient(135deg, #183c4d 0%, #061420 100%)",
    "Psikoloji":  "linear-gradient(135deg, #181928 0%, #05060d 100%)",
    "Felsefe":    "linear-gradient(135deg, #1a1420 0%, #060309 100%)",
    "Fizik":      "linear-gradient(135deg, #0a1a2b 0%, #02060d 100%)",
    "Kimya":      "linear-gradient(135deg, #0a2420 0%, #020d0b 100%)",
    "Matematik":  "linear-gradient(135deg, #141a2b 0%, #04060d 100%)",
    "Tıp":        "linear-gradient(135deg, #0d2233 0%, #02080d 100%)",
    "Müzik":      "linear-gradient(135deg, #22132b 0%, #08030c 100%)",
    "Vatandaşlık":"linear-gradient(135deg, #1d1410 0%, #070403 100%)",
    "Müzecilik":  "linear-gradient(135deg, #1f1a10 0%, #080603 100%)",
    "Teknoloji":  "linear-gradient(135deg, #101c26 0%, #03070a 100%)",
    "Mimari":     "linear-gradient(135deg, #1b1b1b 0%, #060606 100%)",
    "Genel":      "linear-gradient(135deg, #161616 0%, #080808 100%)"
};
const gradientFor = course => GRADIENTS[course] || GRADIENTS[POOL_ALIAS[course]] || GRADIENTS["Genel"];
function attachImageFallback(imgEl, note) {
    StudyPhotos.mount(imgEl,note,{
        lazy:imgEl.loading!=='eager',quiz:!!note.isQuiz,
        credit:imgEl.closest('.reel-item').querySelector('.photo-credit')
    });
}

// ---------- MÜZİK ----------
// Parçalar tarayıcıda (Web Audio) üretilir: internet adresi yok, telif sorunu yok, çevrimdışı çalışır.
// İlk 15 parça eski sürümle AYNI SIRADA kalır (kullanıcı gönderilerindeki musicIndex bozulmasın);
// yeni parçalar sona eklenir. Toplam 55 parça.
const SCALES = {
    major:  [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], dorian: [0, 2, 3, 5, 7, 9, 10],
    lydian: [0, 2, 4, 6, 7, 9, 11], mixo:  [0, 2, 4, 5, 7, 9, 10], phryg:  [0, 1, 3, 5, 7, 8, 10]
};
const SYNTH_ARTIST = 'Lessogro Stüdyo', SYNTH_LICENSE = 'Özgün (üretken)';
const MUSIC_LIBRARY = [
    { mood: 'calm',    style: 'pad',   title: 'Sabah Işığı',      root: 48, scale: 'major',  bpm: 68, prog: [0, 4, 5, 3], crackle: true },
    { mood: 'calm',    style: 'pad',   title: 'Eski Kütüphane',   root: 50, scale: 'dorian', bpm: 62, prog: [0, 3, 0, 4], crackle: true },
    { mood: 'calm',    style: 'pad',   title: 'Yağmurlu Pencere', root: 45, scale: 'minor',  bpm: 58, prog: [0, 5, 3, 4], crackle: true },
    { mood: 'calm',    style: 'pad',   title: 'Müze Salonu',      root: 53, scale: 'lydian', bpm: 66, prog: [0, 1, 0, 4], crackle: true },
    { mood: 'ambient', style: 'drone', title: 'Yıldız Tozu',      root: 43, scale: 'lydian', bpm: 50, prog: [0, 3, 4, 0] },
    { mood: 'ambient', style: 'drone', title: 'Derin Uzay',       root: 38, scale: 'minor',  bpm: 46, prog: [0, 5, 2, 6] },
    { mood: 'ambient', style: 'drone', title: 'Kutup Işıkları',   root: 40, scale: 'dorian', bpm: 54, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Kristal Mağara',   root: 47, scale: 'mixo',   bpm: 52, prog: [0, 6, 3, 4] },
    { mood: 'lofi',    style: 'lofi',  title: 'Gece Çalışması',   root: 48, scale: 'minor',  bpm: 78, prog: [0, 5, 2, 6], crackle: true },
    { mood: 'lofi',    style: 'lofi',  title: 'Kahve Molası',     root: 50, scale: 'dorian', bpm: 84, prog: [0, 3, 6, 3], crackle: true },
    { mood: 'lofi',    style: 'lofi',  title: 'Ders Arası',       root: 53, scale: 'major',  bpm: 88, prog: [0, 5, 3, 4], crackle: true },
    { mood: 'lofi',    style: 'lofi',  title: 'Son Tekrar',       root: 46, scale: 'minor',  bpm: 72, prog: [0, 3, 5, 4], crackle: true },
    { mood: 'chill',   style: 'arp',   title: 'Odak Akışı',       root: 52, scale: 'major',  bpm: 96, prog: [0, 4, 5, 3] },
    { mood: 'chill',   style: 'arp',   title: 'Sınav Öncesi',     root: 55, scale: 'mixo',   bpm: 100, prog: [0, 3, 4, 0] },
    { mood: 'chill',   style: 'arp',   title: 'Mola Zamanı',      root: 48, scale: 'lydian', bpm: 92, prog: [0, 1, 4, 3] },
    // ---- yeni parçalar ----
    { mood: 'calm', style: 'pad', title: 'Gün Batımı Pianosu', root: 53, scale: 'lydian', bpm: 70, prog: [0, 2, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Çay Saati', root: 48, scale: 'mixo', bpm: 62, prog: [0, 2, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Kitap Kokusu', root: 45, scale: 'mixo', bpm: 61, prog: [0, 1, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Sessiz Sokak', root: 45, scale: 'lydian', bpm: 60, prog: [0, 5, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Pencere Kenarı', root: 55, scale: 'mixo', bpm: 57, prog: [0, 5, 1, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Eski Plak', root: 55, scale: 'lydian', bpm: 61, prog: [0, 1, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Bahçe Sabahı', root: 45, scale: 'major', bpm: 58, prog: [0, 2, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Mum Işığı', root: 55, scale: 'major', bpm: 63, prog: [0, 3, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Kar Yağarken', root: 53, scale: 'major', bpm: 66, prog: [0, 1, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Akşam Çayı', root: 48, scale: 'mixo', bpm: 72, prog: [0, 3, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'ambient', style: 'drone', title: 'Gece Gökyüzü', root: 38, scale: 'dorian', bpm: 44, prog: [0, 6, 3, 4] },
    { mood: 'ambient', style: 'drone', title: 'Nebula', root: 47, scale: 'mixo', bpm: 50, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Sonsuzluk', root: 40, scale: 'lydian', bpm: 49, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Okyanus Dibi', root: 38, scale: 'phryg', bpm: 44, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Uzay İstasyonu', root: 38, scale: 'phryg', bpm: 50, prog: [0, 3, 4, 0] },
    { mood: 'ambient', style: 'drone', title: 'Aurora', root: 38, scale: 'dorian', bpm: 45, prog: [0, 6, 3, 4] },
    { mood: 'ambient', style: 'drone', title: 'Zaman Akışı', root: 38, scale: 'lydian', bpm: 47, prog: [0, 5, 2, 6] },
    { mood: 'ambient', style: 'drone', title: 'Işık Yılı', root: 45, scale: 'mixo', bpm: 55, prog: [0, 6, 3, 4] },
    { mood: 'ambient', style: 'drone', title: 'Kozmik Rüzgâr', root: 40, scale: 'mixo', bpm: 53, prog: [0, 3, 4, 0] },
    { mood: 'ambient', style: 'drone', title: 'Derin Mavi', root: 43, scale: 'dorian', bpm: 45, prog: [0, 4, 3, 5] },
    { mood: 'lofi', style: 'lofi', title: 'Sabaha Karşı', root: 46, scale: 'major', bpm: 85, prog: [0, 5, 2, 6], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Tramvay Sesi', root: 46, scale: 'dorian', bpm: 75, prog: [0, 3, 6, 3], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Yağmur ve Kahve', root: 48, scale: 'minor', bpm: 87, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Kütüphane Köşesi', root: 48, scale: 'dorian', bpm: 88, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Gece Otobüsü', root: 46, scale: 'dorian', bpm: 84, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Neon Sokak', root: 46, scale: 'mixo', bpm: 78, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Pazar Tembelliği', root: 46, scale: 'major', bpm: 81, prog: [1, 4, 0, 0], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Rafta Kalan', root: 46, scale: 'dorian', bpm: 84, prog: [0, 3, 6, 3], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Soğuk Çay', root: 53, scale: 'minor', bpm: 78, prog: [0, 3, 6, 3], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Metro Hattı', root: 50, scale: 'major', bpm: 82, prog: [0, 5, 2, 6], wave: 'triangle', crackle: true },
    { mood: 'chill', style: 'arp', title: 'Yeni Sayfa', root: 48, scale: 'dorian', bpm: 92, prog: [0, 4, 5, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Odak Modu', root: 48, scale: 'mixo', bpm: 97, prog: [0, 2, 4, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Güne Başla', root: 52, scale: 'lydian', bpm: 104, prog: [0, 1, 4, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Hafif Rüzgâr', root: 57, scale: 'dorian', bpm: 94, prog: [0, 2, 4, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Mavi Saat', root: 52, scale: 'mixo', bpm: 99, prog: [0, 3, 4, 0], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Parlak Fikir', root: 52, scale: 'mixo', bpm: 95, prog: [0, 3, 4, 0], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Son Düzlük', root: 57, scale: 'dorian', bpm: 92, prog: [0, 5, 3, 4], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Akış Hali', root: 48, scale: 'major', bpm: 93, prog: [0, 4, 5, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Temiz Zihin', root: 55, scale: 'lydian', bpm: 102, prog: [0, 3, 4, 0], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Berrak Gün', root: 55, scale: 'dorian', bpm: 105, prog: [0, 2, 4, 3], wave: 'triangle' }
].map((m, i) => Object.assign(m, { synth: true, key: 'syn' + i, seed: 7001 + i * 131, artist: SYNTH_ARTIST, license: SYNTH_LICENSE }));

// Dersin ruh hali: ana mood + yan moodlar (çeşitlilik için karışık çalınır)
const COURSE_MOOD = {
    'Tarih': ['calm', 'ambient'], 'Edebiyat': ['calm', 'lofi'], 'Felsefe': ['calm', 'ambient'], 'Sanat': ['calm', 'chill'], 'Müzecilik': ['calm', 'ambient'],
    'Astronomi': ['ambient', 'chill'], 'Uzay': ['ambient', 'chill'], 'Fizik': ['ambient', 'chill'], 'Matematik': ['chill', 'ambient'],
    'Coğrafya': ['chill', 'ambient'], 'Teknoloji': ['chill', 'lofi'], 'Mimari': ['calm', 'chill'], 'Müzik': ['calm', 'chill'],
    'Biyoloji': ['lofi', 'chill'], 'Kimya': ['lofi', 'chill'], 'Tıp': ['lofi', 'calm'], 'Psikoloji': ['lofi', 'calm'], 'Vatandaşlık': ['lofi', 'chill'],
    'İngilizce': ['chill', 'lofi']
};

// Son çalınan parçalar: aynı parça (veya son 6 parçadan biri) tekrar gelmesin.
const recentTracks = [];
const RECENT_MAX = 6;
let trackCounter = 0;
function rememberTrack(t) {
    recentTracks.push(t.key);
    while (recentTracks.length > RECENT_MAX) recentTracks.shift();
}
// Her KART için bir kez seçilir ve karta yazılır (note.trackKey). Böylece kart geri gelince aynı parça çalar,
// ama yeni bir karta geçince HER ZAMAN farklı parça seçilir.
function pickTrack(course, seed) {
    const moods = COURSE_MOOD[course] || ['chill', 'lofi'];
    // %70 ana mood, %30 yan mood
    const n = Math.abs(Number(seed) || 0) + (++trackCounter) * 7919;
    let h = Math.imul(n ^ (n >>> 5), 2654435761) >>> 0;
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    const mood = ((h & 0xff) / 255 < 0.7) ? moods[0] : (moods[1] || moods[0]);
    let list = MUSIC_LIBRARY.filter(m => m.mood === mood && !recentTracks.includes(m.key));
    if (!list.length) list = MUSIC_LIBRARY.filter(m => !recentTracks.includes(m.key));
    if (!list.length) list = MUSIC_LIBRARY;
    const t = list[(h >>> 8) % list.length];
    rememberTrack(t);
    return t;
}

// ---------- Veri & Durum ----------
const DB_KEY = 'Lessogro_DB_v3', LIKES_KEY = 'Lessogro_Likes_v3', SAVES_KEY = 'Lessogro_Saves_v3';
const USERS_KEY = 'Lessogro_Users_v3', STREAK_KEY = 'Lessogro_Streak_v3', SESSION_KEY = 'lessogroSession';
const QUIZ_KEY = 'Lessogro_Quiz_v3';
const DATA_VERSION = (typeof FACTS_VERSION !== 'undefined' ? FACTS_VERSION : 3);
const MAX_REELS = 12;
const STREAK_GOAL = 5;

let registeredUsers = load(USERS_KEY, []);
let currentUser = StudyStorage.getItem(SESSION_KEY);
// Her hesabın beğeni / kayıt / seri / test verisi KENDİ anahtarında tutulur (anahtar::kullanici)
const userKey = k => k + '::' + currentUser;
const loadUser = (k, fb) => currentUser ? load(userKey(k), fb) : fb;
const saveUser = (k, v) => currentUser ? store(userKey(k), v) : true;
let likedNoteIds = [];
let savedNoteIds = [];
let isLoginMode = false;
let cloudNeedsUsername = false;
let currentCommentNoteId = null;
let currentCategory = window.StudyPreferences?.get().feedCourse || 'all';
let renderedNotes = {};
let uidCounter = 0;
let modalUid = null;
let cardCounter = 0;
let activeUid = null;

// ---------- Veritabanı: sürümleme + kalıcı kimlikler ----------
let defaultComments = new Map();
function buildDatabase() {
    const source = StudyBank.facts;
    const compliments = [
        "Sınavda kesin çıkar, kaydettim.", "Gerçekten harika bir bilgi.", "Bunu bilmiyordum, aydınlandım!",
        "Daha fazla içerik gelsin lütfen.", "Kpss için çok iyi not.", "Efsane bir detaymış.",
        "Hemen favorilere ekledim.", "Bugün de yeni bir şey öğrendik."
    ];
    return source.map((base, i) => ({
        id: base.id,                       // KALICI kimlik: beğeni/kayıt verisi güncellemede kaybolmaz
        contentKey: base.key, topic: base.topic, visual: base.visual, source: base.source || null,
        ...(base.language === 'en' ? { language:base.language, level:base.level, unit:base.unit,
            unitTitle:base.unitTitle, example:base.example, translation:base.translation,
            explanation:base.explanation } : {}),
        bg: base.bg, originalUrl: base.originalUrl || null, videoUrl: base.videoUrl || null,
        course: base.course,
        text: base.text,
        author: base.author,
        img: base.img || null,
        gradient: gradientFor(base.course),
        audioSeed: base.id,
        fakeLikes: ((10000 + i) * 2654435761) % 9500 + 50,   // sabit (her açılışta değişmez)
        comments: (i % 5 === 3) ? [{ user: 'user_' + ((i * 7919) % 9999), text: compliments[i % compliments.length] }] : []
    }));
}

// Hazır ders metinleri, URL'ler ve şemalar JS dosyalarında durur; localStorage'a kopyalanmaz.
// Aynı anahtardaki eski büyük kayıt küçük kayıtla değiştirilir: çift kopya/quota gerektirmez.
function compactDatabase(items) {
    const posts=items.filter(n=>n && n.id>1e11 && !n.cloudBacked);
    const comments={};
    for(const note of items) {
        // Bulut medyasını cihaz kaydında çoğaltma; cihazdaki mevcut yorumları koru.
        if(note.cloudBacked && Array.isArray(note.comments) && note.comments.length) {
            comments[note.id]=note.comments;continue;
        }
        if(!defaultComments.has(note.id) || !Array.isArray(note.comments))continue;
        if(JSON.stringify(note.comments)!==defaultComments.get(note.id))comments[note.id]=note.comments;
    }
    return {format:'user-data-v1',v:DATA_VERSION,posts,comments};
}
function loadDatabase() {
    const raw=load(DB_KEY,null),fresh=buildDatabase();
    defaultComments=new Map(fresh.map(n=>[n.id,JSON.stringify(n.comments)]));
    const old=Array.isArray(raw?.items)?raw.items:Array.isArray(raw)?raw:[];
    const compact=raw?.format==='user-data-v1';
    const posts=(compact && Array.isArray(raw.posts)?raw.posts:old.filter(n=>n && n.id>1e11));
    const comments=compact && raw.comments && typeof raw.comments==='object'?raw.comments:{};
    if(!compact)for(const note of old)if(note && Array.isArray(note.comments))comments[note.id]=note.comments;
    for(const note of fresh)if(Array.isArray(comments[note.id]))note.comments=comments[note.id];
    const merged=fresh.concat(posts);
    if(raw && !compact)store(DB_KEY,compactDatabase(merged));
    return merged;
}
let notesDatabase = loadDatabase();
const saveDB = (notify=true) => {
    const saved=store(DB_KEY,compactDatabase(notesDatabase));
    if(!saved && notify)showToast(StudyStorage.issue==='quota'
        ? 'Tarayıcının site kayıt sınırına ulaşıldı. Bu değişiklik yalnız bu oturumda tutuluyor.'
        : 'Tarayıcı kalıcı kayda izin vermiyor. Bu değişiklik yalnız bu oturumda tutuluyor.');
    return saved;
};

// ---------- Günlük seri (yerel saat dilimine göre) ----------
const dateStr = (d = new Date()) => {
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;   // UTC değil, YEREL gün
};
const newStreak = () => ({ count: 1, lastDate: '', viewed: [], day: dateStr() });
function normStreak(x) {
    const st = (x && typeof x === 'object') ? x : {};
    if (typeof st.count !== 'number') st.count = 1;
    if (typeof st.lastDate !== 'string') st.lastDate = '';
    if (!Array.isArray(st.viewed)) st.viewed = [];
    st.day = st.day || dateStr();
    return st;
}
let streak = newStreak();

function refreshStreakUI() {
    if ($('streak-count')) $('streak-count').textContent = streak.count;
    if ($('stat-streak')) $('stat-streak').innerHTML = Ico.html('flame', 20, 'ico-flame') + '<span>' + streak.count + '</span>';
}

// Sadece GERÇEKTEN görüntülenen kart sayılır (sekme/filtre değişimi saymaz)
function markCardViewed(noteId) {
    const today = dateStr();
    const yesterday = dateStr(new Date(Date.now() - 86400000));
    if (streak.day !== today) {
        streak.day = today;
        streak.viewed = [];
        if (streak.lastDate && streak.lastDate !== yesterday) streak.count = 0;  // araya gün girdi
    }
    if (streak.viewed.includes(noteId)) return;
    streak.viewed.push(noteId);

    if (streak.viewed.length >= STREAK_GOAL && streak.lastDate !== today) {
        streak.count = (streak.lastDate === yesterday) ? streak.count + 1 : 1;
        streak.lastDate = today;
        showToast(`Günlük serin arttı: ${streak.count} gün!`, 'flame');
    }
    saveUser(STREAK_KEY, streak);
    refreshStreakUI();
}

// ---------- Filtreleme / akış ----------
// Konu geçmişi StudyBank tarafından hesap bazında, yenilemeler arasında tutulur.

const matchesFeedCourse = course => currentCategory === 'all'
    || StudyBank.normalize(course) === StudyBank.normalize(currentCategory);
function getFilteredPool() {
    if (currentCategory === 'all') return notesDatabase;
    // Yalnız gerçek ders etiketi; başlık/metin üzerinden tahmin yapılmaz.
    return notesDatabase.filter(n => matchesFeedCourse(n.course || ''));
}

function nextOrderedNote(pool) {
    return StudyBank.take('feed', pool, 1, currentUser)[0];
}

function getNextNote() {
    cardCounter++;
    if (cardCounter % 6 === 0) {
        const q = nextQuizNote();
        if (q) return q;                       // seçili derse ait test yoksa normal karta devam
    }
    const pool = getFilteredPool();
    if (!pool.length) return { id: -1, isEmpty: true, course: currentCategory, gradient: gradientFor(currentCategory) };
    const note = nextOrderedNote(pool);
    note.gradient = note.gradient || gradientFor(note.course);
    return note;
}

// ---------- Quiz ----------
// Bilgi havuzundaki her konu, hızlı testte aynı kimliği taşır.
const quizPool = StudyBank.facts.filter(StudyBank.valid);
let quizQueue = [];
const newQuizStats = () => ({ correct:0, wrong:0, answered:[] });
let quizStats = newQuizStats();
let lastQuizAns = null, lastQuizCourse = null, quizTruthRun = 0;
function nextQuizNote() {
    const eligible = quizPool.filter(f => matchesFeedCourse(f.course));
    const f = StudyBank.take('feed', eligible, 1, currentUser)[0];
    if (!f) return null;
    let correct = Math.random() < .5;
    if (quizTruthRun >= 3 && correct === lastQuizAns) correct = !correct;
    const at = StudyBank.locate(f.text, f.blank);
    const wrong = f.wrong[Math.floor(Math.random() * 3)];
    const question = correct ? f.text : f.text.slice(0,at) + wrong + f.text.slice(at + f.blank.length);
    quizTruthRun = correct === lastQuizAns ? quizTruthRun + 1 : 1;
    lastQuizAns = correct; lastQuizCourse = f.course;
    return {
        id:99000 + (++uidCounter), isQuiz:true, contentKey:f.key, visual:f.visual,
        originalUrl:f.originalUrl || null, source:f.source || null,
        course:f.course, question, correct, explanation:f.text,
        gradient:gradientFor(f.course), img:null
    };
}

// ---------- Ses motoru ----------
// Üretken müzik motoru (Web Audio): FM elektrik piyano, detune'lu pad, sentetik reverb (konvolüsyon),
// kaset doygunluğu, gerçekçi lo-fi davul ve motif tabanlı melodi. Her parça 8 ölçülük bir "form" döngüsüdür.
const Synth = (function () {
    let ctx = null, master = null, fxIn = null, revSend = null, noiseBuf = null;
    let timer = null, cur = null, tb = null, step = 0, nextT = 0, rnd = null, motif = null;
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);
    const mulberry = a => () => {
        a |= 0; a = a + 0x6D2B79F5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };

    // Tanh tabanlı yumuşak doygunluk (kaset sıcaklığı)
    function satCurve(amount) {
        const n = 1024, c = new Float32Array(n);
        for (let i = 0; i < n; i++) { const x = i * 2 / n - 1; c[i] = Math.tanh(x * amount) / Math.tanh(amount); }
        return c;
    }
    // Üretilmiş oda yankısı: üstel sönümlü, yüksek frekansı zamanla kararan stereo gürültü
    function makeImpulse(seconds, decay) {
        const len = Math.floor(ctx.sampleRate * seconds);
        const buf = ctx.createBuffer(2, len, ctx.sampleRate);
        for (let ch = 0; ch < 2; ch++) {
            const d = buf.getChannelData(ch);
            let lp = 0;
            for (let i = 0; i < len; i++) {
                const t = i / len;
                const env = Math.pow(1 - t, decay);
                const k = 0.15 + 0.8 * (1 - t);            // zamanla kararan ton
                lp += (Math.random() * 2 - 1 - lp) * k;
                d[i] = lp * env;
            }
        }
        return buf;
    }

    function ensure() {
        if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(() => { }); return true; }
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        try { ctx = new AC(); } catch (e) { return false; }

        master = ctx.createGain(); master.gain.value = 0.72;
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -18; comp.knee.value = 24; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.25;
        const sat = ctx.createWaveShaper(); sat.curve = satCurve(1.6); sat.oversample = '2x';
        const tone = ctx.createBiquadFilter(); tone.type = 'highshelf'; tone.frequency.value = 6500; tone.gain.value = -5;   // kaset: tizliği yumuşat
        const lowcut = ctx.createBiquadFilter(); lowcut.type = 'highpass'; lowcut.frequency.value = 28;

        fxIn = ctx.createGain();                                   // kuru sinyal girişi
        revSend = ctx.createGain(); revSend.gain.value = 0.34;    // yankı gönderimi
        const conv = ctx.createConvolver(); conv.buffer = makeImpulse(2.6, 2.4);
        const revRet = ctx.createGain(); revRet.gain.value = 0.9;
        const dly = ctx.createDelay(1.0); dly.delayTime.value = 0.375;
        const dfb = ctx.createGain(); dfb.gain.value = 0.28;
        const dlp = ctx.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 2200;
        const dwet = ctx.createGain(); dwet.gain.value = 0.18;

        fxIn.connect(master);
        fxIn.connect(revSend); revSend.connect(conv); conv.connect(revRet); revRet.connect(master);
        fxIn.connect(dly); dly.connect(dlp); dlp.connect(dfb); dfb.connect(dly); dlp.connect(dwet); dwet.connect(master);
        master.connect(sat); sat.connect(tone); tone.connect(lowcut); lowcut.connect(comp); comp.connect(ctx.destination);

        noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        if (ctx.state === 'suspended') ctx.resume().catch(() => { });
        return true;
    }

    // --- enstrümanlar ---
    function env(g, t, a, peak, dur, floor) {
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(peak, t + a);
        g.gain.exponentialRampToValueAtTime(floor || 0.0001, t + dur);
    }
    // FM elektrik piyano (Rhodes benzeri): taşıyıcı + 14x modülatör çan sesi + hafif tremolo
    function epiano(f, t, dur, vol, bright) {
        const car = ctx.createOscillator(), mod = ctx.createOscillator();
        const mg = ctx.createGain(), g = ctx.createGain(), bell = ctx.createOscillator(), bg = ctx.createGain();
        car.type = 'sine'; car.frequency.value = f;
        mod.type = 'sine'; mod.frequency.value = f * (bright > 0.5 ? 14 : 1);
        const idx = f * (bright > 0.5 ? 0.55 : 1.4);
        mg.gain.setValueAtTime(idx, t); mg.gain.exponentialRampToValueAtTime(Math.max(1, idx * 0.04), t + dur * 0.5);
        mod.connect(mg); mg.connect(car.frequency);
        bell.type = 'sine'; bell.frequency.value = f * 4;     // tını: ince "tine"
        bg.gain.setValueAtTime(vol * 0.18, t); bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
        bell.connect(bg); bg.connect(g);
        env(g, t, 0.006, vol, dur);
        car.connect(g); g.connect(tb);
        car.start(t); mod.start(t); bell.start(t);
        car.stop(t + dur + 0.05); mod.stop(t + dur + 0.05); bell.stop(t + 0.4);
    }
    // Yumuşak "koro" pad: 3 detune'lu testere → LFO'lu alçak geçiren filtre
    function lushPad(f, t, dur, vol, cutoff) {
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.6;
        lp.frequency.setValueAtTime(cutoff * 0.5, t);
        lp.frequency.linearRampToValueAtTime(cutoff, t + dur * 0.5);
        lp.frequency.linearRampToValueAtTime(cutoff * 0.6, t + dur);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol, t + Math.min(2.2, dur * 0.45));
        g.gain.linearRampToValueAtTime(0.0001, t + dur);
        lp.connect(g); g.connect(tb);
        [-9, 0, 9].forEach((dt, i) => {
            const o = ctx.createOscillator();
            o.type = i === 1 ? 'triangle' : 'sawtooth'; o.frequency.value = f; o.detune.value = dt;
            o.connect(lp); o.start(t); o.stop(t + dur + 0.05);
        });
    }
    // Yuvarlak bas (sinüs + hafif ikinci harmonik)
    function bass(f, t, dur, vol) {
        const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
        o.type = 'sine'; o.frequency.value = f; o2.type = 'triangle'; o2.frequency.value = f * 2;
        lp.type = 'lowpass'; lp.frequency.value = 420;
        env(g, t, 0.012, vol, dur);
        o.connect(g); o2.connect(lp); lp.connect(g); g.connect(tb);
        o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
    }
    // Yumuşak çalgı (flüt/celesta benzeri) melodi sesi
    function lead(f, t, dur, vol, type) {
        const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
        o.type = type || 'triangle'; o.frequency.value = f;
        const vib = ctx.createOscillator(), vg = ctx.createGain();
        vib.frequency.value = 5.2; vg.gain.value = f * 0.004; vib.connect(vg); vg.connect(o.frequency);
        lp.type = 'lowpass'; lp.frequency.value = 3200;
        env(g, t, 0.03, vol, dur);
        o.connect(lp); lp.connect(g); g.connect(tb);
        o.start(t); vib.start(t); o.stop(t + dur + 0.05); vib.stop(t + dur + 0.05);
    }
    function kick(t, vol) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
        o.connect(g); g.connect(tb); o.start(t); o.stop(t + 0.4);
    }
    function snare(t, vol) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1900; bp.Q.value = 0.8;
        const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        src.connect(bp); bp.connect(g); g.connect(tb); src.start(t, Math.random() * 1.2); src.stop(t + 0.22);
        const o = ctx.createOscillator(), og = ctx.createGain();       // gövde
        o.type = 'triangle'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.08);
        og.gain.setValueAtTime(vol * 0.5, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
        o.connect(og); og.connect(tb); o.start(t); o.stop(t + 0.14);
    }
    function hat(t, vol, open) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7200;
        const g = ctx.createGain(); const d = open ? 0.22 : 0.045;
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        src.connect(hp); hp.connect(g); g.connect(tb); src.start(t, Math.random() * 1.5); src.stop(t + d + 0.02);
    }
    // Kaset/vinil çıtırtısı (çok kısık, sürekli değil → doğal his)
    function crackle(t) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3500;
        const g = ctx.createGain(); g.gain.setValueAtTime(0.012 + rnd() * 0.012, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.012);
        src.connect(hp); hp.connect(g); g.connect(tb); src.start(t, Math.random() * 1.8); src.stop(t + 0.02);
    }

    // --- müzik teorisi ---
    function noteOf(tr, deg) {
        const sc = SCALES[tr.scale], n = sc.length;
        return tr.root + sc[((deg % n) + n) % n] + 12 * Math.floor(deg / n);
    }
    // Çekici (tekrar eden) melodi motifi: parça başına bir kez üretilir, 4 ölçüde varyasyonla döner
    function makeMotif() {
        const len = 8, m = [];
        let d = [0, 2, 4, 1][Math.floor(rnd() * 4)];
        for (let i = 0; i < len; i++) {
            if (rnd() < 0.45) { m.push(null); continue; }       // nefes payı
            d += [-2, -1, -1, 0, 1, 1, 2][Math.floor(rnd() * 7)];
            d = Math.max(-2, Math.min(7, d));
            m.push(d);
        }
        return m;
    }

    const STEPS_PER_BAR = 16;                                   // 16'lık nota ızgarası (daha doğal ritim)
    function playStep(tr, s, t) {
        const sd = 60 / tr.bpm / 4;                              // 16'lık nota süresi
        const barDur = sd * STEPS_PER_BAR;
        const bar = Math.floor(s / STEPS_PER_BAR), bs = s % STEPS_PER_BAR;
        const ci = bar % tr.prog.length, deg = tr.prog[ci];
        const section = Math.floor(bar / tr.prog.length) % 2;    // 0: ana bölüm, 1: açılım (daha dolgun)
        const chord = [0, 2, 4, 6].map(k => noteOf(tr, deg + k));
        const r = rnd();

        // Kaset çıtırtısı + rastgele hafif zamanlama sapması (insan hissi)
        if (tr.crackle && r < 0.07) crackle(t + rnd() * sd);
        const human = (rnd() - 0.5) * sd * 0.18;

        if (tr.style === 'pad') {
            if (bs === 0) {
                chord.slice(0, 4).forEach((m, i) => lushPad(hz(m), t + i * 0.04, barDur * 1.15, 0.05, 1500));
                bass(hz(noteOf(tr, deg) - 12), t, barDur * 0.95, 0.20);
            }
            // sakin piyano arpeji
            const pat = [0, 2, 1, 3, 2, 1, 3, 2];
            if (bs % 2 === 0 && (bs % 4 === 0 || r < 0.55)) {
                epiano(hz(chord[pat[(bs / 2) % 8]] + 12), t + human, sd * 6, 0.075, 0);
            }
            if (section === 1 && bs % 8 === 4 && motif[(bs >> 1) % 8] != null) lead(hz(noteOf(tr, deg + motif[(bs >> 1) % 8] + 7)), t, sd * 5, 0.045, 'sine');
        } else if (tr.style === 'drone') {
            if (bs === 0) {
                [noteOf(tr, deg), noteOf(tr, deg + 4), noteOf(tr, deg + 7)].forEach((m, i) => lushPad(hz(m - (i === 0 ? 12 : 0)), t + i * 0.1, barDur * 1.5, 0.045, 900 + i * 400));
                lushPad(hz(noteOf(tr, deg + 2) + 12), t + 0.3, barDur * 1.5, 0.018, 2200);
            }
            // seyrek, uzun yankılı "çan" notaları
            if (bs % 4 === 2 && r < 0.3) epiano(hz(noteOf(tr, deg + [0, 2, 4, 6, 7, 9][Math.floor(rnd() * 6)] + 14)), t, 3.4, 0.06, 1);
            if (bs === 8 && section === 1) bass(hz(noteOf(tr, deg) - 12), t, barDur * 0.5, 0.12);
        } else if (tr.style === 'lofi') {
            const sw = (bs % 2 === 1) ? sd * 0.28 : 0;           // swing
            const tt = t + sw + human;
            // akor vuruşları: sinkoplu "Rhodes" komp
            if (bs === 0 || bs === 6 || (bs === 10 && r < 0.7) || (bs === 14 && r < 0.25)) {
                chord.forEach((m, i) => epiano(hz(m), tt + i * 0.014, sd * (bs === 0 ? 7 : 3.4), 0.062, 0));
            }
            // bas hattı
            if (bs === 0 || bs === 10 || (bs === 7 && r < 0.4)) bass(hz(noteOf(tr, deg) - 12 + (bs === 7 ? 7 : 0)), tt, sd * 4, 0.24);
            // davul: kick - snare - hat
            if (bs === 0 || bs === 10 || (bs === 7 && r < 0.3) || (bs === 14 && r < 0.2)) kick(tt, 0.3);
            if (bs === 4 || bs === 12) snare(tt, 0.15);
            if (bs % 2 === 0) hat(tt, bs % 4 === 0 ? 0.05 : 0.028, false);
            if (bs === 14 && r < 0.4) hat(tt, 0.04, true);
            // melodi motifi (2. bölümde)
            const mv = motif[(bs >> 1) % 8];
            if (bs % 2 === 0 && mv != null && (section === 1 || bar % 4 >= 2)) lead(hz(noteOf(tr, deg + mv + 7)), tt, sd * 3.2, 0.05, 'triangle');
        } else {   // arp — canlı, parlak
            const pat = [0, 1, 2, 3, 2, 1, 2, 3];
            const m = chord[pat[(bs >> 1) % 8]] + ((bs >> 1) % 8 === 4 ? 12 : 0);
            if (bs % 2 === 0) epiano(hz(m + 12), t + human, sd * 4, 0.07, 1);
            if (bs === 0) { bass(hz(noteOf(tr, deg) - 12), t, barDur * 0.45, 0.22); lushPad(hz(chord[1]), t, barDur * 1.1, 0.03, 1800); }
            if (bs === 8) bass(hz(noteOf(tr, deg + 4) - 12), t, barDur * 0.4, 0.16);
            if (bs % 8 === 0) kick(t, 0.2);
            if (bs % 4 === 2) hat(t, 0.026, false);
            if (bs === 12 && section === 1) snare(t, 0.12);
            const mv = motif[(bs >> 1) % 8];
            if (bs % 2 === 0 && mv != null && section === 1) lead(hz(noteOf(tr, deg + mv + 14)), t, sd * 3, 0.04, 'sine');
        }
    }

    function schedule() {
        if (!cur || !ctx) return;
        if (nextT < ctx.currentTime - 0.3) nextT = ctx.currentTime + 0.05;
        while (nextT < ctx.currentTime + 0.4) {
            playStep(cur, step, nextT);
            nextT += 60 / cur.bpm / 4;
            step++;
        }
    }

    function killBus(bus, fade) {
        if (!bus) return;
        const f = fade || 0.35;
        try { bus.gain.cancelScheduledValues(ctx.currentTime); bus.gain.setValueAtTime(bus.gain.value, ctx.currentTime); bus.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + f); } catch (e) { }
        setTimeout(() => { try { bus.disconnect(); } catch (e) { } }, f * 1000 + 900);
    }

    return {
        // Yeni parça: eskisi yumuşakça kaybolur (crossfade), yenisi hemen girer → her kartta müzik yenilenir.
        play(track) {
            if (!ensure()) return false;
            if (timer) { clearInterval(timer); timer = null; }
            if (tb) killBus(tb, 0.45);
            cur = track; step = 0;
            rnd = mulberry((track.seed || 1) + (track.variant || 0));
            motif = makeMotif();
            tb = ctx.createGain(); tb.gain.setValueAtTime(0.0001, ctx.currentTime);
            tb.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.9);
            tb.connect(fxIn);
            nextT = ctx.currentTime + 0.08;
            schedule();
            timer = setInterval(schedule, 40);
            return true;
        },
        stop() {
            if (timer) { clearInterval(timer); timer = null; }
            if (tb && ctx) killBus(tb, 0.25);
            tb = null; cur = null;
        },
        playing() { return !!timer; },
        _tick() { schedule(); }      // test/ön-izleme için
    };
})();

const player = new Audio();      // sadece kullanıcının yüklediği kendi ses dosyaları için
player.loop = true;
player.volume = 0.5;
player.preload = 'none';
let isMuted = !(window.StudyPreferences?.get().effects ?? false);
let currentAudioKey = '';
// Efekt tercihi yalnız ses efektlerine aittir; animasyonlar ve müzik ayrı çalışır.
window.addEventListener('lessogro:preferences-changed', event => {
    const effects = event.detail?.effects;
    if (typeof effects !== 'boolean' || isMuted === !effects) return;
    isMuted = !effects;
    window.dispatchEvent(new Event('lessogro:effects-changed'));
});

const audioIsPlaying = () => Synth.playing() || !player.paused;
function pauseAudio() { player.pause(); Synth.stop(); }
const legacyMusicEnabled = () => load('Lessogro_AudioPrefs_v1', { music:true }).music !== false;
function mainFlowAudioAllowed() {
    return !!$('reels-page')?.classList.contains('active') && !$('single-note-modal')?.classList.contains('active')
        && !window.LessogroPasswordReset?.isOpen() && !window.SupabaseLeague?.passwordRecoveryState?.()?.pending
        && (!$('setup-page') || $('setup-page').style.display === 'none');
}
function startAudio(track) {
    if (!mainFlowAudioAllowed() || !legacyMusicEnabled()) { pauseAudio(); return; }
    // v24: müzik tercihi efektlerden bağımsızdır; iki müzik motoru üst üste çalmaz.
    if (window.LessogroAudio?.managesMusic) { pauseAudio(); return; }
    if (track.synth) {
        player.pause();
        Synth.play(track);
    } else {
        Synth.stop();
        if (player.dataset.k !== track.key) { player.src = track.url; player.dataset.k = track.key; player.load(); }
        player.play().catch(() => { });
    }
}
function setAudio(track) {
    if (!track) return;
    if (track.key !== currentAudioKey) {
        currentAudioKey = track.key;
        startAudio(track);
    } else if (!audioIsPlaying()) {
        startAudio(track);
    }
}
// Kullanıcının kendi dosyası çalmazsa kartın ders parçasına dön (hata olursa hepsi aynı parçaya düşmez)
player.addEventListener('error', () => {
    if (!mainFlowAudioAllowed()) { pauseAudio(); return; }
    if (!player.dataset.k) return;
    const n = activeUid ? renderedNotes[activeUid] : null;
    if (n && !n.isQuiz) { n.customAudio = null; const t = currentTrack(n); player.dataset.k = ''; currentAudioKey = t.key; startAudio(t); }
    if (legacyMusicEnabled()) showToast('Ses dosyası çalınamadı, ders müziği açıldı.');
});

function currentTrack(note) {
    if (!note || note.isQuiz || note.isEmpty) return null;
    if (note.customAudio) return { key: 'custom:' + note.id, title: 'Kendi parçan', artist: 'Yüklenen dosya', license: 'Sana ait', url: note.customAudio };
    if (typeof note.musicIndex === 'number' && MUSIC_LIBRARY[note.musicIndex]) return MUSIC_LIBRARY[note.musicIndex];
    // Her kartın parçası ilk görüntülenişte seçilir ve o kartta saklanır (geri dönünce aynı parça);
    // yeni karta geçince daima farklı bir parça seçilir.
    if (!note._track || !MUSIC_LIBRARY.find(m => m.key === note._track.key)) note._track = pickTrack(note.course, note.audioSeed);
    return note._track;
}

function playActive() {
    if (!mainFlowAudioAllowed()) { pauseAudio(); return; }
    const note = activeUid ? renderedNotes[activeUid] : null;
    if (!note || note.isQuiz) return;
    const el = reelsContainer.querySelector('[data-id="' + activeUid + '"]');
    if (el && el.classList.contains('paused')) return;      // kullanıcı duraklattıysa çalma
    const t = currentTrack(note);
    if (t) setAudio(t);
}

function toggleMute() {
    // Eski çağıranlar korunur; efekt tercihi yalnız ayarlardan gösterilir.
    if (window.StudyPreferences) return window.StudyPreferences.setEffects(isMuted);
    isMuted = !isMuted;
    window.dispatchEvent(new Event('lessogro:effects-changed'));
}

// Ana akıştaki kartın orijinal fact kimliği ve ziyaret varyasyonu birlikte seslenir.
const soundFactsByKey = new Map(StudyBank.facts.map(fact => [fact.key, fact]));
let lastSelectedReelUid = null;
function stopFlowAudio() {
    window.LessogroAudio?.setFlowActive(false);
    pauseAudio(); currentAudioKey = ''; lastSelectedReelUid = null;
}
function selectNoteAudio(note, element, restart = false) {
    if (!mainFlowAudioAllowed()) { stopFlowAudio(); return; }
    if (!window.LessogroAudio) return;
    const fact = note?.isEmpty ? null : soundFactsByKey.get(note?.contentKey) || note;
    window.LessogroAudio.setFact(fact, { restart });
    window.LessogroAudio.setMediaPaused(!!element?.classList.contains('paused'));
    window.LessogroAudio.setFlowActive(true);
}
function selectVisibleReel() {
    if (!mainFlowAudioAllowed()) { stopFlowAudio(); return; }
    if (document.hidden) return;
    const bounds = reelsContainer.getBoundingClientRect();
    const top = Math.max(0, bounds.top), bottom = Math.min(window.innerHeight, bounds.bottom);
    if (bottom <= top) { stopFlowAudio(); return; }
    let winner = null, largest = 0, nearest = Infinity;
    const centre = (top + bottom) / 2;
    for (const element of reelsContainer.children) {
        const rect = element.getBoundingClientRect();
        const pixels = Math.max(0, Math.min(bottom, rect.bottom) - Math.max(top, rect.top));
        const distance = Math.abs((rect.top + rect.bottom) / 2 - centre);
        if (!pixels) element.classList.remove('paused');
        const tied = Math.abs(pixels - largest) < .5;
        if (pixels > largest + .5 || (pixels > 0 && tied && (distance < nearest - .5 || element.dataset.id === activeUid))) {
            winner = element; largest = pixels; nearest = distance;
        }
    }
    if (!winner) { stopFlowAudio(); return; }
    for (const element of reelsContainer.children) element.classList.toggle('active-reel', element === winner);
    const uid = winner.dataset.id, changed = uid !== lastSelectedReelUid;
    lastSelectedReelUid = uid;
    activeUid = uid;
    const note = renderedNotes[uid]; if (!note) { stopFlowAudio(); return; }
    selectNoteAudio(note, winner, changed); // Aynı kartın IO tekrarları yeni parça başlatmaz.
    if (changed) {
        if (!note.isQuiz && !note.isEmpty) markCardViewed(note.id);
        if (note.isQuiz || note.isEmpty) { pauseAudio(); currentAudioKey = ''; } else playActive();
        ensureUpcomingReels(winner);
        preloadNextImage(winner);
    }
}
function syncVisibleAudio() {
    if (mainFlowAudioAllowed()) selectVisibleReel();
    else stopFlowAudio();
}
// IO çıktısı sırasına göre birden fazla kart seçmek yerine tek görünür kazanan kullanılır.
const reelObserver = new IntersectionObserver(() => selectVisibleReel(), { threshold:[0, .25, .5, .6, .75, 1] });

// ---------- Reels ----------
const reelsContainer = $('reels-container');
reelsContainer.style.overflowAnchor = 'none';
let removedFeedReels = 0; // Sanal pencere daraltmaları yukarı kaydırma sayılmaz.

const svgHeart = filled => `<svg viewBox="0 0 24 24" width="28" height="28" fill="${filled ? '#E1306C' : 'none'}" stroke="${filled ? '#E1306C' : 'white'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
const svgBookmark = filled => `<svg viewBox="0 0 24 24" width="28" height="28" fill="${filled ? 'white' : 'none'}" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>`;
const svgComment = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`;
const svgShare = `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>`;

function preloadNextImage(el) {
    if(!el || document.hidden || navigator.connection?.saveData)return;
    if(window.StudyMedia?.prefetchNext) { window.StudyMedia.prefetchNext(el); return; }
    // Gelecek beş kartın hem kaynak adresi hem gerçek resmi önceden hazırlanır.
    let next=el.nextElementSibling;
    for(let count=0;next && count<5;count++,next=next.nextElementSibling)StudyPhotos.warm(next);
}

function createReelElement(note, targetContainer = reelsContainer, isModal = false) {
    if (!note) return;
    const uid = (isModal ? 'modal_' : 'id_') + (++uidCounter);
    renderedNotes[uid] = note;
    if (isModal) modalUid = uid;

    const reel = document.createElement('div');
    reel.className = 'reel-item' + (note.isQuiz ? ' quiz-reel' : '') + (note.isEmpty ? ' empty-reel' : '');
    reel.dataset.id = uid;
    reel.dataset.dbId = note.id;
    reel.style.background = note.gradient || gradientFor(note.course);
    if (isModal) reel.classList.add('active-reel');

    // --- BOŞ DERS KARTI (filtrede içerik yoksa: alakasız içerik göstermek yerine bilgilendir) ---
    if (note.isEmpty) {
        reel.innerHTML = `
            <div class="reel-overlay"></div>
            <div class="quiz-card">
                <span class="quiz-badge">${esc(note.course)}</span>
                <div class="quiz-question">Bu derste henüz içerik yok.</div>
                <p class="empty-note">Seçtiğin dersle ilişkili içerik bulunamadı. Başka bir ders veya Tümü seçeneğini seçebilirsin.</p>
                <button type="button" class="feed-empty-change">Ders Seçimini Değiştir</button>
            </div>`;
        reel.querySelector('.feed-empty-change').onclick = () => window.StudyCourseSearch?.open();
        targetContainer.appendChild(reel);
        if (!isModal) reelObserver.observe(reel);
        return;
    }

    // --- QUIZ KARTI ---
    if (note.isQuiz) {
        reel.innerHTML = `
            <img class="bg-media" alt="" loading="lazy" decoding="async" hidden>
            <div class="reel-overlay"></div>
            <div class="quiz-card">
                <span class="quiz-badge">${Ico.html('bolt', 13, 'ico-inline')} Hızlı Test · ${esc(note.course)}</span>
                <div class="quiz-question">${esc(note.question)}</div>
                <div class="quiz-options">
                    <button class="quiz-opt-btn" onclick="answerQuiz(this, '${uid}', true)">${Ico.html('checkc', 20)} Doğru</button>
                    <button class="quiz-opt-btn" onclick="answerQuiz(this, '${uid}', false)">${Ico.html('xc', 20)} Yanlış</button>
                </div>
                <div class="quiz-feedback" id="feedback_${uid}" style="display:none;"></div>
                <div class="photo-credit quiz-photo-credit"></div>
            </div>`;
        attachImageFallback(reel.querySelector('.bg-media'), note);
        targetContainer.appendChild(reel);
        if (!isModal) reelObserver.observe(reel);
        return;
    }

    // --- NORMAL BİLGİ KARTI ---
    const isLiked = likedNoteIds.includes(note.id);
    const isSaved = savedNoteIds.includes(note.id);
    const commentCount = note.comments ? note.comments.length : 0;
    const likeFn = isModal ? 'toggleModalLike' : 'toggleLike';
    const saveFn = isModal ? 'toggleModalSave' : 'toggleSave';
    const track = currentTrack(note);
    const isFirst = targetContainer === reelsContainer && targetContainer.children.length < 2;

    // Dokunma: tek dokunuş = duraklat/devam et, çift dokunuş = beğen (Instagram gibi)
    let lastTap = 0, tapTimer = null, downX = 0, downY = 0;
    reel.addEventListener('pointerdown', e => { downX = e.clientX; downY = e.clientY; });
    reel.addEventListener('pointerup', e => {
        if (e.target.closest('.actions, button, a, .media-attribution')) return;
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 12) return;   // sürükleme dokunuş sayılmaz
        const now = Date.now();
        if (now - lastTap < 300) {
            clearTimeout(tapTimer); tapTimer = null; lastTap = 0;
            if (!likedNoteIds.includes(note.id)) (isModal ? toggleModalLike : toggleLike)(null, uid);
            showBigHeart(reel);
        } else {
            lastTap = now;
            clearTimeout(tapTimer);
            tapTimer = setTimeout(() => { tapTimer = null; lastTap = 0; togglePlayback(reel, uid, isModal); }, 280);
        }
    });

    reel.innerHTML = `
        <img class="bg-media" alt="" ${isFirst || isModal ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" hidden>
        <div class="reel-overlay"></div>
        <div class="content-area">
            <div class="course-tag">${esc(note.course)}</div>
            <div class="note-content">${esc(note.text)}</div>
            <div class="music-info">${window.LessogroAudio?.managesMusic ? `${Ico.html('music', 13, 'ico-inline')} Lessogro Stüdyo – Piyano &amp; Yaylılar <span class="lic">ÖZGÜN</span>` : track ? `${Ico.html('music', 13, 'ico-inline')} ${esc(track.artist)} – ${esc(track.title)} <span class="lic">${esc(track.license)}</span>` : 'Orijinal İçerik'} · @${esc(note.author || 'lessogro')}</div>
            <div class="img-credit"><span class="photo-credit"></span>${note.source ? ` · <a href="${esc(note.source)}" target="_blank" rel="noopener noreferrer">Bilginin kaynağı</a>` : ''}</div>
        </div>
        <svg class="big-heart-animation" viewBox="0 0 24 24" width="100" height="100"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        <div class="play-indicator" aria-hidden="true">
            <svg class="ico-play" viewBox="0 0 24 24" width="40" height="40" fill="white"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14z"></path></svg>
            <svg class="ico-pause" viewBox="0 0 24 24" width="40" height="40" fill="white"><rect x="6" y="4" width="4.5" height="16" rx="1.2"></rect><rect x="13.5" y="4" width="4.5" height="16" rx="1.2"></rect></svg>
        </div>
        <div class="actions">
            <div class="action-group">
                <button class="action-btn like-btn" aria-label="Beğen" onclick="${likeFn}(this, '${uid}')">${svgHeart(isLiked)}</button>
                <span class="action-label like-count-label">${(note.fakeLikes || 0) + (isLiked ? 1 : 0)}</span>
            </div>
            <div class="action-group">
                <button class="action-btn" aria-label="Yorumlar" onclick="openComments(${note.id})">${svgComment}</button>
                <span class="action-label comment-count-label">${commentCount}</span>
            </div>
            <div class="action-group">
                <button class="action-btn save-btn" aria-label="Kaydet" onclick="${saveFn}(this, '${uid}')">${svgBookmark(isSaved)}</button>
                <span class="action-label">Kaydet</span>
            </div>
            <div class="action-group">
                <button class="action-btn" aria-label="Paylaş" onclick="shareNote(${note.id})">${svgShare}</button>
                <span class="action-label">Paylaş</span>
            </div>
        </div>`;

    const imgEl = reel.querySelector('.bg-media');
    if (imgEl) attachImageFallback(imgEl, note);

    targetContainer.appendChild(reel);
    if (!isModal) reelObserver.observe(reel);
}

// Videoya dokununca duraklat / devam et (müzik + hareket animasyonu)
function togglePlayback(reel, uid, isModal) {
    const ind = reel.querySelector('.play-indicator');
    if (!ind) return;
    const pausing = !reel.classList.contains('paused');
    reel.classList.toggle('paused', pausing);
    if (!isModal && mainFlowAudioAllowed() && uid === activeUid) window.LessogroAudio?.setMediaPaused(pausing);
    ind.classList.remove('flash');
    if (!pausing) {                              // devam: kısa süre "duraklat" simgesi parlar
        void ind.offsetWidth;
        ind.classList.add('flash');
        setTimeout(() => ind.classList.remove('flash'), 650);
    }
    if (!isModal && uid === activeUid) {
        if (pausing) pauseAudio(); else playActive();
    }
}

let quizCombo = 0;
function quizFx(reel, ok) {
    if (!reel) return;
    const fx = document.createElement('div');
    fx.className = 'quiz-fx ' + (ok ? 'fx-ok' : 'fx-bad');
    reel.appendChild(fx);
    setTimeout(() => fx.remove(), 1100);
    reel.classList.remove('quiz-shake-ok', 'quiz-shake-bad');
    void reel.offsetWidth;
    reel.classList.add(ok ? 'quiz-shake-ok' : 'quiz-shake-bad');
    setTimeout(() => reel.classList.remove('quiz-shake-ok', 'quiz-shake-bad'), 600);
    if (ok) {                                   // konfeti
        const colors = ['#34d399', '#fbbf24', '#60a5fa', '#f472b6', '#a78bfa'];
        for (let i = 0; i < 18; i++) {
            const c = document.createElement('i');
            c.className = 'confetti';
            c.style.background = colors[i % colors.length];
            c.style.left = (50 + (Math.random() - 0.5) * 20) + '%';
            c.style.setProperty('--dx', ((Math.random() - 0.5) * 260) + 'px');
            c.style.setProperty('--dy', (-80 - Math.random() * 200) + 'px');
            c.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
            fx.appendChild(c);
        }
    }
    try { if (navigator.vibrate) navigator.vibrate(ok ? [30, 40, 30] : 120); } catch (e) { }
}

function answerQuiz(btn, uid, userChoice) {
    const note = renderedNotes[uid];
    if (!note || note.answered) return;
    note.answered = true;

    const card = btn.closest('.quiz-card');
    const reel = btn.closest('.reel-item');
    StudyPhotos.reveal(reel.querySelector('.bg-media'));
    const buttons = card.querySelectorAll('.quiz-opt-btn');
    const feedback = card.querySelector('#feedback_' + uid);
    buttons.forEach(b => { b.style.pointerEvents = 'none'; b.disabled = true; });

    const isCorrect = (userChoice === note.correct);
    if (isCorrect) {
        quizCombo++;
        btn.classList.add('correct');
        feedback.className = 'quiz-feedback success';
        feedback.innerHTML = `<b class="fb-head">${Ico.html('checkc', 18)} Tebrikler, doğru!${quizCombo >= 3 ? ' <span class="fb-combo">' + Ico.html('flame', 15) + quizCombo + ' seri</span>' : ''}</b><br>${esc(note.explanation)}`;
        quizStats.correct++;
    } else {
        quizCombo = 0;
        btn.classList.add('wrong');
        // Doğru şıkkı da göster
        buttons.forEach(b => { if (b !== btn) b.classList.add('correct-hint'); });
        feedback.className = 'quiz-feedback error';
        feedback.innerHTML = `<b class="fb-head">${Ico.html('xc', 18)} Maalesef yanlış!</b><br>${esc(note.explanation)}`;
        quizStats.wrong++;
    }
    quizFx(reel, isCorrect);
    if (typeof note.quizIndex === 'number' && !quizStats.answered.includes(note.quizIndex)) {
        quizStats.answered.push(note.quizIndex);
    }
    saveUser(QUIZ_KEY, quizStats);    // quiz sonucu hesaba özel saklanır
    feedback.style.display = 'block';
    updateQuizStatUI();
    // Hızlı testte doğru cevap +10 puan; aynı kart ikinci kez yanıtlanamaz.
    if(isCorrect)backendLeague.saveScore(10,{
        username:backendLeague.getUsername(),
        clientId:note.scoreClientId || (note.scoreClientId=crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2))
    }).catch(()=>{});
}

async function shareNote(id) {
    const note = notesDatabase.find(n => n.id === id);
    if (!note) return;
    const text = `Bunu biliyor muydun?\n\n"${note.text}"\n\nLessogro ile keşfet:`;
    const url = (location.protocol.startsWith('http')) ? location.origin + location.pathname : '';
    const full = url ? `${text} ${url}` : text;

    if (navigator.share) {
        try { await navigator.share({ title: 'Lessogro - ' + note.course, text, url }); return; }
        catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try {
        if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(full);
        else throw new Error('no clipboard');
        showToast('Özet ve bağlantı panoya kopyalandı!', 'share');
    } catch (e) {
        // pano izni olmayan ortamlarda da çalışan yedek yol
        const ta = document.createElement('textarea');
        ta.value = full; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (err) { }
        ta.remove();
        showToast(ok ? 'Özet panoya kopyalandı!' : 'Paylaşım bu tarayıcıda desteklenmiyor.', ok ? 'share' : 'info');
    }
}

// Bellek penceresi
function ensureUpcomingReels(element) {
    if (!element || element.parentNode !== reelsContainer || renderedNotes[element.dataset.id]?.isEmpty) return;
    let upcoming = 0;
    for (let next = element.nextElementSibling; next; next = next.nextElementSibling) upcoming++;
    while (upcoming < 5) { addNextReel(); upcoming++; }
}
function addNextReel() {
    createReelElement(getNextNote());
    while (reelsContainer.children.length > MAX_REELS) {
        const first = reelsContainer.firstElementChild;
        const h = first.offsetHeight;
        reelObserver.unobserve(first);
        delete renderedNotes[first.dataset.id];
        first.remove();
        removedFeedReels++;
        reelsContainer.style.scrollBehavior = 'auto';
        reelsContainer.scrollTop -= h;
        reelsContainer.style.scrollBehavior = '';
    }
}

function loadInitialReels(reshuffle = false) {
    stopFlowAudio();
    Array.from(reelsContainer.children).forEach(el => reelObserver.unobserve(el));
    Object.keys(renderedNotes).forEach(k => { if (k.startsWith('id_')) delete renderedNotes[k]; });
    reelsContainer.innerHTML = '';
    reelsContainer.style.scrollBehavior = 'auto';
    reelsContainer.scrollTop = 0;
    reelsContainer.style.scrollBehavior = '';
    removedFeedReels = 0;
    window.dispatchEvent(new Event('lessogro:feed-reset'));
    cardCounter = 0;
    quizQueue = []; lastQuizAns = null; lastQuizCourse = null; quizTruthRun = 0;
    activeUid = null;
    const initialCount = getFilteredPool().length ? 6 : 1;
    for (let i = 0; i < initialCount; i++) createReelElement(getNextNote());
    if (reelsContainer.firstElementChild) activeUid = reelsContainer.firstElementChild.dataset.id;
    playActive();
    selectVisibleReel();
}

let scrollTicking = false;
reelsContainer.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        scrollTicking = false;
        selectVisibleReel();
    });
});

// Klavye ile gezinme (masaüstü)
document.addEventListener('keydown', e => {
    if (!document.getElementById('reels-page').classList.contains('active')) return;
    if (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    const h = reelsContainer.clientHeight;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') { reelsContainer.scrollBy({ top: h, behavior: 'smooth' }); e.preventDefault(); }
    if (e.key === 'ArrowUp' || e.key === 'PageUp') { reelsContainer.scrollBy({ top: -h, behavior: 'smooth' }); e.preventDefault(); }
});

// ---------- Sekmeler ----------
function switchTab(tabName) {
    if (tabName !== 'reels') stopFlowAudio(); // Sayfa değişiminin aynı çağrısında sesi/yankıyı kes.
    const targetPage = $(tabName + '-page');
    $('top-controls').style.display = (tabName === 'reels') ? 'flex' : 'none';
    $('install-banner').classList.toggle('off-page',tabName !== 'reels');
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    $('nav-' + tabName).classList.add('active');

    if (tabName !== 'reels') pauseAudio();

    // DÜZELTME: zaten reels'teyse akışı baştan yükleme
    if (tabName === 'reels' && targetPage.classList.contains('active')) { syncVisibleAudio(); return; }

    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    targetPage.classList.add('active');
    window.dispatchEvent(new CustomEvent('lessogro:page-changed', {detail:{page:tabName}}));

    if (tabName === 'profile') updateProfileUI();
    if (tabName === 'add') applyStudioAccess();
    if (tabName === 'profile') syncStudioPosts();
    syncVisibleAudio();
    if (tabName === 'reels') playActive();
}

// Ana sayfa simgesi: başka sekmedeysen akışa döner, zaten akıştaysan animasyonlu YENİLER
let refreshing = false;
function onHomeTap() {
    if ($('reels-page').classList.contains('active')) refreshFeed();
    else switchTab('reels');
}

function refreshFeed() {
    if (refreshing) return;
    refreshing = true;
    const ind = $('refresh-indicator'), home = $('nav-reels');
    home.classList.remove('spin'); void home.offsetWidth; home.classList.add('spin');
    if (ind) ind.classList.add('active');
    reelsContainer.classList.remove('refresh-in');
    reelsContainer.classList.add('refreshing');
    setTimeout(() => {
        loadInitialReels(true);                  // yeni karışık sıra + en üste dön
        reelsContainer.classList.remove('refreshing');
        void reelsContainer.offsetWidth;
        reelsContainer.classList.add('refresh-in');
        setTimeout(() => {
            if (ind) ind.classList.remove('active');
            reelsContainer.classList.remove('refresh-in');
            home.classList.remove('spin');
            refreshing = false;
        }, 600);
    }, 650);
}

function showStreakInfo() {
    showToast('Her gün en az ' + STREAK_GOAL + ' kart inceleyerek serini koru!', 'flame');
}

function switchProfileTab(tabId, btnElement) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.profile-content').forEach(content => content.classList.remove('active'));
    btnElement.classList.add('active');
    $(tabId).classList.add('active');
}

function setCategory(course, chipElement) {
    if (typeof course !== 'string' || !course.trim() || course.trim().length > 80) return;
    course = course.trim();
    if (currentCategory === course) return;
    currentCategory = course;
    if (window.StudyPreferences?.get().feedCourse !== course) StudyPreferences.setFeedCourse(course);
    window.dispatchEvent(new CustomEvent('lessogro:feed-category', {detail:{course}}));
    cardCounter = 0;
    loadInitialReels(true);
}

// Küçük arayüz köprüsü: yeni seçim alanı mevcut akış motorunu kullanır.
window.StudyFeed = Object.freeze({
    getSelected:() => currentCategory,
    select:setCategory,
    getRemovedCount:() => removedFeedReels,
    getCourses:() => {
        const names = new Map();
        [...StudyBank.facts, ...notesDatabase].forEach(note => {
            const name = String(note.course || '').trim(), key = StudyBank.normalize(name);
            if (name && key !== 'all' && !names.has(key)) names.set(key,name);
        });
        return [...names.values()];
    }
});

// ---------- Hesap verisi (hesap değişince tamamen yeniden yüklenir) ----------
// Eski sürümde tüm hesaplar aynı anahtarları paylaşıyordu: bu eski veri bir kez, mevcut/ilk hesaba taşınır
// ve paylaşılan anahtarlar silinir; böylece yeni açılan hesaplar sıfırdan başlar.
function migrateLegacyData() {
    const legacy=[LIKES_KEY,SAVES_KEY,STREAK_KEY,QUIZ_KEY];
    const owner=(registeredUsers[0] && registeredUsers[0].username) || currentUser;
    if(!owner)return;
    for(const key of legacy) {
        const value=StudyStorage.getItem(key),target=key+'::'+owner;
        if(value===null)continue;
        // Kaynak ancak aynı veri hedefte kalıcı olarak kaydedilebilirse silinir.
        const targetValue=StudyStorage.getItem(target);
        if(targetValue===value && StudyStorage.isPersistent(target) || targetValue===null && StudyStorage.setItem(target,value))StudyStorage.removeItem(key);
    }
}

function loadUserState() {
    likedNoteIds = loadUser(LIKES_KEY, []);
    savedNoteIds = loadUser(SAVES_KEY, []);
    streak = currentUser ? normStreak(loadUser(STREAK_KEY, null)) : newStreak();
    quizStats = currentUser ? Object.assign(newQuizStats(), loadUser(QUIZ_KEY, null) || {}) : newQuizStats();
    if (!Array.isArray(likedNoteIds)) likedNoteIds = [];
    if (!Array.isArray(savedNoteIds)) savedNoteIds = [];
    if (!Array.isArray(quizStats.answered)) quizStats.answered = [];
    quizQueue = [];
}

// ---------- Giriş / Kayıt ----------
function checkUserSetup() {
    if (!currentUser || window.SupabaseLeague?.passwordRecoveryState?.()?.pending) $('setup-page').style.display = 'flex';
    else { $('setup-page').style.display = 'none'; $('display-username').textContent = '@' + currentUser; }
    syncVisibleAudio();
}

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    $('auth-title').textContent = isLoginMode ? "Giriş Yap" : "Kayıt Ol";
    $('auth-desc').textContent = isLoginMode ? "Kaldığın yerden devam et." : "Öğrenme serüvenine katılmak için hesap oluştur.";
    $('auth-btn').textContent = isLoginMode ? "Giriş Yap" : "Kayıt Ol";
    document.querySelector('.auth-switch').innerHTML = isLoginMode ? "Hesabın yok mu? <b>Kayıt Ol</b>" : "Zaten hesabın var mı? <b>Giriş Yap</b>";
    $('auth-username-field').hidden = isLoginMode && !cloudNeedsUsername;
    $('setup-password').autocomplete = isLoginMode ? 'current-password' : 'new-password';
    if ($('auth-forgot')) $('auth-forgot').hidden = !isLoginMode;
}

async function handleAuth() {
    const userVal = $('setup-username').value.trim().toLowerCase();
    const emailVal = $('setup-email').value.trim();
    const passVal = $('setup-password').value;
    if ($('auth-btn').disabled) return;
    if ((!isLoginMode || cloudNeedsUsername) && !/^[a-z0-9_]{3,20}$/.test(userVal)) { showToast("Kullanıcı adı 3-20 karakter; sadece a-z, 0-9 ve _ olabilir."); return; }
    if (!$('setup-email').checkValidity() || !emailVal) { showToast('Geçerli bir e-posta adresi yaz.'); return; }
    if (passVal.length < (isLoginMode ? 1 : 8)) { showToast('Şifre en az 8 karakter olmalıdır.'); return; }
    const button = $('auth-btn'); button.disabled = true; button.textContent = 'Bağlanıyor…';
    $('auth-desc').textContent = isLoginMode ? 'Kaldığın yerden devam et.' : 'Öğrenme serüvenine katılmak için hesap oluştur.';
    $('auth-desc').setAttribute('aria-live', 'polite');
    try {
        const result = isLoginMode ? await SupabaseLeague.signIn(emailVal,passVal,cloudNeedsUsername?userVal:null) : await SupabaseLeague.signUp(userVal,emailVal,passVal);
        if (result.confirmationRequired) {
            $('setup-password').value = '';
            if (!isLoginMode) toggleAuthMode();
            $('auth-desc').textContent = 'E-postandaki doğrulama bağlantısını aç, ardından giriş yap.';
            showToast('Doğrulama bağlantısı için e-postanı kontrol et.');
        } else loginSuccess(result.profile.username);
    } catch (e) {
        if (/USERNAME_TAKEN|INVALID_USERNAME|duplicate key|PROFILE_REQUIRED/.test(String(e.message))) {
            cloudNeedsUsername=true;
            if(!isLoginMode)toggleAuthMode();
            $('auth-username-field').hidden=false;
            $('auth-desc').textContent='Bu e-posta hesabı için kullanılmayan bir kullanıcı adı seçip yeniden giriş yap.';
        }
        const feedback = SupabaseLeague.authMessage(e);
        if (!/USERNAME_TAKEN|INVALID_USERNAME|duplicate key|PROFILE_REQUIRED/.test(String(e.message))) $('auth-desc').textContent = feedback;
        showToast(feedback);
    }
    finally { button.disabled = false; button.textContent = isLoginMode ? 'Giriş Yap' : 'Kayıt Ol'; }
}

function loginSuccess(username, { notify = true } = {}) {
    cloudNeedsUsername=false;
    currentUser = username;
    StudyStorage.setItem(SESSION_KEY, currentUser);
    $('setup-page').style.display = 'none';
    $('display-username').textContent = '@' + currentUser;
    $('setup-password').value = ''; $('setup-username').value = ''; $('setup-email').value = '';
    loadUserState();                 // bu hesabın kendi beğeni/kayıt/seri/test verisi
    loadProfilePic();
    updateProfileUI();
    syncFeedButtons();
    if (notify) showToast('Hoş geldin @' + username);
    window.dispatchEvent(new Event('lessogro:account-ready'));
    syncVisibleAudio();
    setTimeout(maybeShowInstallBanner, 4000);
}

function logout() {
    askConfirm('Çıkış yap', 'Hesabınızdan çıkış yapmak istediğinize emin misiniz?', () => {
        StudyStorage.removeItem(SESSION_KEY);
        currentUser = null;
        window.LessogroStudio?.clear();
        resetStudioDraft();
        SupabaseLeague.signOut().catch(() => {});
        window.dispatchEvent(new Event('lessogro:account-ready'));
        loadUserState();             // önceki hesabın verisi bellekte kalmasın
        stopFlowAudio();
        closeSettings();
        checkUserSetup();
        loadProfilePic();
        updateProfileUI();
        syncFeedButtons();
    });
}

let settingsReturnFocus = null;
function openSettings() {
    refreshInstallUI();
    window.StudyPreferences?.sync();
    settingsReturnFocus = document.activeElement;
    const modal = $('settings-modal');
    modal.classList.add('active');
    modal.focus({ preventScroll:true });
}
function closeSettings() {
    const modal = $('settings-modal'), wasOpen = modal.classList.contains('active');
    modal.classList.remove('active');
    if (wasOpen && settingsReturnFocus?.isConnected) settingsReturnFocus.focus({ preventScroll:true });
    settingsReturnFocus = null;
}
document.addEventListener('keydown', event => {
    const modal = $('settings-modal');
    if (!modal.classList.contains('active')) return;
    // Üstteki çıkış onayı/şifre dialogu kendi klavye akışını kullanır.
    if (event.defaultPrevented || document.querySelector('.ask-overlay') || document.querySelector('dialog[open]')) return;
    if (event.key === 'Escape') { event.preventDefault(); closeSettings(); return; }
    if (event.key !== 'Tab') return;
    const controls = [...modal.querySelectorAll('button:not(:disabled), [tabindex="0"]')].filter(element => element.getClientRects().length);
    const first = controls[0], last = controls[controls.length - 1];
    if (!first) { event.preventDefault(); return; }
    if (event.shiftKey && (document.activeElement === first || document.activeElement === modal)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || document.activeElement === modal)) { event.preventDefault(); first.focus(); }
});

// ---------- Beğeni / Kaydet ----------
function showBigHeart(reelElement) {
    const heart = reelElement.querySelector('.big-heart-animation');
    if (!heart) return;
    heart.classList.remove('animate-big-heart');
    void heart.offsetWidth;
    heart.classList.add('animate-big-heart');
}

function syncFeedButtons() {
    document.querySelectorAll('#reels-container .reel-item, #single-note-container .reel-item').forEach(reel => {
        const noteId = Number(reel.dataset.dbId);
        const note = notesDatabase.find(n => n.id === noteId);
        if (!note) return;
        const liked = likedNoteIds.includes(noteId);
        const likeBtn = reel.querySelector('.like-btn');
        const saveBtn = reel.querySelector('.save-btn');
        const likeLabel = reel.querySelector('.like-count-label');
        const commentLabel = reel.querySelector('.comment-count-label');
        if (likeBtn) likeBtn.innerHTML = svgHeart(liked);
        if (likeLabel) likeLabel.textContent = (note.fakeLikes || 0) + (liked ? 1 : 0);
        if (saveBtn) saveBtn.innerHTML = svgBookmark(savedNoteIds.includes(noteId));
        if (commentLabel) commentLabel.textContent = note.comments ? note.comments.length : 0;
    });
}

function toggleLike(btn, uid) {
    const note = renderedNotes[uid];
    if (!note || note.isQuiz) return;
    likedNoteIds = likedNoteIds.includes(note.id) ? likedNoteIds.filter(id => id !== note.id) : [...likedNoteIds, note.id];
    saveUser(LIKES_KEY, likedNoteIds);
    syncFeedButtons();
}
function toggleSave(btn, uid) {
    const note = renderedNotes[uid];
    if (!note || note.isQuiz) return;
    savedNoteIds = savedNoteIds.includes(note.id) ? savedNoteIds.filter(id => id !== note.id) : [...savedNoteIds, note.id];
    saveUser(SAVES_KEY, savedNoteIds);
    syncFeedButtons();
}
function toggleModalLike(btn, uid) { toggleLike(btn, uid); updateProfileUI(); }
function toggleModalSave(btn, uid) { toggleSave(btn, uid); updateProfileUI(); }

// ---------- Yorumlar ----------
function openComments(noteId) {
    currentCommentNoteId = noteId;
    const note = notesDatabase.find(n => n.id === noteId);
    if (!note) return;
    const list = $('comments-list');
    if (!note.comments || note.comments.length === 0) {
        list.innerHTML = '<div class="comments-empty">Henüz yorum yok. İlk yorumu sen yap!</div>';
    } else {
        list.innerHTML = note.comments.map(c => `<div class="comment-item"><strong>@${esc(c.user)}</strong><p>${esc(c.text)}</p></div>`).join('');
    }
    $('comments-modal').classList.add('active');
}
function closeComments() { $('comments-modal').classList.remove('active'); $('comment-input').value = ''; }
function postComment() {
    const input = $('comment-input');
    const text = input.value.trim().slice(0, 300);
    if (!text) return;
    if (!currentUser) { showToast('Yorum yapmak için giriş yapmalısın.'); return; }
    const note = notesDatabase.find(n => n.id === currentCommentNoteId);
    if (!note) return;
    (note.comments = note.comments || []).push({ user: currentUser, text });
    saveDB();
    input.value = '';
    openComments(currentCommentNoteId);
    syncFeedButtons();
}
$('comment-input').addEventListener('keydown', e => { if (e.key === 'Enter') postComment(); });

// ---------- Profil ----------
const likeIcon = `<svg viewBox="0 0 24 24" width="12" height="12" fill="white" stroke="white"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
const emptyIcon = `<svg viewBox="0 0 24 24" width="40" height="40" stroke="currentColor" stroke-width="1.5" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`;
const gridItem = (type, note, showLikes) =>
    `<div class="grid-note" data-note-id="${note.id}" onclick="if(!event.target.closest('a,button,.media-attribution')) openSingleNote('${type}', ${note.id})"><img class="grid-photo" alt="" loading="lazy" decoding="async" hidden><div class="grid-photo-credit photo-credit"></div>` +
    (showLikes ? `<div class="like-count">${likeIcon} ${(note.fakeLikes || 0) + (likedNoteIds.includes(note.id) ? 1 : 0)}</div>` : '') + `</div>`;

function fillGrid(containerId, type, notes, emptyMsg, showLikes) {
    $(containerId).innerHTML = notes.length
        ? notes.map(n => gridItem(type, n, showLikes)).join('')
        : `<div class="empty-state">${emptyIcon}<p>${emptyMsg}</p></div>`;
    const byId=new Map(notes.map(n=>[String(n.id),n]));
    $(containerId).querySelectorAll('.grid-note').forEach(item=>{
        const note=byId.get(item.dataset.noteId);
        StudyPhotos.mount(item.querySelector('.grid-photo'),note,{credit:item.querySelector('.photo-credit')});
    });
}

function updateQuizStatUI() {
    let el = $('stat-quiz');
    if (!el) {
        const stats = document.querySelector('.profile-stats');
        if (!stats) return;
        const wrap = document.createElement('div');
        wrap.className = 'stat';
        wrap.innerHTML = `<strong id="stat-quiz">0/0</strong><span>Test</span>`;
        stats.appendChild(wrap);
        el = $('stat-quiz');
    }
    const t = quizStats.correct + quizStats.wrong;
    el.textContent = t ? `${quizStats.correct}/${t}` : '0/0';
    el.title = 'Doğru cevap / toplam test';
}

function updateProfileUI() {
    const myPosts = notesDatabase.filter(n => n.author === currentUser);
    const byIds = ids => ids.map(id => notesDatabase.find(n => n.id === id)).filter(Boolean);
    if ($('stat-posts')) $('stat-posts').textContent = myPosts.length;
    if ($('stat-likes')) $('stat-likes').textContent = likedNoteIds.length;
    if ($('stat-saves')) $('stat-saves').textContent = savedNoteIds.length;
    refreshStreakUI();
    updateQuizStatUI();
    fillGrid('my-posts-tab', 'mine', myPosts, 'Henüz bir not paylaşmadın.', true);
    fillGrid('liked-tab', 'liked', byIds(likedNoteIds), 'Beğendiğin notlar burada görünür.', false);
    fillGrid('saved-tab', 'saved', byIds(savedNoteIds), 'Kaydettiğin notlar burada görünür.', false);
}

function openSingleNote(type, noteId) {
    const note = notesDatabase.find(n => n.id === noteId);
    if (!note) return;
    stopFlowAudio();
    $('single-note-modal').classList.add('active');
    if (modalUid) delete renderedNotes[modalUid];
    const container = $('single-note-container');
    container.innerHTML = '';
    const canDelete = note.cloudBacked ? window.LessogroStudio?.canOwn(note)
        : note.id > 1e11 && note.author === currentUser;
    $('modal-delete-container').innerHTML = canDelete
        ? `<button class="delete-btn" aria-label="Sil" onclick="deleteMyNote(${note.id})"><svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>`
        : '';
    createReelElement(note, container, true);
    selectNoteAudio(note, container.querySelector('.reel-item'));
}

function closeSingleNote() {
    $('single-note-modal').classList.remove('active');
    pauseAudio();
    syncVisibleAudio();
}

const deletingStudioPosts = new Set();
function deleteMyNote(id) {
    const note = notesDatabase.find(n => n.id === id), owner = currentUser;
    if (!note || deletingStudioPosts.has(id)) return;
    const owns = () => currentUser === owner && (note.cloudBacked
        ? window.LessogroStudio?.canOwn(note) : note.id > 1e11 && note.author === owner);
    if (!owns()) { showToast('Yalnız kendi gönderini silebilirsin.'); return; }
    askConfirm('Gönderiyi sil', 'Bu gönderi kalıcı olarak silinecek. Emin misiniz?', async () => {
        if (deletingStudioPosts.has(id) || !owns()) return;
        deletingStudioPosts.add(id);
        try {
            // Sahiplik ve güncel üretici izni sunucuda tekrar denetlenir.
            if (note.cloudBacked) await LessogroStudio.remove(id);
            if (note.cloudBacked) ++studioPostsMutation;
            notesDatabase = notesDatabase.filter(n => n.id !== id);
            saveDB();
            if (currentUser === owner) {
                likedNoteIds = likedNoteIds.filter(x => x !== id);
                savedNoteIds = savedNoteIds.filter(x => x !== id);
                saveUser(LIKES_KEY, likedNoteIds);
                saveUser(SAVES_KEY, savedNoteIds);
            }
            closeSingleNote(); updateProfileUI(); loadInitialReels();
        } catch (error) { showToast(error.message || 'Gönderi silinemedi. Yeniden deneyebilirsin.'); }
        finally { deletingStudioPosts.delete(id); }
    });
}

// ---------- Profil resmi ----------
const profileImage = $('profile-image');
const profilePlaceholder = $('profile-placeholder');

function showProfilePic(src) {
    profileImage.src = src;
    profileImage.style.display = 'block';
    profilePlaceholder.style.display = 'none';
}
function loadProfilePic() {
    const saved = currentUser ? StudyStorage.getItem('LessogroPP_' + currentUser) : null;
    if (saved) showProfilePic(saved);
    else if (profileImage) { profileImage.style.display = 'none'; profilePlaceholder.style.display = 'flex'; }
}

$('pp-upload').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file || !currentUser) return;
    const reader = new FileReader();
    reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
            const size = 256, s = Math.min(img.width, img.height);
            const canvas = document.createElement('canvas');
            canvas.width = canvas.height = size;
            canvas.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
            const data = canvas.toDataURL('image/jpeg', 0.8);
            // DİKKAT: burada store() kullanılmaz — JSON sarmalaması data URL'yi bozar
            const saved=StudyStorage.setItem('LessogroPP_' + currentUser,data);
            if(!saved){showProfilePic(data);showToast('Fotoğraf bu oturumda gösteriliyor; tarayıcı kalıcı kayda izin vermedi.');return;}
            showProfilePic(data);
            showToast('Profil fotoğrafı güncellendi.');
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
});

// ---------- İÇERİK STÜDYOSU — mevcut Supabase Auth onayı ----------
const COURSES = ["Tarih", "Coğrafya", "Vatandaşlık", "Müzecilik", "Edebiyat", "Psikoloji", "Astronomi", "Biyoloji",
    "Sanat", "Felsefe", "Fizik", "Kimya", "Matematik", "Müzik", "Tıp", "Teknoloji", "Mimari", "İngilizce"];

let studioImage = null, studioAudio = null;
let studioAccessVersion = 0, studioDraftVersion = 0, studioOwner = null, studioAuthId = null;
let studioBusy = false, studioSubmission = null, studioImageLoading = false, studioAudioLoading = false;
try { StudyStorage.removeItem('Lessogro_CreatorMode'); } catch (e) { }   // eski ayarı temizle

function showStudioAccess(approved, message = '') {
    const form = $('add-note-form');
    const locked = document.querySelector('#add-page .locked-state');
    if (!form || !locked) return;
    form.style.display = approved ? 'flex' : 'none';
    locked.style.display = approved ? 'none' : 'flex';
    if ($('studio-access-status')) {
        $('studio-access-status').textContent = message;
        $('studio-access-status').hidden = !message;
    }
    if ($('studio-retry')) $('studio-retry').hidden = approved || !message
        || !currentUser || message === 'Üretici erişimi doğrulanıyor…';
    if (approved) buildStudioForm();
}
function resetStudioDraft() {
    ++studioDraftVersion;
    studioOwner = currentUser; studioImage = null; studioAudio = null; studioSubmission = null;
    studioImageLoading = false; studioAudioLoading = false;
    $('add-note-form')?.reset();
    if ($('bg-preview')) $('bg-preview').textContent = '';
    if ($('audio-preview')) $('audio-preview').textContent = '';
}
async function applyStudioAccess() {
    const version = ++studioAccessVersion, owner = currentUser;
    if (studioOwner !== owner) resetStudioDraft();
    // Ekran kilidi izin sonucu gelmeden kaldırılmaz. Bu sonuç paylaşım yetkisi değildir.
    showStudioAccess(false, owner ? 'Üretici erişimi doğrulanıyor…' : 'Paylaşmak için hesabına giriş yap.');
    if (!owner || !window.LessogroStudio) return;
    try {
        const access = await LessogroStudio.access({force:true});
        if (version !== studioAccessVersion || owner !== currentUser) return;
        showStudioAccess(access.approved && access.username === owner);
    } catch (error) {
        if (version === studioAccessVersion && owner === currentUser)
            showStudioAccess(false, error.message || 'Üretici erişimi doğrulanamadı. Yeniden deneyebilirsin.');
    }
}
let studioPostsJob = null, studioPostsMutation = 0;
async function syncStudioPosts() {
    if (studioPostsJob || !window.LessogroStudio || !navigator.onLine) return studioPostsJob;
    const version = studioPostsMutation;
    studioPostsJob = (async () => {
        try {
            const posts = await LessogroStudio.list();
            // Eski bir liste yanıtı yeni yayınlanan/silinen gönderiyi geri alamaz.
            if (version !== studioPostsMutation) return;
            const previous = new Map(notesDatabase.map(n => [n.id,n]));
            const savedComments = load(DB_KEY,null)?.comments || {};
            const incoming = new Map(posts.map(n => {
                n.gradient = gradientFor(n.course);
                n.comments = previous.get(n.id)?.comments || savedComments[n.id] || [];
                return [n.id,n];
            }));
            const merged = notesDatabase.filter(n => !n.cloudBacked || incoming.has(n.id))
                .map(n => incoming.get(n.id) || n);
            const newPosts = posts.filter(n => !previous.has(n.id));
            notesDatabase = newPosts.concat(merged);
            updateProfileUI(); // Mevcut akışı/sesleri yeniden başlatma veya kaydırma konumunu sıfırlama.
        } catch { /* Ağ/kurulum hatası içerikleri ve diğer ekranları kilitlemez. */ }
        finally {
            studioPostsJob = null;
            if (version !== studioPostsMutation) setTimeout(syncStudioPosts,0);
        }
    })();
    return studioPostsJob;
}

function buildStudioForm() {
    const form = $('add-note-form');
    if (!form || form.dataset.ready) return;
    form.dataset.ready = '1';

    // Ders adını serbest metin yerine listeden seçtir (alakasız filtre sorununu önler)
    const courseInput = $('add-course');
    if (courseInput && courseInput.tagName === 'INPUT') {
        const sel = document.createElement('select');
        sel.id = 'add-course';
        sel.className = 'studio-select';
        sel.innerHTML = COURSES.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
        courseInput.replaceWith(sel);
    }
    // Müzik seçimi (telifsiz kütüphane) — kullanıcı cihazından da yükleyebilir
    const audioGroup = $('upload-audio') ? $('upload-audio').closest('.input-group') : null;
    if (audioGroup && !$('add-music')) {
        const box = document.createElement('div');
        box.className = 'input-group';
        box.innerHTML = `<label>Müzik (telifsiz kütüphane)</label>
            <select id="add-music" class="studio-select">
                <option value="auto">Otomatik (derse göre)</option>
                ${MUSIC_LIBRARY.map((m, i) => `<option value="${i}">${esc(m.artist)} – ${esc(m.title)} (${esc(m.license)})</option>`).join('')}
            </select>`;
        audioGroup.parentNode.insertBefore(box, audioGroup);
    }
    const label = audioGroup ? audioGroup.querySelector('label') : null;
    if (label) label.textContent = 'Müzik — kendi dosyan (isteğe bağlı, en fazla 1.5 MB)';

    $('upload-bg').addEventListener('change', onStudioImage);
    $('upload-audio').addEventListener('change', onStudioAudio);
    form.addEventListener('submit', onStudioSubmit);
}

function compressImage(file, maxW, quality) {
    return new Promise(resolve => {
        const fr = new FileReader();
        fr.onload = () => {
            const img = new Image();
            img.onload = () => {
                const scale = Math.min(1, maxW / img.width);
                const cv = document.createElement('canvas');
                cv.width = Math.round(img.width * scale);
                cv.height = Math.round(img.height * scale);
                cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
                resolve(cv.toDataURL('image/jpeg', quality));
            };
            img.onerror = () => resolve(null);
            img.src = fr.result;
        };
        fr.onerror = () => resolve(null);
        fr.readAsDataURL(file);
    });
}

async function onStudioImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    const version = studioDraftVersion;
    studioImageLoading = true;
    try {
        let data = await compressImage(file, 1080, 0.78);
        if (data && data.length > 900000) data = await compressImage(file, 800, 0.6);
        if (version !== studioDraftVersion) return;
        if (data?.length > 900000) { showToast('Görsel çok büyük. Daha küçük bir görsel seçebilirsin.'); data = null; }
        studioImage = data;
        $('bg-preview').innerHTML = data
            ? `<img src="${data}" alt="" class="thumb-preview"> Görsel hazır`
            : 'Görsel okunamadı.';
    } finally {
        if (version === studioDraftVersion) studioImageLoading = false;
        e.target.value = '';
    }
}

function onStudioAudio(e) {
    const file = e.target.files[0];
    if (!file) return;
    const version = studioDraftVersion;
    if (file.size > 1.5 * 1024 * 1024) {
        studioAudio = null;
        $('audio-preview').textContent = 'Dosya çok büyük (en fazla 1.5 MB). Kütüphaneden bir parça seçebilirsin.';
        e.target.value = '';
        return;
    }
    const extension = file.name.split('.').pop().toLowerCase();
    const fallbackMime = {mp3:'audio/mpeg',m4a:'audio/mp4',mp4:'audio/mp4',ogg:'audio/ogg',
        wav:'audio/wav',webm:'audio/webm',aac:'audio/aac',flac:'audio/flac'};
    const mime = /^audio\/(mpeg|mp3|mp4|ogg|wav|x-wav|webm|aac|x-m4a|m4a|flac)$/.test(file.type)
        ? file.type : fallbackMime[extension];
    if (!mime) {
        studioAudio = null;
        $('audio-preview').textContent = 'Ses biçimi desteklenmiyor. MP3, M4A, WAV, OGG veya WebM seçebilirsin.';
        e.target.value = ''; return;
    }
    studioAudioLoading = true;
    const fr = new FileReader();
    fr.onload = () => {
        if (version !== studioDraftVersion) return;
        studioAudioLoading = false;
        studioAudio = String(fr.result).replace(/^data:[^,]*,/,`data:${mime};base64,`);
        $('audio-preview').textContent = 'Ses dosyası hazır';
    };
    fr.onerror = () => {
        if (version !== studioDraftVersion) return;
        studioAudioLoading = false; $('audio-preview').textContent = 'Ses dosyası okunamadı.';
    };
    fr.readAsDataURL(file);
    e.target.value = '';
}

async function onStudioSubmit(e) {
    e.preventDefault();
    if (studioBusy) return;
    if (!currentUser) { showToast('Paylaşmak için önce giriş yapmalısın.'); return; }
    if (studioImageLoading || studioAudioLoading) { showToast('Dosyanın hazırlanması bitince paylaşabilirsin.'); return; }
    const courseEl = $('add-course');
    const course = (courseEl.value || '').trim();
    const text = ($('add-text').value || '').trim().slice(0, 400);
    if (!course || text.length < 10) { showToast('Ders seçin ve en az 10 karakterlik bir not yazın.'); return; }

    const musicIdx = $('add-music') ? $('add-music').value : 'auto';
    const owner = currentUser, version = studioDraftVersion;
    const payload = {course,text,img:studioImage || null,customAudio:studioAudio || null,
        musicIndex:musicIdx === 'auto' ? null : Number(musicIdx)};
    const signature = JSON.stringify(payload);
    const button = e.target.querySelector('[type="submit"]');
    const controls = [...e.target.querySelectorAll('input,select,textarea,button')]
        .map(el => ({el,disabled:el.disabled}));
    controls.forEach(({el}) => { el.disabled = true; });
    studioBusy = true; button.disabled = true; button.textContent = 'Paylaşılıyor…';
    try {
        if (!studioSubmission || studioSubmission.owner !== owner || studioSubmission.signature !== signature)
            studioSubmission = {owner,signature,clientId:LessogroStudio.newClientId()};
        // Yazma izni ve author/owner sunucudan gelir; yerel kayıtla izin atlanamaz.
        const note = await LessogroStudio.publish({...payload,clientId:studioSubmission.clientId});
        ++studioPostsMutation;
        if (version !== studioDraftVersion || owner !== currentUser) return;
        if (!notesDatabase.some(n => n.id === note.id)) {
            note.gradient = gradientFor(note.course); notesDatabase.unshift(note);
        }
        resetStudioDraft(); updateProfileUI();
        showToast('Gönderiniz yayınlandı!', 'party'); switchTab('profile');
    } catch (error) {
        if (version === studioDraftVersion && owner === currentUser) {
            showToast(error.message || 'Gönderi kaydedilemedi. Formdaki içeriğin korunuyor.');
            applyStudioAccess();
        }
    } finally {
        studioBusy = false; button.disabled = false; button.textContent = 'Paylaş';
        controls.forEach(({el,disabled}) => { el.disabled = disabled; });
    }
}

window.addEventListener('lessogro:studio-access', e => {
    if (!e.detail?.approved) {
        if (e.detail?.reason === 'clear') ++studioAccessVersion;
        showStudioAccess(false);
    }
});
window.addEventListener('lessogro:account-ready', () => { applyStudioAccess(); });
window.addEventListener('lessogro:cloud-auth', e => {
    if (studioAuthId !== (e.detail?.userId || null)) {
        studioAuthId = e.detail?.userId || null; resetStudioDraft();
    }
    if (e.detail?.event === 'SIGNED_OUT' || e.detail?.recovering) {
        ++studioAccessVersion; showStudioAccess(false); resetStudioDraft(); return;
    }
    // Auth callback tamamlandıktan sonra; içinde tekrar Auth çağrısı yapılmaz.
    if (currentUser) applyStudioAccess();
});
window.addEventListener('online', () => { applyStudioAccess(); syncStudioPosts(); });

// ---------- PWA: ana ekrana ekleme ----------
// Meta etiketler, manifest ve ikonlar index.html içinde sabit durur (iOS Safari bunları baştan görmek zorunda).
const isStandalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) ||
    (window.matchMedia && matchMedia('(display-mode: fullscreen)').matches) || window.navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const INSTALL_DISMISS_KEY = 'Lessogro_InstallDismissed';
let deferredInstall = null;

window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();               // tarayıcının kendi küçük çubuğunu bastır, kendi butonumuzu göster
    deferredInstall = e;
    refreshInstallUI();
    maybeShowInstallBanner();
});
window.addEventListener('appinstalled', () => {
    deferredInstall = null;
    hideInstallBanner();
    refreshInstallUI();
    showToast('Lessogro ana ekrana eklendi', 'party');
});

function refreshInstallUI() {
    const btn = $('install-option');
    if (btn) btn.style.display = isStandalone() ? 'none' : 'flex';
}

function showIosInstallHelp() {
    askConfirm('Ana Ekrana Ekle', 'Safari\'de alttaki Paylaş (yukarı oklu kare) simgesine dokun, ardından "Ana Ekrana Ekle"yi seç. Lessogro adres çubuğu olmadan tam ekran açılır.', () => { });
}

async function installApp() {
    hideInstallBanner();
    if (deferredInstall) {
        const ev = deferredInstall;
        deferredInstall = null;
        try {
            ev.prompt();
            const choice = await ev.userChoice;
            if (choice && choice.outcome === 'accepted') showToast('Yükleniyor…');
        } catch (e) { }
        return;
    }
    if (isIOS()) { showIosInstallHelp(); return; }
    askConfirm('Ana Ekrana Ekle', 'Tarayıcı menüsünü (⋮) aç ve "Uygulamayı yükle" veya "Ana ekrana ekle" seçeneğine dokun.', () => { });
}

function hideInstallBanner() {
    const b = $('install-banner');
    if (b) b.classList.remove('active');
}
function dismissInstallBanner() {
    hideInstallBanner();
    try { StudyStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now())); } catch (e) { }
}
function maybeShowInstallBanner() {
    const b = $('install-banner');
    if (!b || isStandalone()) return;
    let last = 0;
    try { last = Number(StudyStorage.getItem(INSTALL_DISMISS_KEY)) || 0; } catch (e) { }
    if (Date.now() - last < 7 * 86400000) return;              // kapatılınca 7 gün sorma
    if (!deferredInstall && !isIOS()) return;                  // Android/PC: tarayıcı hazır olunca; iOS: her zaman
    if ($('setup-page').style.display === 'flex') return;      // giriş ekranındayken rahatsız etme
    $('install-banner-text').textContent = isIOS() ? 'Ana ekrana ekle, tam ekran kullan' : 'Uygulamayı yükle, tam ekran kullan';
    $('install-banner-btn').textContent = isIOS() ? 'Nasıl?' : 'Yükle';
    b.classList.add('active');
}

// Uygulama arka plana gidince müzik dursun, dönünce kaldığı kartın müziği devam etsin
document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseAudio();
    else {
        syncVisibleAudio();
        if ($('reels-page').classList.contains('active')) playActive();
    }
});

function setupPWA() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
        navigator.serviceWorker.register('sw.js').catch(() => { });
    }
    refreshInstallUI();
    setTimeout(maybeShowInstallBanner, 6000);
}

// ---------- Başlat ----------
// Dış CDN beklenirken de içerik/PWA açılabilsin.
document.addEventListener('DOMContentLoaded', () => {
    migrateLegacyData();
    loadUserState();
    checkUserSetup();
    applyStudioAccess();
    if (currentUser) { loadProfilePic(); updateProfileUI(); }
    refreshStreakUI();
    loadInitialReels();
    setupPWA();
    syncCloudAccount();
    syncStudioPosts();
});

let cloudAccountVersion = 0;
async function syncCloudAccount({ notify = true } = {}) {
    const version = ++cloudAccountVersion;
    if (SupabaseLeague.passwordRecoveryState?.()?.pending) return;
    try {
        const account = await SupabaseLeague.restore();
        if (version !== cloudAccountVersion || SupabaseLeague.passwordRecoveryState?.()?.pending) return;
        if (account && account.username !== currentUser) loginSuccess(account.username, { notify });
        else if (account) { checkUserSetup(); window.dispatchEvent(new Event('lessogro:account-ready')); }
        else if (!account && currentUser) {
            currentUser = null; StudyStorage.removeItem(SESSION_KEY);
            loadUserState(); checkUserSetup(); updateProfileUI(); syncFeedButtons();
            window.dispatchEvent(new Event('lessogro:account-ready'));
        }
        SupabaseLeague.flushScores();
    } catch { checkUserSetup(); /* Çevrimdışında son hesabın cihazdaki dersleri erişilebilir kalır. */ }
}
window.addEventListener('lessogro:cloud-auth', e => {
    if (e.detail.event === 'PASSWORD_RECOVERY') { ++cloudAccountVersion; stopFlowAudio(); checkUserSetup(); return; }
    if (e.detail.recovering || SupabaseLeague.passwordRecoveryState?.()?.pending) return;
    if (['INITIAL_SESSION','SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(e.detail.event)) syncCloudAccount();
});
window.addEventListener('lessogro:auth-dialog', syncVisibleAudio);
window.addEventListener('lessogro:recovery-finished', () => {
    syncCloudAccount({ notify: false });
    syncVisibleAudio();
});





// Lig kurulumu/ağ hatası ders akışının girişini engellemez.
async function continueAsGuest() {
    const b=$('auth-guest');b.disabled=true;
    try {
        const p=await SupabaseLeague.enterGuest();loginSuccess(p.username);
        if(p.localGuest && p.reason==='anonymous_provider_disabled')showToast('Misafir ilerlemen bu cihazda saklanır. Bulut ligi için hesabına giriş yap.');
    } finally {b.disabled=false;}
}
window.addEventListener('lessogro:guest-ready',e=>{if(currentUser===e.detail.username)window.dispatchEvent(new Event('lessogro:account-ready'));});
```

## index.html

```html
<!DOCTYPE html>
<html lang="tr" data-theme="dark" data-effects="off">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, interactive-widget=resizes-content">
    <title>Lessogro</title>

    <!-- PWA: ana ekrana ekle → adres çubuğu olmadan tam ekran uygulama -->
    <link rel="manifest" href="manifest.json">
    <meta name="theme-color" content="#000000">
    <script src="storage.js"></script>
    <script src="preferences.js"></script>
    <meta name="application-name" content="Lessogro">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-title" content="Lessogro">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="format-detection" content="telephone=no">
    <link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
    <link rel="apple-touch-icon" href="apple-touch-icon.png">
    <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="cloze.css">
    <link rel="stylesheet" href="league.css">
    <link rel="stylesheet" href="responsive.css">
    <link rel="stylesheet" href="media.css">
    <link rel="stylesheet" href="password-reset.css">
    <link rel="stylesheet" href="preferences.css">
    <link rel="stylesheet" href="learning-path.css">
    <link rel="stylesheet" href="ink.css">
    <link rel="stylesheet" href="test-layout.css">
    <link rel="stylesheet" href="course-search.css">
    <link rel="stylesheet" href="path-screen.css">
    <link rel="modulepreload" href="image-loader.js">
    <link rel="preconnect" href="https://upload.wikimedia.org">
    <link rel="preconnect" href="https://thumb.wikimedia.org">
    <link rel="preconnect" href="https://commons.wikimedia.org" crossorigin>
    <link rel="preconnect" href="https://images.unsplash.com">
</head>
<body>

    <div id="setup-page" class="setup-overlay">
        <div class="setup-box">
            <div class="setup-logo">Lessogro</div>
            <h2 id="auth-title">Kayıt Ol</h2>
            <p id="auth-desc">Öğrenme serüvenine katılmak için bir hesap oluştur.</p>
            
            <div class="input-wrapper" id="auth-username-field">
                <span class="at-symbol">@</span>
                <input type="text" id="setup-username" placeholder="kullanici_adi" autocomplete="off">
            </div>
            <div class="input-wrapper">
                <span class="at-symbol">✉</span>
                <input type="email" id="setup-email" placeholder="E-posta adresin" autocomplete="email" aria-label="E-posta adresin">
            </div>
            
            <div class="input-wrapper">
                <span class="at-symbol" data-ico="lock" data-size="16"></span>
                <input type="password" id="setup-password" placeholder="Şifreniz (en az 8 karakter)" autocomplete="new-password">
            </div>
            
            <button onclick="handleAuth()" class="setup-btn" id="auth-btn">Kayıt Ol</button>
            <button type="button" id="auth-forgot" class="pw-forgot text-sm text-amber-500 hover:text-amber-400" aria-haspopup="dialog" aria-controls="forgot-password-modal" hidden>Şifremi Unuttum?</button>
            <button type="button" id="auth-guest" class="auth-guest" onclick="continueAsGuest()">Misafir olarak devam et</button>
            <p class="auth-switch" onclick="toggleAuthMode()">Zaten hesabın var mı? <b>Giriş Yap</b></p>
        </div>
    </div>

    <!-- Toast Bildirimi (Paylaşım vb. için) -->
    <div id="toast" class="toast"></div>

    <!-- v29: Tailwind sınıfları + mevcut projeye özel password-reset.css. -->
    <dialog id="forgot-password-modal" class="pw-dialog rounded-2xl border border-zinc-800 bg-zinc-900 text-zinc-100 shadow-2xl" aria-labelledby="forgot-password-title" aria-describedby="forgot-password-desc">
        <form id="forgot-password-form" class="pw-panel p-6 sm:p-8">
            <div class="pw-heading flex items-start justify-between gap-4">
                <div>
                    <span class="pw-eyebrow text-xs font-semibold uppercase tracking-widest text-amber-500">LESSOGRO</span>
                    <h2 id="forgot-password-title" class="pw-title mt-2 text-xl font-semibold">Şifremi Unuttum</h2>
                </div>
                <button type="button" class="pw-close rounded-xl text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="request" aria-label="Şifre sıfırlama penceresini kapat">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
                </button>
            </div>
            <p id="forgot-password-desc" class="pw-description mt-3 text-sm leading-relaxed text-zinc-400">Hesabına bağlı e-posta adresini yaz. Yeni şifreni belirlemek için sana bir bağlantı gönderelim.</p>
            <label for="forgot-password-email" class="pw-label mt-6 block text-sm font-medium">E-posta adresi</label>
            <input id="forgot-password-email" name="email" type="email" class="pw-input mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-base text-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20" placeholder="ornek@eposta.com" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" required aria-describedby="forgot-password-status">
            <p id="forgot-password-status" class="pw-status mt-4 text-sm" role="status" aria-live="polite" aria-atomic="true"></p>
            <button id="forgot-password-submit" type="submit" class="pw-primary mt-5 w-full rounded-xl bg-amber-500 px-4 py-3 font-semibold text-zinc-950 hover:bg-amber-600 disabled:cursor-wait disabled:opacity-60">Bağlantıyı Gönder</button>
            <button type="button" class="pw-secondary mt-3 w-full rounded-xl px-4 py-3 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="request">Girişe Dön</button>
        </form>
    </dialog>

    <dialog id="new-password-modal" class="pw-dialog rounded-2xl border border-zinc-800 bg-zinc-900 text-zinc-100 shadow-2xl" aria-labelledby="new-password-title" aria-describedby="new-password-desc">
        <form id="new-password-form" class="pw-panel p-6 sm:p-8">
            <div class="pw-heading flex items-start justify-between gap-4">
                <div>
                    <span class="pw-eyebrow text-xs font-semibold uppercase tracking-widest text-amber-500">HESAP GÜVENLİĞİ</span>
                    <h2 id="new-password-title" class="pw-title mt-2 text-xl font-semibold">Yeni Şifre Belirle</h2>
                </div>
                <button type="button" class="pw-close rounded-xl text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="recovery" aria-label="Yeni şifre penceresini kapat">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
                </button>
            </div>
            <p id="new-password-desc" class="pw-description mt-3 text-sm leading-relaxed text-zinc-400">Hesabın için yeni bir şifre seç. En az 6 karakter kullanmalısın.</p>
            <label for="new-password-input" class="pw-label mt-6 block text-sm font-medium">Yeni şifre</label>
            <input id="new-password-input" name="password" type="password" class="pw-input mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-base text-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20" placeholder="En az 6 karakter" autocomplete="new-password" minlength="6" required aria-describedby="new-password-status">
            <label for="new-password-confirm" class="pw-label mt-4 block text-sm font-medium">Yeni şifre (tekrar)</label>
            <input id="new-password-confirm" name="passwordConfirm" type="password" class="pw-input mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-base text-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20" placeholder="Yeni şifreni tekrar yaz" autocomplete="new-password" minlength="6" required aria-describedby="new-password-status">
            <p id="new-password-status" class="pw-status mt-4 text-sm" role="status" aria-live="polite" aria-atomic="true"></p>
            <button id="new-password-submit" type="submit" class="pw-primary mt-5 w-full rounded-xl bg-amber-500 px-4 py-3 font-semibold text-zinc-950 hover:bg-amber-600 disabled:cursor-wait disabled:opacity-60">Şifreyi Güncelle</button>
            <button type="button" class="pw-secondary mt-3 w-full rounded-xl px-4 py-3 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="recovery">Şimdi değil</button>
        </form>
    </dialog>
    <div id="password-reset-toast" class="pw-toast rounded-2xl border border-amber-500/30 bg-zinc-900 text-zinc-100" role="status" aria-live="polite" aria-atomic="true" hidden></div>

    <div class="app-container">
        
        <div id="top-controls" class="top-controls">
            <div class="top-header-row">
                <div class="brand-group">
                    <div class="logo">Lessogro</div>
                    <!-- AŞAMA 2: Günlük Seri Rozeti -->
                    <div class="streak-badge" id="streak-badge" onclick="showStreakInfo()">
                        <span class="streak-ico" data-ico="flame" data-size="16"></span><span id="streak-count">1</span>
                    </div>
                </div>
            </div>

            <!-- v37: yalnız seçili ders; diğer dersler arama alanında. -->
            <div class="category-filter-bar" id="category-filter-bar">
                <button type="button" id="selected-course-chip" class="filter-chip active" data-course="all" aria-haspopup="dialog" aria-controls="course-search-dialog" aria-expanded="false">
                    <span id="selected-course-label">Tümü</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </button>
            </div>
        </div>

        <!-- Ana sayfa yenileme göstergesi -->
        <div id="refresh-indicator" class="refresh-indicator" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="white" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.2-8.56"></path><polyline points="21 3 21 9 15 9"></polyline></svg>
        </div>

        <div id="reels-page" class="page active">
            <div class="reels-container" id="reels-container"></div>
        </div>

        <div id="add-page" class="page">
            <div class="page-title">İçerik Stüdyosu</div>
            <div class="locked-state">
                <div class="lock-icon-wrapper">
                    <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                </div>
                <h3>Onaylı İçerik Üreticisi Değilsiniz</h3>
                <p>Platformdaki eğitim ve içerik kalitesini korumak adına, şu an sadece onaylı hesaplar gönderi paylaşabilir.</p>
                <p id="studio-access-status" role="status" aria-live="polite" hidden></p>
                <button id="studio-retry" type="button" class="apply-btn" onclick="applyStudioAccess()" hidden>Yeniden dene</button>
                <button class="apply-btn" onclick="alert('İçerik üreticisi başvuru sistemi çok yakında aktif edilecektir. Anlayışınız için teşekkürler!')">Üretici Başvurusu Yap</button>
            </div>

            <form id="add-note-form" class="add-form" style="display: none;">
                <div class="input-group">
                    <label>Dersin Adı</label>
                    <input type="text" id="add-course" placeholder="Örn: Coğrafya" required autocomplete="off">
                </div>
                <div class="input-group">
                    <label>Not İçeriği</label>
                    <textarea id="add-text" placeholder="Bilinmesi gereken önemli detay..." required></textarea>
                </div>
                <div class="input-group">
                    <label>Arka Plan Görseli</label>
                    <button type="button" class="upload-btn" onclick="document.getElementById('upload-bg').click()">Galeriden Seç</button>
                    <input type="file" id="upload-bg" accept="image/*" style="display: none;">
                    <div id="bg-preview" class="file-preview"></div>
                </div>
                <div class="input-group">
                    <label>Müzik (İsteğe Bağlı)</label>
                    <button type="button" class="upload-btn" onclick="document.getElementById('upload-audio').click()">Ses Dosyası Yükle</button>
                    <input type="file" id="upload-audio" accept="audio/*" style="display: none;">
                    <div id="audio-preview" class="file-preview"></div>
                </div>
                <button type="submit" class="submit-btn">Paylaş</button>
            </form>
        </div>

        <div id="profile-page" class="page">
            <div class="profile-header">
                <button type="button" class="settings-btn" onclick="openSettings()" aria-label="Ayarları aç" aria-haspopup="dialog" aria-controls="settings-modal">
                    <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                </button>

                <div class="profile-pic-wrapper" onclick="document.getElementById('pp-upload').click()">
                    <img id="profile-image" src="" alt="PP" style="display: none;">
                    <div id="profile-placeholder" class="profile-pic">
                        <svg viewBox="0 0 24 24" width="40" height="40" stroke="#666" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    </div>
                    <div class="edit-badge">
                        <svg viewBox="0 0 24 24" width="14" height="14" stroke="white" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                    </div>
                </div>
                <input type="file" id="pp-upload" accept="image/*" style="display: none;">
                
                <h2 id="display-username">@kullanici</h2>
                <div class="profile-stats">
                    <div class="stat"><strong id="stat-posts">0</strong><span>Gönderi</span></div>
                    <div class="stat"><strong id="stat-likes">0</strong><span>Beğeni</span></div>
                    <div class="stat"><strong id="stat-saves">0</strong><span>Kaydedilen</span></div>
                    <!-- AŞAMA 2: Profil Seri Göstergesi -->
                    <div class="stat"><strong id="stat-streak"><span data-ico="flame" data-size="20"></span><span>1</span></strong><span>Seri</span></div>
                </div>
            </div>
            
            <div class="profile-tabs">
                <div class="tab-btn active" onclick="switchProfileTab('my-posts-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg></div>
                <div class="tab-btn" onclick="switchProfileTab('liked-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></div>
                <div class="tab-btn" onclick="switchProfileTab('saved-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg></div>
            </div>

            <div id="my-posts-tab" class="profile-content active"></div>
            <div id="liked-tab" class="profile-content"></div>
            <div id="saved-tab" class="profile-content"></div>
        </div>

        <div id="single-note-modal" class="full-screen-modal">
            <div class="modal-header-controls">
                <button class="back-btn" onclick="closeSingleNote()"><svg viewBox="0 0 24 24" width="24" height="24" stroke="white" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg></button>
                <div id="modal-delete-container"></div>
            </div>
            <div id="single-note-container" class="reel-item" style="padding-bottom:0;"></div>
        </div>

        <div id="comments-modal" class="comments-modal">
            <div class="comments-header">
                <h3>Yorumlar</h3>
                <button onclick="closeComments()" aria-label="Kapat"><span data-ico="close" data-size="22"></span></button>
            </div>
            <div id="comments-list" class="comments-list"></div>
            <div class="comment-input-area">
                <input type="text" id="comment-input" placeholder="Bir yorum ekle..." autocomplete="off">
                <button onclick="postComment()">Paylaş</button>
            </div>
        </div>

        <div id="settings-modal" class="settings-modal" role="dialog" aria-modal="true" aria-labelledby="settings-title" tabindex="-1">
            <div class="settings-header">
                <h3 id="settings-title">Ayarlar</h3>
                <button onclick="closeSettings()" aria-label="Kapat"><span data-ico="close" data-size="22"></span></button>
            </div>
            <div class="settings-content">
                <section class="preferences-panel rounded-2xl border border-zinc-800 bg-zinc-950 p-5" aria-labelledby="preferences-title">
                    <h4 id="preferences-title" class="preferences-heading text-base font-semibold">Görünüm ve performans</h4>
                    <p class="preferences-description mt-2 text-sm text-zinc-400">Lessogro’yu sana uygun şekilde kullan.</p>
                    <fieldset class="preference-group mt-5">
                        <legend class="preference-label text-sm font-medium">Tema</legend>
                        <div class="theme-options mt-2 grid grid-cols-2 gap-3">
                            <button type="button" id="pref-theme-dark" class="theme-option rounded-xl border px-4 py-3" aria-pressed="true">
                                <span class="theme-swatch theme-swatch-dark" aria-hidden="true"></span><span>Siyah</span>
                            </button>
                            <button type="button" id="pref-theme-light" class="theme-option rounded-xl border px-4 py-3" aria-pressed="false">
                                <span class="theme-swatch theme-swatch-light" aria-hidden="true"></span><span>Açık</span>
                            </button>
                        </div>
                    </fieldset>
                    <div class="preference-effects-row mt-5 flex items-center justify-between gap-4">
                        <div>
                            <span id="pref-effects-label" class="preference-label text-sm font-medium">Performans modu</span>
                            <p id="pref-effects-description" class="preferences-description mt-2 text-sm text-zinc-400">Ses efektleri kapalı. Müzik tercihin ayrı tutulur.</p>
                        </div>
                        <button type="button" id="pref-effects-toggle" class="preference-switch rounded-full" role="switch" aria-checked="true" aria-labelledby="pref-effects-label" aria-describedby="pref-effects-description">
                            <span class="preference-switch-thumb" aria-hidden="true"></span>
                        </button>
                    </div>
                    <p id="preferences-status" class="preference-status mt-4 text-xs text-zinc-400" role="status" aria-live="polite" aria-atomic="true"></p>
                </section>
                <button class="settings-option" id="install-option" onclick="installApp()" style="display:none;">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"></path><polyline points="7 10 12 15 17 10"></polyline><path d="M5 21h14"></path></svg>
                    Ana Ekrana Ekle (Uygulamayı Yükle)
                </button>
                <button class="settings-option text-danger" onclick="logout()">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                    Hesaptan Çıkış Yap
                </button>
            </div>
        </div>

        <div id="install-banner" class="install-banner" role="region" aria-label="Uygulamayı yükle">
            <img src="icon-192.png" alt="" width="40" height="40">
            <span id="install-banner-text">Ana ekrana ekle, tam ekran kullan</span>
            <button id="install-banner-btn" onclick="installApp()">Yükle</button>
            <button class="install-x" aria-label="Kapat" onclick="dismissInstallBanner()"><span data-ico="close" data-size="16"></span></button>
        </div>

        <nav class="bottom-nav">
            <button class="nav-btn active" id="nav-reels" aria-label="Ana sayfa (yenile)" onclick="onHomeTap()"><svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg></button>
            <button class="nav-btn" id="nav-add" aria-label="İçerik ekle" onclick="switchTab('add')"><div class="add-icon-wrapper"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></div></button>
            <button class="nav-btn" id="nav-profile" aria-label="Profil" onclick="switchTab('profile')"><svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></button>
        </nav>

    </div>

    <script src="viewport.js"></script>
    <script src="icons.js"></script>
    <script src="config.js"></script>
    <script id="supabase-sdk" async src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <script src="leaderboard-reader.js"></script>
    <script src="supabase.js"></script>
    <script src="studio-service.js"></script>
    <script src="backend-league.js"></script>
    <script src="facts.js"></script>
    <script src="extra-facts-science.js"></script>
    <script src="extra-facts-social.js"></script>
    <script src="extra-facts-humanities.js"></script>
    <script src="extra-facts-english.js"></script>
    <script src="content-engine.js"></script>
    <script src="practice-engine.js"></script>
    <script src="learning-path.js"></script>
    <script src="ink-engine.js"></script>
    <script src="media-catalog.js"></script>
    <script src="media-sources.js"></script>
    <script src="fallback-scenes.js"></script>
    <script src="fallback-visuals.js"></script>
    <script src="media-engine.js"></script>
    <script src="photos.js"></script>
    <script src="audio-dna.js"></script>
    <script src="app.js"></script>
    <script src="league.js"></script>
    <script src="cloze.js"></script>
    <script src="course-search.js"></script>
    <script type="module" src="password-reset.js"></script>
</body>
</html>
```

## sw.js

```javascript
/* Lessogro — Service Worker (v40)
   Uygulama kabuğu: önce ağ, çevrimdışıysa önbellek (eski sürüm app.js/style.css'in takılı kalmasını önler).
   Müzik/görsel isteklerine DOKUNMAZ. */

const CACHE = 'lessogro-v40';
const SHELL = ['./', 'index.html', 'style.css', 'responsive.css', 'viewport.js', 'storage.js', 'fallback-scenes.js', 'fallback-visuals.js', 'media.css', 'media-catalog.js', 'media-sources.js', 'media-engine.js', 'photos.js', 'facts.js', 'config.js', 'leaderboard-reader.js', 'supabase.js', 'backend-league.js', 'extra-facts-science.js', 'extra-facts-social.js', 'extra-facts-humanities.js', 'content-engine.js', 'audio-dna.js', 'app.js', 'cloze.js', 'cloze.css', 'league.js', 'league.css', 'icons.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
SHELL.push('password-reset.js', 'password-reset.css');
SHELL.push('image-loader.js', 'preferences.js', 'preferences.css');
SHELL.push('extra-facts-english.js', 'mascot-owl.png');
SHELL.push('learning-path.js', 'learning-path.css');
SHELL.push('ink-engine.js', 'ink.css', 'inkwell-pair.png');
SHELL.push('practice-engine.js', 'test-layout.css');
SHELL.push('course-search.js', 'course-search.css');
SHELL.push('path-screen.css');
SHELL.push('studio-service.js');

self.addEventListener('install', event => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE).then(cache =>
            Promise.allSettled(SHELL.map(f => cache.add(new Request(f, { cache: 'reload' }))))
        ).catch(() => { })
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
            .then(() => self.clients.claim())
            .catch(() => { })
    );
});

self.addEventListener('fetch', event => {
    const req = event.request;
    if (req.method !== 'GET') return;

    let url;
    try { url = new URL(req.url); } catch (e) { return; }

    if (url.origin !== self.location.origin) return;
    const shellImage = /\/(?:mascot-owl|inkwell-pair|apple-touch-icon|icon-192|icon-512)\.png$/i.test(url.pathname);
    if (/\.(mp3|ogg|m4a|wav|mp4|webm|png|jpe?g|webp|gif|svg)$/i.test(url.pathname) && !shellImage) return;

    event.respondWith(
        fetch(req).then(res => {
            if (res && res.status === 200 && res.type === 'basic') {
                const copy = res.clone();
                caches.open(CACHE).then(c => c.put(req, copy)).catch(() => { });
            }
            return res;
        }).catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : undefined)))
    );
});
```

