# V103 — 500 yeni eğitim gönderisi

**500 yeni gönderi, mevcut yerel Ana Sayfa kaynağına bağlandı.** Görünür akış **2.182 → 2.682** oldu: +500, yaklaşık **%22,9** artış. Toplam banka kaydı 3.882 → 4.382; geçerli sorular **3.285**, öğrenme/test tanımları **688** olarak kaldı.

Bu çalışma yerel V103 uygulama kopyasıdır. Ana Sayfa kart düzeni, lacivert–beyaz–altın tema, alt menü ve etkileşim kodu değiştirilmedi. Eski içerikler yeniden üretilmedi veya silinmedi.

## Ders dağılımı

| Ders | Yeni gönderi |
|---|---:|
| Matematik | 58 |
| Fizik | 36 |
| Kimya | 43 |
| Biyoloji | 37 |
| Tıp | 25 |
| Astronomi | 28 |
| Coğrafya | 33 |
| Teknoloji | 46 |
| Psikoloji | 28 |
| Felsefe | 23 |
| Sanat | 18 |
| Müzik | 26 |
| Mimari | 14 |
| Müzecilik | 19 |
| Tarih | 25 |
| Edebiyat | 18 |
| İngilizce | 23 |

17 mevcut kategori kullanıldı. Bu grupta Türkçe ve Vatandaşlık için yeni kayıt yoktur. Matematik, teknoloji ve fen alanlarına daha fazla yeni alt konu eklendi; eski İngilizce ağırlığı bütün gruba tekrarlanmadı. Sınıf/CEFR karşılığı kesin olmayan ileri konulara resmî bir sınıf veya CEFR seviyesi uydurulmadı. Modelin `level`, `gradeBand`, `course`, `conceptId`, `learningObjective` alanları kullanıldı.

Her yeni başlık, açıklama, hedef, düzey, kaynak ve görsel yolu **V103-YENI-KONULAR.csv** içindedir. Örnek yeni konular: Gram–Schmidt, Krylov/GMRES, NMR spin yarılması, CIP konfigürasyonu, endomembran topolojisi, adrenal zonlar, gözenek akışı, Fenwick ve sonek dizileri, epistemik üstbelirim, telkâri, füg girişleri, tuğla örgüleri, cam terlemesi ve eski DNA hasarı.

## Tekrar taraması

- 3.882 görünür/gizli banka kaydı ve 688 ders/test tanımı envantere alındı. Akışın yalnız ekranda görünen kısmıyla yetinilmedi.
- Yerel önceki sürümler, çalışma kopyaları, authored/seed/SQL ve içerik kaynakları tarandı: **120 ZIP**, **3781 içerik konumu**, aynı baytlar birleştirildikten sonra **132 farklı kaynak dosyası**. Bağımlılık, araç zinciri ve tarayıcı önbelleği içerik sayılmadı.
- Başlık, açıklama, soru/açıklama ve öğrenme hedeflerine göre ağırlıklı benzerlik ile yakın eski kayıtlar çıkarıldı; terim/konu ve bağlam incelemesi ayrıca yapıldı. Yeni gruptaki yüksek benzerlikli üç çift ayrı hedefler olarak kontrol edildi: dış alan Zeeman / spin–yörünge, WAL sırası / REDO kurtarma, İngiliz / Flaman örgüsü.
- **539 yazılmış adayın 39’u elendi:** 24 aday mevcut hedefi tekrarladığı veya fazla yakın olduğu için; 15 aday kaynak erişimi ya da iddiayı yeterince dar doğrulama sorunu nedeniyle. Bu adaylar sayıya ulaşmak için yeniden adlandırılmadı. Nedenler `verification-v103/exclusions.json` içinde.
- Arşiv eşleşmesi veren beş kalan terim bağlam içinde incelendi. Örneğin `bottleneck` eski bir diyagramın iç adı, `ambiguous` SQL yorumu, `contingency` iç tablo türüydü. `redundant` kartı önceki metin tekrarından farklı olarak iş/rol anlamını işler.
- Son envanterde **2.682 ayrı kimlik, 2.682 ayrı tam metin ve 2.682 tek sahipli görsel** bulunuyor. Eksik görsel, aynı dosya/kimlik veya SHA-256 uyuşmazlığı yok.

