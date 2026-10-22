/* Lessogro v35 — yalnızca ücretsiz alıştırma için tüm derslerden karma seçim.
   Puanlı ders, reels havuzu, kilit açma ve ekonomi kurallarına dokunmaz. */
(() => {
    const ROUND_SIZE = 5, PREFIX = 'Lessogro_MixedPracticePool_v1::';
    const memory = new Map();

    function read(key) {
        try {
            const saved = JSON.parse(StudyStorage.getItem(key) || 'null');
            if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
        } catch (_) { /* Depolama yoksa seçim aynı sekmede bellekte devam eder. */ }
        return memory.get(key) || {};
    }
    function write(key, state) {
        memory.set(key, state);
        try { StudyStorage.setItem(key, JSON.stringify(state)); } catch (_) { }
    }

    function remember(fact, user = '') {
        if (!fact?.course) return;
        const key = PREFIX + (user || '_guest');
        // Yarım bırakılan turda sonraki seçim, planlanan son soruyu değil,
        // kullanıcının gerçekten gördüğü son sorunun dersini dikkate alır.
        write(key, {...read(key), lastCourse:fact.course});
    }

    function take(user = '') {
        // Ortak ders/seviye kapsamı uygulanır; puanlı ders kilitleri veya ödüller değişmez.
        // Uygulamanın gerçek soru kaynağı StudyBank'tir; Supabase lig için kullanılır.
        const pool = [...new Map(StudyBank.facts.filter(f => StudyBank.valid(f) && (!window.StudyScope || StudyScope.matchesFact(f)))
            .map(fact => [StudyBank.keyOf(fact), fact])).values()];
        if (pool.length < ROUND_SIZE) return [];
        const scope = window.StudyScope?.get();
        const key = PREFIX + (user || '_guest') + (scope && scope.course !== 'all' ? '::'+scope.course+'::'+scope.level : ''), saved = read(key);
        const availableKeys = new Set(pool.map(StudyBank.keyOf));
        const seen = new Set((Array.isArray(saved.seen) ? saved.seen : [])
            .filter(id => availableKeys.has(id)));
        const picked = new Set(), usedCourses = new Set(), questions = [];
        let previousCourse = String(saved.lastCourse || '');

        for (let index = 0; index < ROUND_SIZE; index++) {
            if (seen.size === pool.length) seen.clear();
            let candidates = pool.filter(fact => !picked.has(StudyBank.keyOf(fact)));
            // Mevcut havuzda yeterli ders varsa beş soru beş farklı dersten gelir.
            const differentCourses = candidates.filter(fact => !usedCourses.has(fact.course)
                && fact.course !== previousCourse);
            if (differentCourses.length) candidates = differentCourses;
            else {
                const differentPrevious = candidates.filter(fact => fact.course !== previousCourse);
                if (differentPrevious.length) candidates = differentPrevious;
            }
            const unseen = candidates.filter(fact => !seen.has(StudyBank.keyOf(fact)));
            if (unseen.length) candidates = unseen;
            // Seed veya sabit sıra yok: kalan uygun gerçek sorulardan rastgele seç.
            const fact = candidates[Math.floor(Math.random() * candidates.length)];
            const id = StudyBank.keyOf(fact);
            questions.push(fact); picked.add(id); seen.add(id);
            usedCourses.add(fact.course); previousCourse = fact.course;
        }

        const state = {version:1, seen:[...seen], lastCourse:previousCourse};
        write(key, state);
        return questions;
    }

    window.StudyPractice = Object.freeze({take, remember, ROUND_SIZE});
})();
