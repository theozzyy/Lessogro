/* Lessogro v34: saf Mürekkep hesabı. Kalıcı yazımı cloze.js/changeWallet yapar. */
(() => {
    'use strict';

    const MAX = 5;
    const INTERVAL_MS = 30 * 60 * 1000;
    const COST = 30;
    const RECEIPTS = 512;
    const MAX_TIME = 8640000000000000 - INTERVAL_MS;

    const object = value => value && typeof value === 'object' && !Array.isArray(value);
    const timestamp = value => Number.isSafeInteger(value) && value > 0 && value <= MAX_TIME;
    const identifier = value => typeof value === 'string' && value.length > 0 && value.length <= 256;
    function nowValue(value) {
        return timestamp(value) ? value : Date.now();
    }
    function cleanReceipts(value) {
        if (!Array.isArray(value)) return [];
        return [...new Set(value.filter(id => typeof id === 'string' && id.length > 0 && id.length <= 1100))]
            .slice(-RECEIPTS);
    }
    function receipt(roundId, questionKey) {
        // JSON çifti, anahtarlardaki ':' gibi karakterlerle çakışmaz.
        return identifier(roundId) && identifier(questionKey) ? JSON.stringify([roundId, questionKey]) : '';
    }
    function validInk(value) {
        return object(value) && value.version === 1
            && Number.isInteger(value.level) && value.level >= 0 && value.level <= MAX
            && (value.level === MAX ? value.nextAt === 0 : timestamp(value.nextAt)
                && value.nextAt > value.lastObservedAt && value.nextAt - value.lastObservedAt <= INTERVAL_MS)
            && timestamp(value.lastObservedAt)
            && Array.isArray(value.consumed) && Array.isArray(value.purchases);
    }

    /**
     * StudyStorage/günlük cüzdan kaydını değiştirmeden görünümünü hesaplar.
     * nextAt bir sonraki yenilenmenin mutlak zamanı; tam doluyken 0'dır.
     * Uygulama kapalıyken geçen süre için interval/timer çalışmasına ihtiyaç yoktur.
     */
    function state(record, now = Date.now()) {
        const observed = nowValue(now);
        const raw = object(record) ? record.ink : undefined;
        const missing = raw === undefined;
        const valid = validInk(raw);
        let ink;
        if (missing) {
            // İlk kurulum / önceki sürümden geçiş, bakiye 50'yi etkilemez.
            ink = { version:1, level:MAX, nextAt:0, lastObservedAt:observed, consumed:[], purchases:[] };
        } else if (valid) {
            ink = { version:1, level:raw.level, nextAt:raw.nextAt,
                lastObservedAt:raw.lastObservedAt,
                consumed:cleanReceipts(raw.consumed), purchases:cleanReceipts(raw.purchases) };
        } else {
            // Bozuk mevcut kayıt bedelsiz 5 kademe üretmez. Geçerli makbuzları koru.
            const lastObservedAt = object(raw) && timestamp(raw.lastObservedAt)
                ? Math.max(observed, raw.lastObservedAt) : observed;
            ink = { version:1, level:0, nextAt:lastObservedAt + INTERVAL_MS, lastObservedAt,
                consumed:cleanReceipts(raw?.consumed), purchases:cleanReceipts(raw?.purchases) };
        }

        // Saat geri alınmışsa daha önce görülmüş zamandan geriye gidip serbest
        // yenilenme başlatılmaz. Countdown gerçek yerel saatten hesaplanır.
        const effectiveNow = Math.max(observed, ink.lastObservedAt);
        let regenerated = 0;
        if (ink.level < MAX && effectiveNow >= ink.nextAt) {
            const elapsedSteps = Math.floor((effectiveNow - ink.nextAt) / INTERVAL_MS) + 1;
            regenerated = Math.min(MAX - ink.level, elapsedSteps);
            ink.level += regenerated;
            ink.nextAt = ink.level === MAX ? 0 : ink.nextAt + elapsedSteps * INTERVAL_MS;
        }
        if (ink.level === MAX) ink.nextAt = 0; // Dolu hokkada süre birikmez.
        ink.lastObservedAt = effectiveNow;
        const remainingMs = ink.nextAt ? Math.max(0, ink.nextAt - observed) : 0;
        const needsCommit = missing || !valid || ink.level !== raw.level || ink.nextAt !== raw.nextAt
            || ink.consumed.length !== raw.consumed.length || ink.purchases.length !== raw.purchases.length;
        return { level:ink.level, nextAt:ink.nextAt, remainingMs, full:ink.level === MAX,
            canBuy:ink.level < MAX, exhausted:ink.level === 0, regenerated, needsCommit, ink };
    }

    function plan(view, action, detail = {}, delta = 0, paid = false) {
        return { delta, record:{ ink:view.ink }, requireLock:true, requirePersistent:paid,
            result:{ kind:'ink', action, level:view.ink.level, nextAt:view.ink.nextAt,
                exhausted:view.ink.level === 0, consumed:false, purchased:false,
                regenerated:view.regenerated, ...detail } };
    }

    function regenerate(record, now = Date.now()) {
        const view = state(record, now);
        return plan(view, 'regenerate', { reason:view.regenerated ? 'regenerated' : 'unchanged' });
    }

    /** Her soru (roundId + fact.key) yanlış olduğunda yalnızca ilk kez tüketilir. */
    function consume(record, roundId, questionKey, now = Date.now()) {
        const view = state(record, now), id = receipt(roundId, questionKey);
        if (!id) return plan(view, 'consume', { reason:'invalid' });
        if (view.ink.consumed.includes(id)) return plan(view, 'consume', { reason:'duplicate' });
        if (!view.ink.level) return plan(view, 'consume', { reason:'empty' });
        const wasFull = view.ink.level === MAX;
        view.ink.level--;
        view.ink.consumed = [...view.ink.consumed, id].slice(-RECEIPTS);
        if (wasFull) view.ink.nextAt = view.ink.lastObservedAt + INTERVAL_MS;
        // Birden fazla yanlış, devam eden 30 dakikalık zamanı sıfırlamaz.
        return plan(view, 'consume', { reason:'consumed', consumed:true, receipt:id }, 0, true);
    }

    /**
     * Kullanıcı onayladıktan sonra changeWallet'ın kilitli callback'inde çağrılır.
     * Bakiye, +1 kademe ve makbuz aynı JSON yazımında atomik olarak tamamlanır.
     */
    function purchase(balance, record, transactionId, now = Date.now()) {
        const view = state(record, now);
        if (!identifier(transactionId)) return plan(view, 'purchase', { reason:'invalid' });
        if (view.ink.purchases.includes(transactionId))
            return plan(view, 'purchase', { reason:'duplicate', transactionId });
        if (view.full) return plan(view, 'purchase', { reason:'full' });
        if (!Number.isSafeInteger(balance) || balance < COST)
            return plan(view, 'purchase', { reason:'insufficient' });
        view.ink.level++;
        if (view.ink.level === MAX) view.ink.nextAt = 0;
        view.ink.purchases = [...view.ink.purchases, transactionId].slice(-RECEIPTS);
        // 5/5'e erişmedikçe nextAt aynen korunur; her satın alma sadece +1'dir.
        return plan(view, 'purchase', { reason:'purchased', purchased:true, transactionId,
            cost:COST, added:1 }, -COST, true);
    }

    window.StudyInk = Object.freeze({ MAX, INTERVAL_MS, COST, RECEIPTS, state, regenerate, consume, purchase });
})();
