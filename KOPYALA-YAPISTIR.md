# Kopyala–yapıştır: Lessogro v23

V22 projesinde aşağıdaki dosyaların **tamamını değiştirin**; eski kodun altına tekrar eklemeyin. `cloze.js` içindeki SVG gömülüdür. Sikke için yeni SQL veya SDK gerekmez. Ayrı SVG kaynak olarak verilir. Tam uygulama ZIP içinde hazırdır.

## cloze.js — dosyanın tamamı

```js
/* Lessogro v23 — Boşluk Doldurma + 4 Şıklı Test + Puan Sistemi + Lig + Sikke.
   StudyBank'teki konu havuzunu kullanır; app.js ve league.js'ten sonra yüklenir. */
(() => {
const TOTAL = 6, TR = 'abcçdefgğhıijklmnoöprsştuüvyz', DIG = '0123456789', KEY = 'Lessogro_ClozeProg_v1';
const PRAISE = ['Harika gidiyorsun!', 'Tam isabet!', 'Süpersin!', 'Muhteşem!'];
const POINTS_FULL = 100;                       // tur = 100 puan
const g = id => document.getElementById(id);
const lc = s => s.toLocaleLowerCase('tr'), uc = s => s.toLocaleUpperCase('tr');
const isCh = c => /^[\p{L}\p{N}]$/u.test(c);
const prog = () => {
    try {
        const u = me() || '_guest', scoped = KEY + '::' + u;
        const saved = StudyStorage.getItem(scoped);
        if (saved) return JSON.parse(saved) || {};
        if (u !== '_guest' && !StudyStorage.getItem(KEY + '::migrated')) {
            const old = JSON.parse(StudyStorage.getItem(KEY)) || {};
            StudyStorage.setItem(scoped, JSON.stringify(old));
            StudyStorage.setItem(KEY + '::migrated', u);
            return old;
        }
    } catch (e) { }
    return {};
};
const saveProg = p => { try { StudyStorage.setItem(KEY + '::' + (me() || '_guest'), JSON.stringify(p)); } catch (e) { } };
let S = null;

const SIKKE = Object.freeze({ prefix:'Lessogro_Sikke_v1::', initial:50, hint:10, reward:10, adMs:2500 });
let walletOwner = '', walletBalance = 0, walletQueue = Promise.resolve(), hintBusy = false;
const walletInitialising = new Set();
let adJob = null, economyTimer = 0;
// COIN_SVG_INLINE: Özgün Lidya aslan/boğa sikkesi; ağ isteği gerektirmez.
const COIN_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 112 96\" fill=\"none\" role=\"img\" aria-labelledby=\"lydia-coin-title lydia-coin-desc\">\n  <title id=\"lydia-coin-title\">Lidya altın sikkesi</title>\n  <desc id=\"lydia-coin-desc\">Antik bir altın sikkenin üzerinde karşılıklı aslan ve boğa başlarını temsil eden özgün stilize kabartma.</desc>\n  <defs>\n    <linearGradient id=\"coin-gold\" x1=\"20\" y1=\"9\" x2=\"88\" y2=\"91\" gradientUnits=\"userSpaceOnUse\">\n      <stop stop-color=\"#fff0ad\"/><stop offset=\".23\" stop-color=\"#dfb855\"/><stop offset=\".5\" stop-color=\"#f3d582\"/><stop offset=\".78\" stop-color=\"#b7842e\"/><stop offset=\"1\" stop-color=\"#74501c\"/>\n    </linearGradient>\n    <linearGradient id=\"coin-field\" x1=\"35\" y1=\"14\" x2=\"75\" y2=\"80\" gradientUnits=\"userSpaceOnUse\">\n      <stop stop-color=\"#f7dea1\"/><stop offset=\".45\" stop-color=\"#d0a64e\"/><stop offset=\"1\" stop-color=\"#be8c35\"/>\n    </linearGradient>\n    <linearGradient id=\"coin-relief\" x1=\"37\" y1=\"24\" x2=\"74\" y2=\"68\" gradientUnits=\"userSpaceOnUse\">\n      <stop stop-color=\"#fff0b6\"/><stop offset=\".55\" stop-color=\"#e7bf6a\"/><stop offset=\"1\" stop-color=\"#bd8837\"/>\n    </linearGradient>\n  </defs>\n  <path d=\"M55 3C77 1 96 10 104 30c9 21 5 40-10 52C82 93 62 95 42 92 20 90 7 78 4 60 1 43 7 26 19 15 29 6 42 4 55 3Z\" fill=\"#503816\" opacity=\".25\" transform=\"translate(0 2)\"/>\n  <path d=\"M55 3C77 1 96 10 104 30c9 21 5 40-10 52C82 93 62 95 42 92 20 90 7 78 4 60 1 43 7 26 19 15 29 6 42 4 55 3Z\" fill=\"url(#coin-gold)\" stroke=\"#9a7129\" stroke-width=\"1.5\"/>\n  <path d=\"M54 9C75 7 92 15 99 33c7 17 4 34-9 45C77 88 59 89 43 86 24 84 13 75 10 58 7 42 15 27 25 18 33 12 43 10 54 9Z\" fill=\"url(#coin-field)\" stroke=\"#fff0b0\" stroke-opacity=\".65\" stroke-width=\"2\"/>\n  <path d=\"M20 29C30 13 49 10 68 11M15 64c5 15 17 22 34 23\" stroke=\"#fff5c8\" stroke-opacity=\".52\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <g fill=\"none\" stroke=\"#8d6021\" stroke-opacity=\".34\" stroke-linecap=\"round\">\n    <path d=\"m22 17 2 3m10-8 1 3m49 1-1 3m15 10-3 1m5 33-3-1m-15 21-2-3m-36 10 1-3m-30-16 3-1m-7-23 3 1\"/>\n    <path d=\"m21 75 6 1m61-8 4 2m-9-44 4-1m-61 5 4-3\" stroke-opacity=\".22\"/>\n  </g>\n  <!-- Aslan: sağa bakan baş, kıvrımlı yele, kabartma kaş ve ağız. -->\n  <path d=\"M30 30c-6 1-11 7-13 14-3 10 1 22 10 26l13-2 8-7-2-8 9-7-2-6-9-3-4-8-10 1Z\" fill=\"#916224\" opacity=\".6\" transform=\"translate(1.4 1.7)\"/>\n  <path d=\"M30 30c-6 1-11 7-13 14-3 10 1 22 10 26l13-2 8-7-2-8 9-7-2-6-9-3-4-8-10 1Z\" fill=\"url(#coin-relief)\" stroke=\"#a4762d\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>\n  <g stroke=\"#916323\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M32 34c-6 2-9 6-10 11m7-8-4 10m2-1-5 8m7-2-5 9m8-5-4 10m8-7-2 7\"/>\n    <path d=\"m36 37 7 1 5 4-8 2-3 8 4 8 7-1M43 47l7-1m-10 9 6-2M32 30l1-7 7 6\" fill=\"none\"/>\n  </g>\n  <path d=\"m36 35 7 1m-3 4 3 1m-15 7-5 9m8-4-3 9\" stroke=\"#fff1b9\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <circle cx=\"43\" cy=\"41\" r=\"1.6\" fill=\"#71501f\"/>\n  <path d=\"m52 41 2 4-4 2m-7 12 5-1\" stroke=\"#72501c\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <!-- Boğa: sola bakan baş, kıvrık boynuzlar, kulak ve boyun çizgileri. -->\n  <path d=\"m70 35 9-5 10 7 4 24-9 8-14-5-1-10-12-5 1-8 10-3 2-3Z\" fill=\"#916224\" opacity=\".6\" transform=\"translate(1.4 1.7)\"/>\n  <path d=\"m70 35 9-5 10 7 4 24-9 8-14-5-1-10-12-5 1-8 10-3 2-3Z\" fill=\"url(#coin-relief)\" stroke=\"#a4762d\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>\n  <path d=\"M71 36c-5-1-8-5-6-11 3 5 6 6 10 5m3 2c-1-6 2-10 7-11-2 6-2 10 1 15m-5 2 9-1-5 8\" fill=\"url(#coin-relief)\" stroke=\"#956927\" stroke-width=\"1.9\" stroke-linejoin=\"round\"/>\n  <path d=\"m69 41-7 2-2 5 9 2 5 9m4-12 3 16m3-18 3 17m-14-3 2 9\" stroke=\"#946625\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"m74 38-6 3m11 7 2 12m5-12 1 9\" stroke=\"#fff0b6\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <circle cx=\"69\" cy=\"44\" r=\"1.6\" fill=\"#71501f\"/>\n  <path d=\"m59 44-1 4 6 2m-1-7h2\" stroke=\"#72501c\" stroke-width=\"1.7\" stroke-linecap=\"round\"/>\n  <path d=\"M28 75c15 3 39 3 57-1\" stroke=\"#9d702b\" stroke-width=\"4.8\" stroke-linecap=\"round\"/>\n  <path d=\"M29 73c17 2 38 2 55-1\" stroke=\"#f7dda0\" stroke-width=\"2.8\" stroke-linecap=\"round\"/>\n</svg>";
function coinIcon(prefix) {
    return COIN_SVG.replace(/\b(lydia-coin-title|lydia-coin-desc|coin-gold|coin-field|coin-relief)\b/g, id => prefix + '-' + id)
        .replace('<svg ', '<svg class="cz-coin" ');
}

const SVG = (p) => `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICON_OFF = SVG('<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>');
const ICON_ON = SVG('<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>');

const MASCOT = `<svg id="cz-mascot" class="cz-mascot" viewBox="0 0 120 120" role="img" aria-label="Lessogro maskotu">
<ellipse cx="60" cy="112" rx="28" ry="5" fill="rgba(0,0,0,.4)"/>
<g class="m-body"><path d="M60 14c-26 0-42 20-42 46 0 26 16 46 42 46s42-20 42-46c0-26-16-46-42-46z" fill="#58cc02"/>
<path d="M60 14c0-9 6-13 15-13-1 9-6 13-15 13z" fill="#43a302"/><ellipse cx="60" cy="76" rx="24" ry="22" fill="#89e219"/>
<g class="m-eyes"><ellipse class="m-eye" cx="45" cy="52" rx="8" ry="10" fill="#fff"/><ellipse class="m-eye" cx="75" cy="52" rx="8" ry="10" fill="#fff"/>
<circle cx="46" cy="54" r="4" fill="#1b1b1b"/><circle cx="74" cy="54" r="4" fill="#1b1b1b"/></g>
<circle cx="33" cy="68" r="5" fill="#ff8aa0" opacity=".6"/><circle cx="87" cy="68" r="5" fill="#ff8aa0" opacity=".6"/>
<path class="mo-i" d="M52 70q8 6 16 0" stroke="#1b1b1b" stroke-width="3" fill="none" stroke-linecap="round"/>
<path class="mo-h" d="M47 68q13 18 26 0z" fill="#7a1f2b"/><path class="mo-s" d="M50 77q10-10 20 0" stroke="#1b1b1b" stroke-width="3" fill="none" stroke-linecap="round"/></g></svg>`;

