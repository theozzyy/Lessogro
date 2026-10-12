# Lessogro v48 — Test görseli koruması ve Haftalık Lig

Bu arayüz güncellemesi için yeni SQL veya Cron adımı yoktur. README.md açıklamasını oku. Aşağıdaki dosyaları bütünüyle değiştir; aynı işlevi eski kodun altına ikinci kez ekleme.

## dersreels/cloze.js

```javascript
/* Lessogro v45 — Adil cevap karşılaştırması ve tek yazım uyarısı.
   StudyBank'teki konu havuzunu kullanır; app.js ve league.js'ten sonra yüklenir. */
(() => {
const TOTAL = 5, TR = 'abcçdefgğhıijklmnoöprsştuüvyz', EN = 'abcdefghijklmnopqrstuvwxyz', DIG = '0123456789', KEY = 'Lessogro_ClozeProg_v1';
const PRAISE = ['Harika gidiyorsun!', 'Tam isabet!', 'Süpersin!', 'Muhteşem!'];
const POINTS_FULL = 100;                       // tur = 100 puan
const g = id => document.getElementById(id);
const lang = f => f?.language === 'en' ? 'en' : 'tr';
const lc = (s, f = S?.q?.f) => String(s).toLocaleLowerCase(lang(f));
const uc = (s, f = S?.q?.f) => String(s).toLocaleUpperCase(lang(f));
const isCh = c => /^[\p{L}\p{N}]$/u.test(c);
const prog = () => {
    try {
        const u = economyOwner(), scoped = KEY + '::' + u;
        const saved = StudyStorage.getItem(scoped);
        if (saved) return JSON.parse(saved) || {};
        if (document.documentElement.dataset.boot !== 'loading' && !cloudMode() && u !== '_guest' && !StudyStorage.getItem(KEY + '::migrated')) {
            const old = JSON.parse(StudyStorage.getItem(KEY)) || {};
            StudyStorage.setItem(scoped, JSON.stringify(old));
            StudyStorage.setItem(KEY + '::migrated', u);
            return old;
        }
    } catch (e) { }
    return {};
};
const saveProg = p => { try { StudyStorage.setItem(KEY + '::' + economyOwner(), JSON.stringify(p)); } catch (e) { } };
let S = null;
let selection = { course:null, unit:'', topic:'', level:'' }, selectionChosen = false;
let viewMode = 'path', scoredRound = null, inkOfferLessonId = '';
let pathOpening = false, inkStartIntent = null;
let inkTimer = 0, inkSyncJob = null, inkBuyBusy = false, inkBuyConfirmation = null;
let lastInkOwner = '', lastInkLevel = null;
let resourcePanel = null;
const PRACTICE_DRAFT_KEY = 'Lessogro_PracticeDraft_v1::', PRACTICE_HISTORY_KEY = 'Lessogro_PracticeHistory_v1::';
const DRAFT_KEY = 'Lessogro_LessonDraft_v1::';
const SELECTION_KEY = 'Lessogro_LessonSelection_v1::';
let selectionOwner = '';
function restoreSelection() {
    selectionOwner = economyOwner();
    let saved = null;
    try { saved = JSON.parse(StudyStorage.getItem(SELECTION_KEY + selectionOwner) || 'null'); } catch (_) {}
    const valid = saved && (saved.course === null || StudyLessons.courses.includes(saved.course));
    selection = valid ? {course:saved.course,unit:typeof saved.unit === 'string' ? saved.unit : '',topic:typeof saved.topic === 'string' ? saved.topic : '',level:typeof saved.level === 'string' ? saved.level : ''}
        : {course:feedCourse() || StudyLessons.courses[0] || null,unit:'',topic:'',level:''};
    selectionChosen = !!valid;
}
function saveSelection() {
    selectionOwner = economyOwner();
    try { StudyStorage.setItem(SELECTION_KEY + selectionOwner,JSON.stringify(selection)); } catch (_) {}
}

const SIKKE = Object.freeze({ prefix:'Lessogro_Sikke_v1::', initial:50, hint:10, reward:10, adMs:2500 });
const DAILY_COINS = Object.freeze({ prefix:'Lessogro_Streak_v1::', testCap:10, login:3, receipts:64 });
let walletOwner = '', walletBalance = 0, walletQueue = Promise.resolve(), hintBusy = false;
const walletInitialising = new Set();
const loginRewardJobs = new Map();
let dailyBoundaryTimer = 0, loginNoticeTimer = 0;
let adJob = null, economyTimer = 0;
// COIN_SVG_INLINE: Özgün Lidya aslan/boğa sikkesi; ağ isteği gerektirmez.
const COIN_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 112 96\" fill=\"none\" role=\"img\" aria-labelledby=\"lydia-coin-title lydia-coin-desc\">\n  <title id=\"lydia-coin-title\">Lidya altın sikkesi</title>\n  <desc id=\"lydia-coin-desc\">Antik bir altın sikkenin üzerinde karşılıklı aslan ve boğa başlarını temsil eden özgün stilize kabartma.</desc>\n  <defs>\n    <linearGradient id=\"coin-gold\" x1=\"20\" y1=\"9\" x2=\"88\" y2=\"91\" gradientUnits=\"userSpaceOnUse\">\n      <stop stop-color=\"#fff0ad\"/><stop offset=\".23\" stop-color=\"#dfb855\"/><stop offset=\".5\" stop-color=\"#f3d582\"/><stop offset=\".78\" stop-color=\"#b7842e\"/><stop offset=\"1\" stop-color=\"#74501c\"/>\n    </linearGradient>\n    <linearGradient id=\"coin-field\" x1=\"35\" y1=\"14\" x2=\"75\" y2=\"80\" gradientUnits=\"userSpaceOnUse\">\n      <stop stop-color=\"#f7dea1\"/><stop offset=\".45\" stop-color=\"#d0a64e\"/><stop offset=\"1\" stop-color=\"#be8c35\"/>\n    </linearGradient>\n    <linearGradient id=\"coin-relief\" x1=\"37\" y1=\"24\" x2=\"74\" y2=\"68\" gradientUnits=\"userSpaceOnUse\">\n      <stop stop-color=\"#fff0b6\"/><stop offset=\".55\" stop-color=\"#e7bf6a\"/><stop offset=\"1\" stop-color=\"#bd8837\"/>\n    </linearGradient>\n  </defs>\n  <path d=\"M55 3C77 1 96 10 104 30c9 21 5 40-10 52C82 93 62 95 42 92 20 90 7 78 4 60 1 43 7 26 19 15 29 6 42 4 55 3Z\" fill=\"#503816\" opacity=\".25\" transform=\"translate(0 2)\"/>\n  <path d=\"M55 3C77 1 96 10 104 30c9 21 5 40-10 52C82 93 62 95 42 92 20 90 7 78 4 60 1 43 7 26 19 15 29 6 42 4 55 3Z\" fill=\"url(#coin-gold)\" stroke=\"#9a7129\" stroke-width=\"1.5\"/>\n  <path d=\"M54 9C75 7 92 15 99 33c7 17 4 34-9 45C77 88 59 89 43 86 24 84 13 75 10 58 7 42 15 27 25 18 33 12 43 10 54 9Z\" fill=\"url(#coin-field)\" stroke=\"#fff0b0\" stroke-opacity=\".65\" stroke-width=\"2\"/>\n  <path d=\"M20 29C30 13 49 10 68 11M15 64c5 15 17 22 34 23\" stroke=\"#fff5c8\" stroke-opacity=\".52\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <g fill=\"none\" stroke=\"#8d6021\" stroke-opacity=\".34\" stroke-linecap=\"round\">\n    <path d=\"m22 17 2 3m10-8 1 3m49 1-1 3m15 10-3 1m5 33-3-1m-15 21-2-3m-36 10 1-3m-30-16 3-1m-7-23 3 1\"/>\n    <path d=\"m21 75 6 1m61-8 4 2m-9-44 4-1m-61 5 4-3\" stroke-opacity=\".22\"/>\n  </g>\n  <!-- Aslan: sağa bakan baş, kıvrımlı yele, kabartma kaş ve ağız. -->\n  <path d=\"M30 30c-6 1-11 7-13 14-3 10 1 22 10 26l13-2 8-7-2-8 9-7-2-6-9-3-4-8-10 1Z\" fill=\"#916224\" opacity=\".6\" transform=\"translate(1.4 1.7)\"/>\n  <path d=\"M30 30c-6 1-11 7-13 14-3 10 1 22 10 26l13-2 8-7-2-8 9-7-2-6-9-3-4-8-10 1Z\" fill=\"url(#coin-relief)\" stroke=\"#a4762d\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>\n  <g stroke=\"#916323\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M32 34c-6 2-9 6-10 11m7-8-4 10m2-1-5 8m7-2-5 9m8-5-4 10m8-7-2 7\"/>\n    <path d=\"m36 37 7 1 5 4-8 2-3 8 4 8 7-1M43 47l7-1m-10 9 6-2M32 30l1-7 7 6\" fill=\"none\"/>\n  </g>\n  <path d=\"m36 35 7 1m-3 4 3 1m-15 7-5 9m8-4-3 9\" stroke=\"#fff1b9\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <circle cx=\"43\" cy=\"41\" r=\"1.6\" fill=\"#71501f\"/>\n  <path d=\"m52 41 2 4-4 2m-7 12 5-1\" stroke=\"#72501c\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <!-- Boğa: sola bakan baş, kıvrık boynuzlar, kulak ve boyun çizgileri. -->\n  <path d=\"m70 35 9-5 10 7 4 24-9 8-14-5-1-10-12-5 1-8 10-3 2-3Z\" fill=\"#916224\" opacity=\".6\" transform=\"translate(1.4 1.7)\"/>\n  <path d=\"m70 35 9-5 10 7 4 24-9 8-14-5-1-10-12-5 1-8 10-3 2-3Z\" fill=\"url(#coin-relief)\" stroke=\"#a4762d\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>\n  <path d=\"M71 36c-5-1-8-5-6-11 3 5 6 6 10 5m3 2c-1-6 2-10 7-11-2 6-2 10 1 15m-5 2 9-1-5 8\" fill=\"url(#coin-relief)\" stroke=\"#956927\" stroke-width=\"1.9\" stroke-linejoin=\"round\"/>\n  <path d=\"m69 41-7 2-2 5 9 2 5 9m4-12 3 16m3-18 3 17m-14-3 2 9\" stroke=\"#946625\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"m74 38-6 3m11 7 2 12m5-12 1 9\" stroke=\"#fff0b6\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <circle cx=\"69\" cy=\"44\" r=\"1.6\" fill=\"#71501f\"/>\n  <path d=\"m59 44-1 4 6 2m-1-7h2\" stroke=\"#72501c\" stroke-width=\"1.7\" stroke-linecap=\"round\"/>\n  <path d=\"M28 75c15 3 39 3 57-1\" stroke=\"#9d702b\" stroke-width=\"4.8\" stroke-linecap=\"round\"/>\n  <path d=\"M29 73c17 2 38 2 55-1\" stroke=\"#f7dda0\" stroke-width=\"2.8\" stroke-linecap=\"round\"/>\n</svg>";
function coinIcon(prefix) {
    return COIN_SVG.replace(/\b(lydia-coin-title|lydia-coin-desc|coin-gold|coin-field|coin-relief)\b/g, id => prefix + '-' + id)
        .replace('<svg ', '<svg class="cz-coin" ');
}

const SVG = (p) => `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICON_MUSIC = SVG('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>');
const MUSIC_BUTTON_CONTENT = ICON_MUSIC.replace('<svg ', '<svg class="focus-music-icon" aria-hidden="true" ') + '<span class="focus-music-dot" aria-hidden="true"></span>';

const MASCOT = `<div id="cz-mascot" class="cz-mascot"><div class="cz-owl-breathe"><img class="cz-owl-image" src="mascot-owl.png" alt="Lessogro baykuş maskotu" decoding="async"></div></div>`;

const INK_DROP = '<svg viewBox="0 0 24 28" aria-hidden="true"><path d="M12 2C9 7 4 12 4 18a8 8 0 0 0 16 0c0-6-5-11-8-16Z"/></svg>';
function inkPanel(id, compact = false) {
    const drops = `<span class="cz-ink-drops" aria-hidden="true">${Array.from({length:5},() => '<span class="cz-ink-drop">' + INK_DROP + '</span>').join('')}</span>`;
    const count = '<strong class="cz-ink-count">—</strong>';
    const level = compact ? count + drops : '<div class="cz-ink-level">' + count + drops + '</div>';
    const tools = compact ? '' : `<div class="cz-ink-tools"><button type="button" id="cz-ink-buy-path" class="cz-ink-buy"><span class="cz-ink-buy-title">+1 Mürekkep</span><span class="cz-ink-buy-price"><span aria-hidden="true">${coinIcon('ink-buy')}</span><span>· 30 Sikke</span></span></button><button type="button" id="cz-practice-path" class="cz-practice-btn"><span>Ücretsiz</span> <span>Alıştırma</span></button></div>`;
    return `<section id="${id}" class="cz-ink-panel${compact ? ' is-compact' : ''}" aria-label="Mürekkep durumu"><span class="cz-inkwell" aria-hidden="true"></span><div class="cz-ink-copy"><span class="cz-ink-label">Mürekkep</span>${level}<p class="cz-ink-timer"></p></div>${tools}</section>`;
}
const MARKUP = `<div class="cz-wrap">
<div class="cz-brand-row"><div class="cz-brand">Lesso<span>gro</span></div><button type="button" id="cz-resource-pill" class="cz-resource-pill" aria-label="Sikke ve Mürekkep kaynaklarını göster" aria-haspopup="dialog" aria-controls="cz-resource-dialog" aria-expanded="false"><span class="cz-resource-coins"><span aria-hidden="true">${coinIcon('capsule')}</span><strong id="cz-resource-coins">—</strong></span><span class="cz-resource-divider" aria-hidden="true"></span><span class="cz-resource-ink"><span class="cz-inkwell" aria-hidden="true"></span><strong id="cz-resource-ink">—</strong></span><span class="cz-resource-chevron" aria-hidden="true">${SVG('<path d="m9 5 7 7-7 7"/>')}</span></button></div>
<div class="cz-heading" data-path-header="true"><div class="cz-tabs" role="tablist" aria-label="Test ve lig"><button type="button" id="cz-tab-quiz" class="cz-tabbtn on" role="tab" aria-controls="cz-quizview" aria-selected="true" tabindex="0"><span data-ico="pencil" data-size="16"></span>Test</button><button type="button" id="cz-tab-board" class="cz-tabbtn" role="tab" aria-controls="cz-boardview" aria-selected="false" tabindex="-1"><span data-ico="trophy" data-size="16"></span>Lig</button></div></div>
<div id="cz-quizview" class="cz-view" role="tabpanel" aria-labelledby="cz-tab-quiz">
<div id="cz-test-top" class="cz-top" hidden><button type="button" id="cz-close" class="cz-close" aria-label="Ders yoluna geri dön">${SVG('<path d="m15 5-7 7 7 7"/>')}</button><h2 class="cz-test-heading">Test</h2><button type="button" id="cz-quiz-resources" class="cz-quiz-resources" aria-label="Test kaynaklarını aç" aria-haspopup="dialog" aria-controls="cz-resource-dialog" aria-expanded="false"><span class="cz-quiz-coin cz-resource-coins"><span aria-hidden="true">${coinIcon('quiz-capsule')}</span><strong id="cz-quiz-coins">—</strong></span><span class="cz-resource-divider" aria-hidden="true"></span><span class="cz-quiz-ink cz-resource-ink"><span class="cz-inkwell" aria-hidden="true"></span><strong id="cz-quiz-ink">—</strong></span></button></div>
<div id="cz-question-progress" class="cz-question-progress" hidden><div class="cz-bar" role="progressbar" aria-label="Test sorusu ilerlemesi" aria-valuemin="0" aria-valuemax="5"><div id="cz-fill" class="cz-fill"></div></div><span id="cz-step" aria-live="polite">—</span></div><div hidden>${inkPanel('cz-ink-header',true)}</div>
<div id="cz-economy-home" hidden></div><div id="cz-economy" class="cz-economy"><div class="cz-wallet">${coinIcon('wallet')}<span class="cz-balance-label">Sikke<span id="cz-balance" aria-live="polite" aria-atomic="true">—</span></span></div><button type="button" id="cz-watch-ad" class="cz-ad-btn" aria-haspopup="dialog" aria-controls="cz-ad-modal"><span aria-hidden="true">🎬</span><span>Reklam İzle<small>+10 Sikke</small></span></button><p id="cz-economy-status" class="cz-economy-status" role="status" hidden></p></div>
<p id="cz-path-notice" class="cz-path-notice" role="status" aria-live="polite" hidden></p><details id="cz-selection" class="cz-selection"><summary aria-label="Ders ve konu seçimi"><span class="cz-selection-caption">Ders</span><strong id="cz-selection-label">Tüm dersler</strong></summary><div class="cz-selection-fields"><label>Ders<select id="cz-course-select" aria-label="Test dersi"></select></label><label id="cz-unit-field" hidden>Ünite<select id="cz-unit-select" aria-label="Test ünitesi"></select></label><label>Konu<select id="cz-topic-select" aria-label="Test konusu"></select></label><label id="cz-level-field" hidden>Seviye<select id="cz-level-select" aria-label="İngilizce seviyesi"></select></label><button type="button" id="cz-start-selection" class="cz-selection-start">Ders Yolunu Göster</button></div><p id="cz-selection-progress" class="cz-selection-progress"></p></details><div id="cz-path"></div><div id="cz-stage" class="cz-stage" hidden><div id="cz-question-context" class="cz-question-context">${MASCOT}<div class="cz-question-context-copy"><div id="cz-course" class="cz-course"></div><h2 id="cz-lesson-title" class="cz-lesson-title"></h2><div id="cz-poolmeta" class="cz-poolmeta"></div></div></div>
<div id="cz-play"><p id="cz-practice-badge" class="cz-practice-badge" hidden>ÜCRETSİZ ALIŞTIRMA · Puan ve ödül yok</p><figure class="cz-visual" hidden><img id="cz-art" alt="" decoding="async" hidden><figcaption><span id="cz-artcap">Konu görseli</span><span id="cz-artcredit" class="photo-credit"></span></figcaption></figure><p id="cz-sentence" class="cz-sentence"></p><div id="cz-prompt" class="cz-prompt"></div>
<div id="cz-cloze"><div id="cz-answer-boxes" class="cz-answer-boxes" role="group" aria-label="Cevap kutuları" hidden></div><input id="cz-input" class="cz-hid" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Cevabı yaz">
<label class="cz-text-answer" for="cz-answer-text">Cevabın<input id="cz-answer-text" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="160" placeholder="Cevabı yaz" aria-describedby="cz-hint-letters cz-question-notice"></label><p id="cz-hint-letters" class="cz-hint-letters" aria-live="polite" hidden></p><div id="cz-bank" class="cz-bank"></div>
</div>
<div id="cz-mc" role="group" aria-label="Seçenekler"></div><div class="cz-actions cz-answer-controls"><button type="button" id="cz-del" class="cz-del" aria-label="Son harfi sil"><span data-ico="backsp" data-size="22"></span></button><button type="button" id="cz-check" class="cz-check" disabled><span data-ico="checkc" data-size="20"></span><span>Kontrol et</span></button></div><div class="cz-tools"><button type="button" id="cz-hint-btn" class="cz-hint-btn" aria-describedby="cz-question-notice"><span aria-hidden="true">💡</span><span id="cz-hint-label">İpucu Kullan</span><span id="cz-hint-cost" class="cz-hint-cost"></span></button><button type="button" id="cz-low-balance" class="cz-resource-link" aria-haspopup="dialog" aria-controls="cz-resource-dialog" hidden>İpucu için Sikke yetersiz · Kaynakları aç</button></div><p id="cz-question-notice" class="cz-question-notice" role="status" hidden></p></div>
<div id="cz-end" class="cz-end" hidden></div></div>
<section id="cz-ink-pause" class="cz-ink-pause" role="region" aria-labelledby="cz-ink-pause-title" hidden><h2 id="cz-ink-pause-title" class="cz-ink-pause-title" tabindex="-1">Mürekkep bitti</h2><div class="cz-ink-pause-art"><span class="cz-inkwell is-empty" aria-hidden="true"></span></div><p id="cz-ink-pause-description" class="cz-ink-pause-description"></p><p id="cz-ink-pause-timer" class="cz-ink-timer" aria-live="off"></p><p id="cz-ink-checkpoint" class="cz-ink-pause-description" hidden></p><div id="cz-ink-answerfeedback" class="cz-ink-answerfeedback" hidden></div><div class="cz-ink-pause-actions"><button type="button" id="cz-ink-resume" class="cz-ghost2" disabled>Teste Devam Et</button><button type="button" id="cz-ink-buy" class="cz-ink-buy">+1 Mürekkep · 30 Sikke</button><button type="button" id="cz-ink-practice" class="cz-practice-btn">Ücretsiz Alıştırma</button><button type="button" id="cz-ink-path-btn" class="cz-ghost2">Ders Yoluna Dön</button><button type="button" id="cz-ink-league" class="cz-ghost2">Ligi Gör</button></div></section><div id="cz-drawer" class="cz-drawer" aria-live="polite"></div></div>
<div id="cz-boardview" class="cz-view" role="tabpanel" aria-labelledby="cz-tab-board" hidden><div id="cz-board" class="cz-board"></div></div></div>
<div id="cz-resource-overlay" class="cz-resource-overlay" hidden><section id="cz-resource-dialog" class="cz-resource-sheet" role="dialog" aria-modal="true" aria-labelledby="cz-resource-title" aria-describedby="cz-resource-description" tabindex="-1"><div class="cz-resource-heading"><h2 id="cz-resource-title">Kaynaklar</h2><button type="button" id="cz-resource-close" aria-label="Kaynak panelini kapat">${SVG('<path d="m6 6 12 12M18 6 6 18"/>')}</button></div><p id="cz-resource-description">Test girişleri ücretsiz. Mürekkebini bekleyerek veya isteğe bağlı bir kademe satın alarak yenileyebilirsin.</p><div id="cz-resource-wallet-slot"></div>${inkPanel('cz-ink-path')}</section></div>
<div id="cz-ad-modal" class="cz-ad-modal" role="dialog" aria-modal="true" aria-labelledby="cz-ad-title" aria-describedby="cz-ad-description" hidden><div class="cz-ad-dialog" tabindex="-1"><div class="cz-ad-heading">${coinIcon('ad')}<h2 id="cz-ad-title">Reklam simülasyonu</h2><button type="button" id="cz-ad-close" class="cz-ad-close" aria-label="Simülasyonu kapat">✕</button></div><p id="cz-ad-description">Bu bir reklam demosudur. 2,5 saniyelik simülasyonu tamamlayarak 10 Sikke kazanabilirsin. Kapatırsan veya uygulamadan ayrılırsan ödül verilmez.</p><div id="cz-ad-stage" class="cz-ad-stage"><div class="cz-ad-loader" aria-hidden="true"></div><strong id="cz-ad-countdown" role="status">+10 Sikke</strong><progress id="cz-ad-progress" max="100" value="0" aria-label="Reklam simülasyonu ilerlemesi"></progress></div><button type="button" id="cz-ad-start" class="cz-ad-start">Simülasyonu Başlat (+10 Sikke)</button></div></div>`;

// ---------- Yerel Sikke cüzdanı: lig puanından bağımsız ----------
const cloudMode = () => !!window.StudyAccount?.isCloud();
const cloudReady = () => !cloudMode() || StudyAccount.isReady();
function economyOwner() {
    try { return StudyAccount.owner() || me() || 'guest'; } catch { return 'guest'; }
}
function cloudOperation(kind,id,payload={}) {
    return StudyAccount.operation(kind,id,payload).then(outcome => {refreshWallet();return outcome;}).catch(() => ({ok:false,reason:'connection'}));
}
const walletKey = owner => SIKKE.prefix + owner;
const dailyKey = owner => DAILY_COINS.prefix + owner;
function localRewardDay(date = null) {
    if (cloudMode() && StudyAccount.snapshot()) return StudyAccount.day(date || new Date(StudyAccount.now()));
    date ||= new Date();
    return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0')
        + '-' + String(date.getDate()).padStart(2, '0'); // UTC/toISOString kullanılmaz.
}
const validRewardDay = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
function legacyBalance(owner) {
    const raw = StudyStorage.getItem(walletKey(owner));
    const value = raw !== null && /^\d+$/.test(raw) ? Number(raw) : NaN;
    return Number.isSafeInteger(value) && value >= 0 ? value : null;
}
function rawDailyRecord(owner) {
    const raw = StudyStorage.getItem(dailyKey(owner));
    if (raw === null) return {};
    try {
        const record = JSON.parse(raw);
        if (record && typeof record === 'object' && !Array.isArray(record)) return record;
    } catch { }
    // Bozuk günlük kayıt yeniden ücretsiz ödül üretmesin; cüzdanın eski bakiyesi korunur.
    return { rewardDay:localRewardDay(), dailyTestCoinsEarned:DAILY_COINS.testCap,
        lastLoginDate:localRewardDay(), ink:null };
}
function storedBalance(owner) {
    const value = rawDailyRecord(owner).walletBalance;
    return Number.isSafeInteger(value) && value >= 0 ? value : legacyBalance(owner);
}
const readBalance = owner => storedBalance(owner) ?? (cloudMode() ? null : SIKKE.initial); // 0 bakiye yeniden 50 olmaz.
function readDailyRecord(owner) {
    const record = rawDailyRecord(owner), today = localRewardDay();
    const savedDay = validRewardDay(record.rewardDay) ? record.rewardDay : today;
    const earned = record.dailyTestCoinsEarned === undefined ? 0 : record.dailyTestCoinsEarned;
    const safeEarned = Number.isInteger(earned) && earned >= 0 && earned <= DAILY_COINS.testCap
        ? earned : DAILY_COINS.testCap;
    const lastLoginDate = record.lastLoginDate === undefined || record.lastLoginDate === '' ? ''
        : validRewardDay(record.lastLoginDate) ? record.lastLoginDate : today;
    return { ...record, economyVersion:1, walletBalance:readBalance(owner),
        rewardDay:savedDay < today ? today : savedDay,
        dailyTestCoinsEarned:savedDay < today ? 0 : safeEarned,
        lastLoginDate,
        rewardedTestRounds:Array.isArray(record.rewardedTestRounds)
            ? record.rewardedTestRounds.filter(id => typeof id === 'string' && id.length > 0 && id.length <= 160)
                .slice(-DAILY_COINS.receipts) : [] };
}
function economyNotice(text = '', ms = 0) {
    clearTimeout(economyTimer);
    const line = g('cz-economy-status'); if (!line) return;
    line.textContent = text; line.hidden = !text;
    const pathLine = g('cz-path-notice');
    if (pathLine) { pathLine.textContent = text; pathLine.hidden = !text || viewMode !== 'path' || g('cz-quizview').hidden || !!resourcePanel; }
    syncQuestionNotice();
    if (text && ms) economyTimer = setTimeout(() => { economyNotice(); updateHint(); }, ms);
}
// Küçük işlem geri bildirimi; reklam/yenileme kontrolleri kaynak panelinde kalır.
function syncQuestionNotice() {
    const line = g('cz-question-notice'); if (!line) return;
    const text = (!S?.locked && S?.q?.spellingNotice) || g('cz-economy-status')?.textContent || '';
    line.textContent = text;
    line.hidden = !text || text === 'Yetersiz Sikke! Reklam izleyerek sikke kazanabilirsin.'
        || viewMode !== 'quiz' || g('cz-quizview').hidden || !!resourcePanel;
}
function refreshWallet() {
    walletOwner = economyOwner(); walletBalance = readBalance(walletOwner);
    // Başlangıç kaydı da harcamalarla aynı kilitte yapılır; diğer sekmenin yeni bakiyesini ezmez.
    if (document.documentElement.dataset.boot !== 'loading' && !cloudMode() && storedBalance(walletOwner) === null && !walletInitialising.has(walletOwner)) {
        const owner = walletOwner; walletInitialising.add(owner);
        changeWallet(owner, () => ({ delta:0 })).finally(() => walletInitialising.delete(owner));
    }
    if (g('cz-balance')) g('cz-balance').textContent = walletBalance === null ? '—' : String(walletBalance);
    if (g('cz-resource-coins')) g('cz-resource-coins').textContent = walletBalance === null ? '—' : String(walletBalance);
    if (g('cz-quiz-coins')) g('cz-quiz-coins').textContent = walletBalance === null ? '—' : String(walletBalance);
    if (g('cz-watch-ad')) g('cz-watch-ad').disabled = !!adJob;
    updateHint(); refreshInk();
}

// Yalnız görünüm: mevcut kaynak kontrolleri taşınır, bakiye/işlem mantığı çoğaltılmaz.
function syncResourceVisibility() {
    const path = viewMode === 'path' && !g('cz-quizview').hidden;
    g('cz-resource-pill').hidden = !path;
    g('cloze-page').querySelector('.cz-brand-row').hidden = !path;
    g('cloze-page').querySelector('.cz-heading').dataset.pathHeader = String(path);
    const solving = viewMode !== 'path' && !g('cz-quizview').hidden;
    g('cloze-page').querySelector('.cz-wrap').dataset.solving = String(solving);
    g('cloze-page').querySelector('.cz-heading').hidden = solving;
    g('cz-quiz-resources').hidden = !solving;
    const line = g('cz-path-notice');
    line.hidden = !path || !line.textContent || !!resourcePanel;
    syncQuestionNotice(); updateCheckButton();
}
function closeResources(restoreFocus = true) {
    const job = resourcePanel; if (!job) return;
    resourcePanel = null;
    document.removeEventListener('keydown',job.keyboard,true);
    g('cz-resource-overlay').hidden = true;
    g('cz-resource-pill').setAttribute('aria-expanded','false');
    g('cz-quiz-resources').setAttribute('aria-expanded','false');
    g('cz-economy-home').after(g('cz-economy'));
    g('cz-ink-path').hidden = true;
    job.inert.forEach(([node,previous]) => { node.inert = previous; });
    syncResourceVisibility();
    if (restoreFocus && !g('cz-quizview').hidden && g('cloze-page').classList.contains('active')) {
        const trigger = job.trigger?.isConnected && !job.trigger.hidden ? job.trigger : g(viewMode === 'path' ? 'cz-resource-pill' : 'cz-quiz-resources');
        if (!trigger.hidden) trigger.focus({preventScroll:true});
    }
}
function openResources(trigger) {
    if (resourcePanel || !['path','quiz','result','paused'].includes(viewMode) || g('cz-quizview').hidden || !g('cloze-page').classList.contains('active')
        || document.hidden || adJob || inkBuyConfirmation) return;
    const overlay = g('cz-resource-overlay'), dialog = g('cz-resource-dialog');
    const job = {owner:economyOwner(),trigger:trigger instanceof HTMLElement ? trigger : g(viewMode === 'path' ? 'cz-resource-pill' : 'cz-quiz-resources'),inert:[]};
    job.keyboard = event => {
        if (resourcePanel !== job) return;
        if (event.key === 'Escape') {event.preventDefault();event.stopImmediatePropagation();closeResources();return;}
        if (event.key !== 'Tab') return;
        const buttons = [...dialog.querySelectorAll('button:not(:disabled)')].filter(button => button.getClientRects().length && !button.closest('[hidden]'));
        const first = buttons[0], last = buttons[buttons.length-1];
        if (!first) {event.preventDefault();dialog.focus();return;}
        if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {event.preventDefault();last.focus();}
        else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {event.preventDefault();first.focus();}
    };
    resourcePanel = job;
    [g('cloze-page').querySelector('.cz-wrap'),document.querySelector('.bottom-nav')].filter(Boolean).forEach(node => {job.inert.push([node,node.inert]);node.inert = true;});
    g('cz-resource-wallet-slot').append(g('cz-economy'));
    g('cz-ink-path').hidden = false; overlay.hidden = false;
    g('cz-resource-pill').setAttribute('aria-expanded','true');
    g('cz-quiz-resources').setAttribute('aria-expanded','true');
    document.addEventListener('keydown',job.keyboard,true);
    refreshWallet(); syncResourceVisibility(); g('cz-resource-close').focus({preventScroll:true});
}
// Aynı owner için bütün cüzdan işlemleri aynı Web Lock'u kullanır.
// Bakiye ve günlük makbuz tek StudyStorage kaydına birlikte yazılır; ayrı iki yazımın
// arasında kapanan sayfa çift ödül oluşturamaz. Eski Sikke anahtarı sayısal aynadır.
function changeWallet(owner, operation) {
    if(document.documentElement.dataset.boot==='loading') return Promise.resolve({ok:false,reason:'loading'});
    // Auth hesabında bakiye yalnız sunucunun adlandırılmış atomik işlemleriyle değişir.
    if (cloudMode()) return Promise.resolve({ok:false,reason:'cloud_required'});
    const commit = locked => {
        if (owner !== economyOwner()) return { ok:false, reason:'changed' };
        const record = readDailyRecord(owner), balance = record.walletBalance, plan = operation(balance, record);
        if (!plan) return { ok:false, reason:'cancelled' };
        if (!Number.isSafeInteger(plan.delta)) return { ok:false, reason:'balance' };
        // Kilit olmadan pozitif bakiye artışı verilmez; uygulamanın diğer ekranları çalışır.
        if ((plan.delta > 0 || plan.requireLock) && !locked) return { ok:false, reason:'lock' };
        const value = balance + plan.delta;
        if (!Number.isSafeInteger(value) || value < 0) return { ok:false, reason:'balance' };
        const key = dailyKey(owner), previous = StudyStorage.getItem(key);
        const next = { ...record, ...plan.record, walletBalance:value };
        if (!Number.isInteger(next.dailyTestCoinsEarned) || next.dailyTestCoinsEarned < 0
            || next.dailyTestCoinsEarned > DAILY_COINS.testCap || !validRewardDay(next.rewardDay)
            || (next.lastLoginDate !== '' && !validRewardDay(next.lastLoginDate)))
            return { ok:false, reason:'record' };
        const persistent = StudyStorage.setItem(key, JSON.stringify(next));
        if (plan.requirePersistent && !persistent) {
            // StudyStorage belleğe düşmüş olsa da kalıcı makbuz yoksa günlük ödül verilmez.
            if (previous === null) StudyStorage.removeItem(key); else StudyStorage.setItem(key, previous);
            refreshWallet();
            return { ok:false, reason:'storage' };
        }
        StudyStorage.setItem(walletKey(owner), String(value)); // Eski sayısal bakiye ile uyumluluk.
        plan.apply?.(); // Ücret ve soruya ait ipucu aynı senkron işlemde tamamlanır.
        refreshWallet();
        return { ok:true, balance:value, persistent, delta:plan.delta, result:plan.result || null };
    };
    const run = () => navigator.locks?.request
        ? navigator.locks.request('lessogro-sikke:' + walletKey(owner), { mode:'exclusive' }, lock => commit(!!lock))
        : commit(false);
    const task = walletQueue.then(run).catch(() => ({ ok:false, reason:'storage' }));
    walletQueue = task.then(() => {});
    return task;
}

