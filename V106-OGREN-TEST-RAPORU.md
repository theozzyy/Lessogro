# V106 — Öğren > Test sunumu

Yalnız açık Öğren testinin görünümü yeniden kuruldu. Gerçek HTML/CSS/SVG
bileşenler kullanıldı; referans ekran görüntüsü uygulamaya eklenmedi.

## Görsel değişiklikler

- Üstte mevcut DersKaydır logosu ve gerçek Sikke/Mürekkep kapsülü. Aynı kapsül
  düğmesi taşındı; kaynak paneli ve tıklama işleyicisi korunur. Sikke SVG'si ve
  yeşil Mürekkep/tüy PNG'si değiştirilmedi.
- Geri düğmesi / ortalı Test başlığı, gerçek Soru n/5 sayacı, mevcut geçme
  koşulu ve altın ilerleme çubuğu ayrı bir lacivert kartta hizalandı.
- Gerçek ders/ünite/test bilgileri soldan hizalanan konu başlığında gösterilir.
- İnce mavi kenarlı soru kartı, büyük okunaklı soru, ortalı cevap kutuları,
  mevcut yazı alanı/harf bankası/silme/Kontrol et ve altın kenarlı ipucu eylemi.
- Mevcut soru medyası hazırsa tamamı korunarak gösterilir. Mobilde etiketler
  kesilmesin diye yazının altında ayrı alana alınır; mevcut kaynak düğmesi çalışır.
  Yüklenirken cevap içermeyen yerel konu çizimi görünür. Kesin sahne yoksa
  ölçü/veri/cevap uydurmak yerine yazısız ders bağlamı çizimi kullanılır.
- Koyu tema lacivert/beyaz/altın; mevcut açık tema tercihi de korunur.
  Yeni mor/lila tema, animasyon, font veya bağımlılık yoktur.
- Alt menü dosyası/ölçüsü/ikonları, seçili Öğren vurgusu ve mevcut safe-area
  düzeni aynıdır. Sorular mevcut iç kaydırmada devam eder; yeni dış scroll yoktur.

## Değişen uygulama dosyaları

| Dosya | Neden |
|---|---|
| `quiz-presentation-v106.css` (yeni) | Yalnız açık quiz görünümüne kapsamlanmış stil |
| `quiz-presentation-v106.js` (yeni) | Mevcut DOM'u hizalayan, soruyu yalnız okuyan sunum ve SVG |
| `cloze.js` | `syncTestVisual` içine tek sunum çağrısı; başka fark yok |
| `index.html` | İki yeni yerel sunum dosyasını yükler |
| `sw.js` | Yalnız cache adı V106; güncellenen dosyaların eski cache'e takılmaması |

Ek inceleme dosyaları: bu rapor, AGENTS.md başlığı, .vercelignore dışlama
kuralları, çizim provenans kaydı, değişen dosya listesi, tools/verify-learn-ui-v106.cjs
ve verification-v106 kanıtları. Bunlar sunucu veya ürün akışı değişikliği değildir.

## Korunan işleyiş

Öğren'in soru seti ve mevcut soru sırası/seçim kodu, ünite/ders sırası, kilitler,
ilerleme ve tamamlanma kayıtları, 5 soruda 3 doğru kuralı, cevap kontrolü,
tekrar deneme, XP/Sikke ödülleri, Mürekkep ve 10 Sikke ipucu işlemi değiştirilmedi.
Mevcut soru türleri de korunur; boşluk doldurma çoktan seçmeliye çevrilmedi.
Doğru cevap yalnız mevcut değerlendirme aşamasında açılır. İpucunun mevcut
harf açma davranışı aynıdır. Öğren verileri, Düello, Ana Sayfa, Profil ve görev
dosyaları aynı kaldı. Veritabanı/Supabase/yayın işlemi yapılmadı.

## Kontrol

- Chromium, gerçek uygulama kaynakları ve banka; sentetik yerel hesap.
- 320, 360, 390, 430 px telefon ve 844 px yatay görünümde 40 soru/tür/genişlik
  senaryosu: yatay taşma yok, harfler/uzun cevaplar sarılır, ipucu kaydırılarak
  ulaşılır ve iç kaydırma alt menünün üstünde biter.
- Harf düğmeleri, silme, metin alanı, Kontrol et, cevap sonrası doğru/yanlış
  durumları, sonraki soru ve mevcut çoktan seçmeli soru desteği kontrol edildi.
- İpucu iki kez istendiğinde tek 10 Sikke işlemi; dinamik kapsülde 73→63
  (yalnız test düzeneği verisi; gerçek kullanıcı bakiyesi değildir).
- 688 kayıtlı ders içindeki 3590 soru yerleşiminde yeni çizimler metin/cevap
  üretmedi, soru nesnelerini değiştirmedi ve hata oluşmadı. Bunlar 3285 benzersiz
  mevcut sorunun derslerdeki yerleşimleridir; yeni soru eklenmedi.
- V105 ile aynı beş soruluk, 3 doğru / 2 yanlış alıştırma izi ve sonuç incelemesi
  aynı; alıştırma normal öğrenme ilerlemesini değiştirmedi.
- Ders yolu, Profil ve Ana Sayfa görünür DOM stilleri V105 ile aynı.
- Mevcut image-loader.js ve medya motoru gerçek yerel çizim yükledi; kaynak
  düğmesi yanıt öncesi kapalı, yanıt sonrası açıldı. Sonraki soruda eski medya
  temizlendi. Harici istekler testte engellendi; bu canlı lisans/servis testi değildir.
- JS sözdizimi ve korunan dosyaların SHA-256 karşılaştırması geçti.

Testler fiziksel cihaz, canlı hesap işlemi veya üretim servisi testi değildir.
200% kök yazı boyutu denemesinde soru kontrolleri kaydırılarak ulaşılır; mevcut
ortak alt menünün büyüyen etiketleri bu görevin dışında kalır, yeniden tasarlanmaz.

## Yeniden çalıştırma

Playwright kurulu Node ortamında `node tools/verify-learn-ui-v106.cjs`.
Gerekirse PLAYWRIGHT_MODULE ile modül yolu, CHROMIUM_PATH ile tarayıcı yolu,
UI_TEST_OUTPUT ile çıktı dizini belirtilebilir. Hesap/veri erişimi gerekmez.
Ek önce/sonra ve gerçek medya yükleme denetim çıktıları verification-v106 içindedir.

![430 px koyu test önizlemesi](verification-v106/history-430.png)

Çizim kaydı: quiz-illustration-provenance-v106.json.
