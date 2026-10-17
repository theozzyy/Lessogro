/* V58: dosya bazında doğrulanmış medya; ders/soru verisi değişmez. */
(() => {
'use strict';
const previous=window.LessogroLicensedMedia;if(!previous || !window.StudyBank)return;
const entries=[
  {
    "id": "rosetta",
    "url": "assets/licensed-v58/rosetta.jpg",
    "fit": "contain",
    "kind": "photograph",
    "topic": "Rosetta Taşı — yazıt ayrıntısı",
    "context": "British Museum’daki gerçek Rosetta Taşı’nın yazıt ayrıntısı; tam eserin fotoğrafı kaynak bağlantısındadır. Hiyeroglif ve tarihî yazı araştırmaları için eser fotoğrafı.",
    "contentKeys": [
      "legacy-10003",
      "legacy-10087",
      "social-paleografi",
      "social-rosetta",
      "humanities-muzeoloji",
      "humanities-epigrafi",
      "v45-museum-accessioning",
      "v45-museum-handling-base",
      "v45-museum-silica-gel"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Rosetta Stone, British Museum.jpg",
      "author": "APK",
      "source": "https://commons.wikimedia.org/wiki/File%3ARosetta_Stone%2C_British_Museum.jpg",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "credit": "Rosetta Taşı — yazıt ayrıntısı — APK — CC BY 4.0",
      "usageTerms": "Ticari çoğaltma/dağıtım ve uyarlama serbesttir; eser/yazar, kaynak, lisans bağlantısı ve değişiklik bildirimi korunmalı; destek/onay izlenimi verilmemeli; ek kısıt konmamalıdır.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Yalnız Rosetta yazıtının orta/alt ayrıntısı kırpıldı; kenardaki ziyaretçiler kullanılmadı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#rosetta"
    }
  },
  {
    "id": "ecoli",
    "url": "assets/licensed-v58/ecoli.jpg",
    "fit": "cover",
    "kind": "micrograph",
    "topic": "E. coli bakterilerinin elektron mikroskop görüntüsü",
    "context": "USDA’nın E. coli elektron mikroskop görüntüsü; kaynakta dijital renklendirme vardır. Lac operonu veya gen ifadesi doğrudan fotoğraflanmış değildir.",
    "contentKeys": [
      "science-biyoloji-prokaryot",
      "science-biyoloji-ayristiricilar",
      "science-biyoloji-bakteri-bolunme",
      "science-biyoloji-liken",
      "v56-biyoloji-t04-q1"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "E coli at 10000x, original.jpg",
      "author": "Photo by Eric Erbe, digital colorization by Christopher Pooley, both of USDA, ARS, EMU.",
      "source": "https://commons.wikimedia.org/wiki/File%3AE_coli_at_10000x%2C_original.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "credit": "E. coli bakterilerinin elektron mikroskop görüntüsü — Photo by Eric Erbe, digital colorization by Christopher Pooley, both of USDA, ARS, EMU. — Public domain",
      "usageTerms": "Dosya sayfasındaki kamu malı gerekçesi incelendi; üçüncü taraf onayı/ortaklığı ima edilmez. PDM bir lisans hibesi değildir; kaynak dosyanın durumunu işaretler.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#ecoli"
    }
  },
  {
    "id": "hela",
    "url": "assets/licensed-v58/hela.jpg",
    "fit": "cover",
    "kind": "micrograph",
    "topic": "HeLa hücrelerinde DNA ve mikrotübüller",
    "context": "NIH’nin floresan mikroskop görüntüsü: DNA camgöbeği, mikrotübüller mor boyalıdır. Karttaki moleküler işlemin doğrudan kaydı değildir.",
    "contentKeys": [
      "legacy-10007",
      "legacy-10144",
      "science-biyoloji-ribozom",
      "science-biyoloji-lizozom",
      "science-biyoloji-granullu-er",
      "science-biyoloji-fosfolipit-zar",
      "science-biyoloji-osmoz",
      "science-biyoloji-aktif-tasima",
      "science-biyoloji-mitoz",
      "science-biyoloji-mayoz",
      "science-biyoloji-krossing-over",
      "science-biyoloji-kodon",
      "science-biyoloji-transkripsiyon",
      "science-biyoloji-enzim",
      "science-biyoloji-denaturasyon",
      "science-biyoloji-biyocesitlilik",
      "science-biyoloji-virus-konak",
      "science-biyoloji-knidosit",
      "science-tip-hemoglobin",
      "science-tip-akyuvar",
      "science-tip-sinoatriyal-dugum",
      "science-tip-glomerulus",
      "science-tip-safra",
      "science-tip-pepsin",
      "science-tip-sinaps",
      "science-tip-retina",
      "science-tip-cubuk-koni",
      "science-tip-koklea",
      "science-tip-kemik-iligi",
      "science-tip-lenf-sistemi",
      "science-tip-dalak",
      "v53-biyoloji-enzim-veri-yorumlama-q1",
      "v53-biyoloji-mayoz-n-c-tablosu-q1",
      "v56-biyoloji-t02-q4",
      "v56-biyoloji-t04-q4",
      "v57-biyoloji-t03-q1",
      "v57-biyoloji-t03-q4",
      "v57-tip-t03-q1",
      "v57-tip-t03-q4"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "HeLa-III.jpg",
      "author": "National Institutes of Health (NIH)",
      "source": "https://commons.wikimedia.org/wiki/File%3AHeLa-III.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "credit": "HeLa hücrelerinde DNA ve mikrotübüller — National Institutes of Health (NIH) — Public domain",
      "usageTerms": "Dosya sayfasındaki kamu malı gerekçesi incelendi; üçüncü taraf onayı/ortaklığı ima edilmez. PDM bir lisans hibesi değildir; kaynak dosyanın durumunu işaretler.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#hela"
    }
  },
  {
    "id": "stomata",
    "url": "assets/licensed-v58/stomata.jpg",
    "fit": "cover",
    "kind": "micrograph",
    "topic": "Furcraea yaprağında stoma",
    "context": "Furcraea foetida yaprağının alt yüzeyinin gerçek elektron mikroskop görüntüsü. Mikrograf, çıplak gözle görülen renkli bir yaprak fotoğrafı değildir.",
    "contentKeys": [
      "legacy-10109",
      "legacy-10114",
      "science-biyoloji-bitki-duvari",
      "science-biyoloji-ureticiler",
      "science-biyoloji-mantar-kitin",
      "science-biyoloji-ksilem",
      "science-biyoloji-floem",
      "science-biyoloji-stoma",
      "science-biyoloji-oksin-isik",
      "science-biyoloji-tozlasma",
      "v57-biyoloji-t04-q1",
      "v57-biyoloji-t04-q4"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "SEM Furcraea foetida leave 05.jpg",
      "author": "Andel",
      "source": "https://commons.wikimedia.org/wiki/File%3ASEM_Furcraea_foetida_leave_05.jpg",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "credit": "Furcraea yaprağında stoma — Andel — CC0",
      "usageTerms": "Hak sahibinin CC0 beyanı; ticari çoğaltma/dağıtım/uyarlama mümkündür. Kaynak kredisi yine gösterilir.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#stomata"
    }
  },
  {
    "id": "canyon",
    "url": "assets/licensed-v58/canyon.jpg",
    "fit": "cover",
    "kind": "photograph",
    "topic": "Grand Canyon’da gerçek arazi",
    "context": "Grand Canyon’ın güney kenarından gerçek arazi fotoğrafı. Sayısal yükseklik, eş yükselti haritası veya eğim ölçümü içermez.",
    "contentKeys": [
      "social-izohips",
      "social-erozyon",
      "social-delta",
      "social-menderes",
      "social-su-bolumu",
      "social-karst",
      "social-buzul-vadisi",
      "social-kapali-havza",
      "v56-cografya-t01-q1",
      "v56-cografya-t01-q4",
      "v56-cografya-t02-q4",
      "v56-cografya-t04-q4",
      "v57-cografya-t04-q4"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Grand Canyon South Rim at Sunset.jpg",
      "author": "Mgimelfarb",
      "source": "https://commons.wikimedia.org/wiki/File%3AGrand_Canyon_South_Rim_at_Sunset.jpg",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "credit": "Grand Canyon’da gerçek arazi — Mgimelfarb — CC0",
      "usageTerms": "Hak sahibinin CC0 beyanı; ticari çoğaltma/dağıtım/uyarlama mümkündür. Kaynak kredisi yine gösterilir.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#canyon"
    }
  },
  {
    "id": "kadesh",
    "url": "assets/licensed-v58/kadesh.jpg",
    "fit": "contain",
    "kind": "photograph",
    "topic": "Kadeş Antlaşması tableti",
    "context": "İstanbul Arkeoloji Müzelerindeki Kadeş tabletinin fotoğrafı; farklı antlaşma veya belge gibi kullanılmaz.",
    "contentKeys": [
      "legacy-10010",
      "legacy-10039",
      "legacy-10066",
      "legacy-10088",
      "social-hattusa",
      "humanities-isik-dozu",
      "humanities-doga-tarihi",
      "v45-museum-metal-fingerprints"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Treaty of Kadesh.jpg",
      "author": "Iocanus ( talk )",
      "source": "https://commons.wikimedia.org/wiki/File%3ATreaty_of_Kadesh.jpg",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "credit": "Kadeş Antlaşması tableti — Iocanus ( talk ) — CC BY 3.0",
      "usageTerms": "Ticari çoğaltma/dağıtım ve uyarlama serbesttir; eser/yazar, kaynak, lisans bağlantısı ve değişiklik bildirimi korunmalı; destek/onay izlenimi verilmemeli; ek kısıt konmamalıdır.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#kadesh"
    }
  },
  {
    "id": "folio",
    "url": "assets/licensed-v58/folio.jpg",
    "fit": "contain",
    "kind": "archival-reproduction",
    "topic": "Shakespeare First Folio, 1623",
    "context": "British Library koleksiyonundan 1623 First Folio’nun başlık sayfası. Shakespeare ve tiyatro tarihi için gerçek baskı; modern kitap kapağı değildir.",
    "contentKeys": [
      "legacy-10046",
      "legacy-10089",
      "legacy-10095",
      "humanities-tragedya",
      "humanities-eser-odunc",
      "humanities-dijitallestirme",
      "humanities-in-situ",
      "humanities-diorama",
      "humanities-ekomuze",
      "v53-muzecilik-provenans-karar-q1",
      "v53-edebiyat-anlatim-mesafesi-q1",
      "v56-edebiyat-t02-q1",
      "v56-muzecilik-t04-q1"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Title Page - Shakespeare First Folio (1623), title page - BL.jpg",
      "author": "Creator:Droeshout",
      "source": "https://commons.wikimedia.org/wiki/File%3ATitle_Page_-_Shakespeare_First_Folio_(1623)%2C_title_page_-_BL.jpg",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "credit": "Shakespeare First Folio, 1623 — Creator:Droeshout — CC0",
      "usageTerms": "Hak sahibinin CC0 beyanı; ticari çoğaltma/dağıtım/uyarlama mümkündür. Kaynak kredisi yine gösterilir.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#folio"
    }
  },
  {
    "id": "vermeer",
    "url": "assets/licensed-v58/vermeer.jpg",
    "fit": "contain",
    "kind": "artwork-reproduction",
    "topic": "Vermeer — İnci Küpeli Kız",
    "context": "Johannes Vermeer’in 1665 tarihli tablosunun kamu malı reprodüksiyonu. Yaşayan kişinin fotoğrafı veya başka sanatçının eseri diye sunulmaz.",
    "contentKeys": [
      "legacy-10090",
      "humanities-fresk",
      "humanities-vitray",
      "humanities-negatif-alan",
      "humanities-sfumato",
      "humanities-pointilizm",
      "humanities-tamamlayici-renk",
      "humanities-doygunluk",
      "humanities-otoportre",
      "humanities-provenans",
      "humanities-muzeografi",
      "humanities-dokunsal-kopya",
      "humanities-sesli-betimleme",
      "humanities-metadata",
      "humanities-acik-hava-muzesi",
      "humanities-somut-olmayan-miras",
      "v45-museum-dissociation",
      "v56-muzecilik-t02-q4",
      "v56-sanat-t02-q4",
      "v56-sanat-t03-q1",
      "v57-sanat-t03-q4",
      "v57-sanat-t04-q1",
      "v57-sanat-t04-q4"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Girl with a Pearl Earring.jpg",
      "author": "Johannes Vermeer",
      "source": "https://commons.wikimedia.org/wiki/File%3AGirl_with_a_Pearl_Earring.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "credit": "Vermeer — İnci Küpeli Kız — Johannes Vermeer — Public domain",
      "usageTerms": "Dosya sayfasındaki kamu malı gerekçesi incelendi; üçüncü taraf onayı/ortaklığı ima edilmez. PDM bir lisans hibesi değildir; kaynak dosyanın durumunu işaretler.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#vermeer"
    }
  },
  {
    "id": "aqueduct",
    "url": "assets/licensed-v58/aqueduct.jpg",
    "fit": "cover",
    "kind": "photograph",
    "topic": "Alba Fucens Roma su kemeri",
    "context": "Alba Fucens’teki antik Roma su kemerinin gerçek fotoğrafı; kemer ve kâgir taşıyıcı yapı için örnek. Osmanlı yapısı diye sunulmaz.",
    "contentKeys": [
      "legacy-10049",
      "legacy-10065",
      "social-roma-yollari",
      "social-roma-su-kemeri",
      "social-roma-senatosu",
      "humanities-besik-tonoz",
      "humanities-kilit-tasi",
      "v57-mimari-t01-q1"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Ancient Roman aqueduct (Alba Fucens).jpg",
      "author": "PaestumPaestum",
      "source": "https://commons.wikimedia.org/wiki/File%3AAncient_Roman_aqueduct_(Alba_Fucens).jpg",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "credit": "Alba Fucens Roma su kemeri — PaestumPaestum — CC BY 4.0",
      "usageTerms": "Ticari çoğaltma/dağıtım ve uyarlama serbesttir; eser/yazar, kaynak, lisans bağlantısı ve değişiklik bildirimi korunmalı; destek/onay izlenimi verilmemeli; ek kısıt konmamalıdır.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#aqueduct"
    }
  },
  {
    "id": "finches",
    "url": "assets/licensed-v58/finches.jpg",
    "fit": "contain",
    "kind": "archival-illustration",
    "topic": "Darwin ispinozları — John Gould çizimi",
    "context": "John Gould’un tarihî bilimsel kuş çizimi; yapay zekâ üretimi veya canlı kuş fotoğrafı değildir.",
    "contentKeys": [
      "legacy-10113",
      "v56-biyoloji-t03-q4",
      "v57-biyoloji-t01-q4"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Darwin's finches by Gould.jpg",
      "author": "John Gould (14.Sep.1804 - 3.Feb.1881)",
      "source": "https://commons.wikimedia.org/wiki/File%3ADarwin's_finches_by_Gould.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "credit": "Darwin ispinozları — John Gould çizimi — John Gould (14.Sep.1804 - 3.Feb.1881) — Public domain",
      "usageTerms": "Dosya sayfasındaki kamu malı gerekçesi incelendi; üçüncü taraf onayı/ortaklığı ima edilmez. PDM bir lisans hibesi değildir; kaynak dosyanın durumunu işaretler.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#finches"
    }
  },
  {
    "id": "magna",
    "url": "assets/licensed-v58/magna.jpg",
    "fit": "contain",
    "kind": "archival-reproduction",
    "topic": "Magna Carta, 1215 — British Library",
    "context": "British Library’nin CC0 koleksiyon görüntüsü: 1215 Magna Carta. Başka bir anayasa, Osmanlı belgesi veya modern sözleşme gibi gösterilmez.",
    "contentKeys": [
      "legacy-10042",
      "social-birincil-kaynak",
      "social-tarih-kaynak-elestirisi",
      "v56-tarih-t04-q1"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Magna Carta (1215) - BL Cotton MS Augustus II 106.jpg",
      "author": "1215 belgesi; dijital kaynak: British Library",
      "source": "https://commons.wikimedia.org/wiki/File%3AMagna_Carta_(1215)_-_BL_Cotton_MS_Augustus_II_106.jpg",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "credit": "Magna Carta, 1215 — British Library — 1215 belgesi; dijital kaynak: British Library — CC0",
      "usageTerms": "Hak sahibinin CC0 beyanı; ticari çoğaltma/dağıtım/uyarlama mümkündür. Kaynak kredisi yine gösterilir.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#magna"
    }
  },
  {
    "id": "sivas",
    "url": "assets/licensed-v58/sivas.jpg",
    "fit": "contain",
    "kind": "archival-photograph",
    "topic": "Sivas Kongresi, Eylül 1919",
    "context": "Eylül 1919 Sivas Kongresi arşiv fotoğrafı. Kaynak fotoğrafçının adını vermiyor; dosya sayfasındaki kamu malı gerekçesi envanterdedir.",
    "contentKeys": [
      "social-tbmm-acilisi",
      "social-sivas-kongresi",
      "v53-tarih-kongre-kararlari-karsilastirma-q1"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Sivas Congress September 1919.jpg",
      "author": "Unknown author Unknown author",
      "source": "https://commons.wikimedia.org/wiki/File%3ASivas_Congress_September_1919.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "credit": "Sivas Kongresi, Eylül 1919 — Unknown author Unknown author — Public domain",
      "usageTerms": "Dosya sayfasındaki kamu malı gerekçesi incelendi; üçüncü taraf onayı/ortaklığı ima edilmez. PDM bir lisans hibesi değildir; kaynak dosyanın durumunu işaretler.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#sivas"
    }
  },
  {
    "id": "constitution",
    "url": "assets/licensed-v58/constitution.jpg",
    "fit": "contain",
    "kind": "archival-reproduction",
    "topic": "Kanun-ı Esasi’nin ilk sayfası",
    "context": "1876 Osmanlı anayasasının ilk sayfası; kaynak Ahmed Kamil Matbaası baskısını belirtir. Güncel anayasa metni değildir.",
    "contentKeys": [
      "legacy-10063",
      "legacy-10091",
      "social-kanuniesasi",
      "humanities-koleksiyon-deposu",
      "humanities-eser-etiketi",
      "humanities-uv-filtre",
      "v45-museum-deaccessioning",
      "v45-museum-emergency-plan"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Kanun-i Esasi.jpg",
      "author": "Published by Ahmed Kamil Printing House, Istanbul ( Ottoman Turkish : Matbaa-ı Ahmed Kamil) ( Turkish : Ahmed Kamil Matbaası)",
      "source": "https://commons.wikimedia.org/wiki/File%3AKanun-i_Esasi.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "credit": "Kanun-ı Esasi’nin ilk sayfası — Published by Ahmed Kamil Printing House, Istanbul ( Ottoman Turkish : Matbaa-ı Ahmed Kamil) ( Turkish : Ahmed Kamil Matbaası) — Public domain",
      "usageTerms": "Dosya sayfasındaki kamu malı gerekçesi incelendi; üçüncü taraf onayı/ortaklığı ima edilmez. PDM bir lisans hibesi değildir; kaynak dosyanın durumunu işaretler.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#constitution"
    }
  },
  {
    "id": "parliament",
    "url": "assets/licensed-v58/parliament.jpg",
    "fit": "contain",
    "kind": "archival-illustration",
    "topic": "Osmanlı Meclisi, 1877 — The Graphic",
    "context": "The Graphic’in 7 Nisan 1877 sayısındaki tarihî meclis çizimi; fotoğraf değildir ve 1920 TBMM’sini göstermez.",
    "contentKeys": [
      "humanities-durum-raporu",
      "humanities-zararli-izleme",
      "humanities-eser-destegi",
      "v45-museum-padded-cart"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Ottoman Parliament 1877.jpg",
      "author": "The Graphic",
      "source": "https://commons.wikimedia.org/wiki/File%3AOttoman_Parliament_1877.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "credit": "Osmanlı Meclisi, 1877 — The Graphic — The Graphic — Public domain",
      "usageTerms": "Dosya sayfasındaki kamu malı gerekçesi incelendi; üçüncü taraf onayı/ortaklığı ima edilmez. PDM bir lisans hibesi değildir; kaynak dosyanın durumunu işaretler.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#parliament"
    }
  },
  {
    "id": "lausanne",
    "url": "assets/licensed-v58/lausanne.jpg",
    "fit": "contain",
    "kind": "archival-reproduction",
    "topic": "Lozan Antlaşması’nın 1923 Yunanca baskısı",
    "context": "Yunanistan Dışişleri Bakanlığının 1923 resmî baskısının sayfası. İmza töreninin fotoğrafı veya başka bir antlaşma değildir.",
    "contentKeys": [
      "legacy-10072"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Treaty of Lausanne 1923 (Greek).jpg",
      "author": "Ministry of Foreign Affairs of Greece // Υπουργείο Εξωτερικών της Ελλάδας",
      "source": "https://commons.wikimedia.org/wiki/File%3ATreaty_of_Lausanne_1923_(Greek).jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "credit": "Lozan Antlaşması’nın 1923 Yunanca baskısı — Ministry of Foreign Affairs of Greece // Υπουργείο Εξωτερικών της Ελλάδας — Public domain",
      "usageTerms": "Dosya sayfasındaki kamu malı gerekçesi incelendi; üçüncü taraf onayı/ortaklığı ima edilmez. PDM bir lisans hibesi değildir; kaynak dosyanın durumunu işaretler.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#lausanne"
    }
  },
  {
    "id": "alphabet",
    "url": "assets/licensed-v58/alphabet.jpg",
    "fit": "contain",
    "kind": "archival-photograph",
    "topic": "Atatürk’ün Kayseri’de yeni alfabeyi tanıtması, 1928",
    "context": "Cumhurbaşkanlığı koleksiyonundaki 20 Eylül 1928 Kayseri fotoğrafı. Eski alfabe belgesi veya Sivas Kongresi görüntüsü değildir.",
    "contentKeys": [
      "social-harf-devrimi"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Ataturk-September 20, 1928.jpg",
      "author": "Presidency of the Republic of Turkey",
      "source": "https://commons.wikimedia.org/wiki/File%3AAtaturk-September_20%2C_1928.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "credit": "Atatürk’ün Kayseri’de yeni alfabeyi tanıtması, 1928 — Presidency of the Republic of Turkey — Public domain",
      "usageTerms": "Dosya sayfasındaki kamu malı gerekçesi incelendi; üçüncü taraf onayı/ortaklığı ima edilmez. PDM bir lisans hibesi değildir; kaynak dosyanın durumunu işaretler.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#alphabet"
    }
  },
  {
    "id": "gutenberg",
    "url": "assets/licensed-v58/gutenberg.jpg",
    "fit": "contain",
    "kind": "archival-reproduction",
    "topic": "Gutenberg İncili — tarihî baskı sayfası",
    "context": "University of Texas at Austin Ransom Center taraması; Gutenberg baskısının gerçek sayfası, çağdaş kitap tasarımı değildir.",
    "contentKeys": [
      "social-gutenberg",
      "humanities-kurator",
      "humanities-replika",
      "humanities-etnografya",
      "v45-museum-location-update",
      "v53-muzecilik-zararli-verisi-q1"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Gutenberg Bible scan.jpg",
      "author": "Jerome (* ca 347, † 420) (script), Johannes Gutenberg (* ca. 1400, † 1468) (printing), various employees (decorations)",
      "source": "https://commons.wikimedia.org/wiki/File%3AGutenberg_Bible_scan.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "credit": "Gutenberg İncili — tarihî baskı sayfası — Jerome (* ca 347, † 420) (script), Johannes Gutenberg (* ca. 1400, † 1468) (printing), various employees (decorations) — Public domain",
      "usageTerms": "Dosya sayfasındaki kamu malı gerekçesi incelendi; üçüncü taraf onayı/ortaklığı ima edilmez. PDM bir lisans hibesi değildir; kaynak dosyanın durumunu işaretler.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#gutenberg"
    }
  },
  {
    "id": "wilson",
    "url": "assets/licensed-v58/wilson.jpg",
    "fit": "contain",
    "kind": "archival-reproduction",
    "topic": "Wilson’ın On Dört İlkesi — 1918 belge sayfası",
    "context": "Woodrow Wilson’ın 1918 On Dört İlkesi belgesinin sayfası; Marshall Planı veya Milletler Cemiyetinin üye listesi değildir.",
    "contentKeys": [
      "v57-tarih-t03-q1",
      "v57-tarih-t03-q4"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "01-08a.gif",
      "author": "Woodrow Wilson",
      "source": "https://commons.wikimedia.org/wiki/File%3A01-08a.gif",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "credit": "Wilson’ın On Dört İlkesi — 1918 belge sayfası — Woodrow Wilson — Public domain",
      "usageTerms": "Dosya sayfasındaki kamu malı gerekçesi incelendi; üçüncü taraf onayı/ortaklığı ima edilmez. PDM bir lisans hibesi değildir; kaynak dosyanın durumunu işaretler.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#wilson"
    }
  },
  {
    "id": "eiffel",
    "url": "assets/licensed-v58/eiffel.jpg",
    "fit": "cover",
    "kind": "photograph",
    "topic": "Eyfel Kulesi — gündüz fotoğrafı",
    "context": "Phivospharconides’in 30 Ağustos 2025 sabah çekimi. Tarihî kule gün ışığında gösterilir; modern gece ışık gösterisi veya yapay zekâ üretimi değildir.",
    "contentKeys": [
      "legacy-10022"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Eiffel tower in the morning.jpg",
      "author": "Phivospharconides",
      "source": "https://commons.wikimedia.org/wiki/File%3AEiffel_tower_in_the_morning.jpg",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "credit": "Eyfel Kulesi — gündüz fotoğrafı — Phivospharconides — CC0",
      "usageTerms": "Hak sahibinin CC0 beyanı; ticari çoğaltma/dağıtım/uyarlama mümkündür. Kaynak kredisi yine gösterilir.",
      "changes": "Kaynak sayfası ve dosya kaydı kontrol edildi; indirilen tam dosya/önizleme ve doğrulama türü ayrıca kayıtlıdır. Yön bilgisi uygulandı, oran korunarak görüntü envanterindeki boyuta küçültüldü ve JPEG kodlandı. Gündüz fotoğrafındaki fazla gökyüzü ve ön plan kırpıldı; kulenin görünür geometrisi değiştirilmedi. Akışta fotoğraf görünümü cover ise yalnız gösterim alanı orantılı kırpılır; tam dosya kaynak bağlantısından açılabilir.",
      "inventoryUrl": "/gorsel-lisanslari-v58.html#eiffel"
    }
  },
  {
    "id": "reuse-blue-marble",
    "url": "assets/licensed-v56/blue-marble.jpg",
    "fit": "contain",
    "topic": "Apollo 17'nin Dünya fotoğrafı",
    "context": "Apollo 17 mürettebatının 1972'de çektiği Dünya fotoğrafı; görselde görünen gezegen Dünya'dır, başka gezegen olarak kullanılmaz.",
    "contentKeys": [
      "legacy-10011",
      "legacy-10015",
      "legacy-10031",
      "legacy-10034",
      "legacy-10045",
      "legacy-10048",
      "legacy-10050",
      "legacy-10078",
      "legacy-10079",
      "legacy-10106",
      "science-astronomi-yildiz-paralaksi",
      "science-astronomi-ay-evreleri",
      "science-astronomi-gunes-tutulmasi",
      "science-astronomi-ay-tutulmasi",
      "science-astronomi-kutlecekim-kilidi",
      "science-astronomi-gelgit",
      "science-astronomi-efemeris-ekliptik",
      "science-astronomi-pulsar",
      "science-astronomi-yorungede-serbest-dusus",
      "social-meridyen",
      "social-yerel-saat",
      "social-enlem",
      "social-muson",
      "social-savan",
      "v56-astronomi-t02-q1",
      "v57-astronomi-t01-q1",
      "v57-astronomi-t01-q4"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Apollo 17'nin Dünya fotoğrafı",
      "author": "NASA / Apollo 17 mürettebatı",
      "source": "https://commons.wikimedia.org/wiki/File:The_Earth_seen_from_Apollo_17.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "credit": "Apollo 17'nin Dünya fotoğrafı — NASA / Apollo 17 mürettebatı / Wikimedia Commons — Public domain",
      "usageTerms": "ABD kamu malı statüsü ve NASA/JPL açık kullanım yönergeleri kapsamında ticari yayın içindeki öğretici/editoryal kullanım. Kaynak kredisi korunur; NASA/JPL/Caltech onayı veya ortaklığı ima edilmez. Logo/marka veya tanınabilir insan içeren tanıtım materyaline dönüştürülmez. Üçüncü taraf telif notu olmayan seçili dosyadır.",
      "changes": "Wikimedia tarafından oluşturulan 960 piksel genişlikte orantılı önizleme yerel olarak saklandı; Lessogro dosyada başka düzenleme yapmadı. Arayüzde görsel oranı korunarak ölçeklenir; bu eklemede kaynağın içeriğini değiştiren düzenleme yapılmadı.",
      "inventoryUrl": "/gorsel-lisanslari.html#blue-marble"
    }
  },
  {
    "id": "reuse-gobekli-tepe",
    "url": "assets/licensed-v56/gobekli-tepe.png",
    "fit": "contain",
    "topic": "Göbekli Tepe kazı alanı",
    "context": "Göbekli Tepe'nin gerçek kazı alanı; kaynak DAI / E. Kücük ve açık erişimli PLOS makalesidir.",
    "contentKeys": [
      "social-arkeoloji",
      "social-arkeolojik-katman",
      "social-neolitik-tarim",
      "humanities-arkeolojik-baglam",
      "v53-tarih-radyokarbon-kanit-siniri-q1"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Göbekli Tepe kazı alanı",
      "author": "German Archaeological Institute / E. Kücük",
      "source": "https://commons.wikimedia.org/wiki/File:The_archaeological_site_of_G%C3%B6bekli_Tepe_-_main_excavation_area.png",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "credit": "Göbekli Tepe kazı alanı — German Archaeological Institute / E. Kücük / Wikimedia Commons — CC BY 4.0",
      "usageTerms": "Ticari uygulamada ve videoda çoğaltma/dağıtım/uyarlama serbesttir. Eser/yazar, kaynak ve lisans bağlantısı korunmalı; değişiklik açıklanmalı; onay izlenimi verilmemeli; ek hukuki/teknolojik kısıtlama konmamalıdır.",
      "changes": "Wikimedia tarafından oluşturulan 960 piksel genişlikte orantılı önizleme yerel olarak saklandı; Lessogro dosyada başka düzenleme yapmadı. Arayüzde görsel oranı korunarak ölçeklenir; bu eklemede kaynağın içeriğini değiştiren düzenleme yapılmadı.",
      "inventoryUrl": "/gorsel-lisanslari.html#gobekli-tepe"
    }
  },
  {
    "id": "reuse-hagia-sophia",
    "url": "assets/licensed-v56/hagia-sophia.jpg",
    "fit": "contain",
    "topic": "Ayasofya iç mekânı",
    "context": "Ayasofya iç mekânının 2017 tarihli fotoğrafı; tarihî yapının gerçek mimari ayrıntılarını gösterir.",
    "contentKeys": [
      "legacy-10069",
      "humanities-pandantif"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Ayasofya iç mekânı",
      "author": "Laurens R. Krol",
      "source": "https://commons.wikimedia.org/wiki/File:2017-09-01_Turkey,_Istanbul_DSC_3511_DxO.jpg",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "credit": "Ayasofya iç mekânı — Laurens R. Krol / Wikimedia Commons — CC BY 4.0",
      "usageTerms": "Ticari uygulamada ve videoda çoğaltma/dağıtım/uyarlama serbesttir. Eser/yazar, kaynak ve lisans bağlantısı korunmalı; değişiklik açıklanmalı; onay izlenimi verilmemeli; ek hukuki/teknolojik kısıtlama konmamalıdır.",
      "changes": "Wikimedia tarafından oluşturulan 960 piksel genişlikte orantılı önizleme yerel olarak saklandı; Lessogro dosyada başka düzenleme yapmadı. Arayüzde görsel oranı korunarak ölçeklenir; bu eklemede kaynağın içeriğini değiştiren düzenleme yapılmadı.",
      "inventoryUrl": "/gorsel-lisanslari.html#hagia-sophia"
    }
  },
  {
    "id": "reuse-piano",
    "url": "assets/licensed-v56/piano.jpg",
    "fit": "contain",
    "topic": "Piyanonun yandan görünümü",
    "context": "Gerçek piyano fotoğrafı; klavye/ses aralığı konuları için bağlamdır, fotoğraftan akustik ölçüm sonucu çıkarılmaz.",
    "contentKeys": [
      "humanities-tini",
      "humanities-oktav",
      "humanities-yarim-ses",
      "humanities-pentatonik",
      "humanities-klavsen",
      "v45-music-enharmonic",
      "v53-muzik-armonik-spektrum-q1",
      "v57-muzik-t01-q1",
      "v57-muzik-t01-q4",
      "v57-muzik-t03-q1"
    ],
    "attribution": {
      "provider": "Wikimedia Commons",
      "title": "Piyanonun yandan görünümü",
      "author": "X490",
      "source": "https://commons.wikimedia.org/wiki/File:Side_view_of_a_Piano.jpg",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "credit": "Piyanonun yandan görünümü — X490 / Wikimedia Commons — CC BY 4.0",
      "usageTerms": "Ticari uygulamada ve videoda çoğaltma/dağıtım/uyarlama serbesttir. Eser/yazar, kaynak ve lisans bağlantısı korunmalı; değişiklik açıklanmalı; onay izlenimi verilmemeli; ek hukuki/teknolojik kısıtlama konmamalıdır.",
      "changes": "Wikimedia tarafından oluşturulan 960 piksel genişlikte orantılı önizleme yerel olarak saklandı; Lessogro dosyada başka düzenleme yapmadı. Arayüzde görsel oranı korunarak ölçeklenir; bu eklemede kaynağın içeriğini değiştiren düzenleme yapılmadı.",
      "inventoryUrl": "/gorsel-lisanslari.html#piano"
    }
  }
];
const facts=new Map(window.StudyBank.facts.map(f=>[f.key,f])),map=new Map();
for(const e of entries){Object.freeze(e.attribution);Object.freeze(e.contentKeys);Object.freeze(e);for(const key of e.contentKeys)map.set(key,e);}
function get(note){const key=String(note?.contentKey||note?.key||''),f=facts.get(key);if(!f || f.feedHidden===true || note?.id!==f.id || note?.course!==f.course || note?.text!==(f.feedCard?.text||f.text))return null;return map.get(key)||previous.get(note);}
function photo(note){const e=get(note);return e?{url:new URL(e.url,document.baseURI).href,originalUrl:new URL(e.url,document.baseURI).href,meta:e.attribution,fit:e.fit}:null;}
window.LessogroLicensedMedia=Object.freeze({get,photo,entries:Object.freeze([...previous.entries,...entries]),inventoryUrl:'/gorsel-lisanslari-v58.html'});
})();
