# Lessogro v45 — Adil cevap kontrolü ve içerik genişletmesi

Bu paket mevcut v44 web/PWA uygulamasının devamıdır. Bu klasör uygulamanın tam web köküdür. SQL dosyaları tam paketin bir üst klasöründedir.

## Kurulum sırası

1. v41 puan ve v44 hesap altyapısı **zaten kuruluysa bunları tekrar çalıştırma**. Henüz kurulmadıysa önce `TEST-PUAN-GOCU.sql`, ardından `HESAP-ESITLEME.sql` çalıştır. Önceki temel Supabase kurulumu yine gereklidir.
2. Aynı projenin Supabase SQL Editor'ünde **`CEVAP-ICERIK-GOCU.sql`** dosyasının tamamını çalıştır. Bu v45 adımı zorunludur: soru/cevap kataloğunu, yeni ders ilişkilerini ve sunucu doğrulamasını ekler. Tekrar çalıştırıldığında kopya içerik oluşturmaz. UTF8, PostgreSQL 13+ ve ICU desteği gerekir; ön koşul eksikse işlem geri alınır.
3. `dersreels` içindeki dosyaları birlikte mevcut web köküne yükle. Kendi `config.js` bağlantı ayarlarını koru. Yeni modülleri ve v45 `sw.js`/`index.html` dosyalarını birlikte kullan.
4. PWA'yı yeniden aç. Eski devam eden test ve gönderim kuyruğu korunur. Önbellek adı v45'e yükseltilmiştir.

v44 hesap eşitlemesine ilk kez geçiyorsan güncellemeyi önce eski test, Sikke ve seri kayıtlarının bulunduğu telefonda aynı hesapla ve internet açıkken aç. İlk aktarımın sınırları `ACILIS-HESAP-KILAVUZU.md` dosyasındadır. v45 mevcut puan, bakiye veya geçmişi yeniden hesaplamaz ve sıfırlamaz.

## Değişiklikler

- `DON'T`, `don’t`, `dont` ilgili İngilizce soruda doğrudur. Harf büyüklüğü ve gereksiz boşluklar tolere edilir.
- Belirlenmiş metin sorularında son noktalama tolere edilir. Matematik, sayı/ondalık işaretleri ve iç noktalama silinmez.
- `its`/`it's`, `were`/`we're` gibi anlam farkları otomatik eşitlenmez; açık alternatif cevap listesi kullanılır.
- Belirsiz yazım hatalarında soru başına bir kez cezasız düzeltme fırsatı verilir. Uyarı kaydı yenilemeyle sıfırlanmaz; ikinci gönderim normal değerlendirilir.
- Müzik, Mimari, Felsefe, Müzecilik, Sanat, Edebiyat ve İngilizceye ayrı ayrı 10 kart eklendi: **70 yeni kart/soru, 7 ünite, 14 beş soruluk ders**. Toplam **935 kart, 165 ders testi**.
- Eski **865 kart kimliği** ve **151 dersin kimliği, sırası ve soru kümesi** korunur. Yeni üniteler sona eklenir.
- Hesaba bağlı yeni v45 ders testlerinde cevaplar sunucuda doğrulanır; lig, tarihçe, ilerleme ve mevcut Sikke ödülü tek işlemde kaydedilir.

## Teslim dosyaları

- `dersreels/CEVAP-ICERIK-KILAVUZU.md`: kabul kuralları, değişen akışlar ve sınırlar.
- `dersreels/HAVUZ-OZETI.md`, `dersreels/ICERIK-KAYNAKLARI.md`: gerçek içerik sayıları ve kaynaklar.
- `dersreels/KOPYALA-YAPISTIR.md`: değişen dosyaların eksiksiz kodları ve v45 SQL.
- `ICERIK-KATALOGU.json`, `KAYNAK-DENETIMI.json`: içerik/kimlik ve kaynak denetimi çıktıları.

Canlı Supabase veya yayın ortamına erişilip işlem yapılmadı. JavaScript sözdizimi ve kaynak/veri ilişkileri incelendi; tarayıcı/cihaz testi veya SQL çalıştırması yapılmadı. SQL adımını uygulamadan yeni sunucu doğrulaması ve ders kataloğu etkinleşmez.
