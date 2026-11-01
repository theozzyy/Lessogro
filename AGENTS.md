# V106 — yalnız açık Öğren testinin sunumu

- quiz-presentation-v106.js/css yalnız gerçek mevcut soru DOM'unu düzenler.
  cloze.js içindeki tek ekleme syncTestVisual içindeki sunum çağrısıdır.
- Test seçimi/sırası, 5 soru / 3 doğru, ilerleme, kilit, cevap politikası,
  Mürekkep, Sikke/XP, ipucu ücreti ve veri dosyaları değiştirilmez.
- Mevcut kaynak kapsülü DOM'da taşınır; işleyicileri ve gerçek sayıları korunur.
  Görsel kaynağı yükleme/izin/cevap sonrası atıf kararlarını mevcut medya motoru verir.
- Yeni çizimler metinsizdir. Sahne seçimi cevap çıkarılmış soru metnini kullanır;
  cevap anahtarı, formül, etiket, rakip veya süre öğesi eklenmez.
- Medya yükleyicisi figure sınırlarını ölçer: yüklenebilir figure'ı display:none
  yapmayın. Yüklenirken opacity ile yerel çizimin altında tutulur. Kaynak görseli
  hazır olduğunda kesilmeden gösterilir; atıf kontrolleri tıklanabilir kalır.
- Tema seçimi ve mevcut beşli alt menü/safe-area ölçüleri korunur. Diğer sayfaların
  stil dosyalarını değiştirmeyin. Baykuş/para/mürekkep/ikon varlıkları korunur.
- Önizleme hesapları sentetiktir; fiziksel cihaz/canlı bakiye testi iddia edilmez.
  Testler/raporlar web dağıtımına dahil edilmez. Bu işte yeni SQL/üretim yayını yoktur.
- Özet V106-OGREN-TEST-RAPORU.md; denetim verification-v106/ içindedir.

# V105 — yalnız Düello soru kaynağı ve tekrar geçmişi

- Sözleşme/rapor V105-DUELLO-HAVUZ-RAPORU.md; SQL etkisi V105-SQL-INCELEME.md.
- Öğren katalogları yalnız okunur. learning-path.js, cloze.js, test sırası, kilitler,
  ilerleme, cevap anahtarları veya XP fonksiyonlarını Düello için değiştirmeyin.
- Düello havuzu ilgili ders/seviye/ünitedeki kayıtlı tüm soruları ve mevcut Duel-only
  ekleri okur. Feed-only içerik katılmaz. Kararlı ünite kimliği topicId olarak gider.
- Son düello ve aynı kapsamdaki son düello soruları kesin dışlanır; yakın üç maç,
  hiç görülmemiş ve az/eski kullanılmış sorular önceliklidir. Beş uygun yeni soru
  yoksa başka konu/dersten tamamlama veya gizli aynı beşli yoktur.
- Yeni private kullanıcı-soru geçmişi yalnız gerçek açılmış Düello makbuzlarından
  beslenir. İptal teklif görülmüş değildir; backfill/makbuz tekrar sayılmaz.
- checked_payload_v105 Duel cache doğrulamasıdır. Gelecek soru/kaynak/cevap
  düzenlemesi eski özeti geçersiz kılar. Bilgi incelemesinden sonra özel
  duel_validate_catalog_v105() çalıştırılmadan yeni kayıt havuza alınmaz.
- 5 soru, 20 sn, puan, ücret, davet, sonuç/ödül ve eski maçlar korunur. Bir maç
  tek sunucu setini saklar; istemci rastgele soru seçmez, reconnect yeniden seçmez.
- V105 SQL yerelde iki kez test edildi; sonraki aktarım isteği ve bu tam dosyaya
  özel açık onayla Supabase apply_migration üzerinden bir kez uygulandı/doğrulandı.
  History’de duel_pool_novelty_v105 kayıtlıdır. Veri içermeyen makbuz
  verification-v105/live-install-status.json içindedir; ayrıntılı canlı denetimler
  yalnız yereldedir. V105 veya eski SQL’leri yeniden çalıştırmayın. Yeni canlı SQL
  için yine ayrı dosya onayı gerekir.
- SQL/kaynak incelemesi cevap içerir; .vercelignore ile web dağıtımından dışlanır.
  Kapsam CSV'sindeki eksik sorular uydurma metinle doldurulmaz.
- Yerel Chromium/PGlite kanıtını canlı iki hesap/fiziksel cihaz/yük testi diye sunmayın.
  GitHub aktarım durumu V105-AKTARIM-DURUMU.md içindedir. Agent main birleştirmesi
  veya manuel site/Play yayını yapmadı.

# V104 — düello maç görünümü ve otomatik eşleştirme

- Güncel davranış DUEL-MATCHING-CONTRACT-V104.md içindedir. Yalnız düello
  istemcisi ve mevcut özel düello fonksiyonları değişir; diğer ekranlar/varlıklar aynı.
- Alan başına * jokeri, ortak ders/seviyede başarı kıyası ve ilk 12 adaya
  takılmayan seçim kullanılır. Mevcut tekil üyelik, 5 soru, 20 sn ve ücret/ödül kuralları korunur.
- Kuyruk/temizlik aynı kilit sırasını kullanır. Kontrollü RPC, oturum/owner
  doğrulaması ve sıralı istekler geçerli kalır. Yeni Realtime erişimi veya servis yoktur.
- Eşleşme otomatik onay ekranını açar; iki ücret onayından sonra oyun başlar.
  İptal eşleştirmeyi tetiklemez. Cevap anahtarı ve rakip seçimi erken açılmaz.
- Tam dosyaya/projeye özel kullanıcı onayıyla V104 SQL'i bir kez uygulandı.
  Kaynak SHA-256: fb64e40a3b6fdcfb67bece7e0653d4669708921a5153526802331f29bf54bad3.
  Normal migration aracı onay süre aşımı verdi; aynı dosya execute_sql ile çalıştı.
  Ek history kaydı yazılmadı. History boş diye SQL'i tekrar çalıştırmayın.
- GitHub'a canlı veritabanı sorgu özetleri/metadata yüklenmez. Ayrıntılı canlı
  denetim yerel çalışma alanındadır. Depodaki durum makbuzu yalnız işlem/kaynak bilgisidir.
- GitHub PR #47 / codex/derskaydir-v104-duel-match dalı tamamlandı.
  Kaynak commit: 015569001acec1df4f14021c4cd5e1bfd3852eff. V103 PR #46 dalını hedefler.
  Makbuz V104-AKTARIM-DURUMU.md; canlı inceleme ayrıntıları yerelde kalır.
  Main birleştirmesi/site/Play dağıtımı yapılmadı. Yeni canlı SQL ayrı onay gerektirir.
- Baykuş hak bekletmesi sürer; dosyayı yeniden etkinleştirmeyin veya değiştirmeyin.
- Yerel testler sentetik PostgreSQL/Chromiumdur; gerçek iki oyuncu/yük/fiziksel
  cihaz testi değildir. verification-v104/database.json ve browser.json kanıttır.

# V103 — 500 yeni yerel Ana Sayfa gönderisi

- Önce bu grubun authored/manifest, V103-YENI-KONULAR.csv ve bilgi/görsel kaynaklarını da inceleyin. Donmuş eski grupları değiştirmeyin; sonraki ekleme yeni grupta yapılır.
- 500 ayrı öğretim hedefi; gerçek SVG dosyaları ve SHA-256/provenans yan kayıtları. Harici görsel yok.
- Mevcut kart/UI/tema/alt menü ve etkileşimler korunur. feedOnly=true; öğrenme/düello/test veya ilerleme havuzuna eklenmez.
- Yerel üretim: `python tools/build-feed-art-v103.py`, `node tools/build-feed-batch.cjs 103 --content-only`.
- İlk yerel içerik tesliminde canlı işlem yoktu. Sonraki aktarım isteği ve tam dosyaya özel
  kullanıcı onayıyla V103-KESFET-KATALOG.sql Lessogro / dodrflkwjekldjipgbqd projesine
  bir kez uygulandı: iki mevcut özel kataloğa 500'er kayıt. Tüm alanlar eşleşti;
  eski katalog özetleri ve public/private fonksiyon/ACL özetleri korunur.
  SQL SHA-256: 7cbd0f6fb0b732a9e2ada9c8a968f29207191119a47516aa598bd302a0e4767a.
  Makbuz: verification-v103/live-catalog.json. Şema/RPC/Auth/ödül/bakiye değişmez.
  Bu veya eski SQL'leri tekrar çalıştırmayın. Yeni canlı SQL ayrı onay gerektirir.
- Yeni kimlikler mevcut bildirim/görev kataloglarına eklidir. Kullanıcı adına RPC çağrılmadı.
- Güncel GitHub aktarım durumu V103-AKTARIM-DURUMU.md içinde tutulur.
- Görünür akış 2182 → 2682; banka 3882 → 4382. Eski 3285 geçerli soru ve 688 test korunur.
- İnceleme: V103-ICERIK-RAPORU.md ve verification-v103/.

