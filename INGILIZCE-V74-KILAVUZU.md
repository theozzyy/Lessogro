# KonuPik V74 · İngilizce B2/C1

21 Ekim 2026. Yerel kaynak ve arayüzde uygulandı, mevcut araçlarla kontrol edildi. GitHub main V73 birleştirmesi (`b922d324cb5964ece1ee78c5431e4b6b402fb981`) ile çalışma tabanı eşleşiyor. İlk hazırlıktan sonra kullanıcının açık talebiyle V74 SQL’i uygulandı ve yeni 240 katalog satırı doğrulandı. Güncel aktarım notu: GITHUB-SUPABASE-AKTARIM-V74.md. Site/Android dağıtımı yapılmaz.

## Eklenen içerik

| Seviye | Ders / test | Keşfet kartı | Benzersiz soru |
|---|---:|---:|---:|
| B2 | 10 | 50 | 50 |
| C1 | 10 | 50 | 50 |
| Toplam | **20** | **100** | **100** |

Son talimattaki daha geniş kapsam esas alındı: her dersin beş ayrı kartı ve tam beş sorusu var. Her ders bu beş kartta anlatılan kavramları ölçer. Mevcut İngilizce: 163 kart / 210 soru / 42 test; yeni toplam: **263 kart / 310 soru / 62 test**. A1/A2/B1 ve eski karma etiketler değiştirilmedi. Bütün uygulama 1.793 Keşfet kartı, 3.190 değerlendirilebilir soru, 669 test içeriyor. Eski 3.198 içerik nesnesi ve 649 ders/testin kimlik, metin, cevap, kaynak, sıra ve soru kümeleri birebir korundu.

| Seviye | Ünite | Ders / test başlığı | Kart | Soru |
|---|---:|---|---:|---:|
| B2 | 1 | Fikirler arasında doğru köprü | 5 | 5 |
| B2 | 2 | Edilgende zaman ve bilgi odağı | 5 | 5 |
| B2 | 3 | Başkasının sözünü doğru aktar | 5 | 5 |
| B2 | 4 | Koşulun zamanını ve sınırını oku | 5 | 5 |
| B2 | 5 | Modal fiilde kanıt ve zorunluluk | 5 | 5 |
| B2 | 6 | Relative clauses: hangi bilgi gerekli? | 5 | 5 |
| B2 | 7 | Phrasal verbs: sözcük değil bağlam | 5 | 5 |
| B2 | 8 | İş ve öğrenmede doğal collocation | 5 | 5 |
| B2 | 9 | Yakın sözcükte bağlam karar verir | 5 | 5 |
| B2 | 10 | Okumada kanıt, amaç ve gönderim | 5 | 5 |
| C1 | 1 | Akademik collocation ile hassas anlatım | 5 | 5 |
| C1 | 2 | Register: aynı mesaj, uygun ton | 5 | 5 |
| C1 | 3 | Nüans: inanılır, mümkün, söylenen | 5 | 5 |
| C1 | 4 | Hedging: iddiayı kanıtına göre ayarla | 5 | 5 |
| C1 | 5 | Inversion: vurgu ve resmî koşul | 5 | 5 |
| C1 | 6 | Cleft sentences: bilgiyi odakla | 5 | 5 |
| C1 | 7 | Karmaşık cümlede bağ ve özne | 5 | 5 |
| C1 | 8 | Argüman: kabul, itiraz ve sınır | 5 | 5 |
| C1 | 9 | Söylem bütünlüğü ve referans | 5 | 5 |
| C1 | 10 | Örtük tutum ve kanıtın sınırı | 5 | 5 |

Kart metinleri 182–282 karakter. Türkçe açıklama, özgün doğal İngilizce örnek ve Türkçe karşılık var. Sorular gramer seçimi yanında anlamı koruyan yeniden ifade, bağlam, ton, kapsam ve çıkarım içeriyor. Yeni soru türü oluşturulmadı; mevcut `questionKind:mc` ve ayrı `questionStem` yolu kullanılıyor. Cevap depolama metni öğrenciye soru olarak gösterilmiyor. Yeni test soruları Keşfet/hızlı doğru-yanlış akışına sokulmadı.

