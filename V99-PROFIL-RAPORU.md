# V99 — DersKaydır profil sunumu

28 Ekim 2026. Temel: `DersKaydir-duel-timer-v98/dersreels`.

Profil, referansın bölüm sırası ve lacivert/altın görünümüne göre gerçek HTML/CSS/SVG ile yeniden düzenlendi. Referans ekran resmi uygulamaya eklenmedi. Bu rapor yerel uygulama ve doğrulama kapsamını anlatır; sonraki GitHub aktarımının güncel durumu `V99-AKTARIM-DURUMU.md` ve `verification-v99/github-transfer.json` içindedir. Site/Play dağıtımı veya Supabase işlemi yapılmadı.

## Düzenlenen profil

- Mevcut logo, gerçek Sikke/Mürekkep kapsülü ve Ayarlar üstte. `lydia-coin.svg`, gömülü sikke çizimi ve `inkwell-pair.png` değişmedi.
- Kendi avatarı, kullanıcı adı, kabul edilmiş arkadaş sayısı ve mevcut **Profil çerçeveleri** eylemi tek profil kartında. Sağdaki düğme var olan çerçeve düzenleyicisini açar; yeni bir hesap düzenleme özelliği değildir. Dar genişlikte düğme kullanıcı bilgisinin altına akar.
- Ana istatistikler dört sütun: Gönderi, Beğeni, Kaydedilen, Seri. Eski doğru cevap sayacı/bindings silinmedi; toplam doğru/yanıt Öğrenme ayrıntılarında, bulut hesabında ayrıca mevcut Test geçmişi panelinde görülebilir.
- Altın altıgen seviye, toplam XP, altın ilerleme çubuğu ve kalan XP aynı kartta. XP bilgi açıklaması mevcut küçük bilgi eyleminde kalır.
- Öğrenme kartında mevcut seçili ders/seviye veya Tüm dersler, gerçek tamamlanan/toplam ders sayısı, hesaplanan yüzde ve turkuaz çubuk. Kayıt bekleniyorsa tamamlanma/yüzde uydurulmaz.
- İlk dört rozet için yıldız, kupa, hedef ve alevi ayıran özgün vektör sunumları. Dört rozet aynı anda görünür; devamı yatay kaydırılır. Tüm rozetler, koşul/durum/ilerleme/tarih ayrıntıları ve klavye ile dönüş korunur.
- Gönderiler / Beğeniler / Kaydedilen sekmeleri korunur. Boş gönderi alanında özgün defter çizimi ve mevcut Ayarlar → Gönderi oluştur girişine bağlı eylem bulunur. Yetkiler değişmedi. İçerik varsa aynı mevcut gönderi sırası ve grid işlevi kullanılır.
- Beşli alt menü, aktif Profil kapsülü, güvenli alan ve mevcut sayfa kaydırması aynen korunur. Diğer ekranların tema dosyaları değiştirilmedi. Açık tema çalışır; açık zemindeki profil etiketleri için mevcut koyu altın metin tonu kullanılır.

## Gerçek veri ve korunan kurallar

| Alan | Korunan kaynak |
|---|---|
| Avatar, gönderi/beğeni/kaydetme sayısı ve gridler | `app.js` içindeki mevcut kullanıcı verisi ve `updateProfileUI` |
| Arkadaş sayısı ve liste | Değişmeyen `duels.js` / kabul edilmiş arkadaşlık snapshot'ı |
| Profil çerçevesi | Değişmeyen `profile-frames.js` ve mevcut izinli servis |
| Sikke/Mürekkep | Değişmeyen `cloze.js` içindeki `StudyResources` |
| XP/seviye | Değişmeyen `quests.js` |
| Öğrenme ve rozetler | `profile-learning.js` içindeki değişmeyen model, koşullar, ledger ve tarih mantığı |

5 soru / en az 3 doğru, test tekrar puanı, düello süresi/puanı/ödülü, görevler, lig ve kullanıcı ilerlemesi değiştirilmedi. Yeni rozet koşulu, ödül, sahte kullanıcı/sayı veya bağımsız profil veri state'i eklenmedi. Mevcut kullanıcı avatarı yerine maskot konmadı; mevcut maskot/ikon dosyaları değiştirilmedi.

## Değişen dosyalar