- Kaynaklar tam depo/dal/dosya grubu için açık kullanıcı onayıyla GitHub PR #46 /
  `codex/derskaydir-v103-education-batch` dalına aktarıldı. 1.049 kaynak Git blob
  özeti eşleşti, 5.955 kapsam dışı dosya korundu. Kaynak commit: 0fd2f563ca610e7ce2343551b8837ba84c37f936.
  Makbuz: V103-AKTARIM-DURUMU.md ve verification-v103/github-transfer.json.
  Main birleştirilmedi; manuel site/Play dağıtımı yapılmadı.

# V102 — 131 yeni, yalnız Ana Sayfa gönderisi

- `extra-facts-v102.js`, `unique-media-v102.js`, `assets/lessons-v102/`
  mevcut akışa eklenir. Eski kartlar, tema, gezinme ve işlevler değişmez.
- 17 ders, 131 ayrı öğrenme hedefi ve konuya özel özgün SVG. Yeni grup
  hazırlarken V102 authored/manifest/kaynak kayıtlarını da karşılaştırın.
- feedOnly=true, boş cevap anahtarı/çeldiriciler. Öğrenme, düello, test, XP,
  bakiye ve ilerleme kuralları değişmez. İlk yerel teslimde canlı işlem yapılmadı.
- Sonraki kullanıcı isteği ve tam dosyaya özel açık onayla V102-KESFET-KATALOG.sql
  Lessogro / dodrflkwjekldjipgbqd projesinde bir kez uygulandı. İki mevcut özel
  kataloğa 131'er kayıt; bütün alanlar eşleşti, eski kataloglar ve fonksiyon/ACL
  özetleri korundu. Şema/RPC/Auth/ödül/bakiye değişikliği yok.
  SQL SHA-256: 3308adecb273411edea2738520098caca287ea4ea76f971a4e519c92ab9a7ffb.
  Makbuz: verification-v102/live-catalog.json. Bu veya eski SQL'leri tekrar
  çalıştırmayın. Yeni canlı SQL ayrı onay gerektirir.
- Yerel içerik üretimi: `node tools/build-feed-batch.cjs 102 --content-only`.
  Yeni kimlikler mevcut bulut bildirim/görev kataloglarına bağlıdır. Kullanıcı
  adına görüntüleme, bildirim veya ödül RPC'si test için çağrılmadı.
- 2051 → 2182 görünür kart; 3751 → 3882 banka kaydı. Eski 3285 geçerli soru
  ve 688 test aynen korunur. İçerik/UI kanıtları verification-v102/ içindedir.
- Rapor/başlıklar: V102-ICERIK-RAPORU.md, V102-YENI-KONULAR.csv.
  Güncel aktarım makbuzu: V102-AKTARIM-DURUMU.md.

- Kaynaklar açık depo/dal onayıyla GitHub PR #45 /
  `codex/derskaydir-v102-education-batch` dalına aktarıldı. 303 kaynak Git blob özeti eşleşti;
  5654 kapsam dışı mevcut dosya korundu. Kaynak commit: 2a9b4d9dba89aaaca4f2c939621a76f0986f9d75.
  Makbuz: V102-AKTARIM-DURUMU.md ve verification-v102/github-transfer.json.
  Main birleştirilmedi; manuel site/Play dağıtımı yapılmadı.

# V101 — 150 yeni, yalnız Ana Sayfa gönderisi

- `extra-facts-v101.js`, `unique-media-v101.js` ve `assets/lessons-v101/`
  mevcut akışa eklenir. Kart/tema/nav/mascot/sikke/mürekkep değiştirilmez.
- 15 ders × 10 yeni öğrenme hedefi. `feedOnly:true`, boş cevap anahtarı ve
  çeldirici listesi; öğrenme/test/düello/XP havuzunu genişletmez.
- Yeni grup hazırlamadan önce bu grubun authored JSON'u, manifesti, bilgi
  kaynak incelemesi ve SVG'leri de tekrar envanterine alınmalıdır.
- Kullanıcının sonraki içerik isteklerinde hedef en az 100, mümkünse 150+
  yeni gönderidir. 30'da durmayın; sayıya ulaşmak için tekrar veya doğrulanamayan
  bilgi üretmeyin. Önceki grupların aynı öğrenme hedeflerini yeniden eklemeyin.
- 150 bağımsız SVG ve dosya bazında kaynak/hak/SHA-256 kaydı. Harici resim,
  Wikimedia dosyası, font veya maskot yok. LicenseRef yerel özgün eser kaydıdır.
- Üretim: `node tools/build-feed-batch.cjs 101 --content-only`. İlk içerik
  tesliminde canlı işlem yapılmadı. Sonraki tam dosyaya özel kullanıcı onayıyla
  V101-KESFET-KATALOG.sql Lessogro projesinde bir kez uygulandı: mevcut iki özel
  kataloğa 150'şer kayıt. Eski kataloglar ile bütün fonksiyon/ACL özetleri aynı.
  Makbuz: verification-v101/live-catalog.json. Şema/RPC/ödül/bakiye değişikliği yok.
  Bu veya önceki SQL'leri tekrar çalıştırmayın. Yeni canlı SQL ayrı onay gerektirir.
- 1901 → 2051 görünür gönderi. Eski 3601 kayıt, 3285 geçerli soru ve 688 test
  korunur. Kaynak/tekrar/UI kanıtları `verification-v101/` içinde.
- Rapor ve başlık envanteri: `V101-ICERIK-RAPORU.md`, `V101-YENI-KONULAR.csv`.
- Sonraki kullanıcı isteğiyle kaynaklar GitHub PR #44 /
  `codex/derskaydir-v101-education-batch` dalına aktarıldı. 341 kaynak dosyasının
  Git blob özetleri eşleşti; kapsam dışındaki 5315 mevcut dosya korundu.
  Makbuz: V101-AKTARIM-DURUMU.md ve verification-v101/github-transfer.json.
  Main birleştirilmedi. Vercel kaynak commit önizlemesi panelden iptal edilmiş
  görünüyor; başarılı site yayını olarak sunmayın. SQL'i tekrar çalıştırmayın.

# V100 — Profil oranları ve altı seviye amblemi

- Yalnız `#profile-page.profile-v100` sunumu değişir. `profile-visuals-v100.js`
  XP hesaplamaz, servis/RPC/storage çağırmaz; quests.js'nin zaten gösterdiği
  gerçek seviye numarasını okur. Bekleyen XP için amblem/seviye uydurmaz.
- Malzemeler: 1–4 bronz; 5–9 gümüş; 10–19 altın; yalnız 20 elmas;
  21–29 mor obsidyen; 30+ siyah obsidyen. Mor yalnız bu amblemin malzemesidir;
  tema/logo/CTA mor yapılmaz. Numara PNG'ye gömülmez, ayrı DOM metnidir.
- Kullanıcının sağladığı şeffaf setten altı ayrı PNG çıkarıldı. Tam yatay set
  uygulamaya konmaz. Provenans, crop/alpha sınırları ve SHA-256 kayıtları
  ui-art-provenance-v100.json ve verification-v100/emblem-crops.json içindedir.
- Profili düzenle mevcut ProfileFrames çerçeve düzenleyicisini açar. Avatar
  yükleyicisi ve arkadaş listesi eylemi korunur; yeni hesap düzenleme akışı yoktur.
- Dört istatistik, XP/ilerleme, rozet detayları, gönderi sekmeleri ve Ayarlar'daki
  izinli gönderi girişi korunur. Yeni panel, ödül, seviye hesabı veya fake state yoktur.
- Profilin aktif alt menü kapsülüne yalnız profile-v100.active koşulunda ince
  altın kenar eklenir. Menü dosyası/sırası/ikonları/route/safe area değiştirilmez.
- Mevcut logo, sikke, mürekkep, maskot ve icons.js dosyaları aynıdır. Yeni kitap,
  not ve rozet çizimleri yalnız profil dekoratif sunumudur. Diğer sekmeler aynı kalır.
- Canlı SQL/Supabase/Auth/dağıtım yapılmaz; bu UI işi için gerekmez. Eski göçleri
  tekrar çalıştırmayın. Rapor: V100-PROFIL-RAPORU.md.
- Sonraki kullanıcı isteğiyle kaynaklar GitHub PR #43 /
  `codex/derskaydir-v100-profile-emblems` dalına aktarıldı. Makbuzlar
  V100-AKTARIM-DURUMU.md ve verification-v100/github-transfer.json içindedir.
  Main/site yayını veya Supabase sorgusu/yazması yapılmadı.

# V99 — Yalnız profil sunumu

- Profilin yeni düzeni `#profile-page.profile-v99` içinde kalır. Yeni CSS,
  mevcut body-sonu ortak stillerinden sonra yüklenir; global tema/nav dosyalarını
  değiştirerek profil hedefini tüm uygulamaya yaymayın.
- Kendi avatarı ve mevcut çerçeve düzenleyicisi korunur. Çerçeve düğmesi gerçek
  ProfileFrames açılışını kullanır; avatar yerine maskot koymayın. Sikke SVG'si,
  inkwell-pair.png, maskot ve mevcut ikon dosyaları değiştirilmedi.
