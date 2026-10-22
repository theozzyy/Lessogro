# KonuPik V76 — Keşfet şema sunumu

22 Ekim 2026. Taban: yerel KonuPik V75 kaynakları. Bu çalışma yalnız Keşfet ve aynı renderer'ı kullanan tek içerik görünümünü düzenler.

## Yapılanlar

- Karartma, özgün şemanın çizgilerini ve yazılarını da solduruyordu. Kayıtlı özgün SVG için ayrı bir üst görsel alanı ayrıldı; bu alanda tam ekran karartma kullanılmıyor. İçerik metni alanı görselin altında, aynı kartta kalıyor.
- Mevcut altın ve mavi/yeşil/kırmızı renk aileleri daha belirgin altın, turkuaz/mavi, yeşil ve mercan tonlarıyla gösteriliyor. Renk dönüşümü her dosyanın mevcut anlamlı renk ayrımını korur; yeni ok, sayı, şekil veya örnek içerik üretilmez.
- SVG'nin yalnız boş dış payları ölçülerek azaltılır. Bütün etiketler, açıklamalar ve geometrik koordinatlar korunur; orantı bozulmadan ölçeklenir. Dekoratif tam tuval zemini kartın koyu zeminine bırakılır.
- Kapsam, mevcut envanterde `original-diagram` ve uygulamaya ait özgün eser lisansı olarak kaydedilmiş yerel dosyalarla sınırlıdır. 1.565 kayıt bu koşullara uygundur. Bu sayı tek tek tüm çizimlerin görsel/hukukî denetiminin yapıldığı anlamına gelmez.
- Üçüncü taraf fotoğraf, bilimsel görüntü, tarihî eser ve video posterine bu renk dönüşümü uygulanmaz. Bilinmeyen/desteklenmeyen SVG özelliğinde kaynak görüntü gösterilmeye devam eder.
- Kaynak SVG'ler, fotoğraflar ve lisans envanterleri byte düzeyinde aynı kaldı. Gösterim dönüşümü görsel bilgi panelinde açıklanır; kaynak, yazar ve lisans kaydı değiştirilmez veya uydurulmaz.
- Aç/kapat sırasında ortak okuyucu, şemaya başlık ile metin arasında kalan gerçek alanı verir. Sağ sütunla aynı düşey bölgeye denk gelirse onun yatay alanı ayrılır. Aksiyonlar kartın kendi alt kenarına bağlı kalır.
- KonuPik, seri, müzik/arama, kategori, kaynak ve Ana sayfa / Ekle / Öğren / Profil korunur. Diğer V75 ekranları yeniden tasarlanmadı.

## Aynı kartta okuma ve kalan sınır

Metin açılırken kart yüksekliği, akış yüksekliği ve kaydırma konumu değiştirilmez. Yeni kart/sayfa/modal, metin bölümü veya metin için ayrı kaydırma alanı yoktur. Tam metin korunur. “Daha az göster” eski özete döner; başka karta geçildiğinde açık durum eski karta ait kalır ve kapatılır.

**Yeni istekteki “okunamayacak kadar küçültme” maddesi her metin/ekran için tamamlanmadı.** Mevcut tek ekran + tam metin kuralı, 320×568 gibi kısa ekranlarda fiziksel bir sınır oluşturuyor. Yerel önizlemede 848 karakterlik mevcut en uzun kart yaklaşık **9 px** gerektirdi. Bunu rahat okunur kabul etmiyorum. Örnek uzun Coğrafya kartı 320×568'de 10,75 px, 390×844'te 15,25 px ve 430×932'de 17,75 px ile sığdı.

Mevcut küçültme algoritmasının alt sınırı daha da düşürülmedi; metin kesilmedi, yeniden yazılmadı, gizlenmedi ve kart uzatılmadı. Kullanıcının daha önce reddettiği bölümleme, yeni sayfa veya iç kaydırma eklenmedi. Bu kalan okunabilirlik sorunu için tek ekran/tam metin kuralının yeniden değerlendirilmesi gerekir. V76 bunu çözüldü gibi sunmaz.

## Yerel inceleme

- Gerçek renderer/stiller ve mevcut içerikler, dış ağ/gerçek hesap yazımı yalıtılmış yerel Chrome önizlemesinde açıldı.
- 320×568, 390×844 ve 430×932 örnek kartlarında aç/kapat öncesi ve sonrası kart yüksekliği, sağ sütunun Y konumu, alt menü ve akış konumu aynı ölçüldü. Yatay taşma ve metin içinde ayrı scroller gözlenmedi.
- 390 px'de açık metinden aşağı kaydırma sonraki karta geçti; ilk kartın açık durumu kapandı.
- Coğrafya, Matematik, Kimya, Mimari ve İngilizce dahil altı temsilci SVG'nin bütün geometrik öznitelikleri ve etiket/açıklama metinleri kaynak dosyasıyla eşit bulundu. Bu, 1.565 şemanın tamamı için ayrı bilimsel doğruluk incelemesi değildir.
- Açık tema tercihinde de Keşfet'in koyu görsel zemini ve beyaz içerik metni korundu; diğer ekranların tema tercihine dokunulmadı.
- Gerçek fotoğraf örneği renk katmanına alınmadı. App.js içindeki sosyal düğme/gezinti, test/puan, kaynak kayıtları, veri dosyaları ve backend modülleri aynı kaldı.
- Yeni test eklenmedi ve mevcut otomatik test komutları çalıştırılmadı. `tools/feed-reading-fixture.cjs` yalnız yeni gösterim bağımlılığını mevcut önizleme renderer'ına dahil edecek şekilde güncellendi.
- Fiziksel Android cihazı, canlı site, gerçek hesap/veritabanı veya Play paketi kontrolü yapılmadı. Eski sürüm raporları güncel V76 kontrolü gibi kullanılmaz.

Ölçümler `verification-v76/layout-inspection.json`, örnek SVG karşılaştırmaları `diagram-inspection.json`, kaynak hash incelemesi `source-inspection.json` içindedir. Ara deneme görüntüleri teslim paketine alınmaz.

## Dosyalar

- Yeni ortak sunum: `feed-diagrams.js`, `feed-diagrams.css`.
- Entegrasyon: `index.html`, `media-engine.js`, `feed-reading.js`, `sw.js`.
- Kalıcı uygulama notları: `AGENTS.md`, `FEED-READING-CONTRACT.md`.
- Mevcut önizleme uyumu: `tools/feed-reading-fixture.cjs`.

Tam güncel kaynak `outputs/KonuPik-feed-v76/dersreels` klasöründedir. `KonuPik-v76-kesfet-guncelleme.zip` V75 üzerine uygulanacak **yalnız değişen dosyalar** paketidir; tam uygulama değildir. Test/ders verisi, SQL/migration veya yeni medya dosyası içermez. V76 için GitHub aktarımı, site dağıtımı, AAB üretimi ve canlı veritabanı işlemi yapılmadı.