const MARKUP = `<div class="cz-wrap">
<div class="cz-tabs" role="tablist" aria-label="Test ve lig"><button type="button" id="cz-tab-quiz" class="cz-tabbtn on" role="tab" aria-controls="cz-quizview" aria-selected="true" tabindex="0"><span data-ico="pencil" data-size="16"></span>Test</button><button type="button" id="cz-tab-board" class="cz-tabbtn" role="tab" aria-controls="cz-boardview" aria-selected="false" tabindex="-1"><span data-ico="trophy" data-size="16"></span>Lig</button></div>
<div id="cz-quizview" class="cz-view" role="tabpanel" aria-labelledby="cz-tab-quiz">
<div class="cz-top"><button id="cz-close" class="cz-close" aria-label="Turdan çık"><span data-ico="close" data-size="22"></span></button><div class="cz-bar"><div id="cz-fill" class="cz-fill"></div></div><button id="cz-snd" class="cz-snd" aria-label="Sesi aç/kapat"></button></div>
<div id="cz-economy" class="cz-economy"><div class="cz-wallet">${coinIcon('wallet')}<span class="cz-balance-label">Sikke<span id="cz-balance" aria-live="polite" aria-atomic="true">50</span></span></div><button type="button" id="cz-watch-ad" class="cz-ad-btn" aria-haspopup="dialog" aria-controls="cz-ad-modal"><span aria-hidden="true">🎬</span><span>Reklam İzle<small>+10 Sikke</small></span></button><p id="cz-economy-status" class="cz-economy-status" role="status" hidden></p></div>
<div class="cz-stage">${MASCOT}
<div id="cz-play"><div id="cz-course" class="cz-course"></div><div id="cz-poolmeta" class="cz-poolmeta"></div><figure class="cz-visual"><img id="cz-art" alt="" decoding="async" hidden><figcaption><span id="cz-artcap">Konu görseli</span><span id="cz-artcredit" class="photo-credit"></span></figcaption></figure><div id="cz-prompt" class="cz-prompt"></div><p id="cz-sentence" class="cz-sentence"></p>
<div id="cz-cloze"><input id="cz-input" class="cz-hid" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Cevabı yaz">
<div id="cz-bank" class="cz-bank"></div>
<div class="cz-actions"><button id="cz-del" class="cz-del" aria-label="Sil"><span data-ico="backsp" data-size="22"></span></button><button id="cz-check" class="cz-check" disabled>Kontrol Et</button></div></div>
<div id="cz-mc" role="group" aria-label="Seçenekler"></div><div class="cz-tools"><button type="button" id="cz-hint-btn" class="cz-hint-btn" aria-describedby="cz-economy-status"><span aria-hidden="true">💡</span><span id="cz-hint-label">İpucu Kullan</span><span class="cz-hint-cost">10 Sikke</span></button></div></div>
<div id="cz-end" class="cz-end" hidden></div></div>
<div id="cz-drawer" class="cz-drawer" aria-live="polite"></div></div>
<div id="cz-boardview" class="cz-view" role="tabpanel" aria-labelledby="cz-tab-board" hidden><div id="cz-board" class="cz-board"></div></div></div>
<div id="cz-ad-modal" class="cz-ad-modal" role="dialog" aria-modal="true" aria-labelledby="cz-ad-title" aria-describedby="cz-ad-description" hidden><div class="cz-ad-dialog" tabindex="-1"><div class="cz-ad-heading">${coinIcon('ad')}<h2 id="cz-ad-title">Reklam simülasyonu</h2><button type="button" id="cz-ad-close" class="cz-ad-close" aria-label="Simülasyonu kapat">✕</button></div><p id="cz-ad-description">Bu bir reklam demosudur. 2,5 saniyelik simülasyonu tamamlayarak 10 Sikke kazanabilirsin. Kapatırsan veya uygulamadan ayrılırsan ödül verilmez.</p><div id="cz-ad-stage" class="cz-ad-stage"><div class="cz-ad-loader" aria-hidden="true"></div><strong id="cz-ad-countdown" role="status">+10 Sikke</strong><progress id="cz-ad-progress" max="100" value="0" aria-label="Reklam simülasyonu ilerlemesi"></progress></div><button type="button" id="cz-ad-start" class="cz-ad-start">Simülasyonu Başlat (+10 Sikke)</button></div></div>`;

// ---------- Yerel Sikke cüzdanı: lig puanından bağımsız ----------
function economyOwner() {
    try { return me() || 'guest'; } catch { return 'guest'; }
}
const walletKey = owner => SIKKE.prefix + owner;
function storedBalance(owner) {
    const raw = StudyStorage.getItem(walletKey(owner));
    const value = raw !== null && /^\d+$/.test(raw) ? Number(raw) : NaN;
    return Number.isSafeInteger(value) && value >= 0 ? value : null;
}
const readBalance = owner => storedBalance(owner) ?? SIKKE.initial; // 0 bakiye yeniden 50 olmaz.
function economyNotice(text = '', ms = 0) {
    clearTimeout(economyTimer);
    const line = g('cz-economy-status'); if (!line) return;
    line.textContent = text; line.hidden = !text;
    if (text && ms) economyTimer = setTimeout(() => { economyNotice(); updateHint(); }, ms);
}
function refreshWallet() {
    walletOwner = economyOwner(); walletBalance = readBalance(walletOwner);
    // Başlangıç kaydı da harcamalarla aynı kilitte yapılır; diğer sekmenin yeni bakiyesini ezmez.
    if (storedBalance(walletOwner) === null && !walletInitialising.has(walletOwner)) {
        const owner = walletOwner; walletInitialising.add(owner);
        changeWallet(owner, () => ({ delta:0 })).finally(() => walletInitialising.delete(owner));
    }
    if (g('cz-balance')) g('cz-balance').textContent = String(walletBalance);
    if (g('cz-watch-ad')) g('cz-watch-ad').disabled = !!adJob;
    updateHint();
}
// Web Locks, aynı origin'deki sekmelerin read/modify/write işlemlerini sıraya koyar.
// Desteklenmeyen tarayıcılarda bu sekmenin kuyruğu ve her işlemde taze okuma kullanılır.
function changeWallet(owner, operation) {
    const commit = () => {
        if (owner !== economyOwner()) return { ok:false, reason:'changed' };
        const balance = readBalance(owner), plan = operation(balance);
        if (!plan) return { ok:false, reason:'cancelled' };
        const value = balance + plan.delta;
        if (!Number.isSafeInteger(value) || value < 0) return { ok:false, reason:'balance' };
        const persistent = StudyStorage.setItem(walletKey(owner), String(value));
        plan.apply?.(); // Ücret ve soruya ait ipucu aynı senkron işlemde tamamlanır.
        refreshWallet();
        return { ok:true, balance:value, persistent };
    };
    const run = () => navigator.locks?.request
        ? navigator.locks.request('lessogro-sikke:' + walletKey(owner), { mode:'exclusive' }, commit)
        : commit();
    const task = walletQueue.then(run).catch(() => ({ ok:false, reason:'storage' }));
    walletQueue = task.then(() => {});
    return task;
}
function availableHint(q = S?.q) {
    if (!q || q.hintUsed) return [];
    if (q.kind === 'mc') return q.opts.map((value, index) => ({ value, index }))
        .filter(item => lc(item.value) !== lc(q.word)).map(item => item.index);
    return S.chars.map((ch, index) => !ch && index >= S.start ? index : -1).filter(index => index >= 0);
}
function updateHint() {
    const btn = g('cz-hint-btn'); if (!btn) return;
    const q = S?.q, candidates = availableHint(q);
    const playable = !!S && !S.locked && !S.ended;
    const enoughSlots = q?.kind === 'mc' ? candidates.length >= 2 : candidates.length > 0;
    btn.disabled = !playable || !!adJob || hintBusy || !!q?.hintUsed || !enoughSlots || walletBalance < SIKKE.hint;
    g('cz-hint-label').textContent = q?.hintUsed ? 'İpucu Kullanıldı' : 'İpucu Kullan';
    btn.title = q?.hintUsed ? 'Bu soruda ipucu bir kez kullanıldı.' : walletBalance < SIKKE.hint
        ? 'Yetersiz Sikke! Reklam izleyerek sikke kazanabilirsin.'
        : !enoughSlots ? 'İpucu için boş bir harf kutusu bırak.'
        : q?.kind === 'mc' ? 'İki yanlış seçenek elenir.' : 'En fazla iki boş kutuya doğru harf yerleştirilir.';
    const lowBalance = 'Yetersiz Sikke! Reklam izleyerek sikke kazanabilirsin.';
    if (walletBalance >= SIKKE.hint && g('cz-economy-status').textContent === lowBalance) economyNotice();
    if (playable && walletBalance < SIKKE.hint && !g('cz-economy-status').textContent) economyNotice(lowBalance);
}
function restoreHint(q) {
    if (q.kind === 'cloze') {
        q.hintPositions.forEach(index => { S.chars[index] = lc(q.word[index]); });
    } else {
        q.eliminatedIndices.forEach(index => {
            const btn = S.optBtns[index]; if (!btn) return;
            btn.disabled = true; btn.hidden = true; btn.classList.add('cz-eliminated');
            btn.setAttribute('aria-hidden', 'true');
        });
    }
}
async function useHint() {
    if (!active() || S.locked || S.ended || hintBusy || adJob || S.q.hintUsed) return;
    const round = S, q = S.q, owner = economyOwner();
    hintBusy = true; updateHint();
    let lack = false;
    try {
        const outcome = await changeWallet(owner, balance => {
            if (S !== round || S.q !== q || !active() || S.locked || S.ended || q.hintUsed || adJob) return null;
            const candidates = availableHint(q);
            if (!candidates.length || (q.kind === 'mc' && candidates.length < 2)) return null;
            if (balance < SIKKE.hint) { lack = true; return null; }
            const chosen = shuffle(candidates.slice()).slice(0, 2);
            return { delta:-SIKKE.hint, apply:() => {
                q.hintUsed = true;
                if (q.kind === 'mc') q.eliminatedIndices = chosen; else q.hintPositions = chosen;
                restoreHint(q);
                if (q.kind === 'cloze') paint();
            } };
        });
        if (S !== round || S.q !== q || owner !== economyOwner()) return;
        if (outcome.ok) economyNotice((q.kind === 'mc' ? 'İki yanlış seçenek elendi.' : q.hintPositions.length + ' doğru harf yerleştirildi.')
            + ' −10 Sikke.' + (outcome.persistent ? '' : ' Bakiye bu oturumda korunuyor; kalıcı depolama kullanılamıyor.'), 6000);
        else if (lack) economyNotice('Yetersiz Sikke! Reklam izleyerek sikke kazanabilirsin.');
        else if (outcome.reason === 'storage') economyNotice('İpucu şu anda uygulanamadı; tekrar deneyebilirsin.', 5000);
    } finally { hintBusy = false; refreshWallet(); }
}