- Ana istatistik satırı Gönderi / Beğeni / Kaydedilen / Seri'dir. Eski
  stat-quiz sayacı mevcut okuyucu/bağlamalarıyla korunur; toplam doğru/yanıt
  Öğrenme ayrıntılarında ve bulut hesabının Test geçmişinde erişilebilirdir.
- XP quests.js, öğrenme/rozet hesabı profile-learning.js içindeki mevcut
  model ve kayıtlar, arkadaş sayısı duels.js tarafından sağlanır. Sabit örnek
  sayı/state, yeni XP/rozet ödülü veya yeni backend kaydı eklenmedi.
- İlk dört rozet farklı özgün vektörlerle sunulur; kimlik/koşul/ledger/tarih
  mantığı aynı kalır. Tüm rozetler ve tekil ayrıntı görünümü korunur. Provenans
  ui-art-provenance-v99.json; referans ekran resmi uygulamaya gömülmez.
- Dar genişlikte düzenleme düğmesi ve büyük yazıda profil alanları yeniden
  akar. Alt menü/safe area ortak bileşeni aynen korunur. 200% kök yazı boyutunda
  ortak beşli alt menünün mevcut tek satırlı etiket sıkışması V98'de de vardır;
  profil işi kapsamında ortak gezinme değiştirilmedi. Rapor bu sınırı gizlemez.
- V99'da migration/SQL, Supabase sorgusu/yazması veya dağıtım yapılmaz.
  V98 ve eski SQL'leri yeniden çalıştırmayın. Rapor: V99-PROFIL-RAPORU.md.
- V99 kaynakları sonraki kullanıcı isteğiyle GitHub PR #42 /
  `codex/derskaydir-v99-profile` dalına aktarıldı. Makbuz
  V99-AKTARIM-DURUMU.md ve verification-v99/github-transfer.json içindedir.
  Main birleştirmesi/site yayını/Supabase sorgusu veya yazması yapılmadı.

# V98 — Düello açılışı, süre çubuğu ve saat sesleri

- Tamamlanmış ilk sunucu snapshot'ı sonuç ekranı açmaz. Sonuç yalnız aynı
  çalışma oturumunda gözlenen canlı→bitiş geçişinde veya açık “Sonucu aç”
  eyleminde sunulur. Sonuç sunumu geçmişten ayrıdır; geçmiş silinmez.
- Sonuçtan dönüş/arka plan/diğer sekmeye geçiş sunum seçimini kapatır.
  Gerçek confirming/countdown/active maçlar aynı sunucu kaydından sürer.
  Tekrar oyna seçimi lobiye hazırlar; kendiliğinden kuyruk/davet başlatmaz.
- Kanonik soru startsAt/endsAt değerlerini kullanın; poll/render zamanını
  yeni soru başlangıcı saymayın. Yerel saat skor veya süre uzatma yetkisi değildir.
- Yeni maç varsayılanı 20 saniye; eski 15 saniyelik maç kendi seconds kaydını
  korur. Client süreyi sunucudan alır. Soru başına 5 değil, maç başına 5 soru.
- V98-DUEL-SURE-TASLAK.sql tam dosya için ayrı açık onayla canlıya uygulandı:
  20261028131744 / duel_clock_v98. SHA-256:
  c735fa30495c3ff73d00c97588aee60aa7e5b3cfc8648645584d3b6e4d5b69bc.
  Dosyanın eski LOCAL DRAFT başlığı tarihsel onay girdisidir; değiştirmeyin.
  Makbuz verification-v98/live-database.json. Tekrar veya eski migration çalıştırmayın.
- Yalnız iki CHECK/default ve üç mevcut özel fonksiyonun süre/metadatası
  değişti. Diğer 104 fonksiyon, ACL ve 50 kayıt grubu aynı kaldı. Yeni SQL ayrı onay gerektirir.
- Puan ifadesi aynı 100 + en fazla 20 ve eski 15 saniyelik hız bonusu
  eğrisidir. Yeni 20 saniyede son 5 saniyenin doğru cevabı 100 puandır.
  Bakiye/ödül/normal test/lig/ilerleme/soru havuzu bu işlem için değiştirilemez.
- cloze.js içinde yalnız mevcut FocusAudio kanalına üç düello tonu ve
  iptal edilebilir saat alt grubu eklendi. Yeni AudioContext/harici ses yoktur.
  Normal test efektlerini iptal etmeyin; ses tercihi ve güvenilir etkileşim kapısını koruyun.
- Tick/tock sesi saniyede bir sabit düşük şiddet; gecikmiş vuruşlar
  topluca çalınmaz. Yanıt, maç sonu, çıkış, arka plan ve sessize alma durdurur.
  timeout sesi eski soru geri bildirim anahtarıyla tekilleşir.
- Güncel rapor V98-DUELLO-RAPORU.md. Yerel sentetik PostgreSQL/Chromium
  kontrolleri fiziksel cihaz veya iki canlı oyuncu testi değildir.
  V98 kaynakları sonraki kullanıcı isteğiyle GitHub PR #41 /
  `codex/derskaydir-v98-duel-clock` dalına aktarıldı. Makbuz
  V98-AKTARIM-DURUMU.md ve verification-v98/github-transfer.json içindedir.
  Main birleştirmesi veya site/Play dağıtımı yapılmadı. Bu aktarımda
  Supabase sorgusu/yazması yoktur; SQL’i tekrar çalıştırmayın.

# V97 — mevcut katalogda bulunmayan 30 akış konusu

- Yeni içerik öncesinde yalnız akış değil, gizli sorular dahil 3.571 kayıt ve
  688 ders/testin başlık/konu/metin/bağlantısı envantere alındı. Kanıtlar
  verification-v97/ içindedir. Ortak test başlığı otomatik kopya içerik değildir.
- 15 derse ikişer yeni alt konu; 30 feedOnly anlatım ve 30 bağımsız SVG.
  Yeni conceptId/concept metadatasını koruyun. Eski soru/metin/kimlik değişmez.
  Hemiola dahil mevcut konu adayları reddedildi; yalnız etiket benzerliğine bakmayın.
- app.js, kart/okuyucu, tema, gezinme ve test/puan/ödül kodları değişmez.
  V96 sonlu tekil oturum sözleşmesi geçerlidir. Yeni data modülü mevcut zincire
  eklenir; yeni ekran veya alternatif kart renderer'ı oluşturmayın.
- Mevcut üreticiye yalnız isteğe bağlı conceptId/concept alanları ve V97
  iki-katalog taslağının üretim çağrısı eklendi. Eski sürümleri yeniden üretmeyin.
- V97-KESFET-KATALOG.sql tam dosya için ayrı açık kullanıcı onayıyla
  Lessogro (dodrflkwjekldjipgbqd) projesine uygulandı: mevcut iki kataloğa
  30’ar kayıt. SHA-256: 415371ef030b514f6bc1ca587a677ab2283cec3792d45ad845900267be11a314.
  verification-v97/live-catalog.json güncel makbuzdur. Eski 48 kayıt grubu
  ve sunucu fonksiyon özeti korundu. Bu SQL’i veya eski göçleri tekrar çalıştırma.
  Yeni canlı SQL ayrı onay gerektirir. Canlı kullanıcı raporu/ödülü denenmedi.
- Kaynaklar bilgi/terim kontrolüdür; örnek, soru veya medya kopyalama izni
  değildir. .svg.json/yerel hak kayıtlarını ve information-source-review-v97.json
  dosyasını koruyun. Fiziksel cihaz ve frontend dağıtımı kontrol edilmedi.
- Güncel rapor: V97-YENI-KONULAR-RAPORU.md. Mevcut sekmeler/ikon/maskot/
  Sikke/Mürekkep dosyaları bu içerik görevi için değiştirilemez.
- V97 kaynakları sonraki kullanıcı isteğiyle GitHub PR #40 /
  `codex/derskaydir-v97-new-topics` dalına aktarıldı. Güncel makbuz
  `V97-AKTARIM-DURUMU.md` ve `verification-v97/github-transfer.json` içindedir.
  Main birleştirmesi veya site/Play dağıtımı yapılmadı. Bu GitHub aktarımında
  Supabase sorgusu/yazması yoktur; onaylı katalog SQL’ini tekrar çalıştırmayın.

# V96 — özgün gönderiler / sonlu ve tekil Ana sayfa akışı

- `FEED-SESSION-CONTRACT-V96.md` sonlu seçim, sekme/kullanıcı başına sabit
  gönderi anahtarı, bitiş durumu ve kaydırma telafisini tanımlar. Filtre veya
  sayfalama sırasında yayımlama listesini sıfırlayıp aynı içeriği döndürmeyin.
- 40 yeni yalnız-akış gönderisi ve 40 bağımsız SVG vardır. Test/soru eklenmez.
  27 editoryal yapısal aile, ortak çizim ilkelleri ve karta özel geometri
  kullanılır. Farklı renk veya metin tek başına yeni şema sayılmaz.
