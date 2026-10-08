/* Lessogro — Base44 sunucu fonksiyonları: SÖZLEŞME + REFERANS UYGULAMA.
   Bu dosya çalışan uzak fonksiyon değildir ve bu paket hazırlanırken yayınlanmamıştır.
   Mevcut submitScore/getLeaderboard sarmalayıcılarına uyarlanıp Base44'te yayınlanır.

   Entity: LeagueMember {
     username, league, group, weekId, points, lastAt,
     lastResult: {from, to, rank, weekId, toWeekId, points, lastAt}
   }
   lastResult nesnesindeki ek alanlar önceki sezonun değişmez snapshot'ıdır;
   Base44 şemasında bu alanlara izin verilmelidir. from/to/rank alanları korunur.
   username uygulama içinde tekil ve değişmez bir kullanıcı kimliği olmalıdır.

   - Hafta: Pazartesi 00:00 -> sonraki Pazartesi 00:00, Türkiye (UTC+3).
   - group eski kayıt uyumluluğu içindir; hiçbir sıralamayı sınırlamaz.
   - Tüm aynı lig üyeleri görünür; puan azalan, eşit puanda önce ulaşan üstte.
     Puan ve zaman da eşitse username son eşitlik belirleyicisidir.
   - Pozitif puanlı üyeler: 0..6'da ilk 10 yükselir; 7'de yalnız 1. olan 8'e çıkar.
     8'de ilk 10 kalır, diğer pozitif puanlı üyeler 7'ye iner. Sıfır puanlılar kalır.
   - İlk istek, giriş yapan kişi dahil TÜM eski sezon üyelerini yeni haftaya alır.

   Resmi SDK kaynağı (erişim: 2026-10-08):
   https://docs.base44.com/developers/references/sdk/docs/type-aliases/entities
   Cursor: list({sort,limit,cursor}), filter(query,{sort,limit,cursor});
   cevap {items,next_cursor,has_more}, sayfa üst sınırı 5000.
   Eski SDK: list(sort,limit,skip), filter(query,sort,limit,skip) -> Array.
   Varsayılan sınırlar kullanılmaz; 500 kayıtlık sayfalar sonuna kadar okunur.

   E, yalnız sunucuda oluşturulan yetkili entity erişimidir (örneğin
   base44.asServiceRole.entities). Kimliği doğrula, username'i oturumdan al ve
   pts'yi sunucudaki doğrulanmış cevaplardan hesapla; istemcinin puanını kabul etme.

   CONCURRENCY SINIRI: aşağıdaki kuyruk yalnız aynı JS instance'ını seri çalıştırır.
   Çoklu instance dağıtımında sezon kapatma ve yeni üyelik için ortak dağıtık kilit
   veya veritabanı işlemi gerekir. SDK'nin çok kaydı kapsayan transaction garantisi
   burada varsayılmamıştır. lastResult ile yarıda kalan geçiş sürdürülebilir;
   snapshot hazırlanırken diğer yazıcıların eski sezonu değiştirmemesi gerekir.
   $inc/$max mevcutsa puan artışı sunucuya devredilir. Eski SDK'deki read/update
   yedeğinde eşzamanlı puan kaybını önlemek için aynı ortak kilit zorunludur.
   submitScore sarmalayıcısı ayrıca tekil tur/istek kimliğiyle tekrar gönderimi
   engellemelidir; bu üç parametreli imza tek başına idempotency sağlayamaz.
   Önceki kodla puanı zaten silinmiş ve snapshot'ı olmayan geçmiş bir sezon,
   kayıtlardan güvenilir biçimde yeniden kurulamaz; bunun için sunucu yedeği gerekir.
*/

const WEEK = (n = Date.now()) => {
  const d = Math.floor((n + 3 * 36e5) / 864e5);
  return d - ((d + 3) % 7);
};
const ENDS = id => (id + 7) * 864e5 - 3 * 36e5;
const LEAGUE_PAGE_SIZE = 500;
// Güncel resmi SDK'de cursor. Cursor overload'u olmayan eski SDK'de "skip" yap.
const LEAGUE_PAGING_MODE = "cursor";
let leagueOperationQueue = Promise.resolve();

function leagueSerial(work) {
  const operation = leagueOperationQueue.then(work);
  leagueOperationQueue = operation.catch(() => {});
  return operation;
}

