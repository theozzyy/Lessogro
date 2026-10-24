# V86 aktarım durumu — tamamlanan sunucu kurulumu

24 Ekim 2026.

## GitHub
Özel `theozzyy/Lessogro` deposunda `codex/derskaydir-v86-invite-codes` dalına aktarıldı.
[PR #29](https://github.com/theozzyy/Lessogro/pull/29) açık; main birleştirmesi ve
frontend/site dağıtımı yapılmadı.

## Supabase — uygulandı
Lessogro (`dodrflkwjekldjipgbqd`), eu-west-2, PostgreSQL 17.11.
Kaynak: `supabase/migrations/20261024144316_duel_invite_codes_v86.sql`.
SHA-256: `25a47a40138fe6e7c37c92728cf7d5b8fbc6ba8eb86a68571775b674ea6471e4`.
Canlı kayıt: `20261024144316_duel_invite_codes_v86`.

Normal migration aracı dört çağrıda (yeniden yetkilendirmeden sonra da)
`Invalid or expired requestState` verdi. Doğrudan yürütmenin ilk isteği,
manuel geçmiş kaydı nedeniyle otomatik denetimce reddedildi ve çalıştırılmadı.
Tam alternatif dosya yerelde atomiklik/geri alma testinden geçirildi; kullanıcı
bu yöntem ve geçmiş kaydını ayrıca açıkça onayladı. Onaylı V86 DDL ve tek migration
kaydı aynı işlemde başarıyla uygulandı. Eski migration'lar çalıştırılmadı.

Son kontrolde, yeni geçmiş kaydının kaynak metnindeki aktarım hatası bulundu.
Yalnız bu yeni kaydın `statements` değeri asıl dosyayla eşitlendi; çalışan
fonksiyonlara veya kullanıcı verilerine dokunulmadı. Kayıt 12.227 karakter ve
asıl dosyayla aynı MD5 (`33ee056b9a88e6cb8d2df674c56c25c1`) ile doğrulandı.

## Canlı doğrulama
- Kısa kod alanı/kısıtı/benzersiz indeks, özel deneme sayacı ve V86 işleyicisi mevcut.
- Üreteç 12 karakter ve beklenen alfabeyi döndürüyor; boşluk/tire/büyük harf normalleşiyor.
- RLS açık; deneme tablosuna doğrudan authenticated SELECT izni yok.
- Public RPC invoker; anon kapalı, authenticated açık. Eski özel giriş istemciye
  kapalı, yeni özel giriş açık; yardımcı üreteç doğrudan istemciye kapalı.
- Anonim ve gerçek oturumu olmayan RPC istekleri salt okunur testte reddedildi.
- Mevcut 58 özel fonksiyon gövdesi değişmedi. Önce/sonra karşılaştırmasında bakiye,
  XP, test geçmişi/ödülleri, lig, arkadaşlık, mevcut davet ve maç kayıtları aynı.
- Yeni güvenlik WARN oluşmadı. Özel/RPC tablolarında doğrudan politika olmaması
  savunma amaçlıdır. Mevcut diğer uyarılar bu görev kapsamında değiştirilmedi:
  [RLS bilgisi](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy),
  [önceden var olan public definer uyarısı](https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable),
  [parola koruması](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection).

Makbuz: `verification-v86/deployment.json`.
Atomik alternatifin yerel kanıtı: `verification-v86/direct-atomic-verification.json`.
Kaynak SQL'in eski “LOCAL DRAFT” başlığı üretim anını anlatır; güncel durumun
kanıtı bu makbuz ve canlı şema/geçmiş kaydıdır. Migration tekrar çalıştırılmamalıdır.

## Kalanlar
İki gerçek oyunculu uçtan uca maç ve fiziksel cihazda görsel/işitsel kontrol
henüz tamamlanmadı. Yeni davet kodu arayüzü için PR #29'un ayrıca birleştirilip
frontend'in dağıtılması gerekiyor. Mevcut test/görev/XP/lig akışları değiştirilmedi.
