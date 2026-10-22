# DersKaydır · marka değişimi (V77)

22 Ekim 2026. Temel alınan güncel kaynak: `KonuPik-feed-v76/dersreels`.

## Tamamlanan yerel değişiklikler

- Akış, profil ve Öğren/Test ortak başlıkları, açılış, kayıt/giriş ve şifre
  ekranlarının marka adı **DersKaydır**. Sözcük işaretinde **Ders** beyaz,
  **Kaydır** mevcut `#fbbf24` altın renginde. Mevcut font ve ölçüler korundu.
  Ekran okuyucu adı tek sözcük `DersKaydır`.
- Müzik üretici adı **DersKaydır Stüdyo**; paylaşım/kurulum/yardım metinleri,
  uygulamaya ait koşul metni ve e-posta konu satırları güncel markayı kullanır.
- Ana HTML başlığı, açıklaması, uygulama metadatası, PWA manifest adı,
  çevrimdışı sayfa başlıkları ve Android uygulama etiketi güncellendi.
- 110 mevcut HTML sayfasında (uygulama, okuma, yasal ve kaynak sayfaları)
  görünen marka güncellendi. Okuma sayfası üreticisi de yeni adı kullanır.
  Ders anlatımları, sorular ve kaynak URL'leri yeniden yazılmadı.
- Mevcut özgün uygulama simgesi kitap/tüy kompozisyonunu koruyan **D** harfiyle
  uyarlandı. PWA, favicon ve Android launcher varlıkları bu vektörden üretildi.
- Altı mevcut ders videosu ve altı kapağında yalnız uygulamaya ait marka
  bölgeleri değiştirildi. Orijinal sıkıştırılmış ses akışı `-c:a copy` ile
  korundu; yeni ses, altyazı veya ders anlatımı üretilmedi.
- Kayıtlı özgün ders SVG'lerinin marka sunumu `brand.js` / `feed-diagrams.js`
  aracılığıyla gösterim kopyasında güncellendi. Kaynak SVG'ler ile tarihsel
  hak/hash kanıtları korunur. Üçüncü taraf eser sahibi ve lisansları korunur.
- Yeni kaynak: `derskaydir-icon.svg`. Marka uyarlamalarının güncel dosya hash
  değerleri: `media-license-brand-v77.json`. Uygulamanın **Görsel kaynaklar ve
  lisanslar** sayfasındaki `#marka-v77` bölümünden erişilebilir.
- Service Worker kabuk cache adı yenilendi; eski marka cache adlarını
  temizleme uyumluluğu korundu. Kullanıcı hesabı/ilerleme storage anahtarları
  yeniden adlandırılmadı.
- Kalıcı marka kuralları `BRAND-CONTRACT.md` ve `AGENTS.md` içine kaydedildi.

## Kasıtlı olarak korunan adlar

- Android/Capacitor applicationId, namespace ve URL scheme: `com.konupik.app`.
  Bu bir uygulama etiketi değişimidir; yeni Android paket kimliği oluşturulmadı.
- JS global API'leri, DOM/CSS uyumluluk adları, `data-wordmark="konupik"`,
  veritabanı/RPC adları, storage anahtarları, event adları, npm paket adı ve
  mevcut imzalama ortam değişkenleri teknik kimlik olarak korunur.
- Mevcut dış alan adı `https://lessogro.vercel.app`, destek adresi
  `lessogro@gmail.com` ve GitHub depo adresi değişmedi. Yeni adres uydurulmadı.
- Gerçek kullanıcı adları (örn. eski gönderilerin `@lessogro` yazarı), içerik
  kimlikleri, orijinal kaynaklar ve `LicenseRef-*` tanımları korunur.
- Geçmiş sürüm raporları, ham hak envanterleri, kaynak SVG dosyaları ve eski
  `konupik-icon.svg` tarihsel kanıt olarak durur. Kaynak/JSON dosyasını doğrudan
  açınca tarihsel adlar görülebilir; bu dosyalar yeni lisans beyanı değildir.
  Yeni simge dosyası `derskaydir-icon.svg`'dir.
- Bilinmeyen SVG özelliği veya görsel yükleme hatasında mevcut güvenli özgün
  görsele dönüş yolu korunur; bu yolda kaynak görseldeki tarihsel marka
  görünebilir. Kaynak görseller topluca değiştirilip hak kanıtları bozulmadı.

## İnceleme ve kapsam

- Yerel tarayıcı önizlemesinde 320×568 ve 390×844 mobil akış başlıkları
  incelendi; yeni ad, seri ve müzik/arama düğmeleri birlikte sığıyor.
- Açılış, ortak Öğren/profil marka işaretleri ve 320 px okuma sayfası
  önizlendi. Okuma sayfasında belge genişliği 320 px; yatay taşma görülmedi.
- Ana akışta özgün şema üzerindeki DersKaydır marka sunumu görüldü.
- Statik HTML marka metni/erişilebilir etiket taramasında eski bağımsız
  uygulama adı kalmadı. Teknik adres, lisans kimliği ve kullanıcı adları bu
  sonuca dahil değildir; yukarıdaki korunma sınırları geçerlidir.
- Ekran görüntüleri `verification-v77/` içindedir. Bunlar yerel önizlemedir;
  canlı site veya fiziksel Android cihaz testi değildir.
- Yeni test eklenmedi; otomatik test komutları çalıştırılmadı. Android/AAB
  derlemesi yapılmadı. Canlı veritabanı, dış hesap veya dağıtım değiştirilmedi.
  GitHub aktarımı bu talepte yapılmadı. SQL gerekmiyor.

Güncelleme ZIP'i V76 kaynak ağacına uygulanır; tam kaynak klasörü aynı V77
teslim dizininde `dersreels/` içindedir. Eski üretilmiş Android paketinin
etiketi kendiliğinden değişmez; yeni kaynakla ayrıca paket derlenmelidir.
