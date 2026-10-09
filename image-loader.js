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
