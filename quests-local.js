/* Device-only guest records. Never imported into a cloud account or used by cloud rewards. */
(() => {
    'use strict';
    const PREFIX='DersKaydir_QuestLocal_v82::',LEDGER='DersKaydir_LearningLedger_v1::';
    const rules=window.StudyQuestRulesV82,templates=rules.templates,byId=new Map(templates.map(t=>[t.id,t]));
    const facts=new Map(StudyBank.facts.map(f=>[f.key,f]));
    const read=(key,def={})=>{try{return JSON.parse(StudyStorage.getItem(key)||'null')||def;}catch{return def;}};
    const offset=(day,n)=>{const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
    const dayAt=(at,zone)=>{
        const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(at)).map(v=>[v.type,v.value]));
        return p.year+'-'+p.month+'-'+p.day;
    };
    function midnight(day,zone) {
        const target=Date.parse(day+'T00:00:00Z');let at=target;
        for(let i=0;i<3;i++) {
            const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date(at)).map(v=>[v.type,v.value]));
            const wall=Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute,+p.second);
            at+=target-wall;
        }
        return at;
    }
    const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619);return h>>>0;};
    const list=()=>StudyLessons.courses.flatMap(c=>StudyLessons.unitsFor(c).flatMap(u=>u.lessons));
    const fresh=()=>({version:82,periods:{},views:{},quick:{},awards:{}});
    function eligible(owner) {
        const progress=read('Lessogro_ClozeProg_v1::'+owner);
        return list().filter(l=>StudyLessons.state(l,progress)!=='locked');
    }
    function assign(data,owner,at,zone) {
        const day=dayAt(at,zone),id='daily:'+day,open=eligible(owner);
        const allIds=open.map(l=>l.id),countCourses=new Set(open.map(l=>l.course)).size;
        if(!data.periods[id]) {
            const previous=data.periods['daily:'+offset(day,-1)]?.tasks.find(t=>t.pool==='course')?.course;
            const shift=(Math.floor(Date.parse(day+'T12:00:00Z')/86400000)+hash(owner))%4;
            const courses=rules.courses.slice(shift).concat(rules.courses.slice(0,shift));
            const course=courses.find(c=>c!==previous&&open.some(l=>l.course===c));
            const tasks=[];
            if(course)tasks.push({...templates.find(t=>t.pool==='course'&&t.course===course),lessonIds:open.filter(l=>l.course===course).map(l=>l.id)});
            const choose=pool=>pool.slice().sort((a,b)=>hash(owner+day+a.id)-hash(owner+day+b.id))[0];
            const pool=templates.filter(t=>t.pool==='test'&&(t.metric==='testCourses'?countCourses>=2:t.goal<=open.length));
            if(pool.length)tasks.push({...choose(pool),lessonIds:allIds});
            tasks.push({...choose(templates.filter(t=>t.pool==='feed'))});
            while(tasks.length<3)tasks.push({...choose(templates.filter(t=>t.pool==='feed'&&!tasks.some(v=>v.id===t.id)))});
            data.periods[id]={id,kind:'daily',timezone:zone,start:midnight(day,zone),end:midnight(offset(day,1),zone),tasks};
        }
        // Same Monday/Istanbul calendar as public.lessogro_current_week(); no invented monthly guest league.
        const leagueDay=dayAt(at,'Europe/Istanbul'),weekday=new Date(leagueDay+'T12:00:00Z').getUTCDay();
        const startDay=offset(leagueDay,-((weekday+6)%7)),weekId='weekly:'+startDay;
        if(!data.periods[weekId])data.periods[weekId]={id:weekId,kind:'weekly',timezone:'Europe/Istanbul',
            start:midnight(startDay,'Europe/Istanbul'),end:midnight(offset(startDay,7),'Europe/Istanbul'),
            tasks:templates.filter(t=>t.pool==='weekly').map(t=>({...t,lessonIds:allIds}))};
    }
    function receipts(owner) {
        return Object.values(read(LEDGER+owner)).filter(r=>r?.total===5&&r.done===5&&r.clientId
            &&Number.isInteger(r.correct)&&r.correct>=0&&r.correct<=5&&StudyLessons.getLesson(r.lessonId))
            .map(r=>({...r,at:typeof r.at==='number'?r.at:Date.parse(r.at),course:StudyLessons.getLesson(r.lessonId).course}));
    }
    const baseXP=rows=>new Set(rows.map(r=>r.lessonId)).size*3+new Set(rows.filter(r=>r.correct>=3).map(r=>r.lessonId)).size*2;
    function metric(data,task,p,rows,zone) {
        const tests=rows.filter(r=>r.at>=p.start&&r.at<p.end&&(!task.course||r.course===task.course)
            &&(p.kind==='weekly'||task.lessonIds?.includes(r.lessonId)));
        const passed=tests.filter(r=>r.correct>=3);
        const events=collection=>Object.values(collection).flatMap(day=>Object.entries(day).filter(([,at])=>at>=p.start&&at<p.end));
        const posts=events(data.views),quick=events(data.quick);
        const size=values=>new Set(values).size;
        switch(task.metric) {
            case 'tests':return size(tests.map(r=>r.lessonId));
            case 'passes':return size(passed.map(r=>r.lessonId));
            case 'testCourses':return size(tests.map(r=>r.course));
            case 'passCourses':return size(passed.map(r=>r.course));
            case 'testDays':return size(tests.map(r=>dayAt(r.at,zone)));
            case 'posts':return size(posts.map(([key])=>key));
            case 'postCourses':return size(posts.map(([key])=>facts.get(key)?.course).filter(Boolean));
            case 'quick':return size(quick.map(([key])=>key));
            case 'quickCourses':return size(quick.map(([key])=>facts.get(key)?.course).filter(Boolean));
            default:return 0;
        }
    }
    function view(data,owner,at,zone) {
        const rows=receipts(owner),open=eligible(owner),periods=[];
        for(const p of Object.values(data.periods)) {
            if(p.end<at-7*86400000)continue;
            let done=0;
            const tasks=p.tasks.map(task=>{
                const progress=Math.min(task.goal,metric(data,task,p,rows,zone)),completed=progress>=task.goal;
                if(completed){done++;const key='quest:'+p.id+':'+task.id;data.awards[key]||={id:task.id,xp:task.xp,coins:task.coins,at};}
                const inPeriod=rows.filter(r=>r.at>=p.start&&r.at<p.end&&(!['passes','passCourses'].includes(task.metric)||r.correct>=3));
                const lessonIds=open.filter(l=>(!task.course||l.course===task.course)&&(p.kind==='weekly'||task.lessonIds?.includes(l.id))
                    &&!inPeriod.some(r=>['testCourses','passCourses'].includes(task.metric)?r.course===l.course:r.lessonId===l.id)).map(l=>l.id);
                return {...task,progress,completed,lessonIds};
            });
            const bonusAwarded=p.kind==='daily'&&tasks.length===3&&done===3;
            if(bonusAwarded)data.awards['quest:'+p.id+':all']||={id:'all',xp:5,coins:0,at};
            if(at>=p.start&&at<p.end)periods.push({id:p.id,kind:p.kind,timezone:p.timezone,startAt:new Date(p.start).toISOString(),endAt:new Date(p.end).toISOString(),
                label:p.id.split(':')[1]+(p.kind==='weekly'?' – '+offset(p.id.split(':')[1],6):''),tasks,bonusAwarded});
        }
        return {version:82,ownerId:owner,totalXP:baseXP(rows)+Object.values(data.awards).reduce((n,r)=>n+r.xp,0),periods,serverTime:at,local:true};
    }
    async function sync(owner,event=null) {
        if(StudyAccount.isCloud())return null;
        if(!navigator.locks?.request)throw Error('LOCAL_QUEST_LOCK');
        return navigator.locks.request('derskaydir-quests-v82:'+owner,()=>{
            if(StudyAccount.isCloud()||owner!==(StudyAccount.owner()||window.backendLeague?.getUsername?.()||'_guest'))return null;
            const data=read(PREFIX+owner,fresh());
            if(data.version!==82||!data.periods||!data.awards)throw Error('LOCAL_QUEST_RECORD');
            const at=Date.now(),zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'Europe/Istanbul';
            assign(data,owner,at,zone);
            const fact=event&&facts.get(event.key);
            if(fact&&((event.kind==='post'&&fact.feedHidden!==true)||(event.kind==='quick'&&StudyBank.valid(fact)))) {
                const kind=event.kind==='post'?'views':'quick',day=dayAt(at,zone);
                data[kind][day]||={};data[kind][day][event.key]??=at;
            }
            const result=view(data,owner,at,zone),previous=StudyStorage.getItem(PREFIX+owner);
            if(!StudyStorage.setItem(PREFIX+owner,JSON.stringify(data))){
                if(previous===null)StudyStorage.removeItem(PREFIX+owner);else StudyStorage.setItem(PREFIX+owner,previous);
                throw Error('LOCAL_QUEST_STORAGE');
            }
            return result;
        });
    }
    function coinClaims(owner) {
        if(StudyAccount.isCloud())return [];
        const data=read(PREFIX+owner,fresh());
        return Object.entries(data.awards||{}).flatMap(([key,r])=>{
            const t=byId.get(r.id);return key.endsWith(':'+r.id)&&t?.coins>0&&t.coins===r.coins?[{key,coins:t.coins}]:[];
        });
    }
    window.StudyQuestLocal=Object.freeze({sync,coinClaims});
})();
