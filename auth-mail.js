/* Kayıt / doğrulama e-postası için ortak istemci freni.
 * Sunucunun Auth hız sınırının yerini almaz. E-posta/şifre saklanmaz.
 * Yanıt alınamasa bile otomatik tekrar yoktur: e-posta gönderilmiş olabilir. */
(() => {
    'use strict';
    const KEY='DersKaydir_AuthMail_v1', COOLDOWN=60000;
    let busy=false, memoryUntil=0;
    function fail(code,seconds=0) {
        return Object.assign(new Error(code),{code,retryAfter:seconds});
    }
    function remaining() {
        let saved=0;
        try { saved=Number(window.StudyStorage?.getItem(KEY)) || 0; } catch {}
        // Yalnız bir zaman damgası saklanır; bozuk/geleceğe taşınmış kayıt kilitlemez.
        const valid=until=>until<=Date.now()+COOLDOWN ? until : 0;
        const until=Math.max(valid(memoryUntil),valid(saved));
        return Math.max(0,Math.ceil((until-Date.now())/1000));
    }
    async function run(operation) {
        if(busy)throw fail('AUTH_MAIL_BUSY');
        busy=true;
        const send=async lock => {
            if(lock===null)throw fail('AUTH_MAIL_BUSY');
            const seconds=remaining();
            if(seconds)throw fail('AUTH_MAIL_COOLDOWN',seconds);
            memoryUntil=Date.now()+COOLDOWN;
            try { window.StudyStorage?.setItem(KEY,String(memoryUntil)); } catch {}
            // 500, ağ kopması ve 429 da bekleme süresini korur. Sessiz yeniden gönderme yok.
            return await operation();
        };
        try {
            return window.navigator?.locks?.request
                ? await navigator.locks.request('derskaydir-auth-mail',{ifAvailable:true},send)
                : await send(undefined);
        } finally { busy=false; }
    }
    window.StudyAuthMail=Object.freeze({run,remaining});
})();