// ---------- Kalıcı Mürekkep: Sikke ile aynı kayıt ve aynı Web Lock ----------
function inkState() { return StudyInk.state(readDailyRecord(economyOwner()),cloudMode() ? StudyAccount.now() : Date.now()); }
function inkCountdown(view) {
    if (view.full) return 'Dolu · En fazla 5 kademe';
    const seconds = Math.max(0,Math.ceil(view.remainingMs / 1000));
    return 'Sonraki +1: ' + Math.floor(seconds / 60).toString().padStart(2,'0') + ':' + (seconds % 60).toString().padStart(2,'0');
}
function refreshInk(allowSync = true) {
    if (!window.StudyInk || !g('cz-ink-header')) return;
    const owner = economyOwner();
    if (cloudMode() && !StudyAccount.hasCache()) {
        for (const id of ['cz-resource-ink','cz-quiz-ink']) g(id).textContent='—/5';
        document.querySelectorAll('#cloze-page .cz-ink-buy').forEach(button=>{button.disabled=true;});
        return;
    }
    const view = inkState();
    const lost = lastInkOwner === owner && lastInkLevel !== null && view.level < lastInkLevel;
    const capsule = g('cz-resource-pill'), quizCapsule = g('cz-quiz-resources');
    g('cz-resource-ink').textContent = view.level + '/5';
    g('cz-quiz-ink').textContent = view.level + '/5';
    quizCapsule.setAttribute('aria-label',walletBalance + ' Sikke. Mürekkep: ' + view.level + ' / 5. ' + inkCountdown(view) + '. Kaynak seçeneklerini aç');
    quizCapsule.title = inkCountdown(view);
    quizCapsule.querySelector('.cz-inkwell').classList.toggle('is-empty',view.level === 0);
    if (lost) {quizCapsule.classList.remove('is-losing');void quizCapsule.getBoundingClientRect();quizCapsule.classList.add('is-losing');setTimeout(() => quizCapsule.classList.remove('is-losing'),700);}
    capsule.setAttribute('aria-label',walletBalance + ' Sikke. Mürekkep: ' + view.level + ' / 5. Kaynak seçeneklerini aç');
    capsule.title = inkCountdown(view);
    capsule.querySelector('.cz-inkwell').classList.toggle('is-empty',view.level === 0);
    if (lost) {capsule.classList.remove('is-losing');void capsule.getBoundingClientRect();capsule.classList.add('is-losing');setTimeout(() => capsule.classList.remove('is-losing'),700);}
    [g('cz-ink-header'),g('cz-ink-path')].forEach(panel => {
        panel.classList.toggle('is-empty',view.level === 0);
        panel.setAttribute('aria-label','Mürekkep: ' + view.level + ' / 5. ' + inkCountdown(view));
        panel.querySelector('.cz-ink-count').textContent = view.level + ' / 5';
        panel.querySelector('.cz-ink-timer').textContent = inkCountdown(view);
        const well = panel.querySelector('.cz-inkwell'); well.classList.toggle('is-empty',view.level === 0);
        panel.querySelectorAll('.cz-ink-drop').forEach((drop,index) => {
            drop.classList.toggle('is-filled',index < view.level);
            if (lost && index >= view.level && index < lastInkLevel) {
                drop.classList.remove('is-lost'); void drop.getBoundingClientRect(); drop.classList.add('is-lost');
                setTimeout(() => drop.classList.remove('is-lost'),700);
            }
        });
        if (lost) { panel.classList.remove('is-losing'); void panel.getBoundingClientRect(); panel.classList.add('is-losing'); setTimeout(() => panel.classList.remove('is-losing'),700); }
    });
    lastInkOwner = owner; lastInkLevel = view.level;
    document.querySelectorAll('#cloze-page .cz-ink-buy').forEach(button => {
        button.disabled = inkBuyBusy || view.full || (!cloudMode() && !navigator.locks?.request) || !cloudReady() || !!S?.practice;
        button.title = view.full ? 'Mürekkep zaten 5/5.' : !cloudMode() && !navigator.locks?.request ? 'Güvenli satın alma bu tarayıcıda desteklenmiyor. Ücretsiz alıştırma yapabilirsin.'
            : readBalance(owner) < StudyInk.COST ? 'Bir kademe için 30 Sikke gerekir. Beklemek veya ücretsiz alıştırma yapmak da mümkün.' : 'Onayından sonra 30 Sikke ile yalnızca bir kademe eklenir.';
    });
    g('cz-ink-pause-timer').textContent = inkCountdown(view);
    const resume = g('cz-ink-resume'); resume.disabled = view.level < 1 || !!S?.q?.inkBusy;
    resume.textContent = S && !S.practice && !S.ended ? 'Aynı Teste Devam Et' : 'Teste Başla';
    g('cz-ink-pause').querySelector('.cz-inkwell').classList.toggle('is-empty',view.level === 0);
    if (view.level === 0 && S && S.economyOwner === owner && S.user === me() && !S.practice && !S.ended && viewMode === 'quiz') pauseScored('empty',S);
    if (allowSync && view.needsCommit && !inkSyncJob && cloudReady() && (cloudMode() || navigator.locks?.request)) syncInk();
}
function syncInk() {
    if(document.documentElement.dataset.boot==='loading' && !StudyAccount.isReady())return Promise.resolve(null);
    if (inkSyncJob || !window.StudyInk || (cloudMode() && !StudyAccount.hasCache())) return inkSyncJob || Promise.resolve(null);
    const owner = economyOwner();
    const job = cloudMode() ? StudyAccount.sync().then(() => ({ok:true})) : changeWallet(owner,(_balance,record) => StudyInk.regenerate(record)); inkSyncJob = job;
    job.catch(() => {}).finally(() => { if (inkSyncJob === job) inkSyncJob = null; refreshInk(false); });
    return job;
}
function startInkClock() {
    clearInterval(inkTimer); syncInk(); refreshInk(false);
    if (!document.hidden) inkTimer = setInterval(() => {
        if (g('cloze-page')?.classList.contains('active')) refreshInk();
    },1000);
}
function scoreReady() {
    if (!S || S.practice) return !!S;
    if (!cloudReady()) {economyNotice('Hesap eşitleniyor. Bağlantı gelene kadar ücretsiz alıştırma yapabilirsin.',5000);return false;}
    if (S.paused || S.q?.inkPending || inkState().level < 1) {
        pauseScored(S.q?.inkPending ? 'pending' : 'empty',S); return false;
    }
    return true;
}
function renderInkPause() {
    const offered = inkStartIntent?.owner === economyOwner() && inkStartIntent.user === me()
        ? StudyLessons.getLesson(inkStartIntent.lessonId) : null;
    const round = !offered && S && !S.practice && !S.ended ? S : null, view = inkState();
    const reason = round?.pauseReason || 'empty';
    g('cz-ink-pause-title').textContent = view.level === 0 ? 'Mürekkep bitti' : 'Testin duraklatıldı';
    g('cz-ink-pause-description').textContent = reason === 'storage' || reason === 'lock' || reason === 'pending'
        ? 'Yanlış cevabın kaydı henüz tamamlanmadı. Testin ve kazandığın doğru cevaplar korunuyor. Güvenli kayıt için tekrar deneyebilir veya ücretsiz alıştırmaya geçebilirsin.'
        : 'Her yanlış soru yalnızca bir kademe tüketir. Testin, cevapların ve kazandığın doğru cevaplar korunuyor. Mürekkep 30 dakikada bir yenilenir; satın almak zorunda değilsin.';
    if (!round) g('cz-ink-pause-description').textContent = 'Puanlı bir teste başlamak için en az bir kademe gerekir; başlangıçta Mürekkep harcanmaz. Kayıtlı testin varsa korunur. 30 dakikalık yenilenmeyi bekleyebilir veya ücretsiz alıştırma yapabilirsin.';
    if (offered) g('cz-ink-pause-description').textContent = offered.course + ' · ' + offered.title + ' için Mürekkep bekleniyor. Kayıtlı diğer testin korunur; Mürekkep hazır olduğunda seçtiğin ders açılır. Ücretsiz alıştırma yapabilirsin.';
    else if (view.level > 0 && !round?.q?.inkPending) g('cz-ink-pause-description').textContent = 'Mürekkebin hazır. Cevapların ve tur puanın korunuyor; Aynı Teste Devam Et ile kaldığın yerden sürdürebilirsin.';
    const checkpoint = g('cz-ink-checkpoint'); checkpoint.hidden = !round;
    if (round) checkpoint.textContent = 'Yanıtlanan: ' + Math.min(TOTAL,round.done + (round.q?.feedback ? 1 : 0)) + '/5 · Korunan tur puanı: ' + calcPoints(round.first,round.retryOk,round.total) + '/100 (test bitince kaydedilir).';
    const feedback = g('cz-ink-answerfeedback'), q = round?.q;
    feedback.hidden = !q?.feedback;
    if (q?.feedback) feedback.innerHTML = `<strong>Son cevabın: ${esc(q.lastAnswer || '—')}</strong><p>Doğru cevap: <b lang="${lang(q.f)}">${esc(q.word)}</b></p>${authoredExplanation(q.f) ? '<p>' + authoredExplanation(q.f) + '</p>' : ''}`;
    refreshInk(false);
}
function pauseScored(reason = 'empty',round = S) {
    if (round?.practice) return;
    if (round && !round.ended) {
        round.paused = true; round.pauseReason = reason; persistDraft(false,round);
        if (S !== round) return;
    }
    const wasPaused = viewMode === 'paused'; closeDrawer(); closeAd(false); setView('paused'); renderInkPause();
    if (!wasPaused) g('cz-ink-pause-title').focus({preventScroll:true});
}
async function consumeWrongInk(round,q) {
    if (round.practice || q.inkCharged || q.inkBusy) return;
    q.inkPending = true; q.inkBusy = true; persistDraft(false,round);
    let outcome;
    try {
        outcome = cloudMode() ? await cloudOperation('ink_consume','ink:' + round.clientId + ':' + q.f.key,{roundId:round.clientId,questionKey:q.f.key}) : await changeWallet(round.economyOwner,(_balance,record) => StudyInk.consume(record,round.clientId,q.f.key));
    } catch (_) { outcome = {ok:false,reason:'storage'}; }
    q.inkBusy = false;
    if (round.economyOwner !== economyOwner() || round.user !== me()) return;
    const reason = outcome.result?.reason;
    if (outcome.ok && (reason === 'consumed' || reason === 'duplicate')) {
        q.inkCharged = true; q.inkPending = false;
    }
    const failed = q.inkPending;
    if (failed || inkState().level === 0) { round.paused = true; round.pauseReason = failed ? (outcome.ok ? 'pending' : outcome.reason || 'storage') : 'empty'; }
    persistDraft(false,round); refreshInk(false);
    if (S === round && !round.ended) {
        if (round.paused) pauseScored(round.pauseReason,round);
        else updateFeedbackControls();
    }
}
function updateFeedbackControls() {
    const blocked = !!S && !S.practice && (!!S.q?.inkPending || !!S.q?.inkBusy || S.paused || inkState().level < 1);
    ['cz-next','cz-retry'].forEach(id => { const button = g(id); if (button) button.disabled = blocked; });
}
async function resumeScored() {
    if (inkState().level < 1) return refreshInk();
    if (inkStartIntent?.owner === economyOwner() && inkStartIntent.user === me()) {
        const offered = StudyLessons.getLesson(inkStartIntent.lessonId);
        if (offered && StudyLessons.state(offered,prog()) !== 'locked') return start(offered);
        inkStartIntent = null;
    }
    if (S?.practice) { persistDraft(); S = scoredRound && scoredRound.economyOwner === economyOwner() ? scoredRound : null; }
    if (!S || S.ended || S.economyOwner !== economyOwner() || S.user !== me()) {
        const saved = readDraft();
        if (saved) return resumeDraft();
        const lesson = StudyLessons.getLesson(inkOfferLessonId) || chooseScoredLesson();
        if (lesson) return start(lesson);
        return showPath();
    }
    const round = S, q = S.q;
    if (q?.inkBusy) return;
    if (q?.inkPending) {
        await consumeWrongInk(round,q);
        if (S !== round || q.inkPending || inkState().level < 1) return;
    }
    round.paused = false; round.pauseReason = ''; persistDraft();
    showTab('quiz',true); setView('quiz');
    if (round.done === TOTAL) return finish();
    drawQuestion(q,true);
}
// Yalnız puanlı oturuma dönüş için: karma alıştırma bu seçiciyi kullanmaz.
function chooseScoredLesson() {
    const eligible = eligibleUnits().flatMap(unit => unit.lessons).filter(lesson => StudyLessons.state(lesson,prog()) !== 'locked');
    const offered = StudyLessons.getLesson(inkOfferLessonId);
    if (offered && StudyLessons.state(offered,prog()) !== 'locked' && (viewMode === 'paused' || eligible.some(lesson => lesson.id === offered.id))) return offered;
    const roundLesson = S?.lessonId && StudyLessons.getLesson(S.lessonId);
    if (roundLesson && (viewMode !== 'path' || eligible.some(lesson => lesson.id === roundLesson.id))) return roundLesson;
    const saved = readDraft(), savedLesson = saved && StudyLessons.getLesson(saved.lessonId);
    if (savedLesson && eligible.some(lesson => lesson.id === savedLesson.id)) return savedLesson;
    return eligible[0] || null;
}
function startPractice() {
    if (S?.finalizing) return economyNotice('Test sonucunun kaydı tamamlanıyor; birazdan alıştırmaya geçebilirsin.',4000);
    const pick = StudyPractice.take(me());
    if (pick.length !== TOTAL) return economyNotice('Karma alıştırma için beş kullanılabilir soru bulunamadı.',5000);
    persistDraft(); closeAd(false); economyNotice();
    if (S && !S.practice && !S.ended) scoredRound = S;
    const flip = Math.random() < .5;
    const questions = pick.map((f,k) => makeQ({f,i:f.key},((k % 2 === 0) === flip) ? 'cloze' : 'mc'));
    S = buildRound(null,questions,{practice:true});
    showTab('quiz',true); setView('quiz'); next();
}
function closeInkPurchase(keepBusy = false) {
    const job = inkBuyConfirmation; if (!job) return;
    inkBuyConfirmation = null; job.wrap.classList.remove('active'); job.wrap.querySelectorAll('button').forEach(button => {button.disabled = true;});
    document.removeEventListener('keydown',job.keyboard,true);
    job.inert.forEach(([node,previous]) => { node.inert = previous; });
    setTimeout(() => job.wrap.remove(),200);
    if (!keepBusy) inkBuyBusy = false;
    refreshInk(false);
    if (job.focus?.isConnected && !job.focus.disabled) job.focus.focus({preventScroll:true});
}
function buyInk() {
    if (inkBuyBusy || inkBuyConfirmation || S?.practice) return;
    const owner = economyOwner(), view = inkState();
    if (view.full) return economyNotice('Mürekkep zaten 5/5.',4000);
    if (readBalance(owner) < StudyInk.COST) return economyNotice('Bir kademe için 30 Sikke gerekir. Bekleyebilir veya ücretsiz alıştırma yapabilirsin.',6000);
    if (!cloudReady()) return economyNotice('Hesap eşitlenemedi. Bağlantı gelene kadar ücretsiz alıştırma yapabilirsin.',5000);
    if (!cloudMode() && !navigator.locks?.request) return economyNotice('Güvenli satın alma bu tarayıcıda desteklenmiyor. Ücretsiz alıştırma yapabilirsin.',6000);
    inkBuyBusy = true;
    const transactionId = crypto.randomUUID?.() || 'ink-' + Date.now() + '-' + Math.random().toString(36).slice(2);
    const wrap = document.createElement('div'); wrap.className = 'ask-overlay';
    wrap.innerHTML = '<div class="ask-box" role="dialog" aria-modal="true" aria-labelledby="cz-ink-buy-title" aria-describedby="cz-ink-buy-description"><h4 id="cz-ink-buy-title">Bir kademe Mürekkep eklensin mi?</h4><p id="cz-ink-buy-description">30 Sikke harcanır ve yalnızca +1 Mürekkep eklenir. Tam dolum yapılmaz. Beklemek veya ücretsiz alıştırma yapmak ücretsizdir.</p><div class="ask-actions"><button type="button" class="ask-no">Vazgeç</button><button type="button" class="ask-yes">30 Sikke · +1 Mürekkep</button></div></div>';
    const job = {wrap,owner,transactionId,confirmed:false,focus:document.activeElement,inert:[]};
    job.keyboard = event => {
        if (inkBuyConfirmation !== job) return;
        if (event.key === 'Escape') {event.preventDefault();event.stopImmediatePropagation();closeInkPurchase();}
        if (event.key === 'Tab') {
            const first = wrap.querySelector('.ask-no'), last = wrap.querySelector('.ask-yes');
            if (event.shiftKey && (document.activeElement === first || !wrap.contains(document.activeElement))) {event.preventDefault();last.focus();}
            else if (!event.shiftKey && (document.activeElement === last || !wrap.contains(document.activeElement))) {event.preventDefault();first.focus();}
        }
    };
    [g('cloze-page').querySelector('.cz-wrap'),document.querySelector('.bottom-nav')].filter(Boolean).forEach(node => {job.inert.push([node,node.inert]);node.inert = true;});
    inkBuyConfirmation = job; document.body.append(wrap); document.addEventListener('keydown',job.keyboard,true);
    wrap.querySelector('.ask-no').onclick = () => {if(inkBuyConfirmation === job)closeInkPurchase();};
    wrap.addEventListener('click',event => {if(inkBuyConfirmation === job && event.target === wrap)closeInkPurchase();});
    wrap.querySelector('.ask-yes').onclick = async () => {
        if (job.confirmed || inkBuyConfirmation !== job || owner !== economyOwner()) return;
        job.confirmed = true; wrap.querySelectorAll('button').forEach(button => {button.disabled = true;}); closeInkPurchase(true);
        try {
            const outcome = cloudMode() ? await cloudOperation('ink_purchase','purchase:' + transactionId,{transactionId}) : await changeWallet(owner,(balance,record) => StudyInk.purchase(balance,record,transactionId));
            if (owner !== economyOwner()) return;
            const reason = outcome.result?.reason;
            if (outcome.ok && (reason === 'purchased' || reason === 'duplicate')) {
                if (reason === 'purchased') sfx('coin');
                economyNotice(reason === 'purchased' ? '+1 Mürekkep eklendi. −30 Sikke.' : 'Bu satın alma daha önce işlendi.',6000);
            } else economyNotice(reason === 'full' ? 'Mürekkep zaten 5/5; Sikke harcanmadı.' : reason === 'insufficient' ? 'Yetersiz Sikke; bakiye değişmedi.' : 'Satın alma kaydedilemedi; bakiye değişmedi. Ücretsiz alıştırma yapabilirsin.',6000);
        } finally {inkBuyBusy = false;refreshWallet();if(viewMode === 'paused')renderInkPause();}
    };
    refreshInk(false); requestAnimationFrame(() => {if(inkBuyConfirmation === job){wrap.classList.add('active');wrap.querySelector('.ask-no').focus();}});
}

// ---------- Sınırlı günlük ödüller: cüzdanla aynı kilit ve aynı atomik kayıt ----------
function dailySessionReady() {
    const setup = g('setup-page');
    return document.documentElement.dataset.boot!=='loading' && !document.hidden && (!setup || setup.style.display === 'none');
}
function hideLoginRewardNotice() {
    clearTimeout(loginNoticeTimer);
    const notice = g('cz-login-reward-notice'); if (notice) notice.hidden = true;
}
function showLoginRewardNotice() {
    let notice = g('cz-login-reward-notice');
    if (!notice) {
        notice = document.createElement('div'); notice.id = 'cz-login-reward-notice';
        notice.setAttribute('role', 'status'); notice.setAttribute('aria-live', 'polite');
        notice.setAttribute('aria-atomic', 'true');
        notice.style.cssText = 'position:fixed;top:max(14px,env(safe-area-inset-top));left:50%;'
            + 'transform:translateX(-50%);z-index:10001;max-width:calc(100vw - 32px);'
            + 'box-sizing:border-box;padding:11px 16px;border-radius:16px;'
            + 'background:var(--app-accent-bg,#201b11);border:1px solid var(--app-accent-border,#8a642c);'
            + 'color:var(--app-accent-text,#fbbf24);font:600 13px/1.45 system-ui,sans-serif;text-align:center;'
            + 'box-shadow:var(--app-shadow,0 8px 28px rgba(0,0,0,.25));pointer-events:none';
        document.body.append(notice);
    }
    clearTimeout(loginNoticeTimer);
    notice.textContent = 'Günlük Giriş Ödülü: +3 Sikke 🪙'; notice.hidden = false;
    loginNoticeTimer = setTimeout(hideLoginRewardNotice, 2000);
}
function claimDailyLogin() {
    if (cloudMode()) {
        if (!StudyAccount.isReady() || !dailySessionReady()) return Promise.resolve({ok:false,reason:'loading'});
        const day=StudyAccount.day(),owner=economyOwner();
        if(StudyAccount.snapshot()?.daily?.lastLoginDate>=day)return Promise.resolve({ok:true,result:{coins:0,reason:'claimed'}});
        if(loginRewardJobs.has(owner))return loginRewardJobs.get(owner);
        const job=cloudOperation('login','login:' + day,{day}).then(outcome=>{
            if(owner===economyOwner() && dailySessionReady() && outcome.ok && outcome.result?.coins>0){showLoginRewardNotice();sfx('coin');}
            return outcome;
        }).finally(()=>{if(loginRewardJobs.get(owner)===job)loginRewardJobs.delete(owner);});
        loginRewardJobs.set(owner,job);return job;
    }
    if (!dailySessionReady()) return Promise.resolve({ ok:false, reason:'inactive' });
    const owner = economyOwner();
    if (loginRewardJobs.has(owner)) return loginRewardJobs.get(owner);
    const job = changeWallet(owner, (_balance, record) => {
        if (!dailySessionReady()) return null;
        const today = localRewardDay();
        if (record.rewardDay > today || record.lastLoginDate >= today)
            return { delta:0, result:{ kind:'login', coins:0, reason:'claimed' } };
        return { delta:DAILY_COINS.login, requirePersistent:true,
            record:{ lastLoginDate:today }, result:{ kind:'login', coins:DAILY_COINS.login } };
    }).then(outcome => {
        if (outcome.ok && outcome.result?.coins > 0 && owner === economyOwner() && dailySessionReady()) {
            showLoginRewardNotice(); sfx('coin');
        }
        return outcome;
    }).finally(() => { if (loginRewardJobs.get(owner) === job) loginRewardJobs.delete(owner); });
    loginRewardJobs.set(owner, job);
    return job;
}
function scheduleDailyBoundary() {
    clearTimeout(dailyBoundaryTimer);
    if (document.hidden) return;
    if (cloudMode()) {
        // Hesabın saat dilimi cihaz değişince değişmez; en yakın gün sınırını bul.
        const now=StudyAccount.now(),today=StudyAccount.day(new Date(now));
        let low=now,high=now+27*60*60*1000;
        while(high-low>1000){const mid=Math.floor((low+high)/2);if(StudyAccount.day(new Date(mid))===today)low=mid;else high=mid;}
        dailyBoundaryTimer=setTimeout(()=>{StudyAccount.sync().then(checkDailyAccess).catch(()=>scheduleDailyBoundary());},Math.max(100,high-now+100));
        return;
    }
    const midnight = new Date(); midnight.setHours(24, 0, 0, 100);
    dailyBoundaryTimer = setTimeout(() => {
        claimDailyLogin(); scheduleDailyBoundary();
    }, Math.max(100, midnight.getTime() - Date.now()));
}
function checkDailyAccess() {
    scheduleDailyBoundary();
    // Giriş/çıkış olayının DOM ve hesap güncellemeleri tamamlansın.
    Promise.resolve().then(() => claimDailyLogin());
}
function awardTestCoins(round, points) {
    if (cloudMode() && !round.practice) {
        if (round.coinRewardJob) return round.coinRewardJob;
        round.coinRewardJob = cloudOperation('test_complete','test:' + round.clientId,{
            username:round.user,clientId:round.clientId,testId:round.testId,points,answerPolicyVersion:round.answerPolicyVersion,
            first:round.first,retry:round.retryOk,total:round.total,week:round.scoreWeek || null,completedAt:round.completedAt,
            legacyClientIds:round.legacyClientIds || [],lessonId:round.lessonId,course:round.category,
            questions:round.questions.map(q=>({key:q.f.key,kind:q.kind,status:q.status,attempts:q.attempts,lastAnswer:q.lastAnswer || '',spellingWarningUsed:!!q.spellingWarningUsed}))
        });
        return round.coinRewardJob;
    }
    if (round.practice) return Promise.resolve({ok:false,reason:'practice'});
    if (round.coinRewardJob) return round.coinRewardJob;
    const owner = round.economyOwner;
    const requested = points >= 80 ? 2 : points >= 50 ? 1 : 0;
    round.coinRewardJob = changeWallet(owner, (_balance, record) => {
        if (!round.ended || !round.total || round.done < round.total) return null;
        const today = localRewardDay();
        if (record.rewardDay > today)
            return { delta:0, result:{ kind:'test', coins:0, reason:'date', dailyEarned:record.dailyTestCoinsEarned } };
        if (record.rewardedTestRounds.includes(round.clientId))
            return { delta:0, result:{ kind:'test', coins:0, reason:'claimed', dailyEarned:record.dailyTestCoinsEarned } };
        const remaining = DAILY_COINS.testCap - record.dailyTestCoinsEarned;
        if (remaining <= 0)
            return { delta:0, result:{ kind:'test', coins:0, reason:'cap', dailyEarned:DAILY_COINS.testCap, capped:true } };
        const coins = Math.min(requested, remaining);
        if (!coins) return { delta:0, result:{ kind:'test', coins:0, reason:'score', dailyEarned:record.dailyTestCoinsEarned } };
        const dailyEarned = record.dailyTestCoinsEarned + coins;
        return { delta:coins, requirePersistent:true,
            record:{ dailyTestCoinsEarned:dailyEarned,
                rewardedTestRounds:[...record.rewardedTestRounds, round.clientId].slice(-DAILY_COINS.receipts) },
            result:{ kind:'test', coins, dailyEarned, capped:dailyEarned === DAILY_COINS.testCap } };
    });
    return round.coinRewardJob;
}
function renderCoinReward(round, outcome, line) {
    if (S !== round || !line?.isConnected || round.economyOwner !== economyOwner()) return;
    if (cloudMode() && outcome?.pending) {line.textContent='Test geçmişi ve Sikke ödülü eşitleme kuyruğunda; bağlantı gelince bir kez kaydedilecek.';return;}
    if (!outcome.ok) {
        line.textContent = outcome.reason === 'changed' ? '' : 'Sikke ödülü şu anda kaydedilemedi; bakiyen değişmedi.';
        if(cloudMode() && !outcome.pending){const retry=document.createElement('button');retry.type='button';retry.className='cz-ghost2';retry.textContent='Hesap kaydını yeniden dene';retry.onclick=()=>retryCompletedScore(round);line.append(retry);}
        return;
    }
    const reward = outcome.result;
    if (reward?.coins > 0) {
        line.textContent = '+' + reward.coins + ' Sikke kazandın! · Günlük test ödülü: '
            + reward.dailyEarned + '/' + DAILY_COINS.testCap;
        sfx('coin');
    } else if (reward?.reason === 'score') line.textContent = 'Bu testten Sikke kazanılmadı. Ödül için en az %50 puan gerekir.';
    else if (reward?.reason === 'claimed') line.textContent = 'Bu testin Sikke ödülü daha önce işlendi.';
    else if (reward?.reason === 'date') line.textContent = 'Test ödülünün gün kaydı değişti; yeni bir test çözebilirsin.';
    else line.textContent = '';
    if (reward?.capped) {
        const limitText = 'Günlük test ödülü limitine ulaştın';
        line.textContent += (line.textContent ? ' · ' : '') + limitText;
        if (g('cloze-page')?.classList.contains('active')) economyNotice(limitText, 6000);
    }
}
function availableHint(q = S?.q) {
    if (!q || q.hintUsed) return [];
    if (q.kind === 'mc') return q.opts.map((value, index) => ({ value, index }))
        .filter(item => !correctAnswer(item.value, q)).map(item => item.index);
    return S.chars.map((ch, index) => !ch && index >= S.start && isCh([...q.word][index]) ? index : -1).filter(index => index >= 0);
}
function updateHint() {
    const btn = g('cz-hint-btn'); if (!btn) return;
    g('cz-hint-cost').textContent = SIKKE.hint + ' Sikke';
    const q = S?.q, candidates = availableHint(q);
    const playable = cloudReady() && !!S && !S.practice && !S.paused && viewMode === 'quiz' && !S.locked && !S.ended;
    const enoughSlots = q?.kind === 'mc' ? candidates.length >= 2 : candidates.length > 0;
    btn.disabled = !playable || !!adJob || hintBusy || !!q?.hintUsed || !enoughSlots || walletBalance < SIKKE.hint;
    g('cz-low-balance').hidden = !playable || !!q?.hintUsed || walletBalance >= SIKKE.hint;
    g('cz-low-balance').disabled = !!adJob || hintBusy;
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
        q.hintPositions.forEach(index => { S.chars[index] = lc([...q.word][index], q.f); });
    } else {
        q.eliminatedIndices.forEach(index => {
            const btn = S.optBtns[index]; if (!btn) return;
            btn.disabled = true; btn.hidden = true; btn.classList.add('cz-eliminated');
            btn.setAttribute('aria-hidden', 'true');
        });
        if (q.eliminatedIndices.includes(q.selectedIndex)) q.selectedIndex = -1;
        syncChoiceSelection();
    }
    updateCheckButton();
}
async function useHint() {
    if (cloudMode()) return useCloudHint();
    if (!active() || S.practice || !scoreReady() || S.locked || S.ended || hintBusy || adJob || S.q.hintUsed) return;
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
                persistDraft();
            } };
        });
        if (S !== round || S.q !== q || owner !== economyOwner()) return;
        if (outcome.ok) {
            sfx('coin'); sfx('hint');
            economyNotice((q.kind === 'mc' ? 'İki yanlış seçenek elendi.' : q.hintPositions.length + ' doğru harf yerleştirildi.')
                + ' −10 Sikke.' + (outcome.persistent ? '' : ' Bakiye bu oturumda korunuyor; kalıcı depolama kullanılamıyor.'), 6000);
        }
        else if (lack) economyNotice('Yetersiz Sikke! Reklam izleyerek sikke kazanabilirsin.');
        else if (outcome.reason === 'storage') economyNotice('İpucu şu anda uygulanamadı; tekrar deneyebilirsin.', 5000);
    } finally { hintBusy = false; refreshWallet(); }
}

