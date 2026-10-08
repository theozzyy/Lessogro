/* Lessogro — league.js: haftalık Lig sistemi (arayüz + yerel yedek + soru üreteci). cloze.js'ten ÖNCE yüklenir.
   Sunucu sözleşmesi: backend-league.js dosyasına bak. Lig tablosu aynı ligdeki tüm güncel üyeleri gösterir. */
(() => {
const TIERS = [
    { n: 'Tahta', i: 'pencil', c: '#9aa3ad', d: 'Bilgiyle keşfe başlayan zihin' },
    { n: 'Meraklı', i: 'bolt', c: '#4ec9b0', d: 'Her şeyi öğrenmek istiyor' },
    { n: 'Çırak', i: 'target', c: '#58cc02', d: 'Ustalığın ilk adımları' },
    { n: 'Kâşif', i: 'rocket', c: '#3ba7ff', d: 'Bilinmeyene yelken açtı' },
    { n: 'Âlim', i: 'brain', c: '#a36bff', d: 'Derin bilgi sahibi' },
    { n: 'Filozof', i: 'medal', c: '#ff6bb5', d: 'Soruların peşinde' },
    { n: 'Dahi', i: 'star', c: '#ff9600', d: 'Parlak bir zihin' },
    { n: 'Bilge', i: 'trophy', c: '#ffc800', d: 'Bilgelik zirvesinin eşiğinde' },
    { n: 'Aydınlanmış', i: 'crown', c: '#fff3a0', d: 'Yalnızca sezon liderlerinin alabildiği parlak rozet' }
];
const TOP = TIERS.length - 1, KEY = 'Lessogro_LeagueLocal_v1', PROMO = 10;
const lcl = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
// Hafta: Pazartesi 00:00 (TR, UTC+3) -> Pazar 24:00
function week(now = Date.now()) {
    const t = now + 3 * 36e5, days = Math.floor(t / 864e5), start = days - ((days + 3) % 7);
    return { id: start, endsAt: (start + 7) * 864e5 - 3 * 36e5 };
}
const fmt = ms => {
    if (ms <= 0) return 'Sezon bitiyor';
    const s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    return d ? `${d}g ${h}s ${m}dk` : `${h}s ${m}dk ${s % 60}sn`;
};
function addLocal(p) {                                   // sunucu yokken de haftalık puan birikir
    const L = lcl(), w = week().id;
    if (L.w !== w) { L.w = w; L.pts = 0; }
    L.pts += p; try { localStorage.setItem(KEY, JSON.stringify(L)); } catch (e) { }
}
const localPts = () => { const L = lcl(); return L.w === week().id ? L.pts : 0; };

function ladder(cur) {
    return `<div class="lg-ladder" aria-label="Lig basamakları">${TIERS.map((t, k) =>
        `<span class="lg-step${k === cur ? ' cur' : ''}${k < cur ? ' past' : ''}" style="--c:${t.c}" title="${t.n}"></span>`).join('')}</div>`;
}
function row(r, me, league) {
    const rk = r.rank <= 3 ? `<span class="cz-medal ${['gold', 'silver', 'bronze'][r.rank - 1]}">${Ico.html(r.rank === 1 ? 'crown' : 'medal', 18)}</span>` : `<span class="cz-rk">${r.rank}</span>`;
    const up = league < TOP && r.rank <= (league === TOP - 1 ? 1 : PROMO);
    return `<li class="cz-row${me ? ' me' : ''}${up ? ' lg-up' : ''}">${rk}<span class="cz-av">${esc((r.username || '?')[0].toUpperCase())}</span><span class="cz-nm"><b>@${esc(r.username)}</b></span><span class="cz-sc"><b>${r.points}</b><small>puan</small></span></li>`;
}
let timer = 0;
async function render(box, user, api) {
    clearInterval(timer);
    box.innerHTML = `<div class="cz-empty"><span class="cz-dots big"><i></i><i></i><i></i></span><p>Lig yükleniyor</p></div>`;
    let d = null;
    try { d = await api('getLeague', { username: user || '' }); } catch (e) { }
    const w = week(), cur = d ? Math.max(0, Math.min(TOP, d.league | 0)) : 0, T = TIERS[cur], ends = d && d.endsAt || w.endsAt;
    const promoN = cur === TOP ? 0 : cur === TOP - 1 ? 1 : PROMO;
    let h = `<div class="lg-hero" style="--c:${T.c}"><div class="lg-badge">${Ico.html(T.i, 34)}</div><div><h2>${T.n} Ligi</h2><p>${T.d}</p></div></div>${ladder(cur)}
<div class="lg-cd">${Ico.html('refresh', 15)} Sezon bitimine: <b id="lg-cd">${fmt(ends - Date.now())}</b></div>`;
    if (d && d.last) {
        const up = d.last.to > d.last.from, nm = TIERS[d.last.to].n;
        h += `<div class="lg-last ${up ? 'up' : ''}">${Ico.html(up ? 'party' : 'info', 18)} Geçen hafta ${d.last.rank}. oldun${up ? ` ve <b>${nm}</b> ligine yükseldin!` : ' ve ligini korudun.'}</div>`;
    }
    if (cur === TOP) h += `<div class="lg-last up">${Ico.html('crown', 18)} Aydınlanmış rozeti sende. Tahtını bir sonraki sezona da taşı!</div>`;
    else h += `<p class="cz-bsub">${Ico.html('users', 15)} ${promoN === 1 ? 'Aydınlanmış\'a yalnızca <b>lider</b> geçer' : `İlk ${promoN} bir üst lige yükselir`} · puan = bu haftaki toplam</p>`;
    if (d && Array.isArray(d.rows)) {
        // API sıralama alanı hatalı/eski olsa da puanları yüksekten düşüğe göster.
        const pointsOf = r => Number.isFinite(Number(r && r.points)) ? Number(r.points) : 0;
        const rows = d.rows.slice().sort((a, b) => pointsOf(b) - pointsOf(a) || (Number(a.rank) || 0) - (Number(b.rank) || 0))
            .map((r, k) => ({ ...r, rank: k + 1 }));
        const mineIn = rows.some(r => r.username === user);
        h += `<p class="cz-bsub">${Ico.html('users', 15)} ${rows.length} kişi · puan = bu haftaki toplam</p>`;
        h += `<ol class="cz-list">${rows.map((r, k) => (k === promoN && promoN && rows.length > promoN ? '<li class="lg-line" aria-hidden="true"><span>yükselme çizgisi</span></li>' : '') + row(r, r.username === user, cur)).join('')}</ol>`;
        if (d.me && !mineIn) h += `<div class="cz-gap">• • •</div><ol class="cz-list">${row({ ...d.me, rank: rows.length + 1 }, true, cur)}</ol>`;
        if (!rows.length) h += `<div class="cz-empty">${Ico.html('target', 34)}<p>Bu hafta henüz puan yok.<br>İlk puanı sen al!</p></div>`;
        if (!user) h += `<p class="cz-hint">${Ico.html('lock', 15)} Lige girmek için giriş yapmalısın.</p>`;
    } else {
        h += `<div class="cz-empty">${Ico.html('wifioff', 34)}<p>Lig sunucusuna ulaşılamadı.<br>Bu haftaki puanın: <b>${localPts()}</b><br>Bağlantı gelince sıralaman görünür.</p></div>`;
    }
    box.innerHTML = `<div class="cz-bh"><span></span><button id="lg-ref" class="cz-iconbtn" aria-label="Yenile">${Ico.html('refresh', 20)}</button></div>` + h;
    box.querySelector('#lg-ref').onclick = () => render(box, user, api);
    timer = setInterval(() => { const e = box.querySelector('#lg-cd'); if (!e || !e.isConnected) return clearInterval(timer); e.textContent = fmt(ends - Date.now()); }, 1000);
}

// ---------- Sonsuz soru havuzu: sürekli yeni üretilen sorular (baseFacts ile aynı biçim) ----------
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[R(0, a.length - 1)];
const near = (v, n = 3) => { const s = new Set(); let g = 0; while (s.size < n && g++ < 60) { const x = v + pick([-10, -5, -3, -2, -1, 1, 2, 3, 5, 10]) * (Math.abs(v) > 40 ? 2 : 1); if (x !== v && x >= 0) s.add(String(x)); } while (s.size < n) s.add(String(v + s.size + 11)); return [...s]; };
const ROM = n => { let r = '', m = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; m.forEach(([v, s]) => { while (n >= v) { r += s; n -= v; } }); return r; };
const DAYS = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
const GEN = [
    () => { const a = R(3, 12), b = R(3, 12), v = a * b; return { course: 'Matematik', text: `${a} ile ${b} çarpıldığında sonuç ${v} olur.`, blank: String(v), wrong: near(v) }; },
    () => { const a = R(20, 90), b = R(11, 49), v = a + b; return { course: 'Matematik', text: `${a} ile ${b} toplanınca ${v} eder.`, blank: String(v), wrong: near(v) }; },
    () => { const n = R(1, 10), v = ROM(n); const w = [...new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(x => x !== n).map(ROM))].sort(() => Math.random() - .5).slice(0, 3); return { course: 'Genel Kültür', text: `${n} sayısı Roma rakamıyla ${v} şeklinde yazılır.`, blank: v, wrong: w }; },
    () => { const k = R(0, 6), s = R(1, 6), v = DAYS[(k + s) % 7]; return { course: 'Genel Kültür', text: `Bugün ${DAYS[k]} ise ${s} gün sonra ${v} olur.`, blank: v, wrong: DAYS.filter(x => x !== v).sort(() => Math.random() - .5).slice(0, 3) }; },
    () => { const k = R(2, 9), v = k * 60; return { course: 'Fen Bilimleri', text: `${k} saat tam ${v} dakikaya eşittir.`, blank: String(v), wrong: near(v, 3).map(x => String(+x - +x % 10)).map((x, i) => x === String(v) ? String(v + 30 + i * 10) : x) }; },
    () => { const a = R(2, 9), v = a * a; return { course: 'Matematik', text: `${a} sayısının karesi ${v} bulunur.`, blank: String(v), wrong: near(v) }; },
    () => { const k = R(2, 9), v = k * 100; return { course: 'Fen Bilimleri', text: `${k} metre tam ${v} santimetre eder.`, blank: String(v), wrong: [String(k * 10), String(k * 1000), String(k * 10 + 100)] }; }
];
function generated(n) { const o = []; while (o.length < n) { const f = pick(GEN)(); if (new Set([f.blank, ...f.wrong]).size === 4) o.push(f); } return o; }

window.League = { render, addLocal, localPts, TIERS, week, generated, weekly: () => localPts() };
})();