## Uygulamada erişim ve ilerleme

- **Keşfet → İngilizce:** 100 yeni anlatım mevcut `baseFacts`/medya zincirinde. Ders bağı `curriculum.lessonId` ile kayıtlı; ayrı kullanılmayan bir içerik dosyası değildir.
- **Öğren → İngilizce → Seviye → B2 veya C1:** ilgili 10 ünite/ders. Mevcut ünite ve konu filtreleri çalışır.
- Her seviyenin ilk dersi kendi başlangıcıdır. B2/C1 derslerine ulaşmak için eski 42 testi bitirme zorunluluğu eklenmez; her seviyenin sonraki dersleri kendi önceki başarılı dersine bağlıdır.
- Eşik **5 soruda en az 3 doğru**. Mevcut ikinci denemede düzeltilen cevap davranışı aynen korunur. Başarısızlık tamamlanma/başarı ödülü vermez. Aynı testin aynı beş soru kimliği ve sırası yeniden başlar; pendingFailure varken seviye değiştirerek engel aşılamaz.
- Eski ilerleme kayıtları yeniden yorumlanmaz/silinmez. Puan, sikke, reklam, mürekkep, lig, auth veya UGC altyapısı değiştirilmedi.
- **Canlı katalog yeni testleri artık tanıyor; arayüzün canlıya geçmesi web kaynaklarının yayımlanmasını bekler.** Yerel arayüz, soru seçimi ve misafir/izole test yolu doğrulandı; yeni canlı ödül/ilerleme işlemi yapılmış değildir. Web kaynakları da henüz yayımlanmadı.

## Kaynak ve seviye gerekçeleri