async function useCloudHint() {
    if (!active() || !cloudReady() || S.practice || !scoreReady() || S.locked || S.ended || hintBusy || adJob || S.q.hintUsed) return;
    const round=S,q=S.q,owner=economyOwner(),candidates=availableHint(q);
    if (walletBalance < SIKKE.hint || !candidates.length || (q.kind==='mc' && candidates.length<2)) return;
    q.hintRequest ||= shuffle(candidates.slice()).slice(0,2); persistDraft();
    hintBusy=true;updateHint();
    try {
        const outcome=await cloudOperation('hint','hint:' + round.clientId + ':' + q.f.key,{roundId:round.clientId,questionKey:q.f.key,kind:q.kind,positions:q.hintRequest});
        if (S!==round || S.q!==q || owner!==economyOwner()) return;
        if (outcome.ok) {
            const positions=outcome.result?.positions || q.hintRequest;
            q.hintUsed=true;
            if(q.kind==='mc')q.eliminatedIndices=positions;else q.hintPositions=positions;
            restoreHint(q);if(q.kind==='cloze')paint();persistDraft();sfx('coin');sfx('hint');
            economyNotice('İpucu uygulandı. −' + SIKKE.hint + ' Sikke.',5000);
        } else economyNotice(outcome.reason==='insufficient' ? 'Yetersiz Sikke! Reklam izleyerek sikke kazanabilirsin.' : 'İpucu kaydı bekliyor. Aynı soruda tekrar deneyebilirsin.',5000);
    } finally {hintBusy=false;refreshWallet();}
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
    if (S?.practice || adJob || !g('cloze-page').classList.contains('active') || document.hidden) return;
    g('cz-input').blur();
    adJob = { owner:economyOwner(), adId:crypto.randomUUID?.() || 'ad-' + Date.now() + '-' + Math.random().toString(36).slice(2), running:false, credited:false, focus:document.activeElement, inert:[] };
    [g('cloze-page').querySelector('.cz-wrap'), document.querySelector('.bottom-nav')].filter(Boolean).forEach(node => {
        adJob.inert.push([node, node.inert]); node.inert = true;
    });
    g('cz-ad-modal').hidden = false; g('cz-ad-modal').classList.remove('is-running');
    g('cz-ad-start').disabled = false; g('cz-ad-start').textContent = 'Simülasyonu Başlat (+10 Sikke)';
    g('cz-ad-countdown').textContent = '+10 Sikke'; g('cz-ad-progress').value = 0;
    refreshWallet(); startAd(); g('cz-ad-close').focus({ preventScroll:true });
}
async function startAd() {
    const job = adJob;
    if (S?.practice || !job || job.running || job.owner !== economyOwner() || document.hidden) return;
    job.running = true;
    if (cloudMode()) {
        g('cz-ad-start').disabled=true;g('cz-ad-start').textContent='Simülasyon hazırlanıyor…';
        const reservation=await cloudOperation('ad_start','ad-start:' + job.adId,{adId:job.adId});
        if(adJob!==job)return;
        if(!reservation.ok){closeAd();economyNotice('Reklam ödülü için bağlantı gerekiyor. Ücretsiz alıştırma yapabilirsin.',5000);return;}
    }
    job.started = performance.now();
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
        const outcome = cloudMode() ? await cloudOperation('ad_claim','ad-claim:' + job.adId,{adId:job.adId}) : await changeWallet(job.owner, () => {
            if (adJob !== job || job.credited || document.hidden || !g('cloze-page').classList.contains('active')) return null;
            return { delta:SIKKE.reward, apply:() => { job.credited = true; } };
        });
        if (adJob !== job) return;
        closeAd();
        if (outcome.ok) {
            sfx('coin');
            economyNotice('Reklam izlendi! +10 Sikke kazanıldı.'
                + (outcome.persistent ? '' : ' Bakiye bu oturumda korunuyor; kalıcı depolama kullanılamıyor.'), 6000);
        }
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
    const owner = economyOwner();
    if (event.key === null || event.key === walletKey(owner) || event.key === dailyKey(owner)) refreshWallet();
});

// ---------- v27: yalnız ana akışta, bağımsız kart parçaları ve ayrı efekt kanalı ----------
const FocusAudio = (() => {
    const PREF_KEY = 'Lessogro_AudioPrefs_v1';
    const Context = window.AudioContext || window.webkitAudioContext;
    const supported = !!Context;
    const FALLBACK_DNA = Object.freeze({ id:'acoustic-fallback', seed:1, root:36, scale:[0,2,4,5,7,9,11],
        mode:'major', bpm:56, stepSeconds:60/56/2, stepsPerBar:8, progression:[0,5,3,4],
        voicing:[0,2,4,6], arp:[0,null,null,null,null,null,2,null], rhythm:[.55,0,0,0,0,0,.45,0],
        wave:'sine', padWave:'sine', cutoff:900, swing:.04, attack:1.7, detune:0, release:2.8,
        timbre:'piano', pianoAttack:.06, pianoRelease:4, stringsAttack:1.7, stringRelease:2.8,
        pianoColor:.45, stringBrightness:.35, padDepth:.24, pan:0, phraseBars:4,
        leadLow:52, leadHigh:76, chordLow:45, chordHigh:72, bassLow:34, bassHigh:52,
        leadOctave:12, leadDensity:.375, stepsPerChord:16, layerStyle:'mixed',
        instrumentPalette:['piano','strings','piano','piano','strings','piano','piano','strings'],
        accentPattern:[1,.7,.8,.7,1,.7,.8,.7] });
    function describeSound(fact, seed) {
        try { return window.LessogroSoundDNA?.describe(fact, seed) || fallbackSound(fact, seed); }
        catch { return fallbackSound(fact, seed); } // DNA modülü olmasa da quiz ve efektler çalışır.
    }
    function fallbackSound(fact, seed) {
        // CDN gerektirmeyen veri modülü eksikse de farklı ziyaretler tek melodiye kilitlenmez.
        const identity = JSON.stringify([fact.key || fact.contentKey || '', fact.text || fact.explanation || '', seed]);
        return { ...FALLBACK_DNA, id:'fallback:' + identity, seed, root:36 + seed % 12,
            stepSeconds:60 / (48 + seed % 30) / 2, cutoff:760 + seed % 650,
            progression:seed & 1 ? [0,4,1,5] : [5,2,4,0] };
    }
    let prefs = {};
    try { prefs = JSON.parse(StudyStorage.getItem(PREF_KEY)) || {}; } catch { }
    let musicEnabled = typeof prefs.music === 'boolean' ? prefs.music : true;
    if (!window.StudyPreferences && typeof prefs.effects === 'boolean' && typeof isMuted !== 'undefined') isMuted = !prefs.effects;
    let ctx = null, musicBus = null, fxBus = null, musicFilter = null, suspendPending = null;
    let roomImpulse = null, roomNodes = null;
    let unlocked = false, frozen = false, mediaPaused = false, flowActive = false, revision = 0, fxEpoch = 0;
    let timer = 0, idleTimer = 0, lastTap = -Infinity;
    let desiredDNA = null, selectedIdentity = '', currentLayer = null, lastDNA = null, visit = 0;
    const fxVoices = new Set();
    const visible = () => !document.hidden && !frozen;
    const effectsEnabled = () => window.StudyPreferences
        ? window.StudyPreferences.get().effects : typeof isMuted === 'undefined' || !isMuted;
    const mainFlowVisible = () => !!g('reels-page')?.classList.contains('active')
        && !g('single-note-modal')?.classList.contains('active')
        && (!g('setup-page') || g('setup-page').style.display === 'none');
    const wantsMusic = () => supported && musicEnabled && flowActive && mainFlowVisible()
        && !!desiredDNA && !mediaPaused && visible() && unlocked;
    const hz = midi => 440 * Math.pow(2, (midi - 69) / 12);
    function persist() {
        StudyStorage.setItem(PREF_KEY, JSON.stringify({ music:musicEnabled }));
    }
    function sync() {
        const playing = wantsMusic() && ctx?.state === 'running' && !!timer;
        [g('focus-music-btn')].filter(Boolean).forEach(button => {
            button.disabled = !supported;
            button.setAttribute('aria-pressed', String(musicEnabled && supported));
            button.classList.toggle('is-paused', !!musicEnabled && !playing);
            button.title = !supported ? 'Bu tarayıcı Web Audio desteklemiyor.' : !musicEnabled ? 'Ana akış müziğini aç'
                : playing ? 'Ana akış müziğini kapat' : !mainFlowVisible() ? 'Müzik yalnız ana akışta çalar.'
                : 'Müzik bekliyor; devam etmek için ekrana dokun.';
            button.setAttribute('aria-label', !musicEnabled ? 'Müziği aç' : 'Müziği kapat');
        });
    }
    function ensure() {
        if (!supported || !unlocked || !visible()) return false;
        if (ctx && ctx.state !== 'closed') return true;
        try {
            if (ctx) { stopMusic(); clearVoices(fxVoices); fxEpoch++; }
            ctx = new Context(); acousticWaves.clear(); roomImpulse = null; roomNodes = null;
            const master = ctx.createGain(), limiter = ctx.createDynamicsCompressor();
            master.gain.value = .65;
            limiter.threshold.value = -16; limiter.knee.value = 12; limiter.ratio.value = 3;
            limiter.attack.value = .008; limiter.release.value = .25;
            musicBus = ctx.createGain(); musicBus.gain.value = 0;
            fxBus = ctx.createGain(); fxBus.gain.value = .5;
            musicFilter = ctx.createBiquadFilter(); musicFilter.type = 'lowpass';
            musicFilter.frequency.value = 1900; musicFilter.Q.value = .45;
            musicFilter.connect(musicBus); musicBus.connect(master); fxBus.connect(master);
            master.connect(limiter); limiter.connect(ctx.destination);
            // Yankı yalnız çalınan kart için kurulur; sonraki karta kuyruğu taşınmaz.
            ctx.onstatechange = () => {
                if (ctx.state !== 'running') stopTimer();
                else if (wantsMusic()) startMusic();
                else { stopMusic(); if (!visible()) suspend(); }
                sync();
            };
            return true;
        } catch { ctx = null; sync(); return false; }
    }
    function voice(frequency, at, duration, volume, type, bus, collection, attack = .02, target, detune = 0) {
        if (collection.size >= (collection === fxVoices ? 40 : 32)) return;
        const oscillator = ctx.createOscillator(), gain = ctx.createGain();
        const item = { oscillator, gain };
        oscillator.type = type; oscillator.frequency.setValueAtTime(frequency, at);
        oscillator.detune.value = detune;
        if (target) oscillator.frequency.exponentialRampToValueAtTime(target, at + duration);
        gain.gain.setValueAtTime(.0001, at);
        gain.gain.exponentialRampToValueAtTime(volume, at + Math.min(attack, duration * .45));
        gain.gain.exponentialRampToValueAtTime(.0001, at + duration);
        oscillator.connect(gain); gain.connect(bus); collection.add(item);
        oscillator.onended = () => {
            oscillator.disconnect(); gain.disconnect(); collection.delete(item);
        };
        oscillator.start(at); oscillator.stop(at + duration + .025);
    }
    function clearVoices(collection) {
        for (const item of collection) {
            item.oscillator.onended = null;
            try { item.oscillator.stop(); } catch { }
            try { item.oscillator.disconnect(); item.gain.disconnect(); } catch { }
            for (const node of item.nodes || []) { try { node.disconnect(); } catch { } }
        }
        collection.clear();
    }
    // ---------- Akustik benzeri tınılar: tek oscillator içinde yumuşak harmonikler ----------
    const acousticWaves = new Map();
    function acousticWave(kind, dna) {
        const colour = kind === 'piano' ? (dna.pianoColor ?? .45) : (dna.stringBrightness ?? .35);
        const bucket = Math.max(0, Math.min(7, Math.round(colour * 12)));
        const key = kind + ':' + bucket;
        if (acousticWaves.has(key)) return acousticWaves.get(key);
        const real = new Float32Array(9), imag = new Float32Array(9), shade = bucket / 7;
        const harmonics = kind === 'piano'
            ? [1, .22 + shade * .17, .11, .055, .026, .012, .005, .002]
            : [1, .28 + shade * .12, .17, .085, .037, .017, .007, .003];
        harmonics.forEach((weight, index) => { imag[index + 1] = weight; });
        // Varsayılan normalizasyon dalganın tepe değerini 1 ile sınırlar.
        const wave = ctx.createPeriodicWave(real, imag);
        acousticWaves.set(key, wave); return wave;
    }
    function createRoomImpulse() {
        const length = Math.ceil(ctx.sampleRate * 1.8), buffer = ctx.createBuffer(2, length, ctx.sampleRate);
        for (let channel = 0; channel < 2; channel++) {
            const data = buffer.getChannelData(channel);
            let state = (0x7134ac19 + channel * 0x9e3779b9) >>> 0, smooth = 0;
            for (let index = 0; index < length; index++) {
                state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
                const noise = state / 2147483648 - 1;
                smooth = smooth * .86 + noise * .14;
                const remaining = 1 - index / length;
                const onset = Math.min(1, index / (ctx.sampleRate * .018));
                data[index] = smooth * remaining * remaining * remaining * onset;
            }
            // İlk yansımalar küçük, yayılmış kümeler; ayrı vuruş/klik sesi oluşturmaz.
            [.027, .049, .078, .119].forEach((seconds, reflection) => {
                const offset = Math.floor((seconds + channel * .002) * ctx.sampleRate);
                for (let tap = 0; tap < 32; tap++) data[offset + tap] +=
                    Math.sin(tap / 31 * Math.PI) * .03 / (reflection + 1);
            });
        }
        return buffer;
    }
    function foldPitch(note, low, high) {
        while (note > high) note -= 12;
        while (note < low) note += 12;
        return note;
    }
    function warmVoice(layer, midi, at, hold, level, kind, role = 'lead') {
        if (layer.voices.size >= 24 || layer.disposed) return;
        const dna = layer.dna, oscillator = ctx.createOscillator(), gain = ctx.createGain();
        const toneFilter = ctx.createBiquadFilter(); toneFilter.type = 'lowpass'; toneFilter.Q.value = .38;
        const item = { oscillator, gain, nodes:[toneFilter] };
        oscillator.setPeriodicWave(acousticWave(kind, dna));
        oscillator.frequency.setValueAtTime(hz(midi), at);
        oscillator.detune.value = dna.detune * .5;
        const attack = kind === 'piano' ? (dna.pianoAttack ?? .06)
            : role === 'lead' ? Math.min(.28, dna.stringsAttack ?? 1.7) : (dna.stringsAttack ?? 1.7);
        const release = kind === 'piano' ? (dna.pianoRelease ?? 4) : (dna.stringRelease ?? 2.8);
        const end = at + attack + (kind === 'piano' ? 0 : hold) + release;
        gain.gain.setValueAtTime(0, at);
        gain.gain.linearRampToValueAtTime(level * .22, at + attack * .35);
        gain.gain.linearRampToValueAtTime(level, at + attack);
        if (kind === 'piano') {
            gain.gain.exponentialRampToValueAtTime(level * .22, at + attack + release * .52);
        } else {
            gain.gain.linearRampToValueAtTime(level * .86, at + attack + hold * .75);
            gain.gain.linearRampToValueAtTime(level * .78, at + attack + hold);
        }
        gain.gain.exponentialRampToValueAtTime(.00001, end - .03);
        gain.gain.linearRampToValueAtTime(0, end);
        const cutoff = dna.cutoff;
        toneFilter.frequency.setValueAtTime(Math.min(2100, cutoff * (kind === 'piano' ? 1.3 : 1.12)), at);
        toneFilter.frequency.exponentialRampToValueAtTime(Math.max(430, cutoff * .72), end);
        oscillator.connect(toneFilter); toneFilter.connect(gain); gain.connect(layer.filter);
        layer.voices.add(item);
        oscillator.onended = () => {
            oscillator.disconnect(); toneFilter.disconnect(); gain.disconnect(); layer.voices.delete(item);
        };
        oscillator.start(at); oscillator.stop(end + .012);
    }
    // ---------- Tek bağımsız kart katmanı: eski notalar ve yankı anında kesilir ----------
    function degreeNote(dna, degree, octave = 12) {
        const count = dna.scale.length, index = ((degree % count) + count) % count;
        return dna.root + dna.scale[index] + 12 * Math.floor(degree / count) + octave;
    }
    function disposeLayer(layer) {
        if (!layer || layer.disposed) return;
        layer.disposed = true;
        try { layer.gain.gain.cancelScheduledValues(ctx.currentTime); layer.gain.gain.setValueAtTime(0, ctx.currentTime); } catch { }
        clearVoices(layer.voices);
        for (const node of layer.nodes) { try { node.disconnect(); } catch { } }
    }
    function clearMusicLayers() {
        disposeLayer(currentLayer); currentLayer = null;
    }
    function destroyRoom() {
        if (!roomNodes) return;
        // Kaynak kesilse bile Convolver kuyruğu sürebilir: ıslak çıkışı ve işlemciyi ayır.
        try { roomNodes.wet.gain.cancelScheduledValues(ctx.currentTime); roomNodes.wet.gain.setValueAtTime(0, ctx.currentTime); } catch { }
        try { musicFilter.disconnect(roomNodes.room); } catch { }
        for (const node of Object.values(roomNodes)) { try { node.disconnect(); } catch { } }
        try { roomNodes.room.buffer = null; } catch { }
        roomNodes = null;
    }
    function createRoom() {
        destroyRoom();
        try {
            const room = ctx.createConvolver(), roomFilter = ctx.createBiquadFilter(), wet = ctx.createGain();
            if (!roomImpulse) roomImpulse = createRoomImpulse();
            room.normalize = true; room.buffer = roomImpulse;
            roomFilter.type = 'lowpass'; roomFilter.frequency.value = 1350; roomFilter.Q.value = .4;
            wet.gain.value = .12;
            roomNodes = { room, roomFilter, wet };
            musicFilter.connect(room); room.connect(roomFilter); roomFilter.connect(wet); wet.connect(musicBus);
        } catch { destroyRoom(); /* Kuru ses yolu çalışmaya devam eder. */ }
    }
    function stopTimer() { clearInterval(timer); timer = 0; }
    function stopMusic() {
        stopTimer();
        if (ctx && musicBus) {
            try { musicBus.gain.cancelScheduledValues(ctx.currentTime); musicBus.gain.setValueAtTime(0, ctx.currentTime); } catch { }
        }
        clearMusicLayers(); destroyRoom();
    }
    function createLayer(dna) {
        const now = ctx.currentTime, gain = ctx.createGain(), filter = ctx.createBiquadFilter();
        filter.type = 'lowpass'; filter.Q.value = .45;
        filter.frequency.setValueAtTime(dna.cutoff, now); gain.gain.value = 1;
        const nodes = [filter, gain];
        if (ctx.createStereoPanner) {
            const pan = ctx.createStereoPanner(); pan.pan.value = dna.pan;
            filter.connect(pan); pan.connect(gain); nodes.push(pan);
        } else filter.connect(gain);
        gain.connect(musicFilter);
        // Her ziyaret sıfırıncı adımla başlar. Önceki kartın fazı/akorları taşınmaz.
        return { dna, gain, filter, nodes, voices:new Set(), disposed:false,
            step:0, nextTime:now + .004, lastChordIndex:-1 };
    }
    function chordSteps(dna) { return dna.stepsPerChord || dna.stepsPerBar * 2; }
    function chordDegree(layer) {
        const chordIndex = Math.floor(layer.step / chordSteps(layer.dna));
        return layer.dna.progression[chordIndex % layer.dna.progression.length];
    }
    function pad(layer, at) {
        const dna = layer.dna, degree = chordDegree(layer), span = dna.stepSeconds * chordSteps(dna);
        const kind = dna.layerStyle === 'piano' ? 'piano' : 'strings';
        const hold = Math.max(.35, span - (dna.stringsAttack ?? 1.7) + .25);
        const notes = dna.voicing.map(offset => foldPitch(degreeNote(dna, degree + offset),
            dna.chordLow ?? 45, dna.chordHigh ?? 72));
        const uniqueNotes = [...new Set(notes)];
        const level = (.017 + (dna.padDepth ?? .24) * .013) / Math.sqrt(uniqueNotes.length);
        const spread = kind === 'piano' ? .025 + variation(dna.seed, layer.step + 71) * .12 : .025;
        uniqueNotes.forEach((note, index) => warmVoice(layer, note, at + index * spread, hold, level, kind, 'chord'));
        const bass = foldPitch(degreeNote(dna, degree, 0), dna.bassLow ?? 34, dna.bassHigh ?? 52);
        warmVoice(layer, bass, at, hold, .012, kind, 'chord');
        layer.lastChordIndex = Math.floor(layer.step / chordSteps(dna));
    }
    function variation(seed, step) {
        let value = Math.imul(seed ^ step, 0x45d9f3b);
        value = Math.imul(value ^ (value >>> 16), 0x45d9f3b);
        return ((value ^ (value >>> 16)) >>> 0) / 4294967296;
    }
    function scheduleLayer(layer, now) {
        if (!layer || layer.disposed) return;
        const dna = layer.dna;
        if (layer.nextTime < now - .25) layer.nextTime = now + .004;
        while (layer.nextTime < now + .25) {
            const beat = layer.step % dna.stepsPerBar;
            const bar = Math.floor(layer.step / dna.stepsPerBar), degree = chordDegree(layer);
            if (Math.floor(layer.step / chordSteps(dna)) !== layer.lastChordIndex) pad(layer, layer.nextTime);
            const arp = dna.arp[beat];
            if (arp !== null && arp !== undefined && dna.rhythm[beat] > 0) {
                const shade = variation(dna.seed, layer.step);
                const phrase = Math.floor(bar / (dna.phraseBars || 4));
                const contour = phrase % 3 === 1 ? -1 : 1;
                const offset = contour * arp + (phrase % 3 === 2 ? 2 : 0);
                const low = dna.leadLow ?? 52, high = Math.min(84, dna.leadHigh ?? 76);
                const note = foldPitch(degreeNote(dna, degree + offset, dna.leadOctave ?? 12), low, high);
                const at = Math.max(now + .003, layer.nextTime + (beat % 2 ? dna.swing * dna.stepSeconds : 0)
                    + (shade - .5) * .024);
                const accent = dna.accentPattern?.[beat] ?? 1;
                const density = dna.leadDensity ?? .375;
                const level = .029 * dna.rhythm[beat] * accent * (.94 + shade * .12)
                    * (density > .6 ? .82 : 1) * (note >= 76 ? .8 : 1);
                const kind = dna.layerStyle === 'piano' ? 'piano' : dna.layerStyle === 'strings' ? 'strings'
                    : dna.instrumentPalette?.[beat] || dna.timbre || 'piano';
                warmVoice(layer, note, at, .55 + shade * .65, level, kind);
            }
            layer.nextTime += dna.stepSeconds; layer.step++;
        }
    }
    function schedule() {
        if (!wantsMusic()) { stopMusic(); sync(); return; }
        if (ctx?.state !== 'running') { stopTimer(); return; }
        scheduleLayer(currentLayer, ctx.currentTime);
    }
    function startMusic() {
        if (!wantsMusic() || ctx?.state !== 'running' || timer) return;
        if (!currentLayer || currentLayer.dna.id !== desiredDNA.id) {
            stopMusic(); createRoom(); currentLayer = createLayer(desiredDNA);
        }
        musicBus.gain.cancelScheduledValues(ctx.currentTime);
        musicBus.gain.setValueAtTime(0, ctx.currentTime);
        // Yalnız yeni sesin 4 ms güvenli başlangıcı; eski kartla karışan crossfade yok.
        musicBus.gain.linearRampToValueAtTime(.52, ctx.currentTime + .004);
        schedule();
        if (wantsMusic() && currentLayer) timer = setInterval(schedule, 80);
        sync();
    }
    function freshSeed() {
        visit++;
        let value;
        try { const words = new Uint32Array(1); window.crypto.getRandomValues(words); value = words[0]; }
        catch { value = Math.floor(Math.random() * 4294967296); }
        return (value ^ Math.imul(visit, 0x9e3779b9)) >>> 0;
    }
    function differenceFromPrevious(dna) {
        if (!lastDNA) return 9;
        // Sadece seed/id değil, kulakta fark oluşturan bağımsız boyutlar karşılaştırılır.
        return [dna.root % 12 !== lastDNA.root % 12, dna.mode !== lastDNA.mode,
            dna.leadLow !== lastDNA.leadLow, dna.layerStyle !== lastDNA.layerStyle,
            dna.texture !== lastDNA.texture, Math.abs(dna.bpm - lastDNA.bpm) >= 8,
            dna.stepsPerChord !== lastDNA.stepsPerChord,
            String(dna.progression) !== String(lastDNA.progression), String(dna.arp) !== String(lastDNA.arp)]
            .reduce((score, changed) => score + Number(changed), 0);
    }
    function setFact(fact, options = {}) {
        const valid = fact && typeof fact === 'object' && [fact.key, fact.contentKey, fact.id,
            fact.text, fact.explanation, fact.question].some(value => String(value ?? '').trim());
        if (!mainFlowVisible() || !valid) {
            selectedIdentity = ''; desiredDNA = null; stopMusic(); reconcile(); return;
        }
        const identity = JSON.stringify([fact.key || fact.contentKey || fact.id || '',
            fact.text || fact.explanation || fact.question || '', fact.course || '', fact.topic || '']);
        if (identity === selectedIdentity && desiredDNA && !options.restart) return;
        // flowActive henüz açılmamışsa gerçek ana akış kartını yalnız hazırlayabiliriz.
        stopMusic();
        let next = null, bestRank = -1;
        for (let attempt = 0; attempt < 8; attempt++) {
            const candidate = describeSound(fact, freshSeed()), score = differenceFromPrevious(candidate);
            const distinctTexture = !lastDNA || (candidate.leadLow !== lastDNA.leadLow
                && (candidate.layerStyle !== lastDNA.layerStyle || candidate.texture !== lastDNA.texture));
            const rank = score + (distinctTexture ? 10 : 0);
            if (rank > bestRank) { next = candidate; bestRank = rank; }
            if (!lastDNA || (score >= 6 && distinctTexture)) break;
        }
        selectedIdentity = identity; desiredDNA = next; lastDNA = next;
        reconcile();
    }
    function setFlowActive(active) {
        const next = !!active && mainFlowVisible();
        if (!next) {
            flowActive = false; selectedIdentity = ''; desiredDNA = null;
            ++revision; clearTimeout(idleTimer); stopMusic(); reconcile(); return;
        }
        if (flowActive) return;
        flowActive = true; reconcile();
    }

    function suspend() {
        stopTimer(); fxEpoch++; clearVoices(fxVoices);
        if (ctx && musicBus) {
            musicBus.gain.cancelScheduledValues(ctx.currentTime);
            musicBus.gain.setValueAtTime(0, ctx.currentTime);
        }
        if (ctx && ctx.state !== 'closed' && !suspendPending) {
            try {
                const pending = ctx.suspend().catch(() => {});
                suspendPending = pending;
                pending.then(() => { if (suspendPending === pending) suspendPending = null; });
            } catch { }
        }
        sync(); // Aynı kartın AudioContext zamanı donabilir; sekme kapısı yine denetlenir.
    }
    function reconcile() {
        clearTimeout(idleTimer);
        const request = ++revision;
        if (!visible()) { suspend(); return; }
        // Hızlı arka plan/ön plan geçişinde eski suspend yeni resume'yi sonradan durdurmasın.
        if (suspendPending) {
            suspendPending.then(() => { if (request === revision && visible()) reconcile(); }).catch(() => sync());
            sync(); return;
        }
        if (!wantsMusic()) stopMusic();
        if (!unlocked || (!wantsMusic() && !effectsEnabled()) || !ensure()) {
            if (ctx?.state === 'running' && !wantsMusic() && !effectsEnabled()) {
                idleTimer = setTimeout(() => {
                    if (request === revision && !wantsMusic() && !effectsEnabled()) suspend();
                }, 150); // İki kanal da kapalıyken context CPU tüketmesin.
            }
            sync(); return;
        }
        try {
            if (ctx.state !== 'running') {
                musicBus.gain.cancelScheduledValues(ctx.currentTime);
                musicBus.gain.setValueAtTime(0, ctx.currentTime);
            }
            const resumed = ctx.state === 'running' ? Promise.resolve() : ctx.resume();
            resumed.then(() => {
                if (request !== revision) return;
                if (!visible()) { suspend(); return; }
                if (wantsMusic()) startMusic(); else stopMusic();
                sync();
            }).catch(() => sync()); // Safari yeniden dokunma isterse sessizce bekler.
        } catch { sync(); }
    }
    function unlock(event) {
        if (!event.isTrusted || !visible()) return;
        if (event.type === 'keydown' && (event.ctrlKey || event.metaKey || event.altKey || event.key === 'Escape')) return;
        unlocked = true;
        // AudioContext/resume güvenilir etkileşimin içinde, await veya timer öncesinde çağrılır.
        if (!ctx || ctx.state !== 'running' || (wantsMusic() && !timer)) reconcile();
    }
    function toggleMusic() {
        if (!supported) return;
        musicEnabled = !musicEnabled; mediaPaused = false;
        if (!musicEnabled) stopMusic();
        persist(); pauseAudio(); reconcile(); sync();
    }
    function effect(kind) {
        if (!supported || !unlocked || !visible() || !effectsEnabled() || !ensure()) return;
        if ((kind === 'tap' || kind === 'key') && performance.now() - lastTap < 35) return;
        if (kind === 'tap' || kind === 'key') lastTap = performance.now();
        const epoch = fxEpoch;
        const play = () => {
            if (epoch !== fxEpoch || !visible() || !effectsEnabled() || ctx?.state !== 'running') return;
            if (fxVoices.size > 36) return; // Hızlı girişte ses ve kaynak sayısı sınırlıdır.
            const start = ctx.currentTime + .005;
            const tone = (frequency, offset, duration, type = 'sine', volume = .16, target) =>
                voice(frequency, start + offset, duration, volume, type, fxBus, fxVoices, .012, target);
            if (kind === 'ok') { tone(784, 0, .16, 'triangle'); tone(1175, .13, .30, 'triangle'); }
            else if (kind === 'bad') tone(190, 0, .28, 'triangle', .18, 130);
            else if (kind === 'tap' || kind === 'key') tone(520, 0, .035, 'sine', .055, 310);
            else if (kind === 'coin') {
                [1319,1760,2093].forEach((frequency, index) => {
                    tone(frequency, index * .045, .20, 'sine', .13);
                    tone(frequency * 1.5, index * .045, .12, 'sine', .035);
                });
            } else if (kind === 'hint') {
                [659,988,1319].forEach((frequency, index) => tone(frequency, .17 + index * .08, .30, 'sine', .11));
            } else if (kind === 'combo') {
                [659,784,988,1319].forEach((frequency, index) => tone(frequency, index * .075, .22, 'triangle', .14));
            } else if (kind === 'win') {
                [523,659,784,1047].forEach((frequency, index) => tone(frequency, index * .12, .26, 'triangle', .16));
                [523,659,784,1047].forEach(frequency => tone(frequency, .55, .65, 'sine', .07));
            }
        };
        try {
            const resumeEffect = () => {
                if (epoch !== fxEpoch || !visible() || !effectsEnabled()) return;
                if (ctx.state === 'running') play(); else ctx.resume().then(play).catch(() => sync());
            };
            if (suspendPending) suspendPending.then(resumeEffect).catch(() => sync()); else resumeEffect();
        } catch { }
    }
    function setMediaPaused(paused) {
        const next = !!paused; if (mediaPaused === next) return;
        mediaPaused = next;
        if (next) stopMusic();
        reconcile();
    }
    window.addEventListener('lessogro:effects-changed', () => {
        if (!effectsEnabled()) { fxEpoch++; clearVoices(fxVoices); }
        reconcile(); sync();
    });
    window.addEventListener('storage', event => {
        if (event.key !== PREF_KEY && event.key !== null) return;
        let value;
        try { value = JSON.parse(StudyStorage.getItem(PREF_KEY)); } catch { return; }
        if (!value) return;
        if (typeof value.music === 'boolean') musicEnabled = value.music;
        if (!window.StudyPreferences && typeof value.effects === 'boolean' && typeof isMuted !== 'undefined') isMuted = !value.effects;
        if (!effectsEnabled()) { fxEpoch++; clearVoices(fxVoices); }
        pauseAudio(); reconcile(); sync();
    });
    document.addEventListener('pointerup', unlock, true);
    document.addEventListener('click', unlock, true);
    document.addEventListener('keydown', unlock, true);
    if (!window.PointerEvent) document.addEventListener('touchend', unlock, { capture:true, passive:true });
    document.addEventListener('visibilitychange', reconcile);
    window.addEventListener('pagehide', () => { frozen = true; reconcile(); });
    window.addEventListener('pageshow', () => { frozen = false; reconcile(); });
    return { toggleMusic, sync, sfx:effect, reconcile, setMediaPaused, setFact, setFlowActive,
        currentDNA:() => desiredDNA,
        get managesMusic() { return supported; },
        playing:() => !!timer && ctx?.state === 'running' && wantsMusic() };
})();
window.LessogroAudio = FocusAudio;
function sfx(kind) { FocusAudio.sfx(kind); }


