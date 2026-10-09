# Kopyala–yapıştır: Lessogro v31

Aşağıdaki üç yeni dosyayı ekleyin ve güncellenen sekiz dosyanın tamamını değiştirin.
Eski kodun sonuna ikinci kopya eklemeyin. En kolay kurulum hazır ZIP'in tamamını proje köküne yüklemektir.

Kurulum/öncelik kuralları/tercihler: **PROGRESSIVE-AYARLAR-KILAVUZU.md**.
HTML ayarlar yapısı ve Tailwind sınıfları index.html bloğunda; tüm stil karşılıkları preferences.css bloğundadır.
image-loader.js ES module'dür; media-engine.js dinamik import eder. Ayrı klasik script etiketi eklemeyin.
storage.js başlıkta preferences.js'den önce yüklenir; preferences.css stiller arasında en sondadır.

## image-loader.js

```javascript
/* v31: paylaşılan, öncelikli bitmap kuyruğu (ES module).
 * Ağ isteğini bir görüntüleme süresine bağlamaz. Scroll/unsubscribe indirmeyi kesmez.
 * Aktif kart önce; sonraki beş kart arka planda birer birer hazırlanır. */
export class ProgressiveImageQueue {
    constructor({ maxParallel = 3, maxDecoded = 12, maxRecords = 24 } = {}) {
        this.records = new Map();
        this.window = new Map();
        this.maxParallel = maxParallel;
        this.maxDecoded = maxDecoded;
        this.maxRecords = maxRecords;
        this.running = new Set();
        this.timer = null;
        this.sequence = 0;
        this.onOnline = () => {
            for (const record of this.records.values()) {
                record.failedUrls.clear(); record.nextAt = 0;
            }
            this.refresh();
        };
        this.onVisibility = () => this.refresh();
        window.addEventListener('online', this.onOnline);
        document.addEventListener('visibilitychange', this.onVisibility);
        navigator.connection?.addEventListener?.('change', this.onVisibility);
    }
    snapshot(record) {
        return { key: record.key, status: record.status, photo: record.photo,
            image: record.image, attempt: record.attempt };
    }
    notify(record) {
        const snapshot = this.snapshot(record);
        for (const { listener } of record.listeners.values()) {
            try { listener(snapshot); } catch { /* Bir DOM abonesi diğer kartları durdurmaz. */ }
        }
    }
    subscribe(key, resolve, listener, priority = () => 0) {
        key = String(key);
        let record = this.records.get(key);
        if (!record) {
            record = { key, resolve, listeners: new Map(), status: 'idle', photo: null,
                image: null, attempt: 0, nextAt: 0, failedUrls: new Map(),
                touched: ++this.sequence };
            this.records.set(key, record);
        }
        const token = Symbol(key);
        record.listeners.set(token, { listener, priority });
        record.touched = ++this.sequence;
        try { listener(this.snapshot(record)); } catch { }
        this.refresh();
        return () => {
            record.listeners.delete(token);
            // Yalnız abonelik kaldırılır; devam eden image.src/decode değiştirilmez.
            this.prune();
        };
    }
    priority(key) {
        const record = this.records.get(String(key));
        let result = this.window.get(String(key))?.priority || 0;
        for (const subscriber of record?.listeners.values() || []) {
            try { result = Math.max(result, Number(subscriber.priority()) || 0); } catch { }
        }
        return result;
    }
    peek(key) {
        const record = this.records.get(String(key));
        if (record) record.touched = ++this.sequence;
        return record ? this.snapshot(record) : null;
    }
    rejectReady(key, url) {
        const record = this.records.get(String(key));
        if (!record || record.status !== 'ready' ||
            ![record.photo?.url, record.photo?.originalUrl].includes(url)) return;
        record.failedUrls.set(url, Date.now());
        record.image?.removeAttribute('src'); record.image = null; record.photo = null;
        record.status = 'error'; record.attempt++;
        record.nextAt = Date.now() + Math.min(60000, 2000 * 2 ** Math.min(record.attempt - 1, 5));
        this.notify(record); this.refresh();
    }
    setWindow(activeKey, nextKeys = []) {
        this.window.clear();
        if (activeKey != null) this.window.set(String(activeKey), { priority: 3, order: -1 });
        if (!navigator.connection?.saveData) {
            // Aynı kimliği tekrar indirme; yalnız ilk beş gelecek içeriği tut.
            nextKeys.slice(0, 5).forEach((key, order) => {
                key = String(key);
                if (!this.window.has(key)) this.window.set(key, { priority: 1, order });
            });
        }
        for (const record of this.running) {
            record.image?.setAttribute('fetchpriority', this.priority(record.key) >= 2 ? 'high' : 'low');
        }
        this.refresh();
    }
    refresh() {
        clearTimeout(this.timer); this.timer = null;
        this.prune();
        // Arka plana geçiş devam eden indirmeyi iptal etmez; yeni işler bekler.
        if (document.hidden || navigator.onLine === false) return;
        const now = Date.now();
        const candidates = [...this.records.values()].filter(record =>
            !this.running.has(record) && record.status !== 'ready' && this.priority(record.key) > 0 &&
            (record.status !== 'error' || this.priority(record.key) >= 2));
        candidates.sort((a, b) => this.priority(b.key) - this.priority(a.key) ||
            (this.window.get(a.key)?.order ?? 100) - (this.window.get(b.key)?.order ?? 100) ||
            b.touched - a.touched);
        for (const record of candidates) {
            if (this.running.size >= this.maxParallel) break;
            if (record.nextAt > now) continue;
            const foreground = this.priority(record.key) >= 2;
            const backgroundRunning = [...this.running].some(item => this.priority(item.key) < 2);
            // Bir arka plan işi; en az bir yuva aktif karta ayrılır.
            // Hızlı swipe sırasında eski işler sürerken en fazla üç iş uçuşta kalır.
            if (!foreground && (backgroundRunning || this.running.size >= this.maxParallel - 1)) continue;
            this.start(record);
        }
        const waiting = candidates.filter(record => !this.running.has(record) && record.nextAt > now);
        if (waiting.length) this.timer = setTimeout(() => this.refresh(),
            Math.max(50, Math.min(...waiting.map(record => record.nextAt - now))));
    }
    async start(record) {
        this.running.add(record); record.status = 'resolving'; this.notify(record);
        try {
            const recentFailures = new Set([...record.failedUrls].filter(([, at]) =>
                Date.now() - at < 60000).map(([url]) => url));
            const photo = await record.resolve({ attempt: record.attempt,
                avoidUrls: recentFailures, priority: () => this.priority(record.key) });
            const url = photo?.originalUrl || photo?.url;
            if (!url) throw new Error('NO_MEDIA_YET');
            record.photo = { ...photo, url, originalUrl: url }; record.status = 'loading'; this.notify(record);
            record.image = await this.load(url, record);
            record.status = 'ready'; record.attempt = 0; record.nextAt = 0;
            record.touched = ++this.sequence; this.notify(record);
        } catch {
            // onerror gerçek bir başarısızlıktır. Süre dolduğu için src silinmez.
            record.image = null; record.photo = null; record.status = 'error'; record.attempt++;
            record.nextAt = Date.now() + Math.min(60000, 2000 * 2 ** Math.min(record.attempt - 1, 5));
            this.notify(record);
        } finally {
            this.running.delete(record); this.refresh();
        }
    }
    load(url, record) {
        return new Promise((resolve, reject) => {
            const image = new Image();
            let settled = false;
            image.loading = 'eager'; image.decoding = 'async';
            image.setAttribute('fetchpriority', this.priority(record.key) >= 2 ? 'high' : 'low');
            record.image = image;
            const cleanup = () => { image.onload = null; image.onerror = null; };
            const fail = () => {
                if (settled) return; settled = true; cleanup();
                record.failedUrls.set(url, Date.now());
                while (record.failedUrls.size > 8) record.failedUrls.delete(record.failedUrls.keys().next().value);
                reject(new Error('IMAGE_UNAVAILABLE'));
            };
            const ready = async () => {
                if (settled) return;
                if (!image.naturalWidth || !image.naturalHeight) { fail(); return; }
                settled = true; cleanup();
                // decode yalnız bitmap hazırlığıdır; indirmeye zaman aşımı uygulanmaz.
                // Bazı motorlarda decode takılır/reddedilir: geçerli onload tek başına yeterlidir.
                let timer;
                try {
                    if (typeof image.decode === 'function') await Promise.race([
                        Promise.resolve().then(() => image.decode()).catch(() => {}),
                        new Promise(done => { timer = setTimeout(done, 350); })
                    ]);
                } finally { clearTimeout(timer); }
                resolve(image);
            };
            image.onload = ready; image.onerror = fail;
            // crossorigin eklenmez: dış CDN görseli canvas'a okunmadan doğrudan görüntülenir.
            image.src = url;
            queueMicrotask(() => {
                if (settled || !image.complete) return;
                if (image.naturalWidth > 0) ready(); else fail();
            });
        });
    }
    prune() {
        const ready = [...this.records.values()].filter(record => record.status === 'ready');
        const inactive = ready.filter(record => this.priority(record.key) === 0)
            .sort((a, b) => a.touched - b.touched);
        let decoded = ready.length;
        for (const record of inactive) {
            if (decoded <= this.maxDecoded) break;
            // Yalnız TAMAMLANMIŞ bitmap serbest bırakılır. Aktif indirmeye dokunulmaz.
            record.image?.removeAttribute('src'); record.image = null; record.photo = null;
            record.status = 'idle'; this.notify(record); decoded--;
        }
        const removable = [...this.records.values()].filter(record =>
            !record.listeners.size && !this.window.has(record.key) && !this.running.has(record))
            .sort((a, b) => a.touched - b.touched);
        for (const record of removable) {
            if (this.records.size <= this.maxRecords) break;
            record.image?.removeAttribute('src'); this.records.delete(record.key);
        }
    }
}

export const imageQueue = new ProgressiveImageQueue();
```

## preferences.js

```javascript
/* İlk boyamadan önce tema; Profil > Ayarlar için kalıcı cihaz tercihleri.
 * Klasik betik köprüsü mevcut app.js / FocusAudio global sözleşmesini korur. */
(() => {
    'use strict';
    const KEY = 'Lessogro_Preferences_v1';
    const LEGACY_AUDIO_KEY = 'Lessogro_AudioPrefs_v1';
    const DEFAULTS = Object.freeze({ theme:'dark', effects:false });
    const storage = window.StudyStorage;
    const read = key => {
        try {
            const value = JSON.parse(storage?.getItem(key) || 'null');
            return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
        } catch { return null; }
    };
    const normalize = value => ({
        theme:value?.theme === 'light' ? 'light' : DEFAULTS.theme,
        effects:typeof value?.effects === 'boolean' ? value.effects : DEFAULTS.effects
    });
    const saved = read(KEY);
    // Eski hoparlör tercihi bir kez taşınır; müzik kendi anahtarında kalır.
    const legacy = saved ? null : read(LEGACY_AUDIO_KEY);
    let state = normalize(saved || { ...DEFAULTS, effects:legacy?.effects });
    let persistent = saved ? storage?.isPersistent(KEY) !== false : false;
    let changed = false;
    function persist() {
        try { persistent = storage?.setItem(KEY, JSON.stringify(state)) === true; }
        catch { persistent = false; }
        return persistent;
    }
    function syncUI() {
        for (const theme of ['dark', 'light']) {
            document.getElementById('pref-theme-' + theme)?.setAttribute('aria-pressed', String(state.theme === theme));
        }
        document.getElementById('pref-effects-toggle')?.setAttribute('aria-checked', String(!state.effects));
        const description = document.getElementById('pref-effects-description');
        if (description) description.textContent = state.effects
            ? 'Animasyonlar ve ses efektleri açık. Müzik tercihin ayrı tutulur.'
            : 'Animasyonlar ve ses efektleri kapalı. Müzik tercihin ayrı tutulur.';
        const status = document.getElementById('preferences-status');
        if (status) {
            status.dataset.state = persistent ? 'saved' : 'error';
            status.textContent = persistent
                ? changed ? 'Tercihlerin kaydedildi.' : 'Tercihlerin bu cihazda kaydedilir.'
                : 'Tarayıcı kalıcı kayda izin vermedi. Tercihlerin bu oturumda uygulanıyor.';
        }
    }
    function apply(source) {
        const root = document.documentElement;
        root.dataset.theme = state.theme;
        root.dataset.effects = state.effects ? 'on' : 'off';
        root.style.colorScheme = state.theme;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', state.theme === 'dark' ? '#000000' : '#ffffff');
        syncUI();
        window.dispatchEvent(new CustomEvent('lessogro:preferences-changed', {
            detail:{ ...state, persistent, source }
        }));
    }
    function update(next) {
        state = normalize({ ...state, ...next });
        changed = true;
        persist();
        apply('settings');
        return persistent;
    }
    window.StudyPreferences = Object.freeze({
        key:KEY,
        get:() => Object.freeze({ ...state }),
        setTheme:theme => ['dark', 'light'].includes(theme) ? update({ theme }) : false,
        setEffects:effects => typeof effects === 'boolean' ? update({ effects }) : false,
        sync:syncUI,
        get persistent() { return persistent; }
    });
    if (!saved) persist();
    apply('startup');
    document.addEventListener('DOMContentLoaded', () => {
        for (const theme of ['dark', 'light']) {
            document.getElementById('pref-theme-' + theme)?.addEventListener('click', () => window.StudyPreferences.setTheme(theme));
        }
        document.getElementById('pref-effects-toggle')?.addEventListener('click', () => window.StudyPreferences.setEffects(!state.effects));
        syncUI();
    }, { once:true });
    window.addEventListener('storage', event => {
        if (event.key !== KEY && event.key !== null) return;
        state = normalize(read(KEY));
        persistent = storage?.isPersistent(KEY) !== false;
        changed = true;
        apply('storage');
    });
})();
```

## preferences.css