// ---------- Mock ödüllü reklam: gerçek reklam SDK'sı çağrılmaz ----------
function closeAd(restoreFocus = true) {
    const job = adJob; if (!job) return;
    adJob = null; clearInterval(job.tick); clearTimeout(job.timer);
    job.inert.forEach(([node, previous]) => { node.inert = previous; });
    g('cz-ad-modal').hidden = true; g('cz-ad-modal').classList.remove('is-running');
    refreshWallet();
    if (restoreFocus && job.focus?.isConnected && !job.focus.disabled) job.focus.focus({ preventScroll:true });
}
function openAd() {
    if (adJob || !g('cloze-page').classList.contains('active') || document.hidden) return;
    g('cz-input').blur();
    adJob = { owner:economyOwner(), running:false, credited:false, focus:document.activeElement, inert:[] };
    [g('cloze-page').querySelector('.cz-wrap'), document.querySelector('.bottom-nav')].filter(Boolean).forEach(node => {
        adJob.inert.push([node, node.inert]); node.inert = true;
    });
    g('cz-ad-modal').hidden = false; g('cz-ad-modal').classList.remove('is-running');
    g('cz-ad-start').disabled = false; g('cz-ad-start').textContent = 'Simülasyonu Başlat (+10 Sikke)';
    g('cz-ad-countdown').textContent = '+10 Sikke'; g('cz-ad-progress').value = 0;
    refreshWallet(); startAd(); g('cz-ad-close').focus({ preventScroll:true });
}
function startAd() {
    const job = adJob;
    if (!job || job.running || job.owner !== economyOwner() || document.hidden) return;
    job.running = true; job.started = performance.now();
    g('cz-ad-start').disabled = true; g('cz-ad-start').textContent = 'Simülasyon oynatılıyor…';
    g('cz-ad-modal').classList.add('is-running');
    const tick = () => {
        if (adJob !== job) return;
        const elapsed = performance.now() - job.started;
        g('cz-ad-progress').value = Math.min(100, elapsed / SIKKE.adMs * 100);
        g('cz-ad-countdown').textContent = Math.max(1, Math.ceil((SIKKE.adMs - elapsed) / 1000)) + ' saniye';
    };
    tick(); job.tick = setInterval(tick, 150);
    job.timer = setTimeout(async () => {
        if (adJob !== job || job.credited || document.hidden) return;
        clearInterval(job.tick); g('cz-ad-progress').value = 100;
        g('cz-ad-countdown').textContent = 'Tamamlandı';
        const outcome = await changeWallet(job.owner, () => {
            if (adJob !== job || job.credited || document.hidden || !g('cloze-page').classList.contains('active')) return null;
            return { delta:SIKKE.reward, apply:() => { job.credited = true; } };
        });
        if (adJob !== job) return;
        closeAd();
        if (outcome.ok) economyNotice('Reklam izlendi! +10 Sikke kazanıldı.'
            + (outcome.persistent ? '' : ' Bakiye bu oturumda korunuyor; kalıcı depolama kullanılamıyor.'), 6000);
        else economyNotice('Simülasyon tamamlanamadı; tekrar deneyebilirsin.', 5000);
    }, SIKKE.adMs);
}
function adKeyboard(event) {
    if (!adJob) return;
    if (event.key === 'Escape') { event.preventDefault(); event.stopImmediatePropagation(); closeAd(); return; }
    if (event.key !== 'Tab') return;
    const buttons = [...g('cz-ad-modal').querySelectorAll('button:not(:disabled)')];
    const first = buttons[0], last = buttons[buttons.length - 1];
    if ((event.shiftKey && (document.activeElement === first || !g('cz-ad-modal').contains(document.activeElement))) ||
        (!event.shiftKey && (document.activeElement === last || !g('cz-ad-modal').contains(document.activeElement)))) {
        event.preventDefault(); (event.shiftKey ? last : first)?.focus();
    }
}
window.addEventListener('storage', event => {
    if (event.key === null || event.key === walletKey(economyOwner())) refreshWallet();
});

// ---------- Ses: Web Audio (harici dosya yok). Sessiz modda hiçbiri çalmaz ----------
let ac = null;
function sfx(kind) {
    if (typeof isMuted !== 'undefined' && isMuted) return;
    try {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        if (ac.state === 'suspended') ac.resume();
        const t0 = ac.currentTime;
        const tone = (f, at, d, type = 'sine', v = .2, f2) => {
            const o = ac.createOscillator(), gn = ac.createGain();
            o.type = type; o.frequency.setValueAtTime(f, t0 + at);
            if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + at + d);
            gn.gain.setValueAtTime(.0001, t0 + at);
            gn.gain.exponentialRampToValueAtTime(v, t0 + at + .02);
            gn.gain.exponentialRampToValueAtTime(.0001, t0 + at + d);
            o.connect(gn); gn.connect(ac.destination); o.start(t0 + at); o.stop(t0 + at + d + .05);
        };
        if (kind === 'ok') { tone(784, 0, .16, 'triangle'); tone(1175, .13, .32, 'triangle'); }        // ding-ding
        else if (kind === 'bad') tone(190, 0, .3, 'triangle', .25, 130);                                // düt
        else if (kind === 'key') tone(660, 0, .05, 'sine', .06);
        else if (kind === 'win') {
            [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .12, .26, 'triangle', .2));
            [523, 659, 784, 1047].forEach(f => tone(f, .55, .8, 'sine', .1));
        }
    } catch (e) { }
}

// ---------- Soru verisi ----------
// Anahtar terimi cümlede tam kelime olarak bulur (harf/rakam komşusu olmamalı).
function locate(text, word) {
    const t = lc(text), w = lc(word); let i = -1;
    while ((i = t.indexOf(w, i + 1)) >= 0) {
        const a = t[i - 1], b = t[i + w.length];
        if (!(a && isCh(a)) && !(b && isCh(b))) return i;
    }
    return -1;
}
function makeQ(x, kind) {
    const f = x.f, i = locate(f.text, f.blank), word = f.text.slice(i, i + f.blank.length);
    if (!/^[\p{L}\p{N}]{1,12}$/u.test(word)) kind = 'mc';
    return { f, id: x.i, kind, i, word, retried: false, hintUsed:false, hintPositions:[], eliminatedIndices:[],
        opts: kind === 'mc' ? shuffle([word, ...f.wrong.slice(0, 3)]) : null };
}
function start() {
    closeAd(false); economyNotice(); refreshWallet();
    const cat = (typeof currentCategory === 'string' && currentCategory !== 'all') ? currentCategory : null;
    const list = StudyBank.facts.filter(f => StudyBank.valid(f) && (!cat || f.course === cat));
    const pick = StudyBank.take('test', list, TOTAL, me());
    const flip = Math.random() < .5;
    const qs = pick.map((f,k) => makeQ({f,i:f.key}, ((k % 2 === 0) === flip) ? 'cloze' : 'mc'));
    S = { clientId:crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2), user:me(), category:cat, queue:qs, total:qs.length, done:0, first:0, retryOk:0, combo:0, ended:false, ids:pick.map(f=>f.key) };
    g('cz-poolmeta').textContent = (cat || 'Tüm dersler') + ' · ' + list.length + ' farklı konu';
    g('cz-end').hidden = true; g('cz-play').hidden = false; g('cz-mascot').style.display = '';
    next();
}

// ---------- Soru çizimi ----------
function next() {
    closeDrawer(); mood(null); economyNotice();
    g('cz-fill').style.width = (S.total ? S.done / S.total * 100 : 0) + '%';
    g('cz-fill').classList.remove('full');
    if (!S.queue.length) return finish();
    const q = S.q = S.queue.shift(), n = q.word.length, cloze = q.kind === 'cloze';
    S.locked = false; S.chars = []; S.boxes = []; S.optBtns = [];
    g('cz-course').textContent = q.f.course;
    StudyPhotos.mount(g('cz-art'),q.f,{lazy:false,quiz:true,credit:g('cz-artcredit')});
    g('cz-artcap').textContent = 'Konu görseli';
    g('cz-prompt').textContent = cloze ? 'Boşluğu doldur' : 'Doğru seçeneği işaretle';
    g('cz-cloze').hidden = !cloze; g('cz-mc').hidden = cloze;
    const el = g('cz-sentence'); el.textContent = '';
    const w = document.createElement('span');
    if (cloze) {
        w.className = 'cz-word' + (n > 7 ? ' sm' : '');
        w.onclick = () => g('cz-input').focus({ preventScroll: true });
        S.start = (n >= 8 && !/\d/.test(q.word)) ? 1 : 0;                      // uzun kelimede ilk harf ipucu
        S.chars = Array(n).fill(''); if (S.start) S.chars[0] = lc(q.word[0]);
        S.boxes = [...q.word].map(() => { const b = document.createElement('span'); b.className = 'cz-box'; w.append(b); return b; });
        const set = new Set([...lc(q.word)]), pool = /\d/.test(q.word) ? DIG : TR;
        const keys = shuffle([...set, ...shuffle([...pool].filter(c => !set.has(c))).slice(0, 3)]);
        g('cz-bank').textContent = '';
        keys.forEach(ch => { const b = document.createElement('button'); b.type = 'button'; b.className = 'cz-key'; b.textContent = uc(ch); b.onclick = () => put(ch); g('cz-bank').append(b); });
    } else {
        w.className = 'cz-blank'; w.textContent = '_____'; S.blank = w;
        const box = g('cz-mc'); box.textContent = '';
        S.optBtns = q.opts.map((o, k) => {
            const b = document.createElement('button'), l = document.createElement('span'), t = document.createElement('span');
            b.type = 'button'; b.className = 'cz-opt'; l.className = 'cz-ltr'; l.textContent = 'ABCD'[k]; t.textContent = o;
            b.append(l, t); b.onclick = () => answerMC(b, o); box.append(b); return b;
        });
    }
    el.append(q.f.text.slice(0, q.i), w, q.f.text.slice(q.i + n));
    restoreHint(q);
    if (cloze) paint(); else updateHint();
}

