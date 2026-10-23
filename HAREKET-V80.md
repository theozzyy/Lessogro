# DersKaydır V80 — lig podyumu ve akış hareketi

23 Ekim 2026. Temel: yerel V79 kaynakları. Bu sürüm arayüz değişikliğidir;
GitHub'a aktarım, site dağıtımı, Android paketi veya Supabase işlemi yapılmadı.

## Düzenlenen yerler

- `study-motion.js`: ortak görünürlük/yaşam döngüsü, konuya göre dekorasyon ve
  gerçek sıralama değişimi için kısa geçiş. Ağ veya kalıcı kayıt işlemi yok.
- `study-motion.css`: özgün CSS ışık huzmeleri, altın/gümüş/bronz basamaklar,
  konuya göre hafif arka planlar; açık/koyu ve hareketi azalt desteği.
- `league.js`: mevcut ilk üç satırının etrafına dekoratif podyum sahnesi;
  hareket eşleştirmesi için mevcut sabit kullanıcı kimliği/sıra DOM nitelikleri.
  Satırlar mevcut API sonucunun sırasını, adını ve puanını doğrudan gösterir.
- `app.js`: gerçek ders kartı oluşturulunca ortak dekorasyon bağlanır.
- `index.html`: iki yeni yerel sunum dosyası yüklenir.
- `sw.js`: yeni dosyalar kabuk önbelleğine alınır; sürüm anahtarı V80 olur.
- `tools/feed-reading-fixture.cjs`: mevcut okuma kontrolü yeni gerçek modülü
  de yükler; uygulamanın test ve puan davranışını değiştirmez.
- `AGENTS.md`: sonraki düzenlemeler için hareket sınırları kaydedildi.

## Lig

İlk üç gerçek sıra DOM'da 1–2–3 okunur; görsel sunum 2–1–3'tür. Birinci daha
yüksek ve altın, ikinci gümüş, üçüncü bronzdur. Eksik oyuncu için sahte satır
üretilmez. Haftalık/Genel, arşivler, gerçek ödül bilgisi ve eşitlik kuralı korunur.
Alt sabit “Senin sıran” satırı yoktur; podyum oyuncuları normal listeye yeniden
eklenmez. Mevcut isteğe bağlı “Puan durumum” açıklaması korunur; sabit satır değildir.

Sadece aynı hesap + dönem + kapsam içindeki gerçek sıra değişiminde, sabit
kullanıcı kimliğine göre mevcut/yeni konum karşılaştırılır. 320 ms'lik en fazla
64 px hareket uygulanır. Puan sayıları animasyonla artırılmaz; sayaç veya
rastgele sıralama üretilmez. Yeni hesap, lig kapsamı veya döneme eski konum taşınmaz.
Podyumun gelişi kısa; arka ışık yavaş ve yumuşaktır. Hiç hareket olmasa da
isimler, puanlar, sıra ve basamaklar eksiksiz görünür.

## Akış

Yalnız mevcut lisans kaydı ve özgün yerel SVG uygunluğu doğrulanan kartlar
dekorasyon alır. Fotoğraf, üçüncü taraf çizim, video, reklam ve hızlı test
görselleri değiştirilmez. Tema yalnız açık ders alanından seçilir:

| Ders | Dekoratif arka plan |
| --- | --- |
| Astronomi | Yavaş uzak ışık noktaları |
| Matematik / Geometri | Çok hafif kareli zemin ve ışık solunumu |
| Fizik / Teknoloji | Yavaş mavi/altın ışık geçişi |
| Biyoloji / Ekoloji | Yumuşak yeşil/turkuaz ışık lekeleri |
| Kimya | Hafif mavi/mor ışık geçişi |
| Diğerleri | Yeni hareket eklenmez |

