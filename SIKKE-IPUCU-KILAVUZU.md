> **Önceki sürümün referans belgesi.** V28 kurulumu ve güncel Sikke kayıtları için `GUNLUK-SIKKE-KILAVUZU.md` dosyasını okuyun.

# Lessogro v23 — Sikke, ipucu ve reklam simülasyonu

## Kurulum

Tam ZIP içindeki `dersreels` klasörünün dosyalarını mevcut projenin köküne birlikte yükleyin. `index.html` proje kökünde kalır. Bu güncelleme için yeni CDN, reklam SDK'sı veya Supabase SQL işlemi gerekmez. Sikke ekonomisi cihazda tutulur; v22'deki bulut lig servisi aynı şekilde çalışır.

Yalnız v22'ye ekleme yapacaksanız **`cloze.js`, `cloze.css`, `sw.js`** dosyalarının tamamını değiştirmeniz yeterli. Eski dosyaların sonuna ikinci bir Test modülü eklemeyin. Kabuk önbelleği `lessogro-v23` oldu; yayından sonra sayfayı yeniden yükleyin veya PWA'yı kapatıp açın. Tarayıcı verilerini temizlemek gerekli değildir; temizlerseniz yerel bakiyeniz de silinir.

Tam JavaScript, CSS ve SVG kod blokları **`KOPYALA-YAPISTIR.md`** dosyasında bulunur. Ayrı dosyalar kullanıma hazırdır.

## Sikke cüzdanı

- Yeni kullanıcı/ziyaretçi **50 Sikke** ile başlar. Var olan bakiyesi 0 ise yeniden 50 verilmez.
- Anahtar: `Lessogro_Sikke_v1::[rumuz]`. Örnek: `Lessogro_Sikke_v1::kullanici_1234`. v22'nin `backendLeague.getUsername()` kimliği kullanılır; profil yoksa mevcut kalıcı misafir rumuzu kullanılır. Kimlik servisi kullanılamazsa son yedek `guest` olur.
- `StudyStorage` üzerinden saklanır. Depolama engelli/dolu ise uygulama oturum belleğiyle devam eder; başlangıçta depolama uyarısı açmaz. Kalıcı kayıt yapılamayan bir harcama/ödülde sayaç güncellenir ve kısa durum mesajı bu oturum sınırlamasını açıklar.
- Farklı rumuzlar ayrı cüzdan kullanır. Sikke bu sürümde Supabase'e eşitlenmez; başka cihazda aynı kullanıcı için ayrı yerel bakiye vardır.
- Aynı sekmedeki işlemler sıraya alınır. Web Locks bulunan tarayıcılarda aynı origin'deki sekmelerde cüzdan işlemleri de sırayla yapılır. Bu API bulunmayan tarayıcılarda taze bakiye okuması ve sekme içi işlem kuyruğu kullanılır; localStorage sekmeler arasında tam bir veritabanı işlemi sağlamaz.
- Sikke, lig puanı ve quiz başarı puanı birbirinden bağımsızdır. İpucu kullanımı mevcut puan formülünü değiştirmez.

## İpucu — 10 Sikke

Test ekranındaki **İpucu Kullan · 10 Sikke** düğmesi iki soru türünde de bulunur.