// ---------- Boşluk doldurma girişi ----------
function paint() {
    const cur = S.chars.findIndex((c, k) => k >= S.start && !c);
    S.boxes.forEach((b, k) => {
        b.textContent = uc(S.chars[k] || '');
        b.classList.toggle('cur', !S.locked && k === cur);
        b.classList.toggle('hint', k < S.start || S.q.hintPositions.includes(k));
        b.classList.toggle('hint-fixed', S.q.hintPositions.includes(k));
    });
    g('cz-check').disabled = S.locked || S.chars.some(c => !c);
    updateHint();
}
function put(ch) {
    if (!S || S.locked || adJob || S.q.kind !== 'cloze') return;
    const k = S.chars.findIndex((c, i) => i >= S.start && !c);
    if (k < 0) return;
    S.chars[k] = lc(ch); sfx('key'); paint();                                  // sonraki kutuya otomatik geçer
}
function del() {
    if (!S || S.locked || adJob || S.q.kind !== 'cloze') return;
    for (let k = S.chars.length - 1; k >= S.start; k--) if (S.chars[k] && !S.q.hintPositions.includes(k)) { S.chars[k] = ''; break; }
    paint();
}
function check() {
    if (!S || S.locked || adJob || S.q.kind !== 'cloze' || S.chars.some(c => !c)) return;
    S.locked = true; g('cz-input').blur();
    const ok = S.chars.join('') === lc(S.q.word);
    S.boxes.forEach(b => { b.classList.remove('cur'); b.classList.add(ok ? 'ok' : 'bad'); });
    g('cz-check').disabled = true;
    result(ok);
}

// ---------- 4 şıklı giriş ----------
function answerMC(btn, val) {
    if (!S || S.locked || adJob || btn.disabled || btn.hidden || S.q.kind !== 'mc') return;
    S.locked = true;
    const q = S.q, ok = lc(val) === lc(q.word);
    S.optBtns.forEach(b => { b.disabled = true; if (lc(b.lastChild.textContent) === lc(q.word)) b.classList.add('ok'); });
    btn.classList.add(ok ? 'glow' : 'bad', ...(ok ? [] : ['shake']));
    S.blank.textContent = q.word; S.blank.classList.add(ok ? 'ok' : 'bad');
    result(ok);
}

// ---------- Ortak: maskot + ses + alt çekmece ----------
function mood(c) {
    const m = g('cz-mascot'); m.classList.remove('happy', 'sad'); void m.getBoundingClientRect();
    if (c) m.classList.add(c);
}
function result(ok) {
    const q = S.q; S.ok = ok;
    updateHint();
    StudyPhotos.reveal(g('cz-art'));
    g('cz-art').alt = q.f.topic + ' ile ilgili görsel';
    g('cz-artcap').textContent = q.f.topic;
    if (ok) { if (!q.retried) S.first++; else S.retryOk++; S.combo++; } else S.combo = 0;
    mood(ok ? 'happy' : 'sad'); sfx(ok ? 'ok' : 'bad');
    const t = q.f.text, d = g('cz-drawer');
    const sent = `${esc(t.slice(0, q.i))}<mark>${esc(q.word)}</mark>${esc(t.slice(q.i + q.word.length))}`;
    const head = ok ? (S.combo >= 3 ? `${Ico.html('flame', 20)} ${S.combo} üst üste doğru!` : `${Ico.html('checkc', 20)} ${PRAISE[S.done % PRAISE.length]}`) : `${Ico.html('xc', 20)} Doğru cevap: ${esc(uc(q.word))}`;
    d.className = 'cz-drawer ' + (ok ? 'ok' : 'bad');
    d.innerHTML = `<h3>${head}</h3><p>${sent}</p>${q.f.source ? `<a class="cz-source" href="${esc(q.f.source)}" target="_blank" rel="noopener noreferrer">Bilginin kaynağı</a>` : ''}<button id="cz-next">${ok ? 'Devam Et' : 'Anladım'}</button>`;
    g('cz-next').onclick = onNext;
    requestAnimationFrame(() => d.classList.add('show'));
}
function closeDrawer() { g('cz-drawer').classList.remove('show'); }
function onNext() {
    if (!S || !g('cz-drawer').classList.contains('show')) return;
    if (S.ok) S.done++;
    else if (!S.q.retried) { S.q.retried = true; S.queue.push(S.q); }         // yanlış soru turun sonunda bir kez daha sorulur
    else S.done++;
    next();
}
// ---------- Puan sistemi ----------
// Tur = 100 puan (şu an 6 soru ≈ 16,7 puan/soru). İlk denemede doğru = tam puan, tekrar sorusunda doğru = yaklaşık yarısı, yanlış = 0.
// Sunucudaki formülle birebir aynıdır; kesin değeri sunucu döndürür.
function calcPoints(first, retry, total) {
    const per = POINTS_FULL / total;
    return Math.min(POINTS_FULL, Math.round(first * per + retry * per * 0.48));
}
const gradeOf = p => p >= 95 ? ['Kusursuz', 'crown'] : p >= 80 ? ['Harika', 'trophy'] : p >= 60 ? ['Çok iyi', 'medal'] : p >= 35 ? ['İyi gidiyor', 'target'] : ['Devam et', 'refresh'];
const me = () => backendLeague.getUsername();
const flushPending = () => backendLeague.flush();
async function api(fn,body) {
    if(fn==='getLeague')return backendLeague.getView(body.username,'league');
    if(fn==='getLeaderboard')return backendLeague.getView(body.username,'global');
    if(fn==='submitScore')return backendLeague.submitRound(body);
    throw new Error('Bilinmeyen bulut işlemi');
}

function renderScoreResult(result,line=g('cz-rank')) {
    if(!line?.isConnected || !result)return;
    if(result.saved)line.innerHTML=`${Ico.html('medal',16)} Lig sıran: <b>#${Number(result.rank)}</b> <span class="mut">· ${Number(result.totalPoints ?? result.score)} haftalık puan</span>`;
    else if(result.code==='SETUP_REQUIRED')line.textContent='Turun cihazda bekliyor. Bulut skor kurulumu tamamlanınca otomatik gönderilecek.';
    else if(result.code==='ANONYMOUS_DISABLED')line.textContent='Turun cihazda bekliyor. Buluta göndermek için hesabına giriş yap.';
    else if(result.code==='ACCOUNT_REQUIRED')line.textContent='Turun korunuyor. Bu rumuzun kendi hesabına giriş yaparak puanı gönderebilirsin.';
    else if(result.code==='EXPIRED_SCORE')line.textContent='Tur önceki haftaya ait; yeni haftanın puanına eklenmedi.';
    else if(result.storageFull)line.textContent='Turun bu oturumda bekliyor; tarayıcı kalıcı kayda izin vermedi.';
    else if(result.pending)line.textContent='Turun cihazda kaydedildi; bağlantı gelince puanın gönderilecek.';
    else line.textContent='Skor verisi gönderilemedi; yeni bir tur başlatabilirsin.';
}

function ring(p) {
    const R = 54, C = 2 * Math.PI * R, off = C * (1 - p / 100);
    return `<div class="cz-ring" role="img" aria-label="${p} puan"><svg viewBox="0 0 128 128" width="150" height="150"><circle cx="64" cy="64" r="${R}" class="rg-bg"/><circle cx="64" cy="64" r="${R}" class="rg-fg" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" data-off="${off.toFixed(1)}"/></svg><div class="rg-num"><b id="cz-pts">0</b><span>/ ${POINTS_FULL}</span></div></div>`;
}
function animateRing(e, p) {
    const fg = e.querySelector('.rg-fg'), num = e.querySelector('#cz-pts'); if (!fg || !num) return;
    requestAnimationFrame(() => { fg.style.strokeDashoffset = fg.dataset.off; });
    if (REDUCED_MOTION) { num.textContent = p; return; }
    const t0 = performance.now(), D = 900;
    (function tick(t) { const k = Math.min(1, (t - t0) / D); num.textContent = Math.round(p * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); })(t0);
}
const REDUCED_MOTION = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

function finish() {
    if(!S || S.ended)return;
    S.ended = true;
    updateHint();
    g('cz-fill').style.width = '100%'; g('cz-fill').classList.add('full');
    g('cz-play').hidden = true;
    g('cz-mascot').style.display = 'none';
    const e = g('cz-end'); e.hidden = false;
    if (!S.total) {
        e.innerHTML = `<h2>Henüz soru yok</h2><p>Bu ders için soru verisi bulunamadı.</p><button class="cz-ghost" id="cz-home">Ana Sayfa</button>`;
        g('cz-home').onclick = () => switchTab('reels');
        return;
    }
    const pts = calcPoints(S.first, S.retryOk, S.total), [label, icon] = gradeOf(pts);
    const P = prog();
    P.best = Math.max(P.best || 0, S.first); P.bestPts = Math.max(P.bestPts || 0, pts); P.played = (P.played || 0) + 1;
    saveProg(P);

    const stars = pts >= 85 ? 3 : pts >= 55 ? 2 : 1;
    e.innerHTML = `<h2 class="cz-endh">${Ico.html(icon, 24)} ${label}</h2>
${ring(pts)}
<div class="cz-stars" aria-label="${stars} yıldız">${[1, 2, 3].map(n => `<span class="${n <= stars ? 'on' : ''}">${Ico.html('star', 30)}</span>`).join('')}</div>
<p class="cz-sum">${S.first}/${S.total} soruyu ilk denemede bildin.<br>En iyi turun: <b>${P.bestPts} puan</b></p>
<div id="cz-rank" class="cz-rankline"><span class="cz-dots"><i></i><i></i><i></i></span> Sıralaman hesaplanıyor</div>
<button class="cz-again" id="cz-again">Yeniden Oyna</button>
<button class="cz-ghost2" id="cz-showboard"><span data-ico="trophy" data-size="18"></span> Ligi Gör</button>
<button class="cz-ghost" id="cz-home">Ana Sayfa</button>`;
    Ico.fill(e);
    animateRing(e, pts);
    g('cz-again').onclick = start;
    g('cz-showboard').onclick = () => showTab('board');
    g('cz-home').onclick = () => switchTab('reels');
    mood('happy'); sfx('win');

    const line=g('cz-rank'),roundId=S.clientId;
    backendLeague.saveScore(pts,{
        username:S.user || me(),clientId:roundId,
        round:{first:S.first,retry:S.retryOk,total:S.total}
    }).then(result=>{
        if(S?.clientId!==roundId || !line.isConnected)return;
        renderScoreResult(result,line);
    }).catch(()=>{
        if(S?.clientId===roundId && line.isConnected)line.textContent='Puan gönderimi bekliyor; derslere devam edebilirsin.';
    });
}

