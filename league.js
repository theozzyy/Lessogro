/* Lessogro: gerçek Supabase sıralamasının arayüzü. Yerel oyuncu/puan üretmez. */
(() => {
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

const requests=new WeakMap();
function invalidate(box) {requests.set(box,(requests.get(box) || 0)+1);}
function row(r,user,global) {
    const rank=Number(r.rank), medal=rank<=3 && rank>=1;
    const icon=medal?'<span class="cz-medal '+['gold','silver','bronze'][rank-1]+'">'+Ico.html(rank===1?'crown':'medal',18)+'</span>':'<span class="cz-rk">'+rank+'</span>';
    return '<li class="cz-row'+(r.username===user?' me':'')+'">'+icon+'<span class="cz-av">'+esc(String(r.username || '?')[0].toUpperCase())+'</span><span class="cz-nm"><b>@'+esc(r.username)+'</b>'+(global?'<small>'+esc(r.league)+' Ligi</small>':'')+'</span><span class="cz-sc"><b>'+esc(r.score ?? r.points ?? 0)+'</b><small>puan</small></span></li>';
}
function status(box,state) {
    const e=box?.querySelector('[data-live-status]');if(!e)return;
    e.textContent=state==='SUBSCRIBED'?'Canlı':'Yeniden bağlanıyor';
    e.classList.toggle('live',state==='SUBSCRIBED');
}
async function render(box,user,api,options={}) {
    if(!box)return;
    const scope=options.scope || 'league', version=(requests.get(box) || 0)+1;
    requests.set(box,version);box.setAttribute('aria-busy','true');
    const cacheKey='Lessogro_SupabaseBoard_v2::'+(user || '_guest')+'::'+scope;
    if(!box.querySelector('.cz-list'))box.innerHTML='<div class="cz-empty"><span class="cz-dots big"><i></i><i></i><i></i></span><p>Sıralama yükleniyor</p></div>';
    let data=null, cached=false, problem=null;
    try {
        data=await api(scope==='global'?'getLeaderboard':'getLeague',{username:user || ''});
        if(!Array.isArray(data?.rows))throw new Error('Sıralama verisi eksik');
        cached=data.source==='cache';
        if(data.source==='supabase')try{localStorage.setItem(cacheKey,JSON.stringify(data));}catch{}
    } catch(e) {
        problem=e;try{data=JSON.parse(localStorage.getItem(cacheKey));cached=Array.isArray(data?.rows);if(!cached)data=null;}catch{}
    }
    if(requests.get(box)!==version || !box.isConnected)return;
    const tier=TIERS.find(t=>t.n===data?.league) || {n:data?.league || 'Tahta',i:'trophy',c:'#9aa3ad',d:'Bulut sıralaması'};
    let html='<div class="cz-bh lg-toolbar"><div class="lg-scopes" role="group" aria-label="Sıralama kapsamı"><button type="button" data-scope="league" aria-pressed="'+(scope==='league')+'">Ligim</button><button type="button" data-scope="global" aria-pressed="'+(scope==='global')+'">Genel</button></div><button id="lg-ref" class="cz-iconbtn" aria-label="Sıralamayı yenile">'+Ico.html('refresh',20)+'</button></div>';
    html+='<div class="lg-hero" style="--c:'+tier.c+'"><div class="lg-badge">'+Ico.html(scope==='global'?'trophy':tier.i,34)+'</div><div><h2>'+esc(scope==='global'?'Genel Sıralama':tier.n+' Ligi')+'</h2><p>'+esc(scope==='global'?'Bütün liglerden gerçek oyuncular':tier.d)+'</p></div></div>';
    if(cached)html+='<p class="lg-status" role="status">Son alınan sıralama · '+esc(new Date(data.syncedAt).toLocaleString('tr-TR'))+'. Bağlantı gelince yenilenecek.</p>';
    else if(data?.source==='supabase')html+='<div class="lg-cloud-line"><span data-live-status>'+((options.liveState==='SUBSCRIBED')?'Canlı':'Bağlanıyor')+'</span><span>'+esc(data.scoreLabel || 'Bu haftanın test puanı')+'</span></div>';
    if(data) {
        if(data.week)html+='<p class="cz-bsub">Hafta başlangıcı: '+esc(new Date(data.week+'T12:00:00').toLocaleDateString('tr-TR'))+'</p>';
        if(data.source!=='unavailable')html+='<p class="cz-bsub">'+Ico.html('users',15)+' '+Number(data.players || 0)+' oyuncu'+(scope==='league'?' · ilk 50':'')+'</p>';
        const rows=data.rows;
        if(data.source==='unavailable')html+='<p class="lg-status" role="status">'+esc(data.problem || 'Bağlantı gelince sıralama yenilenecek.')+'</p>';
        if(rows.length)html+='<ol class="cz-list">'+rows.map(r=>row(r,user,scope==='global')).join('')+'</ol>';
        else if(data.source!=='unavailable')html+='<div class="cz-empty">'+Ico.html('target',34)+'<p>'+esc(data.legacy?'Henüz sıralama kaydı yok.':'Bu hafta henüz oyuncu yok. İlk turunu tamamla.')+'</p></div>';
        if(data.me && !rows.some(r=>r.username===data.me.username))html+='<p class="cz-bsub">Senin sıran</p><ol class="cz-list">'+row(data.me,user,scope==='global')+'</ol>';
    } else html+='<div class="cz-empty">'+Ico.html('wifioff',34)+'<p>'+esc(SupabaseLeague.message(problem))+'</p></div>';
    box.innerHTML=html;box.setAttribute('aria-busy','false');
    box.querySelector('#lg-ref').onclick=()=>options.onRefresh?.();
    box.querySelectorAll('[data-scope]').forEach(b=>b.onclick=()=>options.onScopeChange?.(b.dataset.scope));
    status(box,options.liveState);
    return {source:data?.source || 'unavailable'};
}
window.League={render,invalidate,status,TIERS};
})();