function leaguePoints(value) {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}
function leagueTier(value) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 && n <= 8 ? n : 0;
}
function leagueReachedAt(value) {
  if (value === null || value === undefined || value === "") return Infinity;
  const numeric = Number(value);
  if (Number.isFinite(numeric) && numeric > 0) return numeric;
  const parsed = typeof value === "string" ? Date.parse(value) : NaN;
  return Number.isFinite(parsed) ? parsed : Infinity;
}
function leagueCompare(a, b) {
  const scoreDifference = leaguePoints(b.points) - leaguePoints(a.points);
  if (scoreDifference) return scoreDifference;
  const first = leagueReachedAt(a.lastAt), second = leagueReachedAt(b.lastAt);
  if (first !== second) return first < second ? -1 : 1;
  const x = String(a.username), y = String(b.username);
  // Sunucu sıralaması tüm istemcilere aynı gönderilir; platform locale'i kullanılmaz.
  return x < y ? -1 : x > y ? 1 : 0;
}

async function leagueReadAll(entity, query = null) {
  const items = [], seenIds = new Set();
  let cursor = null, skip = 0;
  const seenCursors = new Set();
  while (true) {
    let page, rows;
    if (LEAGUE_PAGING_MODE === "cursor") {
      // Cursor kendi sort/query bilgisini taşır. Sonraki sayfada sort değiştirilmez.
      const options = cursor === null
        ? { sort: "id", limit: LEAGUE_PAGE_SIZE }
        : { cursor, limit: LEAGUE_PAGE_SIZE };
      page = query === null ? await entity.list(options) : await entity.filter(query, options);
      if (!page || !Array.isArray(page.items)) {
        throw new Error("Base44 cursor cevabı bekleniyordu; eski SDK için LEAGUE_PAGING_MODE = 'skip' seçin.");
      }
      rows = page.items;
    } else if (LEAGUE_PAGING_MODE === "skip") {
      // id değişmediği için puan/lig güncellemeleri okuma sırasını kaydırmaz.
      // Eski offset yöntemi sırasında ekleme/silme yapılırsa ortak kilit gerekir.
      rows = query === null
        ? await entity.list("id", LEAGUE_PAGE_SIZE, skip)
        : await entity.filter(query, "id", LEAGUE_PAGE_SIZE, skip);
      if (!Array.isArray(rows)) throw new Error("Base44 liste cevabı bir dizi olmalı.");
      if (!rows.length) break;
    } else {
      throw new Error("Geçersiz LEAGUE_PAGING_MODE.");
    }
    for (const row of rows) {
      if (!row || !row.id) throw new Error("Kimliksiz lig kaydı; entity şemasını kontrol edin.");
      if (seenIds.has(row.id)) throw new Error("Sayfalama aynı lig kaydını tekrar döndürdü.");
      seenIds.add(row.id);
      items.push(row);
    }
    if (LEAGUE_PAGING_MODE === "skip") {
      // Sunucu bir sayfayı kısa döndürse de erken durma; boş sayfaya kadar sürdür.
      skip += rows.length;
    } else {
      if (typeof page.has_more !== "boolean") throw new Error("Eksik Base44 sayfalama bilgisi.");
      if (!page.has_more) break;
      if (!page.next_cursor || seenCursors.has(page.next_cursor)) throw new Error("Base44 sayfalaması ilerlemiyor.");
      seenCursors.add(page.next_cursor);
      cursor = page.next_cursor;
    }
  }
  return items;
}

function leagueValidateMembers(rows) {
  const usernames = new Set();
  for (const row of rows) {
    if (typeof row.username !== "string" || !row.username.trim()) throw new Error("Kullanıcı adı olmayan lig kaydı var.");
    if (usernames.has(row.username)) throw new Error("Aynı kullanıcı için birden fazla LeagueMember kaydı var.");
    usernames.add(row.username);
  }
}
function leagueSnapshotAvailable(member, w) {
  const s = member.lastResult;
  return s && Number.isInteger(s.weekId) && s.weekId < w
    && Number.isInteger(s.toWeekId) && s.toWeekId > s.weekId && s.toWeekId <= w
    && Number.isInteger(s.rank) && s.rank >= 1
    && Number.isInteger(s.from) && s.from >= 0 && s.from <= 8
    && Number.isInteger(s.to) && s.to >= 0 && s.to <= 8
    && Number.isFinite(s.points) && s.points >= 0;
}
function leaguePrepared(member, w) {
  return leagueSnapshotAvailable(member, w) && member.lastResult.toWeekId === w;
}
function leaguePendingSnapshot(member, w) {
  return leagueSnapshotAvailable(member, w) && member.weekId === member.lastResult.weekId;
}
function leagueNextTier(from, points, rank) {
  if (points <= 0) return from;
  if (from === 7 && rank === 1) return 8;
  if (from < 7 && rank <= 10) return from + 1;
  if (from === 8 && rank > 10) return 7;
  return from;
}