// ---------- Soru verisi ----------
// Anahtar terimi cümlede tam kelime olarak bulur (harf/rakam komşusu olmamalı).
function locate(text, word, fact) {
    return StudyBank.locate(text, word, lang(fact));
}
function makeQ(x, kind) {
    const f = x.f, i = locate(f.text, f.blank, f), word = f.text.slice(i, i + f.blank.length);
    const aliases = StudyAnswers.aliases(f, word);
    const candidates = [...f.wrong, ...StudyBank.facts.filter(item => item.course === f.course).flatMap(item => item.wrong || [])];
    const wrong = [...new Map(candidates.filter(value => typeof value === 'string'
        && StudyAnswers.candidate(value,f,{canonical:word,accepted:aliases,allowReview:false}).status !== 'correct')
        .map(value => [answerNorm(value,f),value])).values()].slice(0,3);
    return { f, id:x.i, kind, i, word, accepted:aliases, retried:false, feedback:false,
        hintUsed:false, hintPositions:[], eliminatedIndices:[], attempts:[], draftChars:[], inkCharged:false, inkPending:false, inkBusy:false,
        spellingWarningUsed:false, spellingNotice:'', reviewWords:knownReviewWords(f),
        selectedIndex:-1, opts:kind === 'mc' ? shuffle([word, ...wrong]) : null };
}
const answerNorm = (value, fact) => StudyAnswers.normalize(value, lang(fact));
const answerCandidate = (value, q, options = {}) => StudyAnswers.candidate(value,q.f,{canonical:q.word,
    accepted:q.accepted,wrong:q.opts,knownWords:q.reviewWords,spellingWarningUsed:q.spellingWarningUsed,...options});
