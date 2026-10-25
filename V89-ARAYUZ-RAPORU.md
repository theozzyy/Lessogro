# V89 — açık/koyu DersKaydır arayüzü

## Uygulandı

- Düello, Görevler, Öğren ders yolu ve Profil, verilen mor/mint palet ve
  yerleşim yönüne uyarlandı. Koyu zemin #171625, açık zemin #F7F7F2.
  Beyaz/mürdüm metin, mor CTA, mint ilerleme ve mercan ödül yardımcıları
  ortak değişkenlerden gelir. Yeni font veya animasyon kütüphanesi eklenmedi.
- Dört başlık aynı marka ve küçük Sikke/Mürekkep bileşenini kullanır.
  Bakiye gerçek mevcut hesap önbelleğiyle değişir. Bilinmeyen değer tahmin
  edilmez; mockup sayıları uygulama koduna yazılmadı.
- Düello: tek ders/seviye seçimi, ikincil rastgele konu kontrolü, iki dengeli
  oyun seçeneği ve alt bölümde kod oluşturma/katılma. Arkadaş listesi,
  doğrulanan kod, bekleme/maç ve iptal işleyicileri aynı kalır.
- Görevler: gerçek seçili dönemin kısa satırları; gerçek ilerleme/ödül
  alanları; günlükteki haftalık özet mevcut haftalık seçimini açar.
- Öğren: mevcut Test/Lig geçişi ve ders filtresi; belirgin sıradaki test,
  kompakt diğer ders satırları, mevcut erişim nedeni. Diğer derslerin ikincil
  konu listesi satır görünümünde gizlendi; kayıtlar ve test içeriği aynı.
- Profil: avatar, arkadaş sayısı, çerçeveler, sosyal sayaçlar ve içerik
  sekmeleri korundu. XP, öğrenme ilerlemesi ve küçük rozet şeridi kompakt;
  mevcut ayrıntı görünümleri ve kazanım hesapları çalışır.
- Beşli alt menü sırası aynı. Dar ekranda/büyük yazıda güvenli gezinme payı
  mevcut yükseklik değişkenleri üzerinden korunur. Normal puntoda 65 px
  gezinme geometrisi değişmez. Uzun sayfa kendi mevcut kaydırmasında kalır.

## Ana dosyalar

