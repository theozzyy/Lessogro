# KonuPik V73 · Matematik genişletmesi

21 Ekim 2026. Kaynak kodunda tamamlandı. Kullanıcının sonraki açık onayıyla V73 SQL'i Lessogro Supabase projesinde uygulandı; 595 katalog kimliği ve 162 test/ders birebir doğrulandı, eski katalog özetleri aynı kaldı. GitHub aktarımı bu adımdadır; site dağıtımı yapılmaz. Güncel aktarım kaydı: `GITHUB-SUPABASE-AKTARIM-V73.md`.

## İçerik ve müfredat

Önceki matematik havuzu 85 Keşfet kartı, 148 değerlendirilebilir soru ve 28 beş soruluk testti. Eski 84 kartın sınıfı tanımlı değildi; birinde yalnız “Lise” vardı. Eski kayıtlara tahminle sınıf atanmadı.

| Sınıf | Kart | Konu testi | 15 soruluk ünite değerlendirmesi | 5 soruluk oturum | Benzersiz soru |
|---|---:|---:|---:|---:|---:|
| 9 | 20 | 20 | 7 | 41 | 120 |
| 10 | 21 | 21 | 7 | 42 | 125 |
| 11 | 15 | 15 | 3 | 24 | 80 |
| 12 | 34 | 34 | 7 | 55 | 180 |
| **Toplam** | **90** | **90** | **24** | **162** | **505** |

90 resmî çıktı/kazanım kodunun her biri için kısa anlatım, çözümlü örnek, özgün görsel ve en az beş soruluk konu kontrol paketi var. Paket, 24 tema/üniteye yayılır. Her ünite değerlendirmesi aynı yeni havuzdan seçilmiş 15 farklı soruyu üç ardışık beş soruluk bölümde kullanır. Ünite soruları ikinci kez yeni kayıt olarak sayılmadı. 505 benzersiz sorunun tamamı en az bir sette kullanılıyor.

Zorluk dağılımı: 165 kolay, 202 orta, 138 zor. Bunlar editoryal sınıflandırmadır; sınav verisiyle kalibre edilmiş güçlük katsayısı değildir. Yeni sorular mevcut çoktan seçmeli biçimi kullanır. Yeni bir soru türü veya puan formülü eklenmedi.

| Sınıf | Tema / ünite | Kart / konu testi | Ünite bölümü | Benzersiz soru |
|---|---|---:|---:|---:|
| 9 | Sayılar | 4 | 3×5 | 20 |
| 9 | Nicelikler ve Değişimler | 3 | 3×5 | 15 |
| 9 | Geometrik Şekiller | 1 | 3×5 | 15 |
| 9 | Eşlik ve Benzerlik | 5 | 3×5 | 25 |
| 9 | Algoritma ve Bilişim | 3 | 3×5 | 15 |
| 9 | İstatistiksel Araştırma Süreci | 2 | 3×5 | 15 |
| 9 | Veriden Olasılığa | 2 | 3×5 | 15 |
| 10 | Geometrik Şekiller | 4 | 3×5 | 20 |
| 10 | İstatistiksel Araştırma Süreci | 2 | 3×5 | 15 |
| 10 | Sayılar | 3 | 3×5 | 15 |
| 10 | Nicelikler ve Değişimler | 6 | 3×5 | 30 |
| 10 | Sayma, Algoritma ve Bilişim | 2 | 3×5 | 15 |
| 10 | Analitik İnceleme | 2 | 3×5 | 15 |
| 10 | Veriden Olasılığa | 2 | 3×5 | 15 |
| 11 | İstatistiksel Araştırma Süreci | 2 | 3×5 | 15 |
| 11 | Geometrik Şekiller | 5 | 3×5 | 25 |
| 11 | Nicelikler ve Değişimler | 8 | 3×5 | 40 |
| 12 | Üstel ve Logaritmik Fonksiyonlar | 6 | 3×5 | 30 |
| 12 | Diziler | 4 | 3×5 | 20 |
| 12 | Trigonometri | 3 | 3×5 | 15 |
| 12 | Dönüşümler | 2 | 3×5 | 15 |
| 12 | Türev | 11 | 3×5 | 55 |
| 12 | İntegral | 6 | 3×5 | 30 |
| 12 | Analitik Geometri | 2 | 3×5 | 15 |

### Resmî eşleştirme