```css
/* Lessogro v31 — appearance and performance preferences.
   Loaded after the component styles. Media keeps its own readable overlay palette. */
:root,
:root[data-theme="dark"] {
    color-scheme: dark;
    --bg-color: #000000;
    --surface-color: #09090b;
    --surface-light: #18181b;
    --text-muted: #a1a1aa;
    --app-text: #fafafa;
    --app-secondary: #d4d4d8;
    --app-border: #27272a;
    --app-border-strong: #3f3f46;
    --app-hover: #27272a;
    --app-focus: #fbbf24;
    --app-accent-text: #fbbf24;
    --app-accent-bg: #271d0e;
    --app-accent-border: #8a642c;
    --app-shadow: 0 16px 48px #0009;
    --app-overlay: #000b;
    --app-danger-text: #fb7185;
    --app-success-text: #6ee7b7;
    --app-field: #18181b;
}
:root[data-theme="light"] {
    color-scheme: light;
    --bg-color: #ffffff;
    --surface-color: #fafafa;
    --surface-light: #f4f4f5;
    --text-muted: #52525b;
    --app-text: #18181b;
    --app-secondary: #3f3f46;
    --app-border: #d4d4d8;
    --app-border-strong: #a1a1aa;
    --app-hover: #e4e4e7;
    --app-focus: #b45309;
    --app-accent-text: #92400e;
    --app-accent-bg: #fffbeb;
    --app-accent-border: #d97706;
    --app-shadow: 0 16px 48px #18181b24;
    --app-overlay: #18181b80;
    --app-danger-text: #be123c;
    --app-success-text: #047857;
    --app-field: #ffffff;
}
html, body { background: var(--bg-color); }
body { color: var(--app-text); }

/* Navigation, account, studio and the non-media panels. */
.bottom-nav, .page-title, .profile-tabs,
.comments-header, .comment-input-area, .settings-header {
    border-color: var(--app-border);
}
.bottom-nav { background: var(--bg-color); }
.nav-btn { color: var(--text-muted); }
.nav-btn.active, .settings-btn, .stat strong,
.tab-btn.active, .locked-state h3,
.setup-box h2, .auth-switch b,
.comments-header button, .comment-item strong,
.settings-header button {
    color: var(--app-text);
}
.nav-btn:focus-visible, .settings-btn:focus-visible, .tab-btn:focus-visible,
.settings-header button:focus-visible, .comments-header button:focus-visible,
.setup-box button:focus-visible, .add-form button:focus-visible,
.apply-btn:focus-visible, .comment-input-area button:focus-visible {
    outline: 2px solid var(--app-focus);
    outline-offset: 3px;
}
.settings-btn { width: 44px; height: 44px; display: grid; place-items: center; }
.tab-btn.active { border-bottom-color: var(--app-text); }
.profile-pic { border-color: var(--app-border-strong); }
.profile-pic, .edit-badge { color: var(--app-text); }
.edit-badge { background: var(--surface-light); border-color: var(--surface-color); }
#profile-image { background: var(--surface-light); }
.setup-overlay { background: var(--bg-color); }
.setup-box, .ask-box {
    color: var(--app-text);
    border-color: var(--app-border);
    box-shadow: var(--app-shadow);
}
.setup-box input,
.add-form input[type="text"], .add-form textarea,
.studio-select, .comment-input-area input {
    background-color: var(--app-field);
    color: var(--app-text);
    border-color: var(--app-border-strong);
}
.setup-box input::placeholder, .add-form input::placeholder,
.add-form textarea::placeholder, .comment-input-area input::placeholder {
    color: var(--text-muted);
    opacity: 1;
}
.setup-box input:focus, .add-form input:focus,
.add-form textarea:focus, .studio-select:focus,
.comment-input-area input:focus {
    background-color: var(--app-field);
    border-color: var(--app-focus);
    box-shadow: 0 0 0 3px #f59e0b26;
}
.studio-select option { background: var(--app-field); color: var(--app-text); }
.setup-btn, .submit-btn, .install-banner button:not(.install-x) {
    background: var(--app-text);
    color: var(--bg-color);
}
.apply-btn, .upload-btn, .auth-guest {
    background: var(--surface-light);
    color: var(--app-text);
    border-color: var(--app-border-strong);
}
.apply-btn:active, .upload-btn:active { background: var(--app-hover); }
.comments-modal, .settings-modal {
    color: var(--app-text);
    background: var(--surface-color);
    box-shadow: var(--app-shadow);
}
.comment-item p { color: var(--app-secondary); }
.comments-empty { color: var(--text-muted); }
.settings-option {
    color: var(--app-text);
    border-color: var(--app-border);
    background: var(--surface-light);
    min-height: 48px;
}
.settings-option:active { background: var(--app-hover); }
.settings-option.text-danger { color: var(--app-danger-text); }
.settings-option.text-danger svg { stroke: currentColor; }
.ask-overlay { background: var(--app-overlay); }
.ask-actions button { border-color: var(--app-border-strong); }
.ask-no { color: var(--app-text); }
.ask-yes { color: #fff; border-color: #ff3355; }
.toast, .install-banner {
    background: var(--surface-color);
    border-color: var(--app-border-strong);
    color: var(--app-text);
    box-shadow: var(--app-shadow);
}
.install-banner button.install-x { color: var(--text-muted); }

/* White labels belong to the photographic/gradient media, in either theme. */
.top-controls, .reel-item, .grid-note, .full-screen-modal {
    color: #ffffff;
    color-scheme: dark;
}
.top-controls .logo, .reel-item .note-content, .reel-item .course-tag,
.reel-item .action-label, .reel-item .action-btn, .like-count,
.play-indicator { color: #ffffff; }
.reel-item .empty-note { color: #d4d4d8; }
.reel-item .quiz-question { color: #ffffff; }
.top-controls .filter-chip { color: #f4f4f5; }
.top-controls .filter-chip.active { color: #000000; }

/* Settings is a scrollable sheet even on short screens or above a keyboard. */
#settings-modal {
    max-height: calc(100% - var(--safe-top, env(safe-area-inset-top, 0px)) - 12px);
    min-height: 0;
    padding-bottom: var(--safe-bottom, env(safe-area-inset-bottom, 0px));
    overflow: hidden;
    border: 1px solid var(--app-border);
    border-bottom: 0;
}
#settings-modal .settings-header { padding: 12px 16px; gap: 12px; }
#settings-modal .settings-header h3 { min-width: 0; overflow-wrap: anywhere; }
#settings-modal .settings-header button {
    flex: 0 0 44px;
    min-width: 44px;
    min-height: 44px;
    border-radius: 12px;
}
#settings-modal .settings-content {
    flex: 1 1 auto;
    min-height: 0;
    padding: 16px;
    gap: 12px;
    overflow-y: auto;
    overflow-x: hidden;
    overscroll-behavior-y: contain;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: thin;
    scrollbar-color: var(--app-border-strong) transparent;
}
.preferences-panel {
    flex-shrink: 0;
    min-width: 0;
    padding: 18px;
    background: var(--surface-light);
    color: var(--app-text);
    border: 1px solid var(--app-border);
    border-radius: 18px;
}
.preferences-heading { font-size: 16px; font-weight: 700; line-height: 1.4; }
.preferences-description {
    color: var(--text-muted);
    font-size: 13px;
    line-height: 1.6;
    margin-top: 5px;
    overflow-wrap: anywhere;
}
.preference-group { min-width: 0; margin-top: 20px; padding: 0; border: 0; }
.preference-label { color: var(--app-text); font-size: 14px; font-weight: 650; padding: 0; margin-bottom: 10px; }
.theme-options { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.theme-option {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 10px;
    min-width: 0;
    min-height: 58px;
    padding: 12px;
    border: 1px solid var(--app-border-strong);
    border-radius: 12px;
    background: var(--app-field);
    color: var(--app-text);
    font-size: 14px;
    line-height: 1.3;
    font-weight: 650;
    text-align: left;
    cursor: pointer;
    touch-action: manipulation;
    transition: border-color 150ms, background-color 150ms;
}
.theme-option > span:not(.theme-swatch) { min-width: 0; overflow-wrap: anywhere; }
.theme-option[aria-pressed="true"] {
    color: var(--app-accent-text);
    background: var(--app-accent-bg);
    border-color: var(--app-accent-border);
    box-shadow: inset 0 0 0 1px var(--app-accent-border);
}
.theme-swatch {
    display: inline-block;
    flex: 0 0 24px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 1px solid #71717a;
}
.theme-swatch-dark { background: #000000; }
.theme-swatch-light { background: #ffffff; }
.preference-effects-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-width: 0;
    margin-top: 20px;
    padding-top: 18px;
    border-top: 1px solid var(--app-border);
}
.preference-effects-row > div { flex: 1 1 auto; min-width: 0; }
#pref-effects-label { display: block; color: var(--app-text); font-size: 14px; font-weight: 650; line-height: 1.4; }
#pref-effects-description { margin-top: 5px; color: var(--text-muted); font-size: 12px; line-height: 1.6; overflow-wrap: anywhere; }
.preference-switch {
    display: inline-flex;
    align-items: center;
    justify-content: flex-start;
    flex: 0 0 60px;
    width: 60px;
    height: 44px;
    min-height: 44px;
    padding: 6px;
    border: 1px solid var(--app-border-strong);
    border-radius: 24px;
    background: var(--app-hover);
    cursor: pointer;
    touch-action: manipulation;
    transition: background-color 150ms, border-color 150ms;
}
.preference-switch-thumb {
    flex: 0 0 30px;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: var(--app-text);
    transform: translateX(0);
    transition: transform 150ms;
}
.preference-switch[aria-checked="true"] { background: #f59e0b; border-color: #d97706; }
.preference-switch[aria-checked="true"] .preference-switch-thumb { background: #18181b; transform: translateX(16px); }
.theme-option:focus-visible, .preference-switch:focus-visible { outline: 2px solid var(--app-focus); outline-offset: 3px; }
.preference-status {
    color: var(--text-muted);
    margin-top: 14px;
    min-height: 20px;
    font-size: 12px;
    line-height: 1.6;
    overflow-wrap: anywhere;
}
.preference-status[data-state="saved"] { color: var(--app-success-text); }
.preference-status[data-state="error"] { color: var(--app-danger-text); }
@media (hover: hover) and (pointer: fine) {
    .theme-option:hover:not([aria-pressed="true"]) { background: var(--app-hover); }
    #settings-modal .settings-header button:hover { background: var(--app-hover); }
}
@media (max-width: 340px), (max-height: 540px) {
    #settings-modal .settings-content { padding: 12px; }
    .preferences-panel { padding: 14px; }
    .theme-option { padding: 10px; gap: 7px; font-size: 13px; }
    .preference-group { margin-top: 16px; }
    .preference-effects-row { gap: 12px; margin-top: 16px; padding-top: 16px; }
}

/* Test and league chrome. Correct/incorrect cards retain their green/red states. */
.cz-wrap { background: var(--surface-color); color: var(--app-text); }
.cz-tabs { background: var(--surface-light); }
.cz-tabbtn { color: var(--text-muted); }
.cz-tabbtn.on { background: var(--app-hover); color: var(--app-text); }
.cz-sentence, .cz-snd, .rg-num b, .cz-sum b, .cz-nm b, .cz-sc b { color: var(--app-text); }
.cz-close, .cz-poolmeta, .cz-prompt, .cz-end p,
.rg-num span, .cz-sum, .cz-rankline .mut, .cz-ghost,
.cz-bsub, .cz-nm small, .cz-sc small, .cz-rk,
.cz-gap, .cz-empty, .cz-empty .ico, .cz-hint { color: var(--text-muted); }
.cz-bar { background: var(--app-hover); }
.rg-bg { stroke: var(--app-hover); }
.cz-course, .cz-blank:not(.ok):not(.bad) { color: var(--app-accent-text); }
.cz-blank:not(.ok):not(.bad) { border-color: var(--app-accent-text); }
.cz-box:not(.ok):not(.bad):not(.hint-fixed) {
    background: var(--surface-light);
    color: var(--app-text);
    border-bottom-color: var(--app-border-strong);
}
.cz-box.cur:not(.ok):not(.bad):not(.hint-fixed) { background: var(--app-accent-bg); border-bottom-color: var(--app-accent-border); }
.cz-box.hint:not(.ok):not(.bad):not(.hint-fixed) { color: var(--text-muted); }
.cz-key, .cz-del, .cz-iconbtn {
    background: var(--surface-light);
    color: var(--app-text);
    border-color: var(--app-border-strong);
}
.cz-key { border-bottom-color: var(--app-border); }
.cz-opt:not(.ok):not(.bad) { background: var(--surface-light); color: var(--app-text); border-color: var(--app-border); }
.cz-opt:not(.ok):not(.bad) .cz-ltr { color: var(--text-muted); border-color: var(--app-border-strong); }
.cz-box.ok, .cz-box.bad, .cz-opt.ok, .cz-opt.bad { color: #ffffff; }
.cz-check:disabled { background: var(--app-hover); color: var(--text-muted); box-shadow: 0 4px 0 var(--app-border); }
.cz-ghost2 { color: var(--app-text); border-color: var(--app-border); }
.cz-rankline { color: var(--app-secondary); background: var(--surface-light); }
.cz-row { background: var(--surface-light); }
.cz-row.me { background: var(--app-accent-bg); border-color: var(--app-accent-border); }
.cz-row.me .cz-sc b { color: var(--app-accent-text); }
.cz-row.top.gold { background: linear-gradient(90deg, #ffc80024, var(--surface-light) 70%); }
.cz-row.top.silver { background: linear-gradient(90deg, #bec8d71f, var(--surface-light) 70%); }
.cz-row.top.bronze { background: linear-gradient(90deg, #cd7f3224, var(--surface-light) 70%); }
.lg-scopes button { background: var(--surface-light); color: var(--text-muted); border-color: var(--app-border); }
.lg-scopes button[aria-pressed="true"] { background: var(--app-hover); color: var(--app-text); border-color: var(--app-border-strong); }
.lg-hero { background: var(--surface-light); background: linear-gradient(135deg, color-mix(in srgb, var(--c) 20%, var(--surface-color)), var(--surface-color) 75%); }
.lg-hero h2 { color: var(--app-text); }
.lg-hero p { color: var(--text-muted); }
.lg-badge { background: var(--surface-light); }
.lg-step { background: var(--app-hover); }
.lg-step.past { background: color-mix(in srgb, var(--c) 55%, var(--app-hover)); }
.lg-cd, .lg-last:not(.up) { background: var(--surface-light); color: var(--app-secondary); }
.lg-cd b, .cz-rankline b { color: var(--app-accent-text); }

/* Light colors for content whose original palette is explicitly dark. */
:root[data-theme="light"] .cz-visual { background: #edf2f7; border-color: #cbd5e1; }
:root[data-theme="light"] .cz-visual figcaption { background: #e2e8f0; color: #334155; }
:root[data-theme="light"] .cz-blank.ok { color: #2f6e0d; }
:root[data-theme="light"] .cz-blank.bad { color: #b91c1c; }
:root[data-theme="light"] .lg-line { color: #2f6e0d; }
:root[data-theme="light"] .file-preview { color: #166534; }
:root[data-theme="light"] .cz-audio-btn,
:root[data-theme="light"] #cz-music.cz-music { background: #f4f4f5; color: #52525b; border-color: #a1a1aa; }
:root[data-theme="light"] .cz-audio-btn[aria-pressed="true"] { background: #e4f4d7; color: #365314; border-color: #4d7c0f; }
:root[data-theme="light"] #cz-music.cz-music[aria-pressed="true"] { background: #fef3c7; color: #78350f; border-color: #b45309; }
:root[data-theme="light"] .cz-wallet { background: #fffbeb; border-color: #d97706; }
:root[data-theme="light"] .cz-balance-label,
:root[data-theme="light"] #cz-balance { color: #78350f; }
:root[data-theme="light"] .cz-ad-btn { background: #fffbeb; color: #78350f; border-color: #d97706; }
:root[data-theme="light"] .cz-ad-btn .ico,
:root[data-theme="light"] .cz-ad-btn small { color: #92400e; }
:root[data-theme="light"] .cz-ad-btn:not(:disabled):hover { background: #fef3c7; }
:root[data-theme="light"] .cz-economy-status { background: #fffbeb; color: #78350f; }
:root[data-theme="light"] .cz-hint-btn { background: #fef3c7; color: #78350f; border-color: #b45309; }
:root[data-theme="light"] .cz-hint-cost { background: #fde68a; color: #78350f; }
:root[data-theme="light"] .cz-hint-btn:not(:disabled):hover { background: #fde68a; }
:root[data-theme="light"] .cz-hint-btn:disabled { background: #f4f4f5; color: #52525b; border-color: #a1a1aa; }
:root[data-theme="light"] .cz-hint-btn:disabled .cz-hint-cost { color: #52525b; background: #e4e4e7; }
:root[data-theme="light"] .cz-box.hint-fixed:not(.ok):not(.bad) { color: #78350f; background: #fef3c7; border-color: #b45309; }
:root[data-theme="light"] .cz-ad-dialog { color: #18181b; background: #fafafa; border-color: #d4d4d8; box-shadow: var(--app-shadow); }
:root[data-theme="light"] #cz-ad-description { color: #52525b; }
:root[data-theme="light"] .cz-ad-stage { background: #fffbeb; color: #78350f; border-color: #fcd34d; }
:root[data-theme="light"] .cz-ad-stage > .ico,
:root[data-theme="light"] #cz-ad-countdown { color: #92400e; }
:root[data-theme="light"] .cz-ad-close { color: #52525b; }
:root[data-theme="light"] .cz-ad-close:hover { color: #18181b; background: #e4e4e7; }
:root[data-theme="light"] .cz-ad-start:disabled { background: #e4e4e7; color: #52525b; border-color: #a1a1aa; }
:root[data-theme="light"] .lg-cloud-line { color: #475569; }
:root[data-theme="light"] .lg-cloud-line [data-live-status] { background: #e2e8f0; color: #334155; }
:root[data-theme="light"] .lg-cloud-line [data-live-status].live { background: #dcfce7; color: #166534; }
:root[data-theme="light"] .lg-status { background: #fffbeb; color: #78350f; }
:root[data-theme="light"] .cz-medal.gold { color: #a16207; }
:root[data-theme="light"] .cz-medal.silver { color: #64748b; }
:root[data-theme="light"] .cz-medal.bronze { color: #9a3412; }
:root[data-theme="light"] .cz-stars span { color: #a1a1aa; }
:root[data-theme="light"] .cz-stars span.on { color: #a16207; }
:root[data-theme="light"] .cz-bh h2 .ico,
:root[data-theme="light"] .cz-endh .ico { color: #a16207; }

/* Password recovery dialogs share the selected palette. */
.pw-dialog { background: var(--surface-color); color: var(--app-text); border-color: var(--app-border-strong); color-scheme: inherit; box-shadow: var(--app-shadow); }
.pw-dialog::backdrop { background: var(--app-overlay); }
.pw-description, .pw-close, .pw-secondary, .pw-status { color: var(--text-muted); }
.pw-close:hover, .pw-secondary:hover { color: var(--app-text); background: var(--app-hover); }
.pw-input { color: var(--app-text); background: var(--app-field); border-color: var(--app-border-strong); }
.pw-input::placeholder { color: var(--text-muted); opacity: 1; }
.pw-status[data-tone="error"] { color: var(--app-danger-text); }
.pw-status[data-tone="success"] { color: var(--app-success-text); }
.pw-input[aria-invalid="true"] { border-color: var(--app-danger-text); }
.pw-forgot, .pw-eyebrow { color: var(--app-accent-text); }
.pw-forgot:hover { color: var(--app-accent-text); background: var(--app-accent-bg); }
.pw-toast { background: var(--surface-color); color: var(--app-text); border-color: var(--app-accent-border); box-shadow: var(--app-shadow); }

/* Performance mode stops decorative work while keeping state changes immediate. */
:root[data-effects="off"] :is(.app-container, .setup-overlay, .ask-overlay, .pw-dialog, .pw-toast, .cz-ad-modal, .toast),
:root[data-effects="off"] :is(.app-container, .setup-overlay, .ask-overlay, .pw-dialog, .pw-toast, .cz-ad-modal, .toast) *,
:root[data-effects="off"] :is(.app-container, .setup-overlay, .ask-overlay, .pw-dialog, .pw-toast, .cz-ad-modal, .toast) *::before,
:root[data-effects="off"] :is(.app-container, .setup-overlay, .ask-overlay, .pw-dialog, .pw-toast, .cz-ad-modal, .toast) *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
}
:root[data-effects="off"] .pw-dialog::backdrop { backdrop-filter: none; -webkit-backdrop-filter: none; }
:root[data-effects="off"] .reel-item .bg-media { animation: none !important; transform: none; will-change: auto; }
:root[data-effects="off"] :is(.quiz-fx, .confetti, .big-heart-animation) { display: none !important; }
:root[data-effects="off"] :is(.quiz-card, .streak-badge, .quiz-opt-btn.correct, .quiz-opt-btn.correct-hint, .lg-badge, .lg-step.cur, .cz-stars .on) { box-shadow: none; }
:root[data-effects="off"] .cz-stars .on { filter: none; text-shadow: none; }
:root[data-effects="off"] .reels-container.refreshing { opacity: 1; transform: none; }
:root[data-effects="off"] .quiz-opt-btn.correct { transform: none; }
:root[data-effects="off"] .quiz-reel .bg-media { filter: none; }
:root[data-effects="off"] :is(.quiz-card, .course-tag, .filter-chip:not(.active), #mute-btn, #focus-music-btn.focus-music-btn, .play-indicator, .back-btn) {
    background-color: #09090be8;
}
:root[data-effects="off"] .streak-badge { background-color: #18181be8; }

/* The schematic-to-photo handoff remains a short, inexpensive opacity fade. */
:root[data-effects="off"] .app-container :is(.media-photo, .media-schematic) {
    transition: opacity 180ms ease !important;
}

/* The OS motion preference also applies when the effects switch is enabled. */
@media (prefers-reduced-motion: reduce) {
    :is(.app-container, .setup-overlay, .ask-overlay, .pw-dialog, .pw-toast, .cz-ad-modal, .toast),
    :is(.app-container, .setup-overlay, .ask-overlay, .pw-dialog, .pw-toast, .cz-ad-modal, .toast) *,
    :is(.app-container, .setup-overlay, .ask-overlay, .pw-dialog, .pw-toast, .cz-ad-modal, .toast) *::before,
    :is(.app-container, .setup-overlay, .ask-overlay, .pw-dialog, .pw-toast, .cz-ad-modal, .toast) *::after {
        animation: none !important;
        transition: none !important;
        scroll-behavior: auto !important;
    }
    .reel-item .bg-media { animation: none !important; transform: none; will-change: auto; }
    .quiz-fx, .confetti, .big-heart-animation { display: none !important; }
    .reels-container.refreshing { opacity: 1; transform: none; }
    .quiz-opt-btn.correct { transform: none; }
    :root .app-container :is(.media-photo, .media-schematic),
    :root[data-effects="off"] .app-container :is(.media-photo, .media-schematic) {
        transition: none !important;
    }
}
```

## index.html

```html
<!DOCTYPE html>
<html lang="tr" data-theme="dark" data-effects="off">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, interactive-widget=resizes-content">
    <title>Lessogro</title>

    <!-- PWA: ana ekrana ekle → adres çubuğu olmadan tam ekran uygulama -->
    <link rel="manifest" href="manifest.json">
    <meta name="theme-color" content="#000000">
    <script src="storage.js"></script>
    <script src="preferences.js"></script>
    <meta name="application-name" content="Lessogro">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-title" content="Lessogro">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="format-detection" content="telephone=no">
    <link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
    <link rel="apple-touch-icon" href="apple-touch-icon.png">
    <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="cloze.css">
    <link rel="stylesheet" href="league.css">
    <link rel="stylesheet" href="responsive.css">
    <link rel="stylesheet" href="media.css">
    <link rel="stylesheet" href="password-reset.css">
    <link rel="stylesheet" href="preferences.css">
    <link rel="modulepreload" href="image-loader.js">
    <link rel="preconnect" href="https://upload.wikimedia.org">
    <link rel="preconnect" href="https://thumb.wikimedia.org">
    <link rel="preconnect" href="https://commons.wikimedia.org" crossorigin>
    <link rel="preconnect" href="https://images.unsplash.com">
</head>
<body>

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

            <!-- Ders Filtre Çipleri -->
            <div class="category-filter-bar" id="category-filter-bar">
                <button class="filter-chip active" data-course="all" onclick="setCategory('all', this)">Tümü</button>
                <button class="filter-chip" data-course="Tarih" onclick="setCategory('Tarih', this)">Tarih</button>
                <button class="filter-chip" data-course="Coğrafya" onclick="setCategory('Coğrafya', this)">Coğrafya</button>
                <button class="filter-chip" data-course="Astronomi" onclick="setCategory('Astronomi', this)">Astronomi</button>
                <button class="filter-chip" data-course="Biyoloji" onclick="setCategory('Biyoloji', this)">Biyoloji</button>
                <button class="filter-chip" data-course="Edebiyat" onclick="setCategory('Edebiyat', this)">Edebiyat</button>
                <button class="filter-chip" data-course="Psikoloji" onclick="setCategory('Psikoloji', this)">Psikoloji</button>
                <button class="filter-chip" data-course="Felsefe" onclick="setCategory('Felsefe', this)">Felsefe</button>
                <button class="filter-chip" data-course="Sanat" onclick="setCategory('Sanat', this)">Sanat</button>
                <button class="filter-chip" data-course="Fizik" onclick="setCategory('Fizik', this)">Fizik</button>
                <button class="filter-chip" data-course="Kimya" onclick="setCategory('Kimya', this)">Kimya</button>
                <button class="filter-chip" data-course="Matematik" onclick="setCategory('Matematik', this)">Matematik</button>
                <button class="filter-chip" data-course="Müzik" onclick="setCategory('Müzik', this)">Müzik</button>
                <button class="filter-chip" data-course="Tıp" onclick="setCategory('Tıp', this)">Tıp</button>
                <button class="filter-chip" data-course="Vatandaşlık" onclick="setCategory('Vatandaşlık', this)">Vatandaşlık</button>
                <button class="filter-chip" data-course="Müzecilik" onclick="setCategory('Müzecilik', this)">Müzecilik</button>
                <button class="filter-chip" data-course="Mimari" onclick="setCategory('Mimari', this)">Mimari</button>
                <button class="filter-chip" data-course="Teknoloji" onclick="setCategory('Teknoloji', this)">Teknoloji</button>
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
                </div>
            </div>
            
            <div class="profile-tabs">
                <div class="tab-btn active" onclick="switchProfileTab('my-posts-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg></div>
                <div class="tab-btn" onclick="switchProfileTab('liked-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></div>
                <div class="tab-btn" onclick="switchProfileTab('saved-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg></div>
            </div>

            <div id="my-posts-tab" class="profile-content active"></div>
            <div id="liked-tab" class="profile-content"></div>
            <div id="saved-tab" class="profile-content"></div>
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
                            <p id="pref-effects-description" class="preferences-description mt-2 text-sm text-zinc-400">Animasyonlar ve ses efektleri kapalı. Müzik tercihin ayrı tutulur.</p>
                        </div>
                        <button type="button" id="pref-effects-toggle" class="preference-switch rounded-full" role="switch" aria-checked="true" aria-labelledby="pref-effects-label" aria-describedby="pref-effects-description">
                            <span class="preference-switch-thumb" aria-hidden="true"></span>
                        </button>
                    </div>
                    <p id="preferences-status" class="preference-status mt-4 text-xs text-zinc-400" role="status" aria-live="polite" aria-atomic="true"></p>
                </section>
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

        <nav class="bottom-nav">
            <button class="nav-btn active" id="nav-reels" aria-label="Ana sayfa (yenile)" onclick="onHomeTap()"><svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg></button>
            <button class="nav-btn" id="nav-add" aria-label="İçerik ekle" onclick="switchTab('add')"><div class="add-icon-wrapper"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></div></button>
            <button class="nav-btn" id="nav-profile" aria-label="Profil" onclick="switchTab('profile')"><svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></button>
        </nav>

    </div>

    <script src="viewport.js"></script>
    <script src="icons.js"></script>
    <script src="config.js"></script>
    <script id="supabase-sdk" async src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <script src="leaderboard-reader.js"></script>
    <script src="supabase.js"></script>
    <script src="backend-league.js"></script>
    <script src="facts.js"></script>
    <script src="extra-facts-science.js"></script>
    <script src="extra-facts-social.js"></script>
    <script src="extra-facts-humanities.js"></script>
    <script src="content-engine.js"></script>
    <script src="media-catalog.js"></script>
    <script src="media-sources.js"></script>
    <script src="fallback-scenes.js"></script>
    <script src="fallback-visuals.js"></script>
    <script src="media-engine.js"></script>
    <script src="photos.js"></script>
    <script src="audio-dna.js"></script>
    <script src="app.js"></script>
    <script src="league.js"></script>
    <script src="cloze.js"></script>
    <script type="module" src="password-reset.js"></script>
</body>
</html>
```

## app.js