| Dosya | Amaç |
|---|---|
| study-ui.css | Palet, tipografi/boşluk, dört ekran ve ortak başlık/menü |
| study-ui.js | Ortak marka/ikon/illüstrasyon sunumu ve mevcut kaynak okuyucusunu bağlama |
| duels.js | Görünüm şablonları ve birleştirilmiş scope seçicisi |
| quests.js | Kısa görev satırları, gerçek haftalık özet ve kaynak başlığı |
| cloze.js | Yalnız ortak salt okunur kaynak kapsülüne ek başlık hedefleri ve baykuş asset yolu |
| learning-path.js / owl-guide.js | Yalnız baykuş referansı; ders/rehber mantığı aynı |
| index.html / sw.js | Yerel stil/betik/asset bağlantıları ve V89 önbelleği |
| tools/prepare-native.cjs | Kullanılmayan, hakkı doğrulanmamış eski baykuşu yayın varlıklarına almama; yeni provenans JSON’unu paketleme |
| assets/ui-v89/*.svg | Beş bağımsız kod çizimi; harici görsel yok |
| ui-art-provenance-v89.json | Dosya bazında üretim/kaynak kararı ve SHA-256 |
| tools/check-ui-contract-v89.cjs | Korunan kaynak bölgeleri ve ortak kaynak API'si |
| tools/check-duel-presentation-v87.cjs | Aynı regresyon kontrollerinin yeni sunum bağımlılığı/DOM seçicisiyle uyumu |
| AGENTS.md / BRAND-CONTRACT.md / UI-SURFACES-CONTRACT-V89.md | Yeni kullanıcı tasarım kararının kapsamı |

## Korundu

Ana sayfa kartları/okuma bileşeni, metin açma ve eylem sütunu; kimlik
doğrulama ve SMTP çalışması; mevcut yönlendirme ve tema saklama anahtarı;
5 soru/3 doğru eşiği; başarısız test sonrası devam ve puan tavanı; Mürekkep,
Sikke, XP, rozet, görev ödülü, lig ve arkadaşlık/davet doğrulamaları.

Öğren'den soru çözme veya Lig görünümüne geçince ders yoluna özel yeni yerleşim
sınıfı kaldırılır. Bu görünümlerin düzeni/işleyişi yeniden tasarlanmadı; ortak
renk değişkenleri, marka ve ana eylemler tutarlılık için aynı mor/mint paleti
kullanır. Ortak alt menü de yeni palettedir.
Mevcut soru/ünite/kayıt kimliği veya içerik metni değiştirilmedi.

## Baykuş ve görsel hakları

V32 belgesi eski PNG'nin kullanıcı tarafından sağlandığını söylüyor; bağımsız
ticari kullanım iznini kanıtlayan yeterli kayıt bulunmadı. Bu yüzden o raster
yeniden kullanılmış/izinli ilan edilmedi. Genel baykuş fikriyle bağımsız,
kodla çizilmiş küçük SVG oluşturuldu. Öğren, soru maskotu ve rehberde yalnız
görsel referansı yeni SVG'ye geçti; davranışları değişmedi. Tarihsel PNG
dosyası/kaydı silinmedi; yeni PWA önbelleğine ve native yayın varlıklarına
alınmaz. Yeni SVG provenans JSON’u pakete alınır. Başka marka/karakter taklit edilmedi; mockup kırpma,
OCR, arka plan resmi veya harici medya indirme yapılmadı. Bu açıklama hukuki
garanti veya eski PNG için telif onayı değildir.

## Doğrulama ve sınırlar

- **96 tarayıcı yerleşim senaryosu geçti:** dört ekran × iki tema ×
  320/360/390/430 px × %100/%130/%200 kök metin boyutu. Yatay taşma,
  kontrollerin ekran dışına çıkması, alt menü çakışması, rozet kaydırma
  şeridinin sınırları, palet ve başlık bağları kontrol edildi.
- **80 tarayıcı davranış doğrulaması geçti:** günlük/haftalık ayrımı,
  XP ve arkadaş sayısı değişimi, ortak bakiye/Mürekkep yenilenmesi, B2 scope
  ve rastgele konu bayrağının aynı RPC yüküne taşınması, kuyruğa girişte
  istemci kesintisi olmaması, profil ayrıntıları ve test/lig tema sınırı.
- Mevcut Düello sunum regresyonu geçti: eski sunucu uyumu, yetenek yokken
  rastgele konu seçiminin kapalı olması, kanonik geri sayım, erken soru
  göstermeme, bilinmeyen bakiye ve kapalı reklam koruması.
- **60 kaynak/API sözleşme kontrolü geçti; 4,810 önceki dosya
  birebir korundu**, hiçbir dosya silinmedi. Kaynak bölgesi/hash
  karşılaştırmaları iş kurallarını ve eski dosyaları korudu; sözleşme sonucu verification-v89/contracts.json içindedir.
- Üretim varlık derlemesi başarılı: uygulama/Supabase SDK yerelde paketli,
  yeni CSS/JS ve beş SVG pakette. Yeni bağımlılık veya web reklam betiği yok.
- Başsız Edge, gerçek kaynak bileşenleri ve **yalıtılmış sentetik hesap** ile
  kullanıldı; dış ağ CSP ile kapalıydı. Bu değerler uygulama verisine yazılmaz.
  Bu kontrol fiziksel cihaz veya iki gerçek oyunculu canlı maç testi değildir.
- İlk yerel teslimde canlı servis/SQL veya GitHub aktarımı yapılmadı.
  Kullanıcının sonraki isteğiyle kaynaklar ve metin/JSON kanıtları
  [GitHub PR #32](https://github.com/theozzyy/Lessogro/pull/32) ile aktarıldı.
  Supabase sorgusu/yazması, migration, canlı ayar, PR birleştirmesi ve
  site/Play dağıtımı yapılmadı. Yeni SQL gerekmiyor.
  Aktarım makbuzu: V89-AKTARIM-DURUMU.md.

Kaynak: outputs/DersKaydir-lilac-ui-v89/dersreels. Önceki V88/diğer çalışma
klasörleri geri alınmadı. GitHub main, başlangıçta kullanıcı tarafından
birleştirilmiş V88 ile aynı ağaçta doğrulandı. Bu görev yayın değil, yerel
uygulama ve doğrulama teslimidir; kaynaklar ayrıca PR #32 ile GitHub’dadır.
Görsel örnek sentetik olduğu etiketlenmiş
verification-v89/ui-mosaic-local.png dosyasında yerelde tutulur.