- Council of Europe [CEFR Companion Volume 2020](https://rm.coe.int/cefr-companion-volume-with-new-descriptors-2020/16809ea0d4): okuma, sosyodilbilimsel uygunluk, kelime kontrolü, bağdaşıklık ve önerme hassasiyeti.
- [British Council B1–B2 grammar](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2): edilgen, aktarma, koşul, modal, relative ve phrasal verb kullanım açıklamaları. [C1 gramer](https://learnenglish.britishcouncil.org/free-resources/grammar/c1/emphasis-cleft-sentences-inversion-auxiliaries): vurgu, devrik yapı ve cleft; participle için ayrı doğrudan kaynak var.
- [Cambridge English Grammar Today](https://dictionary.cambridge.org/us/grammar/british-grammar/collocation_2), sözlük maddeleri; [Oxford](https://www.oxfordlearnersdictionaries.com/definition/english/distinction) collocation denetimi.
- [University of Manchester](https://www.phrasebank.manchester.ac.uk/using-cautious-language/) ihtiyatlı akademik dil; [UW–Madison](https://writing.wisc.edu/handbook/grammarandstyle/ccs_actionverb/) isimleşme.

`cefr-map-v74.json`, `information-source-review-v74.json`, `source-verification-v74.json` her kart/sorunun başlık, URL, doğrulama notu ve seviye gerekçesini saklar. Kayıtlar çalışma anında da `curriculum` alanında bulunur. CEFR tek tek bütün gramer konularını zorunlu B2/C1 listesine ayırmaz; buradaki seviyeler görev karmaşıklığına göre editoryal eşleştirmedir. Beş soruluk testler tam CEFR yeterlik/sınav ölçümü veya sertifika değildir.

Cambridge doğrudan açılışlarının bir kısmı 403 verdi. Bu maddelerde aramanın sunduğu resmî Cambridge açıklaması incelendi; tam site erişimi varmış gibi raporlanmadı. Nüans dersindeki `plausible` maddesinin sözlük etiketi C2; C1 görevinde tanım/Türkçe destekle sunulur. Bu ayrıntı ilgili kayıtta da belirtilir. Bağımsız dil uzmanı incelemesi veya ölçme kalibrasyonu yapılmış değildir. Kaynak açıklamaları, örnekleri ve sınav soruları kopyalanmadı; yeni örnek ve okuma bağlamları özgün yazıldı.

## Görseller ve hak kayıtları

**100 ayrı özgün SVG**, 0 fotoğraf, 0 AI bitmap. Soyut dil ilişkileri için bu göreve özel kod çizimi seçildi; başka sitenin görselini, ekran görüntüsünü veya lisansı belirsiz medyayı kullanma gereği doğmadı. 12 ortak görsel düzeni konu ilişkisine göre seçilir: köprü, zaman çizgisi, diyalog, koşul dalları, kapsam sınırı, yan cümle çerçevesi, sözcük kutuları, not kâğıdı, karşılaştırma, argüman, odak ve okuma merceği. Altı kartta referanstaki not kâğıdı yaklaşımı var. Ortak tasarım elemanları kullanılır; 100 farklı geometrik şablon iddiası yok. Her dosya kendi özgün cümlesini ve o kavramın ilişki/etiketlerini içerir; başka kartın resmi/kırpımı/renk sürümü kullanılmadı.

- Dosyalar: `assets/lessons-v74/*.svg` ve birebir `*.svg.json` yan kayıtları.
- 100 dosyanın eser, kaynak, yazar, hash, lisans, kontrol tarihi, koşul ve atfı: `media-license-inventory-v74.json`.
- Kartın mevcut bilgi/kaynak penceresi ve [dosya bazında envanter](gorsel-lisanslari-v74.html) kullanıcıya atıf/lisansı açar.
- `LicenseRef-KonuPik-Original` bu görevde ticari KonuPik kullanımı/dağıtımı/düzenlemesi için teslim edilen özgün kod çizimi kaydıdır. Üçüncü taraf CC lisansı, tescil veya hukukî risk garantisi değildir. Dış görsel/font/ikon yoktur; SVG'ler gerçek fotoğraf gibi sunulmaz.
- Görseli eksik yeni kart **0**; tekrar dosya/hash/kaynak kimliği **0**. Eski medyaya yeni bir lisans güvencesi verilmez.

## SQL · uygulandı ve doğrulandı

Tam dosya: **`V74-INGILIZCE-KATALOG.sql`**. CLI ile oluşturulmuş aynı kopya: `supabase/migrations/20261021200810_english_b2_c1_v74_catalog.sql`. Bunlar alternatif gösterimdir; yalnız biri uygulanır. `V74-KESFET-KATALOG.sql` üreticinin yalnız 100 feed kimliğini içeren alt kümesidir; tam dosyanın yerine geçmez ve ayrıca çalıştırılmaz.

Etkiler:

1. `lessogro_private.account_questions`: 100 soru + 100 yalnız-Keşfet kimliği; Keşfet satırlarının accepted_answers listesi boş, soru ödülü alamaz.
2. `lessogro_private.account_lessons`: yalnız 20 yeni ders; İngilizce sıraları 43–62.
3. `public.lessogro_test_catalog`: 20 yeni lesson testi; total=5, mevcut max_points=100.
4. `lessogro_private.account_migrations`: `v74-english-content` işareti.
5. Mevcut özel `curriculum_track_v73(text,text)` yardımcısına **yalnız `english-v74-b2/c1-u01..10` yolları** eklenir. Matematik ve eski ders yolları aynı kalır. security invoker / boş search_path / PUBLIC execute kapalı. İki hesap/test RPC'sinin gövdesine dokunulmaz; beklenen mevcut hash'ler uyuşmazsa SQL durur.

Yeni tablo, sütun, RLS veya izin politikası yoktur. Kullanıcı durumuna/ilerlemesine/bakiyesine yazmaz. İşlem transaction, çakışma ve sürüm koruması içerir; yinelenmez. Salt okunur canlı kontrol 42 İngilizce dersini ve V73 yol yardımcısını doğruladı. **Sonraki açık kullanıcı talebiyle V74 migration uygulandı; kanıt verification-v74/supabase-live-check.json içindedir.**

İleride açık onay verilirse güvenli sıra: güncel canlı taban tekrar okunur → tek tam dosyanın etkisi incelenir → yalnız bu V74 migration uygulanır → dosya sonundaki sayımlar 200/20/20 olarak doğrulanır → V74 web kaynakları yayımlanır. Eski göçleri topluca yeniden çalıştırmayın. Bu hazırlık sırasının SQL ve katalog doğrulama adımları sonraki açık onayla yapıldı; web yayını yapılmadı.

## Kontroller ve sınırlar

- `npm run content:audit`: 1.793 kart; eksik medya/atıf alanı, hash farkı ve birebir tekrar 0.
- Eski 3.198 içerik ve 649 test nesnesi çalışma zamanı yükleyicileriyle birebir karşılaştırıldı; aynı kaldı.
- 100 soruda doğru anahtar ve üç çeldirici gerçek `StudyAnswers` eşleştiricisiyle kontrol edildi. İkinci editoryal kontrolde iki fazla benzer taslak bağlamı yeniden kuruldu. Bu, uzman/haricî sınav doğrulaması değildir.
- 100 soru × 320/390/520 px = 300 gerçek soru UI render'ı; dört seçenek, doğru `questionStem`, seviye/ünite filtresi ve yatay taşmama kontrolü.
- 100 SVG'nin yazı sınırları; 100 kartın gerçek yerel medya yüklemesi ve 320×568, 360×800, 390×844, 520×907'de aç/kapat, tek panel ve sabit aksiyon konumu geçti.
- Ortak mevcut akış aracı 1.793 kart + 6 mevcut videoyu 8 görünümde denetledi; kaydırma, panel yüksekliği, konum sıçraması, aksiyon ve bildirme hedefi kontrolleri geçti. CSS/okuma mantığı değişmedi.
- Yeni kartlarda en küçük açık metin 320×568'de 12 px, 360×800'de 17 px. Eski uzun kartlar ortak denetimde 8,5 px'e, kısa yatay görünümde 8,25 px'e düşebiliyor; bu önceki okunabilirlik sınırı bu içerik görevi kapsamında değiştirilmedi.
- İzole PGlite: tam SQL iki kez çalıştırıldı, çoğaltmadı; farklı içerik çakışması geri alındı; seviye yolları ve aynı beş soruluk başarısızlık engeli doğrulandı. Yanıt statüsü bu sunucu denetiminde stub; gerçek ödül/hesap tamamlama çağrısı değildir.
- Yerel Chrome kontrollerinde dış ağ, gerçek reklam ve sunucu yazımı kapalı. Gerçek Android cihaz veya yeni canlı hesapla uçtan uca test yapıldığı iddia edilmez.

Kanıtlar `verification-v74/` içindedir. Hazırlanan kaynaklar yerelde görünür/kullanılabilir; canlı katalog aktarımı artık doğrulandı; yeni arayüzün yayımlanması web dağıtımını bekler. Güncel durum GITHUB-SUPABASE-AKTARIM-V74.md içindedir.

## Başlıca dosyalar

Değişen mevcut dosyalar: `index.html` (yeni modüller), `cloze.js` (B2/C1 seçimi), `learning-path.js` (yalnız yeni seviye yolları), `sw.js` (V74 modül/medya önbelleği).

Eklenenler: `extra-facts-v74.js`, `extra-facts-v74-tests.js`, `unique-media-v74.js`, `content-*-v74-*.json`, `content-v74-*.json`, CEFR/kaynak/soru kontrol JSON'ları, 100 SVG + 100 metadata, lisans sayfaları, `tools/english_v74_svg.py`, tam SQL ve migration, bu kılavuz, doğrulama kayıtları. Kesin liste `changed-files-v74.json` içindedir. `feed-reading.js/css`, `style.css`, eski içerik dosyaları, reklam/ekonomi/lig/auth mantığı aynen korundu.