Semantik inceleme tek bir otomatik skora indirgenmedi. Envanter yerel proje dosyalarını kapsar; canlıya özel veya sonradan kullanıcıların ürettiği içerikler için tam tarama iddiası yoktur.

## Doğrulanan kaynaklar ve görsel kayıtları

**281 bilgi kaynağı URL’si, 48 alan adı** kullanıldı. OpenStax, üniversite yazarlarının açık dersleri, NASA, Stanford Encyclopedia of Philosophy, Noba, Historic England, Canadian Conservation Institute, müze koleksiyonları ve resmî teknik belgeler gibi kaynakların ilgili bölümleri açılarak iddialarla karşılaştırıldı. Kaynak adı ve URL mevcut alanlara yazıldı; iki karşılaştırma kartının ikinci kaynakları da görsel kaynak envanterinde bulunur.

Metinler bu görevde özgün Türkçe anlatımla yazıldı; kısa İngilizce örnekler de özgündür. Kaynak metinleri, test bankaları veya kaynak şekilleri kopyalanmadı. Tarih/arkeoloji çıkarımları kesinlik dereceleriyle, felsefe görüşleri görüş olarak, sayısal örnekler uygun koşullarıyla sunuldu. Formül ve çizim örneklerinden 18 bağımsız aritmetik/sınır koşulu kontrolü ayrıca geçti.

**500 bağımsız SVG dosyası** var. Grafik, koordinat düzlemi, etiketli kesit, katman, dokuma/baskı yapısı, nota düzeni, aralık şeridi, süreç, ağ ve karşılaştırma gibi **173 kompozisyon ailesi** kullanıldı. Etiket ve renkler çıkarılınca **387 farklı geometrik yapı** kalır; ortak tablo/karşılaştırma/süreç ilkellerini paylaşan 21 grup dürüstçe raporlanır. Eski SVG’lerle bire bir geometri eşleşmesi bulunmadı. Geometrik fark tek başına öğretim doğruluğu sayılmadı; konu ve etiket ilişkisi de incelendi.

Wikimedia veya başka bir dış kaynaktan resim indirilmedi. Dolayısıyla Kamu Malı/CC0 diye varsayılan bir dış varlık yoktur. Mevcut baykuş, sikke, mürekkep, kullanıcı avatarı ve ikon dosyaları korunmuştur. Her yeni SVG yanında yazar, bağımsız üretim yöntemi, bilgi kaynağı, tarih, kullanım koşulu ve SHA-256 taşıyan `.svg.json` bulunur.

`LicenseRef-KonuPik-Original`, mevcut sistemdeki yerel özgün çizim kayıt kimliğidir; bir üçüncü taraf Creative Commons lisansı veya tescil garantisi değildir. Çizimler uygulamada kullanma, barındırma, dağıtma ve düzenleme amacıyla teslim edilir. Tam döküm **media-license-inventory-v103.json**, uygulamadaki görsel kaynak bağlantısı **gorsel-lisanslari-v103.html** içindedir.

## Uygulamaya bağlama ve koruma

- Yeni içerik: `extra-facts-v103.js`; medya zinciri: `unique-media-v103.js`; gerçek SVG’ler: `assets/lessons-v103/`.
- Mevcut dosyalardan yalnız **index.html, sw.js, .vercelignore ve AGENTS.md** değişti. Önceki **6352 dosya bayt düzeyinde aynı**, kayıp eski dosya yok.
- 3.882 eski banka nesnesi, 2.182 eski medya eşlemesi ve 688 tam test tanımı çalıştırılmış veri yapıları üzerinden de bire bir aynı.
- Yeni kayıtlar `feedOnly:true`, boş cevap anahtarı/çeldiricilerle eklenir. Öğren, düello, test, XP, ödül, bakiye ve kullanıcı ilerlemesine yeni soru eklenmez.
- Renderer, CSS, beğeni/yorum/kaydet/paylaş, filtreler ve oturum/sayfalama kodu değişmedi. Service worker’ın mevcut kabuğuna yeni yerel varlıklar eklendi.

