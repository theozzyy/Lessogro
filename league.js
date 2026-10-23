/* Lessogro v48: haftalık ve Genel ligde sıralama öncelikli yerleşim. */
(() => {
'use strict';
const TIERS = [
    { n: 'Tahta', i: 'pencil', c: '#9aa3ad', d: 'Bilgiyle keşfe başlayan zihin' },
    { n: 'Meraklı', i: 'bolt', c: '#4ec9b0', d: 'Her şeyi öğrenmek istiyor' },
    { n: 'Çırak', i: 'target', c: '#58cc02', d: 'Ustalığın ilk adımları' },
    { n: 'Kâşif', i: 'rocket', c: '#3ba7ff', d: 'Bilinmeyene yelken açtı' },
    { n: 'Âlim', i: 'brain', c: '#a36bff', d: 'Derin bilgi sahibi' },
    { n: 'Filozof', i: 'medal', c: '#ff6bb5', d: 'Soruların peşinde' },
    { n: 'Dahi', i: 'star', c: '#ff9600', d: 'Parlak bir zihin' },
    { n: 'Bilge', i: 'trophy', c: '#ffc800', d: 'Bilgelik zirvesinin eşiğinde' },
    { n: 'Aydınlanmış', i: 'crown', c: '#fff3a0', d: 'Bilgi yolculuğunun en yüksek rozeti' }
];
const requests=new WeakMap(),views=new WeakMap(),clocks=new Map();
const number=value=>Number(value || 0).toLocaleString('tr-TR');
const safeDate=(value,timezone,options)=> {
    try{return new Intl.DateTimeFormat('tr-TR',{timeZone:timezone,...options}).format(new Date(value));}
    catch{return '';}
};
const seasonName=p=>p?.seasonName || 'Sezon bilgisi';
const range=p=>safeDate(p.startAt,p.timezone,{day:'numeric',month:'long'})+' – '+
    safeDate(Date.parse(p.endAt)-1,p.timezone,{day:'numeric',month:'long',year:'numeric'});
function stopClock(box) {clearInterval(clocks.get(box));clocks.delete(box);}
function invalidate(box) {if(!box)return;requests.set(box,(requests.get(box) || 0)+1);stopClock(box);window.StudyMotion?.suspendLeague(box);}
function visible(box) {
    return box?.isConnected && !document.hidden && !box.closest('[hidden]') &&
        (!box.closest('#cloze-page') || box.closest('#cloze-page').classList.contains('active'));
}
function countdown(box,data,options) {
    stopClock(box);
    const element=box.querySelector('[data-period-countdown]');
    if(!element || data.period.status!=='open')return;
    const tick=()=>{
        if(!visible(box)){stopClock(box);return;}
        const now=StudyLeaderboard.serverClock(data),left=Math.max(0,Date.parse(data.period.endAt)-now);
        if(!Number.isFinite(left)){stopClock(box);return;}
        if(left<=0) {
            element.textContent='Dönem kapanıyor · sunucu doğrulanıyor';
            stopClock(box);options.onRefresh?.();return;
        }
        const seconds=Math.ceil(left/1000),days=Math.floor(seconds/86400),hours=Math.floor(seconds%86400/3600),minutes=Math.floor(seconds%3600/60);
        const text=days?days+' gün '+hours+' sa':hours?hours+' sa '+minutes+' dk':minutes?minutes+' dk':seconds+' sn';
        element.textContent=(data.scope==='global'?'Sezon bitimine: ':'Yeni haftaya: ')+text;
    };
    tick();if(visible(box) && Date.parse(data.period.endAt)>StudyLeaderboard.serverClock(data))clocks.set(box,setInterval(tick,1000));
}
function row(r,data) {
    const rank=Number(r.rank),global=data.scope==='global',top=rank<=3 && rank>=1;
    const colour=['gold','silver','bronze'][rank-1],own=data.me?.ownerId===r.ownerId;
    const potential=global && top && r.rewardCoins!=null;
    const frame=global && (r.frame || potential);
    const icon=top?'<span class="cz-medal '+colour+'">'+Ico.html(rank===1?'crown':'medal',18)+'</span>':'<span class="cz-rk">'+number(rank)+'</span>';
    const reward=potential?'<span class="lg-reward">'+number(r.rewardCoins)+' sikke '+(r.rewardStatus==='awarded'?'verildi':'ödülü')+'</span>':'';
    const frameTitle=frame?seasonName(r.frame || data.period)+' · '+rank+'. sıra çerçevesi':'';
    return '<li class="cz-row lg-rank-row'+(own?' me':'')+(global && top?' top '+colour:'')+'"'+
        (r.ownerId?' data-lg-owner="'+esc(r.ownerId)+'"':'')+' data-lg-rank="'+rank+'">'+icon+
        '<span class="cz-av'+(frame?' lg-avatar-frame '+colour:'')+'"'+(frame?' title="'+esc(frameTitle)+'"':'')+'>'+esc(String(r.username || '?')[0].toUpperCase())+'</span>'+
        '<span class="cz-nm"><b>@'+esc(r.username)+'</b>'+
        (frame?'<small class="lg-frame-caption">'+esc(frameTitle)+'</small>':'')+'</span>'+
        '<span class="cz-sc"><span class="lg-score-line"><b>'+number(r.score)+'</b><span>puan</span></span>'+reward+
        (potential && r.rewardStatus==='pending'?'<small class="lg-award-pending">Ödül işleniyor</small>':'')+'</span></li>';
}
function toolbar(scope) {
    return '<div class="cz-bh lg-toolbar"><div class="lg-scopes" role="group" aria-label="Sıralama dönemi">'+
        '<button type="button" data-scope="league" aria-pressed="'+(scope==='league')+'">Ligim<small>Haftalık</small></button>'+
        '<button type="button" data-scope="global" aria-pressed="'+(scope==='global')+'">Genel<small>Sezon</small></button>'+
        '</div><button type="button" data-lg-refresh class="cz-iconbtn" aria-label="Sıralamayı yenile">'+Ico.html('refresh',20)+'</button></div>';
}
function bind(box,options) {
    box.querySelectorAll('[data-lg-refresh]').forEach(b=>b.onclick=()=>options.onRefresh?.());
    box.querySelectorAll('[data-scope]').forEach(b=>b.onclick=()=>options.onScopeChange?.(b.dataset.scope));
}
function status(box,state) {
    const e=box?.querySelector('[data-live-status]');if(!e)return;
    const cached=box.dataset.lgSource==='cache';
    e.textContent=cached?'Son alınan liste':state==='SUBSCRIBED'?'Güncel liste':'Yeniden bağlanıyor';
    e.classList.toggle('live',!cached && state==='SUBSCRIBED');
}
function ownSummary(data) {
    const p=data.period,own=data.me,global=data.scope==='global';
    if(!own)return '<p class="lg-own-note">Kendi puanını ve sıranı görmek için hesabınla giriş yap.</p>';
    let text='<strong>'+number(own.score)+' puan</strong><span>'+number(own.rank)+'. sıra</span>';
    let note='';
    if(global && p.status==='open') {
        if(own.rank<=3 && own.rewardCoins!=null)
            note='Şu an '+number(own.rewardCoins)+' sikke ödülü için ilk üçtesin. Sıralama sezon bitince kesinleşir.';
        else if(Number.isSafeInteger(data.pointsToTopThree) && data.pointsToTopThree>0)
            note='İlk üçe girmek için en az '+number(data.pointsToTopThree)+' puan daha kazanmalısın.';
        else if(own.score===0)note='Bir puanlı testi tamamlayarak sezon sıralamasına katıl.';
        else note='İlk üç için puanını yükselt. Eşit puanda hedef puana daha önce ulaşan kullanıcı önde olur.';
    } else if(global && p.status==='finalizing')note='Sezon sonuçları ve ödülleri sunucuda kesinleştiriliyor.';
    else if(global && own.rewardStatus==='awarded')note=number(own.rewardCoins)+' sikke ve '+own.rank+'. sıra çerçevesi hesabına eklendi.';
    else if(!global && own.score===0)note='Bu haftanın lig puanı için bir testi tamamla.';
    return '<section class="lg-own" aria-label="Bu dönemdeki durumun"><div><span>'+
        (global && p.status==='open'?seasonName(p)+' puanın':global?seasonName(p)+' sonucun':'Bu haftanın lig puanın')+
        '</span><div class="lg-own-score">'+text+'</div></div>'+(note?'<p>'+esc(note)+'</p>':'')+'</section>';
}
function rankList(data) {
    const global=data.scope==='global',p=data.period;
    const leaders=data.rows.filter(r=>Number(r.rank)>=1 && Number(r.rank)<=3);
    const rest=data.rows.filter(r=>!(Number(r.rank)>=1 && Number(r.rank)<=3));
    let html='';
    if(leaders.length)html+='<div class="lg-podium-stage"><ol class="lg-podium" aria-label="İlk üç oyuncu">'+leaders.map(r=>
        row(r,data).replace('class="cz-row lg-rank-row','class="cz-row lg-rank-row lg-podium-place lg-podium-'+Number(r.rank))
        .replace('</li>','<span class="lg-podium-position" aria-label="'+Number(r.rank)+'. sıra">'+Number(r.rank)+'</span></li>')).join('')+'</ol></div>';
    if(rest.length)html+='<ol class="cz-list" aria-label="'+(global?'Genel sezon sıralaması':'Haftalık lig sıralaması')+'" start="'+Number(rest[0].rank)+'">'+rest.map(r=>row(r,data)).join('')+'</ol>';
    if(!data.rows.length)html+='<div class="cz-empty">'+Ico.html('target',34)+'<p>'+esc(p.status==='open'?'Bu dönemde henüz puan yok. İlk testini tamamla.':'Bu dönemde sıralama kaydı bulunmuyor.')+'</p></div>';
    return html;
}
function archiveSelector(view,p,opened) {
    if(!view.archives.length && !view.periodId)return '';
    const archives=[...view.archives];
    if(p && view.periodId && !archives.some(a=>a.id===p.id))archives.unshift(p);
    return '<details class="lg-season-details lg-archives" data-lg-disclosure="archives"'+(opened.has('archives')?' open':'')+'><summary>Önceki sezonlar</summary>'+
        '<label class="lg-archive-select"><span>Sezon seç</span><select data-lg-period aria-label="Genel sezon arşivi"><option value=""'+
        (!view.periodId?' selected':'')+'>Güncel sezon</option>'+archives.map(a=>'<option value="'+esc(a.id)+'"'+
            (view.periodId===a.id?' selected':'')+'>'+esc(seasonName(a))+(a.status==='finalizing'?' · Kesinleşiyor':' · Tamamlandı')+
            '</option>').join('')+'</select></label></details>';
}
async function render(box,user,api,options={}) {
    if(!box)return;
    const scope=options.scope==='global'?'global':'league',owner=SupabaseLeague.identity()?.ownerId || null;
    let view=views.get(box);
    if(!view || view.owner!==owner || view.scope!==scope) {
        view={owner,scope,periodId:null,archives:[]};views.set(box,view);
    }
    const opened=new Set([...box.querySelectorAll('details[data-lg-disclosure][open]')].map(item=>item.dataset.lgDisclosure));
    const version=(requests.get(box) || 0)+1;
    requests.set(box,version);stopClock(box);box.setAttribute('aria-busy','true');
    if(box.dataset.lgScope!==scope || (box.dataset.lgPeriod || '')!==(view.periodId || '') || !box.querySelector('.lg-period')) {
        box.innerHTML=toolbar(scope)+'<div class="cz-empty lg-loading" role="status"><span class="cz-dots big"><i></i><i></i><i></i></span><p>Sıralama yükleniyor</p></div>';
        bind(box,options);
    }
    let data;
    try {
        data=view.periodId?await StudyLeaderboard.getView(user,scope,SupabaseLeague.identity() || {},{periodId:view.periodId}):
            await api(scope==='global'?'getLeaderboard':'getLeague',{username:user || ''});
        if(!Array.isArray(data?.rows) || data.schemaVersion!==46)throw new Error('BOARD_SCHEMA');
    } catch {
        data={source:'unavailable',scope,rows:[],period:null,archives:[],problem:'Dönem sıralaması yüklenemedi. Bağlantını ve lig veritabanı kurulumunu kontrol edip yeniden dene.'};
    }
    if(requests.get(box)!==version || !box.isConnected || (SupabaseLeague.identity()?.ownerId || null)!==owner)return;
    if(data.archives?.length)view.archives=data.archives;
    const global=scope==='global',p=data.period;
    const tier=TIERS.find(t=>t.n===data.league) || {n:data.league || 'Ligim',i:'trophy',c:'#9aa3ad',d:'Bu haftanın lig sıralaması'};
    let html=toolbar(scope);
    if(p) {
        const state=p.status==='closed'?'Dönem sonucu kesinleşti':p.status==='finalizing'?'Sonuçlar ve ödüller kesinleştiriliyor':null;
        if(global) {
            const phase=p.status==='open'?'Devam ediyor':p.status==='finalizing'?'Kesinleşiyor':'Tamamlandı';
            html+='<header class="lg-period lg-season-head" aria-label="Genel sıralama sezonu"><div><h2>'+esc(seasonName(p))+
                '</h2><span class="lg-season-phase">· '+esc(phase)+'</span></div><span class="lg-cd" data-period-countdown>'+
                esc(p.status==='open'?'Sezon süresi yükleniyor':state)+'</span>'+
                (data.source==='cache'?'<small class="lg-season-cache" role="status">Çevrimdışı · son alınan liste</small>':'')+'</header>';
            // Başlık ve sayaçtan sonra doğrudan ilk üç ve diğer gerçek sıralar.
            html+=rankList(data);
            html+='<p class="lg-reward-note">'+esc(p.awardsEnabled===false?'Eski dönem arşivi; bu sonuçlar için yeni ödül verilmez.':
                p.status==='open'?'İlk üç ödülü mevcut sıraya göre tahminidir; sezon sonunda kesinleşir.':
                p.status==='finalizing'?'Sonuçlar ve tek seferlik ödüller kesinleştiriliyor.':'Sezon sonucu kesinleşti. Gösterilen ödüller hesaplara verildi.')+'</p>';
            html+='<details class="lg-season-details lg-own-disclosure" data-lg-disclosure="own"'+(opened.has('own')?' open':'')+'><summary>Puan durumum</summary>'+
                ownSummary(data)+'</details>';
            html+=archiveSelector(view,p,opened);
            html+='<div class="lg-cloud-line lg-season-foot"><span data-live-status></span><span>'+number(data.players)+' oyuncu'+
                (data.players>data.rows.length?' · ilk '+number(data.rows.length):'')+'</span></div>';
        } else {
            html+='<header class="lg-period lg-week-head" aria-label="Haftalık lig dönemi"><div class="lg-week-title" style="--c:'+tier.c+'">'+
                '<span class="lg-week-icon" aria-hidden="true">'+Ico.html(tier.i,18)+'</span><h2>'+esc(tier.n+' Ligi')+
                '</h2><span>Bu hafta</span></div><span class="lg-week-range">'+esc(range(p))+'</span>'+
                '<span class="lg-cd" data-period-countdown>'+esc(state || 'Yenilenme süresi hesaplanıyor')+'</span></header>';
            // Haftanın gerçek oyuncu sıraları, kişisel özetten önce gelir.
            html+=rankList(data);
            if(data.rows.length && !data.rows.some(r=>r.score>0))html+='<p class="lg-own-note lg-week-note">Bu hafta henüz puan kazanılmadı.</p>';
            html+='<details class="lg-season-details lg-own-disclosure" data-lg-disclosure="own"'+(opened.has('own')?' open':'')+'><summary>Puan durumum</summary>'+
                ownSummary(data)+'</details>';
            html+='<div class="lg-cloud-line lg-week-foot"><span data-live-status'+(data.source==='cache'?' role="status"':'')+'></span><span>'+
                number(data.players)+' oyuncu'+(data.players>data.rows.length?' · ilk '+number(data.rows.length):'')+'</span></div>';
        }
        html+='<details class="lg-tie-rule" data-lg-disclosure="ties"'+(opened.has('ties')?' open':'')+'><summary>Eşit puanda sıralama nasıl belirlenir?</summary><p>'+
            esc(data.tieRule || 'Aynı puana daha önce ulaşan kullanıcı önde yer alır. Bu zaman da eşitse kalıcı hesap kimliğinin sırası kullanılır. Kararı sunucu verir.')+'</p></details>';
    } else {
        html+='<div class="cz-empty lg-board-error" role="status">'+Ico.html('wifioff',34)+'<p>'+esc(data.problem || 'Sıralama yüklenemedi.')+
            '</p><button type="button" data-lg-refresh>Yeniden dene</button></div>';
    }
    const motionKey=JSON.stringify([owner,scope,p?.id || null]);
    const previousPositions=window.StudyMotion?.captureLeague(box,motionKey);
    box.innerHTML=html;box.dataset.lgScope=scope;box.dataset.lgPeriod=view.periodId || '';box.dataset.lgSource=data.source;
    window.StudyMotion?.refreshLeague(box,motionKey,previousPositions);
    box.setAttribute('aria-busy','false');bind(box,options);status(box,options.liveState);
    const select=box.querySelector('[data-lg-period]');
    if(select)select.onchange=()=>{view.periodId=select.value || null;invalidate(box);render(box,user,api,options);};
    if(p && data.source!=='unavailable')countdown(box,data,options);
    return {source:data.source || 'unavailable',periodId:p?.id || null};
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)for(const box of clocks.keys())stopClock(box);});
window.League={render,invalidate,status,TIERS};
})();

