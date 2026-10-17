# V60 görsel araçları

Uygulama statik HTML/CSS/JS olarak çalışır; aşağıdaki paketler yalnız geliştirme denetimleri içindir. Node.js ile proje kökünde `npm install --no-save --package-lock=false sharp playwright` kurulumu yapılabilir. Testler bilgisayarda kurulu Chrome kanalını kullanır.

- `node tools/check-unique-media-v60.cjs`: tüm etkin dosyaların SHA-256, tek ders/dosya/kaynak sahipliği, SVG gövde benzerliği ve tam/orta alan pHash denetimi. İncelenmemiş ≤12/63 bit benzerlik adayı hata verir. Renk/metin varyasyonu, yeniden adlandırma ve küçük kırpma/parlaklık saldırı örnekleri de denenir.
- `node tools/tests/verify-v60.cjs`: gerçek uygulama CSS ve bileşen kodu, yerel hesap/depolama/paylaşım taklitleriyle Chrome mobil denetimi. Canlı kullanıcıya/veritabanına yazmaz. Dış uygulama istekleri testte engellenir.
- `node tools/build-unique-diagrams-v60.cjs`: 42 konuya özel SVG'yi kendi kodundan yeniden üretir. Varlık değişirse manifest SHA ve görsel inceleme yeniden yapılmalıdır; eski SHA ile denetim geçmez.

`media-unique-v60.json` tek sahipli eşleme ve eksik listesidir. `unique-media-v60.js` uygulamanın onaylı kaydıdır: önceki V56–V59 zincirine dönmez. Yeni dersler varsayılan olarak görselsizdir; onaylı listeye yalnız konu, dosya lisansı, kaynak/atıf ve tekrar denetimi tamamlanmış varlık eklenir. Yeni bir SVG üretip yalnız dosya adını/rengini/başlığını değiştirmek onay sayılmaz. Kaydı güncellediğinde JSON ve JS eşleşmesini test et.

Tüm eski assets klasörü için tarama özeti ve dosya başına SHA/algısal özetler `media-audit-v60.json` içindedir. Tarihsel lisans belirsizleri V59 denetiminde korunur. pHash olası benzerlikleri bulur; tek başına özgünlük veya telif kanıtı değildir. Aynı videonun kapak/kareleri yalnız kendi dersinde kullanılabilir.
