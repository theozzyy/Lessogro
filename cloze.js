/* Lessogro — cloze.js v3 (Boşluk Doldurma + 4 Şıklı Test + Puan Sistemi + Skor Tablosu). app.js'ten SONRA yüklenir; app.js'e dokunmaz.
   Soru verisi: facts.js içindeki her bilginin `blank` (anahtar terim) ve `wrong` (3 yanlış şık) alanları. */
(() => {
const TOTAL = 6, TR = 'abcçdefgğhıijklmnoöprsştuüvyz', DIG = '0123456789', KEY = 'Lessogro_ClozeProg_v1';
const PRAISE = ['Harika gidiyorsun!', 'Tam isabet!', 'Süpersin!', 'Muhteşem!'];
const API = 'https://superagent-7c434f7f.base44.app/functions/';
const PENDING_KEY = 'Lessogro_ScorePending_v1';
const POINTS_FULL = 100;                       // tur = 100 puan
const g = id => document.getElementById(id);
const lc = s => s.toLocaleLowerCase('tr'), uc = s => s.toLocaleUpperCase('tr');
const isCh = c => /^[\p{L}\p{N}]$/u.test(c);
const prog = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const saveProg = p => { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { } };
let S = null;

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
<div class="cz-tabs" role="tablist"><button id="cz-tab-quiz" class="cz-tabbtn on" role="tab" aria-selected="true"><span data-ico="pencil" data-size="16"></span>Test</button><button id="cz-tab-board" class="cz-tabbtn" role="tab" aria-selected="false"><span data-ico="trophy" data-size="16"></span>Lig</button></div>
<div id="cz-quizview" class="cz-view">
<div class="cz-top"><button id="cz-close" class="cz-close" aria-label="Turdan çık"><span data-ico="close" data-size="22"></span></button><div class="cz-bar"><div id="cz-fill" class="cz-fill"></div></div><button id="cz-snd" class="cz-snd" aria-label="Sesi aç/kapat"></button></div>
<div class="cz-stage">${MASCOT}
<div id="cz-play"><div id="cz-course" class="cz-course"></div><div id="cz-prompt" class="cz-prompt"></div><p id="cz-sentence" class="cz-sentence"></p>
<div id="cz-cloze"><input id="cz-input" class="cz-hid" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Cevabı yaz">
<div id="cz-bank" class="cz-bank"></div>
<div class="cz-actions"><button id="cz-del" class="cz-del" aria-label="Sil"><span data-ico="backsp" data-size="22"></span></button><button id="cz-check" class="cz-check" disabled>Kontrol Et</button></div></div>
<div id="cz-mc" role="group" aria-label="Seçenekler"></div></div>
<div id="cz-end" class="cz-end" hidden></div></div>
<div id="cz-drawer" class="cz-drawer" aria-live="polite"></div></div>
<div id="cz-boardview" class="cz-view" hidden><div id="cz-board" class="cz-board"></div></div></div>`;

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
    return { f, id: x.i, kind, i, word, retried: false, opts: kind === 'mc' ? shuffle([word, ...f.wrong.slice(0, 3)]) : null };
}
function start() {
    const P = prog(), seen = new Set(P.seen || []);
    const all = (typeof baseFacts !== 'undefined' ? baseFacts : []).map((f, i) => ({ f, i }))
        .filter(x => x.f.blank && Array.isArray(x.f.wrong) && x.f.wrong.length >= 3 && locate(x.f.text, x.f.blank) >= 0);
    const cat = (typeof currentCategory === 'string' && currentCategory !== 'all') ? currentCategory : null;
    let list = all.filter(x => !cat || x.f.course === cat);
    if (list.length < 4) list = all;
    const pick = shuffle(list.filter(x => !seen.has(x.i))).concat(shuffle(list.filter(x => seen.has(x.i)))).slice(0, TOTAL);
    const flip = Math.random() < .5;                                          // %50 boşluk doldurma / %50 4 şıklı, dönüşümlü
    const gen = (window.League ? League.generated(Math.round(TOTAL * .25)) : []).map((f, k) => ({ f, i: -1 - k }));   // %25 sonsuz üretilen soru
    pick.splice(pick.length - gen.length, gen.length, ...gen);
    const qs = pick.map((x, k) => makeQ(x, ((k % 2 === 0) === flip) ? 'cloze' : 'mc'));
    S = { queue: qs, total: qs.length, done: 0, first: 0, retryOk: 0, combo: 0, ended: false, ids: pick.map(x => x.i).filter(i => i >= 0) };
    g('cz-end').hidden = true; g('cz-play').hidden = false; g('cz-mascot').style.display = '';
    next();
}

// ---------- Soru çizimi ----------
function next() {
    closeDrawer(); mood(null);
    g('cz-fill').style.width = (S.total ? S.done / S.total * 100 : 0) + '%';
    g('cz-fill').classList.remove('full');
    if (!S.queue.length) return finish();
    const q = S.q = S.queue.shift(), n = q.word.length, cloze = q.kind === 'cloze';
    S.locked = false;
    g('cz-course').textContent = q.f.course;
    g('cz-prompt').textContent = cloze ? 'Boşluğu doldur' : 'Doğru seçeneği işaretle';
    g('cz-cloze').hidden = !cloze; g('cz-mc').hidden = cloze;
    const el = g('cz-sentence'); el.textContent = '';
    const w = document.createElement('span');
    if (cloze) {
        w.className = 'cz-word' + (n > 9 ? ' sm' : '');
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
    if (cloze) paint();
}

// ---------- Boşluk doldurma girişi ----------
function paint() {
    const cur = S.chars.findIndex((c, k) => k >= S.start && !c);
    S.boxes.forEach((b, k) => {
        b.textContent = uc(S.chars[k] || '');
        b.classList.toggle('cur', !S.locked && k === cur);
        b.classList.toggle('hint', k < S.start);
    });
    g('cz-check').disabled = S.locked || S.chars.some(c => !c);
}
function put(ch) {
    if (!S || S.locked || S.q.kind !== 'cloze') return;
    const k = S.chars.findIndex((c, i) => i >= S.start && !c);
    if (k < 0) return;
    S.chars[k] = lc(ch); sfx('key'); paint();                                  // sonraki kutuya otomatik geçer
}
function del() {
    if (!S || S.locked || S.q.kind !== 'cloze') return;
    for (let k = S.chars.length - 1; k >= S.start; k--) if (S.chars[k]) { S.chars[k] = ''; break; }
    paint();
}
function check() {
    if (!S || S.locked || S.q.kind !== 'cloze' || S.chars.some(c => !c)) return;
    S.locked = true; g('cz-input').blur();
    const ok = S.chars.join('') === lc(S.q.word);
    S.boxes.forEach(b => { b.classList.remove('cur'); b.classList.add(ok ? 'ok' : 'bad'); });
    g('cz-check').disabled = true;
    result(ok);
}

// ---------- 4 şıklı giriş ----------
function answerMC(btn, val) {
    if (!S || S.locked || S.q.kind !== 'mc') return;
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
    if (ok) { if (!q.retried) S.first++; else S.retryOk++; S.combo++; } else S.combo = 0;
    mood(ok ? 'happy' : 'sad'); sfx(ok ? 'ok' : 'bad');
    const t = q.f.text, d = g('cz-drawer');
    const sent = `${esc(t.slice(0, q.i))}<mark>${esc(q.word)}</mark>${esc(t.slice(q.i + q.word.length))}`;
    const head = ok ? (S.combo >= 3 ? `${Ico.html('flame', 20)} ${S.combo} üst üste doğru!` : `${Ico.html('checkc', 20)} ${PRAISE[S.done % PRAISE.length]}`) : `${Ico.html('xc', 20)} Doğru cevap: ${esc(uc(q.word))}`;
    d.className = 'cz-drawer ' + (ok ? 'ok' : 'bad');
    d.innerHTML = `<h3>${head}</h3><p>${sent}</p><button id="cz-next">${ok ? 'Devam Et' : 'Anladım'}</button>`;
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
const me = () => (typeof currentUser === 'string' && currentUser) ? currentUser : null;

const pendingList = () => { try { return JSON.parse(localStorage.getItem(PENDING_KEY)) || []; } catch (e) { return []; } };
const setPending = a => { try { localStorage.setItem(PENDING_KEY, JSON.stringify(a.slice(-20))); } catch (e) { } };
async function api(fn, body) {
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 9000);
    try {
        const r = await fetch(API + fn, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctl.signal });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) { const e = new Error(j.error || ('HTTP ' + r.status)); e.status = r.status; throw e; }
        return j;
    } finally { clearTimeout(to); }
}
// Bekleyen (gönderilemeyen) turları sırayla yollar. Sunucu reddederse (4xx) turu atar, ağ hatasında bekletir.
async function flushPending() {
    let list = pendingList();
    while (list.length) {
        try { await api('submitScore', list[0]); list.shift(); setPending(list); }
        catch (e) {
            if (e.status && e.status < 500 && e.status !== 429) { list.shift(); setPending(list); }
            else if (e.status === 429) { await new Promise(r => setTimeout(r, 6500)); }
            else break;
        }
    }
}
async function submitRound(first, retry, total) {
    const u = me(); if (!u) return null;
    const payload = { username: u, first, retry, total };
    try {
        await flushPending();
        return await api('submitScore', payload);
    } catch (e) {
        if (!e.status || e.status >= 500 || e.status === 429) { const l = pendingList(); l.push(payload); setPending(l); }
        return { offline: true };
    }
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
    S.ended = true;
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
    const P = prog(), seen = new Set([...(P.seen || []), ...S.ids]);
    P.best = Math.max(P.best || 0, S.first); P.bestPts = Math.max(P.bestPts || 0, pts); P.played = (P.played || 0) + 1;
    P.seen = seen.size >= (typeof baseFacts !== 'undefined' ? baseFacts.length : 0) ? S.ids : [...seen];   // havuz bitince başa dön
    saveProg(P);
    if (window.League) League.addLocal(pts);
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

    const line = g('cz-rank');
    if (!me()) { line.innerHTML = `${Ico.html('lock', 16)} Sıralamaya girmek için giriş yapmalısın`; return; }
    submitRound(S.first, S.retryOk, S.total).then(r => {
        if (!line.isConnected) return;
        if (!r) return;
        if (r.offline) line.innerHTML = `${Ico.html('wifioff', 16)} Bağlantı yok. Puanın kaydedildi, internet gelince gönderilecek`;
        else line.innerHTML = `${Ico.html('medal', 16)} Bu hafta lig sıran: <b>#${r.rank}</b> <span class="mut">${r.weekPoints != null ? '· ' + r.weekPoints + ' puan' : ''}</span>`;
        boardCache = null;
    });
}