async function leagueEnsureSeason(E, w) {
  const all = await leagueReadAll(E.LeagueMember);
  leagueValidateMembers(all);
  if (all.some(row => Number.isInteger(row.weekId) && row.weekId > w)) throw new Error("Gelecek haftaya ait lig kaydı var; sunucu saatini kontrol edin.");
  const stale = all.filter(row => row.weekId !== w);
  if (!stale.length) return all;

  // ÖNCE tüm liglerin geçmiş sıralaması hesaplanır. Bu blokta DB yazımı yoktur.
  // Geçiş önceki istekte yarıda kaldıysa güncel üyelerin lastResult snapshot'ları
  // eski lig/puanlarını geri sağlar; sıfırlanmış güncel puanları sıralamaya girmez.
  const seasons = new Map();
  for (const row of all) {
    let original;
    if (leaguePrepared(row, w) || leaguePendingSnapshot(row, w)) {
      const s = row.lastResult;
      if (row.weekId !== w && row.weekId !== s.weekId) throw new Error("Sezon snapshot'ı üyenin haftasıyla uyuşmuyor.");
      original = { id: row.id, username: row.username, weekId: s.weekId,
        league: s.from, points: s.points, lastAt: s.lastAt };
    } else if (Number.isInteger(row.weekId) && row.weekId < w) {
      original = { ...row, league: leagueTier(row.league), points: leaguePoints(row.points) };
    }
    if (!original) continue;
    const key = original.weekId + ":" + original.league;
    if (!seasons.has(key)) seasons.set(key, []);
    seasons.get(key).push(original);
  }
  const ranks = new Map();
  for (const rows of seasons.values()) rows.sort(leagueCompare).forEach((row, index) => ranks.set(row.id, index + 1));
  const plans = stale.map(row => {
    // Hafta bilgisi hiç olmayan eski bir kayıt için geçmiş puan/sezon uydurulmaz.
    if (!Number.isInteger(row.weekId)) return { row, snapshot: null };
    // İstekler bir haftadan uzun süre kesilse bile hazırlanmış rank/from/to korunur.
    // Bekleyen üye bu ödülü bir kez alır; aradaki boş haftalar için yeni puan üretilmez.
    if (leaguePendingSnapshot(row, w)) return { row, snapshot: { ...row.lastResult, toWeekId: w } };
    const from = leagueTier(row.league), points = leaguePoints(row.points);
    const reached = leagueReachedAt(row.lastAt), rank = ranks.get(row.id);
    if (!rank) throw new Error("Geçmiş sezon sıralaması hesaplanamadı.");
    return { row, snapshot: { from, to: leagueNextTier(from, points, rank), rank,
      weekId: row.weekId, toWeekId: w, points, lastAt: Number.isFinite(reached) ? reached : 0 } };
  });

  // AŞAMA 1: Her üyenin snapshot'ı kalıcıdır. Henüz league/weekId/points değişmez.
  // Bir hazırlık yazımı hata verirse AŞAMA 2 hiç başlamaz; sonraki istek devam eder.
  for (const plan of plans) {
    if (!plan.snapshot) continue;
    const current = await E.LeagueMember.get(plan.row.id);
    if (current.weekId === w && leaguePrepared(current, w)) continue;
    if (current.weekId !== plan.row.weekId) throw new Error("Sezon hazırlanırken üye değişti; ortak kilidi kontrol edin.");
    if (!leaguePrepared(current, w)) await E.LeagueMember.update(current.id, { lastResult: plan.snapshot });
  }

  // AŞAMA 2: Hazırlanan sonuçlar uygulanır; tüm üyeler giriş beklemeden ilerler.
  for (const plan of plans) {
    const current = await E.LeagueMember.get(plan.row.id);
    if (current.weekId === w) continue; // Yeniden denemede güncel puanı tekrar sıfırlama.
    if (current.weekId !== plan.row.weekId) throw new Error("Sezon uygulanırken üye değişti; ortak kilidi kontrol edin.");
    const s = current.lastResult;
    if (plan.snapshot && (!leaguePrepared(current, w) || s.weekId !== plan.row.weekId)) throw new Error("Kalıcı sezon snapshot'ı eksik; puanlar sıfırlanmadı.");
    await E.LeagueMember.update(current.id, {
      league: plan.snapshot ? s.to : leagueTier(current.league), group: 0,
      weekId: w, points: 0, lastAt: 0
    });
  }
  return leagueReadAll(E.LeagueMember);
}