```javascript
/* Lessogro v27 — app.js (yalnız ana akışta bağımsız kart sesleri).
   HTML'deki mevcut onclick isimleri korunmuştur. */

// ---------- Yardımcılar ----------
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const load = (k, fb) => { try { const v = JSON.parse(StudyStorage.getItem(k)); return v == null ? fb : v; } catch { return fb; } };
// Açılış, seri ve arka plan kayıtları kullanıcıya depolama hatası yağdırmaz.
const store = (k, v) => StudyStorage.setItem(k, JSON.stringify(v));
const shuffle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const lessogroReduceMotion = () => REDUCED || window.StudyPreferences?.get().effects === false;

function showToast(msg, icon) {
    const t = $('toast');
    if (!t) return;
    t.textContent = '';
    if (icon && window.Ico) { const w = document.createElement('span'); w.className = 'toast-ico'; w.innerHTML = Ico.html(icon, 16); t.appendChild(w); }
    t.appendChild(document.createTextNode(msg));
    t.setAttribute('aria-live', 'polite');
    t.classList.add('active');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove('active'), 2600);
}

// Basit onay penceresi (alert/confirm yerine)
function askConfirm(title, msg, onYes) {
    const wrap = document.createElement('div');
    wrap.className = 'ask-overlay';
    wrap.innerHTML = `<div class="ask-box" role="dialog" aria-modal="true">
        <h4>${esc(title)}</h4><p>${esc(msg)}</p>
        <div class="ask-actions">
            <button class="ask-no">Vazgeç</button>
            <button class="ask-yes">Evet</button>
        </div></div>`;
    document.body.appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add('active'));
    const close = () => { wrap.classList.remove('active'); setTimeout(() => wrap.remove(), 200); };
    wrap.querySelector('.ask-no').onclick = close;
    wrap.querySelector('.ask-yes').onclick = () => { close(); onYes(); };
    wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
}

// ---------- GÖRSEL MOTORU ----------
// Konuya özel Wikimedia/Unsplash kaynakları; kullanıcı fotoğrafları da korunur.
const POOL_ALIAS = { "Uzay": "Astronomi" };
const GRADIENTS = {
    "Tarih":      "linear-gradient(135deg, #2a1b14 0%, #0a0503 100%)",
    "Coğrafya":   "linear-gradient(135deg, #10252b 0%, #030a0d 100%)",
    "Astronomi":  "linear-gradient(135deg, #0d0826 0%, #010008 100%)",
    "Uzay":       "linear-gradient(135deg, #0d0826 0%, #010008 100%)",
    "Biyoloji":   "linear-gradient(135deg, #082415 0%, #010d06 100%)",
    "Sanat":      "linear-gradient(135deg, #2b1124 0%, #0c0209 100%)",
    "Edebiyat":   "linear-gradient(135deg, #241c14 0%, #0a0704 100%)",
    "Psikoloji":  "linear-gradient(135deg, #181928 0%, #05060d 100%)",
    "Felsefe":    "linear-gradient(135deg, #1a1420 0%, #060309 100%)",
    "Fizik":      "linear-gradient(135deg, #0a1a2b 0%, #02060d 100%)",
    "Kimya":      "linear-gradient(135deg, #0a2420 0%, #020d0b 100%)",
    "Matematik":  "linear-gradient(135deg, #141a2b 0%, #04060d 100%)",
    "Tıp":        "linear-gradient(135deg, #0d2233 0%, #02080d 100%)",
    "Müzik":      "linear-gradient(135deg, #22132b 0%, #08030c 100%)",
    "Vatandaşlık":"linear-gradient(135deg, #1d1410 0%, #070403 100%)",
    "Müzecilik":  "linear-gradient(135deg, #1f1a10 0%, #080603 100%)",
    "Teknoloji":  "linear-gradient(135deg, #101c26 0%, #03070a 100%)",
    "Mimari":     "linear-gradient(135deg, #1b1b1b 0%, #060606 100%)",
    "Genel":      "linear-gradient(135deg, #161616 0%, #080808 100%)"
};
const gradientFor = course => GRADIENTS[course] || GRADIENTS[POOL_ALIAS[course]] || GRADIENTS["Genel"];
function attachImageFallback(imgEl, note) {
    StudyPhotos.mount(imgEl,note,{
        lazy:imgEl.loading!=='eager',quiz:!!note.isQuiz,
        credit:imgEl.closest('.reel-item').querySelector('.photo-credit')
    });
}

// ---------- MÜZİK ----------
// Parçalar tarayıcıda (Web Audio) üretilir: internet adresi yok, telif sorunu yok, çevrimdışı çalışır.
// İlk 15 parça eski sürümle AYNI SIRADA kalır (kullanıcı gönderilerindeki musicIndex bozulmasın);
// yeni parçalar sona eklenir. Toplam 55 parça.
const SCALES = {
    major:  [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], dorian: [0, 2, 3, 5, 7, 9, 10],
    lydian: [0, 2, 4, 6, 7, 9, 11], mixo:  [0, 2, 4, 5, 7, 9, 10], phryg:  [0, 1, 3, 5, 7, 8, 10]
};
const SYNTH_ARTIST = 'Lessogro Stüdyo', SYNTH_LICENSE = 'Özgün (üretken)';
const MUSIC_LIBRARY = [
    { mood: 'calm',    style: 'pad',   title: 'Sabah Işığı',      root: 48, scale: 'major',  bpm: 68, prog: [0, 4, 5, 3], crackle: true },
    { mood: 'calm',    style: 'pad',   title: 'Eski Kütüphane',   root: 50, scale: 'dorian', bpm: 62, prog: [0, 3, 0, 4], crackle: true },
    { mood: 'calm',    style: 'pad',   title: 'Yağmurlu Pencere', root: 45, scale: 'minor',  bpm: 58, prog: [0, 5, 3, 4], crackle: true },
    { mood: 'calm',    style: 'pad',   title: 'Müze Salonu',      root: 53, scale: 'lydian', bpm: 66, prog: [0, 1, 0, 4], crackle: true },
    { mood: 'ambient', style: 'drone', title: 'Yıldız Tozu',      root: 43, scale: 'lydian', bpm: 50, prog: [0, 3, 4, 0] },
    { mood: 'ambient', style: 'drone', title: 'Derin Uzay',       root: 38, scale: 'minor',  bpm: 46, prog: [0, 5, 2, 6] },
    { mood: 'ambient', style: 'drone', title: 'Kutup Işıkları',   root: 40, scale: 'dorian', bpm: 54, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Kristal Mağara',   root: 47, scale: 'mixo',   bpm: 52, prog: [0, 6, 3, 4] },
    { mood: 'lofi',    style: 'lofi',  title: 'Gece Çalışması',   root: 48, scale: 'minor',  bpm: 78, prog: [0, 5, 2, 6], crackle: true },
    { mood: 'lofi',    style: 'lofi',  title: 'Kahve Molası',     root: 50, scale: 'dorian', bpm: 84, prog: [0, 3, 6, 3], crackle: true },
    { mood: 'lofi',    style: 'lofi',  title: 'Ders Arası',       root: 53, scale: 'major',  bpm: 88, prog: [0, 5, 3, 4], crackle: true },
    { mood: 'lofi',    style: 'lofi',  title: 'Son Tekrar',       root: 46, scale: 'minor',  bpm: 72, prog: [0, 3, 5, 4], crackle: true },
    { mood: 'chill',   style: 'arp',   title: 'Odak Akışı',       root: 52, scale: 'major',  bpm: 96, prog: [0, 4, 5, 3] },
    { mood: 'chill',   style: 'arp',   title: 'Sınav Öncesi',     root: 55, scale: 'mixo',   bpm: 100, prog: [0, 3, 4, 0] },
    { mood: 'chill',   style: 'arp',   title: 'Mola Zamanı',      root: 48, scale: 'lydian', bpm: 92, prog: [0, 1, 4, 3] },
    // ---- yeni parçalar ----
    { mood: 'calm', style: 'pad', title: 'Gün Batımı Pianosu', root: 53, scale: 'lydian', bpm: 70, prog: [0, 2, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Çay Saati', root: 48, scale: 'mixo', bpm: 62, prog: [0, 2, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Kitap Kokusu', root: 45, scale: 'mixo', bpm: 61, prog: [0, 1, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Sessiz Sokak', root: 45, scale: 'lydian', bpm: 60, prog: [0, 5, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Pencere Kenarı', root: 55, scale: 'mixo', bpm: 57, prog: [0, 5, 1, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Eski Plak', root: 55, scale: 'lydian', bpm: 61, prog: [0, 1, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Bahçe Sabahı', root: 45, scale: 'major', bpm: 58, prog: [0, 2, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Mum Işığı', root: 55, scale: 'major', bpm: 63, prog: [0, 3, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Kar Yağarken', root: 53, scale: 'major', bpm: 66, prog: [0, 1, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Akşam Çayı', root: 48, scale: 'mixo', bpm: 72, prog: [0, 3, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'ambient', style: 'drone', title: 'Gece Gökyüzü', root: 38, scale: 'dorian', bpm: 44, prog: [0, 6, 3, 4] },
    { mood: 'ambient', style: 'drone', title: 'Nebula', root: 47, scale: 'mixo', bpm: 50, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Sonsuzluk', root: 40, scale: 'lydian', bpm: 49, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Okyanus Dibi', root: 38, scale: 'phryg', bpm: 44, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Uzay İstasyonu', root: 38, scale: 'phryg', bpm: 50, prog: [0, 3, 4, 0] },
    { mood: 'ambient', style: 'drone', title: 'Aurora', root: 38, scale: 'dorian', bpm: 45, prog: [0, 6, 3, 4] },
    { mood: 'ambient', style: 'drone', title: 'Zaman Akışı', root: 38, scale: 'lydian', bpm: 47, prog: [0, 5, 2, 6] },
    { mood: 'ambient', style: 'drone', title: 'Işık Yılı', root: 45, scale: 'mixo', bpm: 55, prog: [0, 6, 3, 4] },
    { mood: 'ambient', style: 'drone', title: 'Kozmik Rüzgâr', root: 40, scale: 'mixo', bpm: 53, prog: [0, 3, 4, 0] },
    { mood: 'ambient', style: 'drone', title: 'Derin Mavi', root: 43, scale: 'dorian', bpm: 45, prog: [0, 4, 3, 5] },
    { mood: 'lofi', style: 'lofi', title: 'Sabaha Karşı', root: 46, scale: 'major', bpm: 85, prog: [0, 5, 2, 6], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Tramvay Sesi', root: 46, scale: 'dorian', bpm: 75, prog: [0, 3, 6, 3], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Yağmur ve Kahve', root: 48, scale: 'minor', bpm: 87, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Kütüphane Köşesi', root: 48, scale: 'dorian', bpm: 88, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Gece Otobüsü', root: 46, scale: 'dorian', bpm: 84, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Neon Sokak', root: 46, scale: 'mixo', bpm: 78, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Pazar Tembelliği', root: 46, scale: 'major', bpm: 81, prog: [1, 4, 0, 0], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Rafta Kalan', root: 46, scale: 'dorian', bpm: 84, prog: [0, 3, 6, 3], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Soğuk Çay', root: 53, scale: 'minor', bpm: 78, prog: [0, 3, 6, 3], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Metro Hattı', root: 50, scale: 'major', bpm: 82, prog: [0, 5, 2, 6], wave: 'triangle', crackle: true },
    { mood: 'chill', style: 'arp', title: 'Yeni Sayfa', root: 48, scale: 'dorian', bpm: 92, prog: [0, 4, 5, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Odak Modu', root: 48, scale: 'mixo', bpm: 97, prog: [0, 2, 4, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Güne Başla', root: 52, scale: 'lydian', bpm: 104, prog: [0, 1, 4, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Hafif Rüzgâr', root: 57, scale: 'dorian', bpm: 94, prog: [0, 2, 4, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Mavi Saat', root: 52, scale: 'mixo', bpm: 99, prog: [0, 3, 4, 0], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Parlak Fikir', root: 52, scale: 'mixo', bpm: 95, prog: [0, 3, 4, 0], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Son Düzlük', root: 57, scale: 'dorian', bpm: 92, prog: [0, 5, 3, 4], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Akış Hali', root: 48, scale: 'major', bpm: 93, prog: [0, 4, 5, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Temiz Zihin', root: 55, scale: 'lydian', bpm: 102, prog: [0, 3, 4, 0], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Berrak Gün', root: 55, scale: 'dorian', bpm: 105, prog: [0, 2, 4, 3], wave: 'triangle' }
].map((m, i) => Object.assign(m, { synth: true, key: 'syn' + i, seed: 7001 + i * 131, artist: SYNTH_ARTIST, license: SYNTH_LICENSE }));

// Dersin ruh hali: ana mood + yan moodlar (çeşitlilik için karışık çalınır)
const COURSE_MOOD = {
    'Tarih': ['calm', 'ambient'], 'Edebiyat': ['calm', 'lofi'], 'Felsefe': ['calm', 'ambient'], 'Sanat': ['calm', 'chill'], 'Müzecilik': ['calm', 'ambient'],
    'Astronomi': ['ambient', 'chill'], 'Uzay': ['ambient', 'chill'], 'Fizik': ['ambient', 'chill'], 'Matematik': ['chill', 'ambient'],
    'Coğrafya': ['chill', 'ambient'], 'Teknoloji': ['chill', 'lofi'], 'Mimari': ['calm', 'chill'], 'Müzik': ['calm', 'chill'],
    'Biyoloji': ['lofi', 'chill'], 'Kimya': ['lofi', 'chill'], 'Tıp': ['lofi', 'calm'], 'Psikoloji': ['lofi', 'calm'], 'Vatandaşlık': ['lofi', 'chill']
};

// Son çalınan parçalar: aynı parça (veya son 6 parçadan biri) tekrar gelmesin.
const recentTracks = [];
const RECENT_MAX = 6;
let trackCounter = 0;
function rememberTrack(t) {
    recentTracks.push(t.key);
    while (recentTracks.length > RECENT_MAX) recentTracks.shift();
}
// Her KART için bir kez seçilir ve karta yazılır (note.trackKey). Böylece kart geri gelince aynı parça çalar,
// ama yeni bir karta geçince HER ZAMAN farklı parça seçilir.
function pickTrack(course, seed) {
    const moods = COURSE_MOOD[course] || ['chill', 'lofi'];
    // %70 ana mood, %30 yan mood
    const n = Math.abs(Number(seed) || 0) + (++trackCounter) * 7919;
    let h = Math.imul(n ^ (n >>> 5), 2654435761) >>> 0;
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    const mood = ((h & 0xff) / 255 < 0.7) ? moods[0] : (moods[1] || moods[0]);
    let list = MUSIC_LIBRARY.filter(m => m.mood === mood && !recentTracks.includes(m.key));
    if (!list.length) list = MUSIC_LIBRARY.filter(m => !recentTracks.includes(m.key));
    if (!list.length) list = MUSIC_LIBRARY;
    const t = list[(h >>> 8) % list.length];
    rememberTrack(t);
    return t;
}

// ---------- Veri & Durum ----------
const DB_KEY = 'Lessogro_DB_v3', LIKES_KEY = 'Lessogro_Likes_v3', SAVES_KEY = 'Lessogro_Saves_v3';
const USERS_KEY = 'Lessogro_Users_v3', STREAK_KEY = 'Lessogro_Streak_v3', SESSION_KEY = 'lessogroSession';
const QUIZ_KEY = 'Lessogro_Quiz_v3';
const DATA_VERSION = (typeof FACTS_VERSION !== 'undefined' ? FACTS_VERSION : 3);
const MAX_REELS = 12;
const STREAK_GOAL = 5;

let registeredUsers = load(USERS_KEY, []);
let currentUser = StudyStorage.getItem(SESSION_KEY);
// Her hesabın beğeni / kayıt / seri / test verisi KENDİ anahtarında tutulur (anahtar::kullanici)
const userKey = k => k + '::' + currentUser;
const loadUser = (k, fb) => currentUser ? load(userKey(k), fb) : fb;
const saveUser = (k, v) => currentUser ? store(userKey(k), v) : true;
let likedNoteIds = [];
let savedNoteIds = [];
let isLoginMode = false;
let cloudNeedsUsername = false;
let currentCommentNoteId = null;
let currentCategory = 'all';
let renderedNotes = {};
let uidCounter = 0;
let modalUid = null;
let cardCounter = 0;
let activeUid = null;

// ---------- Veritabanı: sürümleme + kalıcı kimlikler ----------
let defaultComments = new Map();
function buildDatabase() {
    const source = StudyBank.facts;
    const compliments = [
        "Sınavda kesin çıkar, kaydettim.", "Gerçekten harika bir bilgi.", "Bunu bilmiyordum, aydınlandım!",
        "Daha fazla içerik gelsin lütfen.", "Kpss için çok iyi not.", "Efsane bir detaymış.",
        "Hemen favorilere ekledim.", "Bugün de yeni bir şey öğrendik."
    ];
    return source.map((base, i) => ({
        id: base.id,                       // KALICI kimlik: beğeni/kayıt verisi güncellemede kaybolmaz
        contentKey: base.key, topic: base.topic, visual: base.visual, source: base.source || null,
        bg: base.bg, originalUrl: base.originalUrl || null, videoUrl: base.videoUrl || null,
        course: base.course,
        text: base.text,
        author: base.author,
        img: base.img || null,
        gradient: gradientFor(base.course),
        audioSeed: base.id,
        fakeLikes: ((10000 + i) * 2654435761) % 9500 + 50,   // sabit (her açılışta değişmez)
        comments: (i % 5 === 3) ? [{ user: 'user_' + ((i * 7919) % 9999), text: compliments[i % compliments.length] }] : []
    }));
}

// Hazır ders metinleri, URL'ler ve şemalar JS dosyalarında durur; localStorage'a kopyalanmaz.
// Aynı anahtardaki eski büyük kayıt küçük kayıtla değiştirilir: çift kopya/quota gerektirmez.
function compactDatabase(items) {
    const posts=items.filter(n=>n && n.id>1e11);
    const comments={};
    for(const note of items) {
        if(!defaultComments.has(note.id) || !Array.isArray(note.comments))continue;
        if(JSON.stringify(note.comments)!==defaultComments.get(note.id))comments[note.id]=note.comments;
    }
    return {format:'user-data-v1',v:DATA_VERSION,posts,comments};
}
function loadDatabase() {
    const raw=load(DB_KEY,null),fresh=buildDatabase();
    defaultComments=new Map(fresh.map(n=>[n.id,JSON.stringify(n.comments)]));
    const old=Array.isArray(raw?.items)?raw.items:Array.isArray(raw)?raw:[];
    const compact=raw?.format==='user-data-v1';
    const posts=(compact && Array.isArray(raw.posts)?raw.posts:old.filter(n=>n && n.id>1e11));
    const comments=compact && raw.comments && typeof raw.comments==='object'?raw.comments:{};
    if(!compact)for(const note of old)if(note && Array.isArray(note.comments))comments[note.id]=note.comments;
    for(const note of fresh)if(Array.isArray(comments[note.id]))note.comments=comments[note.id];
    const merged=fresh.concat(posts);
    if(raw && !compact)store(DB_KEY,compactDatabase(merged));
    return merged;
}
let notesDatabase = loadDatabase();
const saveDB = (notify=true) => {
    const saved=store(DB_KEY,compactDatabase(notesDatabase));
    if(!saved && notify)showToast(StudyStorage.issue==='quota'
        ? 'Tarayıcının site kayıt sınırına ulaşıldı. Bu değişiklik yalnız bu oturumda tutuluyor.'
        : 'Tarayıcı kalıcı kayda izin vermiyor. Bu değişiklik yalnız bu oturumda tutuluyor.');
    return saved;
};

// ---------- Günlük seri (yerel saat dilimine göre) ----------
const dateStr = (d = new Date()) => {
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;   // UTC değil, YEREL gün
};
const newStreak = () => ({ count: 1, lastDate: '', viewed: [], day: dateStr() });
function normStreak(x) {
    const st = (x && typeof x === 'object') ? x : {};
    if (typeof st.count !== 'number') st.count = 1;
    if (typeof st.lastDate !== 'string') st.lastDate = '';
    if (!Array.isArray(st.viewed)) st.viewed = [];
    st.day = st.day || dateStr();
    return st;
}
let streak = newStreak();

function refreshStreakUI() {
    if ($('streak-count')) $('streak-count').textContent = streak.count;
    if ($('stat-streak')) $('stat-streak').innerHTML = Ico.html('flame', 20, 'ico-flame') + '<span>' + streak.count + '</span>';
}

// Sadece GERÇEKTEN görüntülenen kart sayılır (sekme/filtre değişimi saymaz)
function markCardViewed(noteId) {
    const today = dateStr();
    const yesterday = dateStr(new Date(Date.now() - 86400000));
    if (streak.day !== today) {
        streak.day = today;
        streak.viewed = [];
        if (streak.lastDate && streak.lastDate !== yesterday) streak.count = 0;  // araya gün girdi
    }
    if (streak.viewed.includes(noteId)) return;
    streak.viewed.push(noteId);

    if (streak.viewed.length >= STREAK_GOAL && streak.lastDate !== today) {
        streak.count = (streak.lastDate === yesterday) ? streak.count + 1 : 1;
        streak.lastDate = today;
        showToast(`Günlük serin arttı: ${streak.count} gün!`, 'flame');
    }
    saveUser(STREAK_KEY, streak);
    refreshStreakUI();
}

// ---------- Filtreleme / akış ----------
// Konu geçmişi StudyBank tarafından hesap bazında, yenilemeler arasında tutulur.

function getFilteredPool() {
    if (currentCategory === 'all') return notesDatabase;
    const c = currentCategory.toLowerCase();
    return notesDatabase.filter(n => (n.course || '').toLowerCase() === c);
}

function nextOrderedNote(pool) {
    return StudyBank.take('feed', pool, 1, currentUser)[0];
}

function getNextNote() {
    cardCounter++;
    if (cardCounter % 6 === 0) {
        const q = nextQuizNote();
        if (q) return q;                       // seçili derse ait test yoksa normal karta devam
    }
    const pool = getFilteredPool();
    if (!pool.length) return { id: -1, isEmpty: true, course: currentCategory, gradient: gradientFor(currentCategory) };
    const note = nextOrderedNote(pool);
    note.gradient = note.gradient || gradientFor(note.course);
    return note;
}

// ---------- Quiz ----------
// Bilgi havuzundaki her konu, hızlı testte aynı kimliği taşır.
const quizPool = StudyBank.facts.filter(StudyBank.valid);
let quizQueue = [];
const newQuizStats = () => ({ correct:0, wrong:0, answered:[] });
let quizStats = newQuizStats();
let lastQuizAns = null, lastQuizCourse = null, quizTruthRun = 0;
function nextQuizNote() {
    const eligible = quizPool.filter(f => currentCategory === 'all' || f.course.toLocaleLowerCase('tr') === currentCategory.toLocaleLowerCase('tr'));
    const f = StudyBank.take('feed', eligible, 1, currentUser)[0];
    if (!f) return null;
    let correct = Math.random() < .5;
    if (quizTruthRun >= 3 && correct === lastQuizAns) correct = !correct;
    const at = StudyBank.locate(f.text, f.blank);
    const wrong = f.wrong[Math.floor(Math.random() * 3)];
    const question = correct ? f.text : f.text.slice(0,at) + wrong + f.text.slice(at + f.blank.length);
    quizTruthRun = correct === lastQuizAns ? quizTruthRun + 1 : 1;
    lastQuizAns = correct; lastQuizCourse = f.course;
    return {
        id:99000 + (++uidCounter), isQuiz:true, contentKey:f.key, visual:f.visual,
        originalUrl:f.originalUrl || null, source:f.source || null,
        course:f.course, question, correct, explanation:f.text,
        gradient:gradientFor(f.course), img:null
    };
}

// ---------- Ses motoru ----------
// Üretken müzik motoru (Web Audio): FM elektrik piyano, detune'lu pad, sentetik reverb (konvolüsyon),
// kaset doygunluğu, gerçekçi lo-fi davul ve motif tabanlı melodi. Her parça 8 ölçülük bir "form" döngüsüdür.
const Synth = (function () {
    let ctx = null, master = null, fxIn = null, revSend = null, noiseBuf = null;
    let timer = null, cur = null, tb = null, step = 0, nextT = 0, rnd = null, motif = null;
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);
    const mulberry = a => () => {
        a |= 0; a = a + 0x6D2B79F5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };

    // Tanh tabanlı yumuşak doygunluk (kaset sıcaklığı)
    function satCurve(amount) {
        const n = 1024, c = new Float32Array(n);
        for (let i = 0; i < n; i++) { const x = i * 2 / n - 1; c[i] = Math.tanh(x * amount) / Math.tanh(amount); }
        return c;
    }
    // Üretilmiş oda yankısı: üstel sönümlü, yüksek frekansı zamanla kararan stereo gürültü
    function makeImpulse(seconds, decay) {
        const len = Math.floor(ctx.sampleRate * seconds);
        const buf = ctx.createBuffer(2, len, ctx.sampleRate);
        for (let ch = 0; ch < 2; ch++) {
            const d = buf.getChannelData(ch);
            let lp = 0;
            for (let i = 0; i < len; i++) {
                const t = i / len;
                const env = Math.pow(1 - t, decay);
                const k = 0.15 + 0.8 * (1 - t);            // zamanla kararan ton
                lp += (Math.random() * 2 - 1 - lp) * k;
                d[i] = lp * env;
            }
        }
        return buf;
    }

    function ensure() {
        if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(() => { }); return true; }
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        try { ctx = new AC(); } catch (e) { return false; }

        master = ctx.createGain(); master.gain.value = 0.72;
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -18; comp.knee.value = 24; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.25;
        const sat = ctx.createWaveShaper(); sat.curve = satCurve(1.6); sat.oversample = '2x';
        const tone = ctx.createBiquadFilter(); tone.type = 'highshelf'; tone.frequency.value = 6500; tone.gain.value = -5;   // kaset: tizliği yumuşat
        const lowcut = ctx.createBiquadFilter(); lowcut.type = 'highpass'; lowcut.frequency.value = 28;

        fxIn = ctx.createGain();                                   // kuru sinyal girişi
        revSend = ctx.createGain(); revSend.gain.value = 0.34;    // yankı gönderimi
        const conv = ctx.createConvolver(); conv.buffer = makeImpulse(2.6, 2.4);
        const revRet = ctx.createGain(); revRet.gain.value = 0.9;
        const dly = ctx.createDelay(1.0); dly.delayTime.value = 0.375;
        const dfb = ctx.createGain(); dfb.gain.value = 0.28;
        const dlp = ctx.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 2200;
        const dwet = ctx.createGain(); dwet.gain.value = 0.18;

        fxIn.connect(master);
        fxIn.connect(revSend); revSend.connect(conv); conv.connect(revRet); revRet.connect(master);
        fxIn.connect(dly); dly.connect(dlp); dlp.connect(dfb); dfb.connect(dly); dlp.connect(dwet); dwet.connect(master);
        master.connect(sat); sat.connect(tone); tone.connect(lowcut); lowcut.connect(comp); comp.connect(ctx.destination);

        noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        if (ctx.state === 'suspended') ctx.resume().catch(() => { });
        return true;
    }

    // --- enstrümanlar ---
    function env(g, t, a, peak, dur, floor) {
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(peak, t + a);
        g.gain.exponentialRampToValueAtTime(floor || 0.0001, t + dur);
    }
    // FM elektrik piyano (Rhodes benzeri): taşıyıcı + 14x modülatör çan sesi + hafif tremolo
    function epiano(f, t, dur, vol, bright) {
        const car = ctx.createOscillator(), mod = ctx.createOscillator();
        const mg = ctx.createGain(), g = ctx.createGain(), bell = ctx.createOscillator(), bg = ctx.createGain();
        car.type = 'sine'; car.frequency.value = f;
        mod.type = 'sine'; mod.frequency.value = f * (bright > 0.5 ? 14 : 1);
        const idx = f * (bright > 0.5 ? 0.55 : 1.4);
        mg.gain.setValueAtTime(idx, t); mg.gain.exponentialRampToValueAtTime(Math.max(1, idx * 0.04), t + dur * 0.5);
        mod.connect(mg); mg.connect(car.frequency);
        bell.type = 'sine'; bell.frequency.value = f * 4;     // tını: ince "tine"
        bg.gain.setValueAtTime(vol * 0.18, t); bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
        bell.connect(bg); bg.connect(g);
        env(g, t, 0.006, vol, dur);
        car.connect(g); g.connect(tb);
        car.start(t); mod.start(t); bell.start(t);
        car.stop(t + dur + 0.05); mod.stop(t + dur + 0.05); bell.stop(t + 0.4);
    }
    // Yumuşak "koro" pad: 3 detune'lu testere → LFO'lu alçak geçiren filtre
    function lushPad(f, t, dur, vol, cutoff) {
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.6;
        lp.frequency.setValueAtTime(cutoff * 0.5, t);
        lp.frequency.linearRampToValueAtTime(cutoff, t + dur * 0.5);
        lp.frequency.linearRampToValueAtTime(cutoff * 0.6, t + dur);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol, t + Math.min(2.2, dur * 0.45));
        g.gain.linearRampToValueAtTime(0.0001, t + dur);
        lp.connect(g); g.connect(tb);
        [-9, 0, 9].forEach((dt, i) => {
            const o = ctx.createOscillator();
            o.type = i === 1 ? 'triangle' : 'sawtooth'; o.frequency.value = f; o.detune.value = dt;
            o.connect(lp); o.start(t); o.stop(t + dur + 0.05);
        });
    }
    // Yuvarlak bas (sinüs + hafif ikinci harmonik)
    function bass(f, t, dur, vol) {
        const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
        o.type = 'sine'; o.frequency.value = f; o2.type = 'triangle'; o2.frequency.value = f * 2;
        lp.type = 'lowpass'; lp.frequency.value = 420;
        env(g, t, 0.012, vol, dur);
        o.connect(g); o2.connect(lp); lp.connect(g); g.connect(tb);
        o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
    }
    // Yumuşak çalgı (flüt/celesta benzeri) melodi sesi
    function lead(f, t, dur, vol, type) {
        const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
        o.type = type || 'triangle'; o.frequency.value = f;
        const vib = ctx.createOscillator(), vg = ctx.createGain();
        vib.frequency.value = 5.2; vg.gain.value = f * 0.004; vib.connect(vg); vg.connect(o.frequency);
        lp.type = 'lowpass'; lp.frequency.value = 3200;
        env(g, t, 0.03, vol, dur);
        o.connect(lp); lp.connect(g); g.connect(tb);
        o.start(t); vib.start(t); o.stop(t + dur + 0.05); vib.stop(t + dur + 0.05);
    }
    function kick(t, vol) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
        o.connect(g); g.connect(tb); o.start(t); o.stop(t + 0.4);
    }
    function snare(t, vol) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1900; bp.Q.value = 0.8;
        const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        src.connect(bp); bp.connect(g); g.connect(tb); src.start(t, Math.random() * 1.2); src.stop(t + 0.22);
        const o = ctx.createOscillator(), og = ctx.createGain();       // gövde
        o.type = 'triangle'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.08);
        og.gain.setValueAtTime(vol * 0.5, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
        o.connect(og); og.connect(tb); o.start(t); o.stop(t + 0.14);
    }
    function hat(t, vol, open) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7200;
        const g = ctx.createGain(); const d = open ? 0.22 : 0.045;
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        src.connect(hp); hp.connect(g); g.connect(tb); src.start(t, Math.random() * 1.5); src.stop(t + d + 0.02);
    }
    // Kaset/vinil çıtırtısı (çok kısık, sürekli değil → doğal his)
    function crackle(t) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3500;
        const g = ctx.createGain(); g.gain.setValueAtTime(0.012 + rnd() * 0.012, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.012);
        src.connect(hp); hp.connect(g); g.connect(tb); src.start(t, Math.random() * 1.8); src.stop(t + 0.02);
    }

    // --- müzik teorisi ---
    function noteOf(tr, deg) {
        const sc = SCALES[tr.scale], n = sc.length;
        return tr.root + sc[((deg % n) + n) % n] + 12 * Math.floor(deg / n);
    }
    // Çekici (tekrar eden) melodi motifi: parça başına bir kez üretilir, 4 ölçüde varyasyonla döner
    function makeMotif() {
        const len = 8, m = [];
        let d = [0, 2, 4, 1][Math.floor(rnd() * 4)];
        for (let i = 0; i < len; i++) {
            if (rnd() < 0.45) { m.push(null); continue; }       // nefes payı
            d += [-2, -1, -1, 0, 1, 1, 2][Math.floor(rnd() * 7)];
            d = Math.max(-2, Math.min(7, d));
            m.push(d);
        }
        return m;
    }

    const STEPS_PER_BAR = 16;                                   // 16'lık nota ızgarası (daha doğal ritim)
    function playStep(tr, s, t) {
        const sd = 60 / tr.bpm / 4;                              // 16'lık nota süresi
        const barDur = sd * STEPS_PER_BAR;
        const bar = Math.floor(s / STEPS_PER_BAR), bs = s % STEPS_PER_BAR;
        const ci = bar % tr.prog.length, deg = tr.prog[ci];
        const section = Math.floor(bar / tr.prog.length) % 2;    // 0: ana bölüm, 1: açılım (daha dolgun)
        const chord = [0, 2, 4, 6].map(k => noteOf(tr, deg + k));
        const r = rnd();

        // Kaset çıtırtısı + rastgele hafif zamanlama sapması (insan hissi)
        if (tr.crackle && r < 0.07) crackle(t + rnd() * sd);
        const human = (rnd() - 0.5) * sd * 0.18;

        if (tr.style === 'pad') {
            if (bs === 0) {
                chord.slice(0, 4).forEach((m, i) => lushPad(hz(m), t + i * 0.04, barDur * 1.15, 0.05, 1500));
                bass(hz(noteOf(tr, deg) - 12), t, barDur * 0.95, 0.20);
            }
            // sakin piyano arpeji
            const pat = [0, 2, 1, 3, 2, 1, 3, 2];
            if (bs % 2 === 0 && (bs % 4 === 0 || r < 0.55)) {
                epiano(hz(chord[pat[(bs / 2) % 8]] + 12), t + human, sd * 6, 0.075, 0);
            }
            if (section === 1 && bs % 8 === 4 && motif[(bs >> 1) % 8] != null) lead(hz(noteOf(tr, deg + motif[(bs >> 1) % 8] + 7)), t, sd * 5, 0.045, 'sine');
        } else if (tr.style === 'drone') {
            if (bs === 0) {
                [noteOf(tr, deg), noteOf(tr, deg + 4), noteOf(tr, deg + 7)].forEach((m, i) => lushPad(hz(m - (i === 0 ? 12 : 0)), t + i * 0.1, barDur * 1.5, 0.045, 900 + i * 400));
                lushPad(hz(noteOf(tr, deg + 2) + 12), t + 0.3, barDur * 1.5, 0.018, 2200);
            }
            // seyrek, uzun yankılı "çan" notaları
            if (bs % 4 === 2 && r < 0.3) epiano(hz(noteOf(tr, deg + [0, 2, 4, 6, 7, 9][Math.floor(rnd() * 6)] + 14)), t, 3.4, 0.06, 1);
            if (bs === 8 && section === 1) bass(hz(noteOf(tr, deg) - 12), t, barDur * 0.5, 0.12);
        } else if (tr.style === 'lofi') {
            const sw = (bs % 2 === 1) ? sd * 0.28 : 0;           // swing
            const tt = t + sw + human;
            // akor vuruşları: sinkoplu "Rhodes" komp
            if (bs === 0 || bs === 6 || (bs === 10 && r < 0.7) || (bs === 14 && r < 0.25)) {
                chord.forEach((m, i) => epiano(hz(m), tt + i * 0.014, sd * (bs === 0 ? 7 : 3.4), 0.062, 0));
            }
            // bas hattı
            if (bs === 0 || bs === 10 || (bs === 7 && r < 0.4)) bass(hz(noteOf(tr, deg) - 12 + (bs === 7 ? 7 : 0)), tt, sd * 4, 0.24);
            // davul: kick - snare - hat
            if (bs === 0 || bs === 10 || (bs === 7 && r < 0.3) || (bs === 14 && r < 0.2)) kick(tt, 0.3);
            if (bs === 4 || bs === 12) snare(tt, 0.15);
            if (bs % 2 === 0) hat(tt, bs % 4 === 0 ? 0.05 : 0.028, false);
            if (bs === 14 && r < 0.4) hat(tt, 0.04, true);
            // melodi motifi (2. bölümde)
            const mv = motif[(bs >> 1) % 8];
            if (bs % 2 === 0 && mv != null && (section === 1 || bar % 4 >= 2)) lead(hz(noteOf(tr, deg + mv + 7)), tt, sd * 3.2, 0.05, 'triangle');
        } else {   // arp — canlı, parlak
            const pat = [0, 1, 2, 3, 2, 1, 2, 3];
            const m = chord[pat[(bs >> 1) % 8]] + ((bs >> 1) % 8 === 4 ? 12 : 0);
            if (bs % 2 === 0) epiano(hz(m + 12), t + human, sd * 4, 0.07, 1);
            if (bs === 0) { bass(hz(noteOf(tr, deg) - 12), t, barDur * 0.45, 0.22); lushPad(hz(chord[1]), t, barDur * 1.1, 0.03, 1800); }
            if (bs === 8) bass(hz(noteOf(tr, deg + 4) - 12), t, barDur * 0.4, 0.16);
            if (bs % 8 === 0) kick(t, 0.2);
            if (bs % 4 === 2) hat(t, 0.026, false);
            if (bs === 12 && section === 1) snare(t, 0.12);
            const mv = motif[(bs >> 1) % 8];
            if (bs % 2 === 0 && mv != null && section === 1) lead(hz(noteOf(tr, deg + mv + 14)), t, sd * 3, 0.04, 'sine');
        }
    }

    function schedule() {
        if (!cur || !ctx) return;
        if (nextT < ctx.currentTime - 0.3) nextT = ctx.currentTime + 0.05;
        while (nextT < ctx.currentTime + 0.4) {
            playStep(cur, step, nextT);
            nextT += 60 / cur.bpm / 4;
            step++;
        }
    }

    function killBus(bus, fade) {
        if (!bus) return;
        const f = fade || 0.35;
        try { bus.gain.cancelScheduledValues(ctx.currentTime); bus.gain.setValueAtTime(bus.gain.value, ctx.currentTime); bus.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + f); } catch (e) { }
        setTimeout(() => { try { bus.disconnect(); } catch (e) { } }, f * 1000 + 900);
    }

    return {
        // Yeni parça: eskisi yumuşakça kaybolur (crossfade), yenisi hemen girer → her kartta müzik yenilenir.
        play(track) {
            if (!ensure()) return false;
            if (timer) { clearInterval(timer); timer = null; }
            if (tb) killBus(tb, 0.45);
            cur = track; step = 0;
            rnd = mulberry((track.seed || 1) + (track.variant || 0));
            motif = makeMotif();
            tb = ctx.createGain(); tb.gain.setValueAtTime(0.0001, ctx.currentTime);
            tb.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.9);
            tb.connect(fxIn);
            nextT = ctx.currentTime + 0.08;
            schedule();
            timer = setInterval(schedule, 40);
            return true;
        },
        stop() {
            if (timer) { clearInterval(timer); timer = null; }
            if (tb && ctx) killBus(tb, 0.25);
            tb = null; cur = null;
        },
        playing() { return !!timer; },
        _tick() { schedule(); }      // test/ön-izleme için
    };
})();

const player = new Audio();      // sadece kullanıcının yüklediği kendi ses dosyaları için
player.loop = true;
player.volume = 0.5;
player.preload = 'none';
let isMuted = !(window.StudyPreferences?.get().effects ?? false);
let currentAudioKey = '';
// İlk boyamada uygulanan tercih, klasik betiğin lexical ses durumuna bağlanır.
window.addEventListener('lessogro:preferences-changed', event => {
    const effects = event.detail?.effects;
    if (typeof effects !== 'boolean' || isMuted === !effects) return;
    isMuted = !effects;
    if (!effects) {
        document.querySelectorAll('.quiz-fx').forEach(element => element.remove());
        document.querySelectorAll('.animate-big-heart, .quiz-shake-ok, .quiz-shake-bad').forEach(element => {
            element.classList.remove('animate-big-heart', 'quiz-shake-ok', 'quiz-shake-bad');
        });
    }
    window.dispatchEvent(new Event('lessogro:effects-changed'));
});

const audioIsPlaying = () => Synth.playing() || !player.paused;
function pauseAudio() { player.pause(); Synth.stop(); }
function mainFlowAudioAllowed() {
    return !!$('reels-page')?.classList.contains('active') && !$('single-note-modal')?.classList.contains('active')
        && !window.LessogroPasswordReset?.isOpen() && !window.SupabaseLeague?.passwordRecoveryState?.()?.pending
        && (!$('setup-page') || $('setup-page').style.display === 'none');
}
function startAudio(track) {
    if (!mainFlowAudioAllowed()) { pauseAudio(); return; }
    // v24: müzik tercihi efektlerden bağımsızdır; iki müzik motoru üst üste çalmaz.
    if (window.LessogroAudio?.managesMusic) { pauseAudio(); return; }
    if (track.synth) {
        player.pause();
        Synth.play(track);
    } else {
        Synth.stop();
        if (player.dataset.k !== track.key) { player.src = track.url; player.dataset.k = track.key; player.load(); }
        player.play().catch(() => { });
    }
}
function setAudio(track) {
    if (!track) return;
    if (track.key !== currentAudioKey) {
        currentAudioKey = track.key;
        if (!isMuted) startAudio(track);
    } else if (!isMuted && !audioIsPlaying()) {
        startAudio(track);
    }
}
// Kullanıcının kendi dosyası çalmazsa kartın ders parçasına dön (hata olursa hepsi aynı parçaya düşmez)
player.addEventListener('error', () => {
    if (!mainFlowAudioAllowed()) { pauseAudio(); return; }
    if (!player.dataset.k) return;
    const n = activeUid ? renderedNotes[activeUid] : null;
    if (n && !n.isQuiz) { n.customAudio = null; const t = currentTrack(n); player.dataset.k = ''; currentAudioKey = t.key; if (!isMuted) startAudio(t); }
    if (!isMuted) showToast('Ses dosyası çalınamadı, ders müziği açıldı.');
});

function currentTrack(note) {
    if (!note || note.isQuiz || note.isEmpty) return null;
    if (note.customAudio) return { key: 'custom:' + note.id, title: 'Kendi parçan', artist: 'Yüklenen dosya', license: 'Sana ait', url: note.customAudio };
    if (typeof note.musicIndex === 'number' && MUSIC_LIBRARY[note.musicIndex]) return MUSIC_LIBRARY[note.musicIndex];
    // Her kartın parçası ilk görüntülenişte seçilir ve o kartta saklanır (geri dönünce aynı parça);
    // yeni karta geçince daima farklı bir parça seçilir.
    if (!note._track || !MUSIC_LIBRARY.find(m => m.key === note._track.key)) note._track = pickTrack(note.course, note.audioSeed);
    return note._track;
}

function playActive() {
    if (!mainFlowAudioAllowed()) { pauseAudio(); return; }
    const note = activeUid ? renderedNotes[activeUid] : null;
    if (!note || note.isQuiz) return;
    const el = reelsContainer.querySelector('[data-id="' + activeUid + '"]');
    if (el && el.classList.contains('paused')) return;      // kullanıcı duraklattıysa çalma
    const t = currentTrack(note);
    if (t) setAudio(t);
}

function toggleMute() {
    // Eski çağıranlar korunur; efekt tercihi yalnız ayarlardan gösterilir.
    if (window.StudyPreferences) return window.StudyPreferences.setEffects(isMuted);
    isMuted = !isMuted;
    window.dispatchEvent(new Event('lessogro:effects-changed'));
}

// Ana akıştaki kartın orijinal fact kimliği ve ziyaret varyasyonu birlikte seslenir.
const soundFactsByKey = new Map(StudyBank.facts.map(fact => [fact.key, fact]));
let lastSelectedReelUid = null;
function stopFlowAudio() {
    window.LessogroAudio?.setFlowActive(false);
    pauseAudio(); currentAudioKey = ''; lastSelectedReelUid = null;
}
function selectNoteAudio(note, element, restart = false) {
    if (!mainFlowAudioAllowed()) { stopFlowAudio(); return; }
    if (!window.LessogroAudio) return;
    const fact = note?.isEmpty ? null : soundFactsByKey.get(note?.contentKey) || note;
    window.LessogroAudio.setFact(fact, { restart });
    window.LessogroAudio.setMediaPaused(!!element?.classList.contains('paused'));
    window.LessogroAudio.setFlowActive(true);
}
function selectVisibleReel() {
    if (!mainFlowAudioAllowed()) { stopFlowAudio(); return; }
    if (document.hidden) return;
    const bounds = reelsContainer.getBoundingClientRect();
    const top = Math.max(0, bounds.top), bottom = Math.min(window.innerHeight, bounds.bottom);
    if (bottom <= top) { stopFlowAudio(); return; }
    let winner = null, largest = 0, nearest = Infinity;
    const centre = (top + bottom) / 2;
    for (const element of reelsContainer.children) {
        const rect = element.getBoundingClientRect();
        const pixels = Math.max(0, Math.min(bottom, rect.bottom) - Math.max(top, rect.top));
        const distance = Math.abs((rect.top + rect.bottom) / 2 - centre);
        if (!pixels) element.classList.remove('paused');
        const tied = Math.abs(pixels - largest) < .5;
        if (pixels > largest + .5 || (pixels > 0 && tied && (distance < nearest - .5 || element.dataset.id === activeUid))) {
            winner = element; largest = pixels; nearest = distance;
        }
    }
    if (!winner) { stopFlowAudio(); return; }
    for (const element of reelsContainer.children) element.classList.toggle('active-reel', element === winner);
    const uid = winner.dataset.id, changed = uid !== lastSelectedReelUid;
    lastSelectedReelUid = uid;
    activeUid = uid;
    const note = renderedNotes[uid]; if (!note) { stopFlowAudio(); return; }
    selectNoteAudio(note, winner, changed); // Aynı kartın IO tekrarları yeni parça başlatmaz.
    if (changed) {
        if (!note.isQuiz && !note.isEmpty) markCardViewed(note.id);
        if (!isMuted) { if (note.isQuiz || note.isEmpty) { pauseAudio(); currentAudioKey = ''; } else playActive(); }
        ensureUpcomingReels(winner);
        preloadNextImage(winner);
    }
}
function syncVisibleAudio() {
    if (mainFlowAudioAllowed()) selectVisibleReel();
    else stopFlowAudio();
}
// IO çıktısı sırasına göre birden fazla kart seçmek yerine tek görünür kazanan kullanılır.
const reelObserver = new IntersectionObserver(() => selectVisibleReel(), { threshold:[0, .25, .5, .6, .75, 1] });

// ---------- Reels ----------
const reelsContainer = $('reels-container');
reelsContainer.style.overflowAnchor = 'none';

const svgHeart = filled => `<svg viewBox="0 0 24 24" width="28" height="28" fill="${filled ? '#E1306C' : 'none'}" stroke="${filled ? '#E1306C' : 'white'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
const svgBookmark = filled => `<svg viewBox="0 0 24 24" width="28" height="28" fill="${filled ? 'white' : 'none'}" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>`;
const svgComment = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`;
const svgShare = `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>`;

function preloadNextImage(el) {
    if(!el || document.hidden || navigator.connection?.saveData)return;
    if(window.StudyMedia?.prefetchNext) { window.StudyMedia.prefetchNext(el); return; }
    // Gelecek beş kartın hem kaynak adresi hem gerçek resmi önceden hazırlanır.
    let next=el.nextElementSibling;
    for(let count=0;next && count<5;count++,next=next.nextElementSibling)StudyPhotos.warm(next);
}

function createReelElement(note, targetContainer = reelsContainer, isModal = false) {
    if (!note) return;
    const uid = (isModal ? 'modal_' : 'id_') + (++uidCounter);
    renderedNotes[uid] = note;
    if (isModal) modalUid = uid;

    const reel = document.createElement('div');
    reel.className = 'reel-item' + (note.isQuiz ? ' quiz-reel' : '') + (note.isEmpty ? ' empty-reel' : '');
    reel.dataset.id = uid;
    reel.dataset.dbId = note.id;
    reel.style.background = note.gradient || gradientFor(note.course);
    if (isModal) reel.classList.add('active-reel');

    // --- BOŞ DERS KARTI (filtrede içerik yoksa: alakasız içerik göstermek yerine bilgilendir) ---
    if (note.isEmpty) {
        reel.innerHTML = `
            <div class="reel-overlay"></div>
            <div class="quiz-card">
                <span class="quiz-badge">${esc(note.course)}</span>
                <div class="quiz-question">Bu derste henüz içerik yok.</div>
                <p class="empty-note">Yakında bu derse ait bilgi kartları eklenecek. Şimdilik “Tümü” sekmesinden devam edebilirsin.</p>
            </div>`;
        targetContainer.appendChild(reel);
        if (!isModal) reelObserver.observe(reel);
        return;
    }

    // --- QUIZ KARTI ---
    if (note.isQuiz) {
        reel.innerHTML = `
            <img class="bg-media" alt="" loading="lazy" decoding="async" hidden>
            <div class="reel-overlay"></div>
            <div class="quiz-card">
                <span class="quiz-badge">${Ico.html('bolt', 13, 'ico-inline')} Hızlı Test · ${esc(note.course)}</span>
                <div class="quiz-question">${esc(note.question)}</div>
                <div class="quiz-options">
                    <button class="quiz-opt-btn" onclick="answerQuiz(this, '${uid}', true)">${Ico.html('checkc', 20)} Doğru</button>
                    <button class="quiz-opt-btn" onclick="answerQuiz(this, '${uid}', false)">${Ico.html('xc', 20)} Yanlış</button>
                </div>
                <div class="quiz-feedback" id="feedback_${uid}" style="display:none;"></div>
                <div class="photo-credit quiz-photo-credit"></div>
            </div>`;
        attachImageFallback(reel.querySelector('.bg-media'), note);
        targetContainer.appendChild(reel);
        if (!isModal) reelObserver.observe(reel);
        return;
    }

    // --- NORMAL BİLGİ KARTI ---
    const isLiked = likedNoteIds.includes(note.id);
    const isSaved = savedNoteIds.includes(note.id);
    const commentCount = note.comments ? note.comments.length : 0;
    const likeFn = isModal ? 'toggleModalLike' : 'toggleLike';
    const saveFn = isModal ? 'toggleModalSave' : 'toggleSave';
    const track = currentTrack(note);
    const isFirst = targetContainer === reelsContainer && targetContainer.children.length < 2;

    // Dokunma: tek dokunuş = duraklat/devam et, çift dokunuş = beğen (Instagram gibi)
    let lastTap = 0, tapTimer = null, downX = 0, downY = 0;
    reel.addEventListener('pointerdown', e => { downX = e.clientX; downY = e.clientY; });
    reel.addEventListener('pointerup', e => {
        if (e.target.closest('.actions, button, a, .media-attribution')) return;
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 12) return;   // sürükleme dokunuş sayılmaz
        const now = Date.now();
        if (now - lastTap < 300) {
            clearTimeout(tapTimer); tapTimer = null; lastTap = 0;
            if (!likedNoteIds.includes(note.id)) (isModal ? toggleModalLike : toggleLike)(null, uid);
            showBigHeart(reel);
        } else {
            lastTap = now;
            clearTimeout(tapTimer);
            tapTimer = setTimeout(() => { tapTimer = null; lastTap = 0; togglePlayback(reel, uid, isModal); }, 280);
        }
    });

    reel.innerHTML = `
        <img class="bg-media" alt="" ${isFirst || isModal ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" hidden>
        <div class="reel-overlay"></div>
        <div class="content-area">
            <div class="course-tag">${esc(note.course)}</div>
            <div class="note-content">${esc(note.text)}</div>
            <div class="music-info">${window.LessogroAudio?.managesMusic ? `${Ico.html('music', 13, 'ico-inline')} Lessogro Stüdyo – Piyano &amp; Yaylılar <span class="lic">ÖZGÜN</span>` : track ? `${Ico.html('music', 13, 'ico-inline')} ${esc(track.artist)} – ${esc(track.title)} <span class="lic">${esc(track.license)}</span>` : 'Orijinal İçerik'} · @${esc(note.author || 'lessogro')}</div>
            <div class="img-credit"><span class="photo-credit"></span>${note.source ? ` · <a href="${esc(note.source)}" target="_blank" rel="noopener noreferrer">Bilginin kaynağı</a>` : ''}</div>
        </div>
        <svg class="big-heart-animation" viewBox="0 0 24 24" width="100" height="100"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        <div class="play-indicator" aria-hidden="true">
            <svg class="ico-play" viewBox="0 0 24 24" width="40" height="40" fill="white"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14z"></path></svg>
            <svg class="ico-pause" viewBox="0 0 24 24" width="40" height="40" fill="white"><rect x="6" y="4" width="4.5" height="16" rx="1.2"></rect><rect x="13.5" y="4" width="4.5" height="16" rx="1.2"></rect></svg>
        </div>
        <div class="actions">
            <div class="action-group">
                <button class="action-btn like-btn" aria-label="Beğen" onclick="${likeFn}(this, '${uid}')">${svgHeart(isLiked)}</button>
                <span class="action-label like-count-label">${(note.fakeLikes || 0) + (isLiked ? 1 : 0)}</span>
            </div>
            <div class="action-group">
                <button class="action-btn" aria-label="Yorumlar" onclick="openComments(${note.id})">${svgComment}</button>
                <span class="action-label comment-count-label">${commentCount}</span>
            </div>
            <div class="action-group">
                <button class="action-btn save-btn" aria-label="Kaydet" onclick="${saveFn}(this, '${uid}')">${svgBookmark(isSaved)}</button>
                <span class="action-label">Kaydet</span>
            </div>
            <div class="action-group">
                <button class="action-btn" aria-label="Paylaş" onclick="shareNote(${note.id})">${svgShare}</button>
                <span class="action-label">Paylaş</span>
            </div>
        </div>`;

    const imgEl = reel.querySelector('.bg-media');
    if (imgEl) attachImageFallback(imgEl, note);

    targetContainer.appendChild(reel);
    if (!isModal) reelObserver.observe(reel);
}

// Videoya dokununca duraklat / devam et (müzik + hareket animasyonu)
function togglePlayback(reel, uid, isModal) {
    const ind = reel.querySelector('.play-indicator');
    if (!ind) return;
    const pausing = !reel.classList.contains('paused');
    reel.classList.toggle('paused', pausing);
    if (!isModal && mainFlowAudioAllowed() && uid === activeUid) window.LessogroAudio?.setMediaPaused(pausing);
    ind.classList.remove('flash');
    if (!pausing) {                              // devam: kısa süre "duraklat" simgesi parlar
        void ind.offsetWidth;
        ind.classList.add('flash');
        setTimeout(() => ind.classList.remove('flash'), 650);
    }
    if (!isModal && uid === activeUid && !isMuted) {
        if (pausing) pauseAudio(); else playActive();
    }
}

let quizCombo = 0;
function quizFx(reel, ok) {
    if (!reel || lessogroReduceMotion()) return;
    const fx = document.createElement('div');
    fx.className = 'quiz-fx ' + (ok ? 'fx-ok' : 'fx-bad');
    reel.appendChild(fx);
    setTimeout(() => fx.remove(), 1100);
    reel.classList.remove('quiz-shake-ok', 'quiz-shake-bad');
    void reel.offsetWidth;
    reel.classList.add(ok ? 'quiz-shake-ok' : 'quiz-shake-bad');
    setTimeout(() => reel.classList.remove('quiz-shake-ok', 'quiz-shake-bad'), 600);
    if (ok) {                                   // konfeti
        const colors = ['#34d399', '#fbbf24', '#60a5fa', '#f472b6', '#a78bfa'];
        for (let i = 0; i < 18; i++) {
            const c = document.createElement('i');
            c.className = 'confetti';
            c.style.background = colors[i % colors.length];
            c.style.left = (50 + (Math.random() - 0.5) * 20) + '%';
            c.style.setProperty('--dx', ((Math.random() - 0.5) * 260) + 'px');
            c.style.setProperty('--dy', (-80 - Math.random() * 200) + 'px');
            c.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
            fx.appendChild(c);
        }
    }
    try { if (navigator.vibrate) navigator.vibrate(ok ? [30, 40, 30] : 120); } catch (e) { }
}

function answerQuiz(btn, uid, userChoice) {
    const note = renderedNotes[uid];
    if (!note || note.answered) return;
    note.answered = true;

    const card = btn.closest('.quiz-card');
    const reel = btn.closest('.reel-item');
    StudyPhotos.reveal(reel.querySelector('.bg-media'));
    const buttons = card.querySelectorAll('.quiz-opt-btn');
    const feedback = card.querySelector('#feedback_' + uid);
    buttons.forEach(b => { b.style.pointerEvents = 'none'; b.disabled = true; });

    const isCorrect = (userChoice === note.correct);
    if (isCorrect) {
        quizCombo++;
        btn.classList.add('correct');
        feedback.className = 'quiz-feedback success';
        feedback.innerHTML = `<b class="fb-head">${Ico.html('checkc', 18)} Tebrikler, doğru!${quizCombo >= 3 ? ' <span class="fb-combo">' + Ico.html('flame', 15) + quizCombo + ' seri</span>' : ''}</b><br>${esc(note.explanation)}`;
        quizStats.correct++;
    } else {
        quizCombo = 0;
        btn.classList.add('wrong');
        // Doğru şıkkı da göster
        buttons.forEach(b => { if (b !== btn) b.classList.add('correct-hint'); });
        feedback.className = 'quiz-feedback error';
        feedback.innerHTML = `<b class="fb-head">${Ico.html('xc', 18)} Maalesef yanlış!</b><br>${esc(note.explanation)}`;
        quizStats.wrong++;
    }
    quizFx(reel, isCorrect);
    if (typeof note.quizIndex === 'number' && !quizStats.answered.includes(note.quizIndex)) {
        quizStats.answered.push(note.quizIndex);
    }
    saveUser(QUIZ_KEY, quizStats);    // quiz sonucu hesaba özel saklanır
    feedback.style.display = 'block';
    updateQuizStatUI();
    // Hızlı testte doğru cevap +10 puan; aynı kart ikinci kez yanıtlanamaz.
    if(isCorrect)backendLeague.saveScore(10,{
        username:backendLeague.getUsername(),
        clientId:note.scoreClientId || (note.scoreClientId=crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2))
    }).catch(()=>{});
}

async function shareNote(id) {
    const note = notesDatabase.find(n => n.id === id);
    if (!note) return;
    const text = `Bunu biliyor muydun?\n\n"${note.text}"\n\nLessogro ile keşfet:`;
    const url = (location.protocol.startsWith('http')) ? location.origin + location.pathname : '';
    const full = url ? `${text} ${url}` : text;

    if (navigator.share) {
        try { await navigator.share({ title: 'Lessogro - ' + note.course, text, url }); return; }
        catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try {
        if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(full);
        else throw new Error('no clipboard');
        showToast('Özet ve bağlantı panoya kopyalandı!', 'share');
    } catch (e) {
        // pano izni olmayan ortamlarda da çalışan yedek yol
        const ta = document.createElement('textarea');
        ta.value = full; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (err) { }
        ta.remove();
        showToast(ok ? 'Özet panoya kopyalandı!' : 'Paylaşım bu tarayıcıda desteklenmiyor.', ok ? 'share' : 'info');
    }
}

// Bellek penceresi
function ensureUpcomingReels(element) {
    if (!element || element.parentNode !== reelsContainer) return;
    let upcoming = 0;
    for (let next = element.nextElementSibling; next; next = next.nextElementSibling) upcoming++;
    while (upcoming < 5) { addNextReel(); upcoming++; }
}
function addNextReel() {
    createReelElement(getNextNote());
    while (reelsContainer.children.length > MAX_REELS) {
        const first = reelsContainer.firstElementChild;
        const h = first.offsetHeight;
        reelObserver.unobserve(first);
        delete renderedNotes[first.dataset.id];
        first.remove();
        reelsContainer.style.scrollBehavior = 'auto';
        reelsContainer.scrollTop -= h;
        reelsContainer.style.scrollBehavior = '';
    }
}

function loadInitialReels(reshuffle = false) {
    stopFlowAudio();
    Array.from(reelsContainer.children).forEach(el => reelObserver.unobserve(el));
    Object.keys(renderedNotes).forEach(k => { if (k.startsWith('id_')) delete renderedNotes[k]; });
    reelsContainer.innerHTML = '';
    reelsContainer.style.scrollBehavior = 'auto';
    reelsContainer.scrollTop = 0;
    reelsContainer.style.scrollBehavior = '';
    cardCounter = 0;
    quizQueue = []; lastQuizAns = null; lastQuizCourse = null; quizTruthRun = 0;
    activeUid = null;
    for (let i = 0; i < 6; i++) createReelElement(getNextNote());
    if (reelsContainer.firstElementChild) activeUid = reelsContainer.firstElementChild.dataset.id;
    if (!isMuted) playActive();
    selectVisibleReel();
}

let scrollTicking = false;
reelsContainer.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        scrollTicking = false;
        selectVisibleReel();
    });
});

// Klavye ile gezinme (masaüstü)
document.addEventListener('keydown', e => {
    if (!document.getElementById('reels-page').classList.contains('active')) return;
    if (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    const h = reelsContainer.clientHeight;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') { reelsContainer.scrollBy({ top: h, behavior: lessogroReduceMotion() ? 'auto' : 'smooth' }); e.preventDefault(); }
    if (e.key === 'ArrowUp' || e.key === 'PageUp') { reelsContainer.scrollBy({ top: -h, behavior: lessogroReduceMotion() ? 'auto' : 'smooth' }); e.preventDefault(); }
});

// ---------- Sekmeler ----------
function switchTab(tabName) {
    if (tabName !== 'reels') stopFlowAudio(); // Sayfa değişiminin aynı çağrısında sesi/yankıyı kes.
    const targetPage = $(tabName + '-page');
    $('top-controls').style.display = (tabName === 'reels') ? 'flex' : 'none';
    $('install-banner').classList.toggle('off-page',tabName !== 'reels');
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    $('nav-' + tabName).classList.add('active');

    if (tabName !== 'reels') pauseAudio();

    // DÜZELTME: zaten reels'teyse akışı baştan yükleme
    if (tabName === 'reels' && targetPage.classList.contains('active')) { syncVisibleAudio(); return; }

    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    targetPage.classList.add('active');

    if (tabName === 'profile') updateProfileUI();
    syncVisibleAudio();
    if (tabName === 'reels' && !isMuted) playActive();
}

// Ana sayfa simgesi: başka sekmedeysen akışa döner, zaten akıştaysan animasyonlu YENİLER
let refreshing = false;
function onHomeTap() {
    if ($('reels-page').classList.contains('active')) refreshFeed();
    else switchTab('reels');
}

function refreshFeed() {
    if (refreshing) return;
    refreshing = true;
    const ind = $('refresh-indicator'), home = $('nav-reels');
    home.classList.remove('spin'); void home.offsetWidth; home.classList.add('spin');
    if (ind) ind.classList.add('active');
    reelsContainer.classList.remove('refresh-in');
    reelsContainer.classList.add('refreshing');
    setTimeout(() => {
        loadInitialReels(true);                  // yeni karışık sıra + en üste dön
        reelsContainer.classList.remove('refreshing');
        void reelsContainer.offsetWidth;
        reelsContainer.classList.add('refresh-in');
        setTimeout(() => {
            if (ind) ind.classList.remove('active');
            reelsContainer.classList.remove('refresh-in');
            home.classList.remove('spin');
            refreshing = false;
        }, lessogroReduceMotion() ? 0 : 600);
    }, lessogroReduceMotion() ? 0 : 650);
}

function showStreakInfo() {
    showToast('Her gün en az ' + STREAK_GOAL + ' kart inceleyerek serini koru!', 'flame');
}

function switchProfileTab(tabId, btnElement) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.profile-content').forEach(content => content.classList.remove('active'));
    btnElement.classList.add('active');
    $(tabId).classList.add('active');
}

function setCategory(course, chipElement) {
    if (currentCategory === course) { loadInitialReels(true); return; }
    currentCategory = course;
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    if (chipElement) chipElement.classList.add('active');
    if (chipElement) chipElement.scrollIntoView({ behavior: lessogroReduceMotion() ? 'auto' : 'smooth', block: 'nearest', inline: 'center' });
    cardCounter = 0;
    loadInitialReels(true);
}

// ---------- Hesap verisi (hesap değişince tamamen yeniden yüklenir) ----------
// Eski sürümde tüm hesaplar aynı anahtarları paylaşıyordu: bu eski veri bir kez, mevcut/ilk hesaba taşınır
// ve paylaşılan anahtarlar silinir; böylece yeni açılan hesaplar sıfırdan başlar.
function migrateLegacyData() {
    const legacy=[LIKES_KEY,SAVES_KEY,STREAK_KEY,QUIZ_KEY];
    const owner=(registeredUsers[0] && registeredUsers[0].username) || currentUser;
    if(!owner)return;
    for(const key of legacy) {
        const value=StudyStorage.getItem(key),target=key+'::'+owner;
        if(value===null)continue;
        // Kaynak ancak aynı veri hedefte kalıcı olarak kaydedilebilirse silinir.
        const targetValue=StudyStorage.getItem(target);
        if(targetValue===value && StudyStorage.isPersistent(target) || targetValue===null && StudyStorage.setItem(target,value))StudyStorage.removeItem(key);
    }
}

function loadUserState() {
    likedNoteIds = loadUser(LIKES_KEY, []);
    savedNoteIds = loadUser(SAVES_KEY, []);
    streak = currentUser ? normStreak(loadUser(STREAK_KEY, null)) : newStreak();
    quizStats = currentUser ? Object.assign(newQuizStats(), loadUser(QUIZ_KEY, null) || {}) : newQuizStats();
    if (!Array.isArray(likedNoteIds)) likedNoteIds = [];
    if (!Array.isArray(savedNoteIds)) savedNoteIds = [];
    if (!Array.isArray(quizStats.answered)) quizStats.answered = [];
    quizQueue = [];
}

// ---------- Giriş / Kayıt ----------
function checkUserSetup() {
    if (!currentUser || window.SupabaseLeague?.passwordRecoveryState?.()?.pending) $('setup-page').style.display = 'flex';
    else { $('setup-page').style.display = 'none'; $('display-username').textContent = '@' + currentUser; }
    syncVisibleAudio();
}

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    $('auth-title').textContent = isLoginMode ? "Giriş Yap" : "Kayıt Ol";
    $('auth-desc').textContent = isLoginMode ? "Kaldığın yerden devam et." : "Öğrenme serüvenine katılmak için hesap oluştur.";
    $('auth-btn').textContent = isLoginMode ? "Giriş Yap" : "Kayıt Ol";
    document.querySelector('.auth-switch').innerHTML = isLoginMode ? "Hesabın yok mu? <b>Kayıt Ol</b>" : "Zaten hesabın var mı? <b>Giriş Yap</b>";
    $('auth-username-field').hidden = isLoginMode && !cloudNeedsUsername;
    $('setup-password').autocomplete = isLoginMode ? 'current-password' : 'new-password';
    if ($('auth-forgot')) $('auth-forgot').hidden = !isLoginMode;
}

async function handleAuth() {
    const userVal = $('setup-username').value.trim().toLowerCase();
    const emailVal = $('setup-email').value.trim();
    const passVal = $('setup-password').value;
    if ($('auth-btn').disabled) return;
    if ((!isLoginMode || cloudNeedsUsername) && !/^[a-z0-9_]{3,20}$/.test(userVal)) { showToast("Kullanıcı adı 3-20 karakter; sadece a-z, 0-9 ve _ olabilir."); return; }
    if (!$('setup-email').checkValidity() || !emailVal) { showToast('Geçerli bir e-posta adresi yaz.'); return; }
    if (passVal.length < (isLoginMode ? 1 : 8)) { showToast('Şifre en az 8 karakter olmalıdır.'); return; }
    const button = $('auth-btn'); button.disabled = true; button.textContent = 'Bağlanıyor…';
    $('auth-desc').textContent = isLoginMode ? 'Kaldığın yerden devam et.' : 'Öğrenme serüvenine katılmak için hesap oluştur.';
    $('auth-desc').setAttribute('aria-live', 'polite');
    try {
        const result = isLoginMode ? await SupabaseLeague.signIn(emailVal,passVal,cloudNeedsUsername?userVal:null) : await SupabaseLeague.signUp(userVal,emailVal,passVal);
        if (result.confirmationRequired) {
            $('setup-password').value = '';
            if (!isLoginMode) toggleAuthMode();
            $('auth-desc').textContent = 'E-postandaki doğrulama bağlantısını aç, ardından giriş yap.';
            showToast('Doğrulama bağlantısı için e-postanı kontrol et.');
        } else loginSuccess(result.profile.username);
    } catch (e) {
        if (/USERNAME_TAKEN|INVALID_USERNAME|duplicate key|PROFILE_REQUIRED/.test(String(e.message))) {
            cloudNeedsUsername=true;
            if(!isLoginMode)toggleAuthMode();
            $('auth-username-field').hidden=false;
            $('auth-desc').textContent='Bu e-posta hesabı için kullanılmayan bir kullanıcı adı seçip yeniden giriş yap.';
        }
        const feedback = SupabaseLeague.authMessage(e);
        if (!/USERNAME_TAKEN|INVALID_USERNAME|duplicate key|PROFILE_REQUIRED/.test(String(e.message))) $('auth-desc').textContent = feedback;
        showToast(feedback);
    }
    finally { button.disabled = false; button.textContent = isLoginMode ? 'Giriş Yap' : 'Kayıt Ol'; }
}

function loginSuccess(username, { notify = true } = {}) {
    cloudNeedsUsername=false;
    currentUser = username;
    StudyStorage.setItem(SESSION_KEY, currentUser);
    $('setup-page').style.display = 'none';
    $('display-username').textContent = '@' + currentUser;
    $('setup-password').value = ''; $('setup-username').value = ''; $('setup-email').value = '';
    loadUserState();                 // bu hesabın kendi beğeni/kayıt/seri/test verisi
    loadProfilePic();
    updateProfileUI();
    syncFeedButtons();
    applyStudioAccess();
    if (notify) showToast('Hoş geldin @' + username);
    window.dispatchEvent(new Event('lessogro:account-ready'));
    syncVisibleAudio();
    setTimeout(maybeShowInstallBanner, 4000);
}

function logout() {
    askConfirm('Çıkış yap', 'Hesabınızdan çıkış yapmak istediğinize emin misiniz?', () => {
        StudyStorage.removeItem(SESSION_KEY);
        currentUser = null;
        SupabaseLeague.signOut().catch(() => {});
        window.dispatchEvent(new Event('lessogro:account-ready'));
        loadUserState();             // önceki hesabın verisi bellekte kalmasın
        stopFlowAudio();
        closeSettings();
        checkUserSetup();
        loadProfilePic();
        updateProfileUI();
        syncFeedButtons();
    });
}

let settingsReturnFocus = null;
function openSettings() {
    refreshInstallUI();
    window.StudyPreferences?.sync();
    settingsReturnFocus = document.activeElement;
    const modal = $('settings-modal');
    modal.classList.add('active');
    modal.focus({ preventScroll:true });
}
function closeSettings() {
    const modal = $('settings-modal'), wasOpen = modal.classList.contains('active');
    modal.classList.remove('active');
    if (wasOpen && settingsReturnFocus?.isConnected) settingsReturnFocus.focus({ preventScroll:true });
    settingsReturnFocus = null;
}
document.addEventListener('keydown', event => {
    const modal = $('settings-modal');
    if (!modal.classList.contains('active')) return;
    // Üstteki çıkış onayı/şifre dialogu kendi klavye akışını kullanır.
    if (event.defaultPrevented || document.querySelector('.ask-overlay') || document.querySelector('dialog[open]')) return;
    if (event.key === 'Escape') { event.preventDefault(); closeSettings(); return; }
    if (event.key !== 'Tab') return;
    const controls = [...modal.querySelectorAll('button:not(:disabled), [tabindex="0"]')].filter(element => element.getClientRects().length);
    const first = controls[0], last = controls[controls.length - 1];
    if (!first) { event.preventDefault(); return; }
    if (event.shiftKey && (document.activeElement === first || document.activeElement === modal)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || document.activeElement === modal)) { event.preventDefault(); first.focus(); }
});

// ---------- Beğeni / Kaydet ----------
function showBigHeart(reelElement) {
    if (lessogroReduceMotion()) return;
    const heart = reelElement.querySelector('.big-heart-animation');
    if (!heart) return;
    heart.classList.remove('animate-big-heart');
    void heart.offsetWidth;
    heart.classList.add('animate-big-heart');
}

function syncFeedButtons() {
    document.querySelectorAll('#reels-container .reel-item, #single-note-container .reel-item').forEach(reel => {
        const noteId = Number(reel.dataset.dbId);
        const note = notesDatabase.find(n => n.id === noteId);
        if (!note) return;
        const liked = likedNoteIds.includes(noteId);
        const likeBtn = reel.querySelector('.like-btn');
        const saveBtn = reel.querySelector('.save-btn');
        const likeLabel = reel.querySelector('.like-count-label');
        const commentLabel = reel.querySelector('.comment-count-label');
        if (likeBtn) likeBtn.innerHTML = svgHeart(liked);
        if (likeLabel) likeLabel.textContent = (note.fakeLikes || 0) + (liked ? 1 : 0);
        if (saveBtn) saveBtn.innerHTML = svgBookmark(savedNoteIds.includes(noteId));
        if (commentLabel) commentLabel.textContent = note.comments ? note.comments.length : 0;
    });
}

function toggleLike(btn, uid) {
    const note = renderedNotes[uid];
    if (!note || note.isQuiz) return;
    likedNoteIds = likedNoteIds.includes(note.id) ? likedNoteIds.filter(id => id !== note.id) : [...likedNoteIds, note.id];
    saveUser(LIKES_KEY, likedNoteIds);
    syncFeedButtons();
}
function toggleSave(btn, uid) {
    const note = renderedNotes[uid];
    if (!note || note.isQuiz) return;
    savedNoteIds = savedNoteIds.includes(note.id) ? savedNoteIds.filter(id => id !== note.id) : [...savedNoteIds, note.id];
    saveUser(SAVES_KEY, savedNoteIds);
    syncFeedButtons();
}
function toggleModalLike(btn, uid) { toggleLike(btn, uid); updateProfileUI(); }
function toggleModalSave(btn, uid) { toggleSave(btn, uid); updateProfileUI(); }

// ---------- Yorumlar ----------
function openComments(noteId) {
    currentCommentNoteId = noteId;
    const note = notesDatabase.find(n => n.id === noteId);
    if (!note) return;
    const list = $('comments-list');
    if (!note.comments || note.comments.length === 0) {
        list.innerHTML = '<div class="comments-empty">Henüz yorum yok. İlk yorumu sen yap!</div>';
    } else {
        list.innerHTML = note.comments.map(c => `<div class="comment-item"><strong>@${esc(c.user)}</strong><p>${esc(c.text)}</p></div>`).join('');
    }
    $('comments-modal').classList.add('active');
}
function closeComments() { $('comments-modal').classList.remove('active'); $('comment-input').value = ''; }
function postComment() {
    const input = $('comment-input');
    const text = input.value.trim().slice(0, 300);
    if (!text) return;
    if (!currentUser) { showToast('Yorum yapmak için giriş yapmalısın.'); return; }
    const note = notesDatabase.find(n => n.id === currentCommentNoteId);
    if (!note) return;
    (note.comments = note.comments || []).push({ user: currentUser, text });
    saveDB();
    input.value = '';
    openComments(currentCommentNoteId);
    syncFeedButtons();
}
$('comment-input').addEventListener('keydown', e => { if (e.key === 'Enter') postComment(); });

// ---------- Profil ----------
const likeIcon = `<svg viewBox="0 0 24 24" width="12" height="12" fill="white" stroke="white"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
const emptyIcon = `<svg viewBox="0 0 24 24" width="40" height="40" stroke="currentColor" stroke-width="1.5" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`;
const gridItem = (type, note, showLikes) =>
    `<div class="grid-note" data-note-id="${note.id}" onclick="if(!event.target.closest('a,button,.media-attribution')) openSingleNote('${type}', ${note.id})"><img class="grid-photo" alt="" loading="lazy" decoding="async" hidden><div class="grid-photo-credit photo-credit"></div>` +
    (showLikes ? `<div class="like-count">${likeIcon} ${(note.fakeLikes || 0) + (likedNoteIds.includes(note.id) ? 1 : 0)}</div>` : '') + `</div>`;

function fillGrid(containerId, type, notes, emptyMsg, showLikes) {
    $(containerId).innerHTML = notes.length
        ? notes.map(n => gridItem(type, n, showLikes)).join('')
        : `<div class="empty-state">${emptyIcon}<p>${emptyMsg}</p></div>`;
    const byId=new Map(notes.map(n=>[String(n.id),n]));
    $(containerId).querySelectorAll('.grid-note').forEach(item=>{
        const note=byId.get(item.dataset.noteId);
        StudyPhotos.mount(item.querySelector('.grid-photo'),note,{credit:item.querySelector('.photo-credit')});
    });
}

function updateQuizStatUI() {
    let el = $('stat-quiz');
    if (!el) {
        const stats = document.querySelector('.profile-stats');
        if (!stats) return;
        const wrap = document.createElement('div');
        wrap.className = 'stat';
        wrap.innerHTML = `<strong id="stat-quiz">0/0</strong><span>Test</span>`;
        stats.appendChild(wrap);
        el = $('stat-quiz');
    }
    const t = quizStats.correct + quizStats.wrong;
    el.textContent = t ? `${quizStats.correct}/${t}` : '0/0';
    el.title = 'Doğru cevap / toplam test';
}

function updateProfileUI() {
    const myPosts = notesDatabase.filter(n => n.author === currentUser);
    const byIds = ids => ids.map(id => notesDatabase.find(n => n.id === id)).filter(Boolean);
    if ($('stat-posts')) $('stat-posts').textContent = myPosts.length;
    if ($('stat-likes')) $('stat-likes').textContent = likedNoteIds.length;
    if ($('stat-saves')) $('stat-saves').textContent = savedNoteIds.length;
    refreshStreakUI();
    updateQuizStatUI();
    fillGrid('my-posts-tab', 'mine', myPosts, 'Henüz bir not paylaşmadın.', true);
    fillGrid('liked-tab', 'liked', byIds(likedNoteIds), 'Beğendiğin notlar burada görünür.', false);
    fillGrid('saved-tab', 'saved', byIds(savedNoteIds), 'Kaydettiğin notlar burada görünür.', false);
}

function openSingleNote(type, noteId) {
    const note = notesDatabase.find(n => n.id === noteId);
    if (!note) return;
    stopFlowAudio();
    $('single-note-modal').classList.add('active');
    if (modalUid) delete renderedNotes[modalUid];
    const container = $('single-note-container');
    container.innerHTML = '';
    $('modal-delete-container').innerHTML = note.author === currentUser
        ? `<button class="delete-btn" aria-label="Sil" onclick="deleteMyNote(${note.id})"><svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>`
        : '';
    createReelElement(note, container, true);
    selectNoteAudio(note, container.querySelector('.reel-item'));
}

function closeSingleNote() {
    $('single-note-modal').classList.remove('active');
    pauseAudio();
    syncVisibleAudio();
}

function deleteMyNote(id) {
    askConfirm('Gönderiyi sil', 'Bu gönderi kalıcı olarak silinecek. Emin misiniz?', () => {
        notesDatabase = notesDatabase.filter(n => n.id !== id);
        saveDB();
        likedNoteIds = likedNoteIds.filter(x => x !== id);
        savedNoteIds = savedNoteIds.filter(x => x !== id);
        saveUser(LIKES_KEY, likedNoteIds);
        saveUser(SAVES_KEY, savedNoteIds);
        closeSingleNote();
        updateProfileUI();
        loadInitialReels();
    });
}

// ---------- Profil resmi ----------
const profileImage = $('profile-image');
const profilePlaceholder = $('profile-placeholder');

function showProfilePic(src) {
    profileImage.src = src;
    profileImage.style.display = 'block';
    profilePlaceholder.style.display = 'none';
}
function loadProfilePic() {
    const saved = currentUser ? StudyStorage.getItem('LessogroPP_' + currentUser) : null;
    if (saved) showProfilePic(saved);
    else if (profileImage) { profileImage.style.display = 'none'; profilePlaceholder.style.display = 'flex'; }
}

$('pp-upload').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file || !currentUser) return;
    const reader = new FileReader();
    reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
            const size = 256, s = Math.min(img.width, img.height);
            const canvas = document.createElement('canvas');
            canvas.width = canvas.height = size;
            canvas.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
            const data = canvas.toDataURL('image/jpeg', 0.8);
            // DİKKAT: burada store() kullanılmaz — JSON sarmalaması data URL'yi bozar
            const saved=StudyStorage.setItem('LessogroPP_' + currentUser,data);
            if(!saved){showProfilePic(data);showToast('Fotoğraf bu oturumda gösteriliyor; tarayıcı kalıcı kayda izin vermedi.');return;}
            showProfilePic(data);
            showToast('Profil fotoğrafı güncellendi.');
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
});

