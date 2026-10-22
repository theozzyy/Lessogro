/* Shared UI scope. Explicit catalog metadata only; no relabeling or progress writes. */
(() => {
    'use strict';
    const CEFR = Object.freeze(['A1','A2','B1','B2','C1','C2']);
    const GRADES = Object.freeze(['9. Sınıf','10. Sınıf','11. Sınıf','12. Sınıf']);
    const bank = window.StudyBank;
    const byKey = new Map(bank.facts.map(f => [f.key,f]));
    const courses = [...new Set(bank.facts.map(f => f.course).filter(Boolean))];
    const levels = course => course === 'İngilizce' ? CEFR : course === 'Matematik' ? GRADES : [];
    function normalize(value) {
        const raw = typeof value?.course === 'string' ? value.course.trim().slice(0,80) : '';
        const course = courses.find(c => bank.normalize(c) === bank.normalize(raw)) || raw || 'all';
        return {course,level:levels(course).includes(value?.level) ? value.level : ''};
    }
    function factLevel(value) {
        const fact = byKey.get(value?.contentKey || value?.key) || value;
        const allowed = levels(fact?.course);
        const explicit = [fact?.level,fact?.feedCard?.level].filter(level => allowed.includes(level));
        if(fact?.course==='Matematik') {
            for(const grade of [fact.grade,fact.curriculum?.grade])if([9,10,11,12].includes(Number(grade)))explicit.push(Number(grade)+'. Sınıf');
        }
        const unique = [...new Set(explicit)];
        return unique.length===1 ? unique[0] : ''; // Contradictory explicit labels stay unresolved.
    }
    function matchesFact(fact, scope = get()) {
        if (scope.course !== 'all' && bank.normalize(fact?.course || '') !== bank.normalize(scope.course)) return false;
        return !scope.level || factLevel(fact) === scope.level;
    }
    function matchesLesson(lesson, scope = get()) {
        return !!lesson && (scope.course === 'all' || bank.normalize(lesson.course) === bank.normalize(scope.course))
            && (!scope.level || (lesson.facts.length >= 5 && lesson.facts.every(f => matchesFact(f,scope))));
    }
    const read = () => normalize({course:StudyPreferences.get().feedCourse,level:StudyPreferences.get().scopeLevel});
    let state = read();
    const get = () => ({...state});
    function sync() {
        const next = read();
        if (next.course === state.course && next.level === state.level) return;
        const previous = state; state = next;
        window.dispatchEvent(new CustomEvent('lessogro:scope-changed',{detail:{...state,previous}}));
    }
    function set(value) {
        const scope = normalize(value);
        StudyPreferences.setScope(scope.course,scope.level);
        sync(); return get();
    }
    const label = (scope = get()) => [scope.course === 'all' ? 'Tüm dersler' : scope.course,scope.level].filter(Boolean).join(' · ');
    window.StudyScope = Object.freeze({get,set,clear:()=>set({course:'all'}),levels,factLevel,matchesFact,matchesLesson,label,CEFR,GRADES});
    window.addEventListener('lessogro:preferences-changed',sync);
})();