- **4 şıklı soru:** Yanlış seçeneklerden rastgele ikisi gizlenir ve pasifleştirilir. Doğru seçenek ve bir yanlış seçenek kalır. Elenen seçenekler A–D / 1–4 kısayollarıyla seçilemez.
- **Boşluk doldurma:** Henüz boş olan kutulardan en fazla ikisine doğru harf yazılır. Hem `S.chars` hem `S.boxes` güncellenir. Bu harfler altın renkle işaretlenir ve Sil düğmesi/Backspace ile silinmez. Uzun kelimelerdeki mevcut ücretsiz ilk harf korunur.
- Yalnız bir boş kutu kaldıysa bir harf açılır ve ipucunun sabit 10 Sikke maliyeti uygulanır. Hiç boş kutu kalmadıysa düğme pasiftir ve ücret kesilmez. Yanlış yazılmış harflerin üzerine otomatik yazılmaz.
- Her soru **bir kez** ipucu kullanır. Yanlış cevaplanan soru turun sonunda tekrar geldiğinde aynı ipucu geri uygulanır; ikinci ücret kesilmez. Yeni turda yeni soru için yeniden ipucu kullanılabilir.
- Bakiye 10'dan azsa ipucu pasif olur ve reklamla Sikke kazanma bilgisi gösterilir. Cevap kontrol edilirken ve sonuç gösterilirken ipucu kullanılamaz.
- Çift dokunma, hesap/soru değişimi ve bekleyen işlem için koruma vardır; koşullar ödeme anında tekrar kontrol edilir.

## Reklam simülasyonu — +10 Sikke

Sayaç yanındaki **🎬 Reklam İzle · +10 Sikke** düğmesi, **Reklam simülasyonu** etiketli pencereyi açar ve 2,5 saniyelik demoyu doğrudan başlatır. Gerçek reklam isteği veya SDK çağrısı yoktur.

- Sayaç ve ilerleme çubuğu gösterilir. Tamamlandığında cüzdana bir kez **10 Sikke** eklenir: “Reklam izlendi! +10 Sikke kazanıldı.”
- Kapatma, Escape, pencere dışına dokunma, başka sekmeye/sayfaya geçme, uygulamayı arka plana alma veya farklı hesaba geçme simülasyonu iptal eder; ödül verilmez.
- Ödül başlangıçtaki rumuza bağlıdır; başka hesaba geçişte aktarılmaz. Çift tıklama aynı reklamı iki kez başlatmaz veya ödüllendirmez.
- Modal odağı kendi içinde tutar; arka plandaki Test ve alt gezinme düğmeleri geçici olarak etkileşime kapatılır. Kapanınca önceki odak geri verilir.
- Bu taslakta tekrar izleme limiti/cooldown yoktur. Gerçek reklam eklendiğinde ödül, SDK'nın tamamlanma olayı ve sunucu doğrulamasıyla bağlanmalıdır.

## Dosya değişiklikleri

| Dosya | Değişiklik |
| --- | --- |
| `cloze.js` | Kullanıcıya ait Sikke cüzdanı, sayaç, soru bazlı ipucu durumu, MC eleme, Cloze harf açma, reklam simülasyonu ve yaşam döngüsü korumaları. |
| `cloze.css` | Altın Sikke sayacı, ipucu düğmesi, açılan harfler, elenen şıklar, küçük ekran ve azaltılmış hareket desteği olan modal. |
| `lydia-coin.svg` | Paylaşılan referanstaki karşılıklı aslan/boğa figürlerini temsil eden özgün vektör ikon. |
| `sw.js` | Yalnız kabuk sürümü v22 → v23. Mevcut ağ/önbellek davranışı korunur. |

SVG, `cloze.js` içinde gömülüdür; ikon için ayrıca resim indirilmez. Her SVG örneğinin başlık ve gradient kimlikleri benzersizdir. `lydia-coin.svg` ayrıca düzenlenebilir kaynak olarak pakettedir; uygulamanın çalışması için ayrı bir görsel dosyası yüklemek gerekmez.

v22'nin içerik havuzu, medya motoru, sonraki beş kart ön yüklemesi, ses efektleri, maskotu, ders filtreleri, bulut skor köprüsü ve lig arayüzü korunmuştur. Önceki Supabase kurulum açıklaması `SKOR-KOPRUSU-KILAVUZU.md` içinde kalır; Sikke eklemek için bu SQL'yi yeniden çalıştırmayın.

Bu teslimde kaynak kod statik olarak incelendi. Uygulama/telefon testi çalıştırılmadı; canlı Vercel'e yayın veya Supabase'e yazma yapılmadı.