| Dosya | İşlev |
|---|---|
| `profile-layout-v99.css` — yeni | Yalnız `#profile-page.profile-v99` altında profil yerleşimi; global tema/nav kuralı yok |
| `profile-badge-art-v99.js` — yeni | İlk dört rozetin özgün, yalnız sunuma ait SVG'leri |
| `assets/ui-profile-v99/notebook.svg` — yeni | Boş gönderi çizimi |
| `index.html` | Profil kapsam sınıfı, dört ana istatistik, bağlı eski sayaç ve yeni profil dosyaları |
| `profile-learning.js` | Özetin yerleşimi/yüzdesi, rozet sunumu, mevcut doğru cevap sayacının ayrıntıda sunulması |
| `app.js` | Yalnız `updateProfileUI` içindeki boş gönderi sunumu |
| `account-history.js` | Mevcut doğrulanmış hesap geçmişine gerçek doğru/yanıt toplamının sunumu |
| `sw.js` | Yeni profil kaynaklarının çevrimdışı kabuğa eklenmesi ve V99 önbellek adı |
| `AGENTS.md` | Profil kapsamı ve koruma notları |
| `ui-art-provenance-v99.json`, `notebook.svg.json` | Yeni kodla çizilmiş varlıkların kaynağı ve SHA-256 kayıtları |

Yeni çizimler bağımsız SVG/kod geometrisidir; harici medya indirilmedi, referans üzerinden izleme/kırpma yapılmadı. CC0, kamu malı veya üçüncü taraf lisansı iddia edilmez. Mevcut eğitim görsellerinin lisansları bu çalışma kapsamında değiştirilmedi ya da yeniden doğrulanmış sayılmadı.

## Doğrulama

- Chromium'da **97 profil kontrolü geçti**: 320, 360, 390, 430 ve 768 px; açık/koyu tema; dört rozetin görünmesi; içerik ve son eylemin alt menünün arkasında kalmaması; 320×568 erişimi; profil içeriğinin büyütülmüş yazıyla yeniden akması.
- Mevcut ilerleme, rozet ayrıntısı/tarihi, Escape/fokus dönüşü, arkadaş listesi, çerçeve düzenleyicisi, Ayarlar'daki oluşturma girişi, gerçek grid/sekme bağlamaları ve değişen XP/seviye filtresi denendi. Yeniden render rozet kayıtlarını/tarihlerini çoğaltmadı.
- Test ortamı mevcut kaynakları ve gerçek renderer'ları kullanır; hesap/XP/arkadaş/test makbuzları açıkça **sentetik yerel servis verisidir**. Örnek bakiyeler veya kullanıcı adları uygulama kaynaklarına eklenmedi. Tüm ağ istekleri kesildi; canlı kullanıcıya veya veriye işlem yapılmadı.
- Ana Sayfa, Düello, Görevler ve Öğren'in açık/koyu temada V98 ile sekiz karşılaştırması piksel ve öğrenme/rozet modeli bakımından aynı çıktı verdi. Bu karşılaştırma yerel, seçilmiş fixture durumlarını kapsar; tüm canlı kullanıcı durumlarının testi değildir.
- V98'deki **5.267 dosya değişmedi**, dosya silinmedi. Mevcut dosyalardan yalnız yukarıdaki altı dosya değişti. `app.js` içinde profil fonksiyonu dışındaki kod; öğrenme modeli, rozet koşulları ve kayıt/history mantığı korundu. Korunan ortak dosya/varlık SHA-256'ları `verification-v99/source-preservation.json` içindedir.
- `node tools/prepare-native.cjs` başarılı: güncel profil CSS/JS/SVG/provenans dosyaları `www` içine alındı; web reklam betiği 0, doğrulama fixture'ları pakette yok. Beş JS dosyası sözdizimi ve yeni CSS ayrıştırma kontrolü geçti. Bu, yeni Android AAB veya cihaz testi değildir.

Kanıtlar: `verification-v99/browser-checks.json`, `other-pages-comparison.json`, `production-build.json`, `source-preservation.json`, `profile-only.diff` ve yerel teslimde aynı klasördeki ekran görüntüleri. PNG önizlemeler ve yerel ZIP manifesti GitHub aktarımına dahil edilmez; kaynak CSS/JS/SVG, provenans ve metin/JSON kanıtları aktarılır.

## Sınırlar

- Fiziksel telefon ve gerçek bulut oturumuyla uçtan uca test yapılmadı. Canlı ayar, veri, SQL/migration veya sunucu değişikliği yoktur; bu profil işi için gerekmez. Eski SQL'leri tekrar çalıştırmayın.
- %200 kök yazı boyutunda profil içeriği yeniden akar; **ortak beşli alt menünün tek satırlı etiketleri dar ekranda sıkışır**. Aynı durum V98'de de vardır. Alt menü ve diğer ekranları değiştirme sınırı nedeniyle bu ortak bileşen bu işte değiştirilmedi. %200 için bütün gezinmenin kusursuz olduğu iddia edilmez.
- Ekran görüntülerindeki hesaplar test verisidir; kullanıcının canlı hesabı/sayıları değildir. Kaynak uygulama değerleri mevcut hesap akışından almaya devam eder.
