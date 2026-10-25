# Uygulama markası: DersKaydır

## V92 ekran kompozisyonu

Dört ekran için yeni sunum kararı `SCREEN-COMPOSITION-V92.md` içindedir.
Lacivert/altın marka aynı kalır; kartların mavi-lacivert yardımcı yüzeyleri
yalnız bu ekranlarda kullanılır. Mor/lila/pembe tema eklenmez. V91 alt menü
değiştirilmez. Özgün dört dekoratif SVG, eski baykuşun yerine geçmez.


## V90 — önceki marka görünümü geri yüklendi

V89'un dört ekrandaki mor/lavanta kararı kullanıcının yeni talimatıyla
geçersizdir. Eski lacivert yüzeyler ve altın sarısı `#fbbf24` kullanılır;
logo her temada Ders beyaz / Kaydır altındır. Açık temada beyaz logo kısmı
eski lacivert küçük zeminle okunur kalır. `UI-RESTORATION-V90.md` geçerlidir.
Veri, kimlik ve iş kuralları bu görsel karar için değiştirilmez.

Kullanıcıya görünen güncel ad **DersKaydır**. Sözcük işaretinde **Ders** beyaz,
**Kaydır** mevcut altın sarısı `#fbbf24`; mevcut yazı tipi ve kalınlık korunur.
Erişilebilir ad tek sözcük olarak `DersKaydır` olmalıdır.

- Yeni arayüz, paylaşım, kurulum, bildirim ve sayfa başlıklarında bu adı kullanın.
- `brand.js`, yalnız uygulamanın kendi eski atıflarının sunumunu günceller.
  Üçüncü taraf eser sahibi ve lisans kayıtları yeniden adlandırılmaz.
- Kayıtlı özgün SVG'lerin marka alanı yalnız sunum kopyasında değiştirilir;
  kaynak görsel, konu bilgisi ve tarihsel hash/lisans kanıtı korunur.
- `com.konupik.app`, Android namespace/scheme, eski JS API adları,
  `data-wordmark="konupik"`/CSS sınıfları, storage anahtarları, RPC/tablo adları
  uyumluluk kimlikleridir. Görünür marka adı sanıp topluca değiştirmeyin.
- `lessogro.vercel.app` ve `lessogro@gmail.com` mevcut harici adreslerdir.
  Yeni adres ve geçiş kararı verilmeden bunları değiştirmeyin.
- Kullanıcı adları, ders/soru metinleri ve kimlikleri marka değişimi değildir.
  Geçmiş raporlar ile ham hak kayıtları geçmişin kanıtı olarak kalır.
- `tools/build-public-lessons.cjs` ve `tools/configure-android.cjs` çıktılarının
  güncel markayı korumasını sağlayın. Marka değişimi için SQL gerekmez.
