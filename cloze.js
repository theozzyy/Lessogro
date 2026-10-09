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
