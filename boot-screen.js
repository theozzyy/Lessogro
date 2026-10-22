/* v44 — Yalnız başlangıç yüklemesi. Veri hazır sinyali uygulama tarafından verilir.
 * StudyBoot.ready(): doğrulanmış oturum + hesap verileri hazır olduğunda.
 * StudyBoot.error(metin, yenidenDene): yükleme başarısızsa kilidi korur.
 * StudyBoot.waiting(metin): uzun işlemin okunaklı durumunu bildirir.
 * Bu modül hesap verisi okumaz/yazmaz; mevcut Supabase akışına ikinci bir katman kurmaz.
 */
(() => {
    'use strict';
    if (window.StudyBoot) return;

    // Aynı işaretleme ilk body öğesi olarak index.html'e de yerleştirilir.
    // Böylece betik/CDN indirilmeden önce bile koyu ve anlamlı bir ekran vardır.
    const MARKUP = `<div class="sb-content">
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
      <div class="sb-brand" aria-hidden="true" data-wordmark="konupik"><span class="brand-konu" aria-hidden="true">Ders</span><span class="brand-pik" aria-hidden="true">Kaydır</span></div>
      <div class="sb-status" role="status" aria-live="polite" aria-atomic="true">
        <span class="sb-wait-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <p id="study-boot-message"></p>
      </div>
      <button id="study-boot-retry" class="sb-retry" type="button" hidden>Yeniden dene</button>
    </div>`;

    const root = document.documentElement;
    let screen = document.getElementById('study-boot');
    if (!screen) {
        screen = document.createElement('div');
        screen.id = 'study-boot';
        document.body.prepend(screen);
    }
    if (!screen.querySelector('.sb-content')) screen.innerHTML = MARKUP;
    root.dataset.boot = 'loading';
    screen.dataset.state = 'loading';
    screen.setAttribute('role', 'dialog');
    screen.setAttribute('aria-modal', 'true');
    screen.setAttribute('aria-label', 'DersKaydır açılıyor');
    screen.setAttribute('tabindex', '-1');
    const message = screen.querySelector('#study-boot-message');
    const retryButton = screen.querySelector('#study-boot-retry');
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
    const minimum = reducedMotion ? 120 : 2100;
    const started = performance.now();
    const previousBusy = document.body.getAttribute('aria-busy');
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const previousTheme = themeMeta?.getAttribute('content');
    const inertElements = new Set();
    const timers = new Set();
    let state = 'loading';
    let retry = null;
    let hideTimer = null;
    let shown = true;
    document.body.setAttribute('aria-busy', 'true');
    themeMeta?.setAttribute('content', '#090c0e');
    // preferences.js açılış sırasında beyaz tema tercihini okuyabilir. Kişisel
    // tercih korunur; yalnız başlangıç bitene kadar tarayıcı çerçevesi koyu kalır.
    const themeObserver = themeMeta && typeof MutationObserver === 'function'
        ? new MutationObserver(() => {
            if (shown && themeMeta.getAttribute('content') !== '#090c0e') {
                themeMeta.setAttribute('content', '#090c0e');
            }
        }) : null;
    themeObserver?.observe(themeMeta, { attributes:true, attributeFilter:['content'] });

    function isolate() {
        for (const child of document.body.children) {
            if (child === screen || /^(SCRIPT|STYLE|LINK)$/.test(child.tagName) || child.inert) continue;
            child.inert = true;
            inertElements.add(child);
        }
    }
    isolate();
    document.addEventListener('DOMContentLoaded', () => {
        if (shown) isolate();
    }, { once:true });
    screen.focus({ preventScroll:true });

    function later(fn, delay) {
        const id = setTimeout(() => { timers.delete(id); fn(); }, delay);
        timers.add(id);
        return id;
    }
    function clearTimers() {
        for (const id of timers) clearTimeout(id);
        timers.clear();
    }
    function waiting(text) {
        if (!shown || state === 'error' || state === 'ready') return;
        // Normal açılışta marka animasyonuna ek metin yığma. Açık bir hata/işlem
        // mesajı bekletilmez; genel bekleme göstergesi ancak yükleme uzayınca açılır.
        if (text === undefined && performance.now() - started < 6000) return;
        screen.dataset.state = 'waiting';
        message.textContent = text === undefined ? 'Hesabın hazırlanıyor…' : String(text);
    }
    function release() {
        if (!shown || state !== 'ready') return;
        shown = false;
        clearTimers();
        themeObserver?.disconnect();
        for (const child of inertElements) child.inert = false;
        inertElements.clear();
        if (previousBusy === null) document.body.removeAttribute('aria-busy');
        else document.body.setAttribute('aria-busy', previousBusy);
        delete root.dataset.boot;
        screen.dataset.state = 'leaving';
        const theme = window.StudyPreferences?.get?.().theme;
        themeMeta?.setAttribute('content',
            theme === 'light' ? '#ffffff' : theme === 'dark' ? '#000000' : previousTheme || '#000000');
        // Açılış dışında hiçbir geçiş bu animasyonu yeniden oluşturmaz.
        later(() => {
            screen.hidden = true;
            screen.setAttribute('aria-hidden', 'true');
            window.dispatchEvent(new CustomEvent('lessogro:boot-finished'));
        }, reducedMotion ? 0 : 220);
    }
    function ready() {
        if (!shown || state === 'ready') return;
        state = 'ready';
        retryButton.hidden = true;
        message.textContent = '';
        screen.dataset.state = 'ready';
        clearTimers();
        hideTimer = later(release, Math.max(0, minimum - (performance.now() - started)));
    }
    function error(text, retryFn) {
        if (!shown) return;
        if (hideTimer !== null) clearTimeout(hideTimer);
        state = 'error';
        screen.dataset.state = 'error';
        message.textContent = typeof text === 'string' && text.trim()
            ? text : 'Hesap verilerin yüklenemedi. Bağlantını kontrol edip yeniden dene.';
        retry = typeof retryFn === 'function' ? retryFn : null;
        retryButton.hidden = false;
        retryButton.disabled = false;
        retryButton.textContent = 'Yeniden dene';
        clearTimers();
        retryButton.focus({ preventScroll:true });
    }
    function scheduleWait() {
        later(() => waiting(), 6000);
        later(() => waiting('Yükleme beklenenden uzun sürüyor. Bağlantın kontrol ediliyor…'), 12000);
        later(() => {
            if (!shown || state === 'ready' || state === 'error') return;
            waiting('Veriler henüz hazır değil. Bekleyebilir veya yeniden deneyebilirsin.');
            retryButton.hidden = false;
        }, 20000);
    }
    retryButton.addEventListener('click', async () => {
        if (!shown || retryButton.disabled) return;
        retryButton.disabled = true;
        retryButton.textContent = 'Yükleniyor…';
        state = 'loading';
        screen.dataset.state = 'waiting';
        message.textContent = 'Hesabın yeniden hazırlanıyor…';
        clearTimers();
        scheduleWait();
        if (!retry) { window.location.reload(); return; }
        try {
            // Ana uygulama başarılı oturum/veri kontrolü sonunda ready() çağırır.
            // Promise'in tamamlanması tek başına veriyi hazır kabul etmez.
            await retry();
            if (shown && state !== 'ready' && state !== 'error') {
                retryButton.disabled = false;
                retryButton.textContent = 'Yeniden dene';
            }
        } catch {
            error('Hesap verilerin yüklenemedi. Bağlantını kontrol edip yeniden dene.', retry);
        }
    });
    screen.addEventListener('keydown', event => {
        if (event.key !== 'Tab' || !shown) return;
        event.preventDefault();
        if (!retryButton.hidden && !retryButton.disabled) retryButton.focus();
        else screen.focus();
    });
    // CSS hareket tercihi yalnız bu açılış görselini etkiler; test/akış animasyonları ayrıdır.
    screen.dataset.reducedMotion = String(reducedMotion);
    scheduleWait();
    window.StudyBoot = Object.freeze({
        ready, error, waiting,
        get visible() { return shown; },
        get state() { return state; }
    });
})();
