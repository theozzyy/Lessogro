/* V107: DersKaydır merkezi ses (SFX + ortak AudioContext) ve dokunsal geri bildirim (Haptics) motoru.
 * Synth (app.js), FocusAudio (cloze.js), duels.js ve quests.js aynı bağlam ve kuralları paylaşır. */
(() => {
    'use strict';

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    let sharedCtx = null;
    let masterGain = null;
    let noiseBuffer = null;

    function isEffectsEnabled() {
        try {
            const prefs = window.StudyPreferences?.get?.();
            if (prefs && typeof prefs.effects === 'boolean') return prefs.effects;
        } catch { }
        return document.documentElement.dataset.effects !== 'off';
    }

    function ensureContext() {
        if (!AudioCtx) return null;
        if (!sharedCtx) {
            sharedCtx = new AudioCtx();
            masterGain = sharedCtx.createGain();
            masterGain.gain.value = 0.72;
            masterGain.connect(sharedCtx.destination);
        }
        if (sharedCtx.state === 'suspended') {
            sharedCtx.resume().catch(() => { });
        }
        return sharedCtx;
    }

    function getNoiseBuffer(ctx) {
        if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
        const len = Math.floor(ctx.sampleRate * 0.12);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.25));
        }
        noiseBuffer = buf;
        return buf;
    }

    function tone(ctx, freq, startOffset, duration, gainPeak, type = 'sine', endFreq = null) {
        const now = ctx.currentTime + startOffset;
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const g = ctx.createGain();
        const og = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(Math.min(4800, freq * 4.2), now);

        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq && endFreq !== freq) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
        }

        // Yumuşak akustik marimba/çan hissi için hafif 2. harmonik katmanı
        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(freq * 2, now);
        og.gain.setValueAtTime(0.14, now);
        og.gain.exponentialRampToValueAtTime(0.001, now + Math.max(0.04, duration * 0.6));

        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(gainPeak, now + 0.009);
        g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(filter);
        overtone.connect(og);
        og.connect(filter);
        filter.connect(g);
        g.connect(masterGain);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + duration + 0.02);
        overtone.stop(now + duration + 0.02);
    }

    function clickNoise(ctx, startOffset, cutoff, duration, gainPeak) {
        const now = ctx.currentTime + startOffset;
        const src = ctx.createBufferSource();
        src.buffer = getNoiseBuffer(ctx);
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(cutoff, now);
        filter.Q.setValueAtTime(2.2, now);

        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(gainPeak, now + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        src.connect(filter);
        filter.connect(g);
        g.connect(masterGain);
        src.start(now);
        src.stop(now + duration + 0.01);
    }

    function play(kind) {
        if (!isEffectsEnabled()) return false;
        let ctx;
        try { ctx = ensureContext(); } catch { return false; }
        if (!ctx) return false;
        try {
            switch (kind) {
                case 'tap':
                    clickNoise(ctx, 0, 1400, 0.035, 0.09);
                    tone(ctx, 640, 0, 0.045, 0.055, 'sine', 520);
                    break;
                case 'swipe':
                    clickNoise(ctx, 0, 920, 0.055, 0.065);
                    tone(ctx, 320, 0, 0.06, 0.035, 'sine', 420);
                    break;
                case 'like':
                    tone(ctx, 587.33, 0, 0.09, 0.11, 'sine', 659.25);
                    tone(ctx, 880, 0.055, 0.16, 0.13, 'sine');
                    break;
                case 'save':
                    tone(ctx, 659.25, 0, 0.09, 0.09, 'sine');
                    tone(ctx, 987.77, 0.06, 0.18, 0.11, 'sine');
                    break;
                case 'ok':
                    tone(ctx, 523.25, 0, 0.13, 0.13, 'sine');
                    tone(ctx, 659.25, 0.065, 0.22, 0.15, 'sine');
                    break;
                case 'combo':
                    tone(ctx, 523.25, 0, 0.12, 0.12, 'sine');
                    tone(ctx, 659.25, 0.055, 0.14, 0.13, 'sine');
                    tone(ctx, 783.99, 0.11, 0.16, 0.14, 'sine');
                    tone(ctx, 1046.5, 0.165, 0.28, 0.15, 'sine');
                    break;
                case 'bad':
                    tone(ctx, 246.94, 0, 0.14, 0.11, 'triangle', 196);
                    tone(ctx, 185, 0.07, 0.19, 0.09, 'sine', 155);
                    break;
                case 'hint':
                    tone(ctx, 783.99, 0, 0.11, 0.08, 'sine');
                    tone(ctx, 1174.66, 0.05, 0.18, 0.07, 'sine');
                    break;
                case 'coin':
                    tone(ctx, 987.77, 0, 0.08, 0.12, 'sine');
                    tone(ctx, 1318.51, 0.06, 0.24, 0.14, 'sine');
                    break;
                case 'win':
                case 'questClaim':
                    tone(ctx, 523.25, 0, 0.16, 0.12, 'sine');
                    tone(ctx, 659.25, 0.07, 0.18, 0.13, 'sine');
                    tone(ctx, 783.99, 0.14, 0.2, 0.14, 'sine');
                    tone(ctx, 1046.5, 0.21, 0.36, 0.16, 'sine');
                    break;
                case 'duelStart':
                    tone(ctx, 440, 0, 0.11, 0.11, 'triangle');
                    tone(ctx, 554.37, 0.09, 0.11, 0.12, 'triangle');
                    tone(ctx, 880, 0.18, 0.26, 0.15, 'sine');
                    break;
                case 'duelTick':
                    clickNoise(ctx, 0, 1850, 0.03, 0.1);
                    tone(ctx, 880, 0, 0.045, 0.06, 'sine');
                    break;
                case 'duelWin':
                    tone(ctx, 523.25, 0, 0.15, 0.13, 'sine');
                    tone(ctx, 659.25, 0.08, 0.15, 0.13, 'sine');
                    tone(ctx, 783.99, 0.16, 0.18, 0.14, 'sine');
                    tone(ctx, 1046.5, 0.24, 0.42, 0.17, 'sine');
                    break;
                case 'duelLose':
                    tone(ctx, 392, 0, 0.16, 0.1, 'sine');
                    tone(ctx, 349.23, 0.11, 0.18, 0.1, 'sine');
                    tone(ctx, 293.66, 0.22, 0.3, 0.11, 'sine');
                    break;
                default:
                    tone(ctx, 587.33, 0, 0.08, 0.07, 'sine');
            }
            return true;
        } catch {
            return false;
        }
    }

    const Haptics = Object.freeze({
        impact(style = 'light') {
            try {
                const capHaptics = window.Capacitor?.Plugins?.Haptics;
                if (capHaptics?.impact) {
                    const map = { light: 'LIGHT', medium: 'MEDIUM', heavy: 'HEAVY' };
                    capHaptics.impact({ style: map[style] || 'LIGHT' }).catch(() => { });
                    return true;
                }
                if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) {
                    const ms = style === 'heavy' ? 28 : style === 'medium' ? 18 : 10;
                    navigator.vibrate(ms);
                    return true;
                }
            } catch { }
            return false;
        },
        notify(type = 'success') {
            try {
                const capHaptics = window.Capacitor?.Plugins?.Haptics;
                if (capHaptics?.notification) {
                    const map = { success: 'SUCCESS', warning: 'WARNING', error: 'ERROR' };
                    capHaptics.notification({ type: map[type] || 'SUCCESS' }).catch(() => { });
                    return true;
                }
                if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) {
                    const patterns = {
                        success: [16, 32, 22],
                        warning: [24, 28, 24],
                        error: [42, 36, 42]
                    };
                    navigator.vibrate(patterns[type] || 18);
                    return true;
                }
            } catch { }
            return false;
        },
        selection() {
            try {
                const capHaptics = window.Capacitor?.Plugins?.Haptics;
                if (capHaptics?.selectionChanged) {
                    capHaptics.selectionChanged().catch(() => { });
                    return true;
                }
                if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) {
                    navigator.vibrate(8);
                    return true;
                }
            } catch { }
            return false;
        }
    });

    window.StudyHaptics = Haptics;
    window.StudySound = Object.freeze({
        getContext: ensureContext,
        getMasterGain: () => { ensureContext(); return masterGain; },
        isEnabled: isEffectsEnabled,
        play,
        haptic: Haptics
    });
})();
