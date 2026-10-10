# Lessogro v41 — Aynı testte yalnız puan farkı

v40 üzerine, aynı ders testinin tekrar çözülmesiyle tam puanın yeniden eklenmesini engelleyen sunucu puan kaydı eklendi. Testin kendi sonucu 100 üzerinden kalır; lige yalnız önceki en iyi puanı aşan fark eklenir.

**70 → 100: ilk denemede +70, ikinci denemede yalnız +30.** Sonraki 85 puanlık sonuç +0 kazandırır; en iyi puan 100 kalır. Farklı testler ayrı izlenir.

## Kurulum

1. ZIP kökündeki **TEST-PUAN-GOCU.sql** dosyasını mevcut Supabase projenizin SQL Editor'ında çalıştırın.
2. **dersreels** klasöründeki dosyaları uygulama köküne aktarın ve yayımlayın. Güncelleme ZIP'i v40 üzerine yalnız değişen dosyaları içerir.
3. PWA'yı kapatıp açın. Kullanıcı verilerini veya yerel depolamayı temizlemeyin.

Yeni veritabanı kurulumu için **supabase-online.sql**, temel lig ile yeni puan kurallarını birlikte içerir. Mevcut kurulumda ayrı yükseltme SQL'i yeterlidir.

Kurulum, dosya listesi, kimlik modeli ve eski kayıtların sınırları: [TEST-PUAN-KILAVUZU.md](TEST-PUAN-KILAVUZU.md).
Tam dosya kodları: [KOPYALA-YAPISTIR.md](KOPYALA-YAPISTIR.md).

## Korunanlar

Mevcut puanlar düşürülmez; test ilerlemesi, lig kayıtları, ders/soru içerikleri, Sikke, Mürekkep, ipucu, reklam ve test ödülü kuralları korunur. Ses, animasyon, tema ve ekran düzeni değiştirilmedi. Ana akıştaki hızlı soruların mevcut 10 puanlık formülü de aynı içerikte tekrar kazanç vermeyen kayda bağlandı.

Eski makbuzda test kimliği yoksa tüm geçmiş en iyi puanlar kesin çıkarılamaz. Toplamlar tahminle yeniden hesaplanmaz. Kimliği bilinen eski kayıtlar ve doğrulanabilir ders makbuzları kullanılır; bulunamayan testlerin takibi ilk doğrulanmış v41 denemesinden başlar. Ayrıntı kılavuzdadır.

Kaynak ve JavaScript sözdizimi incelemesi yapıldı. Canlı Supabase SQL'i çalıştırılmadı; Vercel yayını ve davranış testi yapılmadı.

## Önceki kurulumlar

v40 İçerik Stüdyosu erişimi korunur; özel yönetici SQL'i web ZIP'ine eklenmez. Önceki yetki kurulumunu yeniden yapmanız gerekmez. İlgili geçmiş belge: [STUDYO-YETKI-KILAVUZU.md](STUDYO-YETKI-KILAVUZU.md).
Diğer belgeler kendi sürümlerini anlatır; v41 puan güncellemesinde bu README ve TEST-PUAN-KILAVUZU esas alınmalıdır.
