# DersKaydır V82 aktarımı — 24 Ekim 2026

Depo: özel `theozzyy/Lessogro`. Dal: `codex/derskaydir-v82-quests-xp`.
Taban: birleştirilmiş V81 main, `f1e46d9123f6e62169cf317a357715269ab1ffa7`.
Bu aktarım PR içindir; main'e birleştirme veya site/Android dağıtımı değildir.
Vercel'de yalnız bu dalın otomatik dağıtımı kapatılır; mevcut ayarlar korunur.
ZIP/AAB, imza sırrı, kullanıcı ekran görüntüsü veya kişisel veri dökümü yüklenmez.

## Canlı SQL — kullanıcı açıkça onayladı

Önce yalıtılmış yerel PGlite/model kontrolleri, sonra yalnız aşağıdaki iki
migration Lessogro `dodrflkwjekldjipgbqd` projesine uygulandı:

| Kaynak dosya | Canlı migration sürümü | Sonuç |
| --- | --- | --- |
| 20261023142613_content_and_milestones_v81.sql | 20261023214546 | 133 anahtar, 19 ders/test eklendi |
| 20261023204344_quests_xp_v82.sql | 20261023214645 | 6 özel tablo, 6 fonksiyon, 18 görev şablonu, 1.831 gönderi anahtarı |

MCP'nin atadığı canlı sürüm numaraları kaynak dosya adındaki hazırlama
zamanlarından farklıdır. İsim ve SHA-256 eşleşmeleri
`verification-v82/live-sql.json` içindedir. Dosyaları yeniden veya eski
migration'larla topluca çalıştırmayın.

Güncel dersler: Türkçe 6, Tarih 34, İngilizce 69; toplam 688. Matematik 190.
Yeni kayıtlar dışında eski soru/ders hash'leri aynı; 7 hesabın bakiye/ilerleme
hash'leri ve toplam 388 Sikke değişmedi. Gerçek kullanıcı adına yeni ödül
RPC'si çağrılmadı. XP defteri ve görev dönemleri kontrol anında boştu;
ödüller kullanıcı etkinliği ve yetkili uygulama eşitlemesiyle işlenir.

V82 mevcut puan/auth/lig RPC'lerini değiştirmez. V81 yalnız onaylanan seviye
yolu sınıflandırıcısını genişletir. Canlı fonksiyon karşılaştırması bunu
doğruladı. Eski taslak başlıkları ve V81 raporları önceki teslim durumudur;
güncel SQL makbuzu bu belgenin yanındaki doğrulama klasöründedir.

## Doğrulama ve sınırlar

- İlk tam test +3 XP, ilk 3/5 geçiş +2 XP; yarım test ve tekrar için yeni temel XP yok.
- Günlük üçlü sabit, ders dönüşümlü ve yalnız açık testler; Sikke bir kez,
  günlük bonus bir kez. Haftalık görev XP toplamı 70.
- Kapanmış haftalık/gerçek aylık lig ödülleri, ayrı katılım kuralı ve tekilleştirme.
- 30 önceki puan + en fazla 70 yeni puan = 100; tekrar ve aynı makbuz +0.
- Altı yeni tabloda RLS açık; anon RPC kapalı, authenticated RPC açık;
  doğrudan XP tablosu SELECT/INSERT kapalı. Hesap ayrımı ve sentetik hesap
  silme cascade'i yalnız yerel veritabanında kontrol edildi.
- Yerel misafir modelinde kalıcı seçim, gün değişimi, özgün gönderi/soru
  sayımı, doğru seviye eşikleri ve buluta yerel kanıt aktarımının reddi doğrulandı.
- Mevcut yerel uygulama varlık derlemesi başarılı. Beşli menü ve yeni görev
  modülleri pakette bulunur. Telefon/tarayıcı arayüzü ve gerçek hesapla
  uçtan uca ödül akışı doğrulanmış değildir; fiziksel cihaz testi yapılmadı.

Güvenlik denetiminde mevcut public definer RPC uyarıları ve parola sızıntısı
koruması uyarısı bu kapsamda değiştirilmedi. Yeni altı özel tablonun politika
olmaması doğrudan erişimi kapalı tutmak içindir; yeni public RPC invoker'dır.
Başvuru: [RLS denetimi](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy),
[public definer denetimi](https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable),
[oturumlu definer denetimi](https://supabase.com/docs/guides/database/database-linter?lint=0029_authenticated_security_definer_function_executable),
[parola koruması](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection).

Kaynak kanıtı: `verification-v82/local-database.json`, `local-model.json`,
`live-sql.json`. Gerçek hesap verisi veya sır içermeyen sayım/hash makbuzlarıdır.
