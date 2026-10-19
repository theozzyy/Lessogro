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
        if(!window.LessogroSafety || !await LessogroSafety.ensureTerms())throw problem('UGC_TERMS_REQUIRED','Paylaşım kurallarını kabul etmeden gönderi yayımlanmaz.');
        assertContext(context);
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
