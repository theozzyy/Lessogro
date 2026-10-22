/* Lessogro v41 · Kalıcı test kimliği ve eski cihaz makbuzlarının dar kapsamlı eşlemesi.
   En iyi puanın ve ödül farkının tek otoritesi Supabase RPC'sidir. */
(() => {
    'use strict';
    const PROGRESS = 'Lessogro_ClozeProg_v1::', DRAFT = 'Lessogro_LessonDraft_v1::';
    const read = key => { try { return JSON.parse(StudyStorage.getItem(key) || 'null'); } catch { return null; } };
    const username = () => window.backendLeague?.getUsername?.() || '';
    const receiptId = value => typeof value === 'string' && value.length >= 6 && value.length <= 128;
    function forLesson(value) {
        const lesson = window.StudyLessons?.getLesson(typeof value === 'string' ? value : value?.id);
        return lesson ? 'lesson:' + lesson.id : null;
    }
    function forQuick(key) {
        const fact = window.StudyBank?.facts.find(f => f.key === key && StudyBank.valid(f));
        return fact ? 'quick:' + fact.key : null;
    }
    function legacyReceipts(lessonId, user = username(), exclude = '') {
        if (!forLesson(lessonId) || !user || user !== username()) return [];
        const record = read(PROGRESS + (window.StudyAccount?.owner() || user))?.lessons?.[lessonId];
        if (!record || record.course !== StudyLessons.getLesson(lessonId).course) return [];
        return [...new Set([...(Array.isArray(record.receipts) ? record.receipts : []), record.clientId]
            .filter(id => receiptId(id) && id !== exclude))].slice(-256);
    }
    function resolveLegacyEntry(entry) {
        // Eski toplamlar, tarih, soru sayısı veya benzer ders adı test kimliği değildir.
        if (!entry || entry.testId || !receiptId(entry.clientId) || !entry.username || entry.username !== username()) return null;
        const identity = window.SupabaseLeague?.identity?.();
        if (entry.ownerId && identity?.ownerId && entry.ownerId !== identity.ownerId) return null;
        const matches = new Set(), progress = read(PROGRESS + (window.StudyAccount?.owner() || entry.username));
        Object.entries(progress?.lessons || {}).forEach(([id, record]) => {
            const lesson = StudyLessons.getLesson(id);
            if (!lesson || record?.course !== lesson.course) return;
            if (record.clientId === entry.clientId || (Array.isArray(record.receipts) && record.receipts.includes(entry.clientId))) matches.add(id);
        });
        const draft = read(DRAFT + (window.StudyAccount?.owner() || entry.username)), lesson = draft && StudyLessons.getLesson(draft.lessonId);
        if (lesson && !draft.practice && draft.version === 1 && draft.user === entry.username
            && draft.economyOwner === (window.StudyAccount?.owner() || entry.username) && draft.clientId === entry.clientId
            && (!draft.testId || draft.testId === forLesson(lesson))
            && Array.isArray(draft.questions) && draft.questions.length === 5
            && new Set(draft.questions.map(q => q?.key)).size === 5
            && draft.questions.every(q => q && lesson.factKeys.includes(q.key))) matches.add(lesson.id);
        if (matches.size !== 1) return null;
        const id = [...matches][0];
        return {testId:forLesson(id), legacyClientIds:legacyReceipts(id, entry.username, entry.clientId)};
    }
    function validScoreResult(result) {
        // A server response may contain a newer current best than this receipt.
        // The receipt's gain is still only the improvement on its previous best.
        if(!result || typeof result!=='object')return false;
        if(result.legacy===true)return result.duplicate===true && Number(result.appliedPoints)===0;
        const max=String(result.testId||'').startsWith('quick:')?10:100;
        const metric=value=>value!==null && value!==undefined && (typeof value==='number'||typeof value==='string'&&/^\d+$/.test(value)) && Number.isInteger(Number(value))&&Number(value)>=0&&Number(value)<=max;
        if(![result.previousBest,result.attemptPoints,result.bestPoints,result.delta??result.points,result.appliedPoints].every(metric))return false;
        const prior=Number(result.previousBest),attempt=Number(result.attemptPoints),best=Number(result.bestPoints),delta=Number(result.delta??result.points),applied=Number(result.appliedPoints);
        return best>=Math.max(prior,attempt) && delta===Math.max(0,attempt-prior)
            && delta<=Math.max(0,max-prior) && applied===(result.duplicate?0:delta);
    }
    window.StudyTestScores = Object.freeze({forLesson,forQuick,legacyReceipts,resolveLegacyEntry,validScoreResult});
})();
