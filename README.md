# Lessogro v48 — Güvenli test görseli açıklaması ve sade Haftalık Lig

Bu klasör uygulamanın web köküdür. Tam paketin üst klasöründe kurulum ön koşulları ve kontrol raporları bulunur. Bu sürüm mevcut v47 üzerine hazırlanmıştır. Yalnız test görselinin bilgi sunumu ve Haftalık Lig'in yerleşimi güncellenmiştir.

## Mevcut v47 için kurulum

1. `Lessogro-v48-guncelleme.zip` içindeki `dersreels` dosyalarını, GitHub'da uygulamanın aynı dosyalarının üzerine koy. Güncelleme paketi yalnız v47'ye göre değişen dosyaları içerir. Tam paket, uygulamanın bütün dosyalarını içerir.
2. Yeni **test-image-policy.js** dosyasını da yükle. `index.html` bu dosyayı yükler; `sw.js` önbelleği v48'e geçirir. Eski dosyanın altına ikinci fonksiyon kopyası ekleme; dosyaları bütünüyle değiştir.
3. **Bu güncelleme için Supabase SQL Editor'da yeni SQL çalıştırma. SQL, RLS, RPC ve Cron değişmedi.** v47 rehber/sezon geçişin zaten çalışıyorsa yeniden çalıştırman gerekmez.

`kontroller` klasörü ve kökteki raporlar çalışma kanıtıdır; uygulamanın çalışması için GitHub'a yüklenmeleri gerekmez. `dersreels/KOPYALA-YAPISTIR.md` değişen arayüz dosyalarının eksiksiz kodunu içerir.

Tam paketteki eski SQL dosyaları yalnız mevcut altyapının ön koşullarıdır; **v48 migration'ı değildir**. Supabase'i ilk kez kuruyorsan önceki kurulum sırası şöyledir: `dersreels/supabase-online.sql` → `TEST-PUAN-GOCU.sql` → `HESAP-ESITLEME.sql` → `CEVAP-ICERIK-GOCU.sql` → `LIG-DONEM-ODUL-GOCU.sql` → `REHBER-SEZON-GOCU.sql`. Cron kurulmamışsa önce Supabase Cron özelliğini etkinleştir, sonra mevcut `LIG-CRON-KURULUM.sql` dosyasını çalıştır. Kurulu bir projede bu adımları bu sürüm nedeniyle yeniden uygulama.

## Test görseli koruması

- Boşluk doldurma ve çoktan seçmeli sorular aynı sunum korumasını kullanır. Puanlı test ve ücretsiz alıştırma bu kurala dahildir.
- Sıradan konu/ünite adı güvenli bir test açıklaması sayılmaz. Cevap öncesinde yalnız test için özellikle hazırlanmış `testImageCaption` / `quizImageCaption` alanları adaydır; kanonik cevap veya kabul edilen alternatiflerle çakışanlar gizlenir. Güvenli açıklama yoksa `figcaption` hiç görünmez. Soru cümlesinden açıklama üretilmez.
- Alternatif metin cevap öncesinde genel **“Soruya ait görsel”** olur. Kaynak, sanatçı, lisans açıklaması ve kaynak bağlantıları değerlendirmeye kadar bilgi panelinin DOM içeriğine eklenmez; bilgi simgesi de gizlidir. Yanıtı ele verebilen üretilmiş konu şeması aynı süre boyunca gösterilmez. Fotoğraf indirmesi devam eder.
- Gerçek doğru/yanlış kontrolünden sonra mevcut açıklama görünür; bilgi simgesinden kaynak ayrıntıları açılabilir. Yalnız seçenek seçmek veya cezasız yazım uyarısı almak kilidi açmaz. “Tekrar Dene” eski açıklamayı ve açık bilgi panelini kapatır. Kaydedilmiş soruya dönüldüğünde mevcut değerlendirme durumu kullanılır.
- Geç gelen fotoğraf/kaynak yanıtı aynı kapıdan geçer. Önceki soruya ait yanıt yeni sorunun bilgilerini açamaz. Görsel cevap sırasında yeniden indirilmez.
- Karma alıştırmada görselin üstündeki aynı konu başlığı da cevapla çakışıyorsa değerlendirmeye kadar güvenli ders/bağlam bilgisine döner.
- Soru havuzundaki **935 soru / 18 ders** tarandı. Önceki görsel açıklamasında cevap sözcüğüyle çakışan **463 kayıt** bulundu. Örnekler: Kadeş (`legacy-10010`), Kaime (`legacy-10000`), Platon (`legacy-10009`), Mariana (`legacy-10011`), Uranüs (`legacy-10015`), Cervantes (`legacy-10017`). Bu mevcut havuzda önceden yazılmış test için güvenli açıklama alanı bulunmadığından açıklama cevap öncesinde gizlidir; mevcut açıklamalar sonrasında erişilebilir kalır.

