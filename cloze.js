/* DersKaydır v45 — Adil cevap karşılaştırması ve tek yazım uyarısı.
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
        if (saved) {
            const value=JSON.parse(saved)||{},snapshot=window.StudyAccount?.snapshot();
            const cached=JSON.parse(StudyStorage.getItem('DersKaydir_LearningHistory_v1::'+u)||'null');
            const history=[...(snapshot?.ownerId===u&&Array.isArray(snapshot.history)?snapshot.history:[]),...(cached?.ownerId===u&&Array.isArray(cached.records)?cached.records:[])];
            return window.StudyLessons?.withAttemptHistory(value,history)||value;
        }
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
    adoptSharedScope();
}
function saveSelection() {
    selectionOwner = economyOwner();
    try { StudyStorage.setItem(SELECTION_KEY + selectionOwner,JSON.stringify(selection)); } catch (_) {}
}

const SIKKE = Object.freeze({ prefix:'Lessogro_Sikke_v1::', initial:50, hint:10 });
// Ödüllü reklam etiketi tek yapılandırmadan gelir; AdSense birimiyle ilişkisi yoktur.
const adRewardLabel = () => window.StudyRewardedAdConfig
    ? '+' + window.StudyRewardedAdConfig.rewardCoins + ' Sikke' : 'Ödül bilgisi yüklenemedi';
const adUnavailableMessage = () => window.StudyRewardedAds?.status?.().message
    || 'Ödüllü reklamlar şu anda kullanılamıyor.';
const LOW_BALANCE_NOTICE = 'İpucu için Sikke yetersiz. Normal derslere ve ücretsiz alıştırmaya devam edebilirsin.';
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

const MASCOT = `<div id="cz-mascot" class="cz-mascot"><div class="cz-owl-breathe"><img class="cz-owl-image" src="assets/ui-v89/learning-owl.svg" alt="DersKaydır baykuş maskotu" decoding="async"></div></div>`;

const INK_DROP = '<svg viewBox="0 0 24 28" aria-hidden="true"><path d="M12 2C9 7 4 12 4 18a8 8 0 0 0 16 0c0-6-5-11-8-16Z"/></svg>';
function inkPanel(id, compact = false) {
    const drops = `<span class="cz-ink-drops" aria-hidden="true">${Array.from({length:5},() => '<span class="cz-ink-drop">' + INK_DROP + '</span>').join('')}</span>`;
    const count = '<strong class="cz-ink-count">—</strong>';
    const level = compact ? count + drops : '<div class="cz-ink-level">' + count + drops + '</div>';
    const tools = compact ? '' : `<div class="cz-ink-tools"><button type="button" id="cz-ink-buy-path" class="cz-ink-buy"><span class="cz-ink-buy-title">+1 Mürekkep</span><span class="cz-ink-buy-price"><span aria-hidden="true">${coinIcon('ink-buy')}</span><span>· 30 Sikke</span></span></button><button type="button" id="cz-practice-path" class="cz-practice-btn"><span>Ücretsiz</span> <span>Alıştırma</span></button></div>`;
    return `<section id="${id}" class="cz-ink-panel${compact ? ' is-compact' : ''}" aria-label="Mürekkep durumu"><span class="cz-inkwell" aria-hidden="true"></span><div class="cz-ink-copy"><span class="cz-ink-label">Mürekkep</span>${level}<p class="cz-ink-timer"></p></div>${tools}</section>`;
}
const MARKUP = `<div class="cz-wrap">
<div class="cz-brand-row"><div class="cz-brand"><span role="img" aria-label="DersKaydır" data-wordmark="konupik"><span class="brand-konu" aria-hidden="true">Ders</span><span class="brand-pik" aria-hidden="true">Kaydır</span></span></div><button type="button" id="cz-resource-pill" class="cz-resource-pill" aria-label="Sikke ve Mürekkep kaynaklarını göster" aria-haspopup="dialog" aria-controls="cz-resource-dialog" aria-expanded="false"><span class="cz-resource-coins"><span aria-hidden="true">${coinIcon('capsule')}</span><strong id="cz-resource-coins">—</strong></span><span class="cz-resource-divider" aria-hidden="true"></span><span class="cz-resource-ink"><span class="cz-inkwell" aria-hidden="true"></span><strong id="cz-resource-ink">—</strong></span><span class="cz-resource-chevron" aria-hidden="true">${SVG('<path d="m9 5 7 7-7 7"/>')}</span></button></div>
<div class="cz-heading" data-path-header="true"><div class="cz-tabs" role="tablist" aria-label="Test ve lig"><button type="button" id="cz-tab-quiz" class="cz-tabbtn on" role="tab" aria-controls="cz-quizview" aria-selected="true" tabindex="0"><span data-ico="pencil" data-size="16"></span>Test</button><button type="button" id="cz-tab-board" class="cz-tabbtn" role="tab" aria-controls="cz-boardview" aria-selected="false" tabindex="-1"><span data-ico="trophy" data-size="16"></span>Lig</button></div></div>
<div id="cz-quizview" class="cz-view" role="tabpanel" aria-labelledby="cz-tab-quiz">
<div id="cz-test-top" class="cz-top" hidden><button type="button" id="cz-close" class="cz-close" aria-label="Ders yoluna geri dön">${SVG('<path d="m15 5-7 7 7 7"/>')}</button><h2 class="cz-test-heading">Test</h2><button type="button" id="cz-quiz-resources" class="cz-quiz-resources" aria-label="Test kaynaklarını aç" aria-haspopup="dialog" aria-controls="cz-resource-dialog" aria-expanded="false"><span class="cz-quiz-coin cz-resource-coins"><span aria-hidden="true">${coinIcon('quiz-capsule')}</span><strong id="cz-quiz-coins">—</strong></span><span class="cz-resource-divider" aria-hidden="true"></span><span class="cz-quiz-ink cz-resource-ink"><span class="cz-inkwell" aria-hidden="true"></span><strong id="cz-quiz-ink">—</strong></span></button></div>
<div id="cz-question-progress" class="cz-question-progress" hidden><div class="cz-bar" role="progressbar" aria-label="Test sorusu ilerlemesi" aria-valuemin="0" aria-valuemax="5"><div id="cz-fill" class="cz-fill"></div></div><span id="cz-step" aria-live="polite">—</span><span class="cz-pass-threshold">Geçmek için 3 doğru</span></div><div hidden>${inkPanel('cz-ink-header',true)}</div>
<div id="cz-economy-home" hidden></div><div id="cz-economy" class="cz-economy"><div class="cz-wallet">${coinIcon('wallet')}<span class="cz-balance-label">Sikke<span id="cz-balance" aria-live="polite" aria-atomic="true">—</span></span></div><button type="button" id="cz-watch-ad" class="cz-ad-btn" aria-disabled="true" aria-haspopup="dialog" aria-controls="cz-ad-modal"><span aria-hidden="true">🎬</span><span>Reklam İzle<small>${adRewardLabel()}</small><small>Şimdilik kapalı</small></span></button><p id="cz-economy-status" class="cz-economy-status" role="status" hidden></p></div>
<p id="cz-path-notice" class="cz-path-notice" role="status" aria-live="polite" hidden></p><details id="cz-selection" class="cz-selection"><summary aria-label="Ders ve konu seçimi"><span class="cz-selection-caption">Ders</span><strong id="cz-selection-label">Tüm dersler</strong></summary><div class="cz-selection-fields"><label>Ders<select id="cz-course-select" aria-label="Test dersi"></select></label><label id="cz-unit-field" hidden>Ünite<select id="cz-unit-select" aria-label="Test ünitesi"></select></label><label>Konu<select id="cz-topic-select" aria-label="Test konusu"></select></label><label id="cz-level-field" hidden>Seviye<select id="cz-level-select" aria-label="İngilizce seviyesi"></select></label><button type="button" id="cz-start-selection" class="cz-selection-start">Ders Yolunu Göster</button></div><p id="cz-selection-progress" class="cz-selection-progress"></p></details><div id="cz-path"></div><div id="cz-stage" class="cz-stage" hidden><div id="cz-question-context" class="cz-question-context">${MASCOT}<div class="cz-question-context-copy"><div id="cz-course" class="cz-course"></div><h2 id="cz-lesson-title" class="cz-lesson-title"></h2><div id="cz-poolmeta" class="cz-poolmeta"></div></div></div>
<div id="cz-play"><p id="cz-practice-badge" class="cz-practice-badge" hidden>ÜCRETSİZ ALIŞTIRMA · Puan ve ödül yok</p><figure class="cz-visual" hidden><img id="cz-art" alt="" decoding="async" hidden><figcaption><span id="cz-artcap">Konu görseli</span><span id="cz-artcredit" class="photo-credit"></span></figcaption></figure><p id="cz-sentence" class="cz-sentence"></p><div id="cz-prompt" class="cz-prompt"></div>
<div id="cz-cloze" data-input-mode="tiles"><div class="cz-input-mode-row"><button type="button" id="cz-mode-toggle" class="cz-mode-toggle" aria-pressed="false">Klavye ile yaz</button></div><div id="cz-answer-boxes" class="cz-answer-boxes" role="group" aria-label="Cevap kutuları" hidden></div><input id="cz-input" class="cz-hid" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Cevabı yaz">
<label class="cz-text-answer" for="cz-answer-text">Cevabın<input id="cz-answer-text" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="160" placeholder="Cevabı yaz" aria-describedby="cz-hint-letters cz-question-notice"></label><p id="cz-hint-letters" class="cz-hint-letters" aria-live="polite" hidden></p><div id="cz-bank" class="cz-bank"></div>
</div>
<div id="cz-mc" role="group" aria-label="Seçenekler"></div><div class="cz-actions cz-answer-controls"><button type="button" id="cz-del" class="cz-del" aria-label="Son harfi sil"><span data-ico="backsp" data-size="22"></span></button><button type="button" id="cz-check" class="cz-check" disabled><span data-ico="checkc" data-size="20"></span><span>Kontrol et</span></button></div><div class="cz-tools"><button type="button" id="cz-hint-btn" class="cz-hint-btn" aria-describedby="cz-question-notice"><span aria-hidden="true">💡</span><span id="cz-hint-label">İpucu Kullan</span><span id="cz-hint-cost" class="cz-hint-cost"></span></button><button type="button" id="cz-low-balance" class="cz-resource-link" aria-haspopup="dialog" aria-controls="cz-resource-dialog" hidden>İpucu için Sikke yetersiz · Kaynakları aç</button></div><p id="cz-question-notice" class="cz-question-notice" role="status" hidden></p></div>
<div id="cz-end" class="cz-end" hidden></div></div>
<section id="cz-ink-pause" class="cz-ink-pause" role="region" aria-labelledby="cz-ink-pause-title" hidden><h2 id="cz-ink-pause-title" class="cz-ink-pause-title" tabindex="-1">Mürekkep bitti</h2><div class="cz-ink-pause-art"><span class="cz-inkwell is-empty" aria-hidden="true"></span></div><p id="cz-ink-pause-description" class="cz-ink-pause-description"></p><p id="cz-ink-pause-timer" class="cz-ink-timer" aria-live="off"></p><p id="cz-ink-checkpoint" class="cz-ink-pause-description" hidden></p><div id="cz-ink-answerfeedback" class="cz-ink-answerfeedback" hidden></div><div class="cz-ink-pause-actions"><button type="button" id="cz-ink-resume" class="cz-ghost2" disabled>Teste Devam Et</button><button type="button" id="cz-ink-buy" class="cz-ink-buy">+1 Mürekkep · 30 Sikke</button><button type="button" id="cz-ink-practice" class="cz-practice-btn">Ücretsiz Alıştırma</button><button type="button" id="cz-ink-path-btn" class="cz-ghost2">Ders Yoluna Dön</button><button type="button" id="cz-ink-league" class="cz-ghost2">Ligi Gör</button></div></section><div id="cz-drawer" class="cz-drawer" aria-live="polite"></div></div>
<div id="cz-boardview" class="cz-view" role="tabpanel" aria-labelledby="cz-tab-board" hidden><div id="cz-board" class="cz-board"></div></div></div>
<div id="cz-resource-overlay" class="cz-resource-overlay" hidden><section id="cz-resource-dialog" class="cz-resource-sheet" role="dialog" aria-modal="true" aria-labelledby="cz-resource-title" aria-describedby="cz-resource-description" tabindex="-1"><div class="cz-resource-heading"><h2 id="cz-resource-title">Kaynaklar</h2><button type="button" id="cz-resource-close" aria-label="Kaynak panelini kapat">${SVG('<path d="m6 6 12 12M18 6 6 18"/>')}</button></div><p id="cz-resource-description">Test girişleri ücretsiz. Mürekkebini bekleyerek veya isteğe bağlı bir kademe satın alarak yenileyebilirsin.</p><div id="cz-resource-wallet-slot"></div>${inkPanel('cz-ink-path')}</section></div>
<div id="cz-ad-modal" class="cz-ad-modal" role="dialog" aria-modal="true" aria-labelledby="cz-ad-title" aria-describedby="cz-ad-description" hidden><div class="cz-ad-dialog" tabindex="-1"><div class="cz-ad-heading">${coinIcon('ad')}<h2 id="cz-ad-title">Ödüllü reklamlar</h2><button type="button" id="cz-ad-close" class="cz-ad-close" aria-label="Bilgilendirmeyi kapat">✕</button></div><p id="cz-ad-description"></p><p>Şu anda reklam açılmaz ve Sikke eklenmez. Normal derslere ve ücretsiz alıştırmaya devam edebilirsin.</p></div></div>`;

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
    line.hidden = !text || text === LOW_BALANCE_NOTICE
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
    if (g('cz-watch-ad')) {
        // Açıklamaya erişmek için odaklanabilir; ödüllü reklam eylemi daima kapalıdır.
        g('cz-watch-ad').disabled = !!adJob;
        g('cz-watch-ad').setAttribute('aria-disabled','true');
        g('cz-watch-ad').title = adUnavailableMessage();
        g('cz-watch-ad').querySelector('small').textContent = adRewardLabel();
    }
    updateHint(); refreshInk();
}

// Yalnız görünüm: mevcut kaynak kontrolleri taşınır, bakiye/işlem mantığı çoğaltılmaz.
function syncResourceVisibility() {
    const path = viewMode === 'path' && !g('cz-quizview').hidden;
    g('cz-resource-pill').hidden = !path;
    g('cloze-page').querySelector('.cz-brand-row').hidden = false;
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
    if (view.level === 0 && S && S.economyOwner === owner && S.user === me() && !S.practice && !S.ended && viewMode === 'quiz' && !allAnswersWritten(S)) pauseScored('empty',S);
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
function allAnswersWritten(round = S) {
    return !!round && round.total === TOTAL && Array.isArray(round.questions) && round.questions.length === TOTAL
        && (round.done === TOTAL || (round.done === TOTAL - 1 && round.q?.feedback === true))
        && round.questions.every(q => ['first','retry','wrong'].includes(q.status)
            && Array.isArray(q.attempts) && q.attempts.length > 0);
}
function allAnswersRecorded(round = S) {
    return allAnswersWritten(round) && round.questions.every(q => !q.inkPending && !q.inkBusy);
}
function scoreReady(allowResult = false) {
    if (!S || S.practice) return !!S;
    if (!cloudReady()) {economyNotice('Hesap eşitleniyor. Bağlantı gelene kadar ücretsiz alıştırma yapabilirsin.',5000);return false;}
    if (S.paused || S.q?.inkPending || (inkState().level < 1 && !(allowResult && allAnswersRecorded(S)))) {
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
    if (offered) g('cz-ink-pause-description').textContent = offered.course + ' · ' + StudyLessons.preview(offered).title + ' için Mürekkep bekleniyor. Kayıtlı diğer testin korunur; Mürekkep hazır olduğunda seçtiğin ders açılır. Ücretsiz alıştırma yapabilirsin.';
    else if (view.level > 0 && !round?.q?.inkPending) g('cz-ink-pause-description').textContent = 'Mürekkebin hazır. Cevapların ve tur puanın korunuyor; Aynı Teste Devam Et ile kaldığın yerden sürdürebilirsin.';
    const checkpoint = g('cz-ink-checkpoint'); checkpoint.hidden = !round;
    if (round) checkpoint.textContent = 'Yanıtlanan: ' + Math.min(TOTAL,round.done + (round.q?.feedback ? 1 : 0)) + '/5 · Korunan tur puanı: ' + calcPoints(round.first,round.retryOk,round.total) + '/100 (test bitince kaydedilir).';
    const feedback = g('cz-ink-answerfeedback'), q = round?.q;
    feedback.hidden = !q?.feedback;
    if (!q?.feedback) feedback.replaceChildren();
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
    if (failed || (inkState().level === 0 && !allAnswersRecorded(round))) { round.paused = true; round.pauseReason = failed ? (outcome.ok ? 'pending' : outcome.reason || 'storage') : 'empty'; }
    persistDraft(false,round); refreshInk(false);
    if (S === round && !round.ended) {
        if (round.paused) pauseScored(round.pauseReason,round);
        else updateFeedbackControls();
    }
}
function updateFeedbackControls() {
    const blocked = !!S && !S.practice && (!!S.q?.inkPending || !!S.q?.inkBusy || S.paused);
    const empty = !!S && !S.practice && inkState().level < 1;
    const nextButton = g('cz-next'), retryButton = g('cz-retry');
    if (nextButton) {nextButton.disabled = blocked || (empty && !allAnswersRecorded(S));if (allAnswersRecorded(S)) nextButton.textContent = 'Sonucu Gör';}
    if (retryButton) retryButton.disabled = blocked || empty;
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
            username:round.user,clientId:round.clientId,testId:round.testId,points,answerPolicyVersion:round.answerPolicyVersion,progressionPolicyVersion:'v53',
            first:round.first,retry:round.retryOk,total:round.total,week:round.scoreWeek || null,completedAt:round.completedAt,
            legacyClientIds:round.legacyClientIds || [],lessonId:round.lessonId,course:round.category,
            questions:round.questions.map(q=>({key:q.f.key,kind:q.kind,status:q.status,attempts:q.attempts,lastAnswer:q.lastAnswer || '',spellingWarningUsed:!!q.spellingWarningUsed}))
        });
        return round.coinRewardJob;
    }
    if (round.practice) return Promise.resolve({ok:false,reason:'practice'});
    if (!StudyLessons.passes(round)) return Promise.resolve({ok:true,delta:0,result:{kind:'test',reason:'failed',coins:0}});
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
    } else if (reward?.reason === 'failed') line.textContent = 'Başarısız: en az 3 doğru cevap gerekir. Ders tamamlanmadı; Sikke ödülü verilmedi.';
    else if (reward?.reason === 'score') line.textContent = 'Bu testten Sikke kazanılmadı. Ödül için en az %50 puan gerekir.';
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
        ? LOW_BALANCE_NOTICE
        : !enoughSlots ? 'İpucu için boş bir harf kutusu bırak.'
        : q?.kind === 'mc' ? 'İki yanlış seçenek elenir.' : 'En fazla iki boş kutuya doğru harf yerleştirilir.';
    const lowBalance = LOW_BALANCE_NOTICE;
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
        else if (lack) economyNotice(LOW_BALANCE_NOTICE);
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
        } else economyNotice(outcome.reason==='insufficient' ? LOW_BALANCE_NOTICE : 'İpucu kaydı bekliyor. Aynı soruda tekrar deneyebilirsin.',5000);
    } finally {hintBusy=false;refreshWallet();}
}

// ---------- Kapalı ödüllü reklam: yalnız açıklama, ağ/ödül/geri sayım yok ----------
function closeAd(restoreFocus = true) {
    const job = adJob; if (!job) return;
    adJob = null;
    job.inert.forEach(([node, previous]) => { node.inert = previous; });
    g('cz-ad-modal').hidden = true;
    refreshWallet();
    if (restoreFocus && job.focus?.isConnected && !job.focus.disabled) job.focus.focus({ preventScroll:true });
}
function openAd() {
    if (adJob || !g('cloze-page').classList.contains('active') || document.hidden) return;
    g('cz-input').blur();
    // Bu yalnız bilgilendirme penceresinin odağıdır; reklam oturumu oluşturulmaz.
    adJob = { owner:economyOwner(), focus:document.activeElement, inert:[] };
    [g('cloze-page').querySelector('.cz-wrap'), document.querySelector('.bottom-nav')].filter(Boolean).forEach(node => {
        adJob.inert.push([node, node.inert]); node.inert = true;
    });
    g('cz-ad-description').textContent = adUnavailableMessage();
    g('cz-ad-modal').hidden = false;
    refreshWallet(); g('cz-ad-close').focus({ preventScroll:true });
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
    const fxVoices = new Set(), duelClockVoices = new Set();
    let duelClockEpoch = 0;
    function stopDuelClock(){duelClockEpoch++;clearVoices(duelClockVoices);}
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
            ctx = window.StudySound?.getContext?.() || new Context(); acousticWaves.clear(); roomImpulse = null; roomNodes = null;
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
        stopTimer(); fxEpoch++; clearVoices(fxVoices);stopDuelClock();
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
        const epoch = fxEpoch, duelClock = ['duel-tick','duel-tock','duel-timeout'].includes(kind), clockEpoch = duelClockEpoch;
        const play = () => {
            if (epoch !== fxEpoch || (duelClock && clockEpoch !== duelClockEpoch) || !visible() || !effectsEnabled() || ctx?.state !== 'running') return;
            if (fxVoices.size > 36) return; // Hızlı girişte ses ve kaynak sayısı sınırlıdır.
            const start = ctx.currentTime + .005;
            const tone = (frequency, offset, duration, type = 'sine', volume = .16, target) =>
                voice(frequency, start + offset, duration, volume, type, fxBus, duelClock ? duelClockVoices : fxVoices, .012, target);
            if (kind === 'duel-tick' || kind === 'duel-tock') tone(kind === 'duel-tick' ? 240 : 200,0,.075,'sine',.025,kind === 'duel-tick' ? 185 : 160);
            else if (kind === 'duel-timeout') { tone(330,0,.13,'sine',.035,275); tone(440,.06,.16,'sine',.022,330); }
            else if (kind === 'duel-joined') { tone(880,0,.14,'sine',.055); tone(1413,0,.19,'sine',.022); }
            else if (kind === 'duel-touch') { tone(420,0,.12,'triangle',.045,310); tone(980,.02,.13,'sine',.02); }
            else if (kind === 'duel-count') tone(620,.14,.065,'sine',.045);
            else if (kind === 'duel-start') { tone(659,0,.10,'sine',.05); tone(988,.07,.18,'sine',.045); }
            else if (kind === 'ok') { tone(784, 0, .16, 'triangle'); tone(1175, .13, .30, 'triangle'); }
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
        if (!effectsEnabled()) { fxEpoch++; clearVoices(fxVoices);stopDuelClock(); }
        reconcile(); sync();
    });
    window.addEventListener('storage', event => {
        if (event.key !== PREF_KEY && event.key !== null) return;
        let value;
        try { value = JSON.parse(StudyStorage.getItem(PREF_KEY)); } catch { return; }
        if (!value) return;
        if (typeof value.music === 'boolean') musicEnabled = value.music;
        if (!window.StudyPreferences && typeof value.effects === 'boolean' && typeof isMuted !== 'undefined') isMuted = !value.effects;
        if (!effectsEnabled()) { fxEpoch++; clearVoices(fxVoices);stopDuelClock(); }
        pauseAudio(); reconcile(); sync();
    });
    document.addEventListener('pointerup', unlock, true);
    document.addEventListener('click', unlock, true);
    document.addEventListener('keydown', unlock, true);
    if (!window.PointerEvent) document.addEventListener('touchend', unlock, { capture:true, passive:true });
    document.addEventListener('visibilitychange', reconcile);
    window.addEventListener('pagehide', () => { frozen = true; reconcile(); });
    window.addEventListener('pageshow', () => { frozen = false; reconcile(); });
    return { toggleMusic, sync, sfx:effect, stopDuelClock, reconcile, setMediaPaused, setFact, setFlowActive,
        currentDNA:() => desiredDNA,
        get managesMusic() { return supported; },
        playing:() => !!timer && ctx?.state === 'running' && wantsMusic() };
})();
window.LessogroAudio = FocusAudio;
function sfx(kind) {
    const played = window.StudySound?.play?.(kind);
    if (!played) FocusAudio.sfx(kind);
    if (window.StudyHaptics) {
        if (kind === 'ok' || kind === 'combo' || kind === 'win' || kind === 'coin') window.StudyHaptics.notify('success');
        else if (kind === 'bad') window.StudyHaptics.notify('error');
        else window.StudyHaptics.selection();
    }
}


// ---------- Soru verisi ----------
// Anahtar terimi cümlede tam kelime olarak bulur (harf/rakam komşusu olmamalı).
function locate(text, word, fact) {
    return StudyBank.locate(text, word, lang(fact));
}
function makeQ(x, kind) {
    if (x.f.questionKind === 'mc') kind = 'mc';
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
function adoptSharedScope() {
    const scope = StudyScope.get(), course = scope.course === 'all' ? null : scope.course;
    if (selection.course !== course || selection.level !== scope.level) {
        selection = {course,level:scope.level,unit:'',topic:''};
    }
}
function eligibleUnits() {
    const courses = selection.course ? [selection.course] : StudyLessons.courses;
    return courses.flatMap(course => StudyLessons.unitsFor(course)).map(unit => ({...unit,
        lessons:unit.lessons.filter(lesson => StudyScope.matchesLesson(lesson,{course:selection.course || 'all',level:selection.level}))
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
    adoptSharedScope();
    const facts = StudyBank.facts.filter(f => StudyBank.valid(f));
    const courses = [...new Set([...StudyLessons.courses, ...(selection.course ? [selection.course] : [])])];
    selection.course = selectOptions(g('cz-course-select'), courses.map(course => [course, course]), 'Tüm dersler', selection.course || '') || null;
    const courseFacts = facts.filter(f => f.course === selection.course);
    const english = selection.course === 'İngilizce';
    const mathematics = selection.course === 'Matematik';
    g('cz-unit-field').hidden = !selection.course; g('cz-level-field').hidden = !(english || mathematics);
    const levelField = g('cz-level-field'), levelSelect = g('cz-level-select');
    levelField.firstChild.textContent = mathematics ? 'Sınıf' : 'Seviye';
    levelSelect.setAttribute('aria-label',mathematics ? 'Matematik sınıfı' : 'İngilizce seviyesi');
    const levels = StudyScope.levels(selection.course);
    selection.level = selectOptions(levelSelect, levels.map(level => [level, level]), mathematics ? 'Tüm sınıflar / eski havuz' : 'Tüm seviyeler', selection.level);
    const units = selection.course ? eligibleUnits() : [];
    selection.unit = selectOptions(g('cz-unit-select'), units.map(unit => [unit.id, StudyLessons.previewText(unit.title,unit.lessons,'Ünite ' + unit.number)]), 'Tüm üniteler', selection.unit);
    const topicLessons = units.filter(unit => !selection.unit || unit.id === selection.unit).flatMap(unit => unit.lessons);
    const topics = [...new Set(topicLessons.flatMap(lesson => lesson.topics))];
    // Opaque option values keep answer-bearing legacy topics out of HTML too.
    const topicIndex = topics.indexOf(selection.topic);
    const selectedTopic = selectOptions(g('cz-topic-select'), topics.map((topic,index) => [String(index), StudyLessons.previewText(topic,topicLessons,'Konu ' + (index + 1))]), 'Tüm konular', topicIndex < 0 ? '' : String(topicIndex));
    selection.topic = selectedTopic === '' ? '' : topics[Number(selectedTopic)];
    g('cz-topic-select')._topics = topics;
    g('cz-topic-select').disabled = !selection.course;
    saveSelection();
    updateSelectionSummary();
    if (viewMode === 'path') renderPath();
}
function updateSelectionSummary() {
    const unit = selection.course && StudyLessons.unitsFor(selection.course).find(item => item.id === selection.unit);
    const context = [selection.level, unit ? StudyLessons.previewText(unit.title,unit.lessons,'Seçili ünite') : '', StudyLessons.previewText(selection.topic,eligibleUnits().flatMap(u=>u.lessons))].filter(Boolean).join(' · ');
    g('cz-selection-label').textContent = StudyScope.label();
    g('cz-selection').querySelector('summary').setAttribute('aria-label','Ders seçimi: ' + (selection.course || 'Tüm dersler') + (context ? ' · ' + context : ''));
    const P = prog(), lessons = eligibleUnits().filter(u => !selection.unit || u.id === selection.unit).flatMap(u => u.lessons).filter(l => !selection.topic || l.topics.includes(selection.topic));
    const done = lessons.filter(l => StudyLessons.state(l,P) === 'completed').length;
    g('cz-selection-progress').textContent = (context ? context + ' · ' : '') + selectedFacts().length + ' soru · ' + done + '/' + lessons.length + ' ders tamamlandı';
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
    if (mode !== 'result') g('cz-end').querySelector('.cz-round-review')?.remove();
    else if (S?.ended && S.done === TOTAL && !S.finalizing && !g('cz-end').querySelector('.cz-round-review')) {
        const actions = g('cz-end').querySelector('.cz-result-actions');
        if (actions) actions.insertAdjacentHTML('beforebegin',reviewAnswers(S));
    }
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
    closeDrawer(); closeAd(false); setView('path');
    // Clear old assessment DOM rather than merely hiding it behind the path.
    for (const id of ['cz-sentence','cz-mc','cz-bank','cz-answer-boxes','cz-hint-letters','cz-ink-answerfeedback']) g(id)?.replaceChildren();
    g('cz-answer-text').value = '';
    g('cz-lesson-title').textContent = ''; g('cz-poolmeta').textContent = '';
    refreshSelection();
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
    if (cloudMode() && StudyAccount.snapshot()?.progress?.progressionPolicyVersion !== 'v53')
        return economyNotice('Başarı kuralının sunucu güncellemesi gerekli. Hesabın ve eski ilerlemen korunuyor; ücretsiz alıştırmayı kullanabilirsin.',6500);
    if (!lesson?.id) lesson = S?.lessonId ? StudyLessons.getLesson(S.lessonId) : null;
    if (!lesson || !StudyScope.matchesLesson(lesson) || StudyLessons.state(lesson, prog()) === 'locked') return;
    if (cloudMode() && StudyAccount.snapshot()?.progress?.progressionAccessVersion!=='v79' && StudyLessons.needsAccessUpdate(lesson,prog()))
        return economyNotice('Bu geçiş için V79 sunucu güncellemesi gerekiyor. Önceki sonuçların korunuyor; başarısız testini istersen yeniden çözebilirsin.',6500);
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
            StudyScope.set({course:current.selection.course,level:current.selection.level}); selection = {...current.selection}; selectionChosen = true; refreshSelection(); g('cz-selection').open = false;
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
        // A failed attempt is retried with its exact five question identities,
        // in the same order and with the same existing question types.
        const pending = StudyLessons.pendingFailure(prog());
        const pick = pending?.lessonId === lesson.id
            ? pending.questions.map(saved => pool.find(f => f.key === saved.key))
            : StudyBank.take('lesson::' + lesson.id, pool, TOTAL, me());
        if (pick.length !== TOTAL || pick.some(f => !f)) { economyNotice('Bu dersin beş soruluk havuzu hazır değil.', 5000); return showPath(); }
        closeAd(false); economyNotice(); refreshWallet(); clearDraft({economyOwner:owner});
        selectionChosen = true; inkStartIntent = null;
        const flip = Math.random() < .5;
        const questions = pick.map((f,k) => {
            const saved = pending?.lessonId === lesson.id ? pending.questions[k] : null;
            const q = makeQ({f,i:f.key},saved?.kind || (((k % 2 === 0) === flip) ? 'cloze' : 'mc'));
            if (q.kind === 'mc' && Array.isArray(saved?.opts) && saved.opts.length === 4
                && saved.opts.every(value => typeof value === 'string') && saved.opts.some(value => correctAnswer(value,q))) q.opts = saved.opts.slice();
            return q;
        });
        S = buildRound(lesson, questions); scoredRound = S;
        g('cz-lesson-title').textContent = StudyLessons.preview(lesson).title;
        g('cz-poolmeta').textContent = StudyLessons.preview(lesson).unitTitle + ' · 5 soru';
        showTab('quiz', true); setView('quiz'); next();
    };
    if (((draft && !draft.completionPending) || (S && !S.ended && (S.done > 0 || S.q?.attempts.length || S.q?.hintUsed))) && typeof askConfirm === 'function')
        askConfirm('Yeni derse başlansın mı?', 'Yarım kalan test silinir; tamamlanan dersler ve Sikke bakiyen korunur.', begin);
    else begin();
}
function resumeDraft(expectedId) {
    const draft = readDraft(); if (!draft) return showPath();
    if (!StudyScope.matchesLesson(StudyLessons.getLesson(draft.lessonId))) return showPath();
    if (typeof expectedId === 'string' && expectedId !== draft.lessonId) return;
    if (cloudMode() && StudyAccount.snapshot()?.progress?.progressionPolicyVersion !== 'v53')
        return economyNotice('Testi sürdürmek için başarı kuralının sunucu güncellemesi gerekli. Kayıtlı cevapların korunuyor.',6500);
    selectionChosen = true; inkStartIntent = null; inkOfferLessonId = draft.lessonId;
    if (S?.practice) persistDraft();
    if (S?.ended && S.clientId === draft.clientId && S.economyOwner === economyOwner() && S.user === me()) {
        showTab('quiz',true); setView('result');
        if (!S.scoreDurable && !S.finalizing) retryCompletedScore(S);
        return;
    }
    const lesson = StudyLessons.getLesson(draft.lessonId);
    if (cloudMode() && StudyAccount.snapshot()?.progress?.progressionAccessVersion!=='v79' && StudyLessons.needsAccessUpdate(lesson,prog()))
        return economyNotice('Bu teste geçiş için V79 sunucu güncellemesi gerekiyor. Kayıtlı cevapların korunuyor.',6500);
    if (scoredRound && !scoredRound.ended && scoredRound.clientId === draft.clientId && scoredRound.economyOwner === economyOwner() && scoredRound.user === me()) {
        S = scoredRound; S.paused = false; S.pauseReason = '';
        S.selection = lessonContext(lesson,draft.selection);
        g('cz-lesson-title').textContent = StudyLessons.preview(lesson).title; g('cz-poolmeta').textContent = StudyLessons.preview(lesson).unitTitle + ' · 5 soru';
        showTab('quiz',true); setView('quiz');
        if (S.done === TOTAL) return finish();
        drawQuestion(S.q,true); return;
    }
    const questions = draft.questions.map(saved => {
        const fact = lesson.facts.find(f => f.key === saved.key);
        return Object.assign(makeQ({f:fact,i:fact.key},saved.kind),saved,{f:fact,inkBusy:false});
    });
    S = buildRound(lesson,questions,draft); S.paused = false; S.pauseReason = ''; scoredRound = S;
    g('cz-lesson-title').textContent = StudyLessons.preview(lesson).title; g('cz-poolmeta').textContent = StudyLessons.preview(lesson).unitTitle + ' · 5 soru';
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
    g('cz-fill').style.width = (Math.min(S.done + 1,TOTAL) / TOTAL * 100) + '%'; g('cz-fill').classList.remove('full','failed');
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
    window.StudyQuizPresentation?.paint(q);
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
    if (!q.feedback) g('cz-ink-answerfeedback').replaceChildren();
    S.locked = false; S.chars = []; S.boxes = []; S.optBtns = []; S.answerText = '';
    q.spellingNotice = restoring && q.spellingWarningUsed && !q.feedback
        ? 'Bu sorudaki tek yazım uyarısı kullanıldı. Yazımını kontrol edip cevabını tekrar gönderebilirsin.' : '';
    g('cz-answer-boxes').replaceChildren(); g('cz-answer-boxes').hidden = true;
    g('cz-check').disabled = true; g('cz-del').hidden = true;
    g('cz-step').textContent = 'Soru ' + (S.done + 1) + '/' + TOTAL;
    // Aynı oturum doğrudan geri yüklendiğinde de çubuk gerçek soruyla eşleşir.
    g('cz-fill').style.width = (Math.min(S.done + 1,TOTAL) / TOTAL * 100) + '%'; g('cz-fill').classList.remove('full','failed');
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
    if (q.f.questionStem && q.kind === 'mc') el.textContent = q.f.questionStem;
    else el.append(hideOtherAnswers(q.f.text.slice(0,q.i),q.word,q.f), w, hideOtherAnswers(q.f.text.slice(q.i+q.word.length),q.word,q.f));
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
    if (!S.practice && ((inkState().level < 1 && !allAnswersRecorded(S)) || S.q.inkPending)) pauseScored(S.q.inkPending ? 'pending' : 'empty',S);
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
    else if (!round.practice && inkState().level < 1 && !allAnswersRecorded(round)) pauseScored('empty',round);
}
function closeDrawer() { g('cz-drawer').classList.remove('show'); g('cz-drawer').replaceChildren(); }
function retryQuestion() {
    if (!active() || !scoreReady() || !S.locked || S.ok || S.q.retried || !g('cz-drawer').classList.contains('show')) return;
    const q = S.q; q.retried = true; q.feedback = false; q.answerText = ''; q.draftChars = []; q.selectedIndex = -1;
    closeDrawer(); mood(null); drawQuestion(q); // Aynı adım, aynı ipucu makbuzu; kuyruk uzamaz.
}
function onNext() {
    if (!active() || !scoreReady(true) || !S.locked || !g('cz-drawer').classList.contains('show')) return;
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
        || !metric(score.delta ?? score.points) || !metric(score.appliedPoints)
        || !StudyTestScores.validScoreResult({...score,testId:identity.testId,duplicate:!!(outcome.duplicate||score.duplicate),appliedPoints:outcome.duplicate||score.duplicate?0:score.appliedPoints})) return {...base,code:'INVALID_SCORE_RESPONSE'};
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
        const delta = Math.max(0,Number(result.appliedPoints) || 0);
        const best = result.bestPoints == null ? null : Number(result.bestPoints);
        if(bestLine && Number.isFinite(best))bestLine.textContent='Bu testten kazanılan toplam: ' + best + '/100 · Kalan: ' + Math.max(0,100-best);
        if(rewardLine)rewardLine.textContent=result.legacy
            ? 'Yeni lig kazanımı: +0 · Bu eski gönderim zaten kaydedilmiş; tekrar puan eklenmedi.'
            : 'Bu gönderimin lig katkısı: +' + delta + ' puan'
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
        validation:{kind:'lesson',lessonId:round.lessonId,answerPolicyVersion:round.answerPolicyVersion,progressionPolicyVersion:'v53',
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
    if (viewMode !== 'result' || !round?.ended || round.done !== TOTAL || round.total !== TOTAL) return '';
    return `<details id="cz-review" class="cz-round-review"><summary>Doğru ve yanlış cevapları gözden geçir (${round.total})</summary>${round.questions.map((q,index) => {
        const right = q.status === 'first' || q.status === 'retry';
        const status = q.status === 'first' ? 'İlk denemede doğru' : q.status === 'retry' ? 'Tekrar denemede doğru' : 'Yanlış';
        const attempts = q.attempts.map(attempt => `<span>${attempt.retry ? 'Tekrar: ' : 'Cevabın: '}${esc(attempt.answer || '—')}</span>`).join('<br>');
        return `<article class="cz-review-item ${right ? 'is-correct' : 'is-incorrect'}"><strong class="cz-review-status">${index+1}. ${status} · ${q.kind === 'mc' ? 'Çoktan seçmeli' : 'Boşluk doldurma'}</strong><p class="cz-review-prompt">${esc(q.f.text)}</p><p class="cz-review-answer">${attempts}<br>Doğru cevap: <b lang="${lang(q.f)}">${esc(q.word)}</b></p>${authoredExplanation(q.f) ? `<p class="cz-review-explanation">${authoredExplanation(q.f)}</p>` : ''}</article>`;
    }).join('')}</details>`;
}
function finishPractice() {
    if (!S?.practice || S.ended || S.done !== TOTAL) return;
    const round = S; round.ended = true; clearDraft(round); setView('result'); g('cz-end').classList.remove('is-failed');
    g('cz-fill').style.width = '100%'; g('cz-fill').classList.remove('failed'); g('cz-fill').classList.add('full'); g('cz-step').textContent = '5 / 5';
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
    if ((inkState().level < 1 && !allAnswersRecorded(S)) || S.q?.inkPending) return pauseScored(S.q?.inkPending ? 'pending' : 'empty',S);
    const completedRound = S, lesson = StudyLessons.getLesson(S.lessonId);
    if (!lesson || S.testId !== StudyTestScores.forLesson(lesson)) return;
    const passed = StudyLessons.passes(S);
    // İsteğin yardımcı eski makbuz listesi, yeniden açılan aynı taslakta değişmez.
    if (!Array.isArray(S.legacyClientIds)) S.legacyClientIds = StudyTestScores.legacyReceipts(lesson.id,S.user,S.clientId);
    // Lig ve hesap işlemi aynı değişmez haftayı/makbuzu kullanır.
    S.scoreWeek ||= (()=>{const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(cloudMode()?StudyAccount.now():Date.now()));const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));const d=new Date(Date.UTC(+p.year,+p.month-1,+p.day));d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return d.toISOString().slice(0,10);})();
    S.completedAt ||= cloudMode()?StudyAccount.now():Date.now();
    S.ended = true; S.finalizing = true; persistDraft(true); updateHint(); setView('result');
    g('cz-fill').style.width = '100%'; g('cz-fill').classList.toggle('full',passed); g('cz-fill').classList.toggle('failed',!passed); g('cz-step').textContent = '5 / 5';
    const e = g('cz-end'); e.innerHTML = '<p>Test sonucun kaydediliyor…</p>';
    const pts = calcPoints(S.first,S.retryOk,S.total), [label,icon] = passed ? gradeOf(pts) : ['Başarısız — tekrar dene','xc']; S.pts = pts;
    // Yerel en iyi sonuç bulut ödülünün kanıtı değildir. Yalnız eski makbuz kimlikleri
    // gönderilir; sunucu aynı kullanıcının gerçek eski makbuzlarını doğrular.
    let inkStopped = false;
    const commit = () => {
        if (S !== completedRound || S.economyOwner !== economyOwner() || S.user !== me()) return null;
        // İlerleme kilidi beklenirken başka sekme son mürekkebi tüketmiş olabilir.
        if ((inkState().level < 1 && !allAnswersRecorded(S)) || S.q?.inkPending) { inkStopped = true; return null; }
        const P = prog(), receipts = Array.isArray(P.roundReceipts) ? P.roundReceipts : [];
        if (!receipts.includes(S.clientId)) {
            StudyLessons.recordAttempt(P,lesson,S);
            P.best = Math.max(P.best || 0,S.first); P.bestPts = Math.max(P.bestPts || 0,pts); P.played = (P.played || 0)+(passed ? 1 : 0);
            P.courses = P.courses && typeof P.courses === 'object' ? P.courses : {};
            Object.entries(S.courseStats).forEach(([course,stats]) => {
                const old = P.courses[course] || {}, coursePts = calcPoints(stats.first,stats.retry,stats.total);
                P.courses[course] = { ...old, played:(old.played || 0)+(passed ? 1 : 0), bestPts:Math.max(old.bestPts || 0,coursePts),
                    answered:(old.answered || 0)+stats.total, first:(old.first || 0)+stats.first, retry:(old.retry || 0)+stats.retry };
            });
            if (passed) {
                if (P.pendingFailure?.lessonId === lesson.id) delete P.pendingFailure;
                StudyLessons.complete(P,lesson,S);
            } else {
                P.pendingFailure = {policyVersion:'v53',lessonId:lesson.id,testId:S.testId,clientId:S.clientId,
                    awaitingAccount:cloudMode(),at:S.completedAt,correct:S.first + S.retryOk,
                    questions:S.questions.map(q => ({key:q.f.key,kind:q.kind,opts:q.kind === 'mc' ? q.opts.slice() : null}))};
            }
            P.roundReceipts = [...receipts,S.clientId].slice(-256); saveProg(P);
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
    window.StudyLearningProgress?.recordRound(completedRound);
    window.StudyQuests?.refresh();
    updateSelectionSummary();
    const stars = passed ? (pts >= 85 ? 3 : pts >= 55 ? 2 : 1) : 0, correct = S.first + S.retryOk;
    const nextCandidate = StudyLessons.nextLesson(lesson,P);
    const following = nextCandidate && StudyScope.matchesLesson(nextCandidate) ? nextCandidate : null;
    e.classList.toggle('is-failed',!passed);
    e.innerHTML = `<h2 class="cz-endh">${Ico.html(icon,24)} ${label}</h2><p>${esc(lesson.title)}</p>${passed ? '' : '<p class="cz-failure-note">Başarı için en az 3/5 doğru gerekir. Bu ders tamamlanmadı; istersen tekrar çözebilir veya sıradaki teste geçebilirsin.</p>'}
${ring(pts)}<div class="cz-stars" aria-label="${stars} yıldız">${[1,2,3].map(n => `<span class="${n <= stars ? 'on' : ''}">${Ico.html('star',30)}</span>`).join('')}</div>
<p class="cz-sum">${correct}/5 doğru · ${5-correct}/5 yanlış<br>${S.first}/5 ilk denemede doğru · ${S.retryOk} tekrar denemede doğru<br><span id="cz-test-best">Bu testin cihazdaki en iyi sonucu: ${Number(P.lessons?.[lesson.id]?.bestPts) || pts}/100</span></p>
<p id="cz-score-award" class="cz-rankline" role="status" aria-live="polite">Yeni lig kazanımı: sunucu onayı bekleniyor.</p>
<p id="cz-coin-reward" class="cz-rankline" role="status" aria-live="polite">Test ödülü hesaplanıyor…</p>
<div id="cz-rank" class="cz-rankline"><span class="cz-dots"><i></i><i></i><i></i></span> Sıralaman hesaplanıyor</div>
${reviewAnswers(S)}<div class="cz-result-actions">${following ? '<button type="button" class="cz-again" id="cz-nextlesson">Sıradaki Derse Geç</button>' : ''}
<button type="button" class="cz-again" id="cz-again">${passed ? 'Bu Dersi Yeniden Çöz' : 'Tekrar Dene'}</button><button type="button" class="cz-ghost2" id="cz-backpath">Ders Yoluna Dön</button>
<button type="button" class="cz-ghost2" id="cz-showboard"><span data-ico="trophy" data-size="18"></span> Ligi Gör</button><button type="button" class="cz-ghost" id="cz-home">Ana Sayfa</button></div>`;
    Ico.fill(e); animateRing(e,pts);
    g('cz-again').onclick = () => start(lesson);
    if (g('cz-nextlesson')) g('cz-nextlesson').onclick = () => start(following);
    g('cz-backpath').onclick = showPath; g('cz-showboard').onclick = () => showTab('board'); g('cz-home').onclick = () => switchTab('reels');
    mood(passed ? 'happy' : 'sad'); sfx(passed ? 'win' : 'bad');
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
window.addEventListener('lessogro:scope-changed',()=>{
    persistDraft(); adoptSharedScope(); selectionChosen = true;
    if (S && !S.ended && !S.practice && !StudyScope.matchesLesson(StudyLessons.getLesson(S.lessonId))) { scoredRound = S; S = null; }
    showPath();
});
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
    // Guest task coins use the existing wallet lock and durable, non-pruned receipts.
    // No amount/delta is accepted from a caller and this path is unavailable for cloud accounts.
    window.StudyQuestWallet = () => {
        const owner=economyOwner();
        if(cloudMode())return Promise.resolve({ok:false,reason:'cloud_required'});
        return changeWallet(owner,(_balance,record)=>{
            const saved=record.questRewardsV82&&typeof record.questRewardsV82==='object'&&!Array.isArray(record.questRewardsV82)?record.questRewardsV82:{};
            const receipts={...saved};let coins=0;
            for(const reward of window.StudyQuestLocal?.coinClaims(owner)||[]) {
                if(receipts[reward.key])continue;
                receipts[reward.key]=true;coins+=reward.coins;
            }
            return {delta:coins,requirePersistent:true,record:{questRewardsV82:receipts},result:{kind:'quest',coins}};
        });
    };
    // Read-only shared resource presentation. Existing wallet/ink operations remain private.
    window.StudyResources = Object.freeze({
        markup: (id='duel-resource-pill') => {
            if(!['duel-resource-pill','quests-resource-pill','profile-resource-pill'].includes(id))return '';
            return '<button type="button" id="'+id+'" data-study-resources class="cz-resource-pill" aria-label="Sikke ve Mürekkep seçeneklerini Öğren ekranında aç"><span class="cz-resource-coins"><span aria-hidden="true">'+coinIcon(id)+'</span><strong data-duel-coins>—</strong></span><span class="cz-resource-divider" aria-hidden="true"></span><span class="cz-resource-ink"><span class="cz-inkwell" aria-hidden="true"></span><strong data-duel-ink>—/5</strong></span></button>';
        },
        paint: root => {
            const capsules=root?.querySelectorAll('[data-study-resources]');if(!capsules?.length)return;
            const owner=economyOwner(),ready=!cloudMode()||StudyAccount.hasCache();
            const balance=ready?readBalance(owner):null,view=ready?inkState():null;
            capsules.forEach(capsule=>{
                capsule.querySelector('[data-duel-coins]').textContent=balance===null?'—':String(balance);
                capsule.querySelector('[data-duel-ink]').textContent=view?view.level+'/5':'—/5';
                capsule.querySelector('.cz-inkwell').classList.toggle('is-empty',!!view&&view.level===0);
                capsule.setAttribute('aria-label',(balance===null?'Bakiye bekleniyor':balance+' Sikke')+'. Mürekkep: '+(view?view.level+'/5':'bekleniyor')+'. Seçenekleri Öğren ekranında aç');
                capsule.title=view?inkCountdown(view):'Hesap kaydı bekleniyor';
            });
        },
        open: () => {window.switchTab('cloze');openResources(g('cz-resource-pill'));}
    });
    // Tasks can start an actual accessible lesson through the existing start/draft/ink guards.
    window.StudyQuestLesson = lessonId => {
        const lesson = StudyLessons.getLesson(lessonId);
        if (lesson) openPathLesson(lesson);
    };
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
        selectionChosen = true; StudyScope.set({course:event.target.value || 'all',level:''}); refreshSelection();
    };
    g('cz-unit-select').onchange = event => { selectionChosen = true; selection.unit = event.target.value; selection.topic = ''; refreshSelection(); };
    g('cz-topic-select').onchange = event => { selectionChosen = true; selection.topic = event.target.value === '' ? '' : event.target._topics?.[Number(event.target.value)] || ''; saveSelection(); updateSelectionSummary(); renderPath(); };
    g('cz-level-select').onchange = event => { selectionChosen = true; StudyScope.set({course:selection.course || 'all',level:event.target.value}); refreshSelection(); };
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

document.addEventListener('click', e => { const btn = e.target.closest('#cz-mode-toggle'); if (!btn) return; const box = document.getElementById('cz-cloze'); if (!box) return; const toKb = box.dataset.inputMode !== 'keyboard'; box.dataset.inputMode = toKb ? 'keyboard' : 'tiles'; btn.setAttribute('aria-pressed', String(toKb)); btn.textContent = toKb ? 'Harf taşlarıyla yaz' : 'Klavye ile yaz'; window.StudySound?.play?.('tap'); window.StudyHaptics?.selection?.(); if (toKb) setTimeout(() => document.getElementById('cz-answer-text')?.focus(), 40); });
