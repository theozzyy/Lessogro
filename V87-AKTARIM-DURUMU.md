# V87 aktarım durumu — 24 Ekim 2026

- GitHub: [PR #30](https://github.com/theozzyy/Lessogro/pull/30),
  `codex/derskaydir-v87-duel-topics` dalı. Kaynak, SQL ve doğrulama kanıtları aktarıldı.
- Supabase: **Lessogro / dodrflkwjekldjipgbqd**, canlı V87 kuruldu.
  Migration kaydı: `20261024194100 / duel_topics_start_v87`.
- Onaylanan kaynak: `supabase/migrations/20261024173902_duel_topics_start_v87.sql`.
  SHA-256: `fbef2b66b6621aaf106f265cda9ffffc2d22dce81bb8bcd6ecc4f84129cea89c`.
  Supabase'in kaydettiği SQL metni dosyayla birebir eşleşti.
- Normal `apply_migration` aracı kullanıldı; SQL Editor/alternatif ham SQL
  kurulumuna veya migration geçmişini elle değiştirmeye gerek kalmadı.
- 3 mevcut tabloya 4 alan, 6 yeni özel fonksiyon; 2 mevcut özel fonksiyon
  ve public RPC yönlendirmesi güncellendi. **Diğer 89 mevcut fonksiyon aynı.**
- Doğrudan tablo erişimi ve anonim RPC kapalı; authenticated erişimi yalnız
  yetkili yeni giriş ve public RPC'dedir. RLS korunur.
- Öncesi/sonrası: 7 hesap, 113 geçmiş kaydı, 3.513 soru, 688 ders aynı kaldı.
  Kurulumda hesap/ilerleme/bakiye tablolarına veri yazan işlem yoktur.
- Mevcut istemcilerin bayrak göndermeden arkadaş ve sıralamalı maç kullanması
  yerelde doğrulandı. Yeni istemci V87 yeteneğini sunucudan okuyarak Rastgele
  konular seçimini açar. Kod TTL/tek kullanım, ücret/iade/XP kuralları korunur.
- Ödüllü reklam kullanıcı kararıyla kapalı. Sağlayıcı veya sahte ödül eklenmedi.
- **Main birleştirmesi, site dağıtımı, Play yüklemesi yapılmadı.**
  İki gerçek oyuncuyla canlı maç, fiziksel cihaz ve işitme testi yapılmadı.

## Doğrulama makbuzları

`verification-v87/deployment.json` canlı sürüm/kaynak/yetki/fonksiyon karşılaştırmasıdır.
Diğer V87 JSON dosyaları önceki yerel PGlite, Node ve 120 başsız tarayıcı
kontrolünü anlatır; canlı kullanıcı testi diye yorumlanmamalıdır.

MCP aracı canlı migration sürümünü kendi zamanıyla oluşturduğundan, kaynak
dosyasının CLI tarihi ile canlı kayıt tarihi farklıdır. Bu dosya zaten kuruludur;
adı ve kaynak metniyle doğrulanmıştır. Eski migration'ları veya V87'yi yeniden
çalıştırmayın. SQL içindeki `LOCAL DRAFT` başlığı hazırlık tarihindeki yorumdur;
güncel kurulum durumunu bu makbuzdan okuyun.

Otomatik onay denetimi ilk genel onayı eski canlı SQL sınırı nedeniyle reddetti;
bu denemelerde SQL çalışmadı. Kullanıcının dosya özelinde verdiği
“Evet, yalnız belirtilen V87 dosyasını uygula” onayından sonra kurulum başarılı oldu.

## Önceden var olan güvenlik danışmanı bulguları

Kurulum öncesi/sonrası grup ve sayılar aynı; yeni V87 bulgusu yok. Bu, projenin
tüm güvenlik incelemesinin tamamlandığı anlamına gelmez. Mevcut API'ler ve Auth
ayarları bu aktarımda değiştirilmedi.

- [RLS açık/politikasız tablolar — 46 bilgi kaydı](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy)
- [Anonim erişilebilir definer işlevi — 1 mevcut uyarı](https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable)
- [Authenticated definer API'leri — 22 mevcut uyarı](https://supabase.com/docs/guides/database/database-linter?lint=0029_authenticated_security_definer_function_executable)
- [Sızmış parola koruması kapalı — 1 mevcut uyarı](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection)
