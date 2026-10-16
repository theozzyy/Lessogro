# Lessogro v56 — Keşfet içeriği

Kaynak tabanı: `theozzyy/Lessogro`, main `3f39b26dcd0a5e832ab3f4accbb39d3ee5911522`. Hazırlama: 16 Ekim 2026.

## İçerik

18 mevcut dersin **her birine 8 özgün anlatım kartı, 4 adlandırılmış test ve 20 soru** eklendi. Toplam **144 kart, 72 beş soruluk test, 360 soru**. Dersler: Tarih, Coğrafya, Vatandaşlık, Müzecilik, Edebiyat, Psikoloji, Astronomi, Biyoloji, Sanat, Felsefe, Fizik, Kimya, Matematik, Tıp, Müzik, Mimari, Teknoloji, İngilizce.

- Yetkili editoryal veri: `content-v56-science.json`, `content-v56-humanities.json`, `content-v56-culture.json`.
- Tarayıcı verisi: `extra-facts-v56.js`, eski modüllerden sonra ve `content-engine.js` öncesinde yüklenir. Kartlar mevcut `buildDatabase()` akışından, sorular mevcut StudyBank ve StudyLessons üzerinden kullanılır. Beş soruluk her yeni set ayrı `expansionUnit` ile eski setlerin sonuna eklenir.
- 8 kart görünür; kalan soru varyantları `feedHidden` ile yalnız test havuzundadır. Mevcut tekrar geçmişi/seçim mekanizması değiştirilmedi.
- Soru dağılımı her derste 6 orta, 10 orta-zor, 4 zor. Sınav etiketleri yalnız ilgili konularda kullanılır; uzmanlık/genel kültür derslerine sınav etiketi zorlanmaz.
- Kaynaklar ve erişim sınırları `content-sources-v56/` içindedir. Sayısal örnekler, senaryolar ve açıklamalar özgün yazılmıştır; kaynak soruları veya paragrafları kopyalanmamıştır.
- Veri derlemesinde önceki 1.085 sorunun kimliği ile 187 dersin kimliği, sırası ve soru kümeleri korundu. Eski içerik modülleri kaynak karşılaştırmasında değişmemiştir. `content-v56-manifest.json` yeni eşleştirmeleri içerir.

### Başarı ve kaynak sistemleri

Mevcut `learning-path.js`, `cloze.js`, cevap politikası, puan, sikke, mürekkep ve lig kodları değiştirilmedi. Mevcut en az 3/5 kuralı ve başarısız aynı testi yeniden çözmeden ilerleme engeli yeni setlere de aynı StudyLessons akışı üzerinden uygulanır. Bu çalışma eski kayıtları geriye dönük değerlendirmez.

## Keşfet görselleri

**12 doğrulanmış varlık: 8 gerçek fotoğraf/arşiv/uzay aracı gözlemi, 4 bilimsel çizim.** Lisanslar: 4 CC BY 4.0, 3 CC0, 5 kamu malı. CC BY-SA varlık eklenmedi. Yeni görsel yapay zekâ ile üretilmedi.

`licensed-media-v56.js` açık içerik anahtarını, dersini, sayısal kimliğini ve editoryal metni birlikte eşleştirir. Geniş ders adı eşleşmesiyle alakasız fotoğraf atanmaz. Konuya uygun izinli görsel yoksa kart metin olarak kalır.

- **Tam dosya envanteri:** `media-license-inventory-v56.json`.
- **Okunabilir özet:** `MEDIA-LICENSES-V56.md`.
- **Uygulamadaki erişim:** Ayarlar → Görsel kaynakları ve lisanslar; ayrıca görselin ⓘ düğmesi. Herkesin açabildiği sayfa: `/gorsel-lisanslari.html`.
- Kaynak, yazar, lisans bağlantısı, atıf, değişiklikler, ticari/video kullanım koşulları, dosya özeti ve eklenme tarihi kaydedildi. Kaynak kanıtları `media-evidence-v56/` içinde.
- 392 eski yerel SVG ve 178 eski uzak URL statik olarak dosya bazında envanterlendi. Bu 570 kaydın telif/AI kökeni tek tek onaylanmış **değildir**; Keşfet'te kullanımları kapatıldı. Bilinmeyen eski eklenme tarihleri `null` bırakıldı.
- Keşfet'in dinamik görsel araması, üretilmiş şema yedeği, eski görsel kuyruğu ve doğrulanmamış katalog videoları kullanılmaz. Keşfet kuyruğu `licensed-feed:` ile diğer ekranlardan ayrıdır. Kullanıcı yüklemelerinin hakları/AI kökeni varsayılmaz; Keşfet görseli gösterilmez, kayıt/metin silinmez.
- Test, profil ve marka varlıkları bu dar Keşfet denetiminde onaylanmış sayılmaz; mevcut diğer ekranların dosyaları silinmedi. Android paketine dahil edilecek tüm varlıklar için bu kapsam ayrımı dikkate alınmalıdır.

