# V92 — dört ekranın kompozisyon yenilemesi

## Uygulandı

- **Düello:** aynı ders/seviye ve rastgele konu seçimi; özgün SVG'li iki
  seçenek kartı, ayrı altın/mavi ana eylem, ücret/ücretsiz bilgisi ve tek
  okunur davet kodu alanı. Kod kuralları, Sikke seçenekleri ve puan/bağlantı
  bilgisi native details ile erişilir; Son maç kompakt bir satırdır.
- **Görevler:** yalnız seçili dönem, gerçek tamamlanma özeti/bonus, küçük
  takvim çizimi ve durum–konu–metin/progress–ödül sütunları. Tamamlanma yeşil,
  diğer ilerleme mavidir. Sikke ödülünde mevcut lydia-coin.svg kullanılır.
  Örnek sayı veya ödül miktarı yazılmadı; mevcut görev verileri hesaplanır.
- **Öğren:** başlık/konu, gerçek ilerleme ve küçük rota çizimi aynı hero'dadır.
  Sıradaki test başlığı kartın içine taşındı; ünite/ders bilgisi, tam test
  adı/konu listesi, başlatma ve geçme kuralı tek ana kartta toplandı. Sonraki
  dersler gerçek sıra numaralı kısa satırlar; kilit nedeni aynı tam metinle
  açılır. Ok düğmeleri eski eylem ve erişilebilir etiketi korur.
- **Profil:** kendi avatarı, arkadaşlar ve sosyal veriler aynı kalır. XP
  kısa bir karttır; mevcut XP açıklaması küçük bilgi eylemiyle açılır.
  Öğrenme ilerlemesi, rozet şeridi ve gönderi sekmeleri daha derli topludur.
  Çerçeve, rozet/progress ayrıntısı ve gönderi oluşturma eylemleri korunur.
- Dört ekran gece laciverti, mavi-lacivert yüzeyler, beyaz, altın ve sınırlı
  mavi/yeşil vurgu kullanır. Açık tema ve tercih kaydı korunur. Yeni sunum
  katmanında mor/lila/pembe palet yoktur. Telefon kolajı veya arka plan
  screenshot'ı uygulamaya eklenmedi; ana sayfanın içerik alanı değişmedi.

## Dosyalar

| Dosya | Rol |
|---|---|
| screen-composition.css | Dört ekranın kart, başlık, boşluk ve görsel hiyerarşisi; yerel renk token'ları |
| duels.js | Yalnız seçenek/kod paneli sunumu; diğer servis/maç akışı aynı |
| quests.js | Görev satırı/özet görseli ve mevcut XP açıklamasının sunumu |
| learning-path.js | Hero/progress ve ana kartın DOM sırası; kısa satır/ön koşul sunumu |
| study-ui.js | Sabit izinli yerel dekoratif SVG yolları; aynı gerçek kaynak okuyucusu |
| index.html / sw.js | Yeni stil kaydı ve yerel PWA kaynakları |
| assets/ui-v92/ | Dört bağımsız SVG: öğrenciler, yörünge, takvim ve rota |
| ui-art-provenance-v92.json | Dosya bazında üretim, kaynak kararı ve SHA-256 |
| tools/check-screen-contract-v92.cjs | Korunan kaynak bölgeleri ve özgün varlık karşılaştırması |
| AGENTS.md / BRAND-CONTRACT.md / SCREEN-COMPOSITION-V92.md | Yeni kararın kapsamı ve bekleyen baykuş durumu |

## Korundu

V91 alt menü dosyası, beş sekmenin sırası/ikonları/yönlendirmesi ve safe-area
yöntemi birebir aynıdır. app.js, cloze.js, Auth/Supabase/hesap kodları, ders
verileri, puan ve Mürekkep motorları değişmedi. Aynı ders/seviye filtreleri,
5 soru/en az 3 doğru, başarısız test sonrası devam ve aynı testte 100 puan
tavanı; arkadaş/davet, Sikke, XP, görev, rozet ve lig mantığı korunur.
Mevcut ikonlar, avatar, baykuş PNG'si, Sikke SVG'si ve Mürekkep PNG'si değişmedi.
Yeni SQL, migration, canlı servis sorgusu/yazması veya dağıtım yapılmadı.

## Görseller ve uygulanamayan ayrıntı

Yeni dört çizim bağımsız SVG geometrisi/koduyla oluşturuldu. Harici medya,
bilinen karakter, raster görsel veya referanstan kırpma/izleme kullanılmadı.
Çizimler dekoratiftir; ders verisi veya gerçek kullanıcı değildir. Provenans
kayıtları dosya bazındadır; üçüncü taraf lisans/kaynak bağlantısı uydurulmadı.

Kullanıcı daha önce eski baykuşun kullanım hakkından emin olmadığını söyleyip
adımı bekletti. Bu karar korunur: eski dosya tekrar etkinleştirilmedi, yeni
baykuş/yerine geçen maskot üretilmedi. Bu yüzden hedefteki baykuşlu test ve
profil illüstrasyonu aynen uygulanmış değildir. Kendi kullanıcı avatarı
değiştirilmez. Maskotun kullanımı ayrıca hakkı doğrulanmış kaynak gerektirir.

## Kontrol ve sınırlar

- **96 yerleşim senaryosu:** dört ekran, iki tema, 320/360/390/430 px ve
  %100/%130/%200 kök yazı boyutu. Sayfa/kontrol sınırları, yatay taşma,
  mevcut alt menü boşluğu, rozet şeridi ve dekoratif görsel–metin ayrımı geçti.
- **174 davranış kontrolü:** seçili günlük/haftalık liste, gerçek
  XP/arkadaş/Sikke/Mürekkep değişimi, B2/rastgele konu yükü, görev tamamlanma
  durumu/yeşili, XP bilgisi, ön koşul, kod kuralları, profil ayrıntıları ve
  sayfa sonuna erişim geçti.
- **62 kaynak sözleşmesi kontrolü** geçti; 4,846
  önceki dosya birebir korundu, hiçbir dosya silinmedi. Sunucu/mantık kodu
  karşılaştırıldı; Öğren sunum değişiklikleri çıkarıldığında kalan dosya
  eski sürümle birebir aynıdır.
- Mevcut Düello sunum regresyonu ve üretim varlık derlemesi başarılı.
  Güncel CSS/JS, dört SVG, mevcut Sikke/Mürekkep ve provenans pakette doğrulandı.
- Başsız Edge, gerçek üretim bileşenleri ve **yalıtılmış sentetik hesap/servis
  bağdaştırıcısı** kullanıldı; dış ağ kapalıydı. Bu fiziksel telefon veya iki
  gerçek oyunculu canlı maç testi değildir. Örnekteki sayılar uygulamaya
  yazılmaz. Görsel kanıt yalnız yerelde: verification-v92/ui-mosaic-local.png.
- Önceki çalışma klasörleri korunur. İlk yerel teslimden sonra kullanıcının
  isteğiyle [GitHub PR #35](https://github.com/theozzyy/Lessogro/pull/35)
  açıldı; makbuz V92-AKTARIM-DURUMU.md içindedir. PR birleştirmesi,
  Supabase işlemi veya site/Play dağıtımı yapılmadı. Yeni font/bağımlılık yoktur.