// ---------- Supabase lig ve genel sıralama ----------
let boardBusy=false,boardAgain=false,boardScope='league',liveStop=null,liveState='CLOSED',refreshTimer=0,pollTimer=0;
window.addEventListener('lessogro:score-saved',event=>{
    if(S?.ended && S.clientId===event.detail.clientId)renderScoreResult(event.detail);
});
window.addEventListener('lessogro:leaderboard-refreshed',()=>{if(boardVisible())loadBoard(true);});
const boardVisible=()=>g('cloze-page')?.classList.contains('active') && !g('cz-boardview').hidden && !document.hidden;
function scheduleBoard() {
    if(!boardVisible())return;
    clearTimeout(refreshTimer);refreshTimer=setTimeout(()=>loadBoard(true),300);
}
function stopLiveBoard() {
    liveStop?.();liveStop=null;clearTimeout(refreshTimer);clearInterval(pollTimer);
    refreshTimer=0;pollTimer=0;
}
function startLiveBoard() {
    if(liveStop || !boardVisible())return;
    liveStop=SupabaseLeague.subscribeLeaderboard(scheduleBoard,state=>{
        liveState=state;League.status(g('cz-board'),state);
    });
    // Yayına tablo eklenmemiş olsa bile WebSocket SUBSCRIBED dönebilir.
    // Açık tablo 20 saniyede bir doğrulanır; Realtime olayları ayrıca hemen yeniler.
    pollTimer=setInterval(scheduleBoard,20000);
}
async function loadBoard(force) {
    if(!boardVisible())return;
    startLiveBoard();
    if(boardBusy){boardAgain=true;return;}
    boardBusy=true;
    const u=me(),scope=boardScope;
    try {
        // Puan kuyruğu arka planda gönderilir; listeyi açmak yazma/RPC yanıtını beklemez.
        flushPending().catch(()=>{});
        if(!boardVisible() || u!==me() || scope!==boardScope)return;
        await League.render(g('cz-board'),u,api,{scope,liveState,
            onRefresh:()=>loadBoard(true),
            onScopeChange:next=>{if(next===boardScope)return;boardScope=next;League.invalidate(g('cz-board'));loadBoard(true);}
        });
    } catch { /* Ağ/Realtime kopması quiz arayüzünü kilitlemez. */ }
    finally {boardBusy=false;if(boardAgain){boardAgain=false;scheduleBoard();}}
}
function showTab(which) {
    if (which === 'board') closeAd(false);
    const board=which==='board';
    g('cz-quizview').hidden=board;g('cz-boardview').hidden=!board;
    g('cz-tab-quiz').classList.toggle('on',!board);g('cz-tab-board').classList.toggle('on',board);
    g('cz-tab-quiz').setAttribute('aria-selected',String(!board));g('cz-tab-board').setAttribute('aria-selected',String(board));
    g('cz-tab-quiz').tabIndex=board?-1:0;g('cz-tab-board').tabIndex=board?0:-1;
    if(board){g('cz-input').blur();loadBoard(true);}else {stopLiveBoard();League.invalidate(g('cz-board'));}
}
window.addEventListener('online',()=>{flushPending();if(boardVisible()){startLiveBoard();loadBoard(true);}});
window.addEventListener('lessogro:account-ready',()=>{
    if(adJob && adJob.owner!==economyOwner())closeAd(false);
    if(walletOwner!==economyOwner())economyNotice();
    refreshWallet();
    SupabaseLeague.flushScores();
    stopLiveBoard();League.invalidate(g('cz-board'));
    if(S && S.user!==me() && g('cloze-page')?.classList.contains('active')){start();showTab('quiz');}
    flushPending();if(boardVisible())loadBoard(true);
});
document.addEventListener('visibilitychange',()=>{
    if(document.hidden){closeAd(false);stopLiveBoard();}
    else {refreshWallet();if(boardVisible())loadBoard(true);}
});
window.addEventListener('pagehide',()=>closeAd(false));

// ---------- Kurulum ----------
const syncSnd = () => { g('cz-snd').innerHTML = (typeof isMuted !== 'undefined' && isMuted) ? ICON_OFF : ICON_ON; };
const active = () => S && g('cloze-page').classList.contains('active') && !g('cz-quizview').hidden;

