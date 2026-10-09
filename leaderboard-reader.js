/* Herkese açık sıralama okuyucusu. SDK, Auth ve RPC kurulumu listeyi engellemez.
   5 alanlı eski tablo: kayıtlı toplamlar. week alanlı tablo: yalnız güncel hafta.
   Yazma yetkileri ve atomik tur gönderimi supabase.js / SQL tarafında korunur. */
(() => {
    'use strict';
    const cfg=window.LessogroConfig || {}, CORE='id,username,score,league,updated_at';
    const CACHE='Lessogro_PublicBoard_v3::', PAGE=500;
    let schema=null,schemaJob=null,snapshotJob=null;
    const read=key=>{try{return JSON.parse(StudyStorage.getItem(key));}catch{return null;}};
    const save=(key,value)=>{try{StudyStorage.setItem(key,JSON.stringify(value));}catch{}};
    function weekAt(value=Date.now()) {
        const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(value));
        const p=Object.fromEntries(parts.map(part=>[part.type,part.value]));
        const day=new Date(Date.UTC(+p.year,+p.month-1,+p.day));
        day.setUTCDate(day.getUTCDate()-((day.getUTCDay()+6)%7));return day.toISOString().slice(0,10);
    }
    function config() {
        const key=String(cfg.supabasePublishableKey || cfg.supabaseAnonKey || cfg.supabaseKey || cfg.anonKey || '');
        if(!cfg.supabaseUrl || !key || key.startsWith('sb_secret_'))throw Object.assign(new Error('PUBLIC_CONFIG'),{code:'PUBLIC_CONFIG'});
        return {url:String(cfg.supabaseUrl).replace(/\/$/,''),key};
    }
    async function request(parameters) {
        const {url,key}=config(),controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6500);
        try {
            const response=await fetch(url+'/rest/v1/leaderboard?'+new URLSearchParams(parameters),{
                headers:{apikey:key,Prefer:'count=exact'},signal:controller.signal,credentials:'omit',cache:'no-store'
            });
            const data=await response.json();
            if(!response.ok)throw Object.assign(new Error(data.message || 'BOARD_UNAVAILABLE'),{code:data.code,status:response.status});
            if(!Array.isArray(data))throw new Error('INVALID_BOARD');
            const range=response.headers.get('content-range'),total=Number(range?.split('/')[1]);
            const serverDate=Date.parse(response.headers.get('date'));
            return {rows:data,count:Number.isFinite(total)?total:data.length,serverDate:Number.isFinite(serverDate)?serverDate:Date.now()};
        } finally {clearTimeout(timer);}
    }
    async function inspectSchema() {
        if(schema && Date.now()-schema.at<300000)return schema;
        if(schemaJob)return schemaJob;
        schemaJob=(async()=>{
            try {
                const result=await request({select:'week',limit:'1'});
                return schema={weekly:true,week:weekAt(result.serverDate),serverAt:result.serverDate,at:Date.now()};
            }catch(e) {
                // Yalnız doğrulanmış eksik week alanında eski şemaya geçilir; ağ/RLS hatası gizlenmez.
                if(e.code!=='42703' && e.code!=='PGRST204')throw e;
                return schema={weekly:false,week:null,at:Date.now()};
            }
        })().finally(()=>{schemaJob=null;});return schemaJob;
    }
    function currentSchema(value) {
        return value.weekly?{...value,week:weekAt((value.serverAt || value.at)+(Date.now()-value.at))}:value;
    }
    function parameters(s,league=null) {
        const value={select:CORE+(s.weekly?',week':''),order:'score.desc.nullslast,username.asc,id.asc'};
        if(s.weekly)value.week='eq.'+s.week;
        if(league!==null)value.league='eq.'+String(league);
        return value;
    }
    function problem(e) {
        if(e.status===401 || e.code==='PUBLIC_CONFIG')return 'Bulut bağlantı ayarları geçerli değil. Derslere devam edebilirsin.';
        if(e.status===403 || e.code==='42501')return 'Sıralama okuma izni henüz açılmamış. Derslere devam edebilirsin.';
        if(['42P01','PGRST205','42703','PGRST204'].includes(e.code))return 'Sıralama tablosunun alanları bu sürümle eşleşmiyor. Derslere devam edebilirsin.';
        return 'Sıralamaya şu an ulaşılamıyor. Bağlantı gelince otomatik yenilenecek.';
    }
    const normalize=rows=>rows.map((r,i)=>({...r,score:Number(r.score) || 0,points:Number(r.score) || 0,rank:i+1}));
    async function snapshot() {
        if(snapshotJob)return snapshotJob;
        snapshotJob=fetchSnapshot().finally(()=>{snapshotJob=null;});return snapshotJob;
    }
    async function fetchSnapshot() {
        const cacheKey=CACHE+'global';
        try {
            const s=currentSchema(await inspectSchema()),unique=new Map();
            let offset=0,total=0;
            do {
                const r=await request({...parameters(s),offset:String(offset),limit:String(PAGE)});
                total=r.count;
                for(const row of r.rows) {
                    const key=String(row.username || ''),previous=unique.get(key);
                    // Eski başlangıç verilerinin tekrarları silinmez; kişi başına en yüksek puan seçilir.
                    if(!previous || Number(row.score)>Number(previous.score) ||
                        Number(row.score)===Number(previous.score) && Date.parse(row.updated_at)>Date.parse(previous.updated_at))unique.set(key,row);
                }
                offset+=r.rows.length;
                if(!r.rows.length)break;
            }while(offset<total);
            const rows=[...unique.values()].sort((a,b)=>Number(b.score)-Number(a.score) ||
                (String(a.username)<String(b.username)?-1:String(a.username)>String(b.username)?1:0));
            const result={rows:normalize(rows),players:rows.length,records:total,week:s.week,legacy:!s.weekly,
                scoreLabel:s.weekly?'Bu haftanın test puanı':'Kayıtlı toplam puan',source:'supabase',syncedAt:Date.now()};
            save(cacheKey,result);return result;
        }catch(e) {
            const cached=read(cacheKey);
            return cached?.rows?{...cached,source:'cache',problem:problem(e)}:
                {rows:[],players:0,week:null,source:'unavailable',problem:problem(e),syncedAt:null};
        }
    }
    function scopeOf(data,league=null,username='') {
        const all=league===null?data.rows:normalize(data.rows.filter(row=>row.league===league));
        return {...data,league,players:all.length,rows:league===null?all:all.slice(0,50),
            me:all.find(row=>row.username===username) || null};
    }
    async function getView(username,scope='league',identity={}) {
        const data=await snapshot(),own=data.rows.find(row=>row.username===username);
        const guessed=identity?.username===username?identity.league || 'Tahta':'Tahta';
        const league=own?.league || guessed;
        return {...scopeOf(data,scope==='global'?null:league,username),league,scope};
    }
    let refreshJob=null;
    function refresh() {
        if(refreshJob)return refreshJob;
        refreshJob=(async()=>{
            if(snapshotJob)await snapshotJob.catch(()=>{});
            if(schemaJob)await schemaJob.catch(()=>{});
            schema=null;return snapshot();
        })().finally(()=>{refreshJob=null;});return refreshJob;
    }
    window.StudyLeaderboard={refresh,getLeague:async(name='Tahta')=>scopeOf(await snapshot(),String(name).trim()),
        getLeaderboard:async()=>scopeOf(await snapshot()),getView};
    window.addEventListener('online',()=>{schema=null;});
})();