- Kart okuyucu, aksiyon rayı, tema/alt menü ve diğer uygulama iş kuralları
  korunur. Sonraki düzenlemede mevcut okuma ve sayfalama kontrollerini çalıştırın.
- V96 katalog SQL'i tam dosya için ayrı kullanıcı onayıyla canlıya uygulandı:
  40 `account_questions` + 40 `quest_post_catalog_v82`. Kaynak SHA-256
  `84a686fe891b0254abbf5fee980d84ab63138f77d07ecc5d9fe0e76af285903d`.
  Eski 13 kayıt grubu ve sunucu fonksiyon özetleri aynı kaldı. Yeniden uygulama.
  Yeni canlı SQL ayrı onay gerektirir. Canlı kullanıcı raporu/ödülü üretilmedi.
- Kaynaklar içerik doğrulamasıdır; metin, soru veya resim kopyalama izni değildir.
  `information-source-review-v96.json`, `.svg.json` yan dosyaları ve
  `gorsel-lisanslari-v96.html` kayıtlarını koruyun. V96 raporu kapsamı ve eski
  uzun metinlerde kalan küçük punto sınırlamasını açıklar. Fiziksel Android
  veya frontend dağıtımı bu kontrolün parçası değildir.
- Kaynaklar sonraki kullanıcı isteğiyle GitHub PR #39 /
  `codex/derskaydir-v96-feed-variety` dalına aktarıldı. Makbuz
  `V96-AKTARIM-DURUMU.md` içindedir. Main birleştirmesi veya
  bu aktarımda Supabase sorgusu/yazması yapılmadı. SQL’i tekrar çalıştırmayın.

# V95 — ayrı B1 düello havuzu / kalıcı tekrar döngüsü

- Güncel seçme kuralı DUEL-QUESTION-CYCLE-CONTRACT.md içindedir. B1'de dersin
  sabit beş `fact_keys` sorusuna dönmeyin; ayrı kapsam kayıtlarını kullanın.
- Yalnız son üç maç filtresi yeterli değildir. Çift/konu kullanım özeti,
  en az kullanım ve en eski gösterim sırası, iki oyuncunun ortak geçmişi
  korunur. Maç/soru gösterim makbuzu bir kez işlenir; başlamayan iptal sayılmaz.
- 48 yeni özgün soru tools/duel-b1-questions-v95.json içindedir. Üç konuda
  30'ar ayrı seçim ailesi hedeflenir. Dört eski sözcük varyasyonu aynı aileye
  alınır; metin, cevap, kimlik ve geçmişi silinmez. Kaynaklar yalnız dil/CEFR
  kontrolüdür; örnek veya sınav sorusu kopyalama izni değildir.
- tools/duel-cycle-v95.sql şablon ve build-duel-cycle-v95.py yalnız yerel
  üreticidir. Soru/cevap girdileri Vercel/native/SW paketine alınmaz.
- V95 SQL tam dosyaya özel açık kullanıcı onayıyla canlıya uygulandı ve doğrulandı:
  `20261027113133 / duel_question_cycle_v95`. Tam kaynak/history SHA-256 aynı.
  Bağlı yazma aracı requestState hatasından sonra kullanıcı panelde giriş yaptı;
  aynı kaynak ve geçmiş kaydı dashboard'da atomik kuruldu. Kaynak değişmedi.
  verification-v95/live-database.json ve deployment.json güncel kanıttır.
  V95 kaynakları sonraki kullanıcı isteğiyle GitHub PR #38 /
  `codex/derskaydir-v95-duel-cycle` dalına aktarıldı. Makbuz
  V95-AKTARIM-DURUMU.md içindedir. Main birleştirmesi/dağıtım veya
  bu GitHub aktarımında Supabase sorgusu/yazması yapılmadı.
  V95 veya önceki göçleri tekrar çalıştırmayın. Yeni canlı SQL ayrı onay gerektirir.
  İki yeni özel tablo, üç invoker yardımcı ve bir gösterim tetikleyicisi vardır.
  Dört mevcut seçim/metadata fonksiyonu değişti; diğer 100 mevcut gövde aynı.
  12 korunan kayıt grubunun sayı/hash değerleri aynı kaldı. Yeni canlı maç/cevap
  veya ödül testi yapılmadı; fiziksel cihaz/iki gerçek oyuncu kontrolü eksiktir.
- Kullanım özeti ayrıntılı maçların 90 günlük temizliğinden sonra korunur;
  iki hesaptan biri silinince FK ile temizlenir. Gösterim sayısı gözle okuma
  kanıtı değildir. Eski temizlenmiş maçlar için uydurma geçmiş oluşturulmaz.

# V94 — Öğren önizleme güvenliği / bağımsız düello jokerleri

- Öğren önizlemesinde `fact.topic` veya `lesson.topics` doğrudan yazdırılmaz;
  eski alanlar cevap içerebilir. Ortak `StudyLessons.preview/previewText`
  yalnız güvenli başlık/ünite/çıktı metadatası sunar. Konu seçici değerleri
  sayısal sunum kimliğidir; mevcut filtre verisi ve ders kimliği değişmez.
- Geri bildirim, yeni soru ve ders yoluna dönüşte DOM'dan temizlenir.
  `reviewAnswers` yalnız bitmiş 5 soruluk turun sonuç görünümünde HTML üretir.
  CSS ile gizlemeyi güvenlik sınırı saymayın. Çevrimdışı mevcut soru bankası
  istemcide korunur; bu çalışma onu sunuculu sınav sistemine dönüştürmez.
- Ders ve seviye/sınıf jokerleri ayrı kesişir. `*` ayrı bir ders değildir.
  Somut aynı ders/seviye/tek konudan 5 soru sunucuda bir kez seçilir.
  Yeni seviye jokeri yalnız `duelWildcardLevelVersion:94` ile etkinleşir;
  eski V93 sunucusunda mevcut ders Tümü ve somut seviye seçimleri sürer.
- V94 SQL tam dosya için açık kullanıcı onayıyla Lessogro projesine uygulandı:
  `20261026110736 / duel_wildcards_english_v94`. Kaynak/history SHA-256 aynıdır.
  Normal migration aracı iki kez requestState hatası verdiğinden aynı onaylı
  komutlar ve migration kaydı tek atomik SQL işlemiyle kuruldu. Kayıt hatasında
  tüm DDL/soru eklerinin geri alındığı ve tekrarın çoğalmadığı yerelde doğrulandı.
  225 soru, 530 İngilizce toplamı, 12 korunan kayıt grubu ve diğer 99 fonksiyon
  canlıdan doğrulandı. Makbuz verification-v94/live-database.json içindedir.
  Kaynaklar sonraki kullanıcı isteğiyle GitHub PR #37 /
  `codex/derskaydir-v94-learn-duel` dalına aktarıldı. Aktarım kaydı
  V94-AKTARIM-DURUMU.md içindedir. Main birleştirmesi/dağıtım veya
  bu GitHub aktarımında Supabase sorgusu/yazması yapılmadı.
  Yeni canlı SQL sonraki işlerde ayrı onay gerektirir; V94/V93/eski göçleri çalıştırmayın.
- Yeni İngilizce sorular tools/duel-questions-v94-authored.json içindedir;
  kaynak/CEFR/ikinci kontrol kayıtları aynı tools grubundadır. Bunlar sunucu
  girdisidir, native/SW/hosting paketine alınmaz. .vercelignore kuralını koruyun.
- 10 konu 30 soruya yükseltilir; 28 İngilizce konu hâlâ 30'un altındadır.
  Yerel test veya kod teslimini canlı kurulum, iki gerçek oyuncu ya da fiziksel
  cihaz kontrolü gibi sunmayın. Güncel rapor V94-OGREN-DUELLO-RAPORU.md içindedir.

- Son içerik netlik eki de ayrı kullanıcı onayıyla kuruldu:
  `20261026145114 / duel_question_clarity_v94`. Kaynak `20261026143807_duel_question_clarity_v94.sql`;
  hash/history ve 6 kayıt doğrulandı. Yeni 5 yönerge/1 yanlış seçenek düzeltildi;
  cevap/kimlik/sonuç değişmedi. Hiçbir maçta kullanılmış anahtar değiştirilmez.
  İki onaylı SQL ve ilk authored JSON tarihsel, değişmez girdidir; etkin sorular
  tools/duel-questions-v94-effective.json içinde ilk girdi + netlik ekidir.
  Bu dosyaları tekrar uygulamayın. Yeni canlı değişiklik yine ayrı onay gerektirir.

# V93 — Düello Tümü / tek konu / tekrar azaltma

- Yeni kullanıcı kararı: yeni maçlar tek ders/seviye ve tek konudan aynı 5 soru.
  Tümü yalnız seçim filtresidir; gerçek maçta somut ders/seviye/konu gösterilir.
- Sunucu seçim sürümü 93 olmadan Tümü'yü etkin saymayın. Cihaz soru seçmez.
  V86 kod katmanı ve V85 zaman/puan/ücret/iade/XP uygulayıcıları korunur.
- Son üç gösterimi başlamış maç, iki oyuncunun ortak geçmişi ve aynı kökün
  başka kimliği dikkate alınır. Havuz yetersizse onaydan önce uyarı korunur.