// ---------- İÇERİK STÜDYOSU (artık gerçekten çalışıyor) ----------
const COURSES = ["Tarih", "Coğrafya", "Vatandaşlık", "Müzecilik", "Edebiyat", "Psikoloji", "Astronomi", "Biyoloji",
    "Sanat", "Felsefe", "Fizik", "Kimya", "Matematik", "Müzik", "Tıp", "Teknoloji", "Mimari"];

// Üretici Modu ayarı kaldırıldı. İçerik Stüdyosu şimdilik herkese kilitli;
// herkese açmak istersen STUDIO_OPEN değerini true yap.
const STUDIO_OPEN = false;
let studioImage = null, studioAudio = null;
try { StudyStorage.removeItem('Lessogro_CreatorMode'); } catch (e) { }   // eski ayarı temizle

function applyStudioAccess() {
    const form = $('add-note-form');
    const locked = document.querySelector('.locked-state');
    if (!form || !locked) return;
    form.style.display = STUDIO_OPEN ? 'flex' : 'none';
    locked.style.display = STUDIO_OPEN ? 'none' : 'flex';
    if (STUDIO_OPEN) buildStudioForm();
}

function buildStudioForm() {
    const form = $('add-note-form');
    if (!form || form.dataset.ready) return;
    form.dataset.ready = '1';

    // Ders adını serbest metin yerine listeden seçtir (alakasız filtre sorununu önler)
    const courseInput = $('add-course');
    if (courseInput && courseInput.tagName === 'INPUT') {
        const sel = document.createElement('select');
        sel.id = 'add-course';
        sel.className = 'studio-select';
        sel.innerHTML = COURSES.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
        courseInput.replaceWith(sel);
    }
    // Müzik seçimi (telifsiz kütüphane) — kullanıcı cihazından da yükleyebilir
    const audioGroup = $('upload-audio') ? $('upload-audio').closest('.input-group') : null;
    if (audioGroup && !$('add-music')) {
        const box = document.createElement('div');
        box.className = 'input-group';
        box.innerHTML = `<label>Müzik (telifsiz kütüphane)</label>
            <select id="add-music" class="studio-select">
                <option value="auto">Otomatik (derse göre)</option>
                ${MUSIC_LIBRARY.map((m, i) => `<option value="${i}">${esc(m.artist)} – ${esc(m.title)} (${esc(m.license)})</option>`).join('')}
            </select>`;
        audioGroup.parentNode.insertBefore(box, audioGroup);
    }
    const label = audioGroup ? audioGroup.querySelector('label') : null;
    if (label) label.textContent = 'Müzik — kendi dosyan (isteğe bağlı, en fazla 1.5 MB)';

    $('upload-bg').addEventListener('change', onStudioImage);
    $('upload-audio').addEventListener('change', onStudioAudio);
    form.addEventListener('submit', onStudioSubmit);
}

