/* Lessogro: konu kimliği, soru doğrulama ve hesap başına kalıcı tekrar geçmişi. */
(() => {
    const normalize = (s, language = 'tr') => String(s ?? '').toLocaleLowerCase(language === 'en' ? 'en' : 'tr').normalize('NFKC').replace(/\s+/g, ' ').trim();
    const letter = c => !!c && /^[\p{L}\p{N}]$/u.test(c);
    function locate(text, answer, language = 'tr') {
        const locale = language === 'en' ? 'en' : 'tr';
        const original = String(text), target = String(answer), a = target.toLocaleLowerCase(locale);
        if (!a) return -1;
        // İngilizce küçük harfe çevrilince Türkçe İ iki kod noktasına açılabilir.
        // Döndürülen konum daima özgün metne aittir; bütün metni dönüştürüp dilimleme.
        for (let pos = 0; pos <= original.length - target.length; pos++) {
            const end = pos + target.length;
            if (!letter(original[pos - 1]) && !letter(original[end])
                && original.slice(pos, end).toLocaleLowerCase(locale) === a) return pos;
        }
        return -1;
    }
    function hash(s) {
        let h = 2166136261;
        for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
        return h >>> 0;
    }
    const defaults = {
        Tarih:'timeline', Coğrafya:'map', Vatandaşlık:'document', Müzecilik:'museum',
        Edebiyat:'book', Psikoloji:'mind', Astronomi:'orbit', Biyoloji:'cell', Sanat:'art',
        Felsefe:'portrait', Fizik:'wave', Kimya:'molecule', Matematik:'geometry',
        Tıp:'body', Müzik:'music', Mimari:'architecture', Teknoloji:'network', İngilizce:'english'
    };
    function legacyVisual(f) {
        let kind = defaults[f.course] || 'document';
        const t = normalize(f.text);
        if (/dna|genetik|kromozom/.test(t)) kind = 'dna';
        else if (/atom|element|periyodik/.test(t)) kind = 'atom';
        else if (/kitap|roman|yazıt|edebiyat/.test(t)) kind = 'book';
        else if (/kemik|kalp|kas|beyin|kan grubu/.test(t)) kind = 'body';
        else if (/piramit|kule|cami|ayasofya|kemer/.test(t)) kind = 'architecture';
        return { kind, title:f.topic || f.blank || f.course, focus:f.blank || f.course, labels:[], detail:'Konu şeması' };
    }
    const texts = new Set(), ids = new Set();
    const facts = baseFacts.map((f, i) => {
        let id = f.key ? 200000 + hash(f.key) : 10000 + i;
        while (ids.has(id)) id++;
        ids.add(id);
        return {...f, key:f.key || 'legacy-' + (10000 + i), id,
            topic:f.topic || f.blank || f.course, visual:f.visual || legacyVisual(f)};
    }).filter(f => {
        const text = normalize(f.text);
        if (texts.has(text)) return false;
        texts.add(text); return true;
    });
    const valid = f => f && locate(f.text, f.blank, f.language) >= 0 && Array.isArray(f.wrong)
        && f.wrong.length >= 3 && new Set([f.blank, ...f.wrong.slice(0,3)].map(s => normalize(s, f.language))).size === 4;
    const keyOf = f => String(f.contentKey || f.key || ('note-' + f.id));
    const read = (key, fallback) => { try { return JSON.parse(StudyStorage.getItem(key)) || fallback; } catch { return fallback; } };
    const write = (key, data) => { try { StudyStorage.setItem(key, JSON.stringify(data)); } catch { /* Bellekteki seçim yine tekildir. */ } };
    const memory = new Map();
    const prefix = user => 'Lessogro_ContentHistory_v1::' + (user || '_guest');
    function stateFor(track, user) {
        const key = prefix(user) + '::' + track;
        if (!memory.has(key)) {
            const saved = read(key, {seen:[],lastCourse:'',cycles:0});
            memory.set(key, {seen:Array.isArray(saved.seen) ? saved.seen : [], lastCourse:saved.lastCourse || '', cycles:Number(saved.cycles) || 0});
        }
        return [key, memory.get(key)];
    }
    function take(track, input, n = 1, user = '', options = {}) {
        const pool = [...new Map(input.map(f => [keyOf(f),f])).values()];
        if (!pool.length || n <= 0) return [];
        const [storageKey,state] = stateFor(track,user), seen = new Set(state.seen);
        const recentKey = prefix(user) + '::recent', recent = read(recentKey, []);
        const sharedKey = prefix(user) + '::topics', sharedSaved = read(sharedKey, []);
        const shared = new Set(Array.isArray(sharedSaved) ? sharedSaved : []);
        const recentSet = new Set(Array.isArray(recent) ? recent : []), chosen = [], picked = new Set();
        const eligible = new Set(pool.map(keyOf));
        const coversBank = facts.every(f => eligible.has(f.key));
        while (chosen.length < Math.min(n,pool.length)) {
            let available = pool.filter(f => !seen.has(keyOf(f)) && !picked.has(keyOf(f)));
            if (!available.length) {
                eligible.forEach(k => seen.delete(k)); state.cycles++;
                available = pool.filter(f => !picked.has(keyOf(f)));
            }
            let acrossModes = available.filter(f => !shared.has(keyOf(f)));
            if (!acrossModes.length && coversBank) {
                eligible.forEach(k => shared.delete(k));
                picked.forEach(k => shared.add(k));
                acrossModes = available.filter(f => !shared.has(keyOf(f)));
            }
            if (acrossModes.length) available = acrossModes;
            const fresh = available.filter(f => !recentSet.has(keyOf(f)));
            if (fresh.length) available = fresh;
            const differentCourse = available.filter(f => f.course !== state.lastCourse);
            if (differentCourse.length) available = differentCourse;
            // Yalnız ana akış isterse görsel türünü tercih eder. Tercih, henüz
            // görülmemiş adayların içinde uygulanır; havuz daraltılmaz/sıfırlanmaz.
            if(track==='feed' && typeof options?.prefer==='function'){
                const preferred=available.filter(options.prefer);if(preferred.length)available=preferred;
            }
            const f = available[Math.floor(Math.random() * available.length)], key = keyOf(f);
            chosen.push(f); picked.add(key); seen.add(key); shared.add(key); recentSet.add(key); state.lastCourse=f.course;
        }
        state.seen = [...seen]; write(storageKey,state); write(sharedKey,[...shared]);
        write(recentKey, [...(Array.isArray(recent) ? recent : []), ...chosen.map(keyOf)].slice(-48));
        return chosen;
    }
    const counts = facts.reduce((o,f) => { o[f.course]=(o[f.course] || 0)+1; return o; },{});
    window.StudyBank = {facts, counts, valid, locate, normalize, hash, keyOf, take};
})();