- tools/duel-questions-v93-authored.json sunucu girdisidir; native/SW/istemci
  paketine eklemeyin. .vercelignore yeni cevap/migration girdilerini dışlar.
- Yeni 229 soru ve 2.309 eski boş kaynak bağlantısı yerel SQL'dedir; mevcut soru
  metinleri/cevapları ve kullanıcı kayıtları değiştirilmez. Kaynak kurtarma,
  yeni doğruluk veya telif onayı değildir. 304 eski kaynak URL'si eksiktir.
- Kullanıcı bu tam V93 SQL dosyasını açıkça onayladı; Lessogro projesine
  `20261025235347 / duel_scope_pool_v93` olarak uygulandı. Onaylı kaynak
  `20261025213703_duel_scope_pool_v93.sql`; history SHA-256 birebir aynı.
  Tekrar çalıştırmayın. Makbuz verification-v93/live-database.json içindedir.
  229 yeni soru ve 2.309 eski boş kaynak URL'si doğrulandı; 95 mevcut fonksiyon
  ve korunan 9 kayıt grubu özeti eşleşti. Kaynaklar kullanıcının sonraki
  isteğiyle GitHub PR #36 / `codex/derskaydir-v93-duel-pool` dalına
  aktarıldı. Makbuz V93-AKTARIM-DURUMU.md içindedir. Main birleştirmesi
  veya frontend/site/Play dağıtımı yapılmadı. SQL tekrar çalıştırılmadı.
  Güncel rapor V93-DUELLO-RAPORU.md, tam etki V93-SQL-INCELEME.md içindedir.
- Hâlâ 383 konu 30 sorunun altında. Bütün havuzu tamamlandı diye sunmayın.
  Fiziksel cihaz/canlı iki oyuncu testi yok; sentetik kanıtları ayırın.

# V92 — dört ekranın kompozisyonu

- Kullanıcının son görsel hedefi SCREEN-COMPOSITION-V92.md içindedir.
  screen-composition.css yalnız Düello, Görevler, Öğren ders yolu ve Profil'in
  study-themed sunumunu düzenler. Ana sayfa, test çözücü, lig ve sunucu mantığı
  bu tasarımın kapsamı dışındadır. V91 bottom-navigation.css birebir korunur.
- Renk değişikliğinden fazlası yapıldı: iki görselli Düello kartı, gerçek
  durum/ödül sütunlu görev satırları, bir ana test kartı ve kompakt profil
  özetleri. Yerel SVG'ler ui-art-provenance-v92.json ile kayıtlıdır.
- Sayaç, seviye, kurs, kilit, ödül veya kullanıcı örneği sabit yazılmaz.
  Aynı servisler ve olay kimlikleri kullanılır. Yeni SQL veya veri yazma yoktur.
- Eski baykuşun kullanım hakkı için önceki açık bekletme kararı sürer.
  mascot-owl.png ve diğer mevcut varlıklar değişmedi; yeni/replacement baykuş
  yapılmadı. Hedefteki baykuş konumunu tamamlandı veya lisanslı ilan etmeyin.
- Öğren'de kilit nedeni native details ile açılır; metni ve gerçek ön koşulu
  aynı kalır. Kısa satırın ok düğmesi mevcut eylem ve aria-label'i taşır.
- Kaynak koruma denetimi tools/check-screen-contract-v92.cjs; yerel tarayıcı
  kanıtları verification-v92/ içindedir. Sentetik hesap kontrolü fiziksel cihaz
  veya iki gerçek oyuncu testi değildir. Kullanıcının sonraki isteğiyle
  V92 GitHub PR #35 / `codex/derskaydir-v92-screen-composition` dalına
  aktarıldı. Makbuz V92-AKTARIM-DURUMU.md içindedir. SQL gerekmez;
  main birleştirmesi, Supabase işlemi veya dağıtım yapılmadı.

# V90 — eski DersKaydır renkleri ve özgün Mürekkep simgesi

- Kullanıcının son kararı `UI-RESTORATION-V90.md` içindedir. V89'un mor/lavanta
  renk kararı geçerli değildir. Dört ekran ve ortak gezinme V88'in
  design-system.css/brand.css lacivert-altın kaynaklarına döner.
- `study-ui.css` mevcut düzeni daha okunur metinlerle sunar; yeni font yoktur.
  `study-ui.js` eski hokka/tüy resmini başka SVG ile değiştirmez. Sikke çizimi,
  icons.js ve inkwell-pair.png birebir korunur. Örnek sayaç eklemeyin.
- V89'un yeni dekoratif çizimleri bu dört ekranda kullanılmaz. Dosyalar ve
  eski hak kayıtları tarihsel kaynak olarak korunur; yeni medya üretilmedi.
- Kullanıcı eski baykuşun kullanım hakkından emin olmadığını söyledi ve
  maskot adımını bekletti. Eski PNG yeniden etkinleştirilmedi, yeni mor baykuş
  Öğren ders yolunda görünmez; yerine yeni karakter/yer tutucu koymayın.
  Hakkı doğrulanmış kaynak gelmeden bu adımı tamamlanmış göstermeyin.
- Test, davet, arkadaşlık, Sikke/Mürekkep, XP, görev, rozet ve lig mantığı
  korunur. V90 için SQL veya canlı hizmet değişikliği gerekmez.
  V90 kullanıcı isteğiyle GitHub PR #33 / `codex/derskaydir-v90-brand-ui`
  dalına aktarıldı; makbuz V90-AKTARIM-DURUMU.md içindedir. Main birleştirmesi,
  site/Play dağıtımı veya Supabase işlemi yapılmadı. V89 PR #32 kullanıcı
  tarafından main’e birleştirilmiş olarak başlangıçta doğrulandı.
- Son kanıtlar V90-ARAYUZ-RAPORU.md ve verification-v90/ içindedir.
  Başsız tarayıcı/sentetik hesap kontrolünü fiziksel cihaz testi diye sunmayın.

# V89 mor/mint ekran sunumu

- Güncel kullanıcı tasarım kararı `UI-SURFACES-CONTRACT-V89.md` içindedir.
  Dört ekran ve ortak gezinme mor/mint açık-koyu temaya geçti. Bu ekranlarda
  eski lacivert/altın görünümü geri getirmeyin; tercih kaynağı StudyPreferences.
- Yeni ortak sunum study-ui.js/css; veri, Auth, RPC veya ödül otoritesi değildir.
  StudyResources aynı mevcut hesap okuyucusudur. Örnek sayıları gerçek veri
  gibi kullanmayın. Tek scope seçimi course/level değerlerini sunucudan alır.
- Öğren ders yolu yeni sunumu kullanır; test çözme/ligde sınıf kaldırılır.
  Ortak renkler/marka aynı palettedir; test/lig yerleşimi aynı kalır.
  Ana sayfa okuma geometrisi/eylem sütunu ve iş kuralları korunur.
- Özgün SVG hak/üretim kaydı ui-art-provenance-v89.json içindedir. Eski
  mascot-owl.png için yalnız kullanıcıdan geldiğine dair kayıt bulundu;
  bağımsız ticari hak doğrulaması yok. Yeni kod SVG baykuşu kullanılır.
- V89 kaynakları ve metin/JSON kanıtları kullanıcı isteğiyle GitHub PR #32,
  `codex/derskaydir-v89-lilac-ui` dalına aktarıldı. Güncel makbuz
  V89-AKTARIM-DURUMU.md ve verification-v89/github-transfer.json içindedir.
  Main birleştirmesi, site/Play dağıtımı veya canlı Supabase işlemi yapılmadı.
  Yeni SQL gerekmiyor; eski migration dosyalarını tekrar çalıştırmayın.
  Son yerel doğrulama V89-ARAYUZ-RAPORU.md ve verification-v89/ içindedir.
  Fiziksel cihaz veya gerçek hesapla düello testi yapıldığı iddia edilmez.

# V88 Auth e-posta incelemesi — canlı SMTP adımı bekliyor

- Güncel kanıt V88-KAYIT-RAPORU.md ve verification-v88/ dizinindedir.
- Google SMTP 535 kimlik reddi kanıtlandı. Hesap sahibi gizli ayarı panelde
  kendisi güncelleyeceğini onayladı; kaydettiği/test ettiği doğrulanmadı.
- V88 kaynak/metin kanıtları GitHub PR #31,
  `codex/derskaydir-v88-auth-mail` dalına aktarıldı.
  Güncel makbuz V88-AKTARIM-DURUMU.md ve verification-v88/github-transfer.json.
  V88 main birleştirmesi/site dağıtımı yapılmadı.
  V87 PR #30 kullanıcı tarafından main’e birleştirilmiş; V88 başlangıcında
  main `b0c055afd5948e766d129c45136c6b2695c925e9` olarak doğrulandı.
- Bu görevde canlı yazma, e-posta testi, SQL veya site dağıtımı yapılmadı.
  SMTP kök nedenini istemci bekleme süresiyle giderilmiş saymayın.