const correctAnswer = (value, q) => answerCandidate(value,q,{allowReview:false}).status === 'correct';
let reviewVocabulary = null;
function knownReviewWords(fact) {
    if (!reviewVocabulary) {
        reviewVocabulary = {en:new Set(),tr:new Set()};
        StudyBank.facts.forEach(item => {
            const words = [item.text,item.example,item.blank,...StudyAnswers.aliases(item),...(item.wrong || [])];
            words.forEach(text => {
                const tokens = answerNorm(text,item).match(/[\p{L}]+(?:'[\p{L}]+)*/gu) || [];
                tokens.forEach(token => reviewVocabulary[lang(item)].add(token));
            });
        });
    }
    return reviewVocabulary[lang(fact)];
}
const feedCourse = () => (typeof currentCategory === 'string' && currentCategory !== 'all') ? currentCategory : null;
function eligibleUnits() {
    const courses = selection.course ? [selection.course] : StudyLessons.courses;
    return courses.flatMap(course => StudyLessons.unitsFor(course)).map(unit => ({...unit,
        lessons:unit.lessons.filter(lesson => !selection.level || (lesson.levels?.length === 1 && lesson.levels[0] === selection.level))
    })).filter(unit => unit.lessons.length);
}
function selectedFacts() {
    const lessons = eligibleUnits().filter(unit => !selection.unit || unit.id === selection.unit)
        .flatMap(unit => unit.lessons).filter(lesson => !selection.topic || lesson.topics.includes(selection.topic));
    return [...new Map(lessons.flatMap(lesson => lesson.facts).map(f => [f.key,f])).values()];
}
function selectOptions(element, entries, allText, value) {
    element.textContent = '';
    const all = document.createElement('option'); all.value = ''; all.textContent = allText; element.append(all);
    entries.forEach(([key, label]) => {
        const option = document.createElement('option'); option.value = key; option.textContent = label; element.append(option);
    });
    element.value = entries.some(([key]) => key === value) ? value : '';
    return element.value;
}
function refreshSelection() {
    const facts = StudyBank.facts.filter(f => StudyBank.valid(f));
    const courses = StudyLessons.courses;
    selection.course = selectOptions(g('cz-course-select'), courses.map(course => [course, course]), 'Tüm dersler', selection.course || '') || null;
    const courseFacts = facts.filter(f => f.course === selection.course);
    const english = courseFacts.some(f => f.language === 'en');
    g('cz-unit-field').hidden = !selection.course; g('cz-level-field').hidden = !english;
    const levels = english ? ['A1','A2','B1'].filter(level => courseFacts.some(f => f.level === level)) : [];
    selection.level = selectOptions(g('cz-level-select'), levels.map(level => [level, level]), 'Tüm seviyeler', selection.level);
    const units = selection.course ? eligibleUnits() : [];
    selection.unit = selectOptions(g('cz-unit-select'), units.map(unit => [unit.id, unit.title]), 'Tüm üniteler', selection.unit);
    const topicLessons = units.filter(unit => !selection.unit || unit.id === selection.unit).flatMap(unit => unit.lessons);
    const topics = [...new Set(topicLessons.flatMap(lesson => lesson.topics))];
    selection.topic = selectOptions(g('cz-topic-select'), topics.map(topic => [topic, topic]), 'Tüm konular', selection.topic);
    g('cz-topic-select').disabled = !selection.course;
    saveSelection();
    updateSelectionSummary();
    if (viewMode === 'path') renderPath();
}
function updateSelectionSummary() {
    const unit = selection.course && StudyLessons.unitsFor(selection.course).find(item => item.id === selection.unit);
    const context = [selection.level, unit?.title || '', selection.topic].filter(Boolean).join(' · ');
    g('cz-selection-label').textContent = selection.course || 'Tüm dersler';
    g('cz-selection').querySelector('summary').setAttribute('aria-label','Ders seçimi: ' + (selection.course || 'Tüm dersler') + (context ? ' · ' + context : ''));
    const P = prog(), course = selection.course ? P.courses?.[selection.course] : P;
    g('cz-selection-progress').textContent = (context ? context + ' · ' : '') + selectedFacts().length + ' soru'
        + (course?.played ? ' · ' + course.played + ' tur tamamlandı · En iyi: ' + (course.bestPts || 0) + ' puan' : ' · İlk dersine başlayabilirsin');
}
// Ekrandaki filtreler gezinmenin kaynağıdır. Oturum bağlamı ise yalnız gerçek
// ders kimliğinden türetilir; yabancı bir taslak gezinme seçimini değiştirmez.
function lessonContext(lesson, preferred = selection) {
    const sameCourse = preferred?.course === lesson.course;
    return { course:lesson.course,
        unit:sameCourse && (!preferred.unit || preferred.unit === lesson.unitId) ? preferred.unit || '' : lesson.unitId,
        topic:sameCourse && lesson.topics.includes(preferred.topic) ? preferred.topic : '',
        level:sameCourse && lesson.levels.length === 1 && lesson.levels[0] === preferred.level ? preferred.level : '' };
}
function applySelection() { selectionChosen = true; g('cz-selection').open = false; showPath(); }
function draftKey(owner = economyOwner()) { return DRAFT_KEY + owner; }
function clearDraft(round = S) {
    const owner = round?.economyOwner || economyOwner();
    try { StudyStorage.removeItem(round?.practice ? PRACTICE_DRAFT_KEY + owner : draftKey(owner)); } catch (_) { }
}
function persistDraft(force = false, round = S) {
    if (!round || round.superseded || (round.ended && !force) || round.economyOwner !== economyOwner() || round.user !== me()) return;
    // Başka sekmede başlayan yeni oturumu eski sayfanın kaydıyla ezme.
    if (!round.practice) {
        try {
            const stored = JSON.parse(StudyStorage.getItem(draftKey(round.economyOwner)) || 'null');
            if (stored?.clientId && stored.clientId !== round.clientId) { round.superseded = true; return; }
        } catch (_) {}
    }
    if (round.q && round === S) { round.q.draftChars = round.chars.slice(); round.q.answerText = round.answerText || ''; }
    const questions = round.questions.map(q => ({ key:q.f.key, kind:q.kind, retried:q.retried, feedback:q.feedback,
        hintUsed:q.hintUsed, hintRequest:q.hintRequest || null, hintPositions:q.hintPositions, eliminatedIndices:q.eliminatedIndices,
        opts:q.opts, attempts:q.attempts, status:q.status || '', lastAnswer:q.lastAnswer || '', spellingWarningUsed:!!q.spellingWarningUsed,
        draftChars:q.draftChars || [], answerText:q.answerText || '', selectedIndex:Number.isInteger(q.selectedIndex) ? q.selectedIndex : -1, inkCharged:!!q.inkCharged, inkPending:!!q.inkPending }));
    const data = { version:1, answerPolicyVersion:round.answerPolicyVersion, clientId:round.clientId, testId:round.testId, scoreWeek:round.scoreWeek, completedAt:round.completedAt, legacyClientIds:round.legacyClientIds, scoreOwnerId:round.scoreOwnerId, user:round.user, economyOwner:round.economyOwner,
        selection:round.practice ? null : lessonContext(StudyLessons.getLesson(round.lessonId),round.selection),
        lessonId:round.lessonId, done:round.done, first:round.first, retryOk:round.retryOk, combo:round.combo, completionPending:round.ended || round.done === TOTAL, paused:!!round.paused, pauseReason:round.pauseReason || '', practice:!!round.practice, questions };
    try { StudyStorage.setItem(round.practice ? PRACTICE_DRAFT_KEY + round.economyOwner : draftKey(round.economyOwner), JSON.stringify(data)); } catch (_) { }
}
function readDraft() {
    try {
        const draft = JSON.parse(StudyStorage.getItem(draftKey()) || 'null');
        const lesson = draft && StudyLessons.getLesson(draft.lessonId);
        if (!lesson || draft.practice || draft.version !== 1 || draft.user !== me() || draft.economyOwner !== economyOwner()
            || (draft.answerPolicyVersion != null && !['v44','v45'].includes(draft.answerPolicyVersion))
            || (draft.scoreWeek != null && (!/^\d{4}-\d{2}-\d{2}$/.test(draft.scoreWeek) || !Number.isFinite(Date.parse(draft.scoreWeek+'T00:00:00Z')) || new Date(draft.scoreWeek+'T00:00:00Z').toISOString().slice(0,10)!==draft.scoreWeek))
            || (draft.testId && draft.testId !== StudyTestScores.forLesson(lesson))
            || typeof draft.clientId !== 'string' || !Array.isArray(draft.questions) || draft.questions.length !== TOTAL
            || new Set(draft.questions.map(q => q.key)).size !== TOTAL
            || !Number.isInteger(draft.done) || draft.done < 0 || (draft.done > TOTAL || (draft.done === TOTAL && !draft.completionPending))
            || !Number.isInteger(draft.first) || !Number.isInteger(draft.retryOk) || draft.first < 0 || draft.retryOk < 0 || draft.first + draft.retryOk > TOTAL
            || draft.questions.some(q => !lesson.factKeys.includes(q.key) || !['cloze','mc'].includes(q.kind)
                || (q.spellingWarningUsed !== undefined && typeof q.spellingWarningUsed !== 'boolean')
                || !Array.isArray(q.attempts) || q.attempts.length > 2 || q.attempts.some(a => !a || typeof a.answer !== 'string')
                || !Array.isArray(q.hintPositions) || q.hintPositions.length > 2
                || (q.hintRequest != null && (!Array.isArray(q.hintRequest) || q.hintRequest.length>2 || q.hintRequest.some(i=>!Number.isInteger(i) || i<0 || i>(q.kind==='mc'?3:63))))
                || q.hintPositions.some(index => !Number.isInteger(index) || index < 0 || index >= [...lesson.facts.find(f => f.key === q.key).blank].length)
                || !Array.isArray(q.eliminatedIndices) || q.eliminatedIndices.length > 2
                || q.eliminatedIndices.some(index => !Number.isInteger(index) || index < 0 || index > 3)
                || !Array.isArray(q.draftChars) || typeof q.answerText !== 'string'
                || (q.selectedIndex !== undefined && (!Number.isInteger(q.selectedIndex) || q.selectedIndex < -1 || q.selectedIndex > 3))
                || (q.kind === 'mc' && (!Array.isArray(q.opts) || q.opts.length !== 4 || q.opts.some(v => typeof v !== 'string'))))
            || !draft.questions.some(q => q.kind === 'cloze') || !draft.questions.some(q => q.kind === 'mc')) return null;
        draft.selection = lessonContext(lesson,draft.selection || {course:lesson.course,unit:lesson.unitId,topic:'',level:''});
        return draft;
    } catch (_) { return null; }
}
function renderPath() {
    StudyLessons.render(g('cz-path'), { ...selection, progress:prog(), draft:readDraft(), onOpen:openPathLesson, onResume:resumePathDraft });
}
function pathAction(callback) {
    if (pathOpening || viewMode !== 'path' || document.querySelector('.ask-overlay')) return;
    pathOpening = true;
    try { return callback(); }
    catch (_) { economyNotice('Ders açılamadı. Tekrar deneyebilirsin; kayıtlı testin korunuyor.',5000); }
    finally { pathOpening = false; }
}
function openPathLesson(item) {
    return pathAction(() => {
        const lesson = StudyLessons.getLesson(item?.id);
        if (!lesson || StudyLessons.state(lesson,prog()) === 'locked') return;
        const draft = readDraft();
        const sameFilter = StudyLessons.selectionMatchesDraft(selection,draft);
        return draft?.lessonId === lesson.id && sameFilter ? resumeDraft(lesson.id) : start(lesson);
    });
}
function resumePathDraft(expectedId, expectedClientId) {
    return pathAction(() => {
        const draft = readDraft();
        if (draft && (draft.lessonId !== expectedId || draft.clientId !== expectedClientId)) {
            renderPath(); return economyNotice('Kayıtlı oturum güncellendi. Yarım kalan ders alanından tekrar devam edebilirsin.',5000);
        }
        if (draft && StudyLessons.selectionMatchesDraft(selection,draft)) return resumeDraft(draft.lessonId);
        renderPath();
    });
}
function setView(mode) {
    closeResources(false);
    viewMode = mode; g('cz-quizview').dataset.testView = mode;
    g('cz-path').hidden = mode !== 'path'; g('cz-selection').hidden = mode !== 'path'; g('cz-ink-path').hidden = true;
    syncResourceVisibility();
    g('cz-test-top').hidden = mode === 'path' || (mode === 'paused' && (!S || S.ended));
    g('cz-question-progress').hidden = g('cz-test-top').hidden;
    g('cz-question-context').hidden = mode !== 'quiz';
    g('cz-stage').hidden = mode === 'path' || mode === 'paused'; g('cz-ink-pause').hidden = mode !== 'paused';
    g('cz-play').hidden = mode !== 'quiz'; g('cz-end').hidden = mode !== 'result';
    g('cz-mascot').style.display = mode === 'quiz' ? '' : 'none';
    const practice = !!S?.practice;
    g('cz-practice-badge').hidden = !practice;
    g('cz-watch-ad').hidden = practice; g('cz-watch-ad').disabled = !!adJob;
    g('cz-hint-btn').closest('.cz-tools').hidden = practice;
    updateHint(); refreshInk(false);
    window.dispatchEvent(new CustomEvent('lessogro:learning-view',{detail:{tab:'quiz',view:mode}}));
}
function showPath() {
    persistDraft();
    inkStartIntent = null;
    if (S?.practice) S = scoredRound && scoredRound.economyOwner === economyOwner() && scoredRound.user === me() ? scoredRound : null;
    closeDrawer(); closeAd(false); setView('path'); refreshSelection();
    StudyPhotos.unmount?.(g('cz-art'));
}
function buildRound(lesson, questions, base = {}) {
    // Karma pratik hiçbir puanlı dersin kimliğini/ilerlemesini devralmaz.
    const courseStats = base.practice ? questions.reduce((stats,q) => {
        const course = stats[q.f.course] ||= {total:0, first:0, retry:0}; course.total++; return stats;
    },{}) : { [lesson.course]:{total:TOTAL, first:base.first || 0, retry:base.retryOk || 0} };
    return { clientId:base.clientId || crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2),
        // Old completed/resumed drafts retain their original grading provenance.
        answerPolicyVersion:base.answerPolicyVersion || (Array.isArray(base.questions) ? 'v44' : 'v45'),
        user:me(), economyOwner:economyOwner(), category:base.practice ? 'Karma alıştırma' : lesson.course, lessonId:base.practice ? null : lesson.id,
        testId:base.practice ? null : StudyTestScores.forLesson(lesson), scoreWeek:base.scoreWeek || null, completedAt:Number.isSafeInteger(base.completedAt)?base.completedAt:null, scoreOwnerId:base.scoreOwnerId || SupabaseLeague.identity()?.ownerId || null,
        legacyClientIds:Array.isArray(base.legacyClientIds) ? base.legacyClientIds.filter(id => typeof id === 'string' && id.length >= 6 && id.length <= 128).slice(-256) : null,
        selection:base.practice ? null : lessonContext(lesson,base.selection || selection), courseStats, questions, queue:questions.slice(base.done || 0), total:TOTAL,
        done:base.done || 0, first:base.first || 0, retryOk:base.retryOk || 0, combo:base.combo || 0,
        ended:false, practice:!!base.practice, paused:!!base.paused, pauseReason:base.pauseReason || '', ids:questions.map(q => q.f.key), chars:[], boxes:[], optBtns:[] };
}
function start(lesson) {
    if (cloudMode() && !cloudReady()) return economyNotice('Hesap eşitlenemedi. Kaynak panelinden ücretsiz alıştırma yapabilir veya bağlantıyı yeniden deneyebilirsin.',5000);
    if (!lesson?.id) lesson = S?.lessonId ? StudyLessons.getLesson(S.lessonId) : null;
    if (!lesson || StudyLessons.state(lesson, prog()) === 'locked') return;
    const draft = readDraft();
    // İlerleme ve cüzdan kaydı tamamlanmadan tur nesnesi değiştirilmez.
    // Bulut gönderimi kendi kalıcı kuyruğunda sürer; ders seçimi onu beklemez.
    if (S?.finalizing && S.economyOwner === economyOwner() && S.user === me()) {
        if (S.lessonId === lesson.id && StudyLessons.selectionMatchesDraft(selection,S)) { showTab('quiz', true); setView('result'); }
        else economyNotice('Önceki testin sonucu kaydediliyor. Birazdan seçtiğin dersi açabilirsin.',5000);
        return;
    }
    if (draft?.completionPending && !(S?.ended && S.scoreDurable && S.clientId === draft.clientId)) {
        if (draft.lessonId === lesson.id && StudyLessons.selectionMatchesDraft(selection,draft)) return resumeDraft(lesson.id);
        economyNotice('Önceki testin sonucu korunuyor. Sonucunu kaydettikten sonra yeni teste başlayabilirsin.');
        const recovery = document.createElement('button'); recovery.type = 'button'; recovery.className = 'cz-pending-recovery';
        recovery.textContent = draft.selection.course + ' · Sonucu kaydet';
        recovery.onclick = () => {
            const current = readDraft();
            if (!current || current.clientId !== draft.clientId) return renderPath();
            selection = {...current.selection}; selectionChosen = true; refreshSelection(); g('cz-selection').open = false;
            resumePathDraft(current.lessonId,current.clientId);
        };
        g('cz-path-notice').append(recovery); return;
    }
    inkOfferLessonId = lesson.id;
    if (inkState().level < 1) {
        inkStartIntent = {lessonId:lesson.id,owner:economyOwner(),user:me()};
        if (S?.practice) {persistDraft();S=scoredRound && scoredRound.economyOwner === economyOwner() ? scoredRound : null;}
        persistDraft(); return pauseScored('empty',null);
    }
    const owner = economyOwner(), user = me();
    let begun = false;
    const begin = () => {
        if (begun || owner !== economyOwner() || user !== me() || StudyLessons.state(lesson,prog()) === 'locked') return;
        begun = true;
        if (inkState().level < 1) {
            inkStartIntent = {lessonId:lesson.id,owner,user}; persistDraft(); return pauseScored('empty',null);
        }
        const pool = lesson.facts.filter(f => StudyBank.valid(f));
        const pick = StudyBank.take('lesson::' + lesson.id, pool, TOTAL, me());
        if (pick.length !== TOTAL) { economyNotice('Bu dersin beş soruluk havuzu hazır değil.', 5000); return showPath(); }
        closeAd(false); economyNotice(); refreshWallet(); clearDraft({economyOwner:owner});
        selectionChosen = true; inkStartIntent = null;
        const flip = Math.random() < .5;
        const questions = pick.map((f,k) => makeQ({f,i:f.key}, ((k % 2 === 0) === flip) ? 'cloze' : 'mc'));
        S = buildRound(lesson, questions); scoredRound = S;
        g('cz-lesson-title').textContent = lesson.title;
        g('cz-poolmeta').textContent = lesson.unitTitle + ' · 5 soru';
        showTab('quiz', true); setView('quiz'); next();
    };
    if (((draft && !draft.completionPending) || (S && !S.ended && (S.done > 0 || S.q?.attempts.length || S.q?.hintUsed))) && typeof askConfirm === 'function')
        askConfirm('Yeni derse başlansın mı?', 'Yarım kalan test silinir; tamamlanan dersler ve Sikke bakiyen korunur.', begin);
    else begin();
}
function resumeDraft(expectedId) {
    const draft = readDraft(); if (!draft) return showPath();
    if (typeof expectedId === 'string' && expectedId !== draft.lessonId) return;
    selectionChosen = true; inkStartIntent = null; inkOfferLessonId = draft.lessonId;
    if (S?.practice) persistDraft();
    if (S?.ended && S.clientId === draft.clientId && S.economyOwner === economyOwner() && S.user === me()) {
        showTab('quiz',true); setView('result');
        if (!S.scoreDurable && !S.finalizing) retryCompletedScore(S);
        return;
    }
    const lesson = StudyLessons.getLesson(draft.lessonId);
    if (scoredRound && !scoredRound.ended && scoredRound.clientId === draft.clientId && scoredRound.economyOwner === economyOwner() && scoredRound.user === me()) {
        S = scoredRound; S.paused = false; S.pauseReason = '';
        S.selection = lessonContext(lesson,draft.selection);
        g('cz-lesson-title').textContent = lesson.title; g('cz-poolmeta').textContent = lesson.unitTitle + ' · 5 soru';
        showTab('quiz',true); setView('quiz');
        if (S.done === TOTAL) return finish();
        drawQuestion(S.q,true); return;
    }
    const questions = draft.questions.map(saved => {
        const fact = lesson.facts.find(f => f.key === saved.key);
        return Object.assign(makeQ({f:fact,i:fact.key},saved.kind),saved,{f:fact,inkBusy:false});
    });
    S = buildRound(lesson,questions,draft); S.paused = false; S.pauseReason = ''; scoredRound = S;
    g('cz-lesson-title').textContent = lesson.title; g('cz-poolmeta').textContent = lesson.unitTitle + ' · 5 soru';
    showTab('quiz',true); setView('quiz'); next(true);
}

function hideOtherAnswers(text, word, fact) {
    let remaining = String(text), hidden = '', index;
    while ((index = locate(remaining,word,fact)) >= 0) {
        hidden += remaining.slice(0,index) + '…'; remaining = remaining.slice(index+word.length);
    }
    return hidden + remaining;
}
// ---------- Soru çizimi: her adım yalnızca bir konu sorusudur ----------
function next(restoring = false) {
    closeDrawer(); mood(null); economyNotice();
    g('cz-fill').style.width = (Math.min(S.done + 1,TOTAL) / TOTAL * 100) + '%'; g('cz-fill').classList.remove('full');
    if (!S.queue.length) return finish();
    S.q = S.queue.shift(); drawQuestion(S.q, restoring);
}
function syncTestVisual(q) {
    const image=g('cz-art'),caption=g('cz-artcap'),revealed=q.feedback===true;
    const text=StudyTestImages.caption(q,StudyPhotos.get(q.f),{revealed});
    caption.textContent=text;caption.hidden=!text;caption.closest('figcaption').hidden=!text;
    image.alt=revealed?(q.f.topic || q.f.course)+' ile ilgili görsel':StudyTestImages.genericAlt;
    // Ayrıntılar yalnız gerçek doğru/yanlış değerlendirmesinden sonra açılır.
    // Yazım uyarısı ve yalnız seçenek seçmek metadata kilidini açmaz.
    StudyPhotos.setAssessmentRevealed(image,revealed);
    // Karma alıştırmada aynı görsel başlığı üst konu satırında da kullanılıyordu.
    // Kadeş gibi cevap adları oradan yeniden sızmasın; gerçek ders bilgisi kalır.
    if(S.practice) {
        const safe=value=>typeof value==='string' && value.trim() && (revealed || !StudyTestImages.containsAnswer(value,q));
        g('cz-lesson-title').textContent=[q.f.topic,q.f.unitTitle,q.f.course].find(safe) || 'Karma alıştırma';
        g('cz-poolmeta').textContent=[q.f.unitTitle,q.f.level].filter(safe)
            .concat('Karma havuz',TOTAL + ' soru','Puan ve ödül yok').join(' · ');
    }
}
function drawQuestion(q, restoring = false) {
    const n = [...q.word].length, cloze = q.kind === 'cloze';
    S.locked = false; S.chars = []; S.boxes = []; S.optBtns = []; S.answerText = '';
    q.spellingNotice = restoring && q.spellingWarningUsed && !q.feedback
        ? 'Bu sorudaki tek yazım uyarısı kullanıldı. Yazımını kontrol edip cevabını tekrar gönderebilirsin.' : '';
    g('cz-answer-boxes').replaceChildren(); g('cz-answer-boxes').hidden = true;
    g('cz-check').disabled = true; g('cz-del').hidden = true;
    g('cz-step').textContent = (S.done + 1) + ' / ' + TOTAL;
    // Aynı oturum doğrudan geri yüklendiğinde de çubuk gerçek soruyla eşleşir.
    g('cz-fill').style.width = (Math.min(S.done + 1,TOTAL) / TOTAL * 100) + '%'; g('cz-fill').classList.remove('full');
    g('cz-question-progress').querySelector('[role=progressbar]').setAttribute('aria-valuenow',String(S.done + 1));
    g('cz-course').textContent = q.f.course;
    if (S.practice) {
        StudyPractice.remember(q.f,me());
    }
    g('cz-input').lang = g('cz-answer-text').lang = g('cz-bank').lang = g('cz-mc').lang = lang(q.f);
    const answerInput = g('cz-answer-text'); answerInput.value = ''; answerInput.disabled = false;
    answerInput.classList.remove('is-correct','is-incorrect'); answerInput.removeAttribute('aria-invalid');
    const visual = g('cz-art').closest('figure'), media = StudyPhotos.get(q.f);
    const direct = [q.f.originalUrl,q.f.bg,q.f.img,media?.originalUrl,media?.bg].some(value => typeof value === 'string' && /^(?:https?:|data:image\/|blob:|[^:]+\.(?:png|jpe?g|webp|gif)(?:[?#]|$))/i.test(value));
    const available = direct || (!!media && !media.localOnly && !!(media.file || media.sourceWiki?.title || media.wikiTitles?.length || media.englishTitle || media.urls?.length || media.candidates?.length));
    visual.hidden = !available;
    StudyPhotos.mount(g('cz-art'), q.f, {lazy:false,quiz:!available,credit:g('cz-artcredit'),
        assessment:true,answerRevealed:q.feedback===true});
    syncTestVisual(q);
    g('cz-prompt').textContent = cloze ? 'Boşluğu doldur' : 'Doğru seçeneği işaretle';
    g('cz-cloze').hidden = !cloze; g('cz-mc').hidden = cloze;
    const el = g('cz-sentence'); el.textContent = ''; el.lang = 'tr';
    const w = document.createElement('span'); w.lang = lang(q.f);
    if (cloze) {
        const short = /^[\p{L}\p{N}]{1,12}$/u.test(q.word);
        S.start = short && n >= 8 && !/\d/.test(q.word) ? 1 : 0;
        S.chars = [...q.word].map((ch, index) => !isCh(ch) || index < S.start ? lc(ch, q.f) : '');
        w.className = 'cz-blank'; w.textContent = '_____'; S.blank = w;
        if (short) {
            const answerBoxes = g('cz-answer-boxes'); answerBoxes.hidden = false;
            answerBoxes.onclick = () => answerInput.focus({preventScroll:true});
            S.boxes = [...q.word].map((_,index) => { const b = document.createElement('span'); b.className = 'cz-box'; b.setAttribute('aria-label','Cevap kutusu ' + (index + 1)); answerBoxes.append(b); return b; });
        }
        const set = new Set([...lc(q.word,q.f)].filter(isCh)), pool = /\d/.test(q.word) ? DIG : q.f.language === 'en' ? EN : TR;
        const keys = shuffle([...set, ...shuffle([...pool].filter(c => !set.has(c))).slice(0, 3)]);
        g('cz-bank').textContent = ''; g('cz-bank').hidden = !short; g('cz-del').hidden = !short;
        keys.forEach(ch => { const b = document.createElement('button'); b.type = 'button'; b.className = 'cz-key'; b.textContent = uc(ch,q.f); b.onclick = () => put(ch); g('cz-bank').append(b); });
        if (restoring && q.draftChars.length === n) S.chars = q.draftChars.slice();
        restoreHint(q);
        S.answerText = restoring ? q.answerText || '' : S.start ? S.chars[0] : '';
        answerInput.value = S.answerText;
    } else {
        w.className = 'cz-blank'; w.textContent = '_____'; S.blank = w;
        const box = g('cz-mc'); box.textContent = '';
        S.optBtns = q.opts.map((o,k) => {
            const b = document.createElement('button'), l = document.createElement('span'), t = document.createElement('span');
            b.type = 'button'; b.className = 'cz-opt'; l.className = 'cz-ltr'; l.textContent = 'ABCD'[k]; t.textContent = o;
            b.setAttribute('aria-pressed','false'); b.append(l,t); b.onclick = () => selectMC(k); box.append(b); return b;
        });
        restoreHint(q);
    }
    el.append(hideOtherAnswers(q.f.text.slice(0,q.i),q.word,q.f), w, hideOtherAnswers(q.f.text.slice(q.i+q.word.length),q.word,q.f));
    if (cloze) paint(false); else {syncChoiceSelection();updateCheckButton();updateHint();}
    if (restoring && q.feedback) {
        S.locked = true;
        if (cloze) markCloze(q.status !== 'wrong');
        else {
            S.optBtns.forEach(b => { b.disabled = true; if (correctAnswer(b.lastChild.textContent,q)) b.classList.add('ok'); });
            S.blank.textContent = q.word;
        }
        result(q.status !== 'wrong', false);
    }
    updateCheckButton(); syncQuestionNotice(); persistDraft();
    if (!S.practice && (inkState().level < 1 || S.q.inkPending)) pauseScored(S.q.inkPending ? 'pending' : 'empty',S);
}

// ---------- Boşluk doldurma: metin alanı + mevcut kısa kelime kutuları ----------
function paint(syncText = true) {
    if (!S?.q || S.q.kind !== 'cloze') return;
    const cur = S.chars.findIndex((c,k) => k >= S.start && !c && isCh([...S.q.word][k]));
    S.boxes.forEach((b,k) => {
        b.textContent = uc(S.chars[k] || '', S.q.f);
        b.classList.toggle('cur', !S.locked && k === cur);
        b.classList.toggle('hint', k < S.start || S.q.hintPositions.includes(k));
        b.classList.toggle('hint-fixed', S.q.hintPositions.includes(k));
    });
    if (syncText && S.boxes.length) {
        S.answerText = S.chars.map((c,k) => c || (isCh([...S.q.word][k]) ? ' ' : [...S.q.word][k])).join('');
        g('cz-answer-text').value = S.answerText;
    }
    // For phrases, punctuation and numbers the actual typed text is the answer.
    // Hint display must not silently reinsert an omitted apostrophe or symbol.
    const hints = g('cz-hint-letters'), revealed = S.q.hintPositions.length || S.start;
    hints.hidden = !revealed;
    hints.textContent = revealed ? 'Açılan harfler: ' + [...S.q.word].map((ch,k) => !isCh(ch) || k < S.start || S.q.hintPositions.includes(k) ? uc(ch,S.q.f) : '·').join('') : '';
    updateCheckButton();
    updateHint(); persistDraft();
}
function editAnswer(value) {
    if (!active() || !scoreReady() || S.locked || adJob || S.q.kind !== 'cloze') return;
    S.answerText = value; S.q.spellingNotice = ''; syncQuestionNotice();
    const entered = [...answerNorm(value, S.q.f)]; let cursor = 0;
    S.chars = [...S.q.word].map((ch,k) => {
        if (!isCh(ch)) {
            // Align the display across an optional apostrophe without changing
            // the raw text that the answer policy grades.
            if (entered[cursor] === answerNorm(ch,S.q.f)) cursor++;
            return lc(ch,S.q.f);
        }
        const typed = entered[cursor++] || '';
        return k < S.start || S.q.hintPositions.includes(k) ? lc(ch,S.q.f) : typed;
    });
    paint(false);
}
function put(ch) {
    if (!active() || !scoreReady() || S.locked || adJob || S.q.kind !== 'cloze') return;
    if (!S.boxes.length) {
        const value = String(S.answerText || '') + ch; g('cz-answer-text').value = value;
        editAnswer(value); sfx('tap'); return;
    }
    S.q.spellingNotice = ''; syncQuestionNotice();
    const k = S.chars.findIndex((c,i) => i >= S.start && !c && isCh([...S.q.word][i]));
    if (k < 0) return;
    S.chars[k] = lc(ch); sfx('tap'); paint();
}
function del() {
    if (!active() || !scoreReady() || S.locked || adJob || S.q.kind !== 'cloze') return;
    if (!S.boxes.length) {
        const value = [...String(S.answerText || '')].slice(0,-1).join(''); g('cz-answer-text').value = value;
        editAnswer(value); sfx('tap'); return;
    }
    S.q.spellingNotice = ''; syncQuestionNotice();
    for (let k = S.chars.length-1; k >= S.start; k--) if (S.chars[k] && isCh([...S.q.word][k]) && !S.q.hintPositions.includes(k)) { S.chars[k] = ''; sfx('tap'); break; }
    paint();
}
function markCloze(ok) {
    S.blank.textContent = S.q.word; S.blank.classList.add(ok ? 'ok' : 'bad');
    S.boxes.forEach(b => { b.classList.remove('cur'); b.classList.add(ok ? 'ok' : 'bad'); });
    const input = g('cz-answer-text'); input.disabled = true; input.classList.add(ok ? 'is-correct' : 'is-incorrect');
    input.setAttribute('aria-invalid',String(!ok)); g('cz-check').disabled = true;
}
function clozeReady() {
    const value = String(S?.answerText || '').trim(), q = S?.q;
    if (!value || !q) return false;
    if (!S.boxes.length || correctAnswer(value,q)) return true;
    // A one-letter omission must be submittable both for its single warning and
    // for the following graded attempt; the warning never becomes a length gate.
    if (answerCandidate(value,q,{spellingWarningUsed:false}).status === 'review') return true;
    const count = text => [...answerNorm(text,q.f)].filter(isCh).length;
    const minimum = Math.min(...q.accepted.map(count).filter(length => length > 0));
    return count(value) >= minimum;
}
function updateCheckButton() {
    const q = S?.q, selected = S?.optBtns?.[q?.selectedIndex];
    const ready = q?.kind === 'mc' ? !!selected && !selected.disabled && !selected.hidden : clozeReady();
    g('cz-check').disabled = !q || !active() || (!S.practice && !cloudReady()) || S.locked || !!adJob || !ready;
}
function syncChoiceSelection() {
    if (S?.q?.kind !== 'mc') return;
    S.optBtns.forEach((button,index) => {
        const selected = index === S.q.selectedIndex && !button.disabled && !button.hidden;
        button.classList.toggle('is-selected',selected); button.setAttribute('aria-pressed',String(selected));
    });
}
function selectMC(index) {
    if (!active() || !scoreReady() || S.locked || adJob || S.q.kind !== 'mc') return;
    const button = S.optBtns[index]; if (!button || button.disabled || button.hidden) return;
    S.q.selectedIndex = index; sfx('tap'); syncChoiceSelection(); updateCheckButton(); persistDraft();
}
function check() {
    if (!active() || !scoreReady() || S.locked || adJob || g('cz-check').disabled) return;
    if (S.q.kind === 'mc') {
        const button = S.optBtns[S.q.selectedIndex];
        if (button) answerMC(button,S.q.opts[S.q.selectedIndex]);
        return;
    }
    if (!clozeReady()) return;
    const q = S.q, value = String(S.answerText).trim(), decision = answerCandidate(value,q);
    sfx('tap');
    if (decision.status === 'review') {
        q.spellingWarningUsed = true;
        q.spellingNotice = 'Cevabında küçük bir yazım veya kesme işareti farkı olabilir. Cevabını kontrol edip tekrar deneyebilirsin. Bu uyarı bu soruda bir kez verilir; henüz deneme, puan veya Mürekkep düşülmedi.';
        syncQuestionNotice(); persistDraft(); updateCheckButton();
        g('cz-answer-text').focus({preventScroll:true}); return;
    }
    q.spellingNotice = ''; S.locked = true; syncQuestionNotice(); g('cz-input').blur(); g('cz-answer-text').blur();
    q.lastAnswer = value;
    const ok = decision.status === 'correct'; markCloze(ok); result(ok);
}

// ---------- 4 şıklı giriş ----------
function answerMC(btn,val) {
    if (!active() || !scoreReady() || S.locked || adJob || btn.disabled || btn.hidden || S.q.kind !== 'mc') return;
    sfx('tap'); S.locked = true; g('cz-check').disabled = true;
    const q = S.q, ok = correctAnswer(val,q); q.lastAnswer = val;
    S.optBtns.forEach(b => { b.disabled = true; if (correctAnswer(b.lastChild.textContent,q)) b.classList.add('ok'); });
    btn.classList.add(ok ? 'glow' : 'bad', ...(ok ? [] : ['shake']));
    S.blank.textContent = q.word; S.blank.classList.add(ok ? 'ok' : 'bad'); result(ok);
}

// ---------- Ortak: maskot + ses + alt çekmece ----------
function mood(c) {
    const m = g('cz-mascot'); m.classList.remove('happy', 'sad'); void m.getBoundingClientRect();
    if (c) m.classList.add(c);
}
function authoredExplanation(fact) {
    const text = String(fact.explanation || '').trim();
    if (!text) return '';
    const model = String(fact.example || '').trim(), html = esc(text);
    return fact.language === 'en' && model && text.includes(model)
        ? html.replace(esc(model), () => `<span lang="en">${esc(model)}</span>`) : html;
}
async function result(ok, count = true) {
    const round = S, q = S.q; S.ok = ok; q.feedback = true;
    if (count) {
        q.attempts.push({ answer:q.lastAnswer, correct:ok, retry:q.retried });
        q.status = ok ? (q.retried ? 'retry' : 'first') : 'wrong';
        if (!ok && !S.practice && !q.inkCharged) q.inkPending = true;
    }
    updateHint();
    // Soru görseli zaten yükleniyor/görünür; cevap anında tekrar bağlanıp yanıp sönmez.
    syncTestVisual(q);
    if (count && ok) {
        if (!q.retried) { S.first++; S.courseStats[q.f.course].first++; }
        else { S.retryOk++; S.courseStats[q.f.course].retry++; }
        S.combo++;
    } else if (count) S.combo = 0;
    mood(ok ? 'happy' : 'sad'); sfx(ok ? (S.combo >= 3 ? 'combo' : 'ok') : 'bad');
    const t = q.f.text, d = g('cz-drawer');
    const sent = `${esc(t.slice(0, q.i))}<mark lang="${lang(q.f)}">${esc(q.word)}</mark>${esc(t.slice(q.i + q.word.length))}`;
    const head = ok ? (S.combo >= 3 ? `${Ico.html('flame', 20)} ${S.combo} üst üste doğru!` : `${Ico.html('checkc', 20)} ${PRAISE[S.done % PRAISE.length]}`) : `${Ico.html('xc', 20)} Doğru cevap: <span lang="${lang(q.f)}">${esc(uc(q.word, q.f))}</span>`;
    d.className = 'cz-drawer ' + (ok ? 'ok' : 'bad');
    const explanation = authoredExplanation(q.f);
    const matched = ok ? answerCandidate(q.lastAnswer,q,{allowReview:false}) : null;
    const variant = matched?.variant ? `<p class="cz-explanation">${matched.reason === 'alias' ? 'Bu cevap da kabul edilir. Örnek cevap:' : 'Cevabın kabul edildi. Standart yazım:'} <b lang="${lang(q.f)}">${esc(matched.reason === 'alias' ? q.word : matched.acceptedAnswer)}</b></p>` : '';
    d.innerHTML = `<h3>${head}</h3><p lang="tr">${sent}</p>${variant}${explanation ? `<p class="cz-explanation" lang="tr">${explanation}</p>` : ''}${q.f.source ? `<a class="cz-source" href="${esc(q.f.source)}" target="_blank" rel="noopener noreferrer">Bilginin kaynağı</a>` : ''}<div class="cz-feedback-actions">${!ok && !q.retried ? '<button type="button" id="cz-retry" class="cz-retry">Tekrar Dene</button>' : ''}<button type="button" id="cz-next">Devam Et</button></div>`;
    g('cz-next').onclick = onNext;
    if (g('cz-retry')) g('cz-retry').onclick = retryQuestion;
    persistDraft(); updateFeedbackControls();
    requestAnimationFrame(() => {if (S === round && round.q === q && viewMode === 'quiz') d.classList.add('show');});
    if (!round.practice && q.inkPending) await consumeWrongInk(round,q);
    else if (!round.practice && inkState().level < 1) pauseScored('empty',round);
}
function closeDrawer() { g('cz-drawer').classList.remove('show'); }
function retryQuestion() {
    if (!active() || !scoreReady() || !S.locked || S.ok || S.q.retried || !g('cz-drawer').classList.contains('show')) return;
    const q = S.q; q.retried = true; q.feedback = false; q.answerText = ''; q.draftChars = []; q.selectedIndex = -1;
    closeDrawer(); mood(null); drawQuestion(q); // Aynı adım, aynı ipucu makbuzu; kuyruk uzamaz.
}
function onNext() {
    if (!active() || !scoreReady() || !S.locked || !g('cz-drawer').classList.contains('show')) return;
    S.q.feedback = false; S.done++; persistDraft(); next();
}
// ---------- Puan sistemi ----------
// Tur = 100 puan (5 soru; ilk denemede soru başına 20 puan). İlk denemede doğru = tam puan, tekrar sorusunda doğru = yaklaşık yarısı, yanlış = 0.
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

function scoreResultMatches(round,result) {
    const identity = SupabaseLeague.identity();
    return round && !round.practice && round.user === me() && round.economyOwner === economyOwner()
        && (!result.clientId || result.clientId === round.clientId)
        && (!result.testId || result.testId === round.testId)
        && (!result.ownerId || ((!identity?.ownerId || identity.ownerId === result.ownerId) && (!round.scoreOwnerId || round.scoreOwnerId === result.ownerId)));
}
const accountScorePath = round => cloudMode() && !round?.practice && round?.answerPolicyVersion === 'v45';
const publishedAccountScores = new Set();
function completedAccountScore(round,outcome) {
    const identity = {clientId:round.clientId,testId:round.testId,ownerId:round.scoreOwnerId || round.economyOwner};
    const base = {...identity,saved:false,pending:false,queued:false,persistent:false,accountCompletion:true};
    const detail = outcome?.result, score = detail?.score;
    const object = value => !!value && typeof value === 'object' && !Array.isArray(value);
    if ((outcome?.ownerId && outcome.ownerId !== identity.ownerId)
        || (outcome?.snapshot?.ownerId && outcome.snapshot.ownerId !== identity.ownerId)
        || (detail?.clientId && detail.clientId !== identity.clientId)
        || (detail?.testId && detail.testId !== identity.testId)
        || (score?.ownerId && score.ownerId !== identity.ownerId)
        || (score?.clientId && score.clientId !== identity.clientId)
        || (score?.testId && score.testId !== identity.testId)) return {...base,code:'INVALID_SCORE_RESPONSE'};
    if (!outcome?.ok) {
        const queued = !!(outcome?.pending && outcome?.persistent);
        return {...base,code:outcome?.code || outcome?.reason || 'CONNECTION_UNAVAILABLE',
            pending:!!outcome?.pending,queued,persistent:queued,
            storageFull:outcome?.code === 'STORAGE_UNAVAILABLE',attemptPoints:round.pts};
    }
    if (!object(score)) return {...base,code:'INVALID_SCORE_RESPONSE'};
    // The atomic operation has recorded the completed test even when its week
    // expired; that terminal outcome must never be displayed as a saved score.
    if (score.saved === false || score.code) return {...score,...base,code:score.code || 'INVALID_SCORE_RESPONSE',
        persistent:true,accountCompleted:score.code === 'EXPIRED_SCORE'};
    const metric = value => value != null && Number.isFinite(Number(value)) && Number(value) >= 0 && Number(value) <= POINTS_FULL;
    if (!Number.isFinite(Number(score.score ?? score.totalPoints)) || Number(score.score ?? score.totalPoints) < 0
        || !Number.isFinite(Number(score.rank)) || Number(score.rank) < 1
        || !metric(score.attemptPoints) || !metric(score.previousBest) || !metric(score.bestPoints)
        || !metric(score.delta ?? score.points) || !metric(score.appliedPoints)) return {...base,code:'INVALID_SCORE_RESPONSE'};
    const duplicate = !!(outcome.duplicate || score.duplicate);
    return {...score,...identity,duplicate,appliedPoints:duplicate ? 0 : score.appliedPoints,
        saved:true,pending:false,queued:false,persistent:true,accountCompletion:true,accountCompleted:true};
}
function publishAccountScore(result,notifyResult=true) {
    if (!result?.saved || result.ownerId !== economyOwner()) return;
    const key = result.ownerId + ':' + result.clientId;
    if (publishedAccountScores.has(key)) return;
    if (publishedAccountScores.size >= 256) publishedAccountScores.delete(publishedAccountScores.values().next().value);
    publishedAccountScores.add(key);
    let refresh;
    try { refresh = window.StudyLeaderboard?.refresh?.(); } catch (_) {}
    if (notifyResult) window.dispatchEvent(new CustomEvent('lessogro:score-saved',{detail:result}));
    Promise.resolve(refresh).then(()=>window.dispatchEvent(new Event('lessogro:leaderboard-refreshed'))).catch(()=>{});
}
function renderScoreResult(result,line=g('cz-rank'),round=S) {
    if(!line?.isConnected || !result || !scoreResultMatches(round,result))return;
    const rewardLine = g('cz-score-award'), bestLine = g('cz-test-best');
    if(result.saved) {
        const delta = Math.max(0,Number(result.delta ?? result.points) || 0);
        const best = result.bestPoints == null ? null : Number(result.bestPoints);
        if(bestLine && Number.isFinite(best))bestLine.textContent='Bu testin en iyi puanı: ' + best + '/100';
        if(rewardLine)rewardLine.textContent=result.legacy
            ? 'Yeni lig kazanımı: +0 · Bu eski gönderim zaten kaydedilmiş; tekrar puan eklenmedi.'
            : 'Bu denemenin lig katkısı: +' + delta + ' puan'
                + (result.duplicate ? ' · Daha önce kaydedildi; tekrar puan eklenmedi.' : delta === 0 ? ' · Önceki en iyi puanı aşmadın.' : '');
        line.innerHTML=`${Ico.html('medal',16)} Lig sıran: <b>#${Number(result.rank)}</b> <span class="mut">· ${Number(result.totalPoints ?? result.score)} haftalık puan</span>`;
    }
    else if(result.code==='SETUP_REQUIRED')line.textContent='Turun cihazda bekliyor. Bulut skor kurulumu tamamlanınca otomatik gönderilecek.';
    else if(result.code==='ANONYMOUS_DISABLED')line.textContent='Turun cihazda bekliyor. Buluta göndermek için hesabına giriş yap.';
    else if(result.code==='ACCOUNT_REQUIRED')line.textContent='Turun korunuyor. Bu rumuzun kendi hesabına giriş yaparak puanı gönderebilirsin.';
    else if(result.code==='EXPIRED_SCORE')line.textContent='Tur önceki haftaya ait; yeni haftanın puanına eklenmedi.';
    else if(result.code==='LEGACY_TEST_ID_REQUIRED')line.textContent='Eski turun test kimliği belirlenemedi; kayıt korunuyor ve tahmini puan eklenmiyor.';
    else if(result.code==='UNVERIFIED_SCORE')line.textContent='Eski turun cevap kanıtı bulunamadı. Kaydı korunuyor; yeni puan için güncel sürümde testi tekrar çözebilirsin.';
    else if(['TEST_ID_REQUIRED','UNKNOWN_TEST','INVALID_TEST_ID','REQUEST_CONFLICT','INVALID_SCORE','INVALID_ROUND','INVALID_ANSWERS','ANSWER_POLICY_MISMATCH','UNSUPPORTED_ANSWER_POLICY','UNVERIFIED_TEST_RECEIPT','INVALID_SCORE_RESPONSE'].includes(result.code))line.textContent='Skor kaydı doğrulanamadı; test sonucun korunuyor.';
    else if(result.storageFull)line.textContent='Turun bu oturumda bekliyor; tarayıcı kalıcı kayda izin vermedi.';
    else if(result.pending)line.textContent=result.accountCompletion
        ? 'Testin tamamlanma kaydı cihazda korunuyor; bağlantı gelince cevapların doğrulanıp puanın bir kez kaydedilecek.'
        : 'Turun cihazda kaydedildi; bağlantı gelince yalnız en iyi puanındaki artış gönderilecek.';
    else line.textContent='Skor verisi gönderilemedi; yeni bir tur başlatabilirsin.';
    if(!result.saved && rewardLine)rewardLine.textContent=result.accountCompleted && result.code==='EXPIRED_SCORE'
        ? 'Yeni lig kazanımı: +0 · Bu test önceki haftaya ait.'
        : 'Yeni lig kazanımı: sunucu onayı bekleniyor; test puanın ' + round.pts + '/100.';
    if(!result.saved && !result.accountCompleted && !(result.queued && result.persistent)) {
        const retry = document.createElement('button'); retry.type='button'; retry.className='cz-ghost2';
        retry.textContent='Puan kaydını yeniden dene'; retry.onclick=()=>retryCompletedScore(round); line.append(retry);
    }
}
function clearCompletedScoreDraft(round) {
    try {
        const saved=JSON.parse(StudyStorage.getItem(draftKey(round.economyOwner)) || 'null');
        if(saved?.clientId===round.clientId && !saved.practice)clearDraft(round);
    } catch (_) { }
}
function markScoreDurable(round,outcome) {
    if(!outcome || outcome.clientId!==round.clientId || outcome.testId!==round.testId) return;
    if(outcome.saved || (outcome.queued && outcome.persistent) || (outcome.accountCompleted && outcome.code==='EXPIRED_SCORE'))round.scoreDurable=true;
    if(round.scoreDurable && round.coinsSettled) {
        round.finalizing=false; clearCompletedScoreDraft(round);
    }
}
function sendCompletedScore(round,line=g('cz-rank')) {
    if(round.scoreSending)return round.scoreSending;
    // v45 cloud tests submit one immutable completion proof. Its atomic server
    // operation owns both the score and reward; no separate score queue is made.
    const accountCompletion = accountScorePath(round);
    const job = accountCompletion ? awardTestCoins(round,round.pts).then(outcome=>{
        round.coinsSettled=!!outcome?.ok || !!(outcome?.pending && outcome?.persistent);
        return completedAccountScore(round,outcome);
    }) : backendLeague.saveScore(round.pts,{username:round.user,clientId:round.clientId,testId:round.testId,
        legacyClientIds:round.legacyClientIds,ownerId:round.scoreOwnerId || undefined,week:round.scoreWeek,
        validation:{kind:'lesson',lessonId:round.lessonId,answerPolicyVersion:round.answerPolicyVersion,
            questions:round.questions.map(q=>({key:q.f.key,kind:q.kind,status:q.status,attempts:q.attempts,lastAnswer:q.lastAnswer || '',spellingWarningUsed:!!q.spellingWarningUsed}))},
        round:{first:round.first,retry:round.retryOk,total:TOTAL},onQueued:outcome=>markScoreDurable(round,outcome)
    });
    round.scoreSending=job.then(result=>{
        markScoreDurable(round,result);
        if(S?.clientId===round.clientId && line?.isConnected && scoreResultMatches(round,result))renderScoreResult(result,line,round);
        if(accountCompletion)publishAccountScore(result);
        return result;
    }).catch(()=>{
        if(S?.clientId===round.clientId && line?.isConnected) {
            line.textContent='Puan kaydı bekliyor; tamamlanan testin korunuyor.';
            const retry=document.createElement('button');retry.type='button';retry.className='cz-ghost2';
            retry.textContent='Puan kaydını yeniden dene';retry.onclick=()=>retryCompletedScore(round);line.append(retry);
        }
        return null;
    }).finally(()=>{round.scoreSending=null;});
    return round.scoreSending;
}
function retryCompletedScore(round) {
    if(S!==round || !round.ended || round.practice || round.scoreSending
        || round.user!==me() || round.economyOwner!==economyOwner())return;
    round.finalizing=true;
    if(accountScorePath(round)) {
        round.coinRewardJob=null;
        const coinJob=awardTestCoins(round,round.pts).then(outcome=>{
            renderCoinReward(round,outcome,g('cz-coin-reward'));
            round.coinsSettled=!!outcome?.ok || !!(outcome?.pending && outcome?.persistent);
            if(round.coinsSettled && round.scoreDurable)clearCompletedScoreDraft(round);
        });
        const scoreJob=sendCompletedScore(round);
        Promise.allSettled([coinJob,scoreJob]).then(()=>{
            round.finalizing=false;
            if(round.coinsSettled && round.scoreDurable)clearCompletedScoreDraft(round);
        });
        return;
    }
    if(cloudMode() && !round.coinsSettled) {
        round.coinRewardJob=null;
        awardTestCoins(round,round.pts).then(outcome=>{
            renderCoinReward(round,outcome,g('cz-coin-reward'));
            round.coinsSettled=!!outcome.ok || !!(outcome.pending && outcome.persistent);
            if(round.coinsSettled && round.scoreDurable)clearCompletedScoreDraft(round);
        }).finally(()=>{round.finalizing=false;});
    }
    sendCompletedScore(round).finally(()=>{if(!round.scoreDurable || !round.coinsSettled)round.finalizing=false;});
}

function ring(p) {
    const R = 54, C = 2 * Math.PI * R, off = C * (1 - p / 100);
    return `<div class="cz-ring" role="img" aria-label="${p} puan"><svg viewBox="0 0 128 128" width="150" height="150"><circle cx="64" cy="64" r="${R}" class="rg-bg"/><circle cx="64" cy="64" r="${R}" class="rg-fg" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" data-off="${off.toFixed(1)}"/></svg><div class="rg-num"><b id="cz-pts">0</b><span>/ ${POINTS_FULL}</span></div></div>`;
}
function animateRing(e, p) {
    const fg = e.querySelector('.rg-fg'), num = e.querySelector('#cz-pts'); if (!fg || !num) return;
    requestAnimationFrame(() => { fg.style.strokeDashoffset = fg.dataset.off; });
    const t0 = performance.now(), D = 900;
    (function tick(t) {
        const k = Math.min(1, (t - t0) / D); num.textContent = Math.round(p * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
    })(t0);
}

function reviewAnswers(round) {
    return `<details id="cz-review" class="cz-round-review"><summary>Doğru ve yanlış cevapları gözden geçir (${round.total})</summary>${round.questions.map((q,index) => {
        const right = q.status === 'first' || q.status === 'retry';
        const status = q.status === 'first' ? 'İlk denemede doğru' : q.status === 'retry' ? 'Tekrar denemede doğru' : 'Yanlış';
        const attempts = q.attempts.map(attempt => `<span>${attempt.retry ? 'Tekrar: ' : 'Cevabın: '}${esc(attempt.answer || '—')}</span>`).join('<br>');
        return `<article class="cz-review-item ${right ? 'is-correct' : 'is-incorrect'}"><strong class="cz-review-status">${index+1}. ${status} · ${q.kind === 'mc' ? 'Çoktan seçmeli' : 'Boşluk doldurma'}</strong><p class="cz-review-prompt">${esc(q.f.text)}</p><p class="cz-review-answer">${attempts}<br>Doğru cevap: <b lang="${lang(q.f)}">${esc(q.word)}</b></p>${authoredExplanation(q.f) ? `<p class="cz-review-explanation">${authoredExplanation(q.f)}</p>` : ''}</article>`;
    }).join('')}</details>`;
}
function finishPractice() {
    if (!S?.practice || S.ended || S.done !== TOTAL) return;
    const round = S; round.ended = true; clearDraft(round); setView('result');
    g('cz-fill').style.width = '100%'; g('cz-fill').classList.add('full'); g('cz-step').textContent = '5 / 5';
    const correct = round.first + round.retryOk;
    try {
        const key = PRACTICE_HISTORY_KEY + round.economyOwner, raw = JSON.parse(StudyStorage.getItem(key) || '[]');
        const history = Array.isArray(raw) ? raw : [];
        if (!history.some(item => item.clientId === round.clientId)) StudyStorage.setItem(key,JSON.stringify([...history,{clientId:round.clientId,mode:'mixed',correct,total:TOTAL,at:Date.now(),questions:round.questions.map(q => ({key:q.f.key,course:q.f.course,topic:q.f.topic,kind:q.kind,status:q.status}))}].slice(-32)));
    } catch (_) { }
    const e = g('cz-end');
    e.innerHTML = `<h2 class="cz-endh">Alıştırma tamamlandı</h2><p class="cz-practice-badge">ÜCRETSİZ ALIŞTIRMA</p><div class="cz-practice-result">${correct}/5 doğru · ${5-correct}/5 yanlış<br>${round.first} ilk denemede, ${round.retryOk} tekrar denemede doğru.</div><p class="cz-ink-endnote">Bu alıştırma Mürekkep tüketmez. Puan, lig, Sikke ödülü ve gerçek ders ilerlemesi değişmedi. Kayıtlı puanlı testin korunuyor.</p>${reviewAnswers(round)}<div class="cz-result-actions"><button type="button" id="cz-practice-again" class="cz-practice-btn">Alıştırmayı Yeniden Çöz</button><button type="button" id="cz-practice-resume" class="cz-ghost2">Puanlı Teste Dön</button><button type="button" id="cz-practice-backpath" class="cz-ghost2">Ders Yoluna Dön</button></div>`;
    g('cz-practice-again').textContent = 'Yeni Karma Alıştırma';
    g('cz-practice-again').onclick = startPractice;
    g('cz-practice-resume').onclick = () => {if(inkState().level > 0)resumeScored();else {S=scoredRound && scoredRound.economyOwner === economyOwner() ? scoredRound : null;pauseScored('empty',S);}};
    g('cz-practice-backpath').onclick = showPath; mood('happy'); sfx('win');
}
async function finish() {
    if (!S || S.ended || S.done !== TOTAL || S.total !== TOTAL || S.economyOwner !== economyOwner() || S.user !== me()) return;
    if (S.practice) return finishPractice();
    if (inkState().level < 1 || S.q?.inkPending) return pauseScored(S.q?.inkPending ? 'pending' : 'empty',S);
    const completedRound = S, lesson = StudyLessons.getLesson(S.lessonId);
    if (!lesson || S.testId !== StudyTestScores.forLesson(lesson)) return;
    // İsteğin yardımcı eski makbuz listesi, yeniden açılan aynı taslakta değişmez.
    if (!Array.isArray(S.legacyClientIds)) S.legacyClientIds = StudyTestScores.legacyReceipts(lesson.id,S.user,S.clientId);
    // Lig ve hesap işlemi aynı değişmez haftayı/makbuzu kullanır.
    S.scoreWeek ||= (()=>{const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(cloudMode()?StudyAccount.now():Date.now()));const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));const d=new Date(Date.UTC(+p.year,+p.month-1,+p.day));d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return d.toISOString().slice(0,10);})();
    S.completedAt ||= cloudMode()?StudyAccount.now():Date.now();
    S.ended = true; S.finalizing = true; persistDraft(true); updateHint(); setView('result');
    g('cz-fill').style.width = '100%'; g('cz-fill').classList.add('full'); g('cz-step').textContent = '5 / 5';
    const e = g('cz-end'); e.innerHTML = '<p>Test sonucun kaydediliyor…</p>';
    const pts = calcPoints(S.first,S.retryOk,S.total), [label,icon] = gradeOf(pts); S.pts = pts;
    // Yerel en iyi sonuç bulut ödülünün kanıtı değildir. Yalnız eski makbuz kimlikleri
    // gönderilir; sunucu aynı kullanıcının gerçek eski makbuzlarını doğrular.
    let inkStopped = false;
    const commit = () => {
        if (S !== completedRound || S.economyOwner !== economyOwner() || S.user !== me()) return null;
        // İlerleme kilidi beklenirken başka sekme son mürekkebi tüketmiş olabilir.
        if (inkState().level < 1 || S.q?.inkPending) { inkStopped = true; return null; }
        const P = prog(), receipts = Array.isArray(P.roundReceipts) ? P.roundReceipts : [];
        if (!receipts.includes(S.clientId)) {
            P.best = Math.max(P.best || 0,S.first); P.bestPts = Math.max(P.bestPts || 0,pts); P.played = (P.played || 0)+1;
            P.courses = P.courses && typeof P.courses === 'object' ? P.courses : {};
            Object.entries(S.courseStats).forEach(([course,stats]) => {
                const old = P.courses[course] || {}, coursePts = calcPoints(stats.first,stats.retry,stats.total);
                P.courses[course] = { ...old, played:(old.played || 0)+1, bestPts:Math.max(old.bestPts || 0,coursePts),
                    answered:(old.answered || 0)+stats.total, first:(old.first || 0)+stats.first, retry:(old.retry || 0)+stats.retry };
            });
            StudyLessons.complete(P,lesson,S); P.roundReceipts = [...receipts,S.clientId].slice(-256); saveProg(P);
        }
        return P;
    };
    let P;
    try { P = navigator.locks?.request ? await navigator.locks.request('lessogro-progress:' + KEY + '::' + completedRound.economyOwner, commit) : commit(); }
    catch (_) { P = commit(); }
    if (!P || S !== completedRound || completedRound.economyOwner !== economyOwner() || completedRound.user !== me()) {
        completedRound.finalizing = false;
        if (inkStopped && S === completedRound && completedRound.economyOwner === economyOwner() && completedRound.user === me()) {
            completedRound.ended = false; pauseScored('empty',completedRound);
        }
        return;
    }
    updateSelectionSummary();
    const stars = pts >= 85 ? 3 : pts >= 55 ? 2 : 1, correct = S.first + S.retryOk;
    const following = StudyLessons.nextLesson(lesson,P);
    e.innerHTML = `<h2 class="cz-endh">${Ico.html(icon,24)} ${label}</h2><p>${esc(lesson.title)}</p>
${ring(pts)}<div class="cz-stars" aria-label="${stars} yıldız">${[1,2,3].map(n => `<span class="${n <= stars ? 'on' : ''}">${Ico.html('star',30)}</span>`).join('')}</div>
<p class="cz-sum">${correct}/5 doğru · ${5-correct}/5 yanlış<br>${S.first}/5 ilk denemede doğru · ${S.retryOk} tekrar denemede doğru<br><span id="cz-test-best">Bu testin cihazdaki en iyi sonucu: ${Number(P.lessons?.[lesson.id]?.bestPts) || pts}/100</span></p>
<p id="cz-score-award" class="cz-rankline" role="status" aria-live="polite">Yeni lig kazanımı: sunucu onayı bekleniyor.</p>
<p id="cz-coin-reward" class="cz-rankline" role="status" aria-live="polite">Test ödülü hesaplanıyor…</p>
<div id="cz-rank" class="cz-rankline"><span class="cz-dots"><i></i><i></i><i></i></span> Sıralaman hesaplanıyor</div>
${reviewAnswers(S)}<div class="cz-result-actions">${following ? '<button type="button" class="cz-again" id="cz-nextlesson">Sıradaki Derse Geç</button>' : ''}
<button type="button" class="cz-again" id="cz-again">Bu Dersi Yeniden Çöz</button><button type="button" class="cz-ghost2" id="cz-backpath">Ders Yoluna Dön</button>
<button type="button" class="cz-ghost2" id="cz-showboard"><span data-ico="trophy" data-size="18"></span> Ligi Gör</button><button type="button" class="cz-ghost" id="cz-home">Ana Sayfa</button></div>`;
    Ico.fill(e); animateRing(e,pts);
    g('cz-again').onclick = () => start(lesson);
    if (g('cz-nextlesson')) g('cz-nextlesson').onclick = () => start(following);
    g('cz-backpath').onclick = showPath; g('cz-showboard').onclick = () => showTab('board'); g('cz-home').onclick = () => switchTab('reels');
    mood('happy'); sfx('win');
    const coinLine = g('cz-coin-reward');
    const coinJob = awardTestCoins(completedRound,pts).then(outcome => {renderCoinReward(completedRound,outcome,coinLine);return outcome;})
        .catch(() => renderCoinReward(completedRound,{ok:false,reason:'storage'},coinLine));
    const scoreJob = sendCompletedScore(completedRound);
    const settleCoins = outcome => {
        completedRound.coinsSettled=!cloudMode() || !!outcome?.ok || !!(outcome?.pending && outcome?.persistent);
        if(completedRound.scoreDurable && completedRound.coinsSettled) {completedRound.finalizing=false;clearCompletedScoreDraft(completedRound);}
    };
    coinJob.then(settleCoins,settleCoins);
    // Web Lock beklenirken tamamlanma taslağı korunur. Yeni tur, cüzdan ve
    // kalıcı skor kuyruğu işlemleri sonuçlandıktan sonra açılabilir; ağ beklenmez.
    Promise.allSettled([coinJob,scoreJob]).then(() => {
        completedRound.finalizing = false;
        if(completedRound.scoreDurable && completedRound.coinsSettled)clearCompletedScoreDraft(completedRound);
    });
}

// Sunucu snapshot'ı yerel görünümü yeniler; eski hesabın işlem yanıtı uygulanmaz.
window.addEventListener('lessogro:account-data',event=>{
    if(event.detail?.ownerId!==economyOwner())return;
    refreshWallet();updateCheckButton();
    if(viewMode==='path'){updateSelectionSummary();renderPath();}
});
// ---------- Supabase lig ve genel sıralama ----------
let boardBusy=false,boardAgain=false,boardScope='league',liveStop=null,liveState='CLOSED',refreshTimer=0,pollTimer=0;
window.addEventListener('lessogro:score-saved',event=>{
    if(S?.ended && !S.practice && event.detail && S.clientId===event.detail.clientId && scoreResultMatches(S,event.detail)) {
        renderScoreResult(event.detail);
        markScoreDurable(S,event.detail);
    }
});
window.addEventListener('lessogro:account-operation',event=>{
    const outcome=event.detail;
    if(!cloudMode() || outcome?.kind!=='test_complete' || outcome.ownerId!==economyOwner()
        || typeof outcome.id!=='string' || !outcome.id.startsWith('test:'))return;
    const clientId=outcome.id.slice(5), detail=outcome.result;
    const round=[S,scoredRound].find(value=>value?.ended && accountScorePath(value)
        && value.clientId===clientId && value.economyOwner===outcome.ownerId && value.user===me());
    if(round) {
        const result=completedAccountScore(round,outcome);
        // An immediate operation is rendered by finish/retry. Only a later
        // queued flush renders the coin line here, avoiding a duplicate sound.
        if(!round.scoreSending) {
            round.coinRewardJob=Promise.resolve(outcome);
            renderCoinReward(round,outcome,g('cz-coin-reward'));
        }
        round.coinsSettled=!!outcome.ok || !!(outcome.pending && outcome.persistent);
        markScoreDurable(round,result);
        if(S===round)renderScoreResult(result,g('cz-rank'),round);
        publishAccountScore(result);
    } else if(outcome.ok && detail?.testId) {
        // A completed queue item may flush after another test has opened. It
        // still refreshes the leaderboard, without changing the active result.
        const result=completedAccountScore({clientId,testId:detail.testId,
            scoreOwnerId:outcome.ownerId,economyOwner:outcome.ownerId},outcome);
        publishAccountScore(result,false);
    }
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
function showTab(which, preserveQuiz = false) {
    closeResources(false);
    if (which === 'board') closeAd(false);
    const board=which==='board';
    g('cz-quizview').hidden=board;g('cz-boardview').hidden=!board;
    g('cz-tab-quiz').classList.toggle('on',!board);g('cz-tab-board').classList.toggle('on',board);
    g('cz-tab-quiz').setAttribute('aria-selected',String(!board));g('cz-tab-board').setAttribute('aria-selected',String(board));
    g('cz-tab-quiz').tabIndex=board?-1:0;g('cz-tab-board').tabIndex=board?0:-1;
    syncResourceVisibility();
    if(board){persistDraft();g('cz-input').blur();g('cz-answer-text').blur();closeDrawer();loadBoard(true);}else {stopLiveBoard();League.invalidate(g('cz-board'));if(!preserveQuiz)showPath();}
    window.dispatchEvent(new CustomEvent('lessogro:learning-view',{detail:{tab:board?'board':'quiz',view:viewMode}}));
}
window.addEventListener('online',()=>{flushPending();if(boardVisible()){startLiveBoard();loadBoard(true);}});
window.addEventListener('lessogro:account-ready',()=>{
    if(resourcePanel && resourcePanel.owner!==economyOwner())closeResources(false);
    if(adJob && adJob.owner!==economyOwner())closeAd(false);
    if(inkBuyConfirmation && inkBuyConfirmation.owner!==economyOwner())closeInkPurchase();
    if(scoredRound && (scoredRound.user!==me() || scoredRound.economyOwner!==economyOwner()))scoredRound=null;
    if(walletOwner!==economyOwner()){economyNotice();hideLoginRewardNotice();}
    refreshWallet();
    checkDailyAccess();
    SupabaseLeague.flushScores();
    stopLiveBoard();League.invalidate(g('cz-board'));
    if (selectionOwner !== economyOwner()) {restoreSelection();refreshSelection();}
    if(S && (S.user!==me() || S.economyOwner!==economyOwner())) {S=null;closeDrawer();showPath();}
    syncInk();refreshInk(false);flushPending();if(boardVisible())loadBoard(true);
    if(viewMode === 'path') {updateSelectionSummary();renderPath();}
});
window.addEventListener('lessogro:boot-finished',()=>{refreshWallet();syncInk();checkDailyAccess();});
window.addEventListener('lessogro:account-status',()=>{
    if(g('cloze-page')){refreshWallet();updateCheckButton();}
    if(cloudMode() && StudyAccount.isReady() && !(StudyAccount.snapshot()?.daily?.lastLoginDate>=StudyAccount.day()))checkDailyAccess();
});
document.addEventListener('visibilitychange',()=>{
    if(document.hidden){persistDraft();closeResources(false);closeAd(false);closeInkPurchase();clearInterval(inkTimer);stopLiveBoard();clearTimeout(dailyBoundaryTimer);hideLoginRewardNotice();}
    else {refreshWallet();syncInk();if(g('cloze-page')?.classList.contains('active'))startInkClock();checkDailyAccess();if(boardVisible())loadBoard(true);}
});
window.addEventListener('pagehide',()=>{persistDraft();closeResources(false);closeAd(false);closeInkPurchase();clearInterval(inkTimer);clearTimeout(dailyBoundaryTimer);hideLoginRewardNotice();});
window.addEventListener('pageshow',()=>{syncInk();if(g('cloze-page')?.classList.contains('active'))startInkClock();checkDailyAccess();});
window.addEventListener('storage',event=>{
    if (event.key === SELECTION_KEY + economyOwner() || event.key === null) {restoreSelection();refreshSelection();}
    if (event.key === draftKey() && S && !S.practice && S.economyOwner === economyOwner()) {
        let incoming = null; try {incoming = JSON.parse(StudyStorage.getItem(draftKey()) || 'null');} catch (_) {}
        if (incoming?.clientId !== S.clientId) {
            S.superseded = true;
            if (!S.ended && !S.finalizing) {S = null;scoredRound = null;closeDrawer();showPath();}
        }
    }
    if ((event.key === null || event.key === KEY + '::' + economyOwner() || event.key === draftKey()) && viewMode === 'path') {
        updateSelectionSummary(); renderPath();
    }
});
document.addEventListener('DOMContentLoaded', checkDailyAccess, { once:true });

// ---------- Kurulum ----------
const syncAudioControls = () => FocusAudio.sync();
const active = () => !resourcePanel && !inkBuyConfirmation && !document.querySelector('.ask-overlay') && S && !S.superseded && !S.ended && (S.practice || !S.paused) && viewMode === 'quiz' && g('cloze-page').classList.contains('active') && !g('cz-quizview').hidden;

function init() {
    const nav = document.querySelector('.bottom-nav');
    if (!nav || g('cloze-page')) return;
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'nav-btn'; btn.id = 'nav-cloze'; btn.setAttribute('aria-label', 'Öğren');
    btn.onclick = () => switchTab('cloze');
    btn.innerHTML = '<span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-3-2-7-2-10-1v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Z"/><path d="M12 5v15"/></svg></span><span class="nav-label">Öğren</span>';
    nav.insertBefore(btn, g('nav-profile'));
    const page = document.createElement('div');
    page.id = 'cloze-page'; page.className = 'page'; page.innerHTML = MARKUP;
    nav.parentNode.insertBefore(page, nav);

    // Müzik düğmesi efekt ayarlarından bağımsız olarak ana akışta kurulur.
    const header = document.querySelector('.top-header-row');
    if (header && !g('focus-music-btn')) {
        const controls = document.createElement('div'); controls.className = 'top-right';
        header.append(controls);
        const music = document.createElement('button');
        music.type = 'button'; music.id = 'focus-music-btn'; music.className = 'focus-music-btn';
        music.innerHTML = MUSIC_BUTTON_CONTENT; music.onclick = () => FocusAudio.toggleMusic();
        controls.append(music);
    }

    Ico.fill(page);
    g('cz-resource-pill').onclick = () => openResources(g('cz-resource-pill'));
    g('cz-quiz-resources').onclick = () => openResources(g('cz-quiz-resources'));
    g('cz-resource-close').onclick = () => closeResources();
    g('cz-resource-overlay').onclick = event => {if(event.target === g('cz-resource-overlay'))closeResources();};
    g('cz-course-select').onchange = event => {
        selectionChosen = true; selection.course = event.target.value || null; selection.unit = selection.topic = selection.level = ''; refreshSelection();
    };
    g('cz-unit-select').onchange = event => { selectionChosen = true; selection.unit = event.target.value; selection.topic = ''; refreshSelection(); };
    g('cz-topic-select').onchange = event => { selectionChosen = true; selection.topic = event.target.value; saveSelection(); updateSelectionSummary(); renderPath(); };
    g('cz-level-select').onchange = event => { selectionChosen = true; selection.level = event.target.value; selection.unit = selection.topic = ''; refreshSelection(); };
    g('cz-start-selection').onclick = applySelection;
    restoreSelection(); refreshSelection();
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
    g('cz-low-balance').onclick = () => openResources(g('cz-low-balance'));
    g('cz-watch-ad').onclick = () => {closeResources();openAd();};
    g('cz-ink-buy-path').onclick = () => {closeResources();buyInk();}; g('cz-ink-buy').onclick = buyInk;
    g('cz-practice-path').onclick = () => {closeResources();startPractice();}; g('cz-ink-practice').onclick = () => startPractice();
    g('cz-ink-resume').onclick = resumeScored; g('cz-ink-path-btn').onclick = showPath;
    g('cz-ink-league').onclick = () => showTab('board');
    g('cz-ad-start').onclick = startAd;
    g('cz-ad-close').onclick = () => closeAd();
    g('cz-ad-modal').onclick = event => { if (event.target === g('cz-ad-modal')) closeAd(); };
    document.addEventListener('keydown', adKeyboard, true);
    refreshWallet();
    // Test/Lig yalnız ayarlarda seçilen efekt kanalını kullanır.
    syncAudioControls();
    g('cz-close').onclick = () => {
        const leave = () => { persistDraft(); showPath(); };
        if (S && !S.practice && !S.ended && (S.done > 0 || S.q?.attempts.length || S.q?.hintUsed) && typeof askConfirm === 'function')
            askConfirm('Ders yoluna dönülsün mü?', 'Testin kaydedilir. Ders yolundaki Devam Et düğmesinden aynı soruya dönebilirsin; bitirmeden puan veya ödül verilmez.', leave);
        else leave();
    };
    const textInput = g('cz-answer-text');
    textInput.addEventListener('input', () => editAnswer(textInput.value));
    textInput.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); check(); } });
    const inp = g('cz-input'); inp.value = ' ';
    inp.addEventListener('input', () => {                                      // mobil klavye; ' ' nöbetçi karakteri Backspace'i yakalar
        const v = inp.value; inp.value = ' ';
        if (v === '') del(); else [...v.replace(' ', '')].forEach(c => isCh(c) && put(c));
    });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    document.addEventListener('keydown', e => {                                // fiziksel klavye
        if (!active() || adJob || e.target === inp || e.target === textInput || e.ctrlKey || e.metaKey || e.altKey) return;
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
    document.addEventListener('click', event => {
        const button = event.target.closest?.('button');
        if (!button || button.disabled || button.closest('[inert]')) return;
        // Harf/şık girişleri fiziksel klavye için kendi tap sesini de üretir.
        if (!button.matches('.cz-key,.cz-opt,#cz-del')) sfx('tap');
    });
    window.addEventListener('lessogro:audio-source-request', () => {
        if (g('reels-page').classList.contains('active')) window.syncVisibleAudio?.();
        else FocusAudio.setFlowActive(false);
    });

    const orig = window.switchTab;                                              // app.js'i değiştirmeden sekmeye bağlan
    window.switchTab = function (t) {
        if (t !== 'reels') FocusAudio.setFlowActive(false);
        orig(t);
        if (t === 'cloze') {
            syncAudioControls(); refreshWallet(); startInkClock();
            if (S && (S.user !== me() || S.economyOwner !== economyOwner())) S = null;
            if (scoredRound && (scoredRound.user !== me() || scoredRound.economyOwner !== economyOwner())) scoredRound = null;
            if (selectionOwner !== economyOwner()) { restoreSelection(); refreshSelection(); }
            showTab('quiz'); flushPending();
        } else {persistDraft();closeResources(false);closeAd(false);closeInkPurchase();clearInterval(inkTimer);inp.blur();textInput.blur();stopLiveBoard();League.invalidate(g('cz-board'));window.syncVisibleAudio?.();}
    };
    setView('path'); renderPath(); syncInk();
}
init();
checkDailyAccess();
window.syncVisibleAudio?.(); // app.js'in ilk görünür kartı ortak motor hazır olduktan sonra seçilir.
flushPending();
})();
```

## dersreels/index.html

```html
<!DOCTYPE html>
<html data-boot="loading" lang="tr" data-theme="dark" data-effects="off">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, interactive-widget=resizes-content">
    <title>Lessogro</title>
    <meta name="color-scheme" content="dark">
    <style id="boot-critical">html[data-boot="loading"],html[data-boot="loading"] body{background:#090c0e!important;color:#f5f3ec}html[data-boot="loading"] body>*:not(#study-boot):not(script):not(style){visibility:hidden}
/* v44 — Sadece başlangıç ekranı. Test/akış animasyonlarına veya ses ayarına dokunmaz. */
html[data-boot="loading"],
html[data-boot="loading"] body { background:#090c0e !important; color:#f5f3ec; color-scheme:dark !important; }
html[data-boot="loading"] body { overflow:hidden; overscroll-behavior:none; }
html[data-boot="loading"] body > :not(#study-boot):not(script):not(style) { visibility:hidden; }
#study-boot {
    position:fixed; inset:0; z-index:2147483000; display:grid; place-items:center;
    background:#090c0e; color:#f5f3ec; overflow:hidden;
    box-sizing:border-box; padding:max(18px, env(safe-area-inset-top)) 18px max(18px, env(safe-area-inset-bottom));
    opacity:1; transition:opacity .22s ease; isolation:isolate;
    font-family:inherit; color-scheme:dark; -webkit-tap-highlight-color:transparent;
}
#study-boot[hidden] { display:none; }
#study-boot:focus { outline:none; }
#study-boot::before {
    content:""; position:absolute; width:min(92vw, 430px); height:430px; z-index:-1;
    background:radial-gradient(ellipse, rgba(26,65,43,.3), rgba(9,12,14,0) 68%);
    top:50%; left:50%; transform:translate(-50%,-60%); pointer-events:none;
}
#study-boot[data-state="leaving"] { opacity:0; pointer-events:none; }
#study-boot .sb-content { width:min(100%, 380px); text-align:center; }
#study-boot .sb-scene { position:relative; width:min(86vw, 340px); height:300px; margin:0 auto; }
#study-boot .sb-book { position:absolute; width:92%; left:4%; bottom:16px; }
#study-boot .sb-book > svg { display:block; width:100%; height:auto; overflow:visible; }
#study-boot .sb-owl-flight {
    position:absolute; left:calc(50% - 70px); top:0; width:140px; height:167px; z-index:2;
    transform:translate3d(0,58px,0);
    animation:sbArrival 1.75s cubic-bezier(.23,.62,.35,1) both;
}
#study-boot .sb-owl { display:block; position:relative; z-index:2; width:100%; height:100%; object-fit:contain; }
#study-boot .sb-wing { position:absolute; z-index:1; top:44px; width:88px; height:92px; overflow:visible; }
#study-boot .sb-wing-left { left:-40px; transform-origin:96% 76%; animation:sbFlapLeft .32s ease-in-out 4 alternate, sbFoldLeft .38s 1.4s ease both; }
#study-boot .sb-wing-right { right:-42px; transform-origin:4% 76%; animation:sbFlapRight .32s ease-in-out 4 alternate, sbFoldRight .38s 1.4s ease both; }
#study-boot .sb-book-cover { transform-box:fill-box; transform-origin:47% 88%; animation:sbBookOpen .55s 1.35s ease-out both; }
#study-boot .sb-open-pages { opacity:0; transform-box:fill-box; transform-origin:46% 94%; animation:sbPagesOpen .6s 1.35s ease-out both; }
#study-boot .sb-page-glow { opacity:0; animation:sbPageGlow .65s 1.55s ease both; }
#study-boot .sb-brand {
    font-size:clamp(32px, 9vw, 42px); font-weight:800; letter-spacing:-1.4px; line-height:1.15;
    margin-top:-4px; opacity:0; animation:sbBrand .4s 1.7s ease-out both;
}
#study-boot .sb-status { margin:18px auto 0; width:min(100%, 300px); min-height:52px; }
#study-boot .sb-status p { color:#aeb9b3; font-size:14px; line-height:1.6; margin:9px 0 0; overflow-wrap:break-word; }
#study-boot .sb-wait-dots { display:flex; justify-content:center; gap:5px; opacity:0; }
#study-boot .sb-wait-dots i { display:block; width:4px; height:4px; border-radius:50%; background:#b99b5d; animation:sbWaiting 1.2s ease-in-out infinite; }
#study-boot .sb-wait-dots i:nth-child(2) { animation-delay:.16s; }
#study-boot .sb-wait-dots i:nth-child(3) { animation-delay:.32s; }
#study-boot[data-state="waiting"] .sb-wait-dots { opacity:1; }
#study-boot[data-state="error"] .sb-status p { color:#e5d1a6; }
#study-boot .sb-retry {
    appearance:none; min-height:44px; padding:10px 22px; border:1px solid #7e693d; border-radius:12px;
    background:#17231d; color:#eee1be; font:inherit; font-size:14px; font-weight:600; cursor:pointer;
}
#study-boot .sb-retry[hidden] { display:none; }
#study-boot .sb-retry:disabled { opacity:.6; cursor:wait; }
#study-boot .sb-retry:focus-visible { outline:2px solid #dfba62; outline-offset:4px; }
@keyframes sbArrival {
    0% { transform:translate3d(114px,-115px,0) rotate(-12deg) scale(.72); opacity:0; }
    10% { opacity:1; }
    44% { transform:translate3d(55px,-14px,0) rotate(-5deg) scale(.88); }
    78% { transform:translate3d(2px,54px,0) rotate(1deg) scale(1); }
    89% { transform:translate3d(0,62px,0) rotate(-1deg); }
    100% { transform:translate3d(0,58px,0) rotate(0); opacity:1; }
}
@keyframes sbFlapLeft { from { transform:rotate(10deg); } to { transform:rotate(-28deg); } }
@keyframes sbFlapRight { from { transform:rotate(-10deg); } to { transform:rotate(28deg); } }
@keyframes sbFoldLeft { from { opacity:1; transform:rotate(-10deg) scale(1); } to { opacity:0; transform:rotate(-55deg) scale(.65); } }
@keyframes sbFoldRight { from { opacity:1; transform:rotate(10deg) scale(1); } to { opacity:0; transform:rotate(55deg) scale(.65); } }
@keyframes sbBookOpen { 0% { transform:scaleY(1); opacity:1; } 85% { opacity:.25; } 100% { transform:scaleY(.1); opacity:0; } }
@keyframes sbPagesOpen { from { opacity:0; transform:scaleY(.25); } to { opacity:1; transform:scaleY(1); } }
@keyframes sbPageGlow { 0%,100% { opacity:0; } 45% { opacity:.65; } }
@keyframes sbBrand { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
@keyframes sbWaiting { 0%,100% { opacity:.35; } 50% { opacity:1; } }
@media (max-height:570px) {
    #study-boot .sb-scene { height:260px; transform:scale(.88); margin-top:-18px; margin-bottom:-22px; }
    #study-boot .sb-brand { font-size:32px; }
    #study-boot .sb-status { margin-top:12px; }
}
/* Kullanıcının yeni talebi uyarınca hareket azaltma yalnız başlangıçta uygulanır. */
@media (prefers-reduced-motion:reduce) {
    #study-boot { transition:none; }
    #study-boot .sb-owl-flight, #study-boot .sb-wing, #study-boot .sb-book-cover,
    #study-boot .sb-open-pages, #study-boot .sb-page-glow, #study-boot .sb-brand,
    #study-boot .sb-wait-dots i { animation:none; }
    #study-boot .sb-wing, #study-boot .sb-book-cover, #study-boot .sb-page-glow { opacity:0; }
    #study-boot .sb-open-pages, #study-boot .sb-brand { opacity:1; }
    #study-boot .sb-wait-dots i { opacity:.6; }
}

</style>
    <script>
    window.__lessogroBootFailure=false;
    window.addEventListener('error',function(event){
        const resource=event.target?.tagName==='SCRIPT' && event.target.src && !event.target.src.includes('supabase-js');
        const runtime=event.filename?.startsWith(location.origin) && document.documentElement.dataset.boot==='loading';
        if(!resource && !runtime)return;
        window.__lessogroBootFailure=true;
        function report(){
            if(window.StudyBoot){if(StudyBoot.visible)StudyBoot.error('Açılış dosyaları yüklenemedi. Yeniden dene.',()=>location.reload());return;}
            const screen=document.getElementById('study-boot');if(!screen)return;
            screen.dataset.state='error';screen.querySelector('#study-boot-message').textContent='Açılış dosyaları yüklenemedi. Yeniden dene.';
            const retry=screen.querySelector('#study-boot-retry');retry.hidden=false;retry.onclick=()=>location.reload();
        }
        if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',report,{once:true});else report();
    },true);
    </script>
    <script defer src="boot-screen.js"></script>
    <link rel="preload" as="image" href="mascot-owl.png" fetchpriority="high">

    <!-- PWA: ana ekrana ekle → adres çubuğu olmadan tam ekran uygulama -->
    <link rel="manifest" href="manifest.json">
    <meta name="theme-color" content="#000000">
    <script defer src="storage.js"></script>
    <script defer src="preferences.js"></script>
    <meta name="application-name" content="Lessogro">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-title" content="Lessogro">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="format-detection" content="telephone=no">
    <link rel="icon" href="favicon.ico" sizes="16x16 32x32">
    <link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">
    <link rel="icon" type="image/png" sizes="16x16" href="favicon-16.png">
    <link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
    <link rel="apple-touch-icon" href="apple-touch-icon.png">
    <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
    <link rel="stylesheet" href="style.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="cloze.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="league.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="responsive.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="media.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="password-reset.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="preferences.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="learning-path.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="ink.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="test-layout.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="course-search.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="path-screen.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="learning-screen-v42.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="mobile-ui-v42.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="quiz-screen-v43.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="account-sync.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="profile-frames.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="stylesheet" href="owl-guide.css" data-app-style media="print" onload="this.media='all';this.dataset.ready='1'" onerror="this.dataset.failed='1'">
    <link rel="modulepreload" href="image-loader.js">
    <link rel="preconnect" href="https://upload.wikimedia.org">
    <link rel="preconnect" href="https://thumb.wikimedia.org">
    <link rel="preconnect" href="https://commons.wikimedia.org" crossorigin>
    <link rel="preconnect" href="https://images.unsplash.com">
</head>
<body>
    <div id="study-boot" data-state="loading" role="dialog" aria-modal="true" aria-label="Lessogro açılıyor" tabindex="-1"><div class="sb-content">
      <div class="sb-scene" aria-hidden="true">
        <div class="sb-book">
          <svg viewBox="0 0 360 180" xmlns="http://www.w3.org/2000/svg" focusable="false">
            <defs>
              <linearGradient id="sb-cover" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#25482f"/><stop offset="1" stop-color="#0b201a"/></linearGradient>
              <linearGradient id="sb-pages" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fbf0d0"/><stop offset="1" stop-color="#ba9560"/></linearGradient>
              <radialGradient id="sb-gold"><stop stop-color="#eacd7e" stop-opacity=".7"/><stop offset="1" stop-color="#eacd7e" stop-opacity="0"/></radialGradient>
            </defs>
            <ellipse class="sb-book-shadow" cx="180" cy="157" rx="146" ry="13" fill="#000" opacity=".35"/>
            <path d="M19 107 166 145 339 109 341 124 167 164 22 127Z" fill="#173825" stroke="#b9924e" stroke-width="2"/>
            <path d="M27 99 166 128 331 96 330 120 166 156 28 122Z" fill="url(#sb-pages)"/>
            <path d="m33 113 133 31 157-32m-288-7 131 30 157-31m-155 34v13" fill="none" stroke="#967241" stroke-opacity=".5" stroke-width="1.2"/>
            <g class="sb-open-pages">
              <path d="M166 127Q109 79 26 85L27 106Q105 104 166 144Z" fill="url(#sb-pages)" stroke="#d0ac6e"/>
              <path d="M166 127Q244 78 330 82L331 104Q247 104 166 144Z" fill="url(#sb-pages)" stroke="#d0ac6e"/>
              <path d="M166 128Q104 88 37 91M167 135Q94 105 36 101M176 128Q248 87 318 89M176 135Q245 102 319 99" fill="none" stroke="#b78e51" stroke-opacity=".34" stroke-width="1.2"/>
              <ellipse class="sb-page-glow" cx="175" cy="117" rx="138" ry="46" fill="url(#sb-gold)"/>
            </g>
            <g class="sb-book-cover">
              <path d="M19 91 159 49 339 87 166 131Z" fill="url(#sb-cover)" stroke="#bc9956" stroke-width="2.5"/>
              <path d="M35 91 159 59 319 87 166 119Z" fill="none" stroke="#b99a5e" stroke-opacity=".7"/>
              <path d="m38 90 12 1-3-9m260 4-12 1 2-6m-130 29-12-2 2 7" fill="none" stroke="#d1b071" stroke-width="1.5"/>
              <ellipse cx="174" cy="86" rx="36" ry="17" fill="none" stroke="#d1b071" stroke-width="1.5"/>
              <path d="M174 93q-23-2-25-14 18-2 25 14m1 0q5-16 20-19-1 16-20 19m-2 0-3-13" fill="#c6a05a"/>
            </g>
            <path d="M147 151 164 154 164 175 155 167 147 171Z" fill="#204d32" stroke="#c6a05a" stroke-width="1.3"/>
          </svg>
        </div>
        <div class="sb-owl-flight">
          <svg class="sb-wing sb-wing-left" viewBox="0 0 112 116" xmlns="http://www.w3.org/2000/svg" focusable="false">
            <path d="M109 87Q72 40 11 14Q1 8 9 29L24 51Q7 39 9 53L30 76Q14 65 21 82L49 105Q74 123 109 87Z" fill="#b87c42" stroke="#724320" stroke-width="1.2"/>
            <path d="M96 91Q68 61 16 22M83 99Q51 74 19 48M70 105 32 75" fill="none" stroke="#edc18c" stroke-width="8" stroke-linecap="round"/>
          </svg>
          <svg class="sb-wing sb-wing-right" viewBox="0 0 112 116" xmlns="http://www.w3.org/2000/svg" focusable="false">
            <path d="M3 87Q40 40 101 14Q111 8 103 29L88 51Q105 39 103 53L82 76Q98 65 91 82L63 105Q38 123 3 87Z" fill="#b87c42" stroke="#724320" stroke-width="1.2"/>
            <path d="M16 91Q44 61 96 22M29 99Q61 74 93 48M42 105 80 75" fill="none" stroke="#edc18c" stroke-width="8" stroke-linecap="round"/>
          </svg>
          <img class="sb-owl" src="mascot-owl.png" width="140" height="167" alt="" fetchpriority="high" decoding="async">
        </div>
      </div>
      <div class="sb-brand" aria-hidden="true">Lessogro</div>
      <div class="sb-status" role="status" aria-live="polite" aria-atomic="true">
        <span class="sb-wait-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <p id="study-boot-message"></p>
      </div>
      <button id="study-boot-retry" class="sb-retry" type="button" hidden>Yeniden dene</button>
    </div></div>

    <div id="setup-page" class="setup-overlay">
        <div class="setup-box">
            <div class="setup-logo">Lessogro</div>
            <h2 id="auth-title">Kayıt Ol</h2>
            <p id="auth-desc">Öğrenme serüvenine katılmak için bir hesap oluştur.</p>
            
            <div class="input-wrapper" id="auth-username-field">
                <span class="at-symbol">@</span>
                <input type="text" id="setup-username" placeholder="kullanici_adi" autocomplete="off">
            </div>
            <div class="input-wrapper">
                <span class="at-symbol">✉</span>
                <input type="email" id="setup-email" placeholder="E-posta adresin" autocomplete="email" aria-label="E-posta adresin">
            </div>
            
            <div class="input-wrapper">
                <span class="at-symbol" data-ico="lock" data-size="16"></span>
                <input type="password" id="setup-password" placeholder="Şifreniz (en az 8 karakter)" autocomplete="new-password">
            </div>
            
            <button onclick="handleAuth()" class="setup-btn" id="auth-btn">Kayıt Ol</button>
            <button type="button" id="auth-forgot" class="pw-forgot text-sm text-amber-500 hover:text-amber-400" aria-haspopup="dialog" aria-controls="forgot-password-modal" hidden>Şifremi Unuttum?</button>
            <button type="button" id="auth-guest" class="auth-guest" onclick="continueAsGuest()">Misafir olarak devam et</button>
            <p class="auth-switch" onclick="toggleAuthMode()">Zaten hesabın var mı? <b>Giriş Yap</b></p>
        </div>
    </div>

    <!-- Toast Bildirimi (Paylaşım vb. için) -->
    <div id="toast" class="toast"></div>

    <!-- v29: Tailwind sınıfları + mevcut projeye özel password-reset.css. -->
    <dialog id="forgot-password-modal" class="pw-dialog rounded-2xl border border-zinc-800 bg-zinc-900 text-zinc-100 shadow-2xl" aria-labelledby="forgot-password-title" aria-describedby="forgot-password-desc">
        <form id="forgot-password-form" class="pw-panel p-6 sm:p-8">
            <div class="pw-heading flex items-start justify-between gap-4">
                <div>
                    <span class="pw-eyebrow text-xs font-semibold uppercase tracking-widest text-amber-500">LESSOGRO</span>
                    <h2 id="forgot-password-title" class="pw-title mt-2 text-xl font-semibold">Şifremi Unuttum</h2>
                </div>
                <button type="button" class="pw-close rounded-xl text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="request" aria-label="Şifre sıfırlama penceresini kapat">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
                </button>
            </div>
            <p id="forgot-password-desc" class="pw-description mt-3 text-sm leading-relaxed text-zinc-400">Hesabına bağlı e-posta adresini yaz. Yeni şifreni belirlemek için sana bir bağlantı gönderelim.</p>
            <label for="forgot-password-email" class="pw-label mt-6 block text-sm font-medium">E-posta adresi</label>
            <input id="forgot-password-email" name="email" type="email" class="pw-input mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-base text-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20" placeholder="ornek@eposta.com" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" required aria-describedby="forgot-password-status">
            <p id="forgot-password-status" class="pw-status mt-4 text-sm" role="status" aria-live="polite" aria-atomic="true"></p>
            <button id="forgot-password-submit" type="submit" class="pw-primary mt-5 w-full rounded-xl bg-amber-500 px-4 py-3 font-semibold text-zinc-950 hover:bg-amber-600 disabled:cursor-wait disabled:opacity-60">Bağlantıyı Gönder</button>
            <button type="button" class="pw-secondary mt-3 w-full rounded-xl px-4 py-3 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="request">Girişe Dön</button>
        </form>
    </dialog>

    <dialog id="new-password-modal" class="pw-dialog rounded-2xl border border-zinc-800 bg-zinc-900 text-zinc-100 shadow-2xl" aria-labelledby="new-password-title" aria-describedby="new-password-desc">
        <form id="new-password-form" class="pw-panel p-6 sm:p-8">
            <div class="pw-heading flex items-start justify-between gap-4">
                <div>
                    <span class="pw-eyebrow text-xs font-semibold uppercase tracking-widest text-amber-500">HESAP GÜVENLİĞİ</span>
                    <h2 id="new-password-title" class="pw-title mt-2 text-xl font-semibold">Yeni Şifre Belirle</h2>
                </div>
                <button type="button" class="pw-close rounded-xl text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="recovery" aria-label="Yeni şifre penceresini kapat">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
                </button>
            </div>
            <p id="new-password-desc" class="pw-description mt-3 text-sm leading-relaxed text-zinc-400">Hesabın için yeni bir şifre seç. En az 6 karakter kullanmalısın.</p>
            <label for="new-password-input" class="pw-label mt-6 block text-sm font-medium">Yeni şifre</label>
            <input id="new-password-input" name="password" type="password" class="pw-input mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-base text-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20" placeholder="En az 6 karakter" autocomplete="new-password" minlength="6" required aria-describedby="new-password-status">
            <label for="new-password-confirm" class="pw-label mt-4 block text-sm font-medium">Yeni şifre (tekrar)</label>
            <input id="new-password-confirm" name="passwordConfirm" type="password" class="pw-input mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-base text-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20" placeholder="Yeni şifreni tekrar yaz" autocomplete="new-password" minlength="6" required aria-describedby="new-password-status">
            <p id="new-password-status" class="pw-status mt-4 text-sm" role="status" aria-live="polite" aria-atomic="true"></p>
            <button id="new-password-submit" type="submit" class="pw-primary mt-5 w-full rounded-xl bg-amber-500 px-4 py-3 font-semibold text-zinc-950 hover:bg-amber-600 disabled:cursor-wait disabled:opacity-60">Şifreyi Güncelle</button>
            <button type="button" class="pw-secondary mt-3 w-full rounded-xl px-4 py-3 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="recovery">Şimdi değil</button>
        </form>
    </dialog>
    <div id="password-reset-toast" class="pw-toast rounded-2xl border border-amber-500/30 bg-zinc-900 text-zinc-100" role="status" aria-live="polite" aria-atomic="true" hidden></div>

    <div class="app-container">
        
        <div id="top-controls" class="top-controls">
            <div class="top-header-row">
                <div class="brand-group">
                    <div class="logo">Lessogro</div>
                    <!-- AŞAMA 2: Günlük Seri Rozeti -->
                    <div class="streak-badge" id="streak-badge" onclick="showStreakInfo()">
                        <span class="streak-ico" data-ico="flame" data-size="16"></span><span id="streak-count">1</span>
                    </div>
                </div>
            </div>

            <!-- v37: yalnız seçili ders; diğer dersler arama alanında. -->
            <div class="category-filter-bar" id="category-filter-bar">
                <button type="button" id="selected-course-chip" class="filter-chip active" data-course="all" aria-haspopup="dialog" aria-controls="course-search-dialog" aria-expanded="false">
                    <span id="selected-course-label">Tümü</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </button>
            </div>
        </div>

        <!-- Ana sayfa yenileme göstergesi -->
        <div id="refresh-indicator" class="refresh-indicator" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="white" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.2-8.56"></path><polyline points="21 3 21 9 15 9"></polyline></svg>
        </div>

        <div id="reels-page" class="page active">
            <div class="reels-container" id="reels-container"></div>
        </div>

        <div id="add-page" class="page">
            <div class="page-title">İçerik Stüdyosu</div>
            <div class="locked-state">
                <div class="lock-icon-wrapper">
                    <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                </div>
                <h3>Onaylı İçerik Üreticisi Değilsiniz</h3>
                <p>Platformdaki eğitim ve içerik kalitesini korumak adına, şu an sadece onaylı hesaplar gönderi paylaşabilir.</p>
                <p id="studio-access-status" role="status" aria-live="polite" hidden></p>
                <button id="studio-retry" type="button" class="apply-btn" onclick="applyStudioAccess()" hidden>Yeniden dene</button>
                <button class="apply-btn" onclick="alert('İçerik üreticisi başvuru sistemi çok yakında aktif edilecektir. Anlayışınız için teşekkürler!')">Üretici Başvurusu Yap</button>
            </div>

            <form id="add-note-form" class="add-form" style="display: none;">
                <div class="input-group">
                    <label>Dersin Adı</label>
                    <input type="text" id="add-course" placeholder="Örn: Coğrafya" required autocomplete="off">
                </div>
                <div class="input-group">
                    <label>Not İçeriği</label>
                    <textarea id="add-text" placeholder="Bilinmesi gereken önemli detay..." required></textarea>
                </div>
                <div class="input-group">
                    <label>Arka Plan Görseli</label>
                    <button type="button" class="upload-btn" onclick="document.getElementById('upload-bg').click()">Galeriden Seç</button>
                    <input type="file" id="upload-bg" accept="image/*" style="display: none;">
                    <div id="bg-preview" class="file-preview"></div>
                </div>
                <div class="input-group">
                    <label>Müzik (İsteğe Bağlı)</label>
                    <button type="button" class="upload-btn" onclick="document.getElementById('upload-audio').click()">Ses Dosyası Yükle</button>
                    <input type="file" id="upload-audio" accept="audio/*" style="display: none;">
                    <div id="audio-preview" class="file-preview"></div>
                </div>
                <button type="submit" class="submit-btn">Paylaş</button>
            </form>
        </div>

        <div id="profile-page" class="page">
            <div class="profile-header">
                <button type="button" class="settings-btn" onclick="openSettings()" aria-label="Ayarları aç" aria-haspopup="dialog" aria-controls="settings-modal">
                    <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                </button>

                <div class="profile-pic-wrapper" onclick="document.getElementById('pp-upload').click()">
                    <img id="profile-image" src="" alt="PP" style="display: none;">
                    <div id="profile-placeholder" class="profile-pic">
                        <svg viewBox="0 0 24 24" width="40" height="40" stroke="#666" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    </div>
                    <div class="edit-badge">
                        <svg viewBox="0 0 24 24" width="14" height="14" stroke="white" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                    </div>
                </div>
                <input type="file" id="pp-upload" accept="image/*" style="display: none;">
                
                <h2 id="display-username">@kullanici</h2>
                <div class="profile-stats">
                    <div class="stat"><strong id="stat-posts">0</strong><span>Gönderi</span></div>
                    <div class="stat"><strong id="stat-likes">0</strong><span>Beğeni</span></div>
                    <div class="stat"><strong id="stat-saves">0</strong><span>Kaydedilen</span></div>
                    <!-- AŞAMA 2: Profil Seri Göstergesi -->
                    <div class="stat"><strong id="stat-streak"><span data-ico="flame" data-size="20"></span><span>1</span></strong><span>Seri</span></div>
                    <div class="stat"><strong id="stat-quiz">—</strong><span>Test</span></div>
                </div>
            </div>
            
            <div class="profile-tabs" role="tablist" aria-label="Profil içerikleri">
                <button type="button" id="profile-my-posts-tab" class="tab-btn active" role="tab" aria-label="Gönderiler" aria-controls="my-posts-tab" aria-selected="true" onclick="switchProfileTab('my-posts-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg></button>
                <button type="button" id="profile-liked-tab" class="tab-btn" role="tab" aria-label="Beğenilenler" aria-controls="liked-tab" aria-selected="false" onclick="switchProfileTab('liked-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></button>
                <button type="button" id="profile-saved-tab" class="tab-btn" role="tab" aria-label="Kaydedilenler" aria-controls="saved-tab" aria-selected="false" onclick="switchProfileTab('saved-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg></button>
            </div>

            <div id="my-posts-tab" role="tabpanel" aria-labelledby="profile-my-posts-tab" class="profile-content active"></div>
            <div id="liked-tab" role="tabpanel" aria-labelledby="profile-liked-tab" class="profile-content"></div>
            <div id="saved-tab" role="tabpanel" aria-labelledby="profile-saved-tab" class="profile-content"></div>
        </div>

        <div id="single-note-modal" class="full-screen-modal">
            <div class="modal-header-controls">
                <button class="back-btn" onclick="closeSingleNote()"><svg viewBox="0 0 24 24" width="24" height="24" stroke="white" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg></button>
                <div id="modal-delete-container"></div>
            </div>
            <div id="single-note-container" class="reel-item" style="padding-bottom:0;"></div>
        </div>

        <div id="comments-modal" class="comments-modal">
            <div class="comments-header">
                <h3>Yorumlar</h3>
                <button onclick="closeComments()" aria-label="Kapat"><span data-ico="close" data-size="22"></span></button>
            </div>
            <div id="comments-list" class="comments-list"></div>
            <div class="comment-input-area">
                <input type="text" id="comment-input" placeholder="Bir yorum ekle..." autocomplete="off">
                <button onclick="postComment()">Paylaş</button>
            </div>
        </div>

        <div id="settings-modal" class="settings-modal" role="dialog" aria-modal="true" aria-labelledby="settings-title" tabindex="-1">
            <div class="settings-header">
                <h3 id="settings-title">Ayarlar</h3>
                <button onclick="closeSettings()" aria-label="Kapat"><span data-ico="close" data-size="22"></span></button>
            </div>
            <div class="settings-content">
                <section class="preferences-panel rounded-2xl border border-zinc-800 bg-zinc-950 p-5" aria-labelledby="preferences-title">
                    <h4 id="preferences-title" class="preferences-heading text-base font-semibold">Görünüm ve performans</h4>
                    <p class="preferences-description mt-2 text-sm text-zinc-400">Lessogro’yu sana uygun şekilde kullan.</p>
                    <fieldset class="preference-group mt-5">
                        <legend class="preference-label text-sm font-medium">Tema</legend>
                        <div class="theme-options mt-2 grid grid-cols-2 gap-3">
                            <button type="button" id="pref-theme-dark" class="theme-option rounded-xl border px-4 py-3" aria-pressed="true">
                                <span class="theme-swatch theme-swatch-dark" aria-hidden="true"></span><span>Siyah</span>
                            </button>
                            <button type="button" id="pref-theme-light" class="theme-option rounded-xl border px-4 py-3" aria-pressed="false">
                                <span class="theme-swatch theme-swatch-light" aria-hidden="true"></span><span>Açık</span>
                            </button>
                        </div>
                    </fieldset>
                    <div class="preference-effects-row mt-5 flex items-center justify-between gap-4">
                        <div>
                            <span id="pref-effects-label" class="preference-label text-sm font-medium">Performans modu</span>
                            <p id="pref-effects-description" class="preferences-description mt-2 text-sm text-zinc-400">Ses efektleri kapalı. Müzik tercihin ayrı tutulur.</p>
                        </div>
                        <button type="button" id="pref-effects-toggle" class="preference-switch rounded-full" role="switch" aria-checked="true" aria-labelledby="pref-effects-label" aria-describedby="pref-effects-description">
                            <span class="preference-switch-thumb" aria-hidden="true"></span>
                        </button>
                    </div>
                    <p id="preferences-status" class="preference-status mt-4 text-xs text-zinc-400" role="status" aria-live="polite" aria-atomic="true"></p>
                </section>
                <button type="button" class="settings-option" id="start-owl-guide" onclick="startOwlGuide()" aria-controls="owl-guide">
                    <span data-ico="book" data-size="20" aria-hidden="true"></span>
                    Rehberi Başlat
                </button>
                <button class="settings-option" id="install-option" onclick="installApp()" style="display:none;">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"></path><polyline points="7 10 12 15 17 10"></polyline><path d="M5 21h14"></path></svg>
                    Ana Ekrana Ekle (Uygulamayı Yükle)
                </button>
                <button class="settings-option text-danger" onclick="logout()">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                    Hesaptan Çıkış Yap
                </button>
            </div>
        </div>

        <div id="install-banner" class="install-banner" role="region" aria-label="Uygulamayı yükle">
            <img src="icon-192.png" alt="" width="40" height="40">
            <span id="install-banner-text">Ana ekrana ekle, tam ekran kullan</span>
            <button id="install-banner-btn" onclick="installApp()">Yükle</button>
            <button class="install-x" aria-label="Kapat" onclick="dismissInstallBanner()"><span data-ico="close" data-size="16"></span></button>
        </div>

        <nav class="bottom-nav" aria-label="Ana gezinme">
            <button type="button" class="nav-btn active" id="nav-reels" aria-current="page" aria-label="Ana sayfa (yenile)" onclick="onHomeTap()"><span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg></span><span class="nav-label">Ana sayfa</span></button>
            <button type="button" class="nav-btn" id="nav-add" aria-label="İçerik ekle" onclick="switchTab('add')"><span class="nav-icon" aria-hidden="true"><div class="add-icon-wrapper"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></div></span><span class="nav-label">Ekle</span></button>
            <button type="button" class="nav-btn" id="nav-profile" aria-label="Profil" onclick="switchTab('profile')"><span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></span><span class="nav-label">Profil</span></button>
        </nav>

    </div>

    <script defer src="viewport.js"></script>
    <script defer src="icons.js"></script>
    <script defer src="config.js"></script>
    <script id="supabase-sdk" async src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <script defer src="leaderboard-reader.js"></script>
    <script defer src="supabase.js"></script>
    <script defer src="studio-service.js"></script>
    <script defer src="backend-league.js"></script>
    <script defer src="account-sync.js"></script>
    <script defer src="profile-frames.js"></script>
    <script defer src="facts.js"></script>
    <script defer src="extra-facts-science.js"></script>
    <script defer src="extra-facts-social.js"></script>
    <script defer src="extra-facts-humanities.js"></script>
    <script defer src="extra-facts-english.js"></script>
    <script defer src="extra-facts-v45.js"></script>
    <script defer src="answer-metadata-v45.js"></script>
    <script defer src="answer-policy.js"></script>
    <script defer src="test-image-policy.js"></script>
    <script defer src="content-engine.js"></script>
    <script defer src="practice-engine.js"></script>
    <script defer src="learning-path.js"></script>
    <script defer src="test-scores.js"></script>
    <script defer src="ink-engine.js"></script>
    <script defer src="media-catalog.js"></script>
    <script defer src="media-sources.js"></script>
    <script defer src="fallback-scenes.js"></script>
    <script defer src="fallback-visuals.js"></script>
    <script defer src="media-engine.js"></script>
    <script defer src="photos.js"></script>
    <script defer src="audio-dna.js"></script>
    <script defer src="app.js"></script>
    <script defer src="league.js"></script>
    <script defer src="cloze.js"></script>
    <script defer src="account-history.js"></script>
    <script defer src="course-search.js"></script>
    <script defer src="owl-guide.js"></script>
    <script type="module" src="password-reset.js"></script>
</body>
</html>
```

## dersreels/league.css

```css
/* Lessogro v48 — haftalık/Genel lig; ortak koyu tema ve dar mobil yerleşim. */
#cz-board .lg-toolbar{gap:10px;margin:8px 0 16px}
#cz-board .lg-scopes{display:flex;gap:4px;min-width:0;padding:4px;background:var(--surface-light,#17191b);border:1px solid var(--app-border,#303235);border-radius:15px}
#cz-board .lg-scopes button{display:flex;flex-direction:column;gap:2px;align-items:center;justify-content:center;min-height:48px;padding:8px 20px;border:1px solid transparent;border-radius:11px;background:transparent;color:var(--app-muted,#a4a6ac);font:inherit;font-weight:700;cursor:pointer;touch-action:manipulation}
#cz-board .lg-scopes button small{font-size:11px;font-weight:500}
#cz-board .lg-scopes button[aria-pressed="true"]{background:var(--app-accent-bg,#302919);color:var(--app-accent-text,#f2cf71);border-color:var(--app-accent-border,#7d6833)}
#cz-board .lg-scopes button:focus-visible,#cz-board .cz-iconbtn:focus-visible,#cz-board .lg-board-error button:focus-visible,#cz-board .lg-archive-select select:focus-visible,#cz-board .lg-tie-rule summary:focus-visible{outline:2px solid #e9bd52;outline-offset:3px}
#cz-board .lg-hero{display:flex;align-items:center;gap:12px;padding:16px 0;margin:0 0 12px;background:none;border:none;min-width:0}
#cz-board .lg-hero h2{margin:0;color:var(--app-text,#f8f8f8);font-size:clamp(21px,5.6vw,26px);line-height:1.2}
#cz-board .lg-hero p{margin:5px 0 0;color:var(--app-muted,#a4a6ac);font-size:13px;line-height:1.45}
#cz-board .lg-badge{flex:none;display:flex;align-items:center;justify-content:center;width:50px;height:50px;border:1px solid color-mix(in srgb,var(--c) 50%,transparent);border-radius:15px;color:var(--c);background:color-mix(in srgb,var(--c) 12%,var(--surface-light,#17191b));box-shadow:none}
#cz-board .lg-cloud-line{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0 16px;color:var(--app-muted,#a4a6ac);font-size:12px}
#cz-board .lg-cloud-line [data-live-status]{padding:4px 8px;border-radius:20px;background:var(--surface-light,#22262a);color:var(--app-muted,#bac2ca)}
#cz-board .lg-cloud-line [data-live-status].live{background:#163829;color:#9ed8b7}
#cz-board .lg-status{margin:10px 0;padding:11px 12px;border:1px solid var(--app-accent-border,#64532e);border-radius:12px;background:var(--app-accent-bg,#2c2619);color:var(--app-accent-text,#e6c58a);font-size:13px;line-height:1.5}
#cz-board .lg-period{display:flex;flex-direction:column;gap:9px;padding:12px 14px;border:1px solid var(--app-border,#303235);border-radius:14px;background:var(--surface-light,#17191b)}
#cz-board .lg-period>div{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap}
#cz-board .lg-period strong{color:var(--app-text,#f4f4f4);font-size:14px}
#cz-board .lg-period>div>span{color:var(--app-muted,#afb1b6);font-size:12px;line-height:1.5}
#cz-board .lg-cd{display:block;padding:0;margin:0;background:none;color:var(--app-accent-text,#e6c58a);font-size:12px;line-height:1.5;min-height:18px}
#cz-board .lg-archive-select{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 12px;color:var(--app-muted,#b1b4bc);font-size:12px;line-height:1.4}
#cz-board .lg-archive-select select{max-width:70%;min-width:0;min-height:44px;padding:10px 30px 10px 12px;border:1px solid var(--app-border,#36383c);border-radius:11px;background:var(--surface-light,#17191b);color:var(--app-text,#f0f0f0);font:inherit}
#cz-board .lg-reward-note{margin:12px 0;color:var(--app-muted,#a4a6ac);font-size:12px;line-height:1.55}
#cz-board .lg-own{display:flex;flex-direction:column;gap:10px;margin:0 0 16px;padding:14px;border-left:2px solid var(--app-accent-border,#bea050);background:var(--surface-light,#17191b);border-radius:0 12px 12px 0}
#cz-board .lg-own>div>span{color:var(--app-muted,#a4a6ac);font-size:12px}
#cz-board .lg-own-score{display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:7px;color:var(--app-muted,#c3c4c8);font-size:13px}
#cz-board .lg-own-score strong{color:var(--app-text,#f5f5f5);font-size:21px;font-variant-numeric:tabular-nums}
#cz-board .lg-own p{margin:0;color:var(--app-muted,#b3b6bd);font-size:12px;line-height:1.6}
#cz-board .lg-own-note{margin:12px 0 16px;color:var(--app-muted,#aeb0b6);font-size:13px;line-height:1.55}
#cz-board .lg-rank-row{display:grid;grid-template-columns:24px 38px minmax(0,1fr);column-gap:10px;row-gap:5px;align-items:center;min-width:0;padding:13px 12px;border-width:1px;background:var(--surface-light,#17191b)}
#cz-board .lg-rank-row.me{border-color:var(--app-accent-border,#7d6833);background:var(--app-accent-bg,#252216)}
#cz-board .lg-rank-row>.cz-rk,#cz-board .lg-rank-row>.cz-medal{grid-column:1;grid-row:1 / 3;justify-self:center}
#cz-board .lg-rank-row>.cz-av{grid-column:2;grid-row:1 / 3;width:36px;height:36px;box-sizing:border-box;background:var(--surface-raised,#292d31);color:var(--app-text,#f5f5f5);font-size:14px}
#cz-board .lg-rank-row>.cz-nm{grid-column:3;grid-row:1;min-width:0}
#cz-board .lg-rank-row .cz-nm b{font-size:14px;white-space:normal;overflow:visible;text-overflow:clip;overflow-wrap:anywhere;line-height:1.45}
#cz-board .lg-rank-row .cz-nm small{font-size:11px;line-height:1.45;margin-top:1px;color:var(--app-muted,#9fa2a9)}
#cz-board .lg-rank-row>.cz-sc{grid-column:3;grid-row:2;display:flex;flex-direction:row;align-items:baseline;justify-content:flex-start;gap:6px 10px;flex-wrap:wrap;min-width:0;max-width:none;text-align:left;line-height:1.45}
#cz-board .lg-score-line{display:inline-flex;align-items:baseline;gap:4px;white-space:nowrap}
#cz-board .lg-score-line b{font-size:15px;font-variant-numeric:tabular-nums;color:var(--app-text,#f4f4f4)}
#cz-board .lg-score-line>span{font-size:11px;color:var(--app-muted,#a4a6ac)}
#cz-board .lg-reward{font-size:12px;font-weight:650;color:var(--app-accent-text,#e9c467);white-space:normal}
#cz-board .lg-reward::before{content:"·";margin-right:8px;color:var(--app-muted,#a4a6ac)}
#cz-board .lg-award-pending{font-size:11px;line-height:1.5;color:var(--app-muted,#a4a6ac)}
#cz-board .lg-avatar-frame{border:2px solid;outline:1px solid;outline-offset:2px}
#cz-board .lg-avatar-frame.gold{border-color:#e1be5f;outline-color:#89703c}
#cz-board .lg-avatar-frame.silver{border-color:#c4cbd6;outline-color:#626b7d}
#cz-board .lg-avatar-frame.bronze{border-color:#c79872;outline-color:#765343}
#cz-board .lg-rank-row.top.gold{background:linear-gradient(95deg,#b88c2320,var(--surface-light,#17191b) 78%)}
#cz-board .lg-rank-row.top.silver{background:linear-gradient(95deg,#a4b5ce17,var(--surface-light,#17191b) 78%)}
#cz-board .lg-rank-row.top.bronze{background:linear-gradient(95deg,#a569381c,var(--surface-light,#17191b) 78%)}
#cz-board .lg-tie-rule{margin:18px 0 8px;padding-top:14px;border-top:1px solid var(--app-border,#2d3033);color:var(--app-muted,#a4a6ac);font-size:12px}
#cz-board .lg-tie-rule summary{padding:8px 0;cursor:pointer;line-height:1.5}
#cz-board .lg-tie-rule p{margin:6px 0 8px;line-height:1.6}
#cz-board .lg-board-error p{line-height:1.6;max-width:34ch}
#cz-board .lg-board-error button{min-height:44px;padding:10px 20px;border:1px solid var(--app-accent-border,#7d6833);border-radius:12px;background:var(--app-accent-bg,#2b2518);color:var(--app-accent-text,#e9c467);font:inherit;font-weight:650;cursor:pointer}
@media(min-width:560px){
    #cz-board .lg-rank-row{grid-template-columns:24px 38px minmax(0,1fr) minmax(100px,auto)}
    #cz-board .lg-rank-row>.cz-rk,#cz-board .lg-rank-row>.cz-medal,#cz-board .lg-rank-row>.cz-av{grid-row:1}
    #cz-board .lg-rank-row>.cz-sc{grid-column:4;grid-row:1;flex-direction:column;align-items:flex-end;text-align:right}
    #cz-board .lg-reward::before{content:none}
    #cz-board .lg-score-line b{font-size:18px}
}
@media(max-width:340px){
    #cz-board .lg-scopes button{padding:8px 15px}
    #cz-board .lg-rank-row{grid-template-columns:20px 32px minmax(0,1fr);column-gap:8px;padding:12px 8px}
    #cz-board .lg-rank-row>.cz-av{width:30px;height:30px}
    #cz-board .lg-archive-select{align-items:stretch;flex-direction:column;gap:5px}
    #cz-board .lg-archive-select select{width:100%;max-width:none}
}
.auth-guest{width:100%;min-height:44px;margin-top:12px;padding:10px;border:1px solid #444;border-radius:12px;background:transparent;color:#e3eaf1;cursor:pointer;font:inherit}
.auth-guest:disabled{opacity:.55}

/* Ligim: kompakt hafta başlığından sonra doğrudan oyuncu listesi. */
#cz-board[data-lg-scope="league"] .lg-week-head{padding:0 0 12px;margin:0 0 6px;border:none;border-radius:0;background:none;gap:3px}
#cz-board[data-lg-scope="league"] .lg-week-title{justify-content:flex-start;align-items:center;gap:7px}
#cz-board .lg-week-icon{display:inline-flex;align-items:center;justify-content:center;flex:none;color:var(--c,#e6c58a)}
#cz-board .lg-week-title h2{margin:0;min-width:0;color:var(--app-text,#f4f4f4);font-size:18px;font-weight:700;line-height:1.4;overflow-wrap:normal;word-break:normal}
#cz-board[data-lg-scope="league"] .lg-week-title>span:last-child{margin-left:auto;font-size:12px;color:var(--app-muted,#a4a6ac)}
#cz-board .lg-week-range{color:var(--app-muted,#a4a6ac);font-size:12px;line-height:1.5}
#cz-board[data-lg-scope="league"] .lg-week-head .lg-cd{color:var(--app-muted,#a4a6ac);font-size:12px;min-height:18px}
#cz-board[data-lg-scope="league"] .lg-own-disclosure .lg-own{border:0;background:none;border-radius:0;padding:0 0 14px;margin:0}
#cz-board[data-lg-scope="league"] .lg-own-disclosure .lg-own-score strong{font-size:17px}
#cz-board[data-lg-scope="league"] .lg-own-disclosure .lg-own-note{margin:0 0 14px}
#cz-board[data-lg-scope="league"] .lg-week-note{margin:10px 0;font-size:12px}
#cz-board[data-lg-scope="league"] .lg-week-foot{margin:13px 0 0}
#cz-board[data-lg-scope="league"] .lg-tie-rule{margin-top:12px}

/* Genel: büyük tanıtım/kaynak kartları yerine sezon başlığı ve doğrudan liste. */
#cz-board[data-lg-scope="global"] .lg-season-head{padding:0 0 14px;margin:0 0 6px;border:none;border-radius:0;background:none;gap:5px}
#cz-board[data-lg-scope="global"] .lg-season-head>div{justify-content:flex-start;align-items:baseline;gap:7px}
#cz-board .lg-season-head h2{margin:0;color:var(--app-text,#f4f4f4);font-size:19px;font-weight:700;line-height:1.4}
#cz-board .lg-season-phase{font-size:12px;color:var(--app-muted,#a4a6ac);line-height:1.5}
#cz-board[data-lg-scope="global"] .lg-season-head .lg-cd{color:var(--app-muted,#a4a6ac);font-size:12px;min-height:18px}
#cz-board .lg-season-cache{color:var(--app-accent-text,#e6c58a);font-size:11px;line-height:1.5}
#cz-board .lg-season-details{margin:0;padding:0;border-top:1px solid var(--app-border,#2d3033);color:var(--app-muted,#b1b4bc);font-size:12px}
#cz-board .lg-season-details summary{min-height:44px;box-sizing:border-box;padding:12px 0;cursor:pointer;line-height:1.55}
#cz-board .lg-season-details summary:focus-visible{outline:2px solid #e9bd52;outline-offset:3px}
#cz-board .lg-season-details .lg-archive-select{padding:6px 0 12px;margin:0}
#cz-board[data-lg-scope="global"] .lg-own-disclosure .lg-own{border:0;background:none;border-radius:0;padding:0 0 14px;margin:0}
#cz-board[data-lg-scope="global"] .lg-own-disclosure .lg-own-score strong{font-size:17px}
#cz-board[data-lg-scope="global"] .lg-own-disclosure .lg-own-note{margin:0 0 14px}
#cz-board[data-lg-scope="global"] .lg-season-foot{margin:13px 0 0}
#cz-board[data-lg-scope="global"] .lg-tie-rule{margin-top:12px}
@media(min-width:560px){
    #cz-board[data-lg-scope="global"] .lg-rank-row>.cz-sc{flex-direction:row;align-items:baseline;justify-content:flex-end}
    #cz-board[data-lg-scope="global"] .lg-reward::before{content:"·";margin-right:8px}
}
```

## dersreels/league.js

```javascript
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
    return '<li class="cz-row lg-rank-row'+(own?' me':'')+(global && top?' top '+colour:'')+'">'+icon+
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
    let html=data.rows.length?'<ol class="cz-list" aria-label="'+(global?'Genel sezon sıralaması':'Haftalık lig sıralaması')+'">'+
        data.rows.map(r=>row(r,data)).join('')+'</ol>':'<div class="cz-empty">'+Ico.html('target',34)+'<p>'+
        esc(p.status==='open'?'Bu dönemde henüz puan yok. İlk testini tamamla.':'Bu dönemde sıralama kaydı bulunmuyor.')+'</p></div>';
    if(data.me && !data.rows.some(r=>r.ownerId===data.me.ownerId))html+='<p class="cz-bsub">Senin sıran</p><ol class="cz-list">'+row(data.me,data)+'</ol>';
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
```

## dersreels/media-engine.js

```javascript
/* Lessogro Medya Motoru
   Katalog -> konuya ait CDN fotoğrafı -> sessiz video. Yerel medya dosyası yok.
   CSS ders teması + konu şeması harici isteği beklemez; fotoğraf hazır olunca öne geçer. */
(() => {
    'use strict';
    const catalog=window.StudyMediaCatalog || {}, states=new WeakMap(), targets=new WeakMap();
    const tracked=new Set(), owners=new Map();
    const byId=new Map(StudyBank.facts.map(f=>[f.id,f.key]));
    const TIMEOUT=5000;
    let queue=null,queueJob=null,queueRetryAt=0,queueRetryTimer=null;
    // StudyMedia senkron hazırdır; ES module arkada açılırken konu şemaları görünür.
    function getQueue() {
        if(Date.now()<queueRetryAt)return Promise.resolve(null);
        if(!queueJob)queueJob=import('./image-loader.js').then(module=>{
            queue=module.imageQueue;window.StudyImageQueue=queue;schedule();return queue;
        }).catch(()=>{
            queueJob=null;queueRetryAt=Date.now()+5000;
            clearTimeout(queueRetryTimer);queueRetryTimer=setTimeout(schedule,5000);return null;
        });
        return queueJob;
    }
    let badgeId=0, scheduled=0;
    const keyOf=n=>String(n.contentKey || n.key || byId.get(n.id) || 'user-'+n.id);
    const alive=s=>!s.disposed && states.get(s.img)===s;
    const safeUrl=value=>{
        try {
            if(!value)return '';
            const u=new URL(value,document.baseURI);
            return ['https:','http:','blob:'].includes(u.protocol) || /^data:image\//.test(value) ? u.href : '';
        } catch {return '';}
    };
    const external=value=>/^https?:/.test(value) && new URL(value).origin!==location.origin;
    function identity(value) {
        try {
            const u=new URL(value,document.baseURI), p=u.pathname.split('/').filter(Boolean);
            const special=p.findIndex(x=>/^Special:(FilePath|Redirect)$/i.test(x));
            const commons=p.indexOf('commons');
            const file=special>=0?p.slice(special+1).filter(x=>x!=='file').join('/'):
                commons>=0?p[commons+(p[commons+1]==='thumb'?4:3)]:'';
            return file?'commons:'+decodeURIComponent(file).normalize('NFC').replace(/_/g,' ').toLowerCase():
                u.origin+decodeURIComponent(u.pathname);
        } catch {return value;}
    }
    // Aynı medya iki ayrı içerik kimliğine verilirse ikinci içerik kendi ders temasını kullanır.
    for(const [key,entry] of Object.entries(catalog)) {
        for(const url of [entry.originalUrl,entry.bg,entry.videoUrl].filter(Boolean)) {
            const id=identity(url);if(!owners.has(id))owners.set(id,key);
        }
    }
    function own(url,key) {
        if(!url)return false;
        const id=identity(url), owner=owners.get(id);
        if(owner && owner!==key)return false;
        owners.set(id,key);return true;
    }
    function plain(value,max=120) {
        const doc=new DOMParser().parseFromString(String(value || ''),'text/html');
        doc.querySelectorAll('style,script,template').forEach(el=>el.remove());
        return (doc.body.textContent || '').replace(/[\u0000-\u001f]/g,' ').replace(/\s+/g,' ').trim().slice(0,max);
    }
    function cleanArtist(value) {
        const text=plain(value,220);
        if(/\.mw-parser|font-size|box-sizing/i.test(text))return '';
        return text.replace(/\bUser:/gi,'').split(/no machine-readable|author provided|assumed|see below/i)[0]
            .replace(/\b(own work|unknown|not provided|anonymous)\b/gi,'').replace(/[\s,;:.]+$/,'').trim();
    }
    function cleanLicense(value) {
        const raw=plain(value,90);
        if(/^CC[ -]?BY[ -]?SA/i.test(raw))return raw.replace(/^CC[ -]?BY[ -]?SA/i,'CC BY-SA');
        if(/^CC[ -]?BY/i.test(raw))return raw.replace(/^CC[ -]?BY/i,'CC BY');
        if(/public domain|CC0/i.test(raw))return /CC0/i.test(raw)?'CC0':'Kamu malı';
        if(/no (known )?copyright restrictions|no restrictions/i.test(raw))return 'Bilinen telif kısıtlaması yok';
        return raw || 'Lisans bilgisi';
    }
    function closeBadges(except=null) {
        for(const s of tracked)if(s.badge && s.badge!==except) {
            s.badge.classList.remove('is-open');s.button.setAttribute('aria-expanded','false');
        }
    }
    function makeBadge(s) {
        const badge=document.createElement('div');badge.className='media-attribution';
        const button=document.createElement('button');button.type='button';button.className='media-info';
        button.setAttribute('aria-label','Görselin kaynağı ve lisansı');button.setAttribute('aria-expanded','false');
        // Testte kaynak URL'si, sanatçı ve açıklama da cevabı ele verebilir.
        badge.hidden=s.assessment && !s.answerRevealed;button.disabled=badge.hidden;
        const mark=document.createElement('span');mark.className='media-info-mark';mark.textContent='ⓘ';mark.setAttribute('aria-hidden','true');
        button.append(mark);
        const panel=document.createElement('div');panel.className='media-tooltip';panel.id='media-credit-'+(++badgeId);
        button.setAttribute('aria-controls',panel.id);panel.setAttribute('aria-label','Görsel bilgisi');
        button.addEventListener('click',e=>{
            if(s.assessment && !s.answerRevealed)return;
            e.stopPropagation();const open=!badge.classList.contains('is-open');closeBadges(badge);
            badge.classList.toggle('is-open',open);button.setAttribute('aria-expanded',String(open));
        });
        badge.addEventListener('pointerup',e=>e.stopPropagation());
        badge.append(button,panel);s.root.append(badge);
        if(s.credit){s.credit.textContent='';s.credit.hidden=true;}
        Object.assign(s,{badge,button,panel});
    }
    function credit(s,meta,context='') {
        if(!alive(s))return;
        s.meta=meta;s.creditContext=context;
        const withheld=s.assessment && !s.answerRevealed;
        s.badge.hidden=withheld;s.button.disabled=withheld;
        if(withheld) {
            s.badge.classList.remove('is-open');s.button.setAttribute('aria-expanded','false');
            s.panel.replaceChildren();return;
        }
        const author=cleanArtist(meta?.author), provider=plain(meta?.provider || 'Lessogro',45);
        const license=cleanLicense(meta?.license), line=document.createElement('div');line.className='media-credit-line';
        const label=author && author!==provider?author+' · '+provider:provider;
        line.textContent='Görsel: '+label+' ('+license+')';
        const children=[line];
        if(context){const note=document.createElement('small');note.textContent=plain(context,130);children.push(note);}
        const links=document.createElement('div');links.className='media-credit-links';
        for(const [label,url] of [['Kaynak',meta?.source],['Lisans',meta?.licenseUrl]]) {
            const href=safeUrl(url);if(!/^https?:/.test(href))continue;
            const a=document.createElement('a');a.textContent=label;a.href=href;a.target='_blank';a.rel='noopener noreferrer';links.append(a);
        }
        if(links.children.length)children.push(links);
        if(provider==='Wikimedia Commons' || provider==='Unsplash') {
            const changes=document.createElement('small');changes.textContent='Ekrana göre ölçeklendi; kapak modunda kırpılabilir.';children.push(changes);
        }
        s.panel.replaceChildren(...children);
    }
    const localCredit={provider:'Lessogro',license:'Konu şeması'};
    function local(s) {
        if(!alive(s))return;
        s.img.hidden=true;s.img.removeAttribute('src');s.img.onload=null;s.img.onerror=null;
        s.img.classList.add('media-fallback');s.root.dataset.mediaState='theme';
        if(!s.schematic && !s.quiz && (!s.assessment || s.answerRevealed) && window.StudyFallback &&
            (s.root.matches('.reel-item') || s.started || s.landscape)) {
            s.schematic=document.createElement('div');s.schematic.className='media-schematic';
            StudyFallback.mount(s.schematic,s.note,{landscape:s.landscape});
            s.root.insertBefore(s.schematic,s.img);
        }
        if(s.schematic)s.schematic.hidden=s.quiz || s.assessment && !s.answerRevealed;
        if(!s.video?.classList.contains('media-ready') && !s.photo?.classList.contains('media-ready'))
            credit(s,s.schematic?localCredit:{provider:'Lessogro',license:'CSS ders teması'},
                s.schematic?(s.entry?.topic || s.note.topic || s.note.course)+' için konu çizimi':s.note.course+' için renk teması');
    }
    async function photoFor(s,task={}) {
        const avoid=task.avoidUrls || new Set();
        const candidate=(value,meta,fit)=>{
            const url=safeUrl(value);
            if(!url || avoid.has(url) || /\/assets\/media\//i.test(url) || !own(url,s.key))return null;
            return {url,originalUrl:url,meta,fit:fit || 'cover'};
        };
        const meta=s.note.mediaAttribution || s.entry?.attribution || {provider:'Paylaşan kullanıcı',license:'Paylaşım görseli'};
        // Kartta açıkça verilen yüksek kaliteli URL API çözümünü beklemez.
        for(const value of [s.note.originalUrl,s.entry?.originalUrl]) {
            const photo=candidate(value,meta,s.entry?.fit);if(photo)return photo;
        }
        if(s.entry) {
            const resolved=await StudyMediaSources.resolve(s.entry,s.key,task.priority || (()=>queue?.priority(s.key) || 0));
            if(resolved) {
                for(const value of [resolved.originalUrl,resolved.url]) {
                    const photo=candidate(value,resolved.attribution,resolved.fit);
                    if(photo){s.note.bg=photo.url;return photo;}
                }
                // Yalnız gerçek onerror sonrası adresi tekrar çöz; yavaş indirme başarısız sayılmaz.
                if(avoid.has(resolved.originalUrl || resolved.url))StudyMediaSources.invalidate(s.key);
            }
        }
        return candidate(s.note.bg || s.note.img,meta,s.entry?.fit);
    }
    function releasePhoto(s) {
        s.version++;
        if(s.photo){s.photo.onload=null;s.photo.onerror=null;s.photo.removeAttribute('src');s.photo.remove();s.photo=null;}
        s.primaryMeta=null;s.phase='theme';
        if(alive(s))local(s);
    }
    function renderPhoto(s,snapshot) {
        if(!alive(s) || s.quiz || !s.started || !visible(s) || snapshot?.status!=='ready')return;
        const photo=snapshot.photo,url=safeUrl(photo?.originalUrl || photo?.url);if(!url)return;
        if(s.photo?.getAttribute('src')===url)return;
        releasePhoto(s);const generation=++s.version;
        const image=new Image();s.photo=image;s.phase='loading';s.root.dataset.mediaState='loading';
        image.className='media-photo opacity-0';image.alt='';image.setAttribute('aria-hidden','true');
        image.loading='eager';image.decoding='async';
        image.setAttribute('fetchpriority',s.root.classList.contains('active-reel')?'high':'low');
        image.style.objectFit=photo.fit || 'cover';image.style.filter='none';
        image.classList.toggle('media-fit-contain',photo.fit==='contain');
        const valid=()=>alive(s) && generation===s.version && s.photo===image;
        const ready=()=>{
            if(!valid() || !image.complete || !image.naturalWidth || !image.naturalHeight)return;
            image.onload=null;image.onerror=null;
            // DOM kopyası yalnız paylaşılan bitmap tamamlandıktan sonra açılır.
            // Offscreen bitmap browser HTTP cache üzerinden tekrar kullanılabilir.
            s.phase='ready';image.classList.remove('opacity-0');image.classList.add('media-ready','opacity-100');
            s.root.dataset.mediaState='ready';s.primaryMeta=photo.meta || localCredit;
            if(!s.video?.classList.contains('media-ready'))credit(s,s.primaryMeta);
        };
        image.onload=ready;image.onerror=()=>{
            if(!valid())return;releasePhoto(s);queue?.rejectReady(s.key,url);
        };
        s.img.insertAdjacentElement('afterend',image);image.src=url;
        queueMicrotask(()=>{if(valid() && image.complete){if(image.naturalWidth)ready();else {releasePhoto(s);queue?.rejectReady(s.key,url);}}});
    }
    function unsubscribePhoto(s) {
        s.subscribeVersion=(s.subscribeVersion || 0)+1;
        s.subscription?.();s.subscription=null;s.subscriptionJob=null;s.snapshot=null;
    }
    async function subscribePhoto(s) {
        if(s.entry?.localOnly)return;
        if(!alive(s) || s.subscription || s.subscriptionJob)return s.subscriptionJob;
        const token=s.subscribeVersion=(s.subscribeVersion || 0)+1;
        const job=getQueue().then(loader=>{
            if(!loader || !alive(s) || token!==s.subscribeVersion || s.subscription)return;
            s.subscription=loader.subscribe(s.key,task=>photoFor(s,task),snapshot=>{
                if(!alive(s))return;
                s.snapshot=snapshot;
                if(snapshot.status==='ready')renderPhoto(s,snapshot);
                else if(snapshot.status==='error' || snapshot.status==='idle') {
                    if(!s.photo?.classList.contains('media-ready')){s.phase='theme';local(s);}
                }
            },()=>{
                if(!alive(s) || !s.started || !visible(s))return 0;
                if(s.root.matches('.reel-item'))return s.root.classList.contains('active-reel')?3:0;
                // Profil thumbnail'ları birer birer; açık test görseli önceliklidir.
                return s.landscape?2:1;
            });
        });
        s.subscriptionJob=job;
        return job.finally(()=>{if(s.subscriptionJob===job)s.subscriptionJob=null;});
    }
    function prefetch(s) {if(alive(s))subscribePhoto(s).then(()=>queue?.refresh());}
    function showPhoto(s) {
        if(!alive(s) || !s.started)return;
        subscribePhoto(s).then(()=>{if(alive(s)){renderPhoto(s,queue?.peek(s.key));queue?.refresh();}});
    }
    function prefetchNext(container) {
        if(!container || document.hidden)return;
        const active=targets.get(container);if(!active || !alive(active))return;
        const next=[];let sibling=container.nextElementSibling;
        // Beş içerik sayılır; görseli olmayan boş kart gereksiz iş oluşturmaz.
        for(let count=0;sibling && count<5;count++,sibling=sibling.nextElementSibling) {
            const state=targets.get(sibling);if(state && alive(state)){next.push(state);subscribePhoto(state);}
        }
        subscribePhoto(active);
        getQueue().then(loader=>{
            if(loader && alive(active) && active.root.classList.contains('active-reel') && visible(active))
                loader.setWindow(active.key,next.map(state=>state.key));
        });
    }
    function visible(s) {
        if(!s.img.isConnected || document.hidden)return false;
        const rect=s.root.getBoundingClientRect();
        return rect.width>0 && rect.height>0 && rect.bottom>0 && rect.right>0 && rect.top<innerHeight && rect.left<innerWidth;
    }
    function wantsVideo(s) {
        return alive(s) && !s.quiz && !s.landscape && s.root.matches('.reel-item') &&
            !!(s.entry?.videoUrl || s.note.videoUrl || s.note.video) &&
            !document.hidden && visible(s) &&
            s.root.classList.contains('active-reel') && !s.root.classList.contains('paused');
    }
    function stopVideo(s,release=false) {
        clearTimeout(s.videoTimer);clearTimeout(s.stallTimer);
        s.videoTimer=null;s.stallTimer=null;
        if(!s.video)return;
        s.video.pause();s.video.classList.remove('media-ready');
        if(release){s.video.removeAttribute('src');s.video.load();s.videoStarted=false;}
        if(alive(s))credit(s,s.primaryMeta || localCredit,s.entry?.context);
    }
    function videoFailure(s) {
        if(!alive(s))return;
        s.videoFailed=true;stopVideo(s,true); // Aynı kartta sürekli hata/yeniden oynatma döngüsü yok.
    }
    function playVideo(s) {
        const video=s.video;if(!video || !wantsVideo(s))return;
        if(!video.paused && video.readyState>=3)return;
        if(!s.videoTimer)s.videoTimer=setTimeout(()=>videoFailure(s),TIMEOUT);
        const token=++s.playVersion;
        let attempt;try{attempt=video.play();}catch{videoFailure(s);return;}
        if(attempt?.then)attempt.then(()=>{
            if(!alive(s) || token!==s.playVersion)return;
            if(!wantsVideo(s)){stopVideo(s);return;}
        }).catch(()=>{if(alive(s) && token===s.playVersion)videoFailure(s);});
    }
    function startVideo(s) {
        if(s.videoFailed || !wantsVideo(s))return;
        const url=safeUrl(s.entry?.videoUrl || s.note.videoUrl || s.note.video);
        if(!url || !own(url,s.key))return;
        if(!s.video) {
            const video=document.createElement('video');video.className='media-video';
            video.muted=true;video.defaultMuted=true;video.loop=true;video.playsInline=true;video.preload='none';
            video.setAttribute('muted','');video.setAttribute('playsinline','');video.setAttribute('aria-hidden','true');
            video.setAttribute('disablepictureinpicture','');
            video.addEventListener('error',()=>videoFailure(s));
            video.addEventListener('playing',()=>{
                if(!alive(s))return;
                if(!wantsVideo(s)){stopVideo(s);return;}
                clearTimeout(s.videoTimer);clearTimeout(s.stallTimer);s.videoTimer=null;s.stallTimer=null;video.classList.add('media-ready');
                credit(s,s.entry?.videoAttribution || s.note.videoAttribution || {provider:'Lessogro',license:'Video kaynağı'});
            });
            const stall=()=>{
                if(!wantsVideo(s))return;
                video.classList.remove('media-ready');credit(s,s.primaryMeta || localCredit);
                clearTimeout(s.stallTimer);s.stallTimer=setTimeout(()=>videoFailure(s),TIMEOUT);
            };
            video.addEventListener('waiting',stall);video.addEventListener('stalled',stall);
            s.img.insertAdjacentElement('afterend',video);s.video=video;
        }
        if(!s.videoStarted) {
            s.videoStarted=true;s.video.src=url;s.video.preload='metadata';
            s.videoTimer=setTimeout(()=>videoFailure(s),TIMEOUT);
        }
        playVideo(s);
    }
    function activity() {
        scheduled=0;let winner=null,photoWinner=null;
        // Tek görünür reel video oynatır. Modal reel varsa o önceliklidir.
        for(const s of tracked) {
            if(!s.img.isConnected){s.dispose();continue;}
            if(s.root.matches('.reel-item') && s.root.classList.contains('active-reel') && visible(s)) {
                if(!photoWinner || s.root.dataset.id?.startsWith('modal_'))photoWinner=s;
            }
            if(wantsVideo(s)) {
                if(!winner || s.root.dataset.id?.startsWith('modal_'))winner=s;
            }
        }
        const upcoming=new Set();
        if(photoWinner) {
            let next=photoWinner.root.nextElementSibling;
            for(let count=0;next && count<5;count++,next=next.nextElementSibling) {
                const state=targets.get(next);if(state)upcoming.add(state);
            }
        }
        for(const s of tracked) {
            const moving=s.root.matches('.reel-item') && visible(s) && !document.hidden &&
                s.root.classList.contains('active-reel') && !s.root.classList.contains('paused');
            s.root.classList.toggle('media-moving',moving);
            const active=s.root.classList.contains('active-reel') && visible(s);
            if(active && !s.wasActive){if(!s.started)start(s);else showPhoto(s);}
            if(s.started && visible(s) && !s.subscription && !s.subscriptionJob)showPhoto(s);
            if(s.started && visible(s))renderPhoto(s,queue?.peek(s.key) || s.snapshot);
            else if(s.photo)releasePhoto(s); // Gizli profil/modal/önceki kartın DOM bitmap'ini bırak.
            if(!visible(s) && !upcoming.has(s) && (s.subscription || s.subscriptionJob))unsubscribePhoto(s);
            s.wasActive=active;
            if(s===winner)startVideo(s);else if(s.video && (!s.video.paused || s.video.classList.contains('media-ready')))stopVideo(s);
        }
        if(photoWinner)prefetchNext(photoWinner.root);
        else {queue?.setWindow(null);queue?.refresh();}
    }
    function schedule(){if(!scheduled)scheduled=requestAnimationFrame(activity);}
    function start(s) {
        if(!alive(s) || !s.img.isConnected || s.started)return;
        s.started=true;lazyObserver?.unobserve(s.root);local(s);
        if(s.quiz)prefetch(s);else showPhoto(s);
        schedule();
    }
    const lazyObserver=window.IntersectionObserver?new IntersectionObserver(entries=>{
        for(const e of entries)if(e.isIntersecting){const s=targets.get(e.target);if(s)start(s);}
    },{rootMargin:navigator.connection?.saveData?'0px':'180px 0px'}):null;
    const playbackObserver=window.IntersectionObserver?new IntersectionObserver(()=>schedule(),{threshold:[0,.6,1]}):null;
    function mount(img,note,options={}) {
        if(!img || !note)return;
        states.get(img)?.dispose();
        const root=img.closest('.reel-item,.grid-note,figure') || img.parentElement;
        const key=keyOf(note), entry=catalog[key];
        const s={img,note,key,entry,root,credit:options.credit,quiz:!!options.quiz,landscape:root.matches('figure'),
            assessment:options.assessment===true,answerRevealed:options.answerRevealed===true,
            started:false,disposed:false,phase:'theme',wasActive:false,version:0,playVersion:0,videoStarted:false,videoFailed:false};
        states.set(img,s);targets.set(root,s);tracked.add(s);
        root.classList.add('media-surface');root.style.background=entry?.gradient || note.gradient ||
            'radial-gradient(ellipse at 35% 20%,#30506e,transparent 70%),linear-gradient(140deg,#243848,#142332)';
        img.loading=options.lazy===false?'eager':'lazy';img.decoding='async';
        img.alt=s.assessment && !s.answerRevealed?'Soruya ait görsel':
            s.quiz?note.course+' için ders teması':(entry?.topic || note.topic || note.course)+' ile ilgili görsel';
        if(s.assessment) {img.removeAttribute('title');img.removeAttribute('aria-label');}
        makeBadge(s);local(s);
        s.dispose=()=>{
            if(s.disposed)return;s.disposed=true;s.version++;s.playVersion++;
            unsubscribePhoto(s);stopVideo(s,true);s.video?.remove();s.photo?.removeAttribute('src');s.photo?.remove();s.badge?.remove();s.schematic?.remove();
            img.onload=null;img.onerror=null;lazyObserver?.unobserve(root);playbackObserver?.unobserve(root);
            tracked.delete(s);states.delete(img);if(targets.get(root)===s)targets.delete(root);
        };
        playbackObserver?.observe(root);
        if(options.lazy!==false && lazyObserver)lazyObserver.observe(root);
        else requestAnimationFrame(()=>start(s));
    }
    function warm(container){
        if(navigator.connection?.saveData || document.hidden)return;
        const s=container && targets.get(container);
        if(s)prefetch(s); // Eski API korunur; asıl beşli pencere activity/prefetchNext ile seçilir.
    }
    function reveal(img) {
        const s=states.get(img);if(!s)return;
        s.quiz=false;releasePhoto(s);if(s.started)showPhoto(s);schedule();
    }
    // Görseli yeniden indirmeden, yalnız bu test sorusunun metadata kilidini açar.
    function setAssessmentRevealed(img,revealed) {
        const s=states.get(img);if(!s || !alive(s) || !s.assessment)return;
        s.answerRevealed=revealed===true;
        img.alt=s.answerRevealed?(s.entry?.topic || s.note.topic || s.note.course)+' ile ilgili görsel':'Soruya ait görsel';
        s.badge.classList.remove('is-open');s.button.setAttribute('aria-expanded','false');
        if(!s.photo?.classList.contains('media-ready'))local(s);
        credit(s,s.meta || localCredit,s.creditContext || '');
    }
    document.addEventListener('pointerdown',e=>{if(!e.target.closest('.media-attribution'))closeBadges();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')closeBadges();});
    document.addEventListener('visibilitychange',schedule);
    window.addEventListener('resize',schedule,{passive:true});
    window.addEventListener('scroll',schedule,{passive:true,capture:true});
    navigator.connection?.addEventListener?.('change',schedule);
    // Sayfa/modal kapanınca gizli akışın kuyruğunu ve DOM bitmap'lerini serbest bırak.
    if(window.MutationObserver)new MutationObserver(records=>{
        if(records.some(r=>r.type==='childList' || r.target.matches?.('.reel-item,.page,.full-screen-modal,.profile-content') &&
            (!r.oldValue || ['active-reel','paused','active'].some(c=>r.oldValue.split(/\s+/).includes(c)!==r.target.classList.contains(c)))))schedule();
    }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
    window.addEventListener('online',()=>{
        for(const s of tracked)if(visible(s) && s.started){
            if(s.phase!=='ready')showPhoto(s);s.videoFailed=false;
            if(s.quiz)prefetch(s);
        }
        schedule();
    });
    window.StudyMedia={mount,warm,reveal,setAssessmentRevealed,prefetchNext,preview:n=>n.originalUrl || catalog[keyOf(n)]?.originalUrl || catalog[keyOf(n)]?.bg || n.bg || n.img || '',
        get:n=>catalog[keyOf(n)] || null};
})();
```

## dersreels/sw.js

```javascript
/* Lessogro — Service Worker (v48)
   Uygulama kabuğu: önce ağ, çevrimdışıysa önbellek (eski sürüm app.js/style.css'in takılı kalmasını önler).
   Müzik/görsel isteklerine DOKUNMAZ. */

const CACHE = 'lessogro-v48';
const SHELL = ['./', 'index.html', 'style.css', 'responsive.css', 'viewport.js', 'storage.js', 'fallback-scenes.js', 'fallback-visuals.js', 'media.css', 'media-catalog.js', 'media-sources.js', 'media-engine.js', 'photos.js', 'facts.js', 'config.js', 'leaderboard-reader.js', 'supabase.js', 'backend-league.js', 'extra-facts-science.js', 'extra-facts-social.js', 'extra-facts-humanities.js', 'content-engine.js', 'audio-dna.js', 'app.js', 'cloze.js', 'cloze.css', 'league.js', 'league.css', 'icons.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
SHELL.push('password-reset.js', 'password-reset.css');
SHELL.push('image-loader.js', 'preferences.js', 'preferences.css');
SHELL.push('extra-facts-english.js', 'mascot-owl.png');
SHELL.push('learning-path.js', 'learning-path.css');
SHELL.push('ink-engine.js', 'ink.css', 'inkwell-pair.png');
SHELL.push('practice-engine.js', 'test-layout.css');
SHELL.push('course-search.js', 'course-search.css');
SHELL.push('path-screen.css');
SHELL.push('studio-service.js');
SHELL.push('test-scores.js');
SHELL.push('mobile-ui-v42.css', 'learning-screen-v42.css');
SHELL.push('quiz-screen-v43.css', 'maskable-192.png', 'maskable-512.png', 'favicon-16.png', 'favicon-32.png', 'favicon.ico');
SHELL.push('boot-screen.js', 'boot-screen.css', 'account-sync.js', 'account-sync.css', 'account-history.js');
SHELL.push('extra-facts-v45.js', 'answer-metadata-v45.js', 'answer-policy.js');
SHELL.push('profile-frames.js', 'profile-frames.css');
SHELL.push('owl-guide.js', 'owl-guide.css');
SHELL.push('test-image-policy.js');
SHELL.push('assets/frames/monthly-gold.svg', 'assets/frames/monthly-silver.svg', 'assets/frames/monthly-bronze.svg');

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
        caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('lessogro-') && k !== CACHE).map(k => caches.delete(k))))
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
    if(req.mode==='navigate') {
        // Navigasyon ağı sonsuza dek beklerse HTML bile boyanamaz. Kısa
        // zaman aşımından sonra mevcut aynı uygulama kabuğunu aç.
        event.respondWith((async()=>{
            const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4500);
            try {
                const response=await fetch(req,{signal:controller.signal});
                if(!response.ok)throw new Error('NAVIGATION_FAILED');
                const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put('index.html',copy)).catch(()=>{}));
                return response;
            } catch {
                const cached=await caches.match('index.html');if(cached)return cached;
                return new Response('<!doctype html><html lang="tr"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#090c0e"><title>Lessogro</title><style>html,body{background:#090c0e;color:#f5f3ec;margin:0;font:16px/1.6 system-ui}body{min-height:100dvh;display:grid;place-items:center}main{padding:32px;text-align:center;max-width:420px}button{padding:14px 22px;border:1px solid #9f844a;border-radius:14px;background:#17271e;color:#f6d36c;font:inherit}</style><main><h1>Lessogro</h1><p>Açılış dosyaları henüz bu cihazda yok. Bağlantını kontrol edip yeniden dene.</p><button onclick="location.reload()">Yeniden dene</button></main></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
            } finally {clearTimeout(timer);}
        })());
        return;
    }
    const shellImage = /\/(?:mascot-owl|inkwell-pair|apple-touch-icon|icon-192|icon-512|maskable-192|maskable-512|favicon-16|favicon-32)\.png$/i.test(url.pathname);
    if (/\.(mp3|ogg|m4a|wav|mp4|webm|png|jpe?g|webp|gif|svg)$/i.test(url.pathname) && !shellImage) return;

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

## dersreels/test-image-policy.js

```javascript
/* v48 · Yalnız test görseli sunumu: cevap değerlendirmesini/veriyi değiştirmez.
 * Güvenli açıklama mevcut metadata'dan gelir; soru cümlesinden türetilmez.
 * Açıklamada kabul edilen cevabın kendisi veya belirgin bir parçası varsa gizlenir.
 * topic/unitTitle sıradan içerik metadata'sıdır; cevap öncesinde güvenli kabul edilmez. */
(() => {
    'use strict';
    const GENERIC_ALT='Soruya ait görsel';
    const CONNECTORS=new Set(['a','an','the','of','to','in','on','for','and','or','by','at','with',
        've','veya','ile','bir','bu','da','de','la','le']);
    const strings=value=>Array.isArray(value)?value.filter(item=>typeof item==='string'):[];
    function fold(value) {
        return String(value ?? '').normalize('NFKC').toLocaleLowerCase('tr-TR')
            .replace(/ı/g,'i').normalize('NFKD').replace(/\p{M}/gu,'')
            .replace(/[’‘ʼ`´]/g,"'").replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ');
    }
    function answers(question) {
        const fact=question?.f || question || {};
        const values=[question?.word,fact.blank,...strings(question?.accepted),
            ...strings(fact.acceptedAnswers),...strings(fact.answers),...strings(fact.answerAliases)];
        if(window.StudyAnswers?.aliases)values.push(...StudyAnswers.aliases(fact,question?.word || fact.blank));
        return [...new Set(values.filter(value=>typeof value==='string').map(fold).filter(Boolean))];
    }
    function containsAnswer(text,question) {
        const value=fold(text);if(!value)return false;
        const padded=' '+value+' ',words=value.split(' ');
        for(const answer of answers(question)) {
            if(padded.includes(' '+answer+' '))return true;
            // Özel adın soyadı / bir tarihin yılı gibi cevabın belirgin parçaları
            // tek başına da ipucu olabilir. Fazladan gizlemek puanlamayı etkilemez.
            const parts=answer.split(' ').filter(part=>!CONNECTORS.has(part) && (part.length>=3 || /\p{N}/u.test(part)));
            if(parts.some(part=>words.some(word=>word===part || part.length>=3 && word.startsWith(part))))return true;
            // DON'T / dont gibi noktalama varyantları yalnız sunumda da gizlenir.
            const compact=answer.replaceAll(' ','');
            if(compact.length>=3 && words.includes(compact))return true;
        }
        return false;
    }
    function caption(question,media,{revealed=false}={}) {
        const fact=question?.f || question || {};
        const authored=[fact.testImageCaption,fact.quizImageCaption,media?.testImageCaption,media?.quizImageCaption];
        // Ana sayfa başlığı veya görsel dosya adı test açıklaması sayılmaz.
        // Yalnız test için özellikle yazılmış açıklama cevap öncesinde adaydır.
        const existing=revealed?[fact.imageCaption,media?.caption,fact.visual?.caption,fact.topic,fact.unitTitle]:[];
        for(const candidate of [...authored,...existing]) {
            if(typeof candidate!=='string' || !candidate.trim())continue;
            const value=candidate.trim();
            if(revealed || !containsAnswer(value,question))return value;
        }
        return '';
    }
    window.StudyTestImages=Object.freeze({genericAlt:GENERIC_ALT,containsAnswer,caption,answers});
})();
```
