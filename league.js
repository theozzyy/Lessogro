/* Lessogro v46: haftalık Ligim, aylık Genel ve sunucu dönem arşivi. */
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
const monthName=p=>safeDate(p.startAt,p.timezone,{month:'long',year:'numeric'});
const range=p=>safeDate(p.startAt,p.timezone,{day:'numeric',month:'long'})+' – '+
    safeDate(Date.parse(p.endAt)-1,p.timezone,{day:'numeric',month:'long',year:'numeric'});
function stopClock(box) {clearInterval(clocks.get(box));clocks.delete(box);}
function invalidate(box) {if(!box)return;requests.set(box,(requests.get(box) || 0)+1);stopClock(box);}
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
        element.textContent=(data.scope==='global'?'Yeni aya: ':'Yeni haftaya: ')+text;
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
    const frameTitle=frame?rank+'. sıra çerçevesi · '+monthName(data.period):'';
    return '<li class="cz-row lg-rank-row'+(own?' me':'')+(global && top?' top '+colour:'')+'">'+icon+
        '<span class="cz-av'+(frame?' lg-avatar-frame '+colour:'')+'"'+(frame?' title="'+esc(frameTitle)+'"':'')+'>'+esc(String(r.username || '?')[0].toUpperCase())+'</span>'+
        '<span class="cz-nm"><b>@'+esc(r.username)+'</b>'+(global?'<small>'+esc(r.league || 'Tahta')+' Ligi</small>':'')+
        (frame?'<small class="lg-frame-caption">'+esc(frameTitle)+'</small>':'')+'</span>'+
        '<span class="cz-sc"><span class="lg-score-line"><b>'+number(r.score)+'</b><span>puan</span></span>'+reward+
        (potential && r.rewardStatus==='pending'?'<small class="lg-award-pending">Ödül işleniyor</small>':'')+'</span></li>';
}
function toolbar(scope) {
    return '<div class="cz-bh lg-toolbar"><div class="lg-scopes" role="group" aria-label="Sıralama dönemi">'+
        '<button type="button" data-scope="league" aria-pressed="'+(scope==='league')+'">Ligim<small>Haftalık</small></button>'+
        '<button type="button" data-scope="global" aria-pressed="'+(scope==='global')+'">Genel<small>Aylık</small></button>'+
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
            note='Şu an '+number(own.rewardCoins)+' sikke ödülü için ilk üçtesin. Sıralama ay kapanınca kesinleşir.';
        else if(Number.isSafeInteger(data.pointsToTopThree) && data.pointsToTopThree>0)
            note='İlk üçe girmek için en az '+number(data.pointsToTopThree)+' puan daha kazanmalısın.';
        else if(own.score===0)note='Bir puanlı testi tamamlayarak bu ayın sıralamasına katıl.';
        else note='İlk üç için puanını yükselt. Eşit puanda hedef puana daha önce ulaşan kullanıcı önde olur.';
    } else if(global && p.status==='finalizing')note='Bu ayın sonuçları ve ödülleri sunucuda kesinleştiriliyor.';
    else if(global && own.rewardStatus==='awarded')note=number(own.rewardCoins)+' sikke ve '+own.rank+'. sıra çerçevesi hesabına eklendi.';
    else if(!global && own.score===0)note='Bu haftanın lig puanı için bir testi tamamla.';
    return '<section class="lg-own" aria-label="Bu dönemdeki durumun"><div><span>'+
        (global && p.status==='open'?'Bu ayın genel puanın':global?monthName(p)+' sonucun':'Bu haftanın lig puanın')+
        '</span><div class="lg-own-score">'+text+'</div></div>'+(note?'<p>'+esc(note)+'</p>':'')+'</section>';
}
async function render(box,user,api,options={}) {
    if(!box)return;
    const scope=options.scope==='global'?'global':'league',owner=SupabaseLeague.identity()?.ownerId || null;
    let view=views.get(box);
    if(!view || view.owner!==owner || view.scope!==scope) {
        view={owner,scope,periodId:null,archives:[]};views.set(box,view);
    }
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
    html+='<div class="lg-hero" style="--c:'+(global?'#d6ae50':tier.c)+'"><div class="lg-badge">'+Ico.html(global?'trophy':tier.i,30)+'</div><div><h2>'+
        esc(global?'Genel Sıralama':tier.n+' Ligi')+'</h2><p>'+esc(global?(p && p.status!=='open'?monthName(p)+' · tüm kullanıcılar':'Bu ayın genel puanı · tüm kullanıcılar'):tier.d)+'</p></div></div>';
    if(global && (view.archives.length || view.periodId)) {
        const archives=[...view.archives];
        if(p && view.periodId && !archives.some(a=>a.id===p.id))archives.unshift(p);
        html+='<label class="lg-archive-select"><span>Sıralama dönemi</span><select data-lg-period aria-label="Aylık sıralama arşivi"><option value=""'+(!view.periodId?' selected':'')+'>Bu ay</option>'+
            archives.map(a=>'<option value="'+esc(a.id)+'"'+(view.periodId===a.id?' selected':'')+'>'+esc(monthName({...a,timezone:p?.timezone || 'Europe/Istanbul'}))+
                (a.status==='finalizing'?' · Kesinleşiyor':' · Arşiv')+'</option>').join('')+'</select></label>';
    }
    if(p) {
        const state=p.status==='closed'?'Dönem sonucu kesinleşti':p.status==='finalizing'?'Sonuçlar ve ödüller kesinleştiriliyor':null;
        html+='<section class="lg-period" aria-label="Sunucudaki sıralama dönemi"><div><strong>'+
            esc(global?monthName(p):'Bu hafta')+'</strong><span>'+esc(range(p))+'</span></div><span class="lg-cd" data-period-countdown>'+
            esc(state || 'Yenilenme süresi hesaplanıyor')+'</span></section>';
        if(data.source==='cache')html+='<p class="lg-status" role="status">Bağlantı kesildi. Son alınan liste gösteriliyor; sıra ve ödüller yenilenince doğrulanacak.</p>';
        else html+='<div class="lg-cloud-line"><span data-live-status></span><span>'+number(data.players)+' oyuncu'+
            (data.players>data.rows.length?' · ilk '+number(data.rows.length):'')+'</span></div>';
        if(global)html+='<p class="lg-reward-note">'+esc(p.awardsEnabled===false?
            'Bu dönem ödül sistemi başlamadan önce kapanmıştır. Geçmiş sıralama korunur; bu arşiv için yeni ödül verilmez.':p.status==='open'?
            'İlk üç için gösterilen sikke ve çerçeveler mevcut sıraya göre tahminidir. Ödüller ay kapandıktan sonra verilir.':
            p.status==='finalizing'?'Sıralama kapanıyor. Kesin sonuç ve tek seferlik ödüller sunucuda hazırlanıyor.':
            'Bu ayın sıralaması arşivlendi. Verilen sikke ve çerçeveler kesin sonuçlara aittir.')+'</p>';
        html+=ownSummary(data);
        if(data.rows.length) {
            if(!data.rows.some(r=>r.score>0))html+='<p class="lg-own-note">'+esc(global?'Bu ay henüz puan kazanılmadı.':'Bu hafta henüz puan kazanılmadı.')+'</p>';
            html+='<ol class="cz-list" aria-label="'+(global?'Aylık genel sıralama':'Haftalık lig sıralaması')+'">'+data.rows.map(r=>row(r,data)).join('')+'</ol>';
        } else html+='<div class="cz-empty">'+Ico.html('target',34)+'<p>'+esc(p.status==='open'?'Bu dönemde henüz puan yok. İlk testini tamamla.':'Bu dönemde sıralama kaydı bulunmuyor.')+'</p></div>';
        if(data.me && !data.rows.some(r=>r.ownerId===data.me.ownerId))html+='<p class="cz-bsub">Senin sıran</p><ol class="cz-list">'+row(data.me,data)+'</ol>';
        html+='<details class="lg-tie-rule"><summary>Eşit puanda sıralama nasıl belirlenir?</summary><p>'+
            esc(data.tieRule || 'Aynı puana daha önce ulaşan kullanıcı önde yer alır. Bu zaman da eşitse kalıcı hesap kimliğinin sırası kullanılır. Kararı sunucu verir.')+'</p></details>';
    } else {
        html+='<div class="cz-empty lg-board-error" role="status">'+Ico.html('wifioff',34)+'<p>'+esc(data.problem || 'Sıralama yüklenemedi.')+
            '</p><button type="button" data-lg-refresh>Yeniden dene</button></div>';
    }
    box.innerHTML=html;box.dataset.lgScope=scope;box.dataset.lgPeriod=view.periodId || '';box.dataset.lgSource=data.source;
    box.setAttribute('aria-busy','false');bind(box,options);status(box,options.liveState);
    const select=box.querySelector('[data-lg-period]');
    if(select)select.onchange=()=>{view.periodId=select.value || null;invalidate(box);render(box,user,api,options);};
    if(p && data.source!=='unavailable')countdown(box,data,options);
    return {source:data.source || 'unavailable',periodId:p?.id || null};
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)for(const box of clocks.keys())stopClock(box);});
window.League={render,invalidate,status,TIERS};
})();

