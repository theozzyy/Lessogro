/* Measurable badges only; no points, wallet, auth, network or independent ledger. */
(() => {
    'use strict';
    const definitions=[];
    for(const [course,code,goals] of [['Türkçe','turkce',[1,3,5]],['Tarih','tarih',[1,5,20]],['İngilizce','english',[1,5,20]]]) {
        for(const goal of goals)definitions.push({id:`v81-${code}-tests-${goal}`,name:`${course} · ${goal} Başarı`,
            icon:goal===1?'book':goal>=20?'trophy':'medal',goal,course,metric:'tests',unit:'farklı test',
            condition:`${course} dersinde ${goal} farklı 5 soruluk testi en az 3 doğruyla geç. Tekrarlar hedefi artırmaz.`});
    }
    definitions.push(
        {id:'v81-c1-explorer-5',name:'C1 İz Sürücü',icon:'target',goal:5,course:'İngilizce',level:'C1',metric:'tests',unit:'C1 testi',condition:'Açıkça C1 etiketli 5 farklı İngilizce testini en az 3/5 doğruyla geç. Diğer düzeyler sayılmaz.'},
        {id:'v81-turkce-reading-3',name:'Anlamın İzinde',icon:'document',goal:3,course:'Türkçe',skill:'reading',metric:'tests',unit:'anlama testi',condition:'V81 Türkçe okuduğunu anlama, paragraf ve bağlamda sözcük ünitelerinin 3 farklı testini en az 3/5 doğruyla geç.'},
        {id:'v81-history-units-2',name:'Tarih Rotası',icon:'map',goal:2,course:'Tarih',metric:'units',unit:'tam ünite',condition:'Tarih dersinde 2 farklı ünitenin bütün ders testlerini en az 3/5 doğruyla geç. Yalnız açılmış veya başarısız bitirilmiş dersler sayılmaz.'}
    );
    function value(definition,passedIds,byId) {
        if(definition.metric==='units')return StudyLessons.unitsFor(definition.course).filter(unit=>
            unit.lessons.length>0&&unit.lessons.every(lesson=>passedIds.has(lesson.id))).length;
        let count=0;
        for(const id of passedIds) {
            const lesson=byId.get(id);if(!lesson||lesson.course!==definition.course)continue;
            if(definition.level&&!StudyScope.matchesLesson(lesson,{course:definition.course,level:definition.level}))continue;
            if(definition.skill&&!lesson.facts.every(f=>f.curriculum?.skill===definition.skill))continue;
            ++count;
        }
        return count;
    }
    window.StudyLearningMilestones=Object.freeze({definitions:Object.freeze(definitions.map(Object.freeze)),value});
})();