Katman `.reel-media-frame` içinde, özgün SVG yüzeyinin altındadır (1 < 2).
Bilimsel şekiller, etiketler, oranlar, yönler ve kaynak dosyaları canlandırılmaz.
Dekorasyon `aria-hidden`, `inert`, `pointer-events:none` ile etkileşimsizdir.
Metin, kategori, lisans araçları ve sağ aksiyon sütunundan bağımsızdır.

IntersectionObserver görünmeyen kart ve podyum hareketini durdurur. Gizli
sayfa/sekmede, işletim sisteminin hareketi azalt tercihinde ve veri tasarrufunda
hareket durur. Açılan açıklamayı okurken de akış arka planı duraklar.
Yeni sürekli JavaScript çizim döngüsü, video, kütüphane, ses veya ağ isteği yoktur.
Görsel hareket, mevcut ses efektleri anahtarıyla karıştırılmaz.

## Korunan kurallar ve varlıklar

- `feed-reading.js/css` değişmedi: aynı kart, aynı yükseklik, tam metin,
  kontrollü punto, iç metin kaydırıcısı olmaması ve sabit sağ aksiyon sütunu.
- Ders/soru/test kimlikleri, metinler, kullanıcı verisi ve ilerleme korunur.
- Backend, API/RPC, SQL/migration, puanlama ve ekonomi dosyaları değişmedi.
- Beş soru / en az üç doğru ve test başına mevcut 100 puan tavanı korundu.
- DersKaydır markası, müzik/arama, kaynaklar ve Ana sayfa / Ekle / Öğren / Profil korundu.
- Referans görsel/video yalnız incelendi; başka uygulamanın avatarı, adı,
  kullanıcıları, puanları, dersleri veya medya dosyaları projeye alınmadı.
- Yeni dekoratif görseller özgün CSS kodudur. Mevcut medya dosyaları ile
  kaynak/lisans envanterleri değişmedi; yeni üçüncü taraf lisans iddiası yoktur.

## Doğrulama ve sınırlar

`verification-v80/` altındaki JSON kayıtları yerel Chrome kontrolleridir.
Canlı hesap, canlı sıralama yanıtı veya fiziksel Android cihaz testi değildir.
Lig düzeni için kullanılan sentetik yanıt yalnız çalışma alanındaki yalıtılmış
kontroldedir; uygulama içeriğine/kataloğuna yazılmadı. Dış ağ istekleri engellendi.

- Mevcut `tools/check-ui-layout.cjs`: 320/360/390/430 px × açık/koyu tema,
  büyük yazı, gezinme, profil, test, haftalık lig ve gerçek 669 ders havuzu.
- Mevcut `tools/check-feed-reading.cjs`: 8 ekran boyutunda 1.793 gerçek kart;
  tam metin, sabit aksiyonlar, aynı kart yüksekliği/konumu, tekerlek, dokunmatik,
  klavye, sosyal düğmeler, bildirim hedefi ve altı videonun altyazı/kontrolleri.
- Yerel hareket kontrolü: beş farklı konu efekti; gerçek DOM katman sırası;
  görünmeyen kart, başka ekran, azaltılmış hareket ve veri tasarrufunda durma;
  gerçek sıralama değişimini temsil eden yanıtla kısa geçiş; değişmeyen sırada
  geçiş olmaması; haftalık/Genel erişimi ve sabit puan satırının olmaması.
- Headless Chrome'da ikinci sekme açılması `document.hidden` üretmedi.
  Görünürlük olayının kapatma yolu ayrıca taklit edilen `hidden` değeriyle
  kontrol edildi; bunu gerçek cihazda arka plana alma testi olarak sunmuyoruz.

**Önceden mevcut okunabilirlik sınırı:** tek karta bütün metni sığdırma kuralı
320×568 ekranda en uzun metinde 8,75 px, 844×390 yatay ekranda 8,25 px ölçüldü.
Bu çalışma okuyucunun punto veya sığdırma kuralını değiştirmedi. Bu boyutlarda
her uzun metnin rahat okunacağını iddia etmiyoruz; fiziksel cihaz kontrolü yok.
