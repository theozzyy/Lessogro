# KonuPik · sürdürülebilir Keşfet içerik ekleme

21 Ekim 2026. Akış davranışı için ayrıca `FEED-READING-CONTRACT.md` geçerlidir.

## Korunacak veri ve davranış

- Eski kart/soru metni, kimliği, sırası, görsel eşleşmesi ve kullanıcı verisi değiştirilmez. Yeni kayıtlar sona eklenir; `content-engine.js` mevcut kararlı kimlik yöntemini uygular.
- Ders anlatımı eklemek, soru veya beş soruluk test eklemek demek değildir. V71 `feedOnly:true`, `blank:''`, `wrong:[]` kayıtları mevcut `StudyBank.valid` tarafından dışarıda bırakılır. Test/quiz havuzu ve 3/5 başarı kuralı korunur.
- Bütün ders/video kartları ortak renderer ve `feed-reading.js/css` kullanır. Metin açmak için kart boyunu, snap'i veya `scrollTop` değerini değiştirmeyin; yeni sayfa, bölümleme veya iç kaydırıcı eklemeyin.
- Ana metni kısa paragraflarla yazın. Bu grup üreticisi 150–460 karakter kabul eder. Bu sınır, her telefon veya erişilebilirlik boyutunda sığma garantisi değildir. Daha uzun içerik kabul etmek için eski kartları kısaltmayın veya yazıyı sessizce küçültmeyin; mevcut okuma sözleşmesini izleyin.

## İçerik ve görsel kabulü

- Var olan 18 ders alanını kullanın. Daha az içerikli alanları sonraki gruplarda önceliklendirin; 10.000 hedefine ulaşmak için aynı kavramı yeniden adlandırmayın.
- Bilgiyi resmî/akademik kaynakta okuyup özgün ifadeyle yazın. `information-source-review-vNN.json` içinde doğrulanan iddiaları, URL'leri ve mevcut içerikten farkını kaydedin. Yalnız URL bulunmuş olması doğrulama değildir.
- Gerçek fotoğraf/eser/bilimsel görüntü tercih edilir. Her dosyanın kendi kaydını, ticari çoğaltma ve dağıtım hakkını inceleyin. Platformdaki genel lisans veya bir Commons etiketi, kaynak dosyadaki çelişkili koşulu geçersiz saydırmaz.
- Uygun hakları doğrulanmış gerçek görsel bulunamazsa konuya özel özgün SVG/kod çizimi kullanın; AI fotoğrafı, başka dersin görseli, renk/kırpma varyasyonu veya yer tutucu eklemeyin.
- `assets/lessons-vNN/` içinde her dosyanın yanında `.webp.json` / `.svg.json` metadata kaydı bulunur: yazar, eser, kaynak, lisans/bağlantı, koşullar, değişiklik, kontrol tarihi ve SHA-256. Dış görsellerde özgün dosya URL'si de zorunludur.
- Her dosya yalnız bir kartın kimliğine, dersine ve tam metnine bağlanır. Dosya, hash ve kaynak kimliği tekrarları reddedilir. Görsel benzerlik taraması yalnız aday bulur; içerik/bağlam incelemesinin yerine geçmez.
- CC BY eserlerde doğru yazar, eser adı, kaynak, lisans ve değişiklik bildirimi korunur. V71 yalnız incelenmiş CC0, CC BY 2.0/4.0 ve USGS kamu malı kaydını kabul eder. Gelecekte başka lisans eklemek açık hak/uyumluluk incelemesi gerektirir. NC ve belirsiz lisanslar kabul edilmez; BY-SA otomatik kabul edilmez.

## Mevcut ekleme yolu

1. Yeni sürüm için `content-vNN-authored.json`, `information-source-review-vNN.json` ve karta özel görsel/yan metadata dosyalarını hazırlayın. Bu aşamada eski dosyaları üretmeyin.
2. Mevcut üretici: `node tools/build-feed-batch.cjs NN`. Bu araç ağ veya SQL çağrısı yapmaz. Bilgi incelemesi, ders adı, kararlı kimlik, metin tekrarı, lisans, dosya özeti ve medya tekilliğini denetleyerek yalnız o sürümün modüllerini/envanterini üretir.
3. `extra-facts-vNN.js`, `index.html` içinde `content-engine.js` öncesine; `unique-media-vNN.js` mevcut medya zincirinin sonuna eklenir. Yeni modülün sayfada bir kez yer aldığını kontrol edin. Başka bir bağımsız veri sistemi eklemeyin.
4. Sürümlü yerel görselleri PWA önbelleğine açıkça ekleyin. Android hazırlama aracı kök JS/HTML envanterlerini ve `assets/` altını zaten paketler; bu içerik görevi AAB üretmez.
5. Mevcut `npm run content:audit` dosya, kimlik, atıf alanları ve birebir tekrarları denetler. `questionCount` yalnız değerlendirilebilir sorudur; `bankRecords` Keşfet anlatımlarını da içerir. Sonuçları hak garantisi diye sunmayın.
6. Sunucudaki V67 içerik bildirimi ve görüntülenme/seri doğrulaması mevcut `account_questions` kataloğunu kullanır. Yalnız Keşfet kimlikleri boş `accepted_answers` ile, yeni test/ödül kataloğu eklenmeden kaydedilebilir. Veri dosyası çakışmada hata vermeli, tekrar çalıştırmada kopyalamamalıdır. Kullanıcı açıkça istemedikçe canlıya uygulanmaz.

## V71 sınırı

V71, 18 kartlık ilk kalite grubudur. 10.000'e ulaşılmış değildir. Eski 1.585 dosyanın okunabilirliği ve alanları denetlenmiştir; tarihsel kaynakların tamamına bağımsız telif/bağlam onayı verilmemiştir. Yeni görseller için eski kayıtların hakları dayanak yapılmaz.