function compressImage(file, maxW, quality) {
    return new Promise(resolve => {
        const fr = new FileReader();
        fr.onload = () => {
            const img = new Image();
            img.onload = () => {
                const scale = Math.min(1, maxW / img.width);
                const cv = document.createElement('canvas');
                cv.width = Math.round(img.width * scale);
                cv.height = Math.round(img.height * scale);
                cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
                resolve(cv.toDataURL('image/jpeg', quality));
            };
            img.onerror = () => resolve(null);
            img.src = fr.result;
        };
        fr.onerror = () => resolve(null);
        fr.readAsDataURL(file);
    });
}

async function onStudioImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    let data = await compressImage(file, 1080, 0.78);
    if (data && data.length > 900000) data = await compressImage(file, 800, 0.6);   // localStorage'ı şişirmesin
    studioImage = data;
    $('bg-preview').innerHTML = data
        ? `<img src="${data}" alt="" class="thumb-preview"> Görsel hazır`
        : 'Görsel okunamadı.';
    e.target.value = '';
}

function onStudioAudio(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
        studioAudio = null;
        $('audio-preview').textContent = 'Dosya çok büyük (en fazla 1.5 MB). Kütüphaneden bir parça seçebilirsin.';
        e.target.value = '';
        return;
    }
    const fr = new FileReader();
    fr.onload = () => { studioAudio = fr.result; $('audio-preview').textContent = 'Ses dosyası hazır'; };
    fr.onerror = () => { $('audio-preview').textContent = 'Ses dosyası okunamadı.'; };
    fr.readAsDataURL(file);
    e.target.value = '';
}

