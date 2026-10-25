# Uygulama markası: DersKaydır

## V89 ekran teması kararı

Düello, Görevler, Öğren ders yolu ve Profil'de kullanıcının yeni mockup kararı
geçerlidir: `Ders` tema metin rengi, `Kaydır` açık temada `#7156E8`, koyuda
`#A48BFF` olur. Eski altın yazı kuralı bu dört ekran için değiştirilmiştir.
Ortak alt menü aynı paleti kullanır. Ana sayfa kartları, test çözme ve lig
sunumu yeniden tasarlanmaz. Teknik/harici adlar ve veriler aynı kalır.
`UI-SURFACES-CONTRACT-V89.md` ve study-ui.css ortak kaynaktır.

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
