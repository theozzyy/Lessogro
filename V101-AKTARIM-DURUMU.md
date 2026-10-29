# V101 aktarım durumu — 29 Ekim 2026

150 yeni özgün gönderi ve bağımsız SVG şemaları GitHub'a aktarıldı. Akış
1901 → 2051 gönderiye çıktı. Kart/tema/alt menü ve kullanıcı işlevleri korunur.

- Depo: https://github.com/theozzyy/Lessogro
- Dal: `codex/derskaydir-v101-education-batch`
- PR: https://github.com/theozzyy/Lessogro/pull/44
- Kaynak commit: `0b3d943551688c175e32e1889bf649e2439a8ddc`
- Kaynak tree: `4be3eef30a170ab90ebc7f5127c63f566141ec7a`
- 341 kaynak dosyasının Git blob özeti yerel byte'larla tam eşleşti.
  Beş mevcut dosya güncellendi, 336 yeni dosya eklendi. Kapsam dışındaki
  5315 eski dosya aynı kaldı; dosya silinmedi. Bu makbuz, aktarım raporu ve
  AGENTS aktarım kaydı kaynak commit'ten sonraki belge commit'inde bulunur.
- GitHub'da yerel görsel testlerin ekran görüntüleri/dependency dizinleri yok;
  çalışma kaynakları, özgün SVG'ler, lisans/kaynak kayıtları ve ilgili JSON
  kontrol sonuçları var. Büyük yerel inceleme çıktıları kaynak klasöründe korunur.

## Supabase

Kullanıcının tam dosyaya özel açık onayıyla `V101-KESFET-KATALOG.sql`,
Lessogro (`dodrflkwjekldjipgbqd`) projesinde yalnız bir kez uygulandı.
SHA-256: `82e84c688cdceb06a8f45c21a0917629e97029f4970da66afc90d2e22d2157c4`.

Mevcut `account_questions` ve `quest_post_catalog_v82` özel kataloglarına
150'şer kayıt eklendi. 150+150 kaydın tüm alanları beklenenle eşleşti;
puanlanan soru eklenmedi. Eski katalog kayıtlarının ve bütün public/private
fonksiyon/ACL tanımlarının özetleri değişmedi. Şema, RPC, hesap, ilerleme,
ödül, puan ve bakiye değişmedi. Kullanıcı RPC'si çağrılmadı; eski SQL'ler
yeniden çalıştırılmadı. Ayrıntı: `verification-v101/live-catalog.json`.

Bu SQL'i yeniden uygulamayın. Yeni canlı SQL dosyası ayrı onay gerektirir.

## Yayın ve kontrol sınırı

PR açıldı; main birleştirilmedi. Kaynak commit'in Vercel durumu `failure` ve
açıklaması `Canceled from the Vercel Dashboard`. Başarılı önizleme/site yayını
doğrulanmadı; dağıtım yeniden başlatılmadı ve hosting ayarları değiştirilmedi.
Kaynak yükleme ve Supabase katalog aktarımı tamamlandı.

Yerel içerik/UI testleri `V101-ICERIK-RAPORU.md` ve `verification-v101/`
içindedir; gerçek üretim kullanıcısıyla etkileşim veya cihaz kurulumu yapılmadı.
Dosya bazlı aktarım kanıtı `verification-v101/github-transfer.json` içindedir.
