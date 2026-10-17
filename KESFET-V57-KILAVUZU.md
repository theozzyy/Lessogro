# Lessogro V57 — Keşfet ve içerik güncellemesi

17 Ekim 2026. GitHub tabanı: `theozzyy/Lessogro` main `7f63d97f2fda577c51eeef01b9126cadeb1e442e`.

## Yapılanlar

- Keşfet medyası ayrı alanda; sosyal işlemler ayrı yatay satırda. Uzun açıklama beş satırdan sonra **Daha fazla göster**, açılınca **Daha az göster** ile yönetilir. İç metin kaydırması kaldırıldı; asıl akış kayar. Kayıtlı metin değiştirilmez.
- 18 mevcut ders alanının her birine **8 kart + 4 test + 20 soru**: toplam **144 kart, 72 beş soruluk test, 360 soru**. Bu sayılar önceki V56 eklerine ilavedir. Yeni soruların zorluğu %30 orta, %50 orta-zor, %20 zor. Sınav dışındaki alanlara zorla TYT/AYT/KPSS etiketi verilmedi.
- Alanlar: Tarih, Coğrafya, Vatandaşlık, Müzecilik, Edebiyat, Psikoloji, Astronomi, Biyoloji, Sanat, Felsefe, Fizik, Kimya, Matematik, Tıp, Müzik, Mimari, Teknoloji, İngilizce. Ayrıntılar `content-v57-manifest.json`; bilgi araştırma notları `content-sources-v57/`.
- Eski 1.445 soru kimliği ve 259 testin kimliği/soru sırası korundu. Eski içerik dosyaları değiştirilmedi. Mevcut soruların doğruluğunun tamamının yeniden incelendiği iddia edilmez.
- Başarısız sonuç açıkça **Başarısız — tekrar dene** ve kırmızı dolgu ile gösterilir. 0–2 doğru tamamlanma/sonraki ders/başarı ödülü sağlamaz. Tekrar Dene aynı testin kayıtlı beş sorusunu başlatır. 3–5 doğru başarılıdır. Önceden tamamlanmış kayıtlar korunur; puan formülü değişmez.

## Medya ve videolar

- 1.273 görünür editoryal kartın medya kaydı var. Önceki dosya bazında doğrulanmış 12 varlık korunur; kalan 1.261 kartta bu çalışma için kodla üretilmiş özgün SVG konu şemaları kullanılır. Bunlar gerçek fotoğraf veya tarihî belge olarak sunulmaz. Haricî fotoğraflar için önceki CC BY/CC0/kamu malı koşulları korunur.
- Yeni dosya başına kayıt: `media-license-inventory-v57.json`; erişilebilir kaynak sayfası: `/gorsel-lisanslari.html`; özgün çizim açıklaması: `ORIGINAL-DIAGRAMS-V57.html`. Özgün projeye ait çizimlere izinsiz CC0/CC BY lisansı verilmedi. Bilinmeyen eski medya Keşfet izin listesine eklenmedi.
- **Sınır:** her kart için kapsamlı bir fotoğraf araması tamamlanmadı. 615 eski içerikte bilgi kaynağı URL'si yoktur; uydurulmadı. 159 şema konu adı ve temsili çizim düzeyindedir. Bunlar ayrıntılı bilimsel model veya gerçek arşiv görüntüsü değildir. Soru ekranları ve diğer alanlardaki eski medya bu Keşfet izin listesiyle otomatik olarak doğrulanmış sayılmaz.
- **3 gerçek Türkçe yapay sesli video:** Pisagor 53,08 sn; Ohm 55,48 sn; transkripsiyon 55,53 sn. Özgün şema animasyonları, H.264/AAC; fotoğraf, üçüncü taraf müzik veya kişi taklidi yok. Coqui Türkçe modellerinin MIT ve Common Voice eğitim seslerinin CC0 kanıtları dosyalıdır. İnsan dinlemesiyle bağımsız telaffuz kontrolü yapılmadı.
- `assets/video-v57/` MP4/poster/VTT/metin dökümü/zamanlama ve envanteri içerir. Model ağırlıkları, Python bağımlılıkları ve WAV asılları web uygulamasına eklenmedi.
- Video sıklığı `feed-videos.js` içindeki `everyOrganic:12`. Uygun ders filtresinde hazır video adayı varsa en az 12 normal karttan sonra gelir; aday yoksa sahte video üretilmez. Aynı anahtar son 12 kartta gösterildiyse tekrar seçilmez. Hızlı test/reklam sayımı ayrı kalır. Ses otomatik başlamaz; oynatma/duraklatma, ses ve CC kontrolleri ile döküm bağlantısı vardır. Video açıkken arka plan müziği kesilir; sayfa/kart/pencere değişiminde duraklar.