function onStudioSubmit(e) {
    e.preventDefault();
    if (!currentUser) { showToast('Paylaşmak için önce giriş yapmalısın.'); return; }
    const courseEl = $('add-course');
    const course = (courseEl.value || '').trim();
    const text = ($('add-text').value || '').trim().slice(0, 400);
    if (!course || text.length < 10) { showToast('Ders seçin ve en az 10 karakterlik bir not yazın.'); return; }

    const id = Date.now();
    const musicIdx = $('add-music') ? $('add-music').value : 'auto';
    notesDatabase.unshift({
        id, course, text, author: currentUser,
        img: studioImage || null,
        gradient: gradientFor(course),
        audioSeed: id,
        customAudio: studioAudio || null,
        musicIndex: musicIdx === 'auto' ? null : Number(musicIdx),
        fakeLikes: 0,
        comments: []
    });
    if (!saveDB(false)) { notesDatabase.shift(); saveDB(false); showToast('Gönderi kalıcı kaydedilemedi. Formdaki içeriğin korunuyor.'); return; }
    e.target.reset();
    $('bg-preview').textContent = ''; $('audio-preview').textContent = '';
    studioImage = null; studioAudio = null;
    showToast('Gönderiniz yayınlandı!', 'party');
    switchTab('profile');
}

// ---------- PWA: ana ekrana ekleme ----------
// Meta etiketler, manifest ve ikonlar index.html içinde sabit durur (iOS Safari bunları baştan görmek zorunda).
const isStandalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) ||
    (window.matchMedia && matchMedia('(display-mode: fullscreen)').matches) || window.navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const INSTALL_DISMISS_KEY = 'Lessogro_InstallDismissed';
let deferredInstall = null;

window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();               // tarayıcının kendi küçük çubuğunu bastır, kendi butonumuzu göster
    deferredInstall = e;
    refreshInstallUI();
    maybeShowInstallBanner();
});
window.addEventListener('appinstalled', () => {
    deferredInstall = null;
    hideInstallBanner();
    refreshInstallUI();
    showToast('Lessogro ana ekrana eklendi', 'party');
});

function refreshInstallUI() {
    const btn = $('install-option');
    if (btn) btn.style.display = isStandalone() ? 'none' : 'flex';
}

function showIosInstallHelp() {
    askConfirm('Ana Ekrana Ekle', 'Safari\'de alttaki Paylaş (yukarı oklu kare) simgesine dokun, ardından "Ana Ekrana Ekle"yi seç. Lessogro adres çubuğu olmadan tam ekran açılır.', () => { });
}

async function installApp() {
    hideInstallBanner();
    if (deferredInstall) {
        const ev = deferredInstall;
        deferredInstall = null;
        try {
            ev.prompt();
            const choice = await ev.userChoice;
            if (choice && choice.outcome === 'accepted') showToast('Yükleniyor…');
        } catch (e) { }
        return;
    }
    if (isIOS()) { showIosInstallHelp(); return; }
    askConfirm('Ana Ekrana Ekle', 'Tarayıcı menüsünü (⋮) aç ve "Uygulamayı yükle" veya "Ana ekrana ekle" seçeneğine dokun.', () => { });
}

