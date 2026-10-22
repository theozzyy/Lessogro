/* İlk boyamadan önce tema; Profil > Ayarlar için kalıcı cihaz tercihleri.
 * Klasik betik köprüsü mevcut app.js / FocusAudio global sözleşmesini korur. */
(() => {
    'use strict';
    const KEY = 'Lessogro_Preferences_v1';
    const LEGACY_AUDIO_KEY = 'Lessogro_AudioPrefs_v1';
    const DEFAULTS = Object.freeze({ theme:'dark', effects:false, feedCourse:'all' });
    const storage = window.StudyStorage;
    const read = key => {
        try {
            const value = JSON.parse(storage?.getItem(key) || 'null');
            return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
        } catch { return null; }
    };
    const normalize = value => ({
        theme:value?.theme === 'light' ? 'light' : DEFAULTS.theme,
        scopeLevel:['A1','A2','B1','B2','C1','C2','9. Sınıf','10. Sınıf','11. Sınıf','12. Sınıf'].includes(value?.scopeLevel) ? value.scopeLevel : '',
        effects:typeof value?.effects === 'boolean' ? value.effects : DEFAULTS.effects,
        feedCourse:typeof value?.feedCourse === 'string' && value.feedCourse.trim().length > 0
            && value.feedCourse.trim().length <= 80 ? value.feedCourse.trim() : DEFAULTS.feedCourse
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
            ? 'Ses efektleri açık. Müzik tercihin ayrı tutulur.'
            : 'Ses efektleri kapalı. Müzik tercihin ayrı tutulur.';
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
        // data-effects yalnız SFX durumunu bildirir; görsel hareketi değiştirmez.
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
        setFeedCourse:course => typeof course === 'string' && course.trim().length > 0 && course.trim().length <= 80
            ? update({feedCourse:course.trim(),scopeLevel:''}) : false,
        setScope:(course,level='') => typeof course === 'string' && course.trim().length > 0 && course.trim().length <= 80
            ? update({feedCourse:course.trim(),scopeLevel:level}) : false,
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
