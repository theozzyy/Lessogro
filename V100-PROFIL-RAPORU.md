# V100 — Profil yerleşimi ve altı seviye amblemi

Yerel kaynak: `DersKaydir-profile-emblems-v100/dersreels`. Temel V99'dur. Bu rapor profil sunumu ve yerel doğrulama kapsamını anlatır. Sonraki GitHub aktarımının güncel durumu `V100-AKTARIM-DURUMU.md` ve `verification-v100/github-transfer.json` içindedir. Dağıtım veya Supabase işlemi yapılmadı.

## Hedefe yaklaştırılan bölümler

- **Üst çubuk:** Mevcut logo, gerçek Sikke/Mürekkep kapsülü ve Ayarlar korunur. Logo/ikon dosyaları değiştirilmedi.
- **Profil başlığı:** Avatar ve kullanıcı adı solda, arkadaş bağlantısı altında, düzenleme eylemi sağda. Avatar fotoğraf yükleyicisi aynı kaldı. **Profili düzenle**, mevcut profil çerçevesi düzenleyicisini açar; yeni bir hesap düzenleme akışı değildir. Erişim/oturum kontrolleri korunur. Büyük yazı tercihi için başlık yeniden akar.
- **İstatistikler:** Dört eşit sütun; daha belirgin sayılar, ince ayırıcılar ve okunaklı etiketler. Seri numarasının diğer sayılardan küçük kalması düzeltildi. Doğru/yanıt toplamı V99'daki ayrıntı alanında erişilebilir kalır.
- **XP kartı:** Gerçek seviyeye bağlı malzeme amblemi solda, seviye ve malzeme adı yanında, toplam XP sağda. İlerleme çubuğu, kalan XP ve mevcut bilgi eylemi korunur. XP hesaplayan `quests.js` değiştirilmedi.
- **Öğrenme kartı:** Bağımsız, lacivert kart; özgün kitap yığını, gerçek seçili kapsam, tamamlanan/toplam ders, yüzde ve turkuaz ilerleme çubuğu. Tümünü gör aynı ayrıntıyı açar.
- **Rozetler:** İlk dört mevcut anlam için daha katmanlı çerçeve, metal yüzey, iç kenar, gölge ve motif sunumu. Kilitli/ilerliyor/kazanıldı göstergeleri ve mevcut koşul/tarih kayıtları aynı kalır. Yatay önizleme ve Tüm rozetler eylemi korunur.
- **Gönderiler:** Mevcut üç sekme ve gerçek içerik gridleri korunur. Boş durumda daha detaylı özgün defter/kalem çizimi ve mevcut Ayarlar → izinli gönderi oluştur girişine bağlı düğme bulunur.
- **Alt menü:** Beş sekme, sıra, ikonlar, tıklamalar, sabit konum ve safe area aynı. Yalnız profil aktifken seçili kapsüle ince altın kenar eklenir. Diğer sayfalarda bu kural devreye girmez.

Kartlarda koyu lacivert yüzeyler, ince mavi kenar ve sınırlı iç ışık kullanıldı. Açık tema korunur; mor/lila tema veya yeni maskot eklenmedi. Referans ekran resmi arka plan yapılmadı.

## Seviye amblemleri

| Gerçek seviye | Malzeme | Ayrı varlık |
|---|---|---|
| 1–4 | Bronz | `assets/profile-v100/levels/bronze.png` |
| 5–9 | Gümüş | `assets/profile-v100/levels/silver.png` |
| 10–19 | Altın | `assets/profile-v100/levels/gold.png` |
| Yalnız 20 | Elmas | `assets/profile-v100/levels/diamond.png` |
| 21–29 | Mor obsidyen | `assets/profile-v100/levels/purple-obsidian.png` |
| 30+ | Siyah obsidyen | `assets/profile-v100/levels/black-obsidian.png` |

Kullanıcının özgün olarak sunduğu RGBA referansı altı bağımsız şeffaf PNG'ye ayrıldı. Ayırma kolonlarında alfa ≥64 olan piksel yoktu. Dıştaki silik montaj izleri konturun dışından temizlendi; siyah amblemin tacı ayrı korundu. Kaynak yeniden boyutlandırılmadı/renklendirilmedi; malzeme, doku ve süsleme kaynak referanstan gelir. Tam yatay set uygulamaya eklenmedi.

**Numara her zaman ayrı DOM metnidir.** PNG'lerin içinde seviye numarası yoktur. Seviye, mevcut XP renderer'ının çıkışından okunur; bu sunum modülü XP hesaplamaz, ödül/ilerleme yazmaz, yeni state veya servis oluşturmaz. Bilinmeyen XP'de amblem uydurulmaz. 1–4'ün bronz olması, kullanıcının belirttiği seviye kuralıdır; hedef yerleşimdeki altın “2” örneği sabitlenmedi.