- auth-mail.js signup/resend için ortak frendir; yalnız zaman damgası saklar.
  Sunucu hız sınırını, tek SDK oturumunu, native redirect işlemesini ve
  e-posta doğrulamasını koruyun. Otomatik signup/resend tekrarı eklemeyin.
- E-posta/şifre/ham Auth loglarını koda, testlere veya rapora almayın.
  Doğrulanmamış HTTP500 sonucundan hesap yok/var ya da başarı üretmeyin.

# V87 canlı SQL / GitHub aktarımı — güncel durum

- `V87-AKTARIM-DURUMU.md` ve `verification-v87/deployment.json` güncel
  makbuzdur. Kaynak GitHub PR #30, `codex/derskaydir-v87-duel-topics` dalındadır.
  Main birleştirmesi, site/Play dağıtımı veya gerçek oyuncu testi yapılmadı.
- Kullanıcı GitHub/SQL aktarımını onayladı; otomatik denetimin ardından dosya
  özelinde “Evet, yalnız belirtilen V87 dosyasını uygula” onayını da verdi.
  Aynı kapsam için bu onayı yok sayıp yeniden onay istemeyin. Sonraki işlerde
  mevcut oturum onaylarını önce değerlendirin; yönergeler kullanıcı kararını ezmez.
- V87, Lessogro (`dodrflkwjekldjipgbqd`) projesine normal migration aracıyla
  uygulandı: `20261024194100 / duel_topics_start_v87`. Onaylı kaynak
  `20261024173902_duel_topics_start_v87.sql`; kayıt metni birebir eşleşti.
  MCP'nin canlı tarih damgası kaynak dosya tarihinden farklıdır. Ad/metin/hash
  ile zaten kuruludur; bu dosyayı veya eski migration'ları tekrar çalıştırmayın.
- İki özel fonksiyon + public yönlendirme değişti; diğer 89 mevcut fonksiyon
  ve hesap/içerik sayıları korundu. Yeni alanlar/yetkiler canlıdan doğrulandı.
  SQL dosyasındaki LOCAL DRAFT yorumu tarihsel hazırlık notudur.
- Rastgele konular sunucuda ortak açık ders/seviyeden seçilir. Aynı beş soru,
  sıra ve seçenekler iki oyuncuda aynıdır. Konu etiketi eski `topic` alanı
  cevap olabildiğinden mevcut ünite başlıklarından gelir. Yeni soru/seviye
  tahmini veya istemcide soru seti seçimi eklemeyin.
- `duelTopicsVersion:87` yoksa kontrol kapalı kalır; eski düello kapanmaz.
  V86 kod TTL/tek kullanım/arkadaşlık güvenliği korunur. Yetersiz ortak konu
  kod hatası da mevcut kalıcı tahmin sayacını tüketir.
- Başlangıç aynı sayfadaki kanonik countdown'dır; yerel bekleme süresi eklenmez.
  İlk soruyu sunucu active açar. `StudyResources` mevcut cüzdan/Mürekkebi yalnız
  sunar; bağımsız bakiye/işlem API'si değildir. Test/lig/görev/XP kuralları aynı.
- Kullanıcı sağlayıcısı olmadığını söyledi ve ödüllü reklamı kapalı istedi.
  Enabled bayrağı, AdSense veya istemci olayıyla +5 Sikke açmayın.
- Başsız Edge'deki 120 yerleşim kontrolü sentetiktir; gerçek cihaz/oyuncu/işitme
  testi diye sunmayın. Yerel test kanıtları ile canlı kurulum makbuzunu ayırın.

# Ortak akış okuma kuralı

## V86 davet kodu ve bekleme sunumu

- Güncel davet biçimi URL/deep link değil, sunucunun oluşturduğu 12 karakterlik
  koddur. `duel-lobby.js/css` özgün SVG/CSS bekleme sunumudur; gerçek oda/maç
  durumu `duels.js` üzerinden mevcut RPC'den gelir. İstemcide kod/rakip/başlangıç
  üretmeyin. Arkadaş sayısı, rastgele maç, puan ve ödül yollarını değiştirmeyin.
- V86 SQL ve migration kaydı, alternatif yöntem için ayrı açık kullanıcı onayıyla
  Lessogro (`dodrflkwjekldjipgbqd`) projesine uygulandı. Canlı sürüm
  `20261024144316_duel_invite_codes_v86`. Normal migration aracı oturum hatası
  verdiğinden onaylı atomik SQL yolu kullanıldı. Makbuz `verification-v86/deployment.json`.
  Kaynak/history metni birebir eşleştirildi; mevcut 58 özel fonksiyon korundu.
  Bu SQL'i veya eski migration'ları yeniden çalıştırmayın. Yeni canlı değişiklik
  ayrı onay gerektirir. Frontend PR #29'dadır; main birleştirmesi/dağıtım yapılmadı.
- V85 davet kaydı odanın kalıcı kimliğidir. Kod 10 dakika/tek kullanım, yalnız
  kabul edilmiş arkadaş, boş oda koşullarıyla doğrulanır. Yeni kod sahibinin
  eski kullanılmamış kodlarını iptal eder. Boşluk/tire ve büyük harf normalleşir.
- Kod tahminleri 5/dakika, 30/saat sınırındadır. Başarısız tahmini exception ile
  geri alıp sayacı sıfırlamayın; doğrulanmış `errorCode` yanıtı kullanılır.
- Kamu RPC adı/sürüm 85 korunur; V86 yalnız davet katmanını ve oda metadatasını
  ekler, diğer eylemleri aynı özel V85 işleyicisine devreder. Doğrudan eski özel
  giriş izni kaldırılır; istemci yeni özel giriş ve aynı public invoker'ı kullanır.
- Sesler yalnız mevcut `LessogroAudio.sfx` / efekt tercihi üzerinden çalar.
  Tekilleştirme sahibi+maç+olay anahtarındadır. Ses açmak eski olayları oynatmaz.
  3/2/1 mevcut sunucu zamanından, başlangıç ve cevap sesi sunucu teyidinden gelir.
- Hareketi azalt tercihi statik aynı durumu göstermeli. DOM yenileme aynı bekleme
  animasyonunu baştan başlatmamalı. Gizli sayfa hareketi/sesi durmalıdır.
- Yeni kod desteği sunucuda yoksa davet kodu işlemleri açıklamayla kapalıdır;
  UUID bağlantı paylaşımına geri düşmeyin. Rastgele düelloyu kapatmayın.

## V85 Arkadaşlar ve Düello — güncel kullanıcı kararı

- Alt menü artık Ana sayfa / Düello / Görevler / Öğren / Profil'dir. Eski Ekle
  menü kuralı bu kararla değişmiştir. Gönderi oluşturma silinmez; Ayarlar'daki
  `openCreatePost` aynı `add-page`, `applyStudioAccess` ve sunucu üretici iznini
  kullanır. Profilin gönderi eylemi Ayarlar'a yönlendirir. Başka kullanıcıya
  üretici yetkisi veya yeni bir yükleme yolu eklemeyin.
- `duels.js/css` gerçek ayrı sayfadır. Arkadaş sayısı yalnız sunucunun kabul
  edilmiş ve engellenmemiş ilişkilerinden gelir. Avatar bulut alanı yoktur;
  kullanıcı adının harf simgesi gösterilir. Sahte oyuncu/online durumu eklenmez.
- `tools/duels-v85.sql` sunucu şablonu; `tools/build-duels-v85.cjs` mevcut
  soru metinlerini/seçeneklerini ve açık seviye etiketlerini kataloglar. Üretici
  salt okunur kanonik cevap metadata dosyası ister, SQL/ağ çağrısı yapmaz.
  Yeni soru, şema veya eğitim görseli üretmez; eksik seviye tahmin edilmez.
- V85 migration tam dosya/proje için ayrı açık kullanıcı onayıyla Lessogro'ya
  uygulandı: canlı sürüm `20261024135546_friends_duels_v85`. Makbuz
  `verification-v85/live-database.json` içindedir. Tekrar uygulamayın;
  V81–V84/eski kurulumları topluca çalıştırmayın. Yeni canlı değişiklik ayrı onay
  gerektirir. V86 başlangıcında GitHub main `4215d52a01c2b9bdda03237925d87abb2841327f`
  ile PR #28'in birleştirilmiş olduğu salt okunur doğrulandı. Önceki V85 raporunun
  main/dağıtım notları ilk teslim tarihindeki durumu anlatır; V86 dağıtılmadı.
- Arkadaşlık ve maç yetkisi sabit auth UID + mevcut gerçek auth session ile
  sunucuda doğrulanır. Doğru cevap, zaman, puan veya ödül istemciden kabul edilmez.
  Public RPC invoker, özel giriş definer'dır; yeni tablolar RLS açık ve doğrudan
  anon/authenticated erişimine kapalıdır. Cevaplar soru başlangıcında topluca çıkmaz.
- Maç 5 soru × 15 saniyedir. Ortak ders ve açık seviye, aynı soru/sıra korunur.
  İki oyuncu cevaplamadan veya süre bitmeden güncel sorunun doğruluğu/puanı çıkmaz.
  Bilinen seçenekten tek cevap; 100 doğru + sunucu hızından en fazla 20 puan.