function init() {
    const nav = document.querySelector('.bottom-nav');
    if (!nav || g('cloze-page')) return;
    const btn = document.createElement('button');
    btn.className = 'nav-btn'; btn.id = 'nav-cloze'; btn.setAttribute('aria-label', 'Test çöz');
    btn.onclick = () => switchTab('cloze');
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>';
    nav.insertBefore(btn, g('nav-profile'));
    const page = document.createElement('div');
    page.id = 'cloze-page'; page.className = 'page'; page.innerHTML = MARKUP;
    nav.parentNode.insertBefore(page, nav);

    Ico.fill(page);
    g('cz-tab-quiz').onclick = () => showTab('quiz');
    g('cz-tab-board').onclick = () => showTab('board');
    page.querySelector('.cz-tabs').addEventListener('keydown', e => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
        e.preventDefault();
        const board = e.key === 'End' || (e.key !== 'Home' && e.target.id === 'cz-tab-quiz');
        showTab(board ? 'board' : 'quiz');
        g(board ? 'cz-tab-board' : 'cz-tab-quiz').focus();
    });
    g('cz-del').onclick = del;
    g('cz-check').onclick = check;
    g('cz-hint-btn').onclick = useHint;
    g('cz-watch-ad').onclick = openAd;
    g('cz-ad-start').onclick = startAd;
    g('cz-ad-close').onclick = () => closeAd();
    g('cz-ad-modal').onclick = event => { if (event.target === g('cz-ad-modal')) closeAd(); };
    document.addEventListener('keydown', adKeyboard, true);
    refreshWallet();
    g('cz-snd').onclick = () => { toggleMute(); pauseAudio(); syncSnd(); };    // bu sekmede müzik çalmaz, sadece efektler
    g('cz-close').onclick = () => {
        const leave = () => { S = null; switchTab('reels'); };
        if (S && !S.ended && S.done > 0 && typeof askConfirm === 'function') askConfirm('Turdan çıkılsın mı?', 'Bu turdaki ilerleme kaybolacak.', leave);
        else leave();
    };
    const inp = g('cz-input'); inp.value = ' ';
    inp.addEventListener('input', () => {                                      // mobil klavye; ' ' nöbetçi karakteri Backspace'i yakalar
        const v = inp.value; inp.value = ' ';
        if (v === '') del(); else [...v.replace(' ', '')].forEach(c => isCh(c) && put(c));
    });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    document.addEventListener('keydown', e => {                                // fiziksel klavye
        if (!active() || adJob || e.target === inp || e.ctrlKey || e.metaKey || e.altKey) return;
        // Odaktaki düğmenin Enter/Space davranışını test kısayolları engellemesin.
        if (e.target.closest('button,a,input,textarea,select,[contenteditable]')) return;
        const open = g('cz-drawer').classList.contains('show');
        if (e.key === 'Enter') { e.preventDefault(); if (open) onNext(); else if (S.ended) start(); else check(); return; }
        if (open || S.ended) return;
        if (S.q.kind === 'mc') {                                               // A-D veya 1-4 ile seç
            const k = 'abcd'.indexOf(lc(e.key)) >= 0 ? 'abcd'.indexOf(lc(e.key)) : (+e.key - 1);
            if (k >= 0 && k < 4 && S.optBtns[k]) S.optBtns[k].click();
        } else if (e.key === 'Backspace') { e.preventDefault(); del(); }
        else if (e.key.length === 1 && isCh(e.key)) put(e.key);
    });

    const orig = window.switchTab;                                              // app.js'i değiştirmeden sekmeye bağlan
    window.switchTab = function (t) {
        orig(t);
        if (t === 'cloze') {
            syncSnd(); refreshWallet();
            const cat = currentCategory === 'all' ? null : currentCategory;
            if (!S || S.user !== me() || S.category !== cat) { start(); showTab('quiz'); }
            flushPending();
            if (!g('cz-boardview').hidden) loadBoard(true);
        } else {closeAd(false);inp.blur();stopLiveBoard();League.invalidate(g('cz-board'));}
    };
}
init();
flushPending();
})();
```

## cloze.css — dosyanın tamamı

```css
/* Lessogro — cloze.css (Boşluk Doldurma modu). style.css'e dokunmaz. */
#cloze-page{overflow:hidden;position:relative}
.cz-wrap{position:relative;height:100%;display:flex;flex-direction:column;background:#111}
.cz-top{display:flex;align-items:center;gap:12px;padding:14px 16px 6px}
.cz-bar{flex:1;height:14px;background:#2b2b2b;border-radius:8px;overflow:hidden}
.cz-fill{height:100%;width:0;background:#ff9600;border-radius:8px;transition:width .4s,background .3s}
.cz-fill.full{background:#58cc02}
.cz-snd{background:none;border:0;font-size:20px;color:#fff;cursor:pointer}
.cz-stage{flex:1;overflow-y:auto;padding:0 20px 24px;display:flex;flex-direction:column;align-items:center}
.cz-course{font-size:12px;font-weight:700;color:#ff9600;text-transform:uppercase;letter-spacing:1px;margin:4px 0}
.cz-mascot{width:110px;height:110px;flex:none}
.cz-sentence{font-size:19px;line-height:2.5;text-align:center;margin:6px 0 10px;color:#f2f2f2}
.cz-word{display:inline-block;white-space:nowrap;cursor:text;margin:0 2px}
.cz-box{display:inline-flex;align-items:center;justify-content:center;width:30px;height:40px;margin:0 2px;border-radius:8px;background:#1f1f1f;border-bottom:3px solid #4a4a4a;font-weight:800;font-size:20px;color:#fff;transition:.15s}
.cz-box.cur{border-bottom-color:#ff9600;background:#2a2118}
.cz-box.hint{color:#9a9a9a}
.cz-box.ok{border-bottom-color:#58cc02;background:#16330a}
.cz-box.bad{border-bottom-color:#ff4b4b;background:#3a1414}
.cz-hid{position:absolute;opacity:0;width:1px;height:1px;left:-999px}
.cz-bank{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:6px 0 14px}
.cz-key{min-width:44px;height:48px;border:0;border-radius:12px;background:#262626;border-bottom:3px solid #000;color:#fff;font-size:18px;font-weight:700;cursor:pointer}
.cz-key:active{transform:translateY(2px)}
.cz-actions{display:flex;gap:10px;width:100%;max-width:360px}
.cz-del{width:56px;border:0;border-radius:14px;background:#262626;color:#fff;font-size:20px;cursor:pointer}
.cz-check,.cz-drawer button,.cz-again{border:0;border-radius:14px;padding:14px;font-size:16px;font-weight:800;color:#fff;background:#58cc02;box-shadow:0 4px 0 #46a302;cursor:pointer}
.cz-check{flex:1}
.cz-check:disabled{background:#37464f;box-shadow:0 4px 0 #2a363d;color:#7b8c95;cursor:default}
.cz-end{text-align:center;padding-top:10px}
.cz-end h2{font-size:24px;margin:8px 0}
.cz-end p{color:#aaa;margin-bottom:18px}
.cz-drawer{position:absolute;left:0;right:0;bottom:0;z-index:5;padding:18px 20px 22px;border-radius:18px 18px 0 0;transform:translateY(105%);transition:transform .3s cubic-bezier(.2,.9,.3,1.1)}
.cz-drawer.show{transform:none}
.cz-drawer.ok{background:#d7ffb8;color:#3c8c00}
.cz-drawer.bad{background:#ffdfe0;color:#c62828}
.cz-drawer h3{font-size:20px;margin-bottom:6px}
.cz-drawer p{font-size:14px;line-height:1.4;color:#333}
.cz-drawer mark{background:none;font-weight:800;color:inherit}
.cz-source{display:inline-block;margin-top:8px;font-size:12px;color:#333;text-underline-offset:3px}
.cz-drawer button{width:100%;margin-top:14px}
.cz-drawer.bad button{background:#ff4b4b;box-shadow:0 4px 0 #ea2b2b}
/* Maskot */
.cz-mascot .m-body{transform-origin:60px 106px;animation:czBreathe 3s ease-in-out infinite}
.cz-mascot .m-eye{transform-box:fill-box;transform-origin:center;animation:czBlink 4.5s infinite}
.cz-mascot .mo-h,.cz-mascot .mo-s{display:none}
.cz-mascot.happy .mo-i,.cz-mascot.sad .mo-i{display:none}
.cz-mascot.happy .mo-h,.cz-mascot.sad .mo-s{display:inline}
.cz-mascot.happy{animation:czJump .8s}
.cz-mascot.sad{animation:czShake .6s}
@keyframes czBreathe{50%{transform:scale(1.04,.96)}}
@keyframes czBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes czJump{0%,100%{transform:translateY(0)}30%{transform:translateY(-26px) scale(1.05)}50%{transform:scale(1.08,.92)}70%{transform:translateY(-12px)}}
@keyframes czShake{0%,100%{transform:none}20%{transform:translateX(-10px) rotate(-6deg)}40%{transform:translateX(10px) rotate(6deg)}60%{transform:translateX(-7px)}80%{transform:translateX(7px)}}
@media (prefers-reduced-motion:reduce){.cz-mascot,.cz-mascot *,.cz-drawer{animation:none!important;transition:none!important}}

/* ===== v2: 4 şıklı mod, kapat butonu, düzeltmeler ===== */
#cz-play{width:100%;display:flex;flex-direction:column;align-items:center}
.cz-poolmeta{font-size:11px;color:#aaa;text-align:center;margin:0 0 9px}
.cz-visual{width:100%;max-width:360px;margin:0 0 10px;border:1px solid #333;border-radius:16px;overflow:hidden;background:#0b1520;flex:none}
.cz-visual img{display:block;width:100%;height:150px;object-fit:contain}
.cz-visual figcaption{padding:5px 10px;font-size:11px;text-align:center;color:#b9c7d4;background:#101c29}
.cz-stage .cz-mascot{width:66px;height:66px}
.cz-sentence{line-height:1.85}
@media(max-height:700px){.cz-stage .cz-mascot{width:42px;height:42px}.cz-visual img{height:112px}.cz-sentence{font-size:17px}.cz-visual{margin-bottom:5px}}
[hidden]{display:none!important}
.cz-close{background:none;border:0;color:#9a9a9a;font-size:20px;line-height:1;padding:4px;cursor:pointer}
.cz-snd{display:flex;padding:4px}
.cz-prompt{font-size:13px;color:#9a9a9a;margin-top:2px}
#cz-cloze,#cz-mc{width:100%;display:flex;flex-direction:column;align-items:center}
.cz-word.sm .cz-box{width:23px;height:34px;font-size:16px;margin:0 1px}
.cz-key,.cz-opt,.cz-check{touch-action:manipulation;font-family:inherit}
.cz-blank{display:inline-block;min-width:76px;padding:0 8px;margin:0 3px;border-bottom:3px solid #ff9600;color:#ff9600;font-weight:800;text-align:center;line-height:1.4;transition:.2s}
.cz-blank.ok{color:#58cc02;border-color:#58cc02}
.cz-blank.bad{color:#ff4b4b;border-color:#ff4b4b}
#cz-mc{gap:10px;max-width:360px;margin:6px auto 14px}
.cz-opt{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border:2px solid #333;border-bottom-width:4px;border-radius:14px;background:#1c1c1c;color:#fff;font-size:16px;font-weight:600;text-align:left;cursor:pointer;transition:background .15s,border-color .15s,opacity .15s}
.cz-opt:active:not(:disabled){transform:translateY(2px)}
.cz-ltr{flex:none;width:28px;height:28px;border-radius:8px;border:2px solid #444;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:#aaa}
.cz-opt.ok{border-color:#58cc02;background:#16330a}
.cz-opt.ok .cz-ltr{background:#58cc02;border-color:#58cc02;color:#fff}
.cz-opt.bad{border-color:#ff4b4b;background:#3a1414}
.cz-opt.bad .cz-ltr{background:#ff4b4b;border-color:#ff4b4b;color:#fff}
.cz-opt:disabled{cursor:default}
.cz-opt:disabled:not(.ok):not(.bad){opacity:.45}
.cz-opt.glow{animation:czGlow .9s}
.cz-opt.shake{animation:czOptShake .45s}
@keyframes czGlow{0%{box-shadow:0 0 0 0 rgba(88,204,2,.8)}100%{box-shadow:0 0 0 16px rgba(88,204,2,0)}}
@keyframes czOptShake{0%,100%{transform:none}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}
.cz-stars{font-size:40px;letter-spacing:6px;color:#333;margin:4px 0 8px}
.cz-stars .on{color:#ffc800;text-shadow:0 0 14px rgba(255,200,0,.5)}
.cz-ghost{display:block;margin:12px auto 0;background:none;border:0;color:#9a9a9a;font-weight:700;font-size:15px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.cz-opt{animation:none!important}}

/* ===== v3: puan sistemi, sıralama sekmesi, simgeler ===== */
.ico{display:inline-block;vertical-align:-0.18em;flex:none}
.ico-inline{vertical-align:-0.15em;margin-right:2px}
.cz-wrap{min-height:0}
.cz-view{flex:1;display:flex;flex-direction:column;min-height:0;position:relative}
.cz-tabs{display:flex;gap:6px;margin:12px 16px 2px;padding:4px;background:#1a1a1a;border-radius:14px;flex:none}
.cz-tabbtn{flex:1;display:flex;align-items:center;justify-content:center;gap:7px;padding:9px 6px;border:0;border-radius:11px;background:none;color:#9a9a9a;font-size:14px;font-weight:700;font-family:inherit;cursor:pointer;transition:.18s}
.cz-tabbtn.on{background:#2a2a2a;color:#fff;box-shadow:0 1px 0 rgba(255,255,255,.06) inset}
.cz-tabbtn:focus-visible,.cz-iconbtn:focus-visible,.cz-again:focus-visible,.cz-ghost2:focus-visible{outline:2px solid #ff9600;outline-offset:2px}
.cz-del,.cz-close,.cz-snd{display:inline-flex;align-items:center;justify-content:center}
.cz-del .ico{vertical-align:0}
.cz-drawer h3{display:flex;align-items:center;gap:8px}
.cz-drawer h3 .ico{vertical-align:0}

/* Tur sonu */
.cz-end{display:flex;flex-direction:column;align-items:center}
.cz-endh{display:flex;align-items:center;gap:8px;font-size:24px;margin:6px 0 10px}
.cz-endh .ico{color:#ffc800}
.cz-ring{position:relative;width:150px;height:150px;margin:4px auto 6px}
.cz-ring svg{transform:rotate(-90deg)}
.rg-bg{fill:none;stroke:#2b2b2b;stroke-width:12}
.rg-fg{fill:none;stroke:url(#none);stroke:#58cc02;stroke-width:12;stroke-linecap:round;transition:stroke-dashoffset .95s cubic-bezier(.2,.8,.2,1)}
.rg-num{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
.rg-num b{font-size:44px;font-weight:900;color:#fff}
.rg-num span{font-size:13px;color:#9a9a9a;margin-top:4px;font-weight:700}
.cz-stars{display:flex;justify-content:center;gap:6px;font-size:inherit;letter-spacing:0;margin:2px 0 6px}
.cz-stars span{color:#333}
.cz-stars span.on{color:#ffc800;text-shadow:none;filter:drop-shadow(0 0 8px rgba(255,200,0,.45))}
.cz-stars span.on svg{fill:#ffc800}
.cz-sum{text-align:center;color:#aaa;line-height:1.5;margin:4px 0 10px}
.cz-sum b{color:#fff}
.cz-rankline{display:flex;align-items:center;justify-content:center;gap:8px;min-height:38px;padding:9px 16px;margin:0 0 16px;border-radius:12px;background:#1b1b1b;color:#ddd;font-size:14px;font-weight:600;text-align:center}
.cz-rankline b{color:#ffc800;font-size:16px}
.cz-rankline .mut{color:#8a8a8a;font-weight:500}
.cz-rankline .ico{color:#ff9600}
.cz-ghost2{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;max-width:260px;margin:14px auto 0;padding:12px;border:2px solid #333;border-radius:14px;background:none;color:#fff;font-weight:800;font-size:15px;font-family:inherit;cursor:pointer}
.cz-ghost2:active{transform:translateY(2px)}
.cz-again{width:100%;max-width:260px}

/* Yükleniyor noktaları */
.cz-dots{display:inline-flex;gap:4px;align-items:center}
.cz-dots i{width:6px;height:6px;border-radius:50%;background:#ff9600;animation:czDot 1s infinite ease-in-out}
.cz-dots i:nth-child(2){animation-delay:.15s}.cz-dots i:nth-child(3){animation-delay:.3s}
.cz-dots.big i{width:9px;height:9px}
@keyframes czDot{0%,80%,100%{opacity:.25;transform:scale(.8)}40%{opacity:1;transform:scale(1.15)}}

/* Puan tablosu */
.cz-board{flex:1;overflow-y:auto;padding:6px 16px 24px;-webkit-overflow-scrolling:touch}
.cz-bh{display:flex;align-items:center;justify-content:space-between;margin:10px 0 2px}
.cz-bh h2{display:flex;align-items:center;gap:9px;font-size:21px}
.cz-bh h2 .ico{color:#ffc800}
.cz-iconbtn{width:38px;height:38px;border:0;border-radius:12px;background:#1f1f1f;color:#ddd;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.cz-iconbtn.spin .ico{animation:czSpin .8s linear infinite}
@keyframes czSpin{to{transform:rotate(360deg)}}
.cz-bsub{display:flex;align-items:center;gap:6px;color:#8d8d8d;font-size:12.5px;margin:2px 0 14px}
.cz-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.cz-row{display:flex;align-items:center;gap:11px;padding:10px 12px;border-radius:14px;background:#1a1a1a;border:1.5px solid transparent}
.cz-row.me{border-color:#ff9600;background:#241b10}
.cz-row.top.gold{background:linear-gradient(90deg,rgba(255,200,0,.14),#1a1a1a 70%)}
.cz-row.top.silver{background:linear-gradient(90deg,rgba(190,200,215,.12),#1a1a1a 70%)}
.cz-row.top.bronze{background:linear-gradient(90deg,rgba(205,127,50,.14),#1a1a1a 70%)}
.cz-rk,.cz-medal{flex:none;width:30px;height:30px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:15px;color:#8d8d8d}
.cz-medal .ico{vertical-align:0}
.cz-medal.gold{color:#ffc800}.cz-medal.silver{color:#c5ccd6}.cz-medal.bronze{color:#cd7f32}
.cz-av{flex:none;width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#3a3a3a,#252525);display:flex;align-items:center;justify-content:center;font-weight:800;color:#fff;font-size:16px}
.cz-row.me .cz-av{background:linear-gradient(135deg,#ff9600,#ff5500)}
.cz-nm{flex:1;min-width:0;display:flex;flex-direction:column}
.cz-nm b{font-size:15px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cz-nm small,.cz-sc small{font-size:11.5px;color:#8a8a8a}
.cz-sc{flex:none;text-align:right;display:flex;flex-direction:column;line-height:1.1}
.cz-sc b{font-size:20px;font-weight:900;color:#fff}
.cz-row.me .cz-sc b{color:#ffb347}
.cz-gap{text-align:center;color:#555;letter-spacing:4px;margin:8px 0;font-size:12px}
.cz-empty{display:flex;flex-direction:column;align-items:center;gap:12px;padding:44px 20px;color:#8d8d8d;text-align:center;line-height:1.5}
.cz-empty .ico{color:#555}
.cz-hint{display:flex;align-items:center;justify-content:center;gap:7px;color:#8d8d8d;font-size:13px;margin:16px 0 0;text-align:center}
@media (prefers-reduced-motion:reduce){.rg-fg{transition:none}.cz-dots i,.cz-iconbtn.spin .ico{animation:none}}

/* Tur sonu: küçük ekranlarda her şey alt çubuğun üstünde görünsün */
.cz-stage{min-height:0}
.cz-end{width:100%;padding-bottom:20px}
.cz-end .cz-ring{width:124px;height:124px;margin:0 auto 2px}
.cz-end .cz-ring svg{width:124px;height:124px}
.cz-end .rg-num b{font-size:36px}
.cz-end .cz-mascot{display:none}
.cz-endh{font-size:21px;margin:2px 0 6px}
.cz-stars{margin:0 0 2px}
.cz-stars svg{width:26px;height:26px}
.cz-sum{margin:2px 0 8px;font-size:14px}
.cz-rankline{margin:0 0 12px;min-height:34px;padding:7px 14px;font-size:13.5px}
.cz-end .cz-again{padding:12px}
.cz-ghost2{margin-top:10px;padding:10px}
.cz-ghost{margin-top:6px}
@media (max-height:700px){.cz-end .cz-ring,.cz-end .cz-ring svg{width:104px;height:104px}.rg-num b{font-size:30px}}

/* Lig görünümü her telefon yüksekliğinde kalan alanı doldurur ve kendi içinde kayar. */
#cz-boardview:not([hidden]) {display:flex;flex:1 1 0;min-height:0;min-width:0}
#cz-board {flex:1 1 0;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch}

/* ===== v23: Sikke, soru ipucu ve reklam simülasyonu ===== */
.cz-economy {
    display:flex; flex:0 0 auto; flex-wrap:wrap; align-items:center; justify-content:space-between;
    gap:7px 10px; min-width:0; margin:0 12px 8px;
}
.cz-wallet {
    display:flex; flex:0 1 auto; align-items:center; gap:8px; min-width:0;
    min-height:48px; padding:5px 13px 5px 7px;
    border:1px solid rgba(236,187,81,.35); border-radius:15px;
    background:linear-gradient(135deg,rgba(220,164,46,.17),rgba(131,90,20,.08));
    box-shadow:inset 0 1px 0 rgba(255,232,167,.09);
}
.cz-coin { display:block; width:36px; height:32px; flex:0 0 auto; overflow:visible; }
.cz-balance-label { display:flex; flex-direction:column; gap:1px; color:#e5c678; font-size:11px; font-weight:700; line-height:1.15; }
#cz-balance { color:#fff0bc; font-size:21px; font-weight:900; font-variant-numeric:tabular-nums; letter-spacing:.01em; }
.cz-ad-btn {
    display:flex; align-items:center; justify-content:center; gap:7px;
    flex:0 1 auto; min-width:0; min-height:48px; padding:7px 10px;
    border:1px solid #39332a; border-radius:13px; background:#211e18; color:#e9e1d1;
    font-family:inherit; font-size:12px; line-height:1.25; font-weight:700; cursor:pointer; touch-action:manipulation;
    transition:background .16s,border-color .16s,transform .16s;
}
.cz-ad-btn .ico { color:#e5c678; }
.cz-ad-btn small { display:block; color:#e8c96e; font-size:10px; font-weight:700; line-height:1.25; }
.cz-ad-btn:not(:disabled):hover { background:#30281c; border-color:#8f733a; }
.cz-ad-btn:not(:disabled):active { transform:translateY(1px); }
.cz-ad-btn:disabled { opacity:.55; cursor:wait; }
.cz-economy-status {
    flex:1 1 100%; min-width:0; margin:0; padding:7px 10px; border-radius:10px;
    color:#e8d5a5; background:rgba(214,168,70,.08); font-size:12px; line-height:1.4;
    overflow-wrap:anywhere;
}
.cz-tools { display:flex; justify-content:center; align-items:center; width:100%; min-width:0; margin:1px 0 13px; }
.cz-hint-btn {
    display:inline-flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:7px;
    min-height:46px; max-width:100%; padding:9px 15px; border:1px solid #735a28;
    border-bottom-width:3px; border-radius:13px; background:linear-gradient(180deg,#322819,#241f15);
    color:#ffe6a3; font-family:inherit; font-size:14px; line-height:1.25; font-weight:800;
    cursor:pointer; touch-action:manipulation; transition:background .16s,border-color .16s,transform .16s;
}
.cz-hint-cost { padding:3px 6px; border-radius:6px; color:#e8c97d; background:rgba(231,185,85,.1); font-size:10px; font-weight:700; white-space:nowrap; }
.cz-hint-btn:not(:disabled):hover { border-color:#b38d3f; background:#3c2e1b; }
.cz-hint-btn:not(:disabled):active { transform:translateY(2px); }
.cz-hint-btn:disabled { color:#9e9583; background:#22201c; border-color:#403b32; cursor:default; opacity:.6; }
.cz-hint-btn:disabled .cz-hint-cost { color:#a59b84; }
.cz-opt.cz-eliminated { display:none!important; }
.cz-box.hint-fixed:not(.ok):not(.bad) {
    color:#ffe8a6; background:#342919; border-color:#b18a3b;
    box-shadow:inset 0 1px 0 rgba(255,235,171,.11);
}
.cz-ad-btn:focus-visible,.cz-hint-btn:focus-visible,.cz-ad-start:focus-visible,.cz-ad-close:focus-visible {
    outline:2px solid #ffd879; outline-offset:3px;
}

/* Demo ödülü gerçek reklam SDK'sı bağlanana kadar yalnızca yerel ekonomiye yazılır. */
.cz-ad-modal {
    position:fixed; inset:0; z-index:12000; display:flex; align-items:center; justify-content:center;
    padding:calc(16px + env(safe-area-inset-top,0px)) calc(16px + env(safe-area-inset-right,0px))
        calc(16px + env(safe-area-inset-bottom,0px)) calc(16px + env(safe-area-inset-left,0px));
    background:rgba(0,0,0,.78); overflow-y:auto; overscroll-behavior:contain; -webkit-overflow-scrolling:touch;
}
.cz-ad-dialog {
    position:relative; flex:0 1 350px; width:100%; min-width:0; margin:auto;
    max-height:calc(100vh - 32px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));
    padding:20px; overflow-y:auto; border:1px solid #4b3d28; border-radius:22px;
    background:radial-gradient(ellipse at 15% 0%,rgba(209,157,48,.11),transparent 65%),#171615;
    color:#f4efe5; box-shadow:0 22px 90px rgba(0,0,0,.5); -webkit-overflow-scrolling:touch;
}
@supports (height:100dvh) {
    .cz-ad-dialog { max-height:calc(100dvh - 32px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px)); }
}
.cz-ad-heading { display:flex; align-items:center; justify-content:space-between; gap:10px; margin:0 0 10px; }
.cz-ad-heading .cz-coin { width:46px; height:40px; }
#cz-ad-title { margin:0; min-width:0; font-size:20px; line-height:1.25; font-weight:900; overflow-wrap:anywhere; }
#cz-ad-description { margin:0 0 16px; color:#b9b2a6; font-size:13px; line-height:1.55; overflow-wrap:anywhere; }
.cz-ad-stage {
    display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px;
    min-height:132px; padding:16px; margin:0 0 16px;
    border:1px solid #383025; border-radius:15px; background:linear-gradient(135deg,#262017,#1c1a17);
    text-align:center; color:#ebd6a3; font-size:13px; line-height:1.45;
}
.cz-ad-stage > .ico { color:#e8c677; width:30px; height:30px; }
.cz-ad-loader { width:28px; height:28px; flex:none; border:3px solid #4e422d; border-top-color:#f3d183; border-radius:50%; }
.is-running .cz-ad-loader { animation:czAdSpin .85s linear infinite; }
#cz-ad-countdown { color:#fff0ba; font-size:20px; line-height:1.2; font-weight:900; font-variant-numeric:tabular-nums; }
#cz-ad-progress { display:block; width:100%; height:5px; overflow:hidden; border:0; border-radius:99px; background:#3a3022; accent-color:#dfb967; }
#cz-ad-progress::-webkit-progress-bar { background:#3a3022; border-radius:99px; }
#cz-ad-progress::-webkit-progress-value { background:linear-gradient(90deg,#b88a39,#f4d68b); border-radius:99px; transition:width .2s linear; }
#cz-ad-progress::-moz-progress-bar { background:#dfb967; border-radius:99px; }
.cz-ad-start {
    display:block; width:100%; min-height:48px; padding:12px 10px; border:0; border-bottom:3px solid #a5752c;
    border-radius:13px; background:linear-gradient(180deg,#f3d287,#d6ae58); color:#352512;
    font-family:inherit; font-size:13px; line-height:1.3; font-weight:900; cursor:pointer; touch-action:manipulation;
}
.cz-ad-start:not(:disabled):active { transform:translateY(2px); }
.cz-ad-start:disabled { color:#b8a07c; background:#4b3e28; border-bottom-color:#3a3020; cursor:wait; }
.cz-ad-close {
    display:flex; align-items:center; justify-content:center; gap:5px; min-height:44px; min-width:44px;
    padding:8px; border:0; border-radius:10px; background:transparent; color:#aaa195;
    font-family:inherit; font-size:13px; line-height:1.3; font-weight:700; cursor:pointer; touch-action:manipulation;
}
.cz-ad-dialog > .cz-ad-close { width:100%; margin-top:5px; }
.cz-ad-heading .cz-ad-close { flex:0 0 auto; margin:-8px -8px -8px 0; }
.cz-ad-close:hover { color:#f6e0b3; background:rgba(226,192,113,.06); }
@keyframes czAdSpin { to { transform:rotate(360deg); } }

@media (max-width:340px) {
    .cz-economy { margin-left:8px; margin-right:8px; gap:6px; }
    .cz-wallet { padding-right:10px; gap:6px; }
    .cz-ad-btn { padding-left:8px; padding-right:8px; gap:6px; }
    .cz-ad-dialog { padding:16px; border-radius:18px; }
    #cz-ad-title { font-size:18px; }
    .cz-hint-btn { font-size:13px; padding-left:12px; padding-right:12px; }
}
@media (max-height:520px) {
    .cz-economy { margin-bottom:5px; }
    .cz-wallet,.cz-ad-btn { min-height:44px; }
    .cz-wallet .cz-coin { width:31px; height:27px; }
    .cz-tools { margin-bottom:9px; }
    .cz-ad-modal { align-items:flex-start; }
    .cz-ad-dialog { margin:auto; padding:16px; }
    .cz-ad-stage { min-height:96px; padding:12px; margin-bottom:12px; gap:7px; }
}
@media (prefers-reduced-motion:reduce) {
    .cz-ad-btn,.cz-hint-btn,#cz-ad-progress::-webkit-progress-value { transition:none; }
    .is-running .cz-ad-loader { animation:none; }
}
```

## sw.js — dosyanın tamamı

```js
/* Lessogro — Service Worker (v23)
   Uygulama kabuğu: önce ağ, çevrimdışıysa önbellek (eski sürüm app.js/style.css'in takılı kalmasını önler).
   Müzik/görsel isteklerine DOKUNMAZ. */

const CACHE = 'lessogro-v23';
const SHELL = ['./', 'index.html', 'style.css', 'responsive.css', 'viewport.js', 'storage.js', 'fallback-scenes.js', 'fallback-visuals.js', 'media.css', 'media-catalog.js', 'media-sources.js', 'media-engine.js', 'photos.js', 'facts.js', 'config.js', 'leaderboard-reader.js', 'supabase.js', 'backend-league.js', 'extra-facts-science.js', 'extra-facts-social.js', 'extra-facts-humanities.js', 'content-engine.js', 'app.js', 'cloze.js', 'cloze.css', 'league.js', 'league.css', 'icons.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', event => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE).then(cache =>
            Promise.allSettled(SHELL.map(f => cache.add(new Request(f, { cache: 'reload' }))))
        ).catch(() => { })
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
            .then(() => self.clients.claim())
            .catch(() => { })
    );
});

self.addEventListener('fetch', event => {
    const req = event.request;
    if (req.method !== 'GET') return;

    let url;
    try { url = new URL(req.url); } catch (e) { return; }

    if (url.origin !== self.location.origin) return;
    if (/\.(mp3|ogg|m4a|wav|mp4|webm|png|jpe?g|webp|gif|svg)$/i.test(url.pathname) && url.pathname.indexOf('icon-') === -1) return;

    event.respondWith(
        fetch(req).then(res => {
            if (res && res.status === 200 && res.type === 'basic') {
                const copy = res.clone();
                caches.open(CACHE).then(c => c.put(req, copy)).catch(() => { });
            }
            return res;
        }).catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : undefined)))
    );
});
```

## lydia-coin.svg — dosyanın tamamı

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 96" fill="none" role="img" aria-labelledby="lydia-coin-title lydia-coin-desc">
  <title id="lydia-coin-title">Lidya altın sikkesi</title>
  <desc id="lydia-coin-desc">Antik bir altın sikkenin üzerinde karşılıklı aslan ve boğa başlarını temsil eden özgün stilize kabartma.</desc>
  <defs>
    <linearGradient id="coin-gold" x1="20" y1="9" x2="88" y2="91" gradientUnits="userSpaceOnUse">
      <stop stop-color="#fff0ad"/><stop offset=".23" stop-color="#dfb855"/><stop offset=".5" stop-color="#f3d582"/><stop offset=".78" stop-color="#b7842e"/><stop offset="1" stop-color="#74501c"/>
    </linearGradient>
    <linearGradient id="coin-field" x1="35" y1="14" x2="75" y2="80" gradientUnits="userSpaceOnUse">
      <stop stop-color="#f7dea1"/><stop offset=".45" stop-color="#d0a64e"/><stop offset="1" stop-color="#be8c35"/>
    </linearGradient>
    <linearGradient id="coin-relief" x1="37" y1="24" x2="74" y2="68" gradientUnits="userSpaceOnUse">
      <stop stop-color="#fff0b6"/><stop offset=".55" stop-color="#e7bf6a"/><stop offset="1" stop-color="#bd8837"/>
    </linearGradient>
  </defs>
  <path d="M55 3C77 1 96 10 104 30c9 21 5 40-10 52C82 93 62 95 42 92 20 90 7 78 4 60 1 43 7 26 19 15 29 6 42 4 55 3Z" fill="#503816" opacity=".25" transform="translate(0 2)"/>
  <path d="M55 3C77 1 96 10 104 30c9 21 5 40-10 52C82 93 62 95 42 92 20 90 7 78 4 60 1 43 7 26 19 15 29 6 42 4 55 3Z" fill="url(#coin-gold)" stroke="#9a7129" stroke-width="1.5"/>
  <path d="M54 9C75 7 92 15 99 33c7 17 4 34-9 45C77 88 59 89 43 86 24 84 13 75 10 58 7 42 15 27 25 18 33 12 43 10 54 9Z" fill="url(#coin-field)" stroke="#fff0b0" stroke-opacity=".65" stroke-width="2"/>
  <path d="M20 29C30 13 49 10 68 11M15 64c5 15 17 22 34 23" stroke="#fff5c8" stroke-opacity=".52" stroke-width="2.2" stroke-linecap="round"/>
  <g fill="none" stroke="#8d6021" stroke-opacity=".34" stroke-linecap="round">
    <path d="m22 17 2 3m10-8 1 3m49 1-1 3m15 10-3 1m5 33-3-1m-15 21-2-3m-36 10 1-3m-30-16 3-1m-7-23 3 1"/>
    <path d="m21 75 6 1m61-8 4 2m-9-44 4-1m-61 5 4-3" stroke-opacity=".22"/>
  </g>
  <!-- Aslan: sağa bakan baş, kıvrımlı yele, kabartma kaş ve ağız. -->
  <path d="M30 30c-6 1-11 7-13 14-3 10 1 22 10 26l13-2 8-7-2-8 9-7-2-6-9-3-4-8-10 1Z" fill="#916224" opacity=".6" transform="translate(1.4 1.7)"/>
  <path d="M30 30c-6 1-11 7-13 14-3 10 1 22 10 26l13-2 8-7-2-8 9-7-2-6-9-3-4-8-10 1Z" fill="url(#coin-relief)" stroke="#a4762d" stroke-width="1.4" stroke-linejoin="round"/>
  <g stroke="#916323" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M32 34c-6 2-9 6-10 11m7-8-4 10m2-1-5 8m7-2-5 9m8-5-4 10m8-7-2 7"/>
    <path d="m36 37 7 1 5 4-8 2-3 8 4 8 7-1M43 47l7-1m-10 9 6-2M32 30l1-7 7 6" fill="none"/>
  </g>
  <path d="m36 35 7 1m-3 4 3 1m-15 7-5 9m8-4-3 9" stroke="#fff1b9" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="43" cy="41" r="1.6" fill="#71501f"/>
  <path d="m52 41 2 4-4 2m-7 12 5-1" stroke="#72501c" stroke-width="1.8" stroke-linecap="round"/>
  <!-- Boğa: sola bakan baş, kıvrık boynuzlar, kulak ve boyun çizgileri. -->
  <path d="m70 35 9-5 10 7 4 24-9 8-14-5-1-10-12-5 1-8 10-3 2-3Z" fill="#916224" opacity=".6" transform="translate(1.4 1.7)"/>
  <path d="m70 35 9-5 10 7 4 24-9 8-14-5-1-10-12-5 1-8 10-3 2-3Z" fill="url(#coin-relief)" stroke="#a4762d" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M71 36c-5-1-8-5-6-11 3 5 6 6 10 5m3 2c-1-6 2-10 7-11-2 6-2 10 1 15m-5 2 9-1-5 8" fill="url(#coin-relief)" stroke="#956927" stroke-width="1.9" stroke-linejoin="round"/>
  <path d="m69 41-7 2-2 5 9 2 5 9m4-12 3 16m3-18 3 17m-14-3 2 9" stroke="#946625" stroke-width="2" stroke-linecap="round"/>
  <path d="m74 38-6 3m11 7 2 12m5-12 1 9" stroke="#fff0b6" stroke-width="1.5" stroke-linecap="round"/>
  <circle cx="69" cy="44" r="1.6" fill="#71501f"/>
  <path d="m59 44-1 4 6 2m-1-7h2" stroke="#72501c" stroke-width="1.7" stroke-linecap="round"/>
  <path d="M28 75c15 3 39 3 57-1" stroke="#9d702b" stroke-width="4.8" stroke-linecap="round"/>
  <path d="M29 73c17 2 38 2 55-1" stroke="#f7dda0" stroke-width="2.8" stroke-linecap="round"/>
</svg>
```

