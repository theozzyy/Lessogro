/* Lessogro v47: dönem, sezon adı ve sıralama kararı sunucudan gelir.
 * Eski haftalık/toplam tablo aylık sıralama yerine kullanılmaz. Yerel kayıtlar
 * yalnız sunucunun verdiği sıralamanın bağlantı kesintisi önbelleğidir. */
(() => {
    'use strict';
    const CACHE='Lessogro_PeriodBoard_v46::', jobs=new Map(), latest=new Map();
    let authEpoch=0;
    const read=key=>{try{return JSON.parse(StudyStorage.getItem(key));}catch{return null;}};
    const save=(key,value)=>{try{StudyStorage.setItem(key,JSON.stringify(value));}catch{}};
    const issue=(code,message)=>Object.assign(new Error(message || code),{code});
    const identity=()=>window.SupabaseLeague?.identity?.() || {};
    const epoch=value=>typeof value==='string'?Date.parse(value):NaN;
    const isScore=value=>Number.isSafeInteger(value) && value>=0;
    const isRank=value=>Number.isSafeInteger(value) && value>=1;
    const validSeason=value=>typeof value?.seasonName==='string' && value.seasonName.trim().length>0 &&
        (value.seasonNumber===null || Number.isSafeInteger(value.seasonNumber) && value.seasonNumber>=1);
    function problem(e) {
        const code=String(e?.code || ''),message=String(e?.message || '');
        if(code==='SEASON_SCHEMA')return 'Sezon bilgileri için Supabase’de REHBER-SEZON-GOCU.sql güncellemesini çalıştırıp yeniden dene.';
        if(['PGRST202','PGRST204','PGRST205','42883','42P01','42703','BOARD_SCHEMA'].includes(code) || /LEAGUE_MIGRATION_REQUIRED/.test(message))
            return 'Lig kurulumu gerekiyor. Supabase’de LIG-DONEM-ODUL-GOCU.sql ve ardından REHBER-SEZON-GOCU.sql dosyalarını çalıştırıp yeniden dene.';
        if(['CONFIG_REQUIRED','PUBLIC_CONFIG','UNSAFE_KEY'].includes(code))return 'Bulut bağlantı ayarları geçerli değil. Derslerine devam edebilirsin.';
        if(code==='42501' || Number(e?.status)===403)return 'Dönem sıralaması okuma izni açılmamış. Veritabanı kurulumunu kontrol edip yeniden dene.';
        if(code==='AUTH_REQUIRED' || Number(e?.status)===401)return 'Oturum doğrulanamadı. Yeniden giriş yapıp sıralamayı yenile.';
        if(code==='PERIOD_NOT_FOUND' || /PERIOD_NOT_FOUND|INVALID_LEAGUE_PERIOD/.test(message))return 'Bu dönemin arşivi bulunamadı. Güncel sezona dönüp yeniden dene.';
        return 'Sıralamaya şu an ulaşılamıyor. Bağlantını kontrol edip yeniden dene.';
    }
    function validate(data,scope,periodId,ownerId) {
        const kind=scope==='global'?'monthly':'weekly',p=data?.period;
        if(data?.schemaVersion!==46 || data.scope!==scope || !Array.isArray(data.rows) ||
            !p || p.kind!==kind || typeof p.id!=='string' || typeof p.timezone!=='string' || !p.timezone || (periodId && p.id!==periodId) ||
            !['open','finalizing','closed'].includes(p.status) || !Number.isFinite(epoch(p.startAt)) ||
            !Number.isFinite(epoch(p.endAt)) || epoch(p.startAt)>=epoch(p.endAt) || !Number.isFinite(epoch(data.serverNow)))throw issue('BOARD_SCHEMA');
        try{new Intl.DateTimeFormat('tr-TR',{timeZone:p.timezone}).format(new Date(p.startAt));}catch{throw issue('BOARD_SCHEMA');}
        if(scope==='global' && !validSeason(p))throw issue('SEASON_SCHEMA');
        const owners=new Set();let previousRank=0;
        const checkRow=r=>{
            if(!r || typeof r.ownerId!=='string' || typeof r.username!=='string' || !isRank(r.rank) || !isScore(r.score))throw issue('BOARD_SCHEMA');
            if(r.rewardCoins!=null && (scope!=='global' || r.rank>3 || r.rewardCoins!==[500,400,300][r.rank-1]))throw issue('BOARD_SCHEMA');
            if(r.frame!=null && (!isRank(r.frame.rank) || r.frame.rank>3 || typeof r.frame.month!=='string'))throw issue('BOARD_SCHEMA');
            if(r.frame!=null && !validSeason(r.frame))throw issue('SEASON_SCHEMA');
        };
        for(const r of data.rows) {
            checkRow(r);
            if(owners.has(r.ownerId) || r.rank<=previousRank)throw issue('BOARD_SCHEMA');
            owners.add(r.ownerId);previousRank=r.rank;
        }
        if(data.me!=null) {checkRow(data.me);if(!ownerId || data.me.ownerId!==ownerId)throw issue('AUTH_REQUIRED');}
        const archives=Array.isArray(data.archives)?data.archives.filter(a=>a && typeof a.id==='string' &&
            a.id.startsWith('month:') && Number.isFinite(epoch(a.startAt)) && Number.isFinite(epoch(a.endAt)) &&
            ['finalizing','closed'].includes(a.status)):[];
        if(scope==='global' && archives.some(a=>!validSeason(a)))throw issue('SEASON_SCHEMA');
        return {...data,archives,source:'supabase',legacy:false,week:scope==='league'?p.id.slice(5):null,
            scoreLabel:scope==='global'?p.seasonName+' puanı':'Bu haftanın lig puanı',syncedAt:Date.now()};
    }
    // Dönem bitişi ve sayaç telefonun tarihinden türetilmez. performance.now()
    // yalnız son sunucu yanıtından beri geçen süreyi ölçer; sıralama üretmez.
    function serverClock(data) {
        const elapsed=Number.isFinite(data?._clockAnchor)?Math.max(0,performance.now()-data._clockAnchor):0;
        return epoch(data?.serverNow)+elapsed;
    }
    async function fetchView(username,scope,options={}) {
        const periodId=options.periodId || null,requestEpoch=authEpoch;
        let ownerId=null,key=null;
        try {
            const c=await SupabaseLeague.getClient(),session=await c.auth.getSession();
            if(session.error)throw session.error;
            ownerId=session.data?.session?.user?.id || null;
            key=CACHE+(ownerId || '_public')+'::'+scope+'::'+(periodId || '_current');
            const {data,error}=await c.rpc('lessogro_league_view',{
                p_scope:scope,p_username:String(username || ''),p_period_id:periodId
            });
            if(error)throw error;
            const now=await c.auth.getSession();
            if(authEpoch!==requestEpoch || now.error || (now.data?.session?.user?.id || null)!==ownerId)throw issue('AUTH_REQUIRED');
            const value=validate(data,scope,periodId,ownerId);
            latest.set(key,{...value,_clockAnchor:performance.now()});
            save(key,value);return latest.get(key);
        } catch(e) {
            // Hesap değiştiyse ağ hatasından sonra önceki hesabın arşivindeki
            // "me" satırını geri getirme. JWT değişimi eski okumayı geçersiz kılar.
            if(authEpoch!==requestEpoch)e=issue('AUTH_REQUIRED');
            // Şema/izin/kimlik hatası eski kurulumu güncelmiş gibi göstermez.
            const setup=['PGRST202','PGRST204','PGRST205','42883','42P01','42703','BOARD_SCHEMA','SEASON_SCHEMA','42501','AUTH_REQUIRED'].includes(String(e?.code || ''));
            let cached=!setup && key?latest.get(key):null;
            // Kapalı arşiv değişmez; açık dönemin disk önbelleğini yeni bir
            // açılışta yerel telefon saatinden "güncel" olarak tahmin etmeyiz.
            if(!cached && !setup && key && periodId) {
                const saved=read(key);
                if(saved?.period?.status==='closed')try{cached=validate(saved,scope,periodId,ownerId);}catch{}
            }
            if(cached) {
                const expired=cached.period.status==='open' && serverClock(cached)>=epoch(cached.period.endAt);
                return {...cached,source:'cache',problem:problem(e),
                    period:{...cached.period,status:expired?'finalizing':cached.period.status}};
            }
            return {schemaVersion:46,scope,rows:[],me:null,players:0,source:'unavailable',problem:problem(e),
                code:String(e?.code || ''),period:null,archives:[],syncedAt:null};
        }
    }
    function getView(username='',scope='league',_identity={},options={}) {
        scope=scope==='global'?'global':'league';
        const periodId=scope==='global'?options.periodId || null:null;
        const key=(identity().ownerId || '_public')+'::'+scope+'::'+(periodId || '_current');
        if(jobs.has(key))return jobs.get(key);
        const job=fetchView(username,scope,{periodId}).finally(()=>{if(jobs.get(key)===job)jobs.delete(key);});
        jobs.set(key,job);return job;
    }
    let refreshJob=null;
    function refresh() {
        if(refreshJob)return refreshJob;
        refreshJob=(async()=>{
            // Bir puan yazımından önce başlamış okumalar tamamlanınca yeniden
            // sorgula; eski istek yeni sonucu arayüze sonradan yazamaz.
            await Promise.allSettled([...jobs.values()]);
            return getView(identity().username || '','league');
        })().finally(()=>{refreshJob=null;});return refreshJob;
    }
    window.StudyLeaderboard={refresh,getView,serverClock,
        getLeague:async()=>getView(identity().username || '','league'),
        getLeaderboard:async()=>getView(identity().username || '','global')};
    window.addEventListener('lessogro:cloud-auth',()=>{authEpoch++;latest.clear();});
})();