- Arkadaş maçı ücretsiz. Sıralamalı maçta kuyruğa giriş ücretsiz; iki onayda
  ayrı ayrı 10 Sikke kesilir. İptal/teknik hata iadesi tekilleşir; kazanana
  oyuncuların giriş bedelleri aktarılmaz. Açık terk hükmen sonuçtur; XP vermez.
- Normal tamamlanmada 10/3/5 XP, hesap yerel gününde en fazla 3 maç. XP anahtarı
  `duel:<matchId>` mevcut XP defterindedir. Test/lig puanı ve ders geçmişi yazılmaz.
  Eski +3/+2 test XP'si, seviye formülü, günlük/haftalık görevler aynen korunur.
- Cron dakikada bir iptal/iade/temizlik işler; aynı durum katılımcı isteğinde de
  ilerler. Tek bağlantı kopması otomatik hükmen kayıp değildir. Süre sonunda
  iki tarafın son 5 saniyede bağlantısı doğrulanamamışsa teknik iptal/iade yapılır.
- Yeni geçici istek/davetler 30 gün, kota sayaçları 1 gün, bitmiş maç ayrıntıları
  90 gün tutulur. Mevcut toplam XP defteri korunur; hesap silmede yeni FK'lar
  ve anonimleşen maç üyeleri kalan oyuncunun iadesine izin verir.
- Bilgisayar Kullanımı Windows URL güvenlik denetiminde durdu; mobil görsel
  kontrol yapılmış gibi raporlamayın. Yerel RPC/derleme kanıtları ayrı tutulur.
- Canlı sentetik Auth/oturum yazma testi otomatik onay denetimince reddedildi,
  yürütülmedi. Salt okunur RPC yetki kontrolleri, Cron başarı kayıtları ve mevcut
  veri/fonksiyon eşitliği doğrulandı; iki gerçek oyunculu maç testi sayılmaz.

## V84 test sunucusu sözleşmesi onarımı

- `V84-SQL-INCELEME.md` test başlatma hatasının tanısını ve tam düzeltme SQL'ini
  açıklar. Bu tam dosya ayrı kullanıcı onayıyla canlıya uygulandı;
  `verification-v84/live-database.json` makbuzdur. Kaynak dosyanın bulunması
  gelecekteki sunucu durumunu kanıtlamaz; sürüm bilgisi ve gövde birlikte okunur.
- `cloze.js` içindeki v53 başarı ve v79 erişim yeterlilik kontrollerini kaldırıp
  sunucu uyumsuzluğunu gizlemeyin. Sürüm bilgisi yalnız gerçek sunucu davranışı
  doğrulandıktan sonra snapshot yanıtında yer almalıdır.
- Test tamamlamada `lessogro_account_operation` gerçek cevapları mevcut
  ders/seviye doğrulayıcısına kontrol ettirmeli; eski kurs geneli kilidine veya
  istemcinin doğru sayısını kabul eden eski puan yoluna dönmemelidir.
- Snapshot sürümü, 3/5 uygulayıcısı ve başarısız tekrar koruması birlikte
  değerlendirilir. Migration geçmişinde V79 olması, güncel gövdenin sonradan
  eski kurulum SQL'iyle ezilmediği anlamına gelmez.

## V83 görev yükleme düzeltmesi

- `20261023221353_quests_loading_fix_v83.sql`, açık kullanıcı onayıyla canlıya
  uygulandı. Canlı makbuz `verification-v83/results.json` içindedir. V81/V82
  veya eski kurulum SQL dosyalarını yeniden çalıştırmayın: eski şema REVOKE
  komutları yeni RPC'nin gereken USAGE iznini kaldırabilir.
- Görevlerin açık ders sorgusu, ders/seviye yolunu katalog satırı başına bir
  kez hesaplar; ilk karşılanmamış ön koşul sınırını kullanır. Önceki dersleri
  her kart için yeniden çiftler halinde tarayan pahalı sorguya dönmeyin.
  Aynı erişim kararı korunur; başarısız tam deneme sonraki derse erişim sağlar.
- Public RPC invoker olarak kalır; authenticated için özel şema USAGE ve
  yalnız mevcut giriş fonksiyonu EXECUTE izinleri gerekir. USAGE, doğrudan
  tablo erişimi veya diğer fonksiyonları çalıştırma izni değildir.
- RPC kontrolü yalnız yönetici SQL oturumuyla yapılmışsa HTTP, tarayıcı veya
  cihaz kontrolü diye raporlamayın. Üretim hesaplarıyla tanı amaçlı çağrılar
  tam işlem ROLLBACK içinde olmalı; deneme ödül/kayıtları kalıcı yazılmamalıdır.

## V82 XP ve Görevler sözleşmesi

- Alt gezinme Ana sayfa / Ekle / Görevler / Öğren / Profil sırasındadır. Ekle
  işlevi korunur. Görevler gerçek `.page` sekmesidir; modal veya ikinci akış değildir.
- `quest-rules-v82.json` görevlerin yazım kaydı; `tools/quests-v82.sql` sunucu
  şablonudur. `tools/build-quests-v82.cjs` mevcut 1.831 gönderinin anahtarlarını ve
  görev havuzunu yerel migration'a üretir; SQL veya ağ çağrısı yapmaz.
- XP, test/lig puanı ve Sikke birbirinden ayrıdır. İlk tam 5 soruluk farklı test
  +3 XP; aynı testi ilk kez en az 3/5 ile geçmek +2 XP. Sunucu defteri UID + olay
  anahtarıyla tekilleşir. Eski puan/ilerleme kayıtları XP için değiştirilmez.
- Seviye n → n+1 gereksinimi 50 + 25×(n−1); n. seviyenin toplam eşiği
  25×(n−1)×(n+2)/2'dir. Örnek ekran sayıları sabit değer olarak kullanılmaz.
- Bulut ödülleri yalnız `lessogro_quests_v82` ve özel, RLS açık defterlerden
  gelir. İstemci XP/Sikke miktarı, sıralama, başarı veya görev tanımı gönderemez.
  Kurulum yokken ödül verilmiş gibi gösterilmez. V81 ve V82 migration'ları,
  24 Ekim 2026'da açık kullanıcı onayı ve yalıtılmış yerel doğrulama sonrasında
  canlıya uygulandı. `verification-v82/live-sql.json` güncel makbuzdur;
  eski taslak başlıklarından yeni bir uygulama gereği çıkarmayın, tekrar çalıştırmayın.
- Günlük görev ataması kullanıcı + yerel tarih; haftalık atama kullanıcı +
  mevcut lig takviminin pazartesi haftasıyla kalıcıdır. Yenileme görevleri yeniden
  seçmez. Sadece katalogda gerçekten açık testler günlük atamaya alınır.
- Gönderi sayımı mevcut görünürlük kararından ve kalıcı içerik anahtarından
  gelir; render UID'si, beğeni veya tekrar görüntüleme ayrı gönderi sayılmaz.
  Gönderi okundu iddiası istemcinin görünürlük sinyalidir; insanın okuduğuna dair
  sunucu kanıtı değildir. Ödülün tek seferliği sunucuda sağlanır.
- Lig XP'si sadece sunucuda `finalized_at` bulunan gerçek haftalık/takvim aylık
  dönemlerden gelir. Mevcut finalizasyon/puan/Sikke RPC'leri değiştirilmez;
  kapanmamış dönemin geçici sırasından XP hesaplanmaz.
- Misafir XP'si bu cihazdaki gerçek beş soruluk ders makbuzları ve yerel görev
  makbuzlarından hesaplanır; buluta taşınmaz. `quests-local.js` yerel görev
  seçimi/ilerlemesini hesap başına kalıcı tutar. Sikke, cloze.js'nin mevcut
  cüzdan kilidi + süresiz makbuzuyla bir kez verilir; genel delta API'si yoktur.
  Kalıcı depolama veya Web Locks yoksa yerel ödül yazımı durur ve durum gösterilir.

## V81 içerik ve öğrenme aşamaları

- `tools/author-content-v81.py` özgün yazım kaydıdır; `tools/build-content-v81.py`
  bu kayıtları, kart başına SVG'yi ve hak envanterini üretir. Üretici ağ/SQL
  çağırmaz. Kaynaklar bilgi/dil doğrulaması içindir; soru veya medya alınmaz.
- Türkçe ayrı kurstur; Edebiyat'ın eski kimlikleri veya sonuçları taşınmaz.
  Yeni İngilizce düzeyleri açık etiketlidir. B2/C1 mevcut aynı düzey yoluna,
  A1/A2/B1 ek grupları birbirinden bağımsız açık düzey yollarına bağlanır.
  Sunucu kataloğu ve özel yol sınıflandırıcısı aynı eşleşmeyi taşımalıdır.
  V81 SQL 24 Ekim 2026'da onayla canlıya uygulanmıştır: 133 yeni anahtar ve
  19 ders/test. Eski içerik ve hesap kayıtları korunmuştur; makbuz V82 doğrulama
  klasöründedir. Eski sürüm raporları ilk teslim tarihindeki durumu anlatır.