## Video durumu — 0 video

Bu ortamda kullanılabilir Türkçe ses üretimi ve video kodlama aracı bulunmadı. İşletim sistemindeki tek ses İngilizce Microsoft Zira idi; FFmpeg de bulunmadı. Boş/sahte video, sessiz slaytın anlatımlı video gibi sunulması veya otomatik ses eklenmedi. Bu nedenle 10–15 kartta bir video yerleştirme **henüz etkin değildir**.

Tamamlamak için Türkçe TTS/izinli insan anlatımı, video kodlayıcı (ör. FFmpeg), anlatımla zamanlanmış gerçek varlıklar ve WebVTT altyazı gerekir. Dosyalar oluşturulunca kaynakların video kullanım koşulları korunmalı; video yaklaşık her 12 organik kartta bir, duraklatma/sesi kapatma, altyazı ve metin dökümüyle eklenmelidir. Ses açık otomatik oynatma yapılmamalıdır. Bu sürümde yeni bağımlılık/SDK veya sahte medya sağlayıcısı eklenmedi.

## Mevcut Supabase kataloğuna veri kaydı

`V56-ICERIK-KATALOG.sql` **şema migration'ı değildir**. Var olan `account_questions`, `account_lessons`, `lessogro_test_catalog` ve `account_migrations` tablolarına yalnız yeni içerik kaydı ekleyen, transaction içindeki veri aktarımıdır. `CREATE/ALTER/UPDATE/DELETE`, puan veya hesap bakiyesi işlemi içermez.

1. Mevcut v45 cevap kataloğu, v53 içerik kaydı ve v53 başarı kuralının kurulu olduğu proje sahibi tarafından doğrulanmalı. Canlı Supabase durumu bu işte okunmadı; önceki başarı göçünün çalıştığı varsayılmadı.
2. Yeni uygulama kullanıma açılmadan önce **yalnız** `V56-ICERIK-KATALOG.sql` Supabase SQL Editor'da çalıştırılmalı. Bu görevde çalıştırılmadı.
3. Aynı dosya tekrar çalıştırılınca aynı kayıt çoğalmaz. Aynı kimlik veya sıra farklı kayıtla çakışırsa işlem hata vererek geri alınır; eski kayıtlar değiştirilmez. Hata alınırsa ön koşulları atlayıp tablo/fonksiyon silmeyin; gerçek katalog yapısı incelenmelidir.

360 soru, 72 ders seti ve mevcut tek soruluk hızlı akışın bu yeni sorular için 360 katalog kimliği kaydedilir. Hızlı akışın formatı değiştirilmez. Bu veri kaydı yapılana kadar sunucu yeni test kimliklerini reddedebilir; yalnız dosyaları GitHub'a koymak uzaktaki kataloğu güncellemez.

Veri derleme komutu: `node tools/build-content-v56.cjs`. Bu komut editoryal JSON'dan JS, katalog verisi ve manifest üretir; uygulama testi veya canlı SQL çalıştırmaz.

## GitHub ve Android hazırlığı

Değişiklikler `codex/v56-kesfet-icerik` dalında sunulur. `vercel.json` yalnız bu dal için `git.deploymentEnabled: false` ekler; mevcut main üretim ayarını değiştirmez. PR birleştirme ve dağıtım yapılmadı. Main'e birleştirmek mevcut Vercel üretim dağıtımını başlatabilir.

İçerik kaynakları paket hazırlığı için hazırdır. **Tamamlanmayanlar:** 0/gerçek anlatımlı video üretimi, canlı katalog veri aktarımı, canlı uygulama/Android cihaz doğrulaması ve Keşfet dışındaki varlıkların paket lisans incelemesi. Yazılım testi eklenmedi veya çalıştırılmadı; kaynak incelemesi, veri derlemesi ve dosya karşılaştırması yapıldı. Android AAB, site yayını, Play Console veya Supabase değişikliği yapılmadı.
