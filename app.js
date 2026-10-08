/* Lessogro — app.js  (v3: ses + görsel + veri + seri + stüdyo düzeltmeleri)
   NOT: index.html'e dokunulmadı. HTML'deki tüm onclick isimleri korunmuştur. */

// ---------- Yardımcılar ----------
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const load = (k, fb) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? fb : v; } catch (e) { return fb; } };
const store = (k, v) => {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; }
    catch (e) { console.warn('Kayıt başarısız:', e); showToast('Depolama doldu, kayıt yapılamadı.'); return false; }
};
const shuffle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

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

async function hashPassword(user, pass) {
    if (!(window.crypto && crypto.subtle)) return pass;
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('lessogro:' + user + ':' + pass));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

// ---------- GÖRSEL MOTORU ----------
// Yedek havuz (hepsi test edilip çalıştığı doğrulanmış adresler)
const U = id => `https://images.unsplash.com/${id}?w=1080&h=1920&fit=crop&q=80`;
const GEN_IMAGES = {
    "Tarih":       [U('photo-1552832230-c0197dd311b5'), U('photo-1503177119275-0aa32b3a9368'), U('photo-1548013146-72479768bada')],
    "Coğrafya":    [U('photo-1524661135-423995f22d0b'), U('photo-1454372182658-c712e4c5a1db'), U('photo-1509316975850-ff9c5deb0cd9')],
    "Astronomi":   [U('photo-1462331940025-496dfbfc7564'), U('photo-1419242902214-272b3f66ee7a'), U('photo-1444703686981-a3abbc4d4fe3')],
    "Biyoloji":    [U('photo-1530026405186-ed1f139313f8'), U('photo-1518531933037-91b2f5f229cc')],
    "Sanat":       [U('photo-1579783902614-a3fb3927b6a5'), U('photo-1513364776144-60967b0f800f')],
    "Edebiyat":    [U('photo-1481627834876-b7833e8f5570'), U('photo-1461360370896-922624d12aa1')],
    "Psikoloji":   [U('photo-1507413245164-6160d8298b31'), U('photo-1559757175-5700dde675bc')],
    "Genel":       [U('photo-1516979187457-637abb4f9353'), U('photo-1456513080510-7bf3a84b82f8')]
};
// HTML'de filtresi olan ama havuzu olmayan dersler için yedek eşleme
const POOL_ALIAS = {
    "Uzay": "Astronomi", "Matematik": "Genel", "Fizik": "Astronomi", "Kimya": "Biyoloji",
    "Felsefe": "Edebiyat", "Müzik": "Sanat", "Tıp": "Biyoloji", "Vatandaşlık": "Tarih",
    "Müzecilik": "Sanat", "Teknoloji": "Genel", "Mimari": "Tarih"
};
const GRADIENTS = {
    "Tarih":      "linear-gradient(135deg, #2a1b14 0%, #0a0503 100%)",
    "Coğrafya":   "linear-gradient(135deg, #10252b 0%, #030a0d 100%)",
    "Astronomi":  "linear-gradient(135deg, #0d0826 0%, #010008 100%)",
    "Uzay":       "linear-gradient(135deg, #0d0826 0%, #010008 100%)",
    "Biyoloji":   "linear-gradient(135deg, #082415 0%, #010d06 100%)",
    "Sanat":      "linear-gradient(135deg, #2b1124 0%, #0c0209 100%)",
    "Edebiyat":   "linear-gradient(135deg, #241c14 0%, #0a0704 100%)",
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
// Dersteki bilgilerin kendi görselleri havuza otomatik eklenir → görsel hep konuyla ilgili
function buildCoursePools() {
    const pools = {};
    Object.keys(GRADIENTS).forEach(c => pools[c] = (GEN_IMAGES[c] || GEN_IMAGES["Genel"]).slice());
    (typeof baseFacts !== 'undefined' ? baseFacts : []).forEach(f => {
        if (!f || !f.img || !f.course) return;
        if (!pools[f.course]) pools[f.course] = [];
        if (!pools[f.course].includes(f.img)) pools[f.course].push(f.img);
    });
    return pools;
}
const COURSE_POOLS = buildCoursePools();
const poolFor = course => COURSE_POOLS[course] || COURSE_POOLS[POOL_ALIAS[course]] || COURSE_POOLS["Genel"];
const gradientFor = course => GRADIENTS[course] || GRADIENTS[POOL_ALIAS[course]] || GRADIENTS["Genel"];
const creditFor = url => /^data:/.test(url || '') ? 'Görsel: Paylaşan kullanıcı'
    : /wikimedia|wikipedia/.test(url || '') ? 'Görsel: Wikimedia Commons' : 'Görsel: Unsplash';

// Görseli olmayan kartlarda metindeki konuya uygun bir kapak seç. Belirli eşleşme
// bulunmazsa aynı dersten, kart kimliğine göre sabit bir görsel kullanılır.
const visualText = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').toLowerCase();
const VISUAL_RULES = [
    [/kaime|kagit para|banknot|para birimi/, U('photo-1554224155-6726b3ff858f')],
    [/malazgirt|alparslan|bizans|1071|canakkale|1915|kurtulus savasi/, U('photo-1503177119275-0aa32b3a9368')],
    [/istanbul|ayasofya|1453|topkapi|osmanli|osman bey|selimiye|edirne/, U('photo-1524231757912-21f4fe3a7200')],
    [/lozan|antlasma|baris antlas|imzalan/, U('photo-1461360370896-922624d12aa1')],
    [/agri|erciyes|dag|and dag|uludag|himalaya|zirve/, U('photo-1464822759023-fed622ff2c3b')],
    [/kizilirmak|nehir|akarsu|irmak|gol|van golu|lut golu/, U('photo-1439405326854-014607f694d7')],
    [/pasifik|okyanus|mariana|deniz|su yuzeyi/, U('photo-1518837695005-2083093ee35b')],
    [/ekvator|yarimkure|harita|kita|dunya atlas/, U('photo-1524661135-423995f22d0b')],
    [/cumhuriyet|cumhurbaskani|tbmm|danistay|milletvekili|anayasa|secim|resmi dil|mahkeme/, U('photo-1529107386315-e1a2ed48a620')],
    [/muze|museum|icom|envanter|eserleri koruma|onleyici koruma/, U('photo-1579783902614-a3fb3927b6a5')],
    [/roman|gazel|edebiyat|kitap|yazili belge|yunus emre|orhun|silistre|calikusu|karabibik|eylul/, U('photo-1481627834876-b7833e8f5570')],
    [/piaget|stroop|duyusal|motor|cocuk|bellek|zeigarnik|dunning|psikoloji|renk uyu/, U('photo-1559757175-5700dde675bc')],
    [/rh negatif|kan grubu|trombosit|pankreas|insulin|femur|kemik|kalp|kas/, U('photo-1579154204601-01588f351e67')],
    [/thales|sokrates|filozof|felsefe|ebelik yontemi/, U('photo-1566127992631-137a642a90f4')],
    [/amper|elektrik|akim|kelvin|sicaklik|kirilma|isik|ses dalgasi|boslukta/, U('photo-1532094349884-543bc11b234d')],
    [/hidrojen|ph degeri|altin|gumus|paslan|oksijen|sublim|kimyasal|periyodik tablo/, U('photo-1532094349884-543bc11b234d')],
    [/sifir|asal sayi|pi sayisi|ucgen|aci|daire|capina|kuvveti|matematik|fibonacci/, U('photo-1509228468518-180dd4864904')],
    [/keman|viyola|cello|kontrabas|forte|piano|baglama|muzik|beethoven/, U('photo-1511379938547-c1f69419868d')],
    [/barok|mimar sinan|mimari|gotik|kule|cami|kemer/, U('photo-1524231757912-21f4fe3a7200')],
    [/islemci|bilgisayar|internet|paketler|https|sifrelen|makine ogren|bayt|teknoloji/, U('photo-1518770660439-4636190af475')]
];
function visualFor(note) {
    const text = visualText([note.text, note.question, note.explanation, note.course].filter(Boolean).join(' '));
    const match = VISUAL_RULES.find(([pattern]) => pattern.test(text));
    if (match) return match[1];
    const pool = poolFor(note.course);
    const seed = String(note.id || note.text || note.question || note.course).split('').reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
    return pool[seed % pool.length] || GEN_IMAGES['Genel'][0];
}

// Bilgiye görsel ata: 1) kendi görseli  2) ders havuzu  3) genel havuz
function attachImageFallback(imgEl, note, primary) {
    const steps = [];
    if (note.img || primary) steps.push(...poolFor(note.course).filter(u => u !== note.img && u !== primary).slice(0, 3));
    else steps.push(...poolFor(note.course));
    let i = 0;
    imgEl.addEventListener('error', () => {
        if (i < steps.length) { imgEl.src = steps[i++]; }
        else { imgEl.style.display = 'none'; }   // gradyan zemin kalır, siyah ekran olmaz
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
    'Biyoloji': ['lofi', 'chill'], 'Kimya': ['lofi', 'chill'], 'Tıp': ['lofi', 'calm'], 'Psikoloji': ['lofi', 'calm'], 'Vatandaşlık': ['lofi', 'chill']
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
let currentUser = localStorage.getItem(SESSION_KEY);
// Her hesabın beğeni / kayıt / seri / test verisi KENDİ anahtarında tutulur (anahtar::kullanici)
const userKey = k => k + '::' + currentUser;
const loadUser = (k, fb) => currentUser ? load(userKey(k), fb) : fb;
const saveUser = (k, v) => currentUser ? store(userKey(k), v) : true;
let likedNoteIds = [];
let savedNoteIds = [];
let isLoginMode = false;
let currentCommentNoteId = null;
let currentCategory = 'all';
let renderedNotes = {};
let uidCounter = 0;
let modalUid = null;
let cardCounter = 0;
let activeUid = null;

// ---------- Veritabanı: sürümleme + kalıcı kimlikler ----------
function buildDatabase() {
    const source = (typeof baseFacts !== 'undefined' && Array.isArray(baseFacts)) ? baseFacts : [];
    const compliments = [
        "Sınavda kesin çıkar, kaydettim.", "Gerçekten harika bir bilgi.", "Bunu bilmiyordum, aydınlandım!",
        "Daha fazla içerik gelsin lütfen.", "Kpss için çok iyi not.", "Efsane bir detaymış.",
        "Hemen favorilere ekledim.", "Bugün de yeni bir şey öğrendik."
    ];
    return source.map((base, i) => ({
        id: 10000 + i,                       // KALICI kimlik: beğeni/kayıt verisi güncellemede kaybolmaz
        course: base.course,
        text: base.text,
        author: base.author,
        img: base.img || null,
        gradient: gradientFor(base.course),
        audioSeed: 10000 + i,
        fakeLikes: ((10000 + i) * 2654435761) % 9500 + 50,   // sabit (her açılışta değişmez)
        comments: (i % 5 === 3) ? [{ user: 'user_' + ((i * 7919) % 9999), text: compliments[i % compliments.length] }] : []
    }));
}

function loadDatabase() {
    const raw = load(DB_KEY, null);
    const isNew = !raw || raw.v !== DATA_VERSION || !Array.isArray(raw.items) || !raw.items.length;
    if (!isNew) return raw.items;

    const fresh = buildDatabase();
    // Kullanıcının kendi ürettiği içerik ve yorumları koru
    const old = (raw && Array.isArray(raw.items)) ? raw.items : (Array.isArray(raw) ? raw : []);
    const mine = old.filter(n => n && n.id > 1e11);   // kullanıcı gönderileri (id = Date.now())
    const oldComments = {};
    old.forEach(n => { if (n && n.comments && n.comments.length) oldComments[n.id] = n.comments; });
    fresh.forEach(n => { if (oldComments[n.id]) n.comments = oldComments[n.id]; });
    const merged = fresh.concat(mine);
    store(DB_KEY, { v: DATA_VERSION, items: merged });
    return merged;
}
let notesDatabase = loadDatabase();
const saveDB = () => store(DB_KEY, { v: DATA_VERSION, items: notesDatabase });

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
// Her ders için karıştırılmış kart sırası (eski sürümde sıralama kopya dizide yapıldığı için hiç karışmıyordu)
let categoryOrders = {};

function getFilteredPool() {
    if (currentCategory === 'all') return notesDatabase;
    const c = currentCategory.toLowerCase();
    return notesDatabase.filter(n => (n.course || '').toLowerCase() === c);
}

function nextOrderedNote(pool) {
    let st = categoryOrders[currentCategory];
    if (!st || st.size !== pool.length || st.ptr >= st.ids.length) {
        const ids = shuffle(pool.map(n => n.id));
        // tur biterken aynı kart arka arkaya gelmesin
        if (st && st.last != null && ids.length > 1 && ids[0] === st.last) ids.push(ids.shift());
        st = categoryOrders[currentCategory] = { ids, ptr: 0, size: pool.length, last: st ? st.last : null };
    }
    const id = st.ids[st.ptr++];
    st.last = id;
    return pool.find(n => n.id === id) || pool[0];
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
// [ders, soru, doğru_mu, açıklama]
// Her bilgi kartı için en az bir soru + genel kültür soruları. Doğru/Yanlış dengeli.
const QUIZ_RAW = [
 // TARİH
 ["Tarih","Osmanlı'da ilk kağıt para (Kaime) Sultan Abdülmecid döneminde mi basıldı?",true,"Doğru! Kaime, Sultan Abdülmecid döneminde (1840) basıldı."],
 ["Tarih","Osmanlı'da ilk kağıt para Sultan II. Mahmud döneminde basılmıştır.",false,"Yanlış! Kaime, Sultan Abdülmecid döneminde basıldı."],
 ["Tarih","Bilinen ilk yazılı antlaşma Mısırlılar ile Hititler arasındaki Kadeş Antlaşması'dır.",true,"Doğru! Kadeş Antlaşması (yaklaşık MÖ 1259) bilinen ilk yazılı barış antlaşmasıdır."],
 ["Tarih","Kadeş Antlaşması Romalılar ile Kartacalılar arasında imzalanmıştır.",false,"Yanlış! Kadeş Antlaşması Mısırlılar ile Hititler arasında imzalandı."],
 ["Tarih","Mısır piramitleri inşa edilirken tekerlek henüz yaygın olarak kullanılmıyordu.",true,"Doğru! Piramitler dönemi Mısır'ında tekerlek henüz yaygın değildi; bloklar kızaklarla taşındı."],
 ["Tarih","Mustafa Kemal'e 'Gazi' unvanı Sakarya Meydan Muharebesi sonrasında verilmiştir.",true,"Doğru! Sakarya Zaferi'nin ardından hem Gazi unvanı hem Mareşal rütbesi verildi."],
 ["Tarih","Mustafa Kemal'e 'Gazi' unvanı Çanakkale Savaşı sonrasında verilmiştir.",false,"Yanlış! Unvan, Sakarya Meydan Muharebesi'nden sonra TBMM tarafından verildi."],
 ["Tarih","Magna Carta 1215'te İngiltere'de imzalanmıştır.",true,"Doğru! Magna Carta, kralın yetkilerini sınırlayan ilk belgelerdendir."],
 ["Tarih","Magna Carta 1515 yılında Fransa'da imzalanmıştır.",false,"Yanlış! Magna Carta 1215'te İngiltere'de imzalandı."],
 ["Tarih","Konstantinopolis, I. Konstantin tarafından 330'da Roma'nın yeni başkenti ilan edilmiştir.",true,"Doğru! İstanbul, 330 yılında Roma İmparatorluğu'nun yeni başkenti oldu."],
 ["Tarih","İstanbul'u Roma'nın başkenti yapan imparator Jül Sezar'dır.",false,"Yanlış! Bunu I. Konstantin yaptı (330)."],
 ["Tarih","Göbeklitepe, Mısır Piramitleri'nden ve Stonehenge'den binlerce yıl daha eskidir.",true,"Doğru! Göbeklitepe yaklaşık 11.500 yıllıktır."],
 ["Tarih","Göbeklitepe Şanlıurfa'dadır.",true,"Doğru! Göbeklitepe, Şanlıurfa'nın Örencik köyü yakınındadır."],
 ["Tarih","Sümerler çivi yazısını yaklaşık MÖ 3200'lerde geliştirmiştir.",true,"Doğru! Yazının bulunuşu tarih devirlerinin başlangıcı sayılır."],
 ["Tarih","Tarih öncesi ile tarih çağını ayıran olay, ateşin bulunuşudur.",false,"Yanlış! Ayırıcı olay yazının bulunuşudur."],
 ["Tarih","İstanbul'un fethi 1453'te gerçekleşmiştir.",true,"Doğru! II. Mehmed 29 Mayıs 1453'te İstanbul'u fethetti."],
 ["Tarih","Türkiye Cumhuriyeti 29 Ekim 1923'te ilan edilmiştir.",true,"Doğru! Cumhuriyet 29 Ekim 1923'te ilan edildi."],
 ["Tarih","Malazgirt Savaşı 1071'de yapılmıştır.",true,"Doğru! Alparslan, 1071'de Bizans'ı yenerek Anadolu'nun kapılarını açtı."],
 ["Tarih","Kurtuluş Savaşı'nda TBMM 23 Nisan 1920'de açılmıştır.",true,"Doğru! TBMM, 23 Nisan 1920'de Ankara'da açıldı."],
 ["Tarih","Fransız İhtilali 1789'da başlamıştır.",true,"Doğru! 1789'da başlayan ihtilal, milliyetçilik ve özgürlük fikirlerini yaydı."],
 // COĞRAFYA
 ["Coğrafya","Türkiye'de gerçek alan ile izdüşüm alan farkı en fazla Doğu Anadolu Bölgesi'ndedir.",true,"Doğru! Engebe en fazla olduğu için fark en büyüktür."],
 ["Coğrafya","Gerçek alan ile izdüşüm alan farkı en fazla Ege Bölgesi'ndedir.",false,"Yanlış! Fark en fazla Doğu Anadolu'dadır."],
 ["Coğrafya","Mariana Çukuru, yaklaşık 11 km derinlikle dünyanın en derin noktasıdır.",true,"Doğru! Mariana Çukuru Pasifik'tedir ve yaklaşık 11.000 m derindir."],
 ["Coğrafya","Mariana Çukuru Atlas Okyanusu'ndadır.",false,"Yanlış! Mariana Çukuru Pasifik Okyanusu'ndadır."],
 ["Coğrafya","Lut Gölü'nün tuzluluğu o kadar yüksektir ki insanlar neredeyse batmadan yüzer.",true,"Doğru! Yüksek tuz oranı yoğunluğu artırır ve yüzdürür."],
 ["Coğrafya","Amazon, dünyanın en büyük tropikal yağmur ormanıdır.",true,"Doğru! Amazon, bilinen türlerin yaklaşık onda birine ev sahipliği yapar."],
 ["Coğrafya","Atacama Çölü Şili'dedir ve dünyanın en kurak yerlerinden biridir.",true,"Doğru! Atacama'nın bazı yerlerinde yıllarca yağmur kaydedilmemiştir."],
 ["Coğrafya","Atacama Çölü Afrika kıtasındadır.",false,"Yanlış! Atacama, Güney Amerika'da Şili'dedir."],
 ["Coğrafya","Nil Nehri yaklaşık 6.650 km uzunluğuyla dünyanın en uzun nehirlerindendir.",true,"Doğru! Nil havzası 11 ülkeye yayılır."],
 ["Coğrafya","Türkiye'nin en yüksek dağı Ağrı Dağı'dır.",true,"Doğru! Ağrı Dağı yaklaşık 5137 m ile Türkiye'nin en yüksek zirvesidir."],
 ["Coğrafya","Türkiye'nin en büyük gölü Van Gölü'dür.",true,"Doğru! Van Gölü hem en büyük hem de sodalı bir göldür."],
 ["Coğrafya","Dünyanın en büyük okyanusu Hint Okyanusu'dur.",false,"Yanlış! En büyük okyanus Pasifik'tir."],
 ["Coğrafya","Türkiye üç tarafı denizlerle çevrili bir yarımadadır.",true,"Doğru! Kuzeyde Karadeniz, batıda Ege, güneyde Akdeniz vardır."],
 // VATANDAŞLIK
 ["Vatandaşlık","1982 Anayasası'na göre TBMM seçimleri 5 yılda bir yapılır.",true,"Doğru! Milletvekili genel seçimleri 5 yılda bir yenilenir."],
 ["Vatandaşlık","TBMM seçimleri 4 yılda bir yapılır.",false,"Yanlış! TBMM seçimleri 5 yılda bir yapılır."],
 ["Vatandaşlık","Türkiye'de seçme hakkı 18 yaşını dolduran her vatandaşa tanınmıştır.",true,"Doğru! Seçme hakkı için yaş sınırı 18'dir."],
 ["Vatandaşlık","Türkiye'de milletvekili seçilebilme yaşı 18'dir.",true,"Doğru! 2017 değişikliğiyle milletvekili seçilme yaşı 18'e indirildi."],
 ["Vatandaşlık","1982 Anayasası'na göre Türkiye Devleti'nin dili Türkçe'dir.",true,"Doğru! Anayasa'nın 3. maddesine göre devletin dili Türkçedir."],
 // MÜZECİLİK
 ["Müzecilik","Ashmolean Müzesi, dünyanın ilk modern müzesi sayılır ve Oxford Üniversitesi'ne bağlıdır.",true,"Doğru! Ashmolean, 1683'te Oxford'da açıldı."],
 ["Müzecilik","Ashmolean Müzesi Paris'tedir.",false,"Yanlış! Ashmolean, Oxford'dadır."],
 ["Müzecilik","Louvre'daki her esere 30 saniye baksanız tümünü gezmek 100 günden fazla sürer.",true,"Doğru! Louvre'un koleksiyonu o kadar büyüktür."],
 ["Müzecilik","Müze-i Hümayun, İstanbul Arkeoloji Müzeleri'nin temelini atmıştır.",true,"Doğru! Osman Hamdi Bey döneminde gelişti."],
 ["Müzecilik","Müze-i Hümayun'un kurucusu Mimar Sinan'dır.",false,"Yanlış! Müzeciliğin öncüsü Osman Hamdi Bey'dir."],
 // EDEBİYAT
 ["Edebiyat","Türk edebiyatında ilk yerli roman Şemsettin Sami'nin 'Taaşşuk-ı Talat ve Fitnat' eseridir.",true,"Doğru! Eser 1872'de yayımlandı."],
 ["Edebiyat","'Taaşşuk-ı Talat ve Fitnat' Namık Kemal tarafından yazılmıştır.",false,"Yanlış! Yazarı Şemsettin Sami'dir."],
 ["Edebiyat","Dünya edebiyatının ilk modern romanı olarak Cervantes'in 'Don Kişot'u kabul edilir.",true,"Doğru! Don Kişot 1605'te yayımlandı."],
 ["Edebiyat","Mehmet Rauf'un 'Eylül' eseri Türk edebiyatının ilk psikolojik romanı sayılır.",true,"Doğru! Eylül, Servet-i Fünun döneminin önemli eseridir."],
 ["Edebiyat","'Küçük Prens' Antoine de Saint-Exupéry'ye aittir.",true,"Doğru! Dünyada en çok dile çevrilen kitaplardandır."],
 ["Edebiyat","Shakespeare'in İngilizceye yüzlerce yeni kelime ve deyim kazandırdığı kabul edilir.",true,"Doğru! Bugün hâlâ kullandığımız birçok deyim ona aittir."],
 ["Edebiyat","Türk edebiyatında ilk köy romanı Nabizade Nazım'ın 'Karabibik' eseridir.",true,"Doğru! Karabibik köy hayatını konu alan ilk romandır."],
 ["Edebiyat","'Karabibik' Halit Ziya Uşaklıgil'in eseridir.",false,"Yanlış! Karabibik, Nabizade Nazım'ındır."],
 ["Edebiyat","'Çalıkuşu' Reşat Nuri Güntekin'in eseridir.",true,"Doğru! Çalıkuşu 1922'de yayımlandı."],
 ["Edebiyat","'İnce Memed' Yaşar Kemal'in romanıdır.",true,"Doğru! İnce Memed, Çukurova'daki eşkıyalık temasını işler."],
 // PSİKOLOJİ
 ["Psikoloji","Pavlov'un köpek deneyi 'Klasik Koşullanma' kavramının en bilinen örneğidir.",true,"Doğru! Zil sesi ile yemek eşleştirildi ve köpek zil sesine tepki verdi."],
 ["Psikoloji","Pavlov'un deneyi 'Edimsel Koşullanma' örneğidir.",false,"Yanlış! Edimsel koşullanma Skinner ile anılır; Pavlov klasik koşullanmayı buldu."],
 ["Psikoloji","Mandela Etkisi, kalabalıkların geçmişteki bir olayı aynı biçimde yanlış hatırlamasıdır.",true,"Doğru! Ortak yanlış hatırlama olgusudur."],
 ["Psikoloji","Zeigarnik Etkisi: Yarım kalan işler, bitenlerden daha kolay hatırlanır.",true,"Doğru! Tamamlanmamış görevler zihni meşgul eder."],
 ["Psikoloji","Zeigarnik Etkisi'ne göre bitmiş işler yarım kalanlardan daha iyi hatırlanır.",false,"Yanlış! Tersi doğrudur: yarım kalanlar daha iyi hatırlanır."],
 ["Psikoloji","Dunning-Kruger Etkisi: Az bilgisi olanlar kendi yeteneklerini abartma eğilimindedir.",true,"Doğru! Bilgi arttıkça özgüven daha gerçekçi hale gelir."],
 ["Psikoloji","Bilişsel çelişki, inançlarla eylemler uyuşmadığında hissedilen zihinsel rahatsızlıktır.",true,"Doğru! Leon Festinger tarafından ortaya atılmıştır."],
 ["Psikoloji","Aralıklı tekrar, bilgiyi tek seferde ezberlemekten daha kalıcıdır.",true,"Doğru! Günlere yayılmış tekrar kalıcılığı belirgin artırır."],
 ["Psikoloji","Akşam yoğun mavi ışık melatonin salgısını artırır ve uykuyu hızlandırır.",false,"Yanlış! Mavi ışık melatonini baskılar ve uykuya dalmayı geciktirir."],
 ["Psikoloji","Sigmund Freud psikanalizin kurucusudur.",true,"Doğru! Bilinçdışı kavramını öne çıkardı."],
 // ASTRONOMİ
 ["Astronomi","Işığın bile kaçamadığı devasa kütleli cisimlere Kara Delik denir.",true,"Doğru! Kara deliklerin çekimi ışığı bile hapseder."],
 ["Astronomi","Venüs ve Uranüs diğer gezegenlerin tersi yönünde döner.",true,"Doğru! Venüs ve Uranüs geri (retrograd) dönüşlüdür."],
 ["Astronomi","Venüs, diğer gezegenlerle aynı yönde döner.",false,"Yanlış! Venüs tersi yönde döner."],
 ["Astronomi","Güneş'in çekirdeğindeki bir foton yüzeye çıkana kadar 100.000 yıl sürebilir.",true,"Doğru! Foton sürekli saçılarak çok yavaş ilerler."],
 ["Astronomi","Ay her yıl Dünya'dan yaklaşık 3,8 cm uzaklaşmaktadır.",true,"Doğru! Gelgit etkileşimi yüzünden Ay yavaşça uzaklaşır."],
 ["Astronomi","Ay her yıl Dünya'ya yaklaşık 3,8 cm yaklaşmaktadır.",false,"Yanlış! Ay uzaklaşıyor, yaklaşmıyor."],
 ["Astronomi","Jüpiter'deki Büyük Kırmızı Leke Dünya'dan büyük bir fırtınadır.",true,"Doğru! Yüzyıllardır devam eden devasa bir fırtınadır."],
 ["Astronomi","Güneş Sistemi'nin en büyük volkanı Mars'taki Olympus Mons'tur.",true,"Doğru! Yüksekliği yaklaşık 22 km'dir."],
 ["Astronomi","Güneş Sistemi'nin en büyük volkanı Dünya'daki Etna Yanardağı'dır.",false,"Yanlış! En büyüğü Mars'taki Olympus Mons'tur."],
 ["Astronomi","Güneş bir yıldızdır.",true,"Doğru! Güneş, bir G tipi anakol yıldızıdır."],
 ["Astronomi","Güneş Sistemi'nin en büyük gezegeni Satürn'dür.",false,"Yanlış! En büyük gezegen Jüpiter'dir."],
 // BİYOLOJİ
 ["Biyoloji","İnsan DNA'sının %99,9'u tüm insanlarda aynıdır.",true,"Doğru! Bizi farklı kılan sadece %0,1'lik kısımdır."],
 ["Biyoloji","Ahtapotların 3 kalbi vardır ve kanları mavidir.",true,"Doğru! Kanda oksijeni taşıyan bakır içerikli hemosiyanin vardır."],
 ["Biyoloji","Ahtapotların 2 kalbi ve sarı renkli kanları vardır.",false,"Yanlış! 3 kalpleri ve mavi kanları vardır."],
 ["Biyoloji","Yetişkin insan iskeleti 206 kemikten oluşur.",true,"Doğru! Bebekler yaklaşık 300 kemikle doğar ve bunlar zamanla birleşir."],
 ["Biyoloji","Yetişkin insan iskeleti 300 kemikten oluşur.",false,"Yanlış! Yetişkinde 206 kemik vardır."],
 ["Biyoloji","İnsan beyni çalışırken yaklaşık 20 watt enerji üretir.",true,"Doğru! Küçük bir ampulü yakacak kadar."],
 ["Biyoloji","Bukalemunlar gözlerini birbirinden bağımsız hareket ettirebilir.",true,"Doğru! Her göz farklı yöne bakabilir."],
 ["Biyoloji","İnsan vücudundaki en büyük organ karaciğerdir.",false,"Yanlış! En büyük organ deridir."],
 ["Biyoloji","Deri, yetişkinde yaklaşık 1,5-2 m² yer kaplayan en büyük organdır.",true,"Doğru! Deri en büyük organımızdır."],
 ["Biyoloji","Arı kolonisinde erkek arılar döllenmemiş yumurtalardan gelişir.",true,"Doğru! Bu sisteme haplodiploidi denir."],
 ["Biyoloji","Hücrenin enerji santrali mitokondridir.",true,"Doğru! ATP üretimi mitokondride gerçekleşir."],
 ["Biyoloji","Fotosentez sırasında bitkiler oksijen alıp karbondioksit verir.",false,"Yanlış! Bitkiler CO₂ alıp oksijen verir."],
 // SANAT
 ["Sanat","Mona Lisa'da kaşlar ve kirpikler belirgin değildir.",true,"Doğru! Bunun nedeni hakkında farklı görüşler vardır."],
 ["Sanat","Mona Lisa'nın belirgin, kalın kaşları vardır.",false,"Yanlış! Tabloda kaşlar belirgin değildir."],
 ["Sanat","Van Gogh hayattayken çok az eser satabilmiştir.",true,"Doğru! Asıl ününe ölümünden sonra kavuştu."],
 ["Sanat","Michelangelo'nun Davut heykeli, daha önce iki heykeltıraşın reddettiği bir mermerden yapılmıştır.",true,"Doğru! Blok önce 'kullanılamaz' sayılmıştı."],
 ["Sanat","Edvard Munch'un 'Çığlık' tablosundaki kızıl gökyüzü Krakatoa patlamasına bağlanır.",true,"Doğru! Patlamanın atmosfer etkisi olduğu düşünülür."],
 ["Sanat","'Çığlık' tablosu Claude Monet'nin eseridir.",false,"Yanlış! Çığlık, Edvard Munch'a aittir."],
 ["Sanat","'Yıldızlı Gece' Van Gogh'un eseridir.",true,"Doğru! 1889'da Saint-Rémy'de yapıldı."],
 ["Sanat","Leonardo da Vinci Mona Lisa'nın ressamıdır.",true,"Doğru! Tablo Louvre Müzesi'ndedir."],
 // FELSEFE
 ["Felsefe","Sokrates hayatı boyunca hiçbir şey yazmamıştır; düşüncelerini Platon aktarmıştır.",true,"Doğru! Sokrates'i çoğunlukla öğrencisi Platon'dan tanırız."],
 ["Felsefe","Sokrates 'Devlet' adlı eseri bizzat yazmıştır.",false,"Yanlış! Sokrates hiçbir şey yazmadı; Devlet'i Platon yazdı."],
 ["Felsefe","'Düşünüyorum, öyleyse varım' sözü Descartes'a aittir.",true,"Doğru! Modern Batı felsefesinin temel taşlarındandır."],
 ["Felsefe","'Düşünüyorum, öyleyse varım' sözü Aristoteles'e aittir.",false,"Yanlış! Söz Descartes'a aittir."],
 ["Felsefe","Platon'un Mağara Alegorisi, insanların gerçeğin yalnızca gölgelerini gördüğünü anlatır.",true,"Doğru! Alegori Devlet (Politeia) adlı eserde geçer."],
 ["Felsefe","Aristoteles, Büyük İskender'in hocasıdır.",true,"Doğru! Aristoteles, İskender'e yıllarca ders verdi."],
 // FİZİK
 ["Fizik","Işık boşlukta saniyede yaklaşık 300.000 km yol alır.",true,"Doğru! Işık hızı yaklaşık 299.792 km/s'dir."],
 ["Fizik","Işık hızı saniyede yaklaşık 30.000 km'dir.",false,"Yanlış! Işık hızı saniyede yaklaşık 300.000 km'dir."],
 ["Fizik","Kuantum dolanıklık yoluyla bilgi ışıktan hızlı iletilebilir.",false,"Yanlış! Ölçümler ilişkili olsa da bilgi ışıktan hızlı iletilemez."],
 ["Fizik","Ses dalgaları suda havadakinden yaklaşık 4,5 kat daha hızlı yayılır.",true,"Doğru! Ses, yoğun ortamlarda daha hızlı ilerler."],
 ["Fizik","Ses boşlukta da yayılabilir.",false,"Yanlış! Ses yayılmak için maddesel ortama ihtiyaç duyar."],
 ["Fizik","Yer çekimi ivmesi Dünya yüzeyinde yaklaşık 9,8 m/s²'dir.",true,"Doğru! Serbest düşen cisimler her saniye yaklaşık 9,8 m/s hız kazanır."],
 // KİMYA
 ["Kimya","Buz, suyun sıvı halinden daha az yoğundur; bu yüzden suyun üstünde yüzer.",true,"Doğru! Su donarken hacmi artar."],
 ["Kimya","Buz sudan daha yoğun olduğu için dibe batar.",false,"Yanlış! Buz daha az yoğundur ve yüzer."],
 ["Kimya","Elmas ve grafit ikisi de karbondan oluşur.",true,"Doğru! Fark yalnızca atom dizilişindedir."],
 ["Kimya","Elmas ve grafit farklı elementlerden oluşur.",false,"Yanlış! İkisi de karbondur."],
 ["Kimya","Periyodik tabloyu 1869'da Mendeleyev düzenlemiş ve henüz bulunmamış elementlere boşluk bırakmıştır.",true,"Doğru! Sonradan bulunan elementler öngördüğü yerlere oturdu."],
 ["Kimya","Suyun kimyasal formülü H₂O'dur.",true,"Doğru! İki hidrojen, bir oksijen atomu."],
 // MATEMATİK
 ["Matematik","Sıfır, MS 5. yüzyılda Hintli matematikçiler tarafından bağımsız bir sayı olarak kullanılmıştır.",true,"Doğru! Hint matematiği sıfırı sayı olarak tanımlayan ilk gelenektir."],
 ["Matematik","Pi sayısı irrasyoneldir; ondalık kısmı sonsuza kadar tekrar etmeden devam eder.",true,"Doğru! π = 3,14159..."],
 ["Matematik","Pi sayısı tam olarak 22/7'ye eşittir.",false,"Yanlış! 22/7 sadece bir yaklaşıktır; π irrasyoneldir."],
 ["Matematik","Asal sayıların en küçüğü 2'dir.",true,"Doğru! 2 hem en küçük hem de tek çift asal sayıdır."],
 ["Matematik","Bir üçgenin iç açıları toplamı 180 derecedir.",true,"Doğru! Öklid geometrisinde böyledir."],
 // TIP
 ["Tıp","Masseter (çene kası), ağırlığına oranla vücudun en güçlü kaslarından biridir.",true,"Doğru! Uyguladığı basınca göre çok güçlüdür."],
 ["Tıp","Plasebo etkisi, etken madde içermeyen bir ilaçla iyileşme belirtileri görülmesidir.",true,"Doğru! İnancın bedene etkisidir."],
 ["Tıp","Plasebo, güçlü bir antibiyotiktir.",false,"Yanlış! Plasebo etken madde içermez."],
 ["Tıp","Yetişkin bir kalp günde ortalama 100.000 kez atar.",true,"Doğru! Ömür boyu yaklaşık 2,5 milyar kasılma yapar."],
 ["Tıp","Kalp günde sadece yaklaşık 1.000 kez atar.",false,"Yanlış! Günde yaklaşık 100.000 kez atar."],
 ["Tıp","Kan grupları ABO sistemiyle sınıflandırılır.",true,"Doğru! A, B, AB ve 0 grupları vardır."],
 // MÜZİK
 ["Müzik","Beethoven 9. Senfoni'yi bestelediğinde tamamen sağırdı.",true,"Doğru! 9. Senfoni 1824'te ilk kez seslendirildi."],
 ["Müzik","Beethoven, 9. Senfoni'yi sağırlığı başlamadan çok önce besteledi.",false,"Yanlış! Besteleme sırasında neredeyse tamamen sağırdı."],
 ["Müzik","Modern bir piyanoda 220'den fazla çelik tel bulunur.",true,"Doğru! Sesler, keçeli çekiçlerin tellere vurmasıyla oluşur."],
 ["Müzik","Piyano bir yaylı çalgıdır; sesi yay ile üretilir.",false,"Yanlış! Piyanoda ses çekiçlerin tellere vurmasıyla çıkar."],
 ["Müzik","Mozart 'Türk Marşı'nı (Rondo alla Turca) bestelemiştir.",true,"Doğru! Piyano Sonatı No. 11'in son bölümüdür."],
 // TEKNOLOJİ
 ["Teknoloji","İnternetin ilk test mesajı 1969'da 'LO' olarak gönderilmiştir.",true,"Doğru! 'LOGIN' yazılacaktı ama sistem çöktü."],
 ["Teknoloji","İlk bilgisayar programcısı olarak Ada Lovelace kabul edilir.",true,"Doğru! Babbage'in Analitik Makinesi için algoritma yazdı."],
 ["Teknoloji","İlk bilgisayar programcısı Bill Gates'tir.",false,"Yanlış! İlk programcı olarak Ada Lovelace kabul edilir."],
 ["Teknoloji","'Wi-Fi' kelimesi 'Wireless Fidelity'nin kısaltmasıdır.",false,"Yanlış! Wi-Fi bir pazarlama adıdır; resmi bir açılımı yoktur."],
 // MİMARİ
 ["Mimari","Eiffel Kulesi yazın metalin genleşmesiyle 15 cm'ye kadar uzayabilir.",true,"Doğru! Sıcaklıkla demir genleşir."],
 ["Mimari","Gotik mimaride sivri kemer, uçan payanda ve kaburga tonoz kullanılır.",true,"Doğru! Bu sayede duvarlar incelir, pencereler büyür."],
 ["Mimari","Gotik mimaride yuvarlak kemer ve kalın duvarlar en belirgin özelliktir.",false,"Yanlış! Bu Romanesk üsluptur; Gotikte sivri kemer vardır."],
 ["Mimari","Ayasofya'nın mimarları Anthemios ve Isidoros'tur.",true,"Doğru! Ayasofya, 537'de tamamlandı."],
 ["Mimari","Selimiye Camii Mimar Sinan'ın ustalık eseridir.",true,"Doğru! Edirne'dedir ve Sinan'ın 'ustalık eseri' sayılır."],
 // --- Denge için ek "Yanlış" ifadeler ve ek genel kültür ---
 ["Tarih","Piramitler inşa edilirken Mısırlılar zaten tekerlekli arabalarla blok taşıyordu.",false,"Yanlış! Piramit döneminde tekerlek yaygın değildi; bloklar kızaklarla çekildi."],
 ["Tarih","Göbeklitepe, Mısır Piramitleri'nden daha gençtir.",false,"Yanlış! Göbeklitepe binlerce yıl daha eskidir."],
 ["Tarih","İstanbul'un fethi 1071'de gerçekleşmiştir.",false,"Yanlış! İstanbul 1453'te fethedildi; 1071 Malazgirt'tir."],
 ["Tarih","Türkiye Cumhuriyeti 1920'de ilan edilmiştir.",false,"Yanlış! Cumhuriyet 29 Ekim 1923'te ilan edildi."],
 ["Tarih","Sümerler çivi yazısını MS 1500'lerde geliştirmiştir.",false,"Yanlış! Çivi yazısı yaklaşık MÖ 3200'lere uzanır."],
 ["Tarih","Fransız İhtilali 1923'te başlamıştır.",false,"Yanlış! Fransız İhtilali 1789'da başladı."],
 ["Coğrafya","Nil Nehri Avrupa'da akar.",false,"Yanlış! Nil, Afrika'dadır."],
 ["Coğrafya","Türkiye'nin en yüksek dağı Erciyes'tir.",false,"Yanlış! En yüksek dağ Ağrı Dağı'dır."],
 ["Coğrafya","Amazon Ormanları Asya'dadır.",false,"Yanlış! Amazon, Güney Amerika'dadır."],
 ["Coğrafya","Lut Gölü'nde insanlar yüzemez, hemen batar.",false,"Yanlış! Tuzluluk yüzünden batmak neredeyse imkânsızdır."],
 ["Vatandaşlık","Türkiye'de seçme yaşı 21'dir.",false,"Yanlış! Seçme yaşı 18'dir."],
 ["Vatandaşlık","Türkiye'nin resmi dili anayasaya göre İngilizce'dir.",false,"Yanlış! Devletin dili Türkçe'dir."],
 ["Edebiyat","'Küçük Prens' Victor Hugo'ya aittir.",false,"Yanlış! Yazarı Antoine de Saint-Exupéry'dir."],
 ["Edebiyat","'Don Kişot' Dostoyevski'nin eseridir.",false,"Yanlış! Don Kişot, Cervantes'in eseridir."],
 ["Edebiyat","'Eylül' romanı Ömer Seyfettin'in eseridir.",false,"Yanlış! Eylül, Mehmet Rauf'a aittir."],
 ["Psikoloji","Dunning-Kruger Etkisi, uzmanların kendilerini hep küçümsemesidir.",false,"Yanlış! Etki, az bilgisi olanların kendini abartmasını anlatır."],
 ["Psikoloji","Bilgiyi tek gecede ezberlemek, günlere yaymaktan daha kalıcıdır.",false,"Yanlış! Aralıklı tekrar çok daha kalıcıdır."],
 ["Astronomi","Güneş bir gezegendir.",false,"Yanlış! Güneş bir yıldızdır."],
 ["Astronomi","Güneş'in çekirdeğindeki bir foton yüzeye yalnızca birkaç saniyede çıkar.",false,"Yanlış! Sürekli saçıldığı için yüzeye ulaşması yaklaşık 100.000 yıl sürebilir."],
 ["Biyoloji","İnsan DNA'sının yalnızca %50'si tüm insanlarda aynıdır.",false,"Yanlış! %99,9'u aynıdır."],
 ["Biyoloji","Bukalemunların gözleri yalnızca birlikte hareket eder.",false,"Yanlış! Gözlerini bağımsız hareket ettirebilirler."],
 ["Biyoloji","Mitokondri hücrenin yönetim merkezi olan çekirdektir.",false,"Yanlış! Mitokondri enerji santralidir; yönetim merkezi çekirdektir."],
 ["Sanat","Van Gogh yaşarken dünyanın en çok kazanan sanatçısıydı.",false,"Yanlış! Hayattayken çok az eser sattı."],
 ["Sanat","Davut heykelini yapan sanatçı Leonardo da Vinci'dir.",false,"Yanlış! Davut heykeli Michelangelo'nundur."],
 ["Felsefe","Platon'un Mağara Alegorisi bir yemek tarifini anlatır.",false,"Yanlış! Gerçeğin yalnızca gölgelerini görmemizi anlatır."],
 ["Fizik","Ses, ışıktan daha hızlı yayılır.",false,"Yanlış! Işık, sesten çok daha hızlıdır."],
 ["Fizik","Su içinde ses, havadakinden daha yavaş yayılır.",false,"Yanlış! Suda yaklaşık 4,5 kat daha hızlıdır."],
 ["Kimya","Periyodik tabloyu Newton düzenlemiştir.",false,"Yanlış! 1869'da Mendeleyev düzenledi."],
 ["Matematik","Sıfır rakamı Antik Roma'da bağımsız bir sayı olarak kullanılıyordu.",false,"Yanlış! Bağımsız sayı olarak sıfır Hintli matematikçilerle öne çıktı."],
 ["Matematik","Bir üçgenin iç açıları toplamı 360 derecedir.",false,"Yanlış! Üçgenin iç açıları toplamı 180°'dir."],
 ["Tıp","Yetişkin bir kalp ömrü boyunca yaklaşık 2,5 milyon kez atar.",false,"Yanlış! Yaklaşık 2,5 milyar kez kasılır."],
 ["Müzik","Modern bir piyanoda sadece 20 tel bulunur.",false,"Yanlış! 220'den fazla çelik tel vardır."],
 ["Teknoloji","İnternetin ilk test mesajı 'MERHABA' idi.",false,"Yanlış! İlk mesaj 'LO' oldu; sistem 'LOGIN' yazarken çöktü."],
 ["Mimari","Eiffel Kulesi yazın ısınınca kısalır.",false,"Yanlış! Metal genleşir; kule 15 cm'ye kadar uzar."],
 ["Mimari","Selimiye Camii İstanbul'dadır.",false,"Yanlış! Selimiye Camii Edirne'dedir."]
];
const quizPool = QUIZ_RAW.map(([course, question, correct, explanation]) => ({ course, question, correct, explanation }));

let quizQueue = [];
const newQuizStats = () => ({ correct: 0, wrong: 0, answered: [] });
let quizStats = newQuizStats();
let lastQuizAns = null, lastQuizCourse = null;

// Tekrarsız, dengeli soru seçimi:
//  - Tüm sorular bir tur bitmeden tekrar etmez (kullanıcı verisi: answered)
//  - Art arda aynı cevap (Doğru/Yanlış) ve aynı ders gelmemeye çalışır
// Doğru/Yanlış'ı dönüşümlü dizer (az olan tür bitince kalan sona yayılır) ve aynı dersin art arda gelmesini azaltır.
// Dönen dizi sondan okunur (pop/splice).
function interleaveQuiz(idxs) {
    const T = shuffle(idxs.filter(i => quizPool[i].correct)), F = shuffle(idxs.filter(i => !quizPool[i].correct));
    const out = [];
    const big = T.length >= F.length ? T : F, small = T.length >= F.length ? F : T;
    const ratio = small.length ? big.length / small.length : Infinity;
    let acc = 0;
    while (big.length || small.length) {
        // her 'ratio' büyük-tür soru için 1 küçük-tür soru araya girer
        if (small.length && (acc >= ratio || !big.length)) { out.push(small.pop()); acc -= ratio; }
        else if (big.length) { out.push(big.pop()); acc += 1; }
    }
    // komşu aynı dersleri ayır
    for (let i = 1; i < out.length; i++) {
        if (quizPool[out[i]].course === quizPool[out[i - 1]].course) {
            for (let j = i + 1; j < out.length; j++) {
                if (quizPool[out[j]].course !== quizPool[out[i - 1]].course && quizPool[out[j]].correct === quizPool[out[i]].correct) { [out[i], out[j]] = [out[j], out[i]]; break; }
            }
        }
    }
    return out.reverse();          // sondan okunacağı için ters çevir
}

function nextQuizNote() {
    const all = quizPool.map((_, i) => i);
    const eligible = currentCategory === 'all' ? all
        : all.filter(i => quizPool[i].course.toLowerCase() === currentCategory.toLowerCase());
    if (!eligible.length) return null;
    quizQueue = quizQueue.filter(i => eligible.includes(i));
    if (!quizQueue.length) {
        let unasked = eligible.filter(i => !quizStats.answered.includes(i));
        if (!unasked.length) {                  // tüm tur bitti → yeni tur
            quizStats.answered = quizStats.answered.filter(i => !eligible.includes(i));
            unasked = eligible;
        }
        quizQueue = interleaveQuiz(unasked);
    }
    const pickAt = quizQueue.length - 1;
    const qi = quizQueue.splice(pickAt, 1)[0];
    const q = quizPool[qi];
    lastQuizAns = q.correct; lastQuizCourse = q.course;
    // Soruyu hemen "soruldu" say: cevaplanmasa bile kaydırılıp geçilen soru bu turda tekrar gelmesin
    if (!quizStats.answered.includes(qi)) quizStats.answered.push(qi);
    saveUser(QUIZ_KEY, quizStats);
    return {
        id: 99000 + (++uidCounter), isQuiz: true, quizIndex: qi,
        course: q.course, question: q.question, correct: q.correct, explanation: q.explanation,
        gradient: gradientFor(q.course), img: null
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
let isMuted = true;
let currentAudioKey = '';
let unmuteHinted = false;

const audioIsPlaying = () => Synth.playing() || !player.paused;
function pauseAudio() { player.pause(); Synth.stop(); }
function startAudio(track) {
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
        if (!isMuted) startAudio(track);
    } else if (!isMuted && !audioIsPlaying()) {
        startAudio(track);
    }
}
// Kullanıcının kendi dosyası çalmazsa kartın ders parçasına dön (hata olursa hepsi aynı parçaya düşmez)
player.addEventListener('error', () => {
    if (!player.dataset.k) return;
    const n = activeUid ? renderedNotes[activeUid] : null;
    if (n && !n.isQuiz) { n.customAudio = null; const t = currentTrack(n); player.dataset.k = ''; currentAudioKey = t.key; if (!isMuted) startAudio(t); }
    if (!isMuted) showToast('Ses dosyası çalınamadı, ders müziği açıldı.');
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
    const note = activeUid ? renderedNotes[activeUid] : null;
    if (!note || note.isQuiz) return;
    const el = reelsContainer.querySelector('[data-id="' + activeUid + '"]');
    if (el && el.classList.contains('paused')) return;      // kullanıcı duraklattıysa çalma
    const t = currentTrack(note);
    if (t) setAudio(t);
}

function toggleMute() {
    isMuted = !isMuted;
    $('icon-muted').style.display = isMuted ? 'inline' : 'none';
    $('icon-unmuted').style.display = isMuted ? 'none' : 'inline';
    $('mute-btn').classList.remove('hint-pulse');
    if (isMuted) { pauseAudio(); showToast('Ses kapalı'); return; }
    // DÜZELTME: ilk kartın değil, EKRANDA GÖRÜNEN kartın müziği çalar
    playActive();
    const t = currentTrack(activeUid ? renderedNotes[activeUid] : null);
    showToast(t ? `${t.artist} – ${t.title}` : 'Ses açıldı', 'music');
}

function hintUnmute() {
    if (unmuteHinted || !isMuted) return;
    unmuteHinted = true;
    const b = $('mute-btn');
    if (b && !REDUCED) b.classList.add('hint-pulse');
    setTimeout(() => showToast('Sesi açmak için sağ üstteki hoparlöre dokun', 'music'), 1200);
}

const reelObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        const el = entry.target;
        if (!entry.isIntersecting) {
            // ekrandan çıkan kart: animasyon durur, duraklatma sıfırlanır
            el.classList.remove('active-reel', 'paused');
            return;
        }
        el.classList.add('active-reel');
        const uid = el.dataset.id;
        activeUid = uid;
        const note = renderedNotes[uid];
        if (!note) return;
        if (!note.isQuiz && !note.isEmpty) markCardViewed(note.id);
        if (!isMuted) { if (note.isQuiz || note.isEmpty) { pauseAudio(); currentAudioKey = ''; } else playActive(); }
        preloadNextImage(el);
    });
}, { threshold: 0.6 });

// ---------- Reels ----------
const reelsContainer = $('reels-container');
reelsContainer.style.overflowAnchor = 'none';

const svgHeart = filled => `<svg viewBox="0 0 24 24" width="28" height="28" fill="${filled ? '#E1306C' : 'none'}" stroke="${filled ? '#E1306C' : 'white'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
const svgBookmark = filled => `<svg viewBox="0 0 24 24" width="28" height="28" fill="${filled ? 'white' : 'none'}" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>`;
const svgComment = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`;
const svgShare = `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>`;

function preloadNextImage(el) {
    const next = el.nextElementSibling;
    const img = next && next.querySelector('.bg-media');
    if (img && img.dataset.src && !img.src) img.src = img.dataset.src;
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
                <p class="empty-note">Yakında bu derse ait bilgi kartları eklenecek. Şimdilik “Tümü” sekmesinden devam edebilirsin.</p>
            </div>`;
        targetContainer.appendChild(reel);
        if (!isModal) reelObserver.observe(reel);
        return;
    }

    // --- QUIZ KARTI ---
    if (note.isQuiz) {
        const img = note.img || visualFor(note);
        reel.innerHTML = `
            <img src="${esc(img)}" class="bg-media" alt="" loading="lazy" decoding="async">
            <div class="reel-overlay"></div>
            <div class="quiz-card">
                <span class="quiz-badge">${Ico.html('bolt', 13, 'ico-inline')} Hızlı Test · ${esc(note.course)}</span>
                <div class="quiz-question">${esc(note.question)}</div>
                <div class="quiz-options">
                    <button class="quiz-opt-btn" onclick="answerQuiz(this, '${uid}', true)">${Ico.html('checkc', 20)} Doğru</button>
                    <button class="quiz-opt-btn" onclick="answerQuiz(this, '${uid}', false)">${Ico.html('xc', 20)} Yanlış</button>
                </div>
                <div class="quiz-feedback" id="feedback_${uid}" style="display:none;"></div>
            </div>`;
        attachImageFallback(reel.querySelector('.bg-media'), note, img);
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
    const img = note.img || visualFor(note);

    // Dokunma: tek dokunuş = duraklat/devam et, çift dokunuş = beğen (Instagram gibi)
    let lastTap = 0, tapTimer = null, downX = 0, downY = 0;
    reel.addEventListener('pointerdown', e => { downX = e.clientX; downY = e.clientY; });
    reel.addEventListener('pointerup', e => {
        if (e.target.closest('.actions, button, a')) return;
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
        <img src="${esc(img)}" class="bg-media" alt="" ${isFirst ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async">
        <div class="reel-overlay"></div>
        <div class="content-area">
            <div class="course-tag">${esc(note.course)}</div>
            <div class="note-content">${esc(note.text)}</div>
            <div class="music-info">${track ? `${Ico.html('music', 13, 'ico-inline')} ${esc(track.artist)} – ${esc(track.title)} <span class="lic">${esc(track.license)}</span>` : 'Orijinal İçerik'} · @${esc(note.author || 'lessogro')}</div>
            <div class="img-credit">${esc(creditFor(img))}</div>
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
    if (imgEl) attachImageFallback(imgEl, note, img);

    targetContainer.appendChild(reel);
    if (!isModal) reelObserver.observe(reel);
}

// Videoya dokununca duraklat / devam et (müzik + hareket animasyonu)
function togglePlayback(reel, uid, isModal) {
    const ind = reel.querySelector('.play-indicator');
    if (!ind) return;
    const pausing = !reel.classList.contains('paused');
    reel.classList.toggle('paused', pausing);
    ind.classList.remove('flash');
    if (!pausing) {                              // devam: kısa süre "duraklat" simgesi parlar
        void ind.offsetWidth;
        ind.classList.add('flash');
        setTimeout(() => ind.classList.remove('flash'), 650);
    }
    if (!isModal && uid === activeUid && !isMuted) {
        if (pausing) pauseAudio(); else playActive();
    }
}

let quizCombo = 0;
function quizFx(reel, ok) {
    if (!reel || REDUCED) return;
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
function addNextReel() {
    createReelElement(getNextNote());
    while (reelsContainer.children.length > MAX_REELS) {
        const first = reelsContainer.firstElementChild;
        const h = first.offsetHeight;
        reelObserver.unobserve(first);
        delete renderedNotes[first.dataset.id];
        first.remove();
        reelsContainer.style.scrollBehavior = 'auto';
        reelsContainer.scrollTop -= h;
        reelsContainer.style.scrollBehavior = '';
    }
}

function loadInitialReels(reshuffle = false) {
    if (reshuffle) delete categoryOrders[currentCategory];
    Array.from(reelsContainer.children).forEach(el => reelObserver.unobserve(el));
    Object.keys(renderedNotes).forEach(k => { if (k.startsWith('id_')) delete renderedNotes[k]; });
    reelsContainer.innerHTML = '';
    reelsContainer.style.scrollBehavior = 'auto';
    reelsContainer.scrollTop = 0;
    reelsContainer.style.scrollBehavior = '';
    cardCounter = 0;
    quizQueue = []; lastQuizAns = null; lastQuizCourse = null;
    activeUid = null;
    for (let i = 0; i < 3; i++) createReelElement(getNextNote());
    if (reelsContainer.firstElementChild) activeUid = reelsContainer.firstElementChild.dataset.id;
    if (!isMuted) playActive();
    hintUnmute();
}

let scrollTicking = false;
reelsContainer.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        scrollTicking = false;
        const remaining = reelsContainer.scrollHeight - reelsContainer.scrollTop - reelsContainer.clientHeight;
        if (remaining < reelsContainer.clientHeight * 1.5) addNextReel();
    });
});

// Klavye ile gezinme (masaüstü)
document.addEventListener('keydown', e => {
    if (!document.getElementById('reels-page').classList.contains('active')) return;
    if (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    const h = reelsContainer.clientHeight;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') { reelsContainer.scrollBy({ top: h, behavior: REDUCED ? 'auto' : 'smooth' }); e.preventDefault(); }
    if (e.key === 'ArrowUp' || e.key === 'PageUp') { reelsContainer.scrollBy({ top: -h, behavior: REDUCED ? 'auto' : 'smooth' }); e.preventDefault(); }
});

// ---------- Sekmeler ----------
function switchTab(tabName) {
    const targetPage = $(tabName + '-page');
    $('top-controls').style.display = (tabName === 'reels') ? 'flex' : 'none';
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    $('nav-' + tabName).classList.add('active');

    if (tabName !== 'reels') pauseAudio();

    // DÜZELTME: zaten reels'teyse akışı baştan yükleme
    if (tabName === 'reels' && targetPage.classList.contains('active')) return;

    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    targetPage.classList.add('active');

    if (tabName === 'profile') updateProfileUI();
    if (tabName === 'reels' && !isMuted) playActive();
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
        }, REDUCED ? 0 : 600);
    }, REDUCED ? 0 : 650);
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
    if (currentCategory === course) { loadInitialReels(true); return; }
    currentCategory = course;
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    if (chipElement) chipElement.classList.add('active');
    if (chipElement) chipElement.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'nearest', inline: 'center' });
    cardCounter = 0;
    loadInitialReels(true);
}

// ---------- Hesap verisi (hesap değişince tamamen yeniden yüklenir) ----------
// Eski sürümde tüm hesaplar aynı anahtarları paylaşıyordu: bu eski veri bir kez, mevcut/ilk hesaba taşınır
// ve paylaşılan anahtarlar silinir; böylece yeni açılan hesaplar sıfırdan başlar.
function migrateLegacyData() {
    const legacy = [LIKES_KEY, SAVES_KEY, STREAK_KEY, QUIZ_KEY];
    if (!legacy.some(k => localStorage.getItem(k) !== null)) return;
    const owner = (registeredUsers[0] && registeredUsers[0].username) || currentUser;
    if (owner) {
        legacy.forEach(k => {
            const v = localStorage.getItem(k);
            if (v !== null && localStorage.getItem(k + '::' + owner) === null) {
                try { localStorage.setItem(k + '::' + owner, v); } catch (e) { }
            }
        });
    }
    legacy.forEach(k => localStorage.removeItem(k));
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
    if (!currentUser) $('setup-page').style.display = 'flex';
    else { $('setup-page').style.display = 'none'; $('display-username').textContent = '@' + currentUser; }
}

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    $('auth-title').textContent = isLoginMode ? "Giriş Yap" : "Kayıt Ol";
    $('auth-desc').textContent = isLoginMode ? "Kaldığın yerden devam et." : "Öğrenme serüvenine katılmak için hesap oluştur.";
    $('auth-btn').textContent = isLoginMode ? "Giriş Yap" : "Kayıt Ol";
    document.querySelector('.auth-switch').innerHTML = isLoginMode ? "Hesabın yok mu? <b>Kayıt Ol</b>" : "Zaten hesabın var mı? <b>Giriş Yap</b>";
}

async function handleAuth() {
    const userVal = $('setup-username').value.trim().toLowerCase();
    const passVal = $('setup-password').value;
    if (!/^[a-z0-9_]{3,20}$/.test(userVal)) { showToast("Kullanıcı adı 3-20 karakter; sadece a-z, 0-9 ve _ olabilir."); return; }
    if (passVal.length < 4) { showToast("Şifre en az 4 karakter olmalıdır."); return; }

    const hash = await hashPassword(userVal, passVal);
    const existing = registeredUsers.find(u => u.username === userVal);
    if (isLoginMode) {
        if (existing && existing.password === hash) loginSuccess(userVal);
        else showToast("Hatalı kullanıcı adı veya şifre!");
    } else if (existing) {
        showToast("Bu kullanıcı adı zaten alınmış. Lütfen giriş yapın.");
    } else {
        registeredUsers.push({ username: userVal, password: hash });
        store(USERS_KEY, registeredUsers);
        loginSuccess(userVal);
    }
}

function loginSuccess(username) {
    currentUser = username;
    localStorage.setItem(SESSION_KEY, currentUser);
    $('setup-page').style.display = 'none';
    $('display-username').textContent = '@' + currentUser;
    $('setup-password').value = ''; $('setup-username').value = '';
    loadUserState();                 // bu hesabın kendi beğeni/kayıt/seri/test verisi
    loadProfilePic();
    updateProfileUI();
    syncFeedButtons();
    applyStudioAccess();
    showToast('Hoş geldin @' + username);
    setTimeout(maybeShowInstallBanner, 4000);
}

function logout() {
    askConfirm('Çıkış yap', 'Hesabınızdan çıkış yapmak istediğinize emin misiniz?', () => {
        localStorage.removeItem(SESSION_KEY);
        currentUser = null;
        loadUserState();             // önceki hesabın verisi bellekte kalmasın
        pauseAudio();
        closeSettings();
        checkUserSetup();
        loadProfilePic();
        updateProfileUI();
        syncFeedButtons();
    });
}

function openSettings() { refreshInstallUI(); $('settings-modal').classList.add('active'); }
function closeSettings() { $('settings-modal').classList.remove('active'); }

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
    `<div class="grid-note" style="--bg:url('${esc(note.img || poolFor(note.course)[0] || '')}')" onclick="openSingleNote('${type}', ${note.id})">` +
    (showLikes ? `<div class="like-count">${likeIcon} ${(note.fakeLikes || 0) + (likedNoteIds.includes(note.id) ? 1 : 0)}</div>` : '') + `</div>`;

function fillGrid(containerId, type, notes, emptyMsg, showLikes) {
    $(containerId).innerHTML = notes.length
        ? notes.map(n => gridItem(type, n, showLikes)).join('')
        : `<div class="empty-state">${emptyIcon}<p>${emptyMsg}</p></div>`;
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
    if (modalUid) delete renderedNotes[modalUid];
    const container = $('single-note-container');
    container.innerHTML = '';
    $('modal-delete-container').innerHTML = note.author === currentUser
        ? `<button class="delete-btn" aria-label="Sil" onclick="deleteMyNote(${note.id})"><svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>`
        : '';
    createReelElement(note, container, true);
    $('single-note-modal').classList.add('active');
}

function closeSingleNote() {
    $('single-note-modal').classList.remove('active');
    pauseAudio();
}

function deleteMyNote(id) {
    askConfirm('Gönderiyi sil', 'Bu gönderi kalıcı olarak silinecek. Emin misiniz?', () => {
        notesDatabase = notesDatabase.filter(n => n.id !== id);
        saveDB();
        likedNoteIds = likedNoteIds.filter(x => x !== id);
        savedNoteIds = savedNoteIds.filter(x => x !== id);
        saveUser(LIKES_KEY, likedNoteIds);
        saveUser(SAVES_KEY, savedNoteIds);
        closeSingleNote();
        updateProfileUI();
        loadInitialReels();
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
    const saved = currentUser ? localStorage.getItem('LessogroPP_' + currentUser) : null;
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
            try { localStorage.setItem('LessogroPP_' + currentUser, data); }
            catch (err) { showToast('Depolama dolu, fotoğraf kaydedilemedi.'); return; }
            showProfilePic(data);
            showToast('Profil fotoğrafı güncellendi.');
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
});

// ---------- İÇERİK STÜDYOSU (artık gerçekten çalışıyor) ----------
const COURSES = ["Tarih", "Coğrafya", "Vatandaşlık", "Müzecilik", "Edebiyat", "Psikoloji", "Astronomi", "Biyoloji",
    "Sanat", "Felsefe", "Fizik", "Kimya", "Matematik", "Müzik", "Tıp", "Teknoloji", "Mimari"];

// Üretici Modu ayarı kaldırıldı. İçerik Stüdyosu şimdilik herkese kilitli;
// herkese açmak istersen STUDIO_OPEN değerini true yap.
const STUDIO_OPEN = false;
let studioImage = null, studioAudio = null;
try { localStorage.removeItem('Lessogro_CreatorMode'); } catch (e) { }   // eski ayarı temizle

function applyStudioAccess() {
    const form = $('add-note-form');
    const locked = document.querySelector('.locked-state');
    if (!form || !locked) return;
    form.style.display = STUDIO_OPEN ? 'flex' : 'none';
    locked.style.display = STUDIO_OPEN ? 'none' : 'flex';
    if (STUDIO_OPEN) buildStudioForm();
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
    let data = await compressImage(file, 1080, 0.78);
    if (data && data.length > 900000) data = await compressImage(file, 800, 0.6);   // localStorage'ı şişirmesin
    studioImage = data;
    $('bg-preview').innerHTML = data
        ? `<img src="${data}" alt="" class="thumb-preview"> Görsel hazır`
        : 'Görsel okunamadı.';
    e.target.value = '';
}

function onStudioAudio(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
        studioAudio = null;
        $('audio-preview').textContent = 'Dosya çok büyük (en fazla 1.5 MB). Kütüphaneden bir parça seçebilirsin.';
        e.target.value = '';
        return;
    }
    const fr = new FileReader();
    fr.onload = () => { studioAudio = fr.result; $('audio-preview').textContent = 'Ses dosyası hazır'; };
    fr.onerror = () => { $('audio-preview').textContent = 'Ses dosyası okunamadı.'; };
    fr.readAsDataURL(file);
    e.target.value = '';
}

function onStudioSubmit(e) {
    e.preventDefault();
    if (!currentUser) { showToast('Paylaşmak için önce giriş yapmalısın.'); return; }
    const courseEl = $('add-course');
    const course = (courseEl.value || '').trim();
    const text = ($('add-text').value || '').trim().slice(0, 400);
    if (!course || text.length < 10) { showToast('Ders seçin ve en az 10 karakterlik bir not yazın.'); return; }

    const id = Date.now();
    const musicIdx = $('add-music') ? $('add-music').value : 'auto';
    notesDatabase.unshift({
        id, course, text, author: currentUser,
        img: studioImage || null,
        gradient: gradientFor(course),
        audioSeed: id,
        customAudio: studioAudio || null,
        musicIndex: musicIdx === 'auto' ? null : Number(musicIdx),
        fakeLikes: 0,
        comments: []
    });
    if (!saveDB()) { notesDatabase.shift(); return; }
    e.target.reset();
    $('bg-preview').textContent = ''; $('audio-preview').textContent = '';
    studioImage = null; studioAudio = null;
    showToast('Gönderiniz yayınlandı!', 'party');
    switchTab('profile');
}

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
    try { localStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now())); } catch (e) { }
}
function maybeShowInstallBanner() {
    const b = $('install-banner');
    if (!b || isStandalone()) return;
    let last = 0;
    try { last = Number(localStorage.getItem(INSTALL_DISMISS_KEY)) || 0; } catch (e) { }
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
    else if (!isMuted && $('reels-page').classList.contains('active')) playActive();
});

function setupPWA() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
        navigator.serviceWorker.register('sw.js').catch(() => { });
    }
    refreshInstallUI();
    setTimeout(maybeShowInstallBanner, 6000);
}

// ---------- Başlat ----------
window.addEventListener('load', () => {
    migrateLegacyData();
    loadUserState();
    checkUserSetup();
    applyStudioAccess();
    if (currentUser) { loadProfilePic(); updateProfileUI(); }
    refreshStreakUI();
    loadInitialReels();
    setupPWA();
});