- `learning-milestones-v81.js` yalnız mevcut doğrulanmış farklı başarıları
  sayar. Beş soruda en az üç doğru gerekir; başarısız bitiriş erişim sağlar,
  başarı rozeti sağlamaz. Tekrar, yeni makbuz veya aynı sorunun çözülmesi
  farklı test sayısını artırmaz. Ünite rozeti tüm ünite derslerini gerektirir.
- Eski dört rozetin koşulları, kayıt anahtarı ve tarihleri değişmez. Yeni
  rozetler aynı hesap başına yerel kayıtta bir kez saklanır; yeni bulut rozet
  senkronizasyonu veya puan/enerji/coin ödülü yoktur. Ayrıntılar mevcut
  kompakt profil şeridinin “Tüm rozetler” görünümündedir.

## V80 dekoratif hareket

- Lig/akış hareketi yalnız `study-motion.js/css` sunum katmanıdır. Gerçek lig
  sırası, dönem, puan, ödül, kullanıcı kimliği ve içerik kaydı bu katmandan yazılmaz.
- Podyum yalnız gerçek ilk üç sırayı gösterir; alt sabit “Senin sıran” satırı eklenmez.
- Akış dekorasyonu yalnız kayıtlı özgün SVG sunumunun arkasındadır. Fotoğraf,
  video veya bilimsel şekil/etiket/yön/ölçek canlandırma için değiştirilmez.
- Görünmeyen kart/podyum, gizli sekme, hareketi azalt ve veri tasarrufu koşullarında
  dekoratif hareket durur. Ses efektleri tercihi görsel hareket anahtarı değildir.
- Okuma bileşeni, kart yüksekliği, snap, kaydırma ve sağ aksiyon sütunu korunur.

## V79 test erişimi ve puan tavanı

- Güncel kullanıcı kararı: başarısız testin tekrarı isteğe bağlıdır. Bitirilmiş
  beş soruluk deneme sıradaki teste erişim sağlar; başarılı ders/rozet sayılmaz.
  Farklı dersteki `pendingFailure` yeni testi kilitlemez. Gerçek ders sırası ve
  bağımsız sınıf/seviye yolları korunur. `TEST-ILERLEME-SOZLESMESI.md` geçerlidir.
- Başarı eşiği değişmez: 5 soruda en az 3 doğru. Eski tamamlanmalar ve geçmiş
  puanlar sıfırlanmaz. Puan hesabı aynı UID + test kimliği için en iyi sonuçtaki
  artıştır; toplam en fazla 100'dür. Aynı makbuz iki kez puan eklemez.
- Profilin ana ilerleme/rozet görünümü kısa özet ve küçük ikon şerididir.
  Büyük sayaçlar, koşullar ve veri açıklamaları aynı profil içindeki ayrıntı
  görünümüne aittir. Rozet koşulları ve kazanılma kayıtları sunum için değiştirilmez.

## Ders ve seviye kapsamı

- Akış ve Öğren/Test için tek ders/seviye seçimi `learning-scope.js` içindedir.
  Seçimi `StudyScope.set` ile yayınlayın; ekranlara ayrı seviye varsayımı eklemeyin.
- İngilizce CEFR yalnız açık katalog etiketinden okunur. `Orta`, `Zor`,
  `B1/B2`, eksik etiket veya metin içeriği B2'ye dönüştürülmez. Sıfır içerikli
  C2 seçimi boş durum gösterir; başka seviyeden içerikle doldurulmaz.
- Seviye seçiliyken dersin soru havuzundaki her kayıt aynı açık düzeyde olmalı.
  Eski dersleri filtre için bölüp kimlik/ön koşul/ilerleme kayıtlarını değiştirmeyin.
- `profile-learning.js` seviyeye özel sonuçları ders kimliklerinden hesaplar;
  `progress.courses` toplamını B2 istatistiği gibi sunmayın. Hızlı sorular ve
  ücretsiz alıştırmalar beş soruluk başarılı ders yerine sayılmaz.
- Rozetler görsel başarı kayıtlarıdır; Sikke, enerji veya yetki vermez.
  Bulut başarılarının kaynağı mevcut eşitlenmiş hesap/sonuç kayıtlarıdır.
  Yerel rozet tarihi cihazda ilk doğrulama tarihidir; sunucuda ortak kazanım
  tarihi veya cihazlar arası rozet senkronizasyonu varmış gibi sunmayın.

## Akış sözleşmesi

Güncel uygulama markası DersKaydır. Kullanıcıya görünen yeni metinlerde
`BRAND-CONTRACT.md` kurallarını izleyin; uyumluluk kimliklerini veya dış
adresleri körlemesine yeniden adlandırmayın.

Geçerli kullanıcı kararı `FEED-READING-CONTRACT.md` içindedir. Ders ve video
kartlarında bu sözleşmeyi koruyun. Eski sürüm raporları güncel davranışı
tanımlamaz.

- Açık ve kapalı okuma aynı tek panel yüksekliğinde kalır. Metin açmak için
  `height:auto`, `flex-basis:auto`, yeni kart/sayfa, metin bölümleri veya ayrı
  `overflow:auto/scroll` alanı eklemeyin.
- Tek uygulama noktası `feed-reading.js` / `feed-reading.css` dosyalarıdır.
  Metnin tamamı korunur, kullanılabilir alana sığan en büyük punto ölçülür.
  Yeni kart türü için ayrı bir genişletme yolu oluşturmayın.
- Kart/akış yüksekliğini, snap ayarını veya `scrollTop` değerini aç/kapat
  nedeniyle değiştirmeyin. Kaydırmayı `preventDefault` ile engellemeyin.
- Hızlı test ve reklam kartlarının ayrı yükseklik kuralları bu okuma
  sözleşmesinin kapsamı dışındadır. Puanlama, veri veya reklam kodunu bu
  görünümü düzeltmek için değiştirmeyin.
- Kaynak/lisans bağlantılarını ve etkileşim düğmelerini koruyun. Metin,
  soru/cevap ve içerik kimliği bu yerleşim için yeniden yazılmaz.
- Bu davranışın değişmesi gerekirse önce mevcut kuralı, ölçülen engeli ve
  değişikliğin nedenini kullanıcıya açıklayın. Sessizce eski uzayan kart
  davranışına dönmeyin.
- İlgili iş kapsamında kontrol istendiğinde `tools/check-feed-reading.cjs`
  ortak renderer ile bütün dersleri ve videoları kontrol eder. Yeni içerik
  veya stil nedeniyle taşma varsa bunu başarılı saymayın. Küçük puntoları
  sonuç raporunda saklamayın; gerçek cihaz doğrulamasıyla karıştırmayın.

## Keşfet içerik grupları

Keşfet'in özgün SVG sunumu `feed-diagrams.js/css` içindedir. Yalnız kayıtlı,
yerel ve özgün şema olarak tanımlı varlıkları bu renk katmanına alın; fotoğraf
ve üçüncü taraf çizimleri otomatik renklendirmeyin. Geometri ve konu etiketleri
değiştirilmez. Uygulamaya ait marka alanı `brand.js` ile yalnız sunum kopyasında
DersKaydır olur. Bilinmeyen SVG özelliğinde özgün görsel gösterilir. Renk ve
boşluk düzeni için yeni lisans veya bilgi kaynağı uydurulmaz.

Yeni kartlarda `KESFET-ICERIK-SOZLESMESI.md` kurallarına uyun. V71'in
`feedOnly` kayıtları soru veya test değildir; bu kayıtları ödül/ilerleme
havuzlarına katmayın. Yeni görsel için dosya bazında hak kaydı ve yeni bilgi
için kaynak/tekrar incelemesi olmadan içerik üreticisini çalıştırmayın.

## Soru kökeni ve özgün yazım

- Yeni soru kökü, bağlam, örnek, seçenek ve çözüm uygulama için özgün yazılır.
  MEB/ÖSYM, yayınevi veya başka uygulamadan soru alınmaz; yalnız sayıları veya
  birkaç kelimeyi değiştirerek soru türetilmez.
- MEB programları müfredat eşleştirmesi, diğer başvuru kaynakları bilgi ve dil
  doğrulaması içindir. Kaynak URL'si metin/soru kopyalama izni değildir.
- Yeni sorunun yazım dosyasını, kalıcı kimliğini, kaynak rolünü ve inceleme
  kaydını koruyun. Kısa yerleşik ifade ile özgün soru senaryosunu ayırın.
- `SORU-KOKEN-DENETIMI-V74.md` ve `question-origin-audit-v74/` eski havuzdaki
  açık noktaları kaydeder. Eksik kaydı veya eşleşme bulunamamasını otomatik
  “özgündür/telif onaylıdır” beyanına dönüştürmeyin.
- Köken incelemesi için mevcut soruları, kaynaklarını, kimliklerini veya
  kullanıcı ilerlemesini sessizce değiştirmeyin/silmeyin. Somut şüpheyi anahtar
  ve kaynakla raporlayın; içerik değişikliği gerekiyorsa ayrıca kararlaştırın.
