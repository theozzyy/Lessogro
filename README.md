# Lessogro v42 — Sade mobil arayüz

v41 üzerine, gönderilen ana sayfa / profil / öğrenme referansları gerçek arayüz bileşenleriyle entegre edildi. Taslaklar arka plan olarak kullanılmadı; örnek bakiyeler, kullanıcı adları veya ilerlemeler eklenmedi.

## Yükleme

1. Tam ZIP içindeki **dersreels** klasörünün içeriğini uygulama köküne aktarın. v41 kuruluysa **Lessogro-v42-guncelleme.zip** yalnız değişen dosyaları içerir; klasör yapısını koruyarak mevcut dosyaların üzerine aktarın.
2. Yayımdan sonra PWA'yı kapatıp açın. v42 servis çalışanı yeni stilleri ve maskotu önbelleğe alır. Kullanıcı kayıtlarını veya tarayıcı depolamasını temizlemeyin.
3. **v42 arayüzü için yeni SQL gerekmez.** v41 puan güncellemesi henüz kurulmadıysa ZIP kökündeki **TEST-PUAN-GOCU.sql** mevcut Supabase SQL Editor'da bir kez çalıştırılmalıdır. Kurulu v41 veritabanında bunu tekrar çalıştırmanız gerekmez.

Yeni veritabanı kurulumları için supabase-online.sql korunmuştur. Özel İçerik Stüdyosu yönetici SQL'i dağıtım ZIP'ine dahil değildir.

## Güncellenenler

- Ana sayfa: kompakt başlık, müzik / arama kontrolleri ve seçili ders baloncuğu; içerikle çakışmayan yan eylem alanı.
- Profil: gerçek avatar, kullanıcı adı ve beş mevcut istatistik; sade sekmeler ve boş durum.
- Öğrenme: logo / kaynak satırı, altın aktif Test-Lig sekmeleri, ders seçimi, gerçek ilerleme, tek aktif test kartı ve sade diğer test satırları. Konular tam metin halinde erişilebilir; etiket çipleri ve tekrarlı ünite akordeonları kaldırıldı.
- Ortak alt gezinme: Ana sayfa / Ekle / Öğren / Profil; aktif bölüm altın rengiyle gösterilir.
- Sağlanan yeni baykuş PNG'si değiştirilmeden kullanılır; küçük ve ikincil gösterilir.

## Yarım test kuralı

Puanlı yarım test kullanıcı başına tek kayıttır. Ders / ünite / konu / düzey değişimi bu kaydı silmez. **Kaldığın yer** yalnız kaydedilen seçimle birebir eşleşmede görünür. Başka bir test başlatma onayı önceki yarım testi değiştirir; tamamlanmış ders verilerini silmez. Ders seçimi mevcut StudyStorage üzerinden kullanıcıya göre saklanır.

Bitmiş fakat kaydı henüz tamamlanmamış sonuç silinmez. Böyle bir durumda eski sonucu güvenle kaydetmek için açık bir sonuç kurtarma kontrolü sunulur. Puanın kalıcı kuyruğa alınması ve Sikke kaydı tamamlanınca başka teste geçilebilir.

Pratik oturumu mevcut ayrı kaydını kullanır; puan / ödül üretmeme kuralları aynıdır. Normal sekme değişimi, yenileme ve geri dönüş ilerleme veya mürekkep tüketmez.

## Korunan sistemler

Ders ve soru havuzu, kararlı test kimlikleri, beş soruluk testler, kilitler, puan farkı kuralı, Supabase/lig, çevrimdışı puan kuyruğu, Sikke, ipucu, reklam ödülü, Mürekkep ve yenilenme/satın alma kuralları korunur. Animasyon tanımları ve ses motorları değiştirilmedi; performans tercihi yalnız ses efektlerine bağlı kalır. Açık tema seçimi de korunur.

Dosya listesi ve entegrasyon açıklaması: **MOBIL-ARAYUZ-KILAVUZU.md**. Eksiksiz değişen metin dosyaları: **KOPYALA-YAPISTIR.md**. Önceki puan kurulumu / geçmiş kayıt sınırları: **TEST-PUAN-KILAVUZU.md**.

Kaynak karşılaştırması ve JavaScript sözdizimi kontrolü yapıldı. Canlı siteye veya Supabase'e bu çalışma içinde değişiklik gönderilmedi; cihazda davranış testi çalıştırılmadı.