async function leagueMember(E, username, w, create = false) {
  const matches = await leagueReadAll(E.LeagueMember, { username });
  if (matches.length > 1) throw new Error("Kullanıcı adı için birden fazla lig kaydı var.");
  if (matches[0] || !create) return matches[0] || null;
  // Çoklu instance'da bu create için tekil username kısıtı veya ortak kilit gerekir.
  return E.LeagueMember.create({ username, league: 0, group: 0, weekId: w, points: 0, lastAt: 0 });
}
async function leagueSortedRows(E, league, w) {
  const rows = await leagueReadAll(E.LeagueMember, { league, weekId: w });
  leagueValidateMembers(rows);
  return rows.sort(leagueCompare);
}
async function leagueRankOfCurrent(E, member) {
  const rows = await leagueSortedRows(E, leagueTier(member.league), member.weekId);
  const index = rows.findIndex(row => row.id === member.id);
  return index < 0 ? 0 : index + 1;
}

// submitScore sarmalayıcısı puanı sunucuda doğruladıktan sonra çağırır.
// Eski addWeekly(E, username, pts) imzası ve cevap alanları korunur.
async function addWeekly(E, username, pts) {
  if (typeof username !== "string" || !username.trim()) throw new Error("Geçerli kullanıcı gerekli.");
  if (!Number.isSafeInteger(pts) || pts < 0) throw new Error("Puan negatif olmayan bir tam sayı olmalı.");
  return leagueSerial(async () => {
    const w = WEEK();
    await leagueEnsureSeason(E, w);
    let m = await leagueMember(E, username, w, true);
    if (WEEK() !== w) throw new Error("Puan yazılmadan sezon değişti; doğrulanmış turu yeni sezonda yeniden gönderin.");
    if (pts > 0) {
      const at = Date.now();
      if (typeof E.LeagueMember.updateMany === "function") {
        // Tek id + hafta filtresi, 500 kayıtlık updateMany batch sınırına takılmaz.
        const result = await E.LeagueMember.updateMany({ id: m.id, weekId: w }, {
          $inc: { points: pts }, $max: { lastAt: at }
        });
        if (!result || !result.success || result.updated !== 1) throw new Error("Haftalık puan yazılamadı.");
        m = await E.LeagueMember.get(m.id);
      } else {
        // Eski SDK: bu okuma/yazma çifti yalnız ortak kilitle eşzamanlı güvenlidir.
        m = await E.LeagueMember.update(m.id, { points: leaguePoints(m.points) + pts, lastAt: at });
      }
    }
    return { weekPoints: leaguePoints(m.points), rank: await leagueRankOfCurrent(E, m), league: leagueTier(m.league) };
  });
}

// getLeague(E, username) -> tüm aynı lig üyeleri; ziyaretçi başlangıç ligini görür.
async function getLeague(E, username) {
  if (username && (typeof username !== "string" || !username.trim())) throw new Error("Geçersiz kullanıcı adı.");
  return leagueSerial(async () => {
    const w = WEEK();
    await leagueEnsureSeason(E, w);
    const m = username ? await leagueMember(E, username, w, true) : null;
    const league = m ? leagueTier(m.league) : 0;
    const sorted = await leagueSortedRows(E, league, w);
    const rows = sorted.map((x, k) => ({ rank: k + 1, username: x.username, points: leaguePoints(x.points) }));
    const index = m ? sorted.findIndex(x => x.id === m.id) : -1;
    return { league, endsAt: ENDS(w), rows, me: index < 0 ? null : rows[index], last: m && m.lastResult || null };
  });
}

// Eski çağrı noktalarıyla uyumlu; rollover artık yalnız m'yi değil tüm üyeleri alır.
async function rollover(E, m, w) {
  return leagueSerial(async () => {
    await leagueEnsureSeason(E, w);
    return E.LeagueMember.get(m.id);
  });
}
async function rankOf(E, m) {
  return leagueSerial(async () => {
    const w = WEEK();
    await leagueEnsureSeason(E, w);
    const current = await E.LeagueMember.get(m.id);
    return leagueRankOfCurrent(E, current);
  });
}