## Kontroller ve sınırlar

- 500 SVG: metin sınırı ve çakışma taraması geçti. 173 kompozisyon ailesi ve kritik sayısal örneklerden 179 temsilci, dokuz görsel sayfada incelendi. Son incelemede manyetik şerit simetrisi, yönlü grafik okları ve hesaplanmış spline/Runge çizimleri düzeltildi; ilgili kartlar tekrar kontrol edildi.
- 500 yeni kart × beş ekran ölçüsü (320×568, 360×800, 390×844, 430×932, 844×390): tam metin, kart içi genişletme, etkileşim konumu, kart yüksekliği ve kaydırma korunumu geçti. 500 medya dosyası gerçek renderer içinde tek tek yüklendi. Son çizim değişiklikleri için ayrıca hedefli UI kontrolü geçti.
- Mevcut font/sığdırma davranışı korundu. Yeni açıklamalar 157–296 karakter. Açık okumada ölçülen en küçük font 320×568’de 12,25 px; 390×844’te 18,25 px. Bu içerik görevi için genel kart tasarımı değiştirilmedi.
- Akış seçicisi bütün 2.682 kimliği bir kez üretti, tek bitiş kartıyla durdu. Filtre/sekme dönüşü aynı kimliği yeniden üretmedi. 320 ve 430 px DOM budama kontrolünde **0 px konum kayması**, 12 kartlık mevcut bellek penceresi korundu.
- Açık kompozisyonlar uygun oldukça çeşitlendirilir. Eski sınıflandırılmamış veya sonlu havuzun kalan aynı aileleri art arda gelebilir; bu gönderi kimliği tekrarı değildir. Mevcut sıralama algoritması bu görevde değiştirilmedi.
- Kontroller ağ erişimi kapalı yerel Chromium düzeneğinde, sentetik kullanıcı durumuyla yapıldı. Fiziksel Android veya canlı kullanıcı hesabı testi iddiası yoktur.

## Teslim

Tam yerel kaynak: `DersKaydir-education-batch-v103/dersreels/`. V102’ye göre değişen ve yeni dosyalar **DersKaydir-v103-degisenler.zip** içindedir. Tek tek test PNG’leri yerel `verification-v103/drawings/` dizininde; pakette raporlar ve dokuz temsilci galeri bulunur.

**Bu görevde SQL/migration, Supabase değişikliği, GitHub aktarımı veya dağıtım yapılmadı.** Yeni kimliklerin canlı bildirim/görev kataloğu kurulmadı ve çalışıyormuş gibi gösterilmedi. Yerel kartlar mevcut akışa bağlıdır; canlı katalog/yayın bu teslimin parçası değildir.

## 31 Ekim 2026 — Sonraki aktarım isteği

Yukarıdaki “yerel teslim” durumu ilk içerik görevinin sonucudur. Kullanıcı sonraki
isteğinde GitHub ve gerekli Supabase aktarımını istedi; ayrıca yalnız V103 katalog
SQL dosyasını tam hedef proje için onayladı. Bu dosya bir kez uygulandı: iki mevcut
kataloğa 500'er kayıt, tüm alanlar eşleşti, eski kataloglar ve fonksiyon/ACL özetleri
korundu. Kullanıcı verisi, şema, RPC, puan/ödül ve bakiyeler değişmedi.

Canlı makbuz: verification-v103/live-catalog.json. GitHub kaynak aktarımının güncel
durumu V103-AKTARIM-DURUMU.md içinde; ana dal birleştirmesi/manuel dağıtım ayrı işlemdir.

GitHub aktarımı tamamlandı: [PR #46](https://github.com/theozzyy/Lessogro/pull/46), dal `codex/derskaydir-v103-education-batch`. Kaynak commit `0fd2f563ca610e7ce2343551b8837ba84c37f936`; 1.049 kaynak dosyası ve 5.955 korunan dosya doğrulandı. Aktarım kaydı V103-AKTARIM-DURUMU.md içindedir.