- 9–11: Türkiye Yüzyılı Maarif Modeli, güncel program ve 2026–2027 Anadolu Lisesi taslak yıllık planı. Kod sayıları 20, 21 ve 15.
- 12: 2018 genel ortaöğretim programı ve aynı yılın 12. sınıf Anadolu planı; 34 kazanım. TYMM 12 veya Fen Lisesi'nin ek kazanımları karıştırılmadı.
- [MEB 2026–2027 uygulama duyurusu](https://ogm.meb.gov.tr/www/2026-2027-egitim-ogretim-yili-turkiye-yuzyili-maarif-modeli-taslak-cerceve-planlar-yayimlandi/icerik/2633/tr)
- [Güncel matematik programı](https://tymm.meb.gov.tr/ogretim-programlari/ders/matematik-dersi)
- [Resmî yıllık planlar](https://tymm.meb.gov.tr/taslak-cerceve-planlari/ortaogretim)
- [2018 genel matematik programı](https://mufredat.meb.gov.tr/Dosyalar/201821102727101-OGM%20MATEMAT%C4%B0K%20PRG%2020.01.2018.pdf)

`curriculum-map-v73.json` her kartın sınıf, tema, alt konu, özgün öğrenme amacı, resmî kod, program ve plan bağlantısını içerir. `curriculum-source-evidence-v73.json` indirilip incelenen resmî belgelerin tarih ve dosya özetlerini saklar. MEB kaynakları yalnız kapsam eşleştirmesi için kullanıldı; açıklama, örnek, soru, çözüm veya kitap görseli alınmadı. Her kod için kısa konu kontrol kapsamı hazırlanmıştır; ayrıntılı sınıf içi etkinlik ve farklılaştırma bölümleri kapsam dışındadır.

## Uygulamadaki yerleri

- Keşfet: 90 `feedOnly` anlatım kartı mevcut `baseFacts` zincirine eklendi. Yeni metinler 176–301 karakter; örnek ayrı paragraftadır.
- Öğren → Matematik → Sınıf: 9, 10, 11, 12. sınıf seçilebilir. Ünite/tema ve konu filtreleri mevcut seçicileri kullanır. “Tüm sınıflar / eski havuz” önceki matematik testlerini de gösterir.
- Yeni 505 soru `feedHidden` olarak test yolunda kullanılır. Ayrı soru kökleri mevcut doğru/yanlış hızlı akış şablonuna sokulmaz; cevap içeren veri metni soru ekranına basılmaz.
- Yeni dört sınıfın ilerleme yolları birbirinden ve eski yoldan ayrıdır. Bir sınıfın başlangıcı için eski 28 testi veya başka sınıfı tamamlamak gerekmez. Aynı sınıftaki önceki test kilitleri sürer.
- Her oturum 5 soru; en az 3 doğru başarıdır. Mevcut ikinci denemede doğruya çevrilen cevap davranışı korunur. Başarısız sonuç tamamlanma/başarı ödülü vermez; sonraki test açılmaz. Aynı testin aynı beş soru kimliği ve sırası tekrar başlar. Başarısız oturum varken başka sınıf/derse geçerek bu engel aşılamaz.
- Ünite testi bölümleri normal ders yolu sırasındadır: 1/3 → 2/3 → 3/3. Her bölümde 3/5 gerekir; mevcut beş soruluk oturum/puan sistemi kullanılır. Ayrı 15 soruluk toplu ödül yoktur.

## Görseller ve hak kayıtları

90 yeni kart için **90 ayrı özgün SVG kod çizimi**, 0 fotoğraf, 0 görüntü üretim modeli çıktısı. Eksen, üçgen, eğri, tablo ve olasılık ağacı ilgili matematiksel modelden çizildi; kitap ekran görüntüsü, hazır soru çizimi veya üzerinden izleme kullanılmadı. Sistem yazı tipi kullanılır, dış font/ikon/medya gömülmez.

- Her dosya: `assets/lessons-v73/*.svg` ve yanında `*.svg.json`.
- Kayıtlar: `media-license-inventory-v73.json`; yazar, eser, dosya/kaynak, SHA-256, kontrol tarihi, değişiklik, kullanım koşulları ve matematik modeli.
- Kullanıcı erişimi: kartın bilgi/kaynak alanı ve `gorsel-lisanslari-v73.html`. Dosya bazında 90 görsel burada listelenir.
- Yerel hak açıklaması: `ORIGINAL-DIAGRAMS-V73.html`, `LicenseRef-KonuPik-Original`. Ticari KonuPik kullanım/dağıtım/düzenleme amacıyla teslim edilen özgün kod çizimleri; üçüncü taraf CC lisansı veya hukukî tescil garantisi değildir.
- Görseli eksik yeni kart: **0**. Eski medya dosyaları ve lisans kayıtları değiştirilmedi; önceki tüm harici medyaya yeni bir hukukî onay verilmedi.

## Veri aktarımı · Uygulandı ve doğrulandı

Salt okunur incelemede Lessogro `dodrflkwjekldjipgbqd`, `eu-west-2` projesi ve 28 eski matematik dersi doğrulandı. Kullanıcının son onayıyla V73 migration’ı uygulandı. Canlı migration sürümü `20261021190630`; CLI ile ilk hazırlanan dosyanın `20261021164357` zamanı, canlı migration geçmişiyle eşleşecek şekilde kaynakta yeniden adlandırıldı. İçeriği değiştirilmedi.

**İncelenecek tek tam dosya:** `V73-MATEMATIK-KATALOG.sql`. Aynı içerik CLI'nin oluşturduğu `supabase/migrations/20261021190630_mathematics_v73_catalog.sql` içindedir; iki dosya alternatif sunumdur.

Etkisi:

1. `lessogro_private.account_questions`: 505 soru + 90 yalnız-Keşfet kimliği = 595 yeni satır. Keşfet kayıtlarının cevap listesi boştur.
2. `lessogro_private.account_lessons`: 162 yeni ders/test, matematik sıraları 29–190. Eski kimlik, sıra ve soru kümeleri değişmez.
3. `public.lessogro_test_catalog`: yalnız 162 yeni `lesson` kaydı; toplam 5, mevcut azami puan 100. Yeni hızlı test veya ödül sistemi kurulmaz.
4. `lessogro_private.account_migrations`: bir sürüm işareti eklenir.
5. Yeni özel yardımcı `curriculum_track_v73(text,text)` sınıf yolunu güvenilir katalogdaki ünite kimliğinden çıkarır. Veri okumaz; `security invoker`, boş search_path; PUBLIC çalıştırma yetkisi kapalıdır.
6. `lessogro_private.league_validate_lesson_v46(text,jsonb)` ve `public.lessogro_account_operation(text,text,jsonb)` içindeki önceki-ders koşuluna aynı sınıf yolu karşılaştırması eklenir. Güncel gövde özetleri eşleşmezse işlem durur. Kimlik doğrulama, cevap doğrulama, 3/5, başarısızlık engeli, puan ve cüzdan kodu korunur.

Yeni tablo/sütun/RLS politikası yoktur. Hesap, bakiye, lig, geçmiş, ilerleme ve kullanıcı içeriğine yazılmaz. Transaction, kısa kilit/zaman aşımı, kimlik/içerik/sıra çakışması kontrolü ve `ON CONFLICT DO NOTHING` kullanılır. Aynı satırı yeniden eklemez; farklı içerikli çakışmada tüm işlem geri alınır. Mevcut matematik katalog tabanı 28'den farklıysa veya RPC değişmişse önce yeniden inceleme gerekir.

### Uygulama sırası ve güncel durum

1. Tam SQL dosyasını ve yukarıdaki işlev değişikliklerini inceleyin; V73 için gereken açık onay alındı ve işlem tamamlandı. Yeni işlemler ayrıca değerlendirilir.
2. Onaydan sonra yalnız bu dosya doğru Supabase projesinde uygulanır; eski migration'lar topluca çalıştırılmaz. CLI migration takibi kullanılıyorsa aynı dosyanın migration kopyasıyla ilerlenir; iki bağımsız işlem başlatılmaz.
3. Salt okunur sayım: 595 `v73-` katalog kaydı, 162 `matematik-v73-` ders ve 162 ilişkili test beklenir. İki işlevde `V73_CURRICULUM_TRACK` işareti bulunur.
4. Ardından bu kaynaktaki güncel web dosyaları yayımlanır. GitHub/Vercel dağıtımı bu görevde yapılmadı.

**V73 sunucu kataloğu ve sınıf yolu işlevleri kuruldu.** Canlıdaki 595 katalog, 162 ders ve 162 test hazırlanan değerlerle birebir eşleşti; farklılık 0. Yeni arayüzün kullanıcılara ulaşması için GitHub PR birleştirmesi ve dağıtım gerekir. Gerçek hesapla uçtan uca test tamamlanması/ödül denemesi yapılmadı.

## Kontroller ve sınırlar

- 2.603 eski içerik nesnesi ile 487 eski testin kimlik, metin, açıklama, kaynak, soru kümeleri ve sıraları önceki kaynakla birebir karşılaştırıldı: korundu. 4.181 eski dosya korunuyor; eski içerik dosyaları yeniden üretilmedi.
- Son içerik denetimi: uygulama genelinde 1.693 kart, 3.090 soru, 649 test. Matematik: 175 kart, 653 soru, 190 test. Eksik görsel, hash farkı, aynı dosya/kaynak kimliği veya birebir kart metni tekrarı yok.
- 90 resmî kod, dört Anadolu yıllık plan sayfasındaki kodlarla eşleşiyor. 12. sınıf önceki programı ayrıca incelendi.
- 505 sorunun doğru/yanlış seçenekleri gerçek cevap karşılaştırıcısında kontrol edildi. Sayıları normalleştirilince aynı kalan yeni soru kökü kalmadı. Eski matematik havuzuyla metinsel benzerlik adayları incelenip yeni taslaklar düzeltildi; anlamsal özgünlük matematiksel olarak otomatik kanıtlanmış sayılmaz.
- 220 sayısal/koşullu kontrol ifadesi çalıştırıldı; 285 sembolik/kavramsal çözüm gerekçesi editoryal inceleme kaydında. Bu, bağımsız uzman onayı veya bütün sorular için biçimsel ispat değildir.
- 90 SVG tarayıcıda açıldı; yazı sınır taşması yok. 90 yeni kartın tamamında gerçek yerel görselin yüklenmesi, kart içinde genişleme ve sabit aksiyon konumu 320×568, 360×800, 390×844 ve 520×907'de doğrulandı. Yeni kartlarda en küçük ölçülen açık metin: sırasıyla 12,25 / 17 / 18,25 / 19,75 px.
- Mevcut `tools/check-feed-reading.cjs`, 1.693 kartı 8 ekran boyutunda ve mevcut 6 videoyu denetledi: tek panel yüksekliği, aç/kapatta konum koruma, sağ düğmeler, kaydırma, sosyal kontrol tıklamaları ve bildirim hedefi geçti. Gerçek sunucu çağrıları yalıtıldı. Eski uzun içeriklerde 320×568'de 8,5 px; yatay 844×390'da 8,25 px alt sınırı sürüyor. Bu görev eski metinleri/okuma tasarımını değiştirmedi.
- Yerel soru UI kontrolü: 320/390/520 genişlikte dört sınıfın filtreleri ve soru kökü/dört seçenek gösterimi geçti. Hesap/medya sağlayıcıları izole stub; gerçek hesapla uçtan uca başarı/ödül denemesi değildir.
- İzole PGlite: tam SQL iki kez çalıştı, kayıt sayısı değişmedi; içerik çakışması geri alındı; dört sınıfın kilitleri ve başarısız aynı-soru engeli geçti. Bu kontrolde yanıt statüsü stub'dır; canlı ödül veya hesap işlemi yapılmadı.
- 10 ilgili JS dosyası `node --check` ile geçti. Yeni bağımlılık veya test çerçevesi eklenmedi.
- Fiziksel Android cihaz, yeni AAB, canlı dağıtım ve canlı yeni test oturumu bu görevin doğrulaması değildir. Supabase changelog Markdown erişimi başarısızdı; mevcut işlev belgeleri ve canlıdaki tanımlar salt okunur incelendi, SQL yerelde doğrulandı.

Ayrıntılı makine kayıtları `verification-v73/` içindedir. Görsel envanteri ve müfredat eşleştirmesi kökteki JSON/HTML dosyalarındadır.

## Başlıca değişen dosyalar

`app.js` (yeni ayrı MC köklerini hızlı doğru/yanlış havuzundan ayırma), `cloze.js` (sınıf seçimi ve özgün MC kökü), `learning-path.js` (tanımlı setler ve sınıf yolları), `index.html` (modül sırası), `sw.js` (V73 çevrimdışı dosyaları), `tools/audit-content.cjs`, `tools/build-feed-batch.cjs`.

Yeni veri/modüller: `content-mathematics-v73-authored.json`, `content-v73-authored.json`, `extra-facts-v73.js`, `extra-facts-v73-tests.js`, `math-curriculum-v73.js`, `unique-media-v73.js`, `curriculum-map-v73.json`, `mathematics-v73-manifest.json`, bilgi incelemesi, lisans sayfaları/envanteri, 90 SVG ve 90 yan metadata. Özgün çizim kaynağı `tools/math_v73_svg.py`; soru/set üreticisi `tools/build-math-v73.py`.

`feed-reading.js/css`, temel stiller, eski facts dosyaları, soru/cevap verileri ve önceki medya aynı dosya özetleriyle korunur.

## Paketi kullanma

Güncelleme ZIP'inin `dersreels/` içeriğini mevcut proje köküne aynı yollarla aktarın. `assets/lessons-v73/` altını ve JS modüllerini birlikte taşıyın; tek başına SQL veya sadece veri JSON'u yeterli değildir. Paket imza anahtarı, parola, gerçek kullanıcı kaydı, node_modules, AAB veya eski medya kopyalarını içermez. Tam yerel kaynak `outputs/KonuPik-matematik-v73/dersreels/` içindedir.

V73 grubu teslimde dondurulur. Üreticiler, yayımlanmış grubun yazılmış kaynağı değişmişse durur. Yeni içerik için yeni sürüm/kimlik grubu hazırlayın; eski soru veya setleri yeniden bölmeyin. Kaynak üreticilerini yalnız yeni kart eklemek için rastgele çalıştırmayın.