function hideInstallBanner() {
    const b = $('install-banner');
    if (b) b.classList.remove('active');
}
function dismissInstallBanner() {
    hideInstallBanner();
    try { StudyStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now())); } catch (e) { }
}
function maybeShowInstallBanner() {
    const b = $('install-banner');
    if (!b || isStandalone()) return;
    let last = 0;
    try { last = Number(StudyStorage.getItem(INSTALL_DISMISS_KEY)) || 0; } catch (e) { }
    if (Date.now() - last < 7 * 86400000) return;              // kapatılınca 7 gün sorma
    if (!deferredInstall && !isIOS()) return;                  // Android/PC: tarayıcı hazır olunca; iOS: her zaman
    if ($('setup-page').style.display === 'flex') return;      // giriş ekranındayken rahatsız etme
    $('install-banner-text').textContent = isIOS() ? 'Ana ekrana ekle, tam ekran kullan' : 'Uygulamayı yükle, tam ekran kullan';
    $('install-banner-btn').textContent = isIOS() ? 'Nasıl?' : 'Yükle';
    b.classList.add('active');
}

// Uygulama arka plana gidince müzik dursun, dönünce kaldığı kartın müziği devam etsin
document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseAudio();
    else {
        syncVisibleAudio();
        if (!isMuted && $('reels-page').classList.contains('active')) playActive();
    }
});

function setupPWA() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
        navigator.serviceWorker.register('sw.js').catch(() => { });
    }
    refreshInstallUI();
    setTimeout(maybeShowInstallBanner, 6000);
}

// ---------- Başlat ----------
// Dış CDN beklenirken de içerik/PWA açılabilsin.
document.addEventListener('DOMContentLoaded', () => {
    migrateLegacyData();
    loadUserState();
    checkUserSetup();
    applyStudioAccess();
    if (currentUser) { loadProfilePic(); updateProfileUI(); }
    refreshStreakUI();
    loadInitialReels();
    setupPWA();
    syncCloudAccount();
});

