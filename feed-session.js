/* Main feed only. Stable content keys survive pagination, filters and reloads
   in this browser tab. This is an emission ledger, not reading/quest evidence. */
(() => {
    'use strict';
    const states = new Map();
    const keyOf = note => String(note?.contentKey || note?.key || ('note-' + note?.id));
    function state(owner = '') {
        const key = 'DersKaydir_FeedSession_v96::' + (owner || '_guest');
        if (!states.has(key)) {
            let saved;
            try { saved = JSON.parse(sessionStorage.getItem(key)); } catch {}
            states.set(key, {key, emitted:new Set(Array.isArray(saved?.emitted) ? saved.emitted : []), lastComposition:saved?.lastComposition || ''});
        }
        return states.get(key);
    }
    // An old course label is not proof of a distinct visual layout. Untagged
    // legacy drawings share one conservative group instead of invented types.
    const composition = note => note?.visual?.composition ||
        (window.LessogroLicensedMedia?.get(note)?.kind === 'original-diagram' ? 'legacy-original-diagram' : 'photographic-media');
    function available(notes, owner) {
        const seen = state(owner).emitted;
        return [...new Map(notes.filter(n => !seen.has(keyOf(n))).map(n => [keyOf(n),n])).values()];
    }
    function claim(note, owner) {
        const s = state(owner), key = keyOf(note);
        if (s.emitted.has(key)) return false;
        s.emitted.add(key);
        if (!note.isQuiz) s.lastComposition = composition(note);
        try { sessionStorage.setItem(s.key, JSON.stringify({emitted:[...s.emitted],lastComposition:s.lastComposition})); } catch { /* In-memory uniqueness remains active. */ }
        return true;
    }
    function diverse(notes, owner) {
        const last = state(owner).lastComposition;
        const different = notes.filter(n => composition(n) !== last);
        return different.length ? different : notes;
    }
    window.StudyFeedSession = Object.freeze({keyOf,available,claim,diverse,composition});
})();
