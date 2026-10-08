/* Lessogro — Base44 sunucu fonksiyonları: SÖZLEŞME + referans uygulama.
   NOT: Mevcut submitScore/getLeaderboard kodun bende yok; entity adları ve SDK çağrıları senin projene göre uyarlanmalı.
   Kural özeti:
   - Hafta: Pazartesi 00:00 -> Pazar 24:00 (TR saati). Her haftalık sezon = weekId.
   - Her oyuncu bir lige (0..8) ve o ligde ~30 kişilik bir gruba atanır. Grup sayısı istemciye ASLA gönderilmez.
   - Puan = o hafta tüm turların puan toplamı. Sıralama puandan azalan; eşitlikte önce ulaşan üstte.
   - Sezon sonu: ligde ilk 10 bir üst lige çıkar. Bilge(7)'de yalnızca 1. olan Aydınlanmış(8) olur.
     Aydınlanmış'ta ilk 10 kalır, diğerleri Bilge'ye iner. (Düşme istemiyorsan o satırı kaldır.)
   - Yeni oyuncu: lig 0.
   Entity'ler: LeagueMember {username, league, group, weekId, points, lastAt, lastResult{from,to,rank}}
*/
const WEEK = (n = Date.now()) => { const d = Math.floor((n + 3 * 36e5) / 864e5); return d - ((d + 3) % 7); };
const ENDS = id => (id + 7) * 864e5 - 3 * 36e5;

// submitScore  (mevcut fonksiyona EKLE): puanı hesapla, sonra:
async function addWeekly(E, username, pts) {
  const w = WEEK(); let m = (await E.LeagueMember.filter({ username }))[0];
  if (!m) m = await E.LeagueMember.create({ username, league: 0, group: await pickGroup(E, 0), weekId: w, points: 0 });
  if (m.weekId !== w) m = await rollover(E, m, w);          // geçen sezonu kapat
  m = await E.LeagueMember.update(m.id, { points: m.points + pts, lastAt: Date.now() });
  const rank = await rankOf(E, m);
  return { weekPoints: m.points, rank, league: m.league };  // submitScore cevabına ekle (players alanını artık GÖNDERME)
}
// getLeague({username}) -> { league, endsAt, rows:[{rank,username,points}] (ilk 30), me:{rank,username,points}|null, last }
async function getLeague(E, username) {
  const w = WEEK(); let m = username && (await E.LeagueMember.filter({ username }))[0];
  if (m && m.weekId !== w) m = await rollover(E, m, w);
  const league = m ? m.league : 0, group = m ? m.group : null;
  const all = group == null ? [] : await E.LeagueMember.filter({ league, group, weekId: w });
  const sorted = all.sort((a, b) => b.points - a.points || a.lastAt - b.lastAt);
  const rows = sorted.slice(0, 30).map((x, k) => ({ rank: k + 1, username: x.username, points: x.points }));
  const i = m ? sorted.findIndex(x => x.username === username) : -1;
  return { league, endsAt: ENDS(w), rows, me: i >= 0 ? { rank: i + 1, username, points: sorted[i].points } : null, last: m && m.lastResult || null };
}
// Önceki sezon sıralamasına göre lig atlama (oyuncu ilk girdiğinde tembel hesaplanır)
async function rollover(E, m, w) {
  const prev = (await E.LeagueMember.filter({ league: m.league, group: m.group, weekId: m.weekId }))
    .sort((a, b) => b.points - a.points || a.lastAt - b.lastAt);
  const rank = prev.findIndex(x => x.username === m.username) + 1 || prev.length + 1;
  let to = m.league;
  if (m.points > 0) {
    if (m.league === 7 && rank === 1) to = 8;
    else if (m.league < 7 && rank <= 10) to = m.league + 1;
    else if (m.league === 8 && rank > 10) to = 7;
  }
  return E.LeagueMember.update(m.id, { league: to, group: await pickGroup(E, to), weekId: w, points: 0, lastResult: { from: m.league, to, rank } });
}
async function pickGroup(E, league) {        // 30'dan az kişili gruba yerleştir, yoksa yenisini aç
  const w = WEEK(), cur = await E.LeagueMember.filter({ league, weekId: w }), cnt = {};
  cur.forEach(x => cnt[x.group] = (cnt[x.group] || 0) + 1);
  const open = Object.keys(cnt).find(g => cnt[g] < 30);
  return open != null ? +open : Object.keys(cnt).length;
}
async function rankOf(E, m) {
  const g = (await E.LeagueMember.filter({ league: m.league, group: m.group, weekId: m.weekId })).sort((a, b) => b.points - a.points || a.lastAt - b.lastAt);
  return g.findIndex(x => x.username === m.username) + 1;
}