let cloudAccountVersion = 0;
async function syncCloudAccount({ notify = true } = {}) {
    const version = ++cloudAccountVersion;
    if (SupabaseLeague.passwordRecoveryState?.()?.pending) return;
    try {
        const account = await SupabaseLeague.restore();
        if (version !== cloudAccountVersion || SupabaseLeague.passwordRecoveryState?.()?.pending) return;
        if (account && account.username !== currentUser) loginSuccess(account.username, { notify });
        else if (account) { checkUserSetup(); window.dispatchEvent(new Event('lessogro:account-ready')); }
        else if (!account && currentUser) {
            currentUser = null; StudyStorage.removeItem(SESSION_KEY);
            loadUserState(); checkUserSetup(); updateProfileUI(); syncFeedButtons();
            window.dispatchEvent(new Event('lessogro:account-ready'));
        }
        SupabaseLeague.flushScores();
    } catch { checkUserSetup(); /* Çevrimdışında son hesabın cihazdaki dersleri erişilebilir kalır. */ }
}
window.addEventListener('lessogro:cloud-auth', e => {
    if (e.detail.event === 'PASSWORD_RECOVERY') { ++cloudAccountVersion; stopFlowAudio(); checkUserSetup(); return; }
    if (e.detail.recovering || SupabaseLeague.passwordRecoveryState?.()?.pending) return;
    if (['INITIAL_SESSION','SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(e.detail.event)) syncCloudAccount();
});
window.addEventListener('lessogro:auth-dialog', syncVisibleAudio);
window.addEventListener('lessogro:recovery-finished', () => {
    syncCloudAccount({ notify: false });
    syncVisibleAudio();
});





// Lig kurulumu/ağ hatası ders akışının girişini engellemez.
async function continueAsGuest() {
    const b=$('auth-guest');b.disabled=true;
    try {
        const p=await SupabaseLeague.enterGuest();loginSuccess(p.username);
        if(p.localGuest && p.reason==='anonymous_provider_disabled')showToast('Misafir ilerlemen bu cihazda saklanır. Bulut ligi için hesabına giriş yap.');
    } finally {b.disabled=false;}
}
window.addEventListener('lessogro:guest-ready',e=>{if(currentUser===e.detail.username)window.dispatchEvent(new Event('lessogro:account-ready'));});
```

## cloze.js

```javascript
/* Lessogro v28 — Test + Lig + sınırlı günlük Sikke ödülleri + ana akış sesleri.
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
<div class="cz-top"><button id="cz-close" class="cz-close" aria-label="Turdan çık"><span data-ico="close" data-size="22"></span></button><div class="cz-bar"><div id="cz-fill" class="cz-fill"></div></div></div>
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
const dailyKey = owner => DAILY_COINS.prefix + owner;
function localRewardDay(date = new Date()) {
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
        lastLoginDate:localRewardDay() };
}
function storedBalance(owner) {
    const value = rawDailyRecord(owner).walletBalance;
    return Number.isSafeInteger(value) && value >= 0 ? value : legacyBalance(owner);
}
const readBalance = owner => storedBalance(owner) ?? SIKKE.initial; // 0 bakiye yeniden 50 olmaz.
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
// Aynı owner için bütün cüzdan işlemleri aynı Web Lock'u kullanır.
// Bakiye ve günlük makbuz tek StudyStorage kaydına birlikte yazılır; ayrı iki yazımın
// arasında kapanan sayfa çift ödül oluşturamaz. Eski Sikke anahtarı sayısal aynadır.
function changeWallet(owner, operation) {
    const commit = locked => {
        if (owner !== economyOwner()) return { ok:false, reason:'changed' };
        const record = readDailyRecord(owner), balance = record.walletBalance, plan = operation(balance, record);
        if (!plan) return { ok:false, reason:'cancelled' };
        if (!Number.isSafeInteger(plan.delta)) return { ok:false, reason:'balance' };
        // Kilit olmadan pozitif bakiye artışı verilmez; uygulamanın diğer ekranları çalışır.
        if (plan.delta > 0 && !locked) return { ok:false, reason:'lock' };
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

// ---------- Sınırlı günlük ödüller: cüzdanla aynı kilit ve aynı atomik kayıt ----------
function dailySessionReady() {
    const setup = g('setup-page');
    return !document.hidden && (!setup || setup.style.display === 'none');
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
    if (!outcome.ok) {
        line.textContent = outcome.reason === 'changed' ? '' : 'Sikke ödülü şu anda kaydedilemedi; bakiyen değişmedi.';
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
        if (outcome.ok) {
            sfx('coin'); sfx('hint');
            economyNotice((q.kind === 'mc' ? 'İki yanlış seçenek elendi.' : q.hintPositions.length + ' doğru harf yerleştirildi.')
                + ' −10 Sikke.' + (outcome.persistent ? '' : ' Bakiye bu oturumda korunuyor; kalıcı depolama kullanılamıyor.'), 6000);
        }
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
    S = { clientId:crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2), user:me(), economyOwner:economyOwner(), category:cat, queue:qs, total:qs.length, done:0, first:0, retryOk:0, combo:0, ended:false, ids:pick.map(f=>f.key) };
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
    S.chars[k] = lc(ch); sfx('tap'); paint();                                  // sonraki kutuya otomatik geçer
}
function del() {
    if (!S || S.locked || adJob || S.q.kind !== 'cloze') return;
    for (let k = S.chars.length - 1; k >= S.start; k--) if (S.chars[k] && !S.q.hintPositions.includes(k)) { S.chars[k] = ''; sfx('tap'); break; }
    paint();
}
function check() {
    if (!S || S.locked || adJob || S.q.kind !== 'cloze' || S.chars.some(c => !c)) return;
    sfx('tap'); S.locked = true; g('cz-input').blur();
    const ok = S.chars.join('') === lc(S.q.word);
    S.boxes.forEach(b => { b.classList.remove('cur'); b.classList.add(ok ? 'ok' : 'bad'); });
    g('cz-check').disabled = true;
    result(ok);
}

// ---------- 4 şıklı giriş ----------
function answerMC(btn, val) {
    if (!S || S.locked || adJob || btn.disabled || btn.hidden || S.q.kind !== 'mc') return;
    sfx('tap'); S.locked = true;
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
    mood(ok ? 'happy' : 'sad'); sfx(ok ? (S.combo >= 3 ? 'combo' : 'ok') : 'bad');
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
    if (REDUCED_MOTION || window.StudyPreferences?.get().effects === false) {
        fg.style.strokeDashoffset = fg.dataset.off; num.textContent = p; return;
    }
    requestAnimationFrame(() => { fg.style.strokeDashoffset = fg.dataset.off; });
    const t0 = performance.now(), D = 900;
    (function tick(t) {
        if (window.StudyPreferences?.get().effects === false) { num.textContent = p; return; }
        const k = Math.min(1, (t - t0) / D); num.textContent = Math.round(p * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
    })(t0);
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
<p id="cz-coin-reward" class="cz-rankline" role="status" aria-live="polite">Test ödülü hesaplanıyor…</p>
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

    const completedRound = S, coinLine = g('cz-coin-reward');
    awardTestCoins(completedRound, pts).then(outcome => renderCoinReward(completedRound, outcome, coinLine))
        .catch(() => renderCoinReward(completedRound, { ok:false, reason:'storage' }, coinLine));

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
    if(walletOwner!==economyOwner()){economyNotice();hideLoginRewardNotice();}
    refreshWallet();
    checkDailyAccess();
    SupabaseLeague.flushScores();
    stopLiveBoard();League.invalidate(g('cz-board'));
    if(S && S.user!==me() && g('cloze-page')?.classList.contains('active')){start();showTab('quiz');}
    flushPending();if(boardVisible())loadBoard(true);
});
document.addEventListener('visibilitychange',()=>{
    if(document.hidden){closeAd(false);stopLiveBoard();clearTimeout(dailyBoundaryTimer);hideLoginRewardNotice();}
    else {refreshWallet();checkDailyAccess();if(boardVisible())loadBoard(true);}
});
window.addEventListener('pagehide',()=>{closeAd(false);clearTimeout(dailyBoundaryTimer);hideLoginRewardNotice();});
window.addEventListener('pageshow',()=>checkDailyAccess());
document.addEventListener('DOMContentLoaded', checkDailyAccess, { once:true });

// ---------- Kurulum ----------
const syncAudioControls = () => FocusAudio.sync();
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
    // Test/Lig yalnız ayarlarda seçilen efekt kanalını kullanır.
    syncAudioControls();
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
            syncAudioControls(); refreshWallet();
            const cat = currentCategory === 'all' ? null : currentCategory;
            if (!S || S.user !== me() || S.category !== cat) { start(); showTab('quiz'); }
            flushPending();
            if (!g('cz-boardview').hidden) loadBoard(true);
        } else {closeAd(false);inp.blur();stopLiveBoard();League.invalidate(g('cz-board'));window.syncVisibleAudio?.();}
    };
}
init();
checkDailyAccess();
window.syncVisibleAudio?.(); // app.js'in ilk görünür kartı ortak motor hazır olduktan sonra seçilir.
flushPending();
})();
```

## media-engine.js

```javascript
/* Lessogro Medya Motoru
   Katalog -> konuya ait CDN fotoğrafı -> sessiz video. Yerel medya dosyası yok.
   CSS ders teması + konu şeması harici isteği beklemez; fotoğraf hazır olunca öne geçer. */
(() => {
    'use strict';
    const catalog=window.StudyMediaCatalog || {}, states=new WeakMap(), targets=new WeakMap();
    const tracked=new Set(), owners=new Map();
    const byId=new Map(StudyBank.facts.map(f=>[f.id,f.key]));
    const TIMEOUT=5000, motion=matchMedia('(prefers-reduced-motion: reduce)');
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
        const mark=document.createElement('span');mark.className='media-info-mark';mark.textContent='ⓘ';mark.setAttribute('aria-hidden','true');
        button.append(mark);
        const panel=document.createElement('div');panel.className='media-tooltip';panel.id='media-credit-'+(++badgeId);
        button.setAttribute('aria-controls',panel.id);panel.setAttribute('aria-label','Görsel bilgisi');
        button.addEventListener('click',e=>{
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
        s.meta=meta;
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
        if(!s.schematic && !s.quiz && window.StudyFallback &&
            (s.root.matches('.reel-item') || s.started || s.landscape)) {
            s.schematic=document.createElement('div');s.schematic.className='media-schematic';
            StudyFallback.mount(s.schematic,s.note,{landscape:s.landscape});
            s.root.insertBefore(s.schematic,s.img);
        }
        if(s.schematic)s.schematic.hidden=s.quiz;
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
        return alive(s) && !s.quiz && !s.landscape && s.root.matches('.reel-item') && !motion.matches &&
            document.documentElement.dataset.effects!=='off' &&
            !!(s.entry?.videoUrl || s.note.videoUrl || s.note.video) &&
            !navigator.connection?.saveData && !document.hidden && visible(s) &&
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
                document.documentElement.dataset.effects!=='off' &&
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
            started:false,disposed:false,phase:'theme',wasActive:false,version:0,playVersion:0,videoStarted:false,videoFailed:false};
        states.set(img,s);targets.set(root,s);tracked.add(s);
        root.classList.add('media-surface');root.style.background=entry?.gradient || note.gradient ||
            'radial-gradient(ellipse at 35% 20%,#30506e,transparent 70%),linear-gradient(140deg,#243848,#142332)';
        img.loading=options.lazy===false?'eager':'lazy';img.decoding='async';
        img.alt=s.quiz?note.course+' için ders teması':(entry?.topic || note.topic || note.course)+' ile ilgili görsel';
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
    document.addEventListener('pointerdown',e=>{if(!e.target.closest('.media-attribution'))closeBadges();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')closeBadges();});
    document.addEventListener('visibilitychange',schedule);
    window.addEventListener('resize',schedule,{passive:true});
    window.addEventListener('scroll',schedule,{passive:true,capture:true});
    if(motion.addEventListener)motion.addEventListener('change',schedule);else motion.addListener?.(schedule);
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
    window.addEventListener('lessogro:preferences-changed',schedule);
    window.StudyMedia={mount,warm,reveal,prefetchNext,preview:n=>n.originalUrl || catalog[keyOf(n)]?.originalUrl || catalog[keyOf(n)]?.bg || n.bg || n.img || '',
        get:n=>catalog[keyOf(n)] || null};
})();
```

## media-sources.js

```javascript
/* Wikimedia konu çözümleyicisi: rastgele havuz yok; yalnız kartın kavramı aranır.
   Depoya fotoğraf/SVG yazmaz. Başarılı URL + lisans kaydı cihazda önbelleğe alınır. */
(() => {
  'use strict';
  const CACHE='Lessogro_MediaURLs_v3',TTL=7*86400000,queue=[],jobs=new Map(),owners=new Map(),failures=new Map(),priorities=new Map();
  const directSeeds=new Map(Object.entries(window.StudyMediaCatalog || {}).filter(([,e])=>e.bg && e.attribution?.license)
    .map(([key,e])=>[key,{bg:e.bg,attribution:e.attribution}]));
  let active=0,saved={},blockedUntil=0;try{saved=JSON.parse(StudyStorage.getItem(CACHE)) || {};}catch{}
  const clean=(value,max=180)=>{
    const doc=new DOMParser().parseFromString(String(value || ''),'text/html');
    doc.querySelectorAll('style,script,template').forEach(el=>el.remove());
    return (doc.body.textContent || '').replace(/\s+/g,' ').trim().slice(0,max);
  };
  const normalize=s=>String(s).toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const identity=r=>r.file?'commons:'+normalize(r.file):r.url?.split('?')[0];
  function claim(record,key) {
    const id=identity(record);if(!id || (owners.has(id) && owners.get(id)!==key))return false;
    owners.set(id,key);return true;
  }
  for(const [key,entry] of Object.entries(window.StudyMediaCatalog || {})) {
    if(entry.file)owners.set('commons:'+normalize(entry.file),key);
  }
  for(const [key,value] of Object.entries(saved)) {
    if(value.at && Date.now()-value.at<TTL && value.record?.url && claim(value.record,key))continue;
    delete saved[key];
  }
  function saveCache() {
    const recent=Object.entries(saved).filter(([,v])=>Date.now()-v.at<TTL)
      .sort((a,b)=>b[1].at-a[1].at).slice(0,96);
    StudyStorage.setItem(CACHE,JSON.stringify(Object.fromEntries(recent)));
  }
  function persist(key,record) {
    saved[key]={at:Date.now(),record};
    const entry=StudyMediaCatalog[key];if(entry){entry.bg=record.url;entry.attribution=record.attribution;}
    const fact=StudyBank.facts.find(f=>f.key===key);if(fact)fact.bg=record.url;
    saveCache();
  }
  function pump() {
    const priority=key=>Math.max(-1,...[...(priorities.get(key) || [])].map(fn=>fn()));
    queue.sort((a,b)=>priority(b.key)-priority(a.key));
    while(active<2 && queue.length) {
      const item=queue.shift();
      if(priority(item.key)<0){item.resolve(null);continue;}
      active++;
      Promise.resolve().then(item.run).then(item.resolve,()=>item.resolve(null)).finally(()=>{active--;pump();});
    }
  }
  async function api(language,parameters,signal) {
    const host=language==='commons'?'commons.wikimedia.org':language+'.wikipedia.org';
    const qs=new URLSearchParams({action:'query',format:'json',formatversion:'2',origin:'*',...parameters});
    const response=await fetch('https://'+host+'/w/api.php?'+qs,{signal,credentials:'omit'});
    if(response.status===429)blockedUntil=Date.now()+60000;
    if(!response.ok)throw new Error('MEDIA_UNAVAILABLE');
    const data=await response.json();if(data.error)throw new Error('MEDIA_UNAVAILABLE');return data;
  }
  const infoFields={prop:'imageinfo',iiprop:'url|size|mime|extmetadata',iiurlwidth:'960',
    iiextmetadatafilter:'Artist|LicenseShortName|LicenseUrl|ImageDescription',iiextmetadatalanguage:'en'};
  function recordFor(page,entry) {
    const info=page.imageinfo?.[0];if(!info || page.missing)return null;
    const extra=info.extmetadata || {},license=clean(extra.LicenseShortName?.value,80);
    // Wikipedia'daki adil kullanım görselleri veya belirsiz lisanslar seçilmez.
    if(!/^(CC[ -]?BY(?:[ -]?SA)?(?:\s|$)|CC0(?:\s|$)|Public domain(?:\s|$))/i.test(license))return null;
    const url=info.thumburl || info.url;
    try{const u=new URL(url);if(u.protocol!=='https:' || !/^(upload|thumb)\.wikimedia\.org$/.test(u.hostname))return null;}catch{return null;}
    if(!/^image\/(jpeg|png|webp|svg\+xml)$/.test(info.mime || ''))return null;
    if(info.width<900 && info.height<1200 && info.mime!=='image/svg+xml')return null;
    const author=clean(extra.Artist?.value,100).replace(/User:/gi,'').split(/no machine-readable|author provided|assumed/i)[0].trim();
    if(/^CC[ -]?BY/i.test(license) && !author)return null;
    let licenseUrl=extra.LicenseUrl?.value || '';
    try{const u=new URL(licenseUrl);if(u.protocol!=='https:' && u.protocol!=='http:')licenseUrl='';}catch{licenseUrl='';}
    return {url,originalUrl:url,file:String(page.title || '').replace(/^File:/,''),fit:info.mime==='image/svg+xml'?'contain':entry.fit || 'cover',
      width:info.width,height:info.height,attribution:{provider:'Wikimedia Commons',author,license,
        source:info.descriptionurl || 'https://commons.wikimedia.org/wiki/'+encodeURIComponent(page.title),licenseUrl}};
  }
  async function fileRecords(files,entry,signal) {
    if(!files.length)return [];
    const data=await api('commons',{...infoFields,titles:[...new Set(files)].slice(0,8).map(f=>'File:'+f).join('|')},signal);
    return (data.query?.pages || []).map(p=>recordFor(p,entry)).filter(Boolean);
  }
  async function articleFiles(language,titles,signal) {
    if(!titles.length)return [];
    const data=await api(language,{prop:'pageimages|pageprops',piprop:'name',redirects:'1',titles:titles.slice(0,4).join('|')},signal);
    return (data.query?.pages || []).filter(p=>!p.missing && !Object.prototype.hasOwnProperty.call(p.pageprops || {},'disambiguation')).map(p=>p.pageimage).filter(Boolean);
  }
  function pick(records,key) {
    // Uygun kayıtlarda dikeye yakın orijinal tercih edilir; dosya kimliği tekrar etmez.
    return records.slice().sort((a,b)=>Math.abs(a.width/a.height-9/16)-Math.abs(b.width/b.height-9/16)).find(r=>claim(r,key)) || null;
  }
  async function find(entry,key) {
    if(Date.now()<blockedUntil)return null;
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
    try {
      if(entry.attribution?.license && entry.bg) {
        const r={url:entry.bg,file:entry.file || null,fit:entry.fit,attribution:entry.attribution};if(claim(r,key))return r;
      }
      if(entry.file) {
        const selected=pick(await fileRecords([entry.file],entry,controller.signal),key);if(selected)return selected;
      }
      const language=entry.sourceWiki?.language || 'tr';
      const titles=entry.sourceWiki?[entry.sourceWiki.title]:entry.wikiTitles;
      const articles=await Promise.allSettled([articleFiles(language,titles,controller.signal),
        entry.englishTitle?articleFiles('en',[entry.englishTitle],controller.signal):Promise.resolve([])]);
      const files=articles.flatMap(result=>result.status==='fulfilled'?result.value:[]);
      let selected=pick(await fileRecords(files,entry,controller.signal),key);if(selected)return selected;
      const term=entry.englishTitle || entry.topic;
      // Sayısal cevap veya genel ders adına görsel aramak alakasız sonuç üretir.
      if(!/[\p{L}]{3}/u.test(term || '') || term.length>80 || StudyBank.counts[term])return null;
      const data=await api('commons',{...infoFields,generator:'search',gsrnamespace:'6',gsrlimit:'6',
        gsrsearch:'intitle:"'+String(term).replace(/["|]/g,'')+'" -filetype:pdf'},controller.signal);
      const pages=(data.query?.pages || []).filter(p=>normalize(p.title).includes(normalize(term)));
      selected=pick(pages.map(p=>recordFor(p,entry)).filter(Boolean),key);return selected;
    } catch {return null;}finally{clearTimeout(timer);}
  }
  function directUrl(value) {
    try {
      const u=new URL(value);if(u.protocol!=='https:')return '';
      if(u.hostname==='images.unsplash.com') {
        const quality=Math.min(76,Math.max(45,Number(u.searchParams.get('q')) || 68));
        u.searchParams.set('fm','webp');u.searchParams.set('q',String(quality));u.searchParams.set('fit','crop');
        u.searchParams.set('w','720');u.searchParams.set('h','1280');
      } else if(/^(thumb|upload)\.wikimedia\.org$/.test(u.hostname) && u.pathname.includes('/thumb/')) {
        // Commons yalnız standart thumbnail boyutlarını kabul eder; format eki uydurulmaz.
        u.pathname=u.pathname.replace(/\/\d+px-([^/]+)$/, '/960px-$1');
      }
      return u.href;
    }catch{return '';}
  }
  function direct(entry,key) {
    if(!entry?.bg || !entry.attribution?.license)return null;
    const url=directUrl(entry.bg);if(!url)return null;
    const record={url,originalUrl:entry.originalUrl || url,file:entry.file || null,fit:entry.fit,attribution:entry.attribution};
    return claim(record,key)?record:null;
  }
  function resolve(entry,key,priority=()=>0) {
    if(!entry)return Promise.resolve(null);
    const cached=saved[key];if(cached && Date.now()-cached.at<TTL){entry.bg=cached.record.url;return Promise.resolve(cached.record);}
    // Hazır URL, API kuyruğuna ya da Wikipedia hız sınırına takılmaz.
    const ready=direct(entry,key);if(ready)return Promise.resolve(ready);
    if(!navigator.onLine || Date.now()<blockedUntil)return Promise.resolve(null);
    if(Date.now()-(failures.get(key) || 0)<60000)return Promise.resolve(null);
    if(!priorities.has(key))priorities.set(key,new Set());
    priorities.get(key).add(priority);
    if(jobs.has(key))return jobs.get(key);
    const task=new Promise(resolve=>{queue.push({key,resolve,run:()=>find(entry,key)});pump();}).then(record=>{
      if(record){record.url=directUrl(record.url);record.originalUrl=entry.originalUrl || record.url;persist(key,record);}else failures.set(key,Date.now());return record;
    }).finally(()=>{jobs.delete(key);priorities.delete(key);});jobs.set(key,task);return task;
  }
  function invalidate(key) {
    delete saved[key];failures.set(key,Date.now());
    const entry=StudyMediaCatalog[key];if(entry){entry.bg='';entry.attribution=null;}
    saveCache();
  }
  window.addEventListener('online',()=>{
    failures.clear();blockedUntil=0;
    for(const [key,seed] of directSeeds)if(!saved[key] && StudyMediaCatalog[key])Object.assign(StudyMediaCatalog[key],seed);
  });
  window.StudyMediaSources={resolve,invalidate,directUrl};
})();
```

## media-catalog.js

```javascript
/* Zero-asset: her içerik için konu sorgusu; yerel görsel dosyası yoktur.
   bg doluysa o dosya kullanılır. Boşsa konuya ait Wikipedia/Commons kaydı çözülür. */
(() => {
  const examples=window.LessogroMediaExamples || {};
  const aliases={
    'Kaime':'Kaime','Mariana':'Mariana Trench','Astronomik birim':'Astronomical unit','Işık yılı':'Light-year',
    'Yıldız paralaksı':'Stellar parallax',"Ay'ın evreleri":'Lunar phase','Güneş tutulması':'Solar eclipse','Ay tutulması':'Lunar eclipse',
    'Kütleçekim kilidi':'Tidal locking','Gelgitin kaynağı':'Tide','Kuyruklu yıldız kuyruğu':'Comet tail',
    'Ana asteroit kuşağı':'Asteroid belt','Kuiper Kuşağı':'Kuiper belt','Oort Bulutu':'Oort cloud','Ceres':'Ceres (dwarf planet)',
    'Ganymede':'Ganymede (moon)',"Titan'ın atmosferi":'Atmosphere of Titan',"Europa'nın buz örtüsü":'Europa (moon)',
    'Ötegezegen geçişi':'Transit method','Kırmızıya kayma':'Redshift','Beyaz cüce':'White dwarf','Nötron yıldızı':'Neutron star',
    'Süpernova':'Supernova','Pulsar':'Pulsar','Kozmik mikrodalga arka plan':'Cosmic microwave background',
    'Yörüngede serbest düşüş':'International Space Station','Ribozomun görevi':'Ribosome','Lizozom':'Lysosome','Golgi aygıtı':'Golgi apparatus',
    'Granüllü endoplazmik retikulum':'Endoplasmic reticulum','Bitki hücre duvarı':'Plant cell','Fosfolipit zar':'Lipid bilayer',
    'Mitokondri':'Mitochondrion','Kloroplast':'Chloroplast','Mitoz':'Mitosis','Mayoz':'Meiosis','DNA':'DNA','RNA':'RNA',
    'Fotosentez':'Photosynthesis','Hücresel solunum':'Cellular respiration','Osmoz':'Osmosis','Difüzyon':'Diffusion',
    'Doğal seçilim':'Natural selection','Ekosistem':'Ecosystem','Besin zinciri':'Food chain','Azot döngüsü':'Nitrogen cycle',
    'Su döngüsü':'Water cycle','Karbon döngüsü':'Carbon cycle','Levha tektoniği':'Plate tectonics','Erozyon':'Erosion',
    'Deprem':'Earthquake','Volkan':'Volcano','Muson':'Monsoon','Coriolis etkisi':'Coriolis force','Okyanus akıntıları':'Ocean current',
    'Kütle ve ağırlık':'Mass versus weight','Newton hareket yasaları':"Newton's laws of motion",'Eylemsizlik':'Inertia',
    'Kaldırma kuvveti':"Archimedes' principle",'Doppler etkisi':'Doppler effect','Ohm yasası':"Ohm's law",'Manyetik alan':'Magnetic field',
    'Elektromanyetik indüksiyon':'Electromagnetic induction','Kırılma':'Refraction','Kırınım':'Diffraction',
    'Fotoelektrik olay':'Photoelectric effect','Atom':'Atom','İzotop':'Isotope','İyonik bağ':'Ionic bonding','Kovalent bağ':'Covalent bond',
    'Metalik bağ':'Metallic bonding','Periyodik tablo':'Periodic table','Katalizör':'Catalysis','Kromatografi':'Chromatography',
    'Damıtma':'Distillation','Polimer':'Polymer','Mol':'Mole (unit)','pH':'PH','Pisagor':'Pythagorean theorem',
    'Pi sayısı':'Pi','Fibonacci':'Fibonacci sequence','Olasılık':'Probability','Türev':'Derivative','İntegral':'Integral',
    'Femur':'Femur','Kalp':'Heart','İnsülin':'Insulin','Trombosit':'Platelet','Aşılama':'Vaccination',
    'Göbeklitepe':'Göbekli Tepe','Çatalhöyük':'Çatalhöyük','Kadeş':'Egyptian–Hittite peace treaty',
    'Selimiye':'Selimiye Mosque, Edirne','Ayasofya':'Hagia Sophia','Mona Lisa':'Mona Lisa',
    'Lovelace':'Ada Lovelace','İşlemci':'Central processing unit','HTTPS':'HTTPS','Makine öğrenmesi':'Machine learning'
  };
  const hues={Tarih:30,'Coğrafya':165,'Vatandaşlık':43,'Müzecilik':36,Edebiyat:335,Psikoloji:260,
    Astronomi:226,Biyoloji:142,Sanat:315,Felsefe:275,Fizik:193,Kimya:171,Matematik:214,'Tıp':351,'Müzik':287,Mimari:39,Teknoloji:200};
  // Eski kartlarda topic bazen yalnız "2", "1924", "çapına" gibi cevap sözcüğüydü.
  // Metindeki açık kavramdan konu üret; sayısal cevabı görsel araması olarak kullanma.
  const legacyHints=[
    [/Doğu Anadolu/i,'Doğu Anadolu Bölgesi','Eastern Anatolia Region'],
    [/TBMM seçim/i,'Türkiye genel seçimleri','Elections in Turkey'],
    [/Topkapı Sarayı/i,'Topkapı Sarayı','Topkapı Palace'],
    [/milletvekili sayısı/i,'Türkiye Büyük Millet Meclisi','Grand National Assembly of Turkey'],
    [/milletvekili seçil/i,'Türkiye milletvekili seçimleri','Elections in Turkey'],
    [/pi sayısı/i,'Pi sayısı','Pi'],[/En küçük asal/i,'Asal sayı','Prime number'],
    [/üçgenin iç açı/i,'Üçgenin iç açıları','Triangle'],[/sıfırıncı kuvvet/i,'Üslü sayılar','Exponentiation'],
    [/en uzun kemik/i,'Uyluk kemiği','Femur'],[/trombosit/i,'Trombosit','Platelet'],
    [/İnsülin hormonu/i,'İnsülin','Insulin'],[/telli çalgı|yaylı çalgı/i,'Yaylı ve telli çalgılar','String instrument'],
    [/forte.*piano/i,'Müzikte gürlük','Dynamics (music)'],[/8 bit/i,'Bayt','Byte'],
    [/paketler halinde/i,'Ağ paketleri','Network packet'],[/şifrelenerek|HTTPS/i,'HTTPS','HTTPS'],
    [/bilgisayarın beyni/i,'İşlemci','Central processing unit'],[/makine öğrenmesi/i,'Makine öğrenmesi','Machine learning'],
    [/Altının simgesi/i,'Altın','Gold'],[/sodyum klorür/i,'Sodyum klorür','Sodium chloride'],
    [/paslanması/i,'Paslanma','Rust'],[/Süblimleşme|süblimleşme/i,'Süblimleşme','Sublimation (phase transition)'],
    [/güneş.*en sıcak gezegen/i,'Venüs','Venus'],[/ışık.*300.000/i,'Işık hızı','Speed of light'],
    [/ışık.*8 dakika/i,'Güneş ışığı','Sunlight'],[/beynin enerji/i,'İnsan beyni','Human brain'],
    [/gazeldir/i,'Gazel','Ghazal'],[/ilahilerle/i,'Yunus Emre','Yunus Emre'],
    [/Feride.*|Çalıkuşu/i,'Çalıkuşu','Çalıkuşu'],[/Danıştay/i,'Danıştay','Council of State (Turkey)']
  ];
  function fileName(url) {
    try {
      const u=new URL(url),p=u.pathname.split('/').filter(Boolean);
      if(!/(^|\.)(wikimedia|wikipedia)\.org$/.test(u.hostname))return '';
      const special=p.findIndex(x=>/^Special:(FilePath|Redirect)$/i.test(x));
      if(special>=0)return decodeURIComponent(p.slice(special+1).filter(x=>x!=='file').join('/'));
      const i=p.indexOf('commons');if(i>=0)return decodeURIComponent(p[i+(p[i+1]==='thumb'?4:3)] || '');
    } catch {}return '';
  }
  const catalog={},files=new Set();
  for(const f of StudyBank.facts) {
    const override=examples[f.key] || {};
    const hint=f.key.startsWith('legacy-')?legacyHints.find(([pattern])=>pattern.test(f.text)):null;
    const topic=override.topic || f.mediaTopic || hint?.[1] || f.topic;
    const seed=StudyBank.hash(f.key),hue=hues[f.course] || 210;
    let bg=override.bg || (override.reset?'':f.bg || f.img || ''),file=fileName(bg);
    // Aynı Wikimedia dosyasının farklı boyutlarını farklı arka plan sayma.
    if(file && files.has(file.toLowerCase())){bg='';file='';}else if(file)files.add(file.toLowerCase());
    if(bg && !/^https:\/\//.test(bg))bg='';
    const simplified=String(topic || '').replace(/\s+(görevi|kaynağı|yapısı|özellikleri|kavramı)$/i,'');
    const candidates=[topic,simplified];
    if(f.visual?.focus && String(topic).toLocaleLowerCase('tr').includes(String(f.visual.focus).toLocaleLowerCase('tr')))
      candidates.push(f.visual.focus);
    const wikiTitles=[...new Set(candidates.filter(t=>/[\p{L}]{3}/u.test(t || '') && String(t).length<90))];
    let sourceWiki=null;
    try {const u=new URL(f.source);if(!override.reset && /^[a-z-]+\.wikipedia\.org$/.test(u.hostname) && u.pathname.startsWith('/wiki/'))
      sourceWiki={language:u.hostname.split('.')[0],title:decodeURIComponent(u.pathname.slice(6)).replace(/_/g,' ')};}catch{}
    const originalUrl=override.originalUrl || (!override.reset?f.originalUrl:'') || '';
    const entry={id:f.id,topic,bg,originalUrl,file,sourceWiki,wikiTitles,englishTitle:override.englishTitle || hint?.[2] || aliases[topic] || null,
      gradient:`radial-gradient(ellipse at ${25+seed%51}% ${15+(seed>>>8)%46}%,hsla(${hue},65%,50%,.48),transparent 70%),linear-gradient(${125+seed%61}deg,hsl(${hue},42%,24%),hsl(${hue+22},38%,14%))`,
      fit:override.fit || (/\.svg(?:\?|$)/i.test(bg)?'contain':'cover'),videoUrl:override.videoUrl || f.videoUrl || null,
      attribution:override.attribution || null};
    catalog[f.key]=entry;Object.assign(f,{bg,originalUrl,videoUrl:entry.videoUrl,mediaTopic:topic});
  }
  window.StudyMediaCatalog=catalog;
})();
```

## media.css

```css
/* Telefon düzeninden sonra yüklenir. Medya katmanları ders/lig kontrollerinin altındadır. */
.media-surface { position:relative; isolation:isolate; overflow:hidden; }
.reel-item.media-surface { background-color:#183044; }
.media-fallback { opacity:1; background:transparent; }
.reel-item .bg-media.media-fallback { z-index:0; object-fit:cover; object-position:center top; }
.media-photo,.media-video {
    position:absolute; inset:0; width:100%; height:100%; object-fit:cover;
    opacity:0; transition:opacity .48s ease; pointer-events:none;
}
.media-photo { z-index:1; }
.media-video { z-index:2; }
.media-photo.media-ready,.media-video.media-ready { opacity:1; }
.media-surface .reel-overlay { z-index:3; }
.reel-item.media-surface .content-area { padding-bottom:42px; }
.reel-item.media-surface .bg-media,.reel-item.media-surface .media-photo {
    animation:mediaKenBurns 28s ease-in-out infinite alternate;
    animation-play-state:paused; transform-origin:50% 35%; will-change:auto;
}
.reel-item.media-moving .bg-media,.reel-item.media-moving .media-photo {
    animation-play-state:running;
}
.reel-item.media-surface.paused .bg-media,.reel-item.media-surface.paused .media-photo { animation-play-state:paused; }
@keyframes mediaKenBurns {
    from { transform:scale(1) translate3d(0,0,0); }
    to { transform:scale(1.065) translate3d(-.7%,-.6%,0); }
}
.quiz-reel .media-photo { filter:saturate(1.08); }
.media-attribution { position:absolute; z-index:15; left:8px; bottom:6px; max-width:calc(100% - 74px); }
.media-info {
    width:44px; height:44px; display:flex; align-items:center; justify-content:center;
    padding:0; border:0; border-radius:50%; color:#f3f7fc; background:transparent;
    cursor:pointer; touch-action:manipulation; -webkit-tap-highlight-color:transparent;
}
.media-info-mark {
    display:flex; align-items:center; justify-content:center; width:25px; height:25px;
    border-radius:50%; font-size:17px; line-height:1;
    background:rgba(20,30,43,.68); border:1px solid rgba(255,255,255,.2);
    backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px);
}
.media-info:focus-visible { outline:2px solid #91caff; outline-offset:1px; }
.media-tooltip {
    position:absolute; left:4px; bottom:42px;
    width:min(280px,calc(100vw - 90px)); max-height:210px; max-height:min(210px,40dvh); overflow-y:auto;
    padding:10px 12px; background:rgba(18,28,41,.97); border:1px solid rgba(255,255,255,.16);
    border-radius:12px; box-shadow:0 8px 30px #0005; color:#e3edf8;
    font-size:11px; line-height:1.55; overflow-wrap:anywhere;
    visibility:hidden; opacity:0; pointer-events:none; transition:opacity .16s ease;
}
.media-attribution.is-open .media-tooltip { visibility:visible; opacity:1; pointer-events:auto; }
@media (hover:hover) and (pointer:fine) {
    .media-attribution:hover .media-tooltip { visibility:visible; opacity:1; pointer-events:auto; }
}
.media-credit-line { font-weight:600; }
.media-tooltip small { display:block; margin-top:5px; font-size:10px; color:#afc1d3; }
.media-credit-links { display:flex; gap:12px; margin-top:5px; }
.media-credit-links a { color:#a9d6ff; text-decoration:underline; text-underline-offset:2px; padding:6px 0; }
.cz-visual.media-surface {
    --media-height:150px; display:grid; grid-template-columns:minmax(0,1fr);
    grid-template-rows:var(--media-height) auto;
}
.cz-visual.media-surface img.media-fallback {
    grid-column:1; grid-row:1; width:100%; height:var(--media-height); object-fit:contain;
}
.cz-visual .media-photo,.cz-visual .media-video { height:var(--media-height); object-fit:contain; }
.cz-visual figcaption { grid-column:1; grid-row:2; position:relative; z-index:3; min-width:0; padding:6px 40px; }
.cz-visual .media-attribution { left:0; bottom:0; max-width:100%; }
.cz-visual .media-tooltip { max-height:calc(var(--media-height) - 8px); width:min(275px,calc(100vw - 82px)); bottom:40px; }
.grid-note::before { display:none; }
.grid-photo.media-fallback { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; z-index:0; }
.grid-note .like-count { top:5px; bottom:auto; z-index:4; }
.grid-note .media-attribution { left:0; bottom:0; max-width:100%; }
.grid-note .media-tooltip { left:0; bottom:40px; width:calc(100% - 4px); min-width:70px; max-height:calc(100% - 44px); }
.grid-note .media-attribution { width:100%; pointer-events:none; }
.grid-note .media-info,.grid-note .media-tooltip { pointer-events:auto; }
.grid-note .media-tooltip { pointer-events:none; }
.grid-note .media-attribution.is-open .media-tooltip { pointer-events:auto; }
@media (hover:hover) and (pointer:fine) { .grid-note .media-attribution:hover .media-tooltip { pointer-events:auto; } }
.grid-note .media-info-mark { width:22px; height:22px; font-size:15px; }
@media (max-height:700px) { .cz-visual.media-surface { --media-height:112px; } }
@media (max-height:520px) { .cz-visual.media-surface { --media-height:88px; } }
@media (prefers-reduced-motion:reduce) {
    .reel-item.media-surface .bg-media,.reel-item.media-surface .media-photo { animation:none; transform:none; }
    .media-photo,.media-video,.media-tooltip { transition:none; }
}

/* Tema katmanı görüntü olmadan da reel/soru alanını doldurur. */
.media-surface{background-color:#244957}
.cz-visual.media-surface{min-height:var(--media-height)}
.cz-visual .media-photo{object-position:center}

/* v20: yükleme durumunun tek sahibi medya motorudur; eski blur-up stilleri kilitlemez. */
.media-surface .media-photo,.media-surface .media-video {
    display:block;box-sizing:border-box;width:100%;height:100%;max-width:none;max-height:none;
    object-position:center;filter:none;transition:opacity .28s ease,filter .28s ease;
}
.media-surface .media-photo[hidden],.media-surface .media-video[hidden],
.media-surface .media-fallback[hidden] {display:none!important}
.media-surface .media-photo.media-ready {opacity:1!important;filter:none!important}
.media-surface .media-photo.media-fit-contain {background:#182533}
.reel-item.media-surface .media-photo.media-fit-contain {animation:none;transform:none}
.media-surface[data-media-state="loading"] .media-photo,
.media-surface[data-media-state="theme"] .media-photo {opacity:0!important;filter:none!important}
/* Kuyruğun ürettiği tam bitmap dışında blur/yarım görsel gösterilmez. */
.media-photo.opacity-0 {opacity:0}
.media-photo.opacity-100 {opacity:1}
.cz-visual.media-surface .media-photo,.cz-visual.media-surface .media-video {height:var(--media-height)}
@media (prefers-reduced-motion:reduce) {
    .media-surface .media-photo,.media-surface .media-video {transition:none}
}

/* Ağdan bağımsız gerçek konu çizimi. SVG DOM'da üretilir, depolamaya yazılmaz. */
.media-schematic {
    position:absolute;inset:0;z-index:0;pointer-events:none;
    width:100%;height:100%;opacity:1;transition:opacity .28s ease;
}
.media-schematic[hidden] {display:none!important}
.media-schematic svg {display:block;width:100%;height:100%}
.media-surface[data-media-state="ready"] .media-schematic {opacity:0}
.grid-note .media-schematic svg {width:100%;height:100%}
.cz-visual .media-schematic {height:var(--media-height)}
@media (prefers-reduced-motion:reduce) {.media-schematic {transition:none}}
```

## sw.js

```javascript
/* Lessogro — Service Worker (v31)
   Uygulama kabuğu: önce ağ, çevrimdışıysa önbellek (eski sürüm app.js/style.css'in takılı kalmasını önler).
   Müzik/görsel isteklerine DOKUNMAZ. */

const CACHE = 'lessogro-v31';
const SHELL = ['./', 'index.html', 'style.css', 'responsive.css', 'viewport.js', 'storage.js', 'fallback-scenes.js', 'fallback-visuals.js', 'media.css', 'media-catalog.js', 'media-sources.js', 'media-engine.js', 'photos.js', 'facts.js', 'config.js', 'leaderboard-reader.js', 'supabase.js', 'backend-league.js', 'extra-facts-science.js', 'extra-facts-social.js', 'extra-facts-humanities.js', 'content-engine.js', 'audio-dna.js', 'app.js', 'cloze.js', 'cloze.css', 'league.js', 'league.css', 'icons.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
SHELL.push('password-reset.js', 'password-reset.css');
SHELL.push('image-loader.js', 'preferences.js', 'preferences.css');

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