## Supabase: gerçekten uygulanan işlemler

Proje **Lessogro**, ref **`dodrflkwjekldjipgbqd`**, URL `https://dodrflkwjekldjipgbqd.supabase.co`. Proje URL'si uygulama yapılandırmasıyla eşleştirildi.

1. Önceki **V56-ICERIK-KATALOG.sql** incelendi, çakışma kontrolü yapıldı ve uygulandı: 360 soru, 72 ders testi, 432 test kataloğu kimliği.
2. Canlıda v53 başarı işaretine rağmen mevcut RPC/fonksiyon bağlantılarının eski davranışı çağırdığı bulundu. **V57-BASARI-BAGLANTISI.sql** önce ROLLBACK ile derlendi, sonra uygulandı. Mevcut beş fonksiyonun başarı/guard bağlantıları onarıldı; yeni tablo, RLS, ayrı backend veya kullanıcı geçmişi dönüşümü yapılmadı.
3. **V57-ICERIK-KATALOG.sql** çakışma kontrolünden sonra uygulandı: 360 yeni soru, 72 ders testi, 432 test kataloğu kimliği. Aynı dosya ikinci kez çalıştırıldı; sayılar değişmedi. Yalnız mevcut kataloglara INSERT/ON CONFLICT DO NOTHING yapar; uyuşmayan mevcut kayıt görürse işlem geri alınır.

**Yeniden kurulacak aynı mimaride sıra:** mevcut V45/V53 altyapısı → V56 katalog → V57 başarı bağlantısı → V57 katalog. Bu Lessogro projesinde işlemler tamamlandı; kullanıcı tekrar çalıştırmak zorunda değildir. Başka sürümde fonksiyon yaması uymazsa durur; korumayı kaldırarak zorlanmamalıdır.

Eski (V56/V57 dışındaki) katalogların öncesi/sonrası MD5'leri aynı:

- Sorular: `49ab2d50d7a9027d9b3ddb39ff0521a0`
- Dersler: `d0f07bac2186ca4988e7a52d7f3ae070`
- Test kataloğu: `93d18e2af182f75608cd2ab2736c28be`

Gerçek hesap adına test/ödül üretilmedi. Hesaplar, cüzdanlar, ilerleme ve lig geçmişi silinmedi/sıfırlanmadı.

## Doğrulamalar ve sınırları

- 415 ön yüz ilerleme kontrolü: tüm 18 derste 0–5 doğru, başarısız kilit, eski tamamlamanın korunması.
- 66 sunucu kontrolü: canlı fonksiyon gövdelerinin yalnız `pg_temp` kopyaları, kurgusal veri ve ROLLBACK. Aynı beş soruyu zorunlu tutma, tekrar gönderimin tekilleştirilmesi ve eski tamamlamalar doğrulandı. Gerçek hesap/RLS için uçtan uca test değildir.
- 320/360/390 pikselde gerçek kart işlevi/stil sırası: beş satır, aç-kapa, klavye/ARIA, kısa içerik, yeniden boyutlandırma ve taşmama kontrolleri.
- 1.261 SVG: dosya SHA-256, metin taşması ve etkin/haricî öğe taraması. 3 video: tam decode, hareket, boyut, VTT ve ses clipping kontrolü.
- AdSense kapısı yeni okuma DOM'una uyarlandı; sahte içerik, test/sonuç/arama/profil/ayar/yükleniyor/pencere durumlarında kapalı kalır. Yeni SDK/slot/ödül eklenmedi. +5 ödüllü reklam kapalıdır. Gerçek reklam isteği/tıklaması denenmedi.
- Kontrol sonuçları `verification-v57/` içindedir. Gerçek telefon/VoiceOver, insan ses değerlendirmesi, canlı oturum ve gerçek reklam sunumu ayrıca doğrulanmalıdır.

## GitHub ve yayımlama

Güncelleme ayrı `codex/v57-kesfet-duzen` dalına hazırlanır. Vercel Preview bu dalda `vercel.json` ile kapalıdır. Main'e birleştirme, site dağıtımı, Android AAB veya Play Console işlemi bu çalışmada yapılmaz. Bu rapor AdSense onayı veya Android paketinin tüm medya hakları bakımından yayına hazır olduğu garantisi değildir.
