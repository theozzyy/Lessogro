# Profil, lig ve test akışı · V79

23 Ekim 2026. Taban: DersKaydır V78. Değişiklikler yerel kaynakta hazırdır.

## Yapılan yerel değişiklikler

- Profil ana ekranında tek kısa ilerleme özeti ve küçük dört ikonlu rozet şeridi.
  Kapsam, tamamlanan ders sayısı ve küçük bar gösterilir. Büyük sayaçlar, veri
  açıklamaları ve yenileme eylemi yalnız “Tümünü gör” ayrıntısındadır.
- “Tüm rozetler” ve ikonlar, aynı profil sayfasında erişilebilir ayrıntıyı açar.
  Koşul, kilitli/ilerliyor/kazanıldı durumu, gerçek ilerleme/kalan ve tarih
  gösterilir. Escape/kapatma ve odak dönüşü vardır. Ayrı iç dikey scroller yoktur.
- Avatar, düzenleme, sosyal sayılar, gönderi/beğeni/kaydetme sekmeleri, çerçeveler
  ve Ana sayfa / Ekle / Öğren / Profil gezinmesi korunur. Rozet tanımları ve
  kazanım yazma mantığı V78 ile birebir aynıdır; mevcut tarih değiştirilmez.
- Ligde eklenen `lg-my-position` alt tekrar satırı ve sticky CSS kaldırıldı.
  Gerçek podyum/liste ve kendi satırının normal vurgusu korunur; puan/sıra hesapları değişmez.
- Bitirilmiş başarısız test erişim bakımından deneme sayılır; başarı veya rozet
  sayılmaz. Tekrar çözmek isteğe bağlıdır. Sonraki test düğmesi başarısız sonuçta
  da vardır. Henüz bitirilmemiş testlerin gerçek sıra/bağımsız yol koşulları kalır.
- Puan sunucunun mevcut aynı UID + test kimliği üzerinden en iyi puan farkıdır.
  Başarı hâlâ 5 soruda en az 3 doğrudur; soru içi ikinci deneme puan ağırlığı 0,48'dir.
  İstemci yanıt denetimi tavan/delta/tekrar tutarlılığını kontrol eder.
  “Bu gönderimin lig katkısı” uygulanan gerçek farkı, toplam ve kalan tavanı gösterir.

## Canlı sunucu sınırı — tamamlandı sayılmayan bölüm

**V79 SQL canlıya uygulanmadı. Kullanıcı şimdilik uygulamayı reddetti.**
Mevcut canlı fonksiyonda eski ortak başarısızlık kilidi salt okunur görüldü.
Bu nedenle bulut hesaplarındaki yeni geçişin canlıda düzeldiği iddia edilmez.
Yeni istemci, etkilenen geçişte sunucu V79 erişim bilgisi yoksa açık güncelleme
uyarısı gösterir. Kaydedilmemiş sonuç/cüzdan işlemini koruyan bekleme kontrolü kaldırılmadı.

İnceleme: `V79-SQL-INCELEME.md`; tüm farklar: `V79-SQL-TAM-FARK.diff`.
Tam SQL: `supabase/migrations/20261022215720_optional_failed_tests_v79.sql`.
SQL yalnız dört mevcut özel fonksiyonun gövdesiyle ilgilidir. Puan RPC'leri,
şema, yetkiler, geçmiş sonuçlar ve mevcut kullanıcı verileri korunur.

## Doğrulananlar

- Mevcut `tools/check-ui-layout.cjs` güncel isteğe göre iki beklentisiyle uyarlandı
  ve çalıştırıldı: 320/360/390/430 px × koyu/açık tema = 8 görünüm.
  %150/%200 yazı; alt menü, ayarlar, profil sekmeleri, avatar dosya seçici,
  çerçeveler, çoktan seçmeli/yazılı cevap ve lig podyumu incelendi. JS hatası yok.
- Mevcut 669 ders havuzunda çalışan oturum boyutu 5; 0/1/2 başarısız,
  3/4/5 başarılı. Havuzu beşten büyük eski dersler yeniden bölünmedi.
- Ayrı yalıtılmış yerel profil senaryosunda 8 bitmiş oturum, 3 farklı başarı,
  B2 3/10 tamamlanan ders, B2 Kaşifi 3/5 ve genel seri 7 gerçek fixture kayıtlarından
  hesaplandı. Bunlar gerçek kullanıcı verisi değildir ve uygulama kaynağına eklenmedi.
- Yeni ana profil özet/rozet alanı normal yazıda yaklaşık 291–299 px'dir;
  320/390/430 px'te yatay sayfa taşması yoktur. Açık tema %200 yazıda rozet
  ayrıntısı taşmaz ve kendi scroller'ını oluşturmaz. Eski rozet tarihi korundu.
- Yalıtılmış Chrome'da gerçek Tarih dersini 2/5 sonuçlandırıp sonraki farklı
  beş soruluk testi başlatma akışı incelendi. Puan taşıması canlı API yerine
  taklit edilerek 30→100 için +70 ve tekrar çözmede +0 gösterimi incelendi.
- Tam SQL geçici PostgreSQL'de denendi; önceki 30'u düşürmeme, test başına 100,
  aynı makbuz tekilliği, bağımsız diğer test ve korunan ön koşullar doğrulandı.
  İki puanlama fonksiyonunun hash'i yeni SQL'den sonra da aynıdır.
- 4.549 mevcut dosya aynı kaldı; 11 mevcut dosya değişti, dosya silinmedi.
  Eğitim içerikleri, sorular, kimlikler, görseller/lisanslar ve akış okuma
  bileşenleri değiştirilmedi. Tam koruma kaydı `verification-v79/source-preservation.json`.

Gerçek Android cihaz, iki gerçek hesap/cihaz eşitlemesi, canlı test işlemi ve
canlı yarış durumu testi yapılmadı. Yeni bir test çerçevesi eklenmedi.
GitHub aktarımı, site dağıtımı ve Android/AAB çıktısı bu görevde yapılmadı.