// ---------- Puan tablosu ----------
let boardCache = null, boardBusy = false;
const initial = n => esc((n || '?').slice(0, 1).toUpperCase());
function rowHtml(r, mine) {
    const medal = r.rank === 1 ? 'gold' : r.rank === 2 ? 'silver' : r.rank === 3 ? 'bronze' : '';
    const badge = medal ? `<span class="cz-medal ${medal}">${Ico.html(r.rank === 1 ? 'crown' : 'medal', 18)}</span>` : `<span class="cz-rk">${r.rank}</span>`;
    return `<li class="cz-row${mine ? ' me' : ''}${medal ? ' top ' + medal : ''}">${badge}<span class="cz-av">${initial(r.username)}</span><span class="cz-nm"><b>@${esc(r.username)}</b><small>${r.rounds} tur · toplam ${r.total}</small></span><span class="cz-sc"><b>${r.best}</b><small>puan</small></span></li>`;
}
function renderBoard(data, err) {
    const box = g('cz-board'); if (!box) return;
    const u = me();
    let h = `<div class="cz-bh"><h2>${Ico.html('trophy', 22)} Puan Tablosu</h2><button id="cz-bref" class="cz-iconbtn" aria-label="Yenile">${Ico.html('refresh', 20)}</button></div>`;
    if (err && !data) {
        h += `<div class="cz-empty">${Ico.html('wifioff', 34)}<p>Tablo yüklenemedi.<br>İnternet bağlantını kontrol edip yenile.</p></div>`;
    } else if (data) {
        const top = data.top || [];
        h += `<p class="cz-bsub">${Ico.html('users', 15)} ${data.players} oyuncu · puan = en iyi tur (100 üzerinden)</p>`;
        if (!top.length) h += `<div class="cz-empty">${Ico.html('target', 34)}<p>Henüz kimse oynamadı.<br>İlk puanı sen al!</p></div>`;
        else {
            h += `<ol class="cz-list">${top.map(r => rowHtml(r, u && r.username === u)).join('')}</ol>`;
            if (data.mine && data.mine.rank > top.length) h += `<div class="cz-gap">• • •</div><ol class="cz-list">${rowHtml(data.mine, true)}</ol>`;
        }
        if (u && !data.mine) h += `<p class="cz-hint">${Ico.html('info', 15)} Sıralamaya girmek için bir tur tamamla.</p>`;
        if (!u) h += `<p class="cz-hint">${Ico.html('lock', 15)} Sıralamaya girmek için giriş yapmalısın.</p>`;
    } else h += `<div class="cz-empty"><span class="cz-dots big"><i></i><i></i><i></i></span><p>Yükleniyor</p></div>`;
    box.innerHTML = h;
    const b = g('cz-bref'); if (b) b.onclick = () => loadBoard(true);
}
async function loadBoard(force) {
    if (window.League) { if (!boardBusy) { boardBusy = true; await League.render(g('cz-board'), me(), api); boardBusy = false; } return; }
    if (boardBusy) return;
    if (boardCache && !force && Date.now() - boardCache.t < 20000) { renderBoard(boardCache.d); return; }
    boardBusy = true;
    if (!boardCache) renderBoard(null);
    else { const b = g('cz-bref'); if (b) b.classList.add('spin'); }
    try {
        await flushPending();
        const d = await api('getLeaderboard', { username: me() || '' });
        boardCache = { d, t: Date.now() }; renderBoard(d);
    } catch (e) { renderBoard(boardCache ? boardCache.d : null, e); }
    boardBusy = false;
}
function showTab(which) {
    const board = which === 'board';
    g('cz-quizview').hidden = board; g('cz-boardview').hidden = !board;
    g('cz-tab-quiz').classList.toggle('on', !board); g('cz-tab-board').classList.toggle('on', board);
    g('cz-tab-quiz').setAttribute('aria-selected', String(!board)); g('cz-tab-board').setAttribute('aria-selected', String(board));
    if (board) { g('cz-input').blur(); loadBoard(false); }
}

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
    g('cz-del').onclick = del;
    g('cz-check').onclick = check;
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
        if (!active() || e.target === inp || e.ctrlKey || e.metaKey || e.altKey) return;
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
        if (t === 'cloze') { syncSnd(); if (!S) start(); flushPending(); if (!g('cz-boardview').hidden) loadBoard(true); } else inp.blur();
    };
}
init();
flushPending();
})();