Provenans: `ui-art-provenance-v100.json` ve her PNG'nin yanındaki `.json` dosyası. Kaynak dosya SHA-256'sı, kesim sınırları, dış kontur koruması ve çıktı özetleri `verification-v100/emblem-crops.json` içindedir. Kullanıcının sağladığı eser için üçüncü taraf/CC0/kamu malı lisansı uydurulmadı. Yeni kitap, not ve rozet vektörleri proje için bağımsız kodla çizildi; harici medya indirilmedi.

## Değişen dosyalar

| Dosya | Değişiklik |
|---|---|
| `profile-layout-v100.css` — yeni | Profil oranları, başlık/istatistik/XP/ilerleme/rozet/boş durum stilleri; yalnız aktif profile bağlı menü vurgusu |
| `profile-visuals-v100.js` — yeni | Seviye → amblem sunumu, ayrı numara metni, dört rozetin yeni vektör sunumu, profil dekorasyonları |
| `assets/profile-v100/` — yeni | Altı şeffaf amblem, kitap/not SVG'leri ve amblem metadata dosyaları |
| `index.html` | Profil kapsam sınıfı ve yeni profil CSS/JS bağlantıları |
| `profile-frames.js` | Yalnız düzenleme düğmesinin görünen metni, kalem ikonu ve erişilebilir etiketi |
| `sw.js` | V100 önbellek adı ve yeni profil varlıklarının çevrimdışı kabuğa eklenmesi |
| `AGENTS.md` | Profil kapsamı, seviye aralıkları ve koruma notları |
| `ui-art-provenance-v100.json` | Kaynak/hak/provenans ve SHA-256 envanteri |

`app.js`, `profile-learning.js`, `quests.js`, XP/görev kuralları, rozet koşulları/ledger, düello/test kodu, Auth/RPC/veri akışı ve ortak tema/menu dosyaları aynıdır. Kullanıcı avatarı, sikke, mürekkep, maskot ve `icons.js` değiştirilmedi. Dosya silinmedi; V99'daki 5.314 mevcut dosya byte düzeyinde aynı kaldı. Çerçeve modülündeki iki sunum değişikliği geri normalize edilerek davranış kodunun aynı olduğu ayrıca doğrulandı.

## Kontroller

- **113 yerel Chromium kontrolü geçti.** 320, 360, 390, 430 ve 768 px; açık/koyu tema; 320×568; profil içeriğinde büyütülmüş yazı; dört istatistik ve dört rozet; son eylemin alt menünün arkasında kalmaması.
- Amblem sınırları 1, 4, 5, 9, 10, 19, 20, 21, 29, 30, 32 ve 100. Yanlış/gayri tam seviyede sahte amblem yok. Bilinmeyen XP eski amblemi tutmaz. Dinamik numara ve ilgili ayrı PNG'nin yüklenmesi doğrulandı. Her malzeme için gerçek renderer'dan ayrı XP kartı önizlemesi alındı.
- Arkadaş listesi, düzenleme/çerçeve paneli, avatar yükleme girişi, ilerleme/rozet ayrıntıları, klavye dönüşü, gönderi sekmeleri/gridleri ve oluşturma izni girişi korunur. Profil dekorasyonu sürekli MutationObserver döngüsü oluşturmadan durulur.
- Ana Sayfa, Düello, Görevler ve Öğren'in açık/koyu temadaki **sekiz V99/V100 karşılaştırması piksel ve öğrenme/rozet modeli olarak aynı** çıktı verdi. Bu, seçilmiş yerel fixture durumları içindir.
- Mevcut üretim varlık hazırlığı `node tools/prepare-native.cjs` geçti. Yeni profil JS/CSS, altı PNG, SVG'ler ve provenans kayıtları `www` içinde kaynak özetleriyle eşleşti. Yeni bağımlılık eklenmedi; test fixture'ları ve tam referans seti pakete alınmadı. Üç JS sözdizimi ve CSS ayrıştırma kontrolleri geçti.

Testler gerçek kaynak/renderer'larla, ağ erişimi kesilmiş **sentetik yerel hesap verisi** kullanır. Önizlemelerdeki kullanıcı, bakiye, XP ve ilerleme canlı hesaba ait değildir; bu değerler ürün koduna sabitlenmedi. Fiziksel cihaz veya canlı hesap testi yapılmadı. Android AAB üretilmedi.

Önceden bilinen ortak sınırlama: %200 kök yazı boyutunda beşli alt menünün tek satırlı etiketleri dar ekranda sıkışır. Profil içeriği yeniden akar; ortak gezinmenin bu davranışı profil kapsamı dışında tutuldu ve tamamen çözülmüş sayılmadı.

Kanıtlar `verification-v100/` içindedir: `browser-checks.json`, `other-pages-comparison.json`, `production-build.json`, `source-preservation.json`, `profile-only.diff`, `emblem-crops.json` ve yerel teslimdeki PNG önizlemeleri. GitHub'a altı gerçek amblem PNG'si, profil SVG/CSS/JS, provenans ve metin/JSON kanıtları aktarılır; doğrulama ekran görüntüleri, yerel ZIP manifesti, bağımlılıklar ve native çıktılar yerel pakette tutulur.
