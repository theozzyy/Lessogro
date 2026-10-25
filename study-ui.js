/* V89: presentation only. No Auth, RPC, balance, reward or progress writes. */
(() => {
    'use strict';
    const shapes={
        book:'<path d="M3 5q5-2 9 1 4-3 9-1v15q-5-2-9 0-4-2-9 0Z"/><path d="M12 6v14M6 9h3m6 0h3M6 12h3m6 0h3"/>',
        ink:'<path d="M20 3C12 2 5 7 5 15l4 3C17 17 21 10 20 3Z"/><path d="m3 22 13-14M8 17v-5m3 2h5"/>',
        random:'<path d="M3 6h3c5 0 7 12 12 12h3m-4-4 4 4-4 4M3 18h3c2 0 4-3 6-6s4-6 6-6h3m-4-4 4 4-4 4"/>',
        calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 6 3 3 5-6"/>',
        chevron:'<path d="m9 5 7 7-7 7"/>',
        post:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
        circle:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>'
    };
    function icon(name,size=20) {
        if(!shapes[name])return window.Ico?.html(name,size)||'';
        return '<svg class="study-icon" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shapes[name]+'</svg>';
    }
    const brand=()=>'<span role="img" aria-label="DersKaydır" data-wordmark="konupik"><span class="brand-konu" aria-hidden="true">Ders</span><span class="brand-pik" aria-hidden="true">Kaydır</span></span>';
    const art=name=>['friends','orbit','calendar','trail','learning-owl'].includes(name)?'<img class="study-art study-art-'+name+'" src="assets/ui-v89/'+name+'.svg" alt="" aria-hidden="true" decoding="async" width="160" height="130">':'';
    const resources=where=>window.StudyResources?.markup(where+'-resource-pill')||'';
    function paint(root) {
        window.StudyResources?.paint(root);
        root?.querySelectorAll('.cz-resource-pill .cz-inkwell').forEach(well=>{
            if(!well.querySelector('svg')){well.innerHTML=icon('ink',18);well.dataset.studyInk='1';}
        });
    }
    function mountProfileHeader() {
        const header=document.querySelector('#profile-page .profile-masthead');
        if(!header||!window.StudyResources)return;
        header.classList.add('study-masthead');
        if(!document.getElementById('profile-resource-pill'))header.insertAdjacentHTML('beforeend',resources('profile'));
        const settings=document.querySelector('#profile-page .settings-btn');
        if(settings&&settings.parentElement!==header)header.append(settings);
        paint(header);
    }
    function sync() {
        for(const id of ['duels-page','quests-page','profile-page'])document.getElementById(id)?.classList.add('study-themed');
        const learning=document.getElementById('cloze-page'),quiz=document.getElementById('cz-quizview');
        const path=!!quiz&&!quiz.hidden&&quiz.dataset.testView==='path';
        learning?.classList.toggle('study-themed',path);
        if(!path)learning?.querySelectorAll('[data-study-ink]').forEach(well=>{well.replaceChildren();delete well.dataset.studyInk;});
        mountProfileHeader();
        document.querySelectorAll('.study-themed').forEach(paint);
        // The theme preference and all stored values remain owned by StudyPreferences.
        const themed=document.querySelector('.page.active.study-themed,.page.active#cloze-page');
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content',themed
            ? document.documentElement.dataset.theme==='light'?'#F7F7F2':'#171625'
            : document.documentElement.dataset.theme==='light'?'#ffffff':'#000000');
    }
    let pending=false;
    function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;sync();});}
    window.StudyUI=Object.freeze({brand,icon,art,resources,paint,sync:schedule});
    for(const name of ['page-changed','learning-view','account-ready','account-data','account-status','account-operation','profile-updated','preferences-changed','boot-finished'])window.addEventListener('lessogro:'+name,schedule);
    document.addEventListener('click',event=>{
        if(event.target.closest?.('#quests-resource-pill,#profile-resource-pill'))window.StudyResources?.open();
    });
    document.addEventListener('DOMContentLoaded',schedule,{once:true});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule();});
    setInterval(()=>{if(!document.hidden){const active=document.querySelector('.page.active.study-themed');if(active)paint(active);}},15000);
})();