Karşılaştırmanın normalizasyonu yalnız açıklamanın gizlenmesi içindir; cevap kabul kurallarını veya puanlamayı değiştirmez. Soru, doğru cevap ve medya kataloğu kayıtları değiştirilmedi.

## Haftalık Lig

- Lig adı, sunucudan gelen hafta aralığı ve yenilenme sayacı kompakt başlıkta yer alır; hemen ardından oyuncu sıralaması gelir.
- Büyük kişisel puan kartı yerine listenin altında, başlangıçta kapalı **Puan durumum** alanı vardır. Kendi puanı/sırası buradan açılır.
- İlk üç madalya/taç işaretleri ve kullanıcının kendi satırının vurgusu korunur. Bağlantı durumu ve oyuncu sayısı listenin altındadır.
- Genel Lig'in mevcut sezon tasarımı, yenileme, dönemler, puan hesabı, eşitlik kuralı, ödüller, arşiv ve sunucu saati değişmedi.

## Değişen uygulama dosyaları

| Dosya | Değişiklik |
| --- | --- |
| `test-image-policy.js` | Yalnız sunuma ait güvenli açıklama/cevap çakışması kontrolü |
| `cloze.js` | Açıklama ve alt metin kilidi; mevcut değerlendirme sonrası açılma; karma alıştırma başlığı koruması |
| `media-engine.js` | Teste özel bilgi paneli/şema kilidi ve asenkron medya koruması |
| `league.js`, `league.css` | Haftalık sıralamanın öne alınması ve küçük açılır kişisel özet |
| `index.html`, `sw.js` | Yeni modülü yükleme ve v48 uygulama önbelleği |

İçerik, cevap politikası, puan, cüzdan, mürekkep, backend, diğer ekran stilleri, maskot ve animasyon/ses dosyaları korunmuştur.

## Yapılan kontroller

- Tüm JavaScript dosyalarının ve HTML içindeki scriptlerin sözdizimi; yerel varlık bağlantıları ve açılış CSS eşleşmesi.
- 935 gerçek soru üzerinde açıklama politikası; güvenli özel açıklama ve cevap/alternatif/özel ad/tarih/noktalama çakışmaları.
- Gerçek soru ve arayüzle cevap öncesi, fotoğraf yüklenmesi sonrası, yazım uyarısı, doğru/yanlış kontrolü, bilgi simgesi, tekrar deneme, çoktan seçmeli sonraki soru ve geç kalan medya yanıtı.
- 320/390/768 px Haftalık Lig yerleşimi, ilk sıraların görünürlüğü, madalyalar, kapalı kişisel özet, yenileme ve Genel Lig'e geçişte mevcut sezon/ödül gösterimi.
- İçerik/puan/backend/mürekkep dosyalarının v47 ile SHA-256 eşitliği; `cloze.js` değişikliklerinin yalnız sunumla sınırlı olması.

Raporlar `kontroller` ve `KAYNAK-DENETIMI.json` dosyasındadır. Tarayıcı kontrolleri gerçek yerel uygulama dosyalarıyla, kontrollü oturum/lig/medya yanıtlarıyla yapıldı. **Canlı Supabase veya dış fotoğraf servisleri üzerinde işlem yapılmadı.** Harici görsellerin piksel içeriği OCR ile taranmadı; koruma bu istekteki başlık, açıklama, alt metin, bilgi/kaynak etiketi ve üretilmiş şema sunumunu kapsar.
