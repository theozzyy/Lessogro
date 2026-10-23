# DersKaydır V82 — teslim

## Hazırlananlar

- Ayrı Görevler sekmesi; Ana sayfa / Ekle / Görevler / Öğren / Profil sırası.
- Gerçek kayıtları kullanan kompakt XP/seviye kartı; mevcut ilerleme ve rozet ayrıntıları korunur.
- 15 günlük görev şablonu, her gün sabit 3 görev ve +5 XP tamamlama bonusu.
- 3 haftalık görev: 7 farklı testi geç (+25 XP), 5 ayrı günde test bitir (+20 XP), 3 dersten test geç (+25 XP).
- İlk tam 5 soruluk test +3 XP; o testi ilk 3/5 geçiş +2 XP. Tekrar/yinelenen istek yeni temel XP vermez.
- Artan seviye eşiği: n→n+1 için 50 + 25×(n−1); test, lig puanı ve Sikke birbirinden ayrıdır.
- Misafir görev/XP kayıtları cihazda; Sikke mevcut cüzdan kilidi ve kalıcı makbuzla tekilleşir.
- Bulut için yetkili, tekilleştirilmiş özel defterler ve yalnız kesin lig sonucunu okuyan yerel migration.

## Korunanlar

Ekle/stüdyo, 5 soru ve 3/5 başarı, başarısız testin isteğe bağlı tekrarı, testin 100 puan tavanı,
seri, 16 rozet, lig sıralaması/dönemleri, tüm içerik/soru/cevap anahtarları ve akış okuma bileşeni.
Mevcut kullanıcı geçmişi, ilerleme veya bakiye sıfırlanmadı. Görsel üretilmedi.
Dosya bazında karşılaştırma `V82-DEGISIKLIKLER.json` içindedir.

## Derleme ve sınırlar

JavaScript sözdizimi kontrolleri ve mevcut `tools/prepare-native.cjs` derlemesi başarılı.
Yerel `dersreels/www/` çıktısında görev modülleri ve Supabase SDK'sı bulunur; web reklam betiği yoktur.
Bu sonuç AAB veya gerçek cihaz testi değildir. Sonraki kullanıcı onayıyla yalıtılmış yerel SQL ve model kontrolleri de çalıştırıldı.
IAB önizlemesi Windows yerel adresine erişemedi; dar/geniş telefon görünümü doğrulanmış sayılmıyor.

## Sunucu kurulumu — 24 Ekim 2026 güncellemesi

Kullanıcının açık onayıyla önce yalıtılmış yerel doğrulama, ardından V81 ve V82 canlı SQL kurulumu tamamlandı.
V81: 133 yeni anahtar, 19 ders/test. V82: altı özel RLS tablosu, altı fonksiyon, 18 şablon ve 1.831 gönderi anahtarı.
Mevcut hesap, bakiye, ilerleme ve eski içerik hash'leri önce/sonra aynı. Mevcut puan RPC'leri değişmedi.
Gerçek kullanıcı adına ödül RPC'si çağrılmadı; uygulama dağıtılmadı veya PR birleştirilmedi.
Yerel kontroller başarısızlık→başarı XP'si, tekrar/ödül tekilleştirmesi, gün/hafta sınırı, RLS/EXECUTE,
kesin lig sırası/katılım ayrımı ve 30+70=100 puan sınırını doğruladı. Makbuzlar `verification-v82/` içindedir.

Güncel canlı katalog: Türkçe 6, Tarih 34, İngilizce 69; Matematik 190 değişmeden.
Önceki bekleme ifadeleri ilk teslim tarihine aittir. Yalnız onaylanan iki SQL uygulandı, eski SQL'ler topluca çalıştırılmadı.

Kurallar ve güven sınırları: `dersreels/XP-GOREVLER-V82.md`.
Tam SQL etkisi: `dersreels/V82-SQL-INCELEME.md`.

## Dosyalar

- `AGENTS.md` (modified)
- `GITHUB-SUPABASE-V82.md` (added)
- `QUESTS-V82-MANIFEST.json` (added)
- `V82-SQL-INCELEME.md` (added)
- `XP-GOREVLER-V82.md` (added)
- `account-deletion.js` (modified)
- `app.js` (modified)
- `cloze.js` (modified)
- `index.html` (modified)
- `quest-rules-v82.js` (added)
- `quest-rules-v82.json` (added)
- `quests-local.js` (added)
- `quests.css` (added)
- `quests.js` (added)
- `supabase/migrations/20261023204344_quests_xp_v82.sql` (added)
- `sw.js` (modified)
- `tools/build-quests-v82.cjs` (added)
- `tools/quests-v82.sql` (added)
- `verification-v82/live-sql.json` (added)
- `verification-v82/local-database.json` (added)
- `verification-v82/local-model.json` (added)
