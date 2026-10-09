/* Lessogro v20: değişmeyen ders havuzu + kart başına açık konu ve doğrudan CDN eşlemesi.
   Bilinen görseller API aranmadan yüklenir. Diğerleri aynı konu üzerinden çözülür;
   harici kaynak gecikirse CSS ders teması kalır. Medya dosyası depolanmaz. */
const FACTS_VERSION = 12;

// bg/videoUrl, fit, attribution. Commons formatı korunur; Unsplash WebP destekler.
window.LessogroMediaExamples = {
  "legacy-10000": {
    "topic": "Kaime",
    "englishTitle": "Kaime",
    "reset": true
  },
  "legacy-10001": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Do%C4%9Fu_anadolu_b%C3%B6lgesi.jpg/960px-Do%C4%9Fu_anadolu_b%C3%B6lgesi.jpg",
    "file": "Doğu_anadolu_bölgesi.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Son kahraman",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Do%C4%9Fu_anadolu_b%C3%B6lgesi.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Doğu Anadolu Bölgesi",
    "englishTitle": "Eastern Anatolia Region",
    "reset": true
  },
  "legacy-10002": {
    "topic": "Türkiye genel seçimleri",
    "englishTitle": "Elections in Turkey",
    "reset": true
  },
  "legacy-10003": {
    "topic": "Ashmolean Müzesi",
    "englishTitle": "Ashmolean Museum",
    "reset": true
  },
  "legacy-10004": {
    "topic": "Taaşşuk-ı Talat ve Fitnat",
    "englishTitle": "Taaşşuk-ı Talat ve Fitnat",
    "reset": true
  },
  "legacy-10005": {
    "topic": "Klasik koşullanma",
    "englishTitle": "Classical conditioning",
    "reset": true
  },
  "legacy-10006": {
    "topic": "Kara delik",
    "englishTitle": "Black hole",
    "reset": true
  },
  "legacy-10007": {
    "topic": "İnsan DNA'sı",
    "englishTitle": "Human genome",
    "reset": true
  },
  "legacy-10008": {
    "topic": "Mona Lisa",
    "file": "Mona Lisa, by Leonardo da Vinci, from C2RMF retouched.jpg",
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/960px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Leonardo da Vinci · C2RMF",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Mona%20Lisa%2C%20by%20Leonardo%20da%20Vinci%2C%20from%20C2RMF%20retouched.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "englishTitle": "Mona Lisa",
    "reset": true
  },
  "legacy-10009": {
    "topic": "Sokrates ve kaynakları",
    "englishTitle": "Socrates",
    "reset": true
  },
  "legacy-10010": {
    "topic": "Kadeş Antlaşması",
    "englishTitle": "Egyptian–Hittite peace treaty",
    "reset": true
  },
  "legacy-10011": {
    "topic": "Mariana Çukuru",
    "file": "Mariana_trench.png",
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Mariana_trench.png/960px-Mariana_trench.png",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "astrobob",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Mariana_trench.png",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    "englishTitle": "Mariana Trench",
    "reset": true
  },
  "legacy-10012": {
    "topic": "Işık hızı",
    "englishTitle": "Speed of light",
    "reset": true
  },
  "legacy-10013": {
    "topic": "Buzun yoğunluğu",
    "englishTitle": "Ice",
    "reset": true
  },
  "legacy-10014": {
    "topic": "Ahtapot",
    "englishTitle": "Octopus",
    "reset": true
  },
  "legacy-10015": {
    "topic": "Uranüs'ün dönme ekseni",
    "englishTitle": "Uranus",
    "reset": true
  },
  "legacy-10016": {
    "topic": "Sıfır ve Brahmagupta",
    "englishTitle": "Brahmagupta",
    "reset": true
  },
  "legacy-10017": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Cervantes_J%C3%A1uregui.jpg/960px-Cervantes_J%C3%A1uregui.jpg",
    "file": "Cervantes_Jáuregui.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Cervantes_J%C3%A1uregui.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Don Kişot ve Cervantes",
    "englishTitle": "Don Quixote",
    "reset": true
  },
  "legacy-10018": {
    "topic": "Mandela etkisi",
    "englishTitle": "False memory",
    "reset": true
  },
  "legacy-10019": {
    "topic": "Masseter kası",
    "englishTitle": "Masseter muscle",
    "reset": true
  },
  "legacy-10020": {
    "topic": "Beethoven'ın 9. Senfonisi",
    "englishTitle": "Symphony No. 9 (Beethoven)",
    "reset": true
  },
  "legacy-10021": {
    "topic": "Mısır piramitleri",
    "englishTitle": "Egyptian pyramids",
    "reset": true
  },
  "legacy-10022": {
    "topic": "Eiffel Kulesi",
    "englishTitle": "Eiffel Tower",
    "reset": true
  },
  "legacy-10023": {
    "topic": "René Descartes",
    "englishTitle": "René Descartes",
    "reset": true
  },
  "legacy-10024": {
    "topic": "İnsan iskeleti",
    "englishTitle": "Human skeleton",
    "reset": true
  },
  "legacy-10025": {
    "topic": "Lut Gölü",
    "englishTitle": "Dead Sea",
    "reset": true
  },
  "legacy-10026": {
    "topic": "Güneş'te enerji aktarımı",
    "englishTitle": "Sun",
    "reset": true
  },
  "legacy-10027": {
    "topic": "Eylül romanı",
    "englishTitle": "September (novel)",
    "reset": true
  },
  "legacy-10028": {
    "topic": "Vincent van Gogh",
    "englishTitle": "Vincent van Gogh",
    "reset": true
  },
  "legacy-10029": {
    "topic": "Zeigarnik etkisi",
    "englishTitle": "Zeigarnik effect",
    "reset": true
  },
  "legacy-10030": {
    "topic": "Sakarya Meydan Muharebesi",
    "englishTitle": "Battle of the Sakarya",
    "reset": true
  },
  "legacy-10031": {
    "topic": "Ay'ın uzaklaşması",
    "englishTitle": "Lunar distance",
    "reset": true
  },
  "legacy-10032": {
    "topic": "Beynin enerji tüketimi",
    "englishTitle": "Human brain",
    "reset": true
  },
  "legacy-10033": {
    "topic": "Elmas ve grafit",
    "englishTitle": "Allotropes of carbon",
    "reset": true
  },
  "legacy-10034": {
    "topic": "Amazon Yağmur Ormanları",
    "englishTitle": "Amazon rainforest",
    "reset": true
  },
  "legacy-10035": {
    "topic": "Dunning-Kruger etkisi",
    "englishTitle": "Dunning–Kruger effect",
    "reset": true
  },
  "legacy-10036": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/G%C3%B6bekli_Tepe%2C_Urfa.jpg/960px-G%C3%B6bekli_Tepe%2C_Urfa.jpg",
    "file": "Göbekli_Tepe,_Urfa.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Teomancimit",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:G%C3%B6bekli_Tepe%2C_Urfa.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "topic": "Göbeklitepe",
    "englishTitle": "Göbekli Tepe",
    "reset": true
  },
  "legacy-10037": {
    "topic": "Küçük Prens",
    "englishTitle": "The Little Prince",
    "reset": true
  },
  "legacy-10038": {
    "topic": "Ada Lovelace",
    "englishTitle": "Ada Lovelace",
    "reset": true
  },
  "legacy-10039": {
    "topic": "Louvre Piramidi",
    "englishTitle": "Louvre Pyramid",
    "reset": true
  },
  "legacy-10040": {
    "topic": "Plasebo etkisi",
    "englishTitle": "Placebo",
    "reset": true
  },
  "legacy-10041": {
    "topic": "Kuantum dolanıklık",
    "englishTitle": "Quantum entanglement",
    "reset": true
  },
  "legacy-10042": {
    "topic": "Magna Carta",
    "englishTitle": "Magna Carta",
    "reset": true
  },
  "legacy-10043": {
    "topic": "Bukalemun",
    "englishTitle": "Chameleon",
    "reset": true
  },
  "legacy-10044": {
    "topic": "Michelangelo'nun Davut heykeli",
    "englishTitle": "David (Michelangelo)",
    "reset": true
  },
  "legacy-10045": {
    "topic": "Atacama Çölü",
    "englishTitle": "Atacama Desert",
    "reset": true
  },
  "legacy-10046": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Shakespeare.jpg/960px-Shakespeare.jpg",
    "file": "Shakespeare.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Attributed to John Taylor (1781–1864) Description British publisher and bookseller",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Shakespeare.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "William Shakespeare",
    "englishTitle": "William Shakespeare",
    "reset": true
  },
  "legacy-10047": {
    "topic": "Bilişsel çelişki",
    "englishTitle": "Cognitive dissonance",
    "reset": true
  },
  "legacy-10048": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Jupiter_OPAL_2024.png/960px-Jupiter_OPAL_2024.png",
    "file": "Jupiter_OPAL_2024.png",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "NASA/STSCI (S.T.A.R.S)",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Jupiter_OPAL_2024.png",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Jüpiter'in Büyük Kırmızı Lekesi",
    "englishTitle": "Great Red Spot",
    "reset": true
  },
  "legacy-10049": {
    "topic": "Konstantinopolis'in kuruluşu",
    "englishTitle": "Constantinople",
    "reset": true
  },
  "legacy-10050": {
    "topic": "Nil Nehri",
    "englishTitle": "Nile",
    "reset": true
  },
  "legacy-10051": {
    "topic": "Sesin sudaki hızı",
    "englishTitle": "Speed of sound",
    "reset": true
  },
  "legacy-10052": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/DIMendeleevCab.jpg/960px-DIMendeleevCab.jpg",
    "file": "DIMendeleevCab.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:DIMendeleevCab.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Mendeleyev ve periyodik tablo",
    "englishTitle": "Dmitri Mendeleev",
    "reset": true
  },
  "legacy-10053": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Greek_lc_pi_icon.svg/960px-Greek_lc_pi_icon.svg.png",
    "file": "Greek_lc_pi_icon.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Mrmw",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Greek_lc_pi_icon.svg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Pi sayısının irrasyonelliği",
    "englishTitle": "Pi",
    "reset": true
  },
  "legacy-10054": {
    "topic": "İnsan derisi",
    "englishTitle": "Human skin",
    "reset": true
  },
  "legacy-10055": {
    "topic": "Olympus Mons",
    "englishTitle": "Olympus Mons",
    "reset": true
  },
  "legacy-10056": {
    "topic": "Aralıklı tekrar",
    "englishTitle": "Spaced repetition",
    "reset": true
  },
  "legacy-10057": {
    "topic": "Karabibik",
    "englishTitle": "Karabibik",
    "reset": true
  },
  "legacy-10058": {
    "topic": "Edvard Munch'ın Çığlık eseri",
    "englishTitle": "The Scream",
    "reset": true
  },
  "legacy-10059": {
    "topic": "Platon'un Mağara alegorisi",
    "englishTitle": "Allegory of the cave",
    "reset": true
  },
  "legacy-10060": {
    "topic": "Kalp atışları",
    "englishTitle": "Heart",
    "reset": true
  },
  "legacy-10061": {
    "topic": "Piyano mekanizması",
    "englishTitle": "Piano",
    "reset": true
  },
  "legacy-10062": {
    "topic": "Seçme hakkı",
    "englishTitle": "Suffrage",
    "reset": true
  },
  "legacy-10063": {
    "topic": "Müze-i Hümayun",
    "englishTitle": "Istanbul Archaeology Museums",
    "reset": true
  },
  "legacy-10064": {
    "topic": "ARPANET'in ilk mesajı",
    "englishTitle": "ARPANET",
    "reset": true
  },
  "legacy-10065": {
    "topic": "Gotik mimari",
    "englishTitle": "Gothic architecture",
    "reset": true
  },
  "legacy-10066": {
    "topic": "Sümer çivi yazısı",
    "englishTitle": "Cuneiform",
    "reset": true
  },
  "legacy-10067": {
    "topic": "Arılarda haplodiploidi",
    "englishTitle": "Haplodiploidy",
    "reset": true
  },
  "legacy-10068": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Melatonin.svg/960px-Melatonin.svg.png",
    "file": "Melatonin.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Lukáš Mižoch",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Melatonin.svg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Melatonin ve ışık",
    "englishTitle": "Melatonin",
    "reset": true
  },
  "legacy-10069": {
    "topic": "Malazgirt Meydan Muharebesi",
    "englishTitle": "Battle of Manzikert",
    "reset": true
  },
  "legacy-10070": {
    "topic": "İstanbul'un fethi",
    "englishTitle": "Fall of Constantinople",
    "reset": true
  },
  "legacy-10071": {
    "topic": "Fransız İhtilali",
    "englishTitle": "French Revolution",
    "reset": true
  },
  "legacy-10072": {
    "topic": "Lozan Antlaşması",
    "englishTitle": "Treaty of Lausanne",
    "reset": true
  },
  "legacy-10073": {
    "topic": "Osman Bey",
    "englishTitle": "Osman I",
    "reset": true
  },
  "legacy-10074": {
    "topic": "Mustafa Kemal'in Samsun'a çıkışı",
    "englishTitle": "Mustafa Kemal's landing at Samsun",
    "reset": true
  },
  "legacy-10075": {
    "topic": "Çanakkale Kara Savaşları",
    "englishTitle": "Gallipoli campaign",
    "reset": true
  },
  "legacy-10076": {
    "topic": "Ağrı Dağı",
    "englishTitle": "Mount Ararat",
    "reset": true
  },
  "legacy-10077": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/K%C4%B1z%C4%B1l%C4%B1rmak_Sivas.jpg/960px-K%C4%B1z%C4%B1l%C4%B1rmak_Sivas.jpg",
    "file": "Kızılırmak_Sivas.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Hey  Türkiye",
      "license": "CC BY-SA 2.0",
      "source": "https://commons.wikimedia.org/wiki/File:K%C4%B1z%C4%B1l%C4%B1rmak_Sivas.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
    },
    "topic": "Kızılırmak",
    "englishTitle": "Kızılırmak",
    "reset": true
  },
  "legacy-10078": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Pacific_Ocean_laea_relief_location_map.jpg/960px-Pacific_Ocean_laea_relief_location_map.jpg",
    "file": "Pacific_Ocean_laea_relief_location_map.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Uwe Dedering",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Pacific_Ocean_laea_relief_location_map.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "topic": "Pasifik Okyanusu",
    "englishTitle": "Pacific Ocean",
    "reset": true
  },
  "legacy-10079": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/World_map_with_equator.svg/960px-World_map_with_equator.svg.png",
    "file": "World_map_with_equator.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Thesevenseas",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:World_map_with_equator.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "topic": "Ekvator çizgisi",
    "englishTitle": "Equator",
    "reset": true
  },
  "legacy-10080": {
    "topic": "And Dağları",
    "englishTitle": "Andes",
    "reset": true
  },
  "legacy-10081": {
    "topic": "Van Gölü",
    "englishTitle": "Lake Van",
    "reset": true
  },
  "legacy-10082": {
    "topic": "Türkiye Cumhuriyeti'nin ilanı",
    "englishTitle": "Proclamation of the Republic of Turkey",
    "reset": true
  },
  "legacy-10083": {
    "topic": "Türkiye'de Cumhurbaşkanlığı",
    "englishTitle": "President of Turkey",
    "reset": true
  },
  "legacy-10084": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Seal_of_the_Turkish_Parliament_%28T%C3%BCrkiye_B%C3%BCy%C3%BCk_Millet_Meclisi%29.svg/960px-Seal_of_the_Turkish_Parliament_%28T%C3%BCrkiye_B%C3%BCy%C3%BCk_Millet_Meclisi%29.svg.png",
    "file": "Seal_of_the_Turkish_Parliament_(Türkiye_Büyük_Millet_Meclisi).svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Juris Tiltins",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Seal_of_the_Turkish_Parliament_(T%C3%BCrkiye_B%C3%BCy%C3%BCk_Millet_Meclisi).svg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Türkiye Büyük Millet Meclisi",
    "englishTitle": "Grand National Assembly of Turkey",
    "reset": true
  },
  "legacy-10085": {
    "topic": "Danıştay",
    "englishTitle": "Council of State (Turkey)",
    "reset": true
  },
  "legacy-10086": {
    "topic": "Milletvekili seçimleri",
    "englishTitle": "Elections in Turkey",
    "reset": true
  },
  "legacy-10087": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Topkap%C4%B1_-_01.jpg/960px-Topkap%C4%B1_-_01.jpg",
    "file": "Topkapı_-_01.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Carlos Delgado",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Topkap%C4%B1_-_01.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "topic": "Topkapı Sarayı",
    "englishTitle": "Topkapı Palace",
    "reset": true
  },
  "legacy-10088": {
    "topic": "Uluslararası Müzeler Konseyi",
    "englishTitle": "International Council of Museums",
    "reset": true
  },
  "legacy-10089": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Louvre_Museum_icon_1.svg/960px-Louvre_Museum_icon_1.svg.png",
    "file": "Louvre_Museum_icon_1.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Paris 16",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Louvre_Museum_icon_1.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "topic": "Louvre Müzesi",
    "englishTitle": "Louvre",
    "reset": true
  },
  "legacy-10090": {
    "topic": "Müzede önleyici koruma",
    "englishTitle": "Preventive conservation",
    "reset": true
  },
  "legacy-10091": {
    "topic": "Müze envanteri",
    "englishTitle": "Collections management",
    "reset": true
  },
  "legacy-10092": {
    "topic": "Gazel",
    "englishTitle": "Ghazal",
    "reset": true
  },
  "legacy-10093": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Karaman_Yunus_Emre_monument_4725.jpg/960px-Karaman_Yunus_Emre_monument_4725.jpg",
    "file": "Karaman_Yunus_Emre_monument_4725.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Dosseman",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Karaman_Yunus_Emre_monument_4725.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "topic": "Yunus Emre",
    "englishTitle": "Yunus Emre",
    "reset": true
  },
  "legacy-10094": {
    "topic": "Orhun Yazıtları",
    "englishTitle": "Orkhon inscriptions",
    "reset": true
  },
  "legacy-10095": {
    "topic": "Vatan yahut Silistre",
    "englishTitle": "Vatan yahut Silistre",
    "reset": true
  },
  "legacy-10096": {
    "topic": "Sefiller",
    "englishTitle": "Les Misérables",
    "reset": true
  },
  "legacy-10097": {
    "topic": "Çalıkuşu",
    "englishTitle": "Çalıkuşu",
    "reset": true
  },
  "legacy-10098": {
    "topic": "Freud ve psikanaliz",
    "englishTitle": "Sigmund Freud",
    "reset": true
  },
  "legacy-10099": {
    "topic": "Maslow'un ihtiyaçlar hiyerarşisi",
    "englishTitle": "Maslow's hierarchy of needs",
    "reset": true
  },
  "legacy-10100": {
    "topic": "Piaget'nin bilişsel gelişim kuramı",
    "englishTitle": "Piaget's theory of cognitive development",
    "reset": true
  },
  "legacy-10101": {
    "topic": "Skinner ve edimsel koşullanma",
    "englishTitle": "Operant conditioning",
    "reset": true,
    "bg": "https://upload.wikimedia.org/wikipedia/commons/3/3f/B.F._Skinner_at_Harvard_circa_1950.jpg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons", "author": "Silly rabbit", "license": "CC BY 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:B.F._Skinner_at_Harvard_circa_1950.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/"
    }
  },
  "legacy-10102": {
    "topic": "Stroop etkisi",
    "englishTitle": "Stroop effect",
    "reset": true
  },
  "legacy-10103": {
    "topic": "Milgram deneyi",
    "englishTitle": "Milgram experiment",
    "reset": true
  },
  "legacy-10104": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/PIA23791-Venus-RealAndEnhancedContrastViews-20200608_%28cropped%29.jpg/960px-PIA23791-Venus-RealAndEnhancedContrastViews-20200608_%28cropped%29.jpg",
    "file": "PIA23791-Venus-RealAndEnhancedContrastViews-20200608_(cropped).jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "NASA/JPL-Caltech",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:PIA23791-Venus-RealAndEnhancedContrastViews-20200608_(cropped).jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Venüs",
    "englishTitle": "Venus",
    "reset": true
  },
  "legacy-10105": {
    "topic": "Samanyolu",
    "englishTitle": "Milky Way",
    "reset": true
  },
  "legacy-10106": {
    "topic": "Güneş ışığının Dünya'ya ulaşması",
    "englishTitle": "Sunlight",
    "reset": true
  },
  "legacy-10107": {
    "topic": "Mars'ın yüzeyi",
    "englishTitle": "Mars",
    "reset": true
  },
  "legacy-10108": {
    "topic": "Satürn'ün halkaları",
    "englishTitle": "Rings of Saturn",
    "reset": true
  },
  "legacy-10109": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Carbon-dioxide-2D-dimensions.svg/960px-Carbon-dioxide-2D-dimensions.svg.png",
    "file": "Carbon-dioxide-2D-dimensions.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Alessio Damato",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Carbon-dioxide-2D-dimensions.svg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Fotosentez",
    "englishTitle": "Photosynthesis",
    "reset": true
  },
  "legacy-10110": {
    "topic": "Mitokondri",
    "englishTitle": "Mitochondrion",
    "reset": true
  },
  "legacy-10111": {
    "topic": "DNA'nın çift sarmal yapısı",
    "file": "DNA Structure+Key+Labelled.pn NoBB.png",
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/DNA_Structure%2BKey%2BLabelled.pn_NoBB.png/960px-DNA_Structure%2BKey%2BLabelled.pn_NoBB.png",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Zephyris",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:DNA%20Structure%2BKey%2BLabelled.pn%20NoBB.png",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    },
    "englishTitle": "DNA",
    "reset": true
  },
  "legacy-10112": {
    "topic": "Eritrosit naklinde kan grupları",
    "englishTitle": "Blood type",
    "reset": true
  },
  "legacy-10113": {
    "topic": "Darwin ve doğal seçilim",
    "englishTitle": "Charles Darwin",
    "reset": true
  },
  "legacy-10114": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/NCI_peas_in_pod.jpg/960px-NCI_peas_in_pod.jpg",
    "file": "NCI_peas_in_pod.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Renee Comet (photographer)",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:NCI_peas_in_pod.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Mendel'in bezelye deneyleri",
    "englishTitle": "Gregor Mendel",
    "reset": true
  },
  "legacy-10115": {
    "topic": "Son Akşam Yemeği",
    "englishTitle": "The Last Supper (Leonardo)",
    "reset": true
  },
  "legacy-10116": {
    "topic": "Picasso ve Kübizm",
    "englishTitle": "Pablo Picasso",
    "reset": true
  },
  "legacy-10117": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Claude_Monet%2C_Impression%2C_soleil_levant.jpg/960px-Claude_Monet%2C_Impression%2C_soleil_levant.jpg",
    "file": "Claude_Monet,_Impression,_soleil_levant.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Claude Monet (1840–1926)",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Claude_Monet%2C_Impression%2C_soleil_levant.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Monet'nin İzlenim Gün Doğumu eseri",
    "englishTitle": "Impression, Sunrise",
    "reset": true
  },
  "legacy-10118": {
    "topic": "Rönesans",
    "englishTitle": "Renaissance",
    "reset": true
  },
  "legacy-10119": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/London_Dali_Exhibition.jpg/960px-London_Dali_Exhibition.jpg",
    "file": "London_Dali_Exhibition.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Marion Golsteijn",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:London_Dali_Exhibition.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
    },
    "topic": "Salvador Dalí ve Sürrealizm",
    "englishTitle": "Salvador Dalí",
    "reset": true
  },
  "legacy-10120": {
    "topic": "Aristoteles ve Büyük İskender",
    "englishTitle": "Aristotle",
    "reset": true
  },
  "legacy-10121": {
    "topic": "Kant'ın bilgi kuramı",
    "englishTitle": "Immanuel Kant",
    "reset": true
  },
  "legacy-10122": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Illustrerad_Verldshistoria_band_I_Ill_107.jpg/960px-Illustrerad_Verldshistoria_band_I_Ill_107.jpg",
    "file": "Illustrerad_Verldshistoria_band_I_Ill_107.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Wilhelm Meyer (1844–1944)",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Illustrerad_Verldshistoria_band_I_Ill_107.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Thales",
    "englishTitle": "Thales of Miletus",
    "reset": true
  },
  "legacy-10123": {
    "topic": "Sokrates'in ebelik yöntemi",
    "englishTitle": "Socratic method",
    "reset": true
  },
  "legacy-10124": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Nietzsche187a.jpg/960px-Nietzsche187a.jpg",
    "file": "Nietzsche187a.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Friedrich Hermann Hartmann (1822–1902) Alternative names Friedrich Hartmann",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Nietzsche187a.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Nietzsche",
    "englishTitle": "Friedrich Nietzsche",
    "reset": true
  },
  "legacy-10125": {
    "topic": "Newton'un eylemsizlik ilkesi",
    "englishTitle": "Inertia",
    "reset": true
  },
  "legacy-10126": {
    "topic": "Elektrik akımı",
    "englishTitle": "Electric current",
    "reset": true
  },
  "legacy-10127": {
    "topic": "Sesin yayılması",
    "englishTitle": "Sound",
    "reset": true
  },
  "legacy-10128": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Albert_Einstein_Head_cleaned.jpg/960px-Albert_Einstein_Head_cleaned.jpg",
    "file": "Albert_Einstein_Head_cleaned.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Oren Jack Turner (1889–1968) Alternative names Oren Jack Turner Sr.; Orren Jack Turner Sr.; Orren Jack Turner",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Albert_Einstein_Head_cleaned.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Einstein ve kütle-enerji eşdeğerliği",
    "englishTitle": "Albert Einstein",
    "reset": true
  },
  "legacy-10129": {
    "topic": "Kelvin sıcaklık ölçeği",
    "englishTitle": "Kelvin",
    "reset": true
  },
  "legacy-10130": {
    "topic": "Işığın kırılması",
    "englishTitle": "Refraction",
    "reset": true
  },
  "legacy-10131": {
    "topic": "Hidrojen",
    "englishTitle": "Hydrogen",
    "reset": true
  },
  "legacy-10132": {
    "topic": "pH ve nötr çözelti",
    "englishTitle": "PH",
    "reset": true
  },
  "legacy-10133": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Selpologne.jpg/960px-Selpologne.jpg",
    "file": "Selpologne.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Didier Descouens",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Selpologne.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "topic": "Sodyum klorür",
    "englishTitle": "Sodium chloride",
    "reset": true
  },
  "legacy-10134": {
    "topic": "Altın ve gümüş",
    "englishTitle": "Gold",
    "reset": true
  },
  "legacy-10135": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Stacheldraht_93.jpg/960px-Stacheldraht_93.jpg",
    "file": "Stacheldraht_93.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Waugsberg",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Stacheldraht_93.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
    },
    "topic": "Demirin paslanması",
    "englishTitle": "Rust",
    "reset": true
  },
  "legacy-10136": {
    "topic": "Süblimleşme",
    "englishTitle": "Sublimation (phase transition)",
    "reset": true
  },
  "legacy-10137": {
    "topic": "Pisagor teoremi",
    "englishTitle": "Pythagorean theorem",
    "reset": true
  },
  "legacy-10138": {
    "topic": "Pi ve çember",
    "englishTitle": "Pi",
    "reset": true
  },
  "legacy-10139": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Primes-vs-composites.svg/960px-Primes-vs-composites.svg.png",
    "file": "Primes-vs-composites.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "David Eppstein",
      "license": "CC0",
      "source": "https://commons.wikimedia.org/wiki/File:Primes-vs-composites.svg",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    "topic": "Asal sayılar",
    "englishTitle": "Prime number",
    "reset": true
  },
  "legacy-10140": {
    "topic": "Üçgenin iç açıları",
    "englishTitle": "Triangle",
    "reset": true
  },
  "legacy-10141": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Leonardo_da_Pisa.jpg/960px-Leonardo_da_Pisa.jpg",
    "file": "Leonardo_da_Pisa.jpg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Hans-Peter Postel",
      "license": "CC BY 2.5",
      "source": "https://commons.wikimedia.org/wiki/File:Leonardo_da_Pisa.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.5"
    },
    "topic": "Fibonacci dizisi",
    "englishTitle": "Fibonacci sequence",
    "reset": true
  },
  "legacy-10142": {
    "topic": "Üslü sayılar",
    "englishTitle": "Exponentiation",
    "reset": true
  },
  "legacy-10143": {
    "topic": "Uyluk kemiği",
    "englishTitle": "Femur",
    "reset": true
  },
  "legacy-10144": {
    "topic": "Trombosit",
    "englishTitle": "Platelet",
    "reset": true
  },
  "legacy-10145": {
    "topic": "Kalbin odacıkları",
    "englishTitle": "Heart",
    "reset": true
  },
  "legacy-10146": {
    "topic": "Fleming ve penisilin",
    "englishTitle": "Alexander Fleming",
    "reset": true
  },
  "legacy-10147": {
    "topic": "Pankreas ve insülin",
    "englishTitle": "Pancreas",
    "reset": true
  },
  "legacy-10148": {
    "topic": "Jenner ve çiçek aşısı",
    "englishTitle": "Edward Jenner",
    "reset": true
  },
  "legacy-10149": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Wolfgang-amadeus-mozart_1.jpg/960px-Wolfgang-amadeus-mozart_1.jpg",
    "file": "Wolfgang-amadeus-mozart_1.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Barbara Krafft (1764–1825)",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Wolfgang-amadeus-mozart_1.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Wolfgang Amadeus Mozart",
    "englishTitle": "Wolfgang Amadeus Mozart",
    "reset": true
  },
  "legacy-10150": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Vivaldi.jpg/960px-Vivaldi.jpg",
    "file": "Vivaldi.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Vivaldi.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Vivaldi ve Dört Mevsim",
    "englishTitle": "Antonio Vivaldi",
    "reset": true
  },
  "legacy-10151": {
    "topic": "Yaylı çalgılar",
    "englishTitle": "Bowed string instrument",
    "reset": true
  },
  "legacy-10152": {
    "topic": "Müzikte gürlük",
    "englishTitle": "Dynamics (music)",
    "reset": true
  },
  "legacy-10153": {
    "topic": "Bağlama",
    "englishTitle": "Bağlama",
    "reset": true
  },
  "legacy-10154": {
    "topic": "Selimiye Camii",
    "englishTitle": "Selimiye Mosque, Edirne",
    "reset": true
  },
  "legacy-10155": {
    "topic": "Ayasofya",
    "englishTitle": "Hagia Sophia",
    "reset": true
  },
  "legacy-10156": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Italy_-_Pisa.jpg/960px-Italy_-_Pisa.jpg",
    "file": "Italy_-_Pisa.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "© Arne Müseler Arne Müseler",
      "license": "CC BY-SA 3.0 de",
      "source": "https://commons.wikimedia.org/wiki/File:Italy_-_Pisa.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en"
    },
    "topic": "Pisa Kulesi",
    "englishTitle": "Leaning Tower of Pisa",
    "reset": true
  },
  "legacy-10157": {
    "topic": "Çin Seddi",
    "englishTitle": "Great Wall of China",
    "reset": true
  },
  "legacy-10158": {
    "topic": "Barok mimari",
    "englishTitle": "Baroque architecture",
    "reset": true
  },
  "legacy-10159": {
    "topic": "World Wide Web",
    "englishTitle": "World Wide Web",
    "reset": true
  },
  "legacy-10160": {
    "topic": "İşlemci",
    "englishTitle": "Central processing unit",
    "reset": true
  },
  "legacy-10161": {
    "topic": "Ağ paketleri",
    "englishTitle": "Network packet",
    "reset": true
  },
  "legacy-10162": {
    "topic": "HTTPS",
    "englishTitle": "HTTPS",
    "reset": true
  },
  "legacy-10163": {
    "topic": "Makine öğrenmesi",
    "englishTitle": "Machine learning",
    "reset": true
  },
  "legacy-10164": {
    "topic": "Bayt",
    "englishTitle": "Byte",
    "reset": true
  },
  "science-astronomi-isik-yili": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/1e15m_comparison_light_year_month_comet_1910a1.png/960px-1e15m_comparison_light_year_month_comet_1910a1.png",
    "file": "1e15m_comparison_light_year_month_comet_1910a1.png",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Paul Stansifer , and 84user (see \"source\")",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:1e15m_comparison_light_year_month_comet_1910a1.png",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
    },
    "topic": "Işık yılı",
    "englishTitle": "Light-year"
  },
  "science-astronomi-yildiz-paralaksi": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Stellarparallax_parsec1_tr.svg/960px-Stellarparallax_parsec1_tr.svg.png",
    "file": "Stellarparallax_parsec1_tr.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Stellarparallax_parsec1_tr.svg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Yıldız paralaksı",
    "englishTitle": "Stellar parallax"
  },
  "science-astronomi-gunes-tutulmasi": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Solar_eclipse_1999_4.jpg/960px-Solar_eclipse_1999_4.jpg",
    "file": "Solar_eclipse_1999_4.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Luc Viatour",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Solar_eclipse_1999_4.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
    },
    "topic": "Güneş tutulması",
    "englishTitle": "Solar eclipse"
  },
  "science-astronomi-titan-atmosfer": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Titan-Complex_%27Anti-greenhouse%27.jpg/960px-Titan-Complex_%27Anti-greenhouse%27.jpg",
    "file": "Titan-Complex_'Anti-greenhouse'.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Titan-Complex_'Anti-greenhouse'.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Titan'ın atmosferi",
    "englishTitle": "Atmosphere of Titan"
  },
  "science-astronomi-notron-yildizi": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Moving_heart_of_the_Crab_Nebula.jpg/960px-Moving_heart_of_the_Crab_Nebula.jpg",
    "file": "Moving_heart_of_the_Crab_Nebula.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "NASA, ESA",
      "license": "CC BY 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Moving_heart_of_the_Crab_Nebula.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
    },
    "topic": "Nötron yıldızı",
    "englishTitle": "Neutron star"
  },
  "science-astronomi-pulsar": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/PIA18848-PSRB1509-58-ChandraXRay-WiseIR-20141023.jpg/960px-PIA18848-PSRB1509-58-ChandraXRay-WiseIR-20141023.jpg",
    "file": "PIA18848-PSRB1509-58-ChandraXRay-WiseIR-20141023.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "NASA/CXC/SAO (X-Ray); NASA/JPL-Caltech (Infrared)",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:PIA18848-PSRB1509-58-ChandraXRay-WiseIR-20141023.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Pulsar",
    "englishTitle": "Pulsar"
  },
  "science-astronomi-bulutsu": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Fairy_of_Eagle_Nebula.jpg/960px-Fairy_of_Eagle_Nebula.jpg",
    "file": "Fairy_of_Eagle_Nebula.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "NASA, ESA, and The Hubble Heritage Team (STScI/AURA)",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Fairy_of_Eagle_Nebula.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Bulutsu",
    "englishTitle": null
  },
  "science-biyoloji-lizozom": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Biological_cell.svg/960px-Biological_cell.svg.png",
    "file": "Biological_cell.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "MesserWoland and Szczepan1990",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Biological_cell.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
    },
    "topic": "Lizozom",
    "englishTitle": "Lysosome"
  },
  "science-biyoloji-aktif-tasima": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Scheme_sodium-potassium_pump-en.svg/960px-Scheme_sodium-potassium_pump-en.svg.png",
    "file": "Scheme_sodium-potassium_pump-en.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "LadyofHats Mariana Ruiz Villarreal",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Scheme_sodium-potassium_pump-en.svg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Aktif taşıma",
    "englishTitle": null
  },
  "science-biyoloji-mayoz": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Mayoz_Diyagram.svg/960px-Mayoz_Diyagram.svg.png",
    "file": "Mayoz_Diyagram.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Hellomtfk",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Mayoz_Diyagram.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "topic": "Mayoz",
    "englishTitle": "Meiosis"
  },
  "science-biyoloji-liken": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Haeckel_Lichenes.jpg/960px-Haeckel_Lichenes.jpg",
    "file": "Haeckel_Lichenes.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Ernst Haeckel (1834–1919)",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Haeckel_Lichenes.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Liken",
    "englishTitle": null
  },
  "science-biyoloji-floem": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Xylem_and_phloem_diagram.svg/960px-Xylem_and_phloem_diagram.svg.png",
    "file": "Xylem_and_phloem_diagram.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Nefronus",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Xylem_and_phloem_diagram.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "topic": "Floem",
    "englishTitle": null
  },
  "science-biyoloji-stoma": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Tomato_leaf_stomate_1.jpg/960px-Tomato_leaf_stomate_1.jpg",
    "file": "Tomato_leaf_stomate_1.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Tomato_leaf_stomate_1.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Stoma",
    "englishTitle": null
  },
  "science-biyoloji-tozlasma": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Bee_pollinating_a_rose.jpg/960px-Bee_pollinating_a_rose.jpg",
    "file": "Bee_pollinating_a_rose.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Debivort",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Bee_pollinating_a_rose.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    },
    "topic": "Tozlaşma",
    "englishTitle": null
  },
  "science-fizik-kaldirma-kuvveti": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Buoyancy_tr.svg/960px-Buoyancy_tr.svg.png",
    "file": "Buoyancy_tr.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Yupi666",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Buoyancy_tr.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "topic": "Arşimet ilkesi",
    "englishTitle": null
  },
  "science-fizik-doppler": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Doppler_effect.svg/960px-Doppler_effect.svg.png",
    "file": "Doppler_effect.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Pbroks13",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Doppler_effect.svg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Doppler etkisi",
    "englishTitle": "Doppler effect"
  },
  "science-fizik-kirinim": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Two-Slit_Diffraction.png/960px-Two-Slit_Diffraction.png",
    "file": "Two-Slit_Diffraction.png",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Peo~commonswiki",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Two-Slit_Diffraction.png",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    },
    "topic": "Kırınım",
    "englishTitle": "Diffraction"
  },
  "science-fizik-polarizasyon": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Polarisation_%28Linear%29.svg/960px-Polarisation_%28Linear%29.svg.png",
    "file": "Polarisation_(Linear).svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "inductiveload",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Polarisation_(Linear).svg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Polarizasyon",
    "englishTitle": null
  },
  "science-fizik-kondansator": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Electronic_component_electrolytic_capacitors.jpg/960px-Electronic_component_electrolytic_capacitors.jpg",
    "file": "Electronic_component_electrolytic_capacitors.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "FDominec",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Electronic_component_electrolytic_capacitors.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
    },
    "topic": "Kondansatör",
    "englishTitle": null
  },
  "science-fizik-transformator": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Transformer_under_load.svg/960px-Transformer_under_load.svg.png",
    "file": "Transformer_under_load.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "BillC",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Transformer_under_load.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
    },
    "topic": "Transformatör",
    "englishTitle": null
  },
  "science-kimya-atom-numarasi": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Atomic_number_depiction-tr.svg/960px-Atomic_number_depiction-tr.svg.png",
    "file": "Atomic_number_depiction-tr.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "VectorVoyager : translation",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Atomic_number_depiction-tr.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "topic": "Atom numarası",
    "englishTitle": null
  },
  "science-kimya-iyon": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Ionic_bonding.svg/960px-Ionic_bonding.svg.png",
    "file": "Ionic_bonding.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "EliseEtc",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Ionic_bonding.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "topic": "İyon",
    "englishTitle": null
  },
  "science-kimya-kovalent-bag": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Covalent_bond_hydrogen.svg/960px-Covalent_bond_hydrogen.svg.png",
    "file": "Covalent_bond_hydrogen.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Jacek FH",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Covalent_bond_hydrogen.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "topic": "Kovalent bağ",
    "englishTitle": "Covalent bond"
  },
  "science-kimya-metalik-bag": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Metallic_bonding.svg/960px-Metallic_bonding.svg.png",
    "file": "Metallic_bonding.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Muskid",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Metallic_bonding.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "topic": "Metalik bağ",
    "englishTitle": "Metallic bonding"
  },
  "science-kimya-hidrojen-bagi": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Liquid_water_simulation.jpg/960px-Liquid_water_simulation.jpg",
    "file": "Liquid_water_simulation.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Itub at English Wikipedia",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Liquid_water_simulation.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Hidrojen bağı",
    "englishTitle": null
  },
  "science-kimya-damitma": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Simple_distillation_apparatus.svg/960px-Simple_distillation_apparatus.svg.png",
    "file": "Simple_distillation_apparatus.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Original PNG by Quantockgoblin , SVG adaptation by Slashme",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Simple_distillation_apparatus.svg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Damıtma",
    "englishTitle": "Distillation"
  },
  "science-kimya-hidrokarbon": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Methane-3D-balls.png/960px-Methane-3D-balls.png",
    "file": "Methane-3D-balls.png",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Methane-3D-balls.png",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Hidrokarbon",
    "englishTitle": null
  },
  "science-matematik-rasyonel": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/U%2B211A.svg/960px-U%2B211A.svg.png",
    "file": "U+211A.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Joey-das-WBF at English Wikipedia",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:U%2B211A.svg",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "topic": "Rasyonel sayı",
    "englishTitle": null
  },
  "science-matematik-moduler-aritmetik": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Clock_group.svg/960px-Clock_group.svg.png",
    "file": "Clock_group.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "The original uploader was Spindled at English Wikipedia .",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Clock_group.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    },
    "topic": "Modüler aritmetik",
    "englishTitle": null
  },
  "science-matematik-mutlak-deger": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Absolute_value.svg/960px-Absolute_value.svg.png",
    "file": "Absolute_value.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Original: Ævar Arnfjörð Bjarmason Vector: Qef",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Absolute_value.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    },
    "topic": "Mutlak değer",
    "englishTitle": null
  },
  "science-matematik-yuzde": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Web-browser_usage_on_Wikimedia.svg/960px-Web-browser_usage_on_Wikimedia.svg.png",
    "file": "Web-browser_usage_on_Wikimedia.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Joliv",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Web-browser_usage_on_Wikimedia.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "topic": "Yüzde",
    "englishTitle": null
  },
  "science-matematik-logaritma": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Binary_logarithm_plot_with_ticks.svg/960px-Binary_logarithm_plot_with_ticks.svg.png",
    "file": "Binary_logarithm_plot_with_ticks.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Krishnavedala",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Binary_logarithm_plot_with_ticks.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "topic": "Logaritma",
    "englishTitle": null
  },
  "science-matematik-diskriminant": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Quadratic_eq_discriminant.svg/960px-Quadratic_eq_discriminant.svg.png",
    "file": "Quadratic_eq_discriminant.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Olin",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Quadratic_eq_discriminant.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "topic": "Diskriminant",
    "englishTitle": null
  },
  "science-matematik-aritmetik-ortalama": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Seesaw_with_mean.svg/960px-Seesaw_with_mean.svg.png",
    "file": "Seesaw_with_mean.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Maphry",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Seesaw_with_mean.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "topic": "Aritmetik ortalama",
    "englishTitle": null
  },
  "science-matematik-sanal-birim": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/ImaginaryUnit5.svg/960px-ImaginaryUnit5.svg.png",
    "file": "ImaginaryUnit5.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Loadmaster",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:ImaginaryUnit5.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "topic": "Sanal birim",
    "englishTitle": null
  },
  "science-tip-miyelin": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Neuron_Hand-tuned.svg/960px-Neuron_Hand-tuned.svg.png",
    "file": "Neuron_Hand-tuned.svg",
    "fit": "contain",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Quasar Jarosz at English Wikipedia",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Neuron_Hand-tuned.svg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "topic": "Miyelin",
    "englishTitle": null
  },
  "science-tip-ligament": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Ligament.jpg/960px-Ligament.jpg",
    "file": "Ligament.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "www.scientificanimations.com",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Ligament.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "topic": "Ligament",
    "englishTitle": null
  },
  "social-kanun-onunde-esitlik": {
    "bg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Place_de_la_R%C3%A9publique_-_%C3%89galit%C3%A9.jpg/960px-Place_de_la_R%C3%A9publique_-_%C3%89galit%C3%A9.jpg",
    "file": "Place_de_la_République_-_Égalité.jpg",
    "fit": "cover",
    "attribution": {
      "provider": "Wikimedia Commons",
      "author": "Coyau",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Place_de_la_R%C3%A9publique_-_%C3%89galit%C3%A9.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "topic": "Kanun önünde eşitlik",
    "englishTitle": null
  },
  "science-biyoloji-biyocesitlilik": {
    "topic": "Biyoçeşitlilik",
    "fit": "cover",
    "bg": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?fm=webp&fit=crop&w=720&h=1280&q=62",
    "attribution": {
      "provider": "Unsplash",
      "author": "Sebastian Unrau",
      "license": "Unsplash License",
      "source": "https://unsplash.com/photos/sp-p7uuT0tw",
      "licenseUrl": "https://unsplash.com/license"
    }
  }
};

const baseFacts = [
    { course: "Tarih", author: "tarih_arsivi", img: null, blank: "Kaime", wrong: ["Sikke", "Akçe", "Kuruş"], text: "Osmanlı'da ilk kağıt para (Kaime) Sultan Abdülmecid döneminde basılmıştır." },
    { course: "Coğrafya", author: "cografya_tr", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Do%C4%9Fu_anadolu_b%C3%B6lgesi.jpg?width=1280", blank: "Doğu", wrong: ["Güneydoğu", "İç", "Batı"], text: "Türkiye'de gerçek alanı ile izdüşüm alanı arasındaki farkın en fazla olduğu bölge Doğu Anadolu'dur." },
    { course: "Vatandaşlık", author: "hukuk_notlari", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Seal_of_the_Turkish_Parliament_%28T%C3%BCrkiye_B%C3%BCy%C3%BCk_Millet_Meclisi%29.svg/1280px-Seal_of_the_Turkish_Parliament_%28T%C3%BCrkiye_B%C3%BCy%C3%BCk_Millet_Meclisi%29.svg.png", blank: "5", wrong: ["4", "6", "7"], text: "1982 Anayasasına göre TBMM seçimleri 5 yılda bir yapılır." },
    { course: "Müzecilik", author: "sanat_tarihi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Ashmolean_Museum_in_July_2014.jpg?width=1280", blank: "Ashmolean", wrong: ["Louvre", "Hermitage", "Uffizi"], source: "https://www.ashmolean.org/history-ashmolean", text: "Ashmolean Müzesi, Oxford Üniversitesi bünyesinde 1683 yılında halka açılmıştır. Dünyanın ilk üniversite müzesi olarak bilinir." },
    { course: "Edebiyat", author: "edebiyat_kulubu", img: "https://tr.wikipedia.org/wiki/Special:FilePath/Taa%C5%9F%C5%9Fuk-%C4%B1_Talat_ve_Fitnat.jpg?width=1280", blank: "Şemsettin", wrong: ["Namık", "Ahmet", "Recaizade"], text: "Türk edebiyatında ilk yerli roman Şemsettin Sami'nin yazdığı 'Taaşşuk-ı Talat ve Fitnat'tır." },
    { course: "Psikoloji", author: "psiko_bilim", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Ivan_Pavlov_nobel.jpg?width=1280", blank: "Klasik", wrong: ["Edimsel", "Sosyal", "Bilişsel"], text: "Pavlov'un Köpeği deneyi, psikolojide 'Klasik Koşullanma' kavramının en bilinen örneğidir." },
    { course: "Astronomi", author: "uzay_bilim", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Black_hole_-_Messier_87_crop_max_res.jpg?width=1280", blank: "Delik", wrong: ["Yıldız", "Gezegen", "Kuyruk"], text: "Olay ufkunun içinden ışığın bile dışarı kaçamadığı kozmik bölgelere Kara Delik denir. Bu bölgeler güçlü kütleçekimiyle ilişkilidir." },
    { course: "Biyoloji", author: "genetik_kod", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/DNA_animation.gif/1280px-DNA_animation.gif", blank: "DNA", wrong: ["RNA", "ATP", "Gen"], source: "https://www.genome.gov/about-genomics/educational-resources/fact-sheets/human-genomic-variation", text: "İnsanların DNA dizilerinin büyük bölümü birbirine benzerdir; farklılıkların oranı hesaba katılan varyant türlerine göre değişir. Çevre ve yaşam koşulları da bireysel özellikleri etkiler." },
    { course: "Sanat", author: "ressamlar_dernegi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg?width=1280", blank: "kaşlar", wrong: ["kulaklar", "eller", "saçlar"], text: "Mona Lisa'da kaşlar ve kirpikler belirgin değildir; bunun nedeni konusunda farklı görüşler vardır." },
    { course: "Felsefe", author: "dusunce_kosesi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Socrates_Louvre.jpg?width=1280", blank: "Platon", wrong: ["Aristoteles", "Pisagor", "Herakleitos"], source: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0208%3Abook%3D1", text: "Sokrates hakkındaki önemli kaynaklar arasında Platon ve Ksenofon’un eserleri bulunur. Sokrates’ten günümüze ulaşan yazılı bir felsefe eseri yoktur." },
    { course: "Tarih", author: "tarih_arsivi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Treaty_of_Kadesh%2C_2026.jpeg?width=1280", blank: "Kadeş", wrong: ["Versay", "Lozan", "Utrecht"], text: "Tarihin bilinen ilk yazılı barış antlaşmalarından biri, Mısırlılar ve Hititler arasında imzalanan Kadeş Antlaşması'dır." },
    { course: "Coğrafya", author: "dunya_atlasi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Mariana_trench_location.jpg?width=1280", blank: "Mariana", wrong: ["Java", "Kermadec", "Tonga"], text: "Dünyanın en derin noktası olan Mariana Çukuru, yaklaşık 11 kilometre derinliğindedir." },
    { course: "Fizik", author: "kuantum_fizik", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Earth_to_Sun_-_en.png?width=1280", blank: "ışık", wrong: ["ses","elektron","proton"], text: "Boşluktaki ışık saniyede yaklaşık 300.000 kilometre yol alır. Özel görelilikte bu hız, bilgi ve nedensel etkilerin yayılması için üst sınırdır." },
    { course: "Kimya", author: "kimyasal_bag", img: "https://commons.wikimedia.org/wiki/Special:FilePath/SnowflakesWilsonBentley.jpg?width=1280", blank: "yoğun", wrong: ["viskoz", "sıcak", "kütleli"], text: "Suyun katı hali (buz), sıvı halinden daha az yoğun olduğu için suyun üzerinde yüzer." },
    { course: "Biyoloji", author: "canlilar_alemi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Octopus2.jpg?width=1280", blank: "bakır", wrong: ["demir", "çinko", "magnezyum"], text: "Ahtapotların 3 kalbi ve oksijeni taşımak için bakır kullandıklarından dolayı mavi renkli kanları vardır." },
    { course: "Astronomi", author: "nasa_turkiye", img: "https://commons.wikimedia.org/wiki/Special:FilePath/PIA23791-Venus-RealAndEnhancedContrastViews-20200608_%28cropped%29.jpg?width=1280", blank: "Uranüs", wrong: ["Mars", "Neptün", "Satürn"], source: "https://science.nasa.gov/uranus/facts/", text: "Venüs ve Uranüs, Güneş Sistemi’nde kendi ekseni etrafında gezegenlerin çoğunluğuna göre ters yönde döner. Uranüs’ün dönme ekseni ayrıca büyük ölçüde eğiktir." },
    { course: "Matematik", author: "matematik_evi", img: null, blank: "Hintli", wrong: ["Yunan", "Mısırlı", "Romalı"], source: "https://mathshistory.st-andrews.ac.uk/HistTopics/Zero/", text: "Sıfırın bir sayı olarak ele alınması ve işlem kurallarının geliştirilmesinde Hintli matematikçiler önemli rol oynamıştır. Brahmagupta, 7. yüzyılda sıfırla işlem kurallarını açıklamıştır." },
    { course: "Edebiyat", author: "kitap_kurdu", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Miguel_de_Cervantes_%281605%29_El_ingenioso_hidalgo_Don_Quixote_de_la_Mancha.png?width=1280", blank: "Cervantes", wrong: ["Dante", "Moliere", "Goethe"], text: "Miguel de Cervantes tarafından yazılan Don Kişot, modern romanın önemli öncülerinden kabul edilir. Eserin ilk bölümü 1605 yılında yayımlanmıştır." },
    { course: "Psikoloji", author: "zihin_oyunlari", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg?width=1280", blank: "Mandela", wrong: ["Gandhi", "Lincoln", "Churchill"], text: "Bir grubun bir olay ya da ayrıntıyı benzer biçimde yanlış hatırlaması, popüler kullanımda Mandela etkisi olarak adlandırılır. Bu durum ortak bir anının mutlaka doğru olduğunu göstermez." },
    { course: "Tıp", author: "anatomi_bilimi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/1108_Muscle_that_Move_the_Lower_Jaw.jpg?width=1280", blank: "Masseter", wrong: ["Deltoid", "Biceps", "Triceps"], source: "https://www.ncbi.nlm.nih.gov/books/NBK539869/", text: "Masseter, alt çenenin yükselmesine ve çiğneme sırasında çenenin kapanmasına katkı sağlayan kastır." },
    { course: "Müzik", author: "klasik_muzik", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Beethoven.jpg?width=1280", blank: "işitme", wrong: ["görme","koku","tat"], source: "https://www.beethoven.de/en/g/mit-beethovens-ohr-gehoert", text: "Ludwig van Beethoven, 9. Senfoni’yi ağır işitme kaybı yaşadığı dönemde tamamlamıştır. Eserin ilk seslendirilişi 1824 yılında yapılmıştır." },
    { course: "Tarih", author: "antik_cag", img: "https://commons.wikimedia.org/wiki/Special:FilePath/All_Gizah_Pyramids.jpg?width=1280", blank: "kızaklar", wrong: ["vinçler", "arabalar", "katırlar"], text: "Mısır piramitlerinin inşasında ağır taş blokların taşınması için tekerlek yerine ağırlıklı olarak kızaklar kullanılmıştır." },
    { course: "Mimari", author: "muhendis_bey", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Tour_Eiffel_Wikimedia_Commons.jpg?width=1280", blank: "genleştiği", wrong: ["büzüldüğü", "eridiği", "paslandığı"], text: "Eiffel Kulesi, yaz aylarında sıcaklığın etkisiyle metal genleştiği için 15 cm'ye kadar uzayabilir." },
    { course: "Felsefe", author: "dusunce_kosesi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg?width=1280", blank: "Descartes", wrong: ["Kant", "Hegel", "Nietzsche"], text: "Rene Descartes'in ünlü 'Düşünüyorum, öyleyse varım' sözü, modern Batı felsefesinin temel taşlarından biridir." },
    { course: "Biyoloji", author: "canlilar_alemi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Skeleton_3_--_Smart-Servier.png?width=1280", blank: "206", wrong: ["186", "212", "256"], text: "Yetişkin insan iskeletinde tipik olarak 206 kemik bulunur. Büyüme sırasında bazı kemikler kaynaşır; kemik sayısında bireysel farklılıklar da olabilir." },
    { course: "Coğrafya", author: "dunya_atlasi", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Dead_Sea_beach_00.JPG/1280px-Dead_Sea_beach_00.JPG", blank: "tuzludur", wrong: ["derindir", "soğuktur", "kireçlidir"], text: "Lut Gölü çok tuzludur; bu nedenle suyunun yoğunluğu sıradan tatlı sudan yüksektir. Yüksek yoğunluk, insanın yüzeyde kalmasını kolaylaştırır." },
    { course: "Astronomi", author: "uzay_bilim", img: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Sun_in_white_light.jpg?width=1280", blank: "fotonun", wrong: ["elektronun", "nötronun", "protonun"], source: "https://spdf.gsfc.nasa.gov/pub/documents/old/websites/sunearthday.nasa.gov/2007/locations/ttt_sunlight.php", text: "Güneş’in içindeki enerji, çok sayıda fotonun soğurulup yeniden yayılmasıyla dışarı taşınır. Bu enerji aktarımının yüzeye ulaşması binlerce yıl sürebilir." },
    { course: "Edebiyat", author: "edebiyat_kulubu", img: null, blank: "Eylül", wrong: ["Ekim", "Mai", "Sergüzeşt"], text: "Türk edebiyatındaki ilk psikolojik roman denemesi Mehmet Rauf'un yazdığı 'Eylül' adlı eserdir." },
    { course: "Sanat", author: "ressamlar_dernegi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Self-portrait_-_Vincent_van_Gogh.jpg?width=1280", blank: "ölümünden", wrong: ["sürgününden", "hastalığından", "taşınmadan"], text: "Vincent Van Gogh hayattayken çok az eser satabilmiş, asıl ününe ölümünden sonra kavuşmuştur." },
    { course: "Psikoloji", author: "psiko_bilim", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Bluma_Zeigarnik%2C_April_3%2C_1921.jpg?width=1280", blank: "Zeigarnik", wrong: ["Dunning", "Pavlov", "Stroop"], source: "https://www.nature.com/articles/s41599-025-05000-w", text: "Zeigarnik etkisi, yarım bırakılan görevlerin daha iyi hatırlandığı tarihsel bulguya verilen addır. Bu üstünlük her koşulda gösterilemediği için evrensel bir bellek kuralı değildir." },
    { course: "Tarih", author: "tarih_arsivi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Ataturk1930s.jpg?width=1280", blank: "Sakarya", wrong: ["Dumlupınar", "Gelibolu", "İnönü"], text: "Mustafa Kemal Atatürk'e 'Gazi' unvanı ve 'Mareşal' rütbesi, Sakarya Meydan Muharebesi sonrasında verilmiştir." },
    { course: "Astronomi", author: "nasa_turkiye", img: "https://commons.wikimedia.org/wiki/Special:FilePath/FullMoon2010.jpg?width=1280", blank: "santimetre", wrong: ["metre", "kilometre", "milimetre"], text: "Ay her yıl Dünya'dan yaklaşık 3.8 santimetre uzaklaşmaktadır." },
    { course: "Biyoloji", author: "genetik_kod", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Human_brain_NIH.png?width=1280", blank: "watt", wrong: ["volt", "amper", "joule"], source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8106317/", text: "İnsan beyninin enerji tüketimi yaklaşık 20 watt düzeyinde ifade edilir. Bu değer elektrik ürettiği anlamına değil, metabolik enerji kullandığı anlamına gelir." },
    { course: "Kimya", author: "kimyasal_bag", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Rough_Diamond.jpg?width=1280", blank: "karbondan", wrong: ["oksijenden", "silisyumdan", "hidrojenden"], text: "Elmas ve grafit (kurşun kalem ucu) tamamen aynı elementten, yani karbondan oluşur; sadece atom dizilişleri farklıdır." },
    { course: "Coğrafya", author: "cografya_tr", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Amazon17_%285641020319%29.jpg?width=1280", blank: "Amazon", wrong: ["Kongo", "Sibirya", "Borneo"], text: "Amazon Yağmur Ormanları, dünyanın en büyük tropikal yağmur ormanıdır. Güney Amerika’da geniş bir alana yayılan bu ekosistem yüksek biyolojik çeşitlilik barındırır." },
    { course: "Psikoloji", author: "zihin_oyunlari", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Dunning-Kruger-Effect.png?width=1280", blank: "Dunning", wrong: ["Asch", "Milgram", "Stroop"], source: "https://pubmed.ncbi.nlm.nih.gov/10626367/", text: "Dunning ve Kruger’ın 1999 çalışmasında, belirli görevlerde düşük performans gösteren katılımcılar kendi performanslarını olduğundan yüksek değerlendirmiştir. Bu sonuç, az bilgili her kişinin her durumda kendine aşırı güvendiği anlamına gelmez." },
    { course: "Tarih", author: "antik_cag", img: "https://commons.wikimedia.org/wiki/Special:FilePath/G%C3%B6bekli_Tepe%2C_Urfa.jpg?width=1280", blank: "Göbeklitepe", wrong: ["Çatalhöyük", "Alacahöyük", "Karatepe"], text: "Şanlıurfa'da bulunan Göbeklitepe, Mısır Piramitlerinden ve Stonehenge'den binlerce yıl daha eskidir." },
    { course: "Edebiyat", author: "kitap_kurdu", img: "https://tr.wikipedia.org/wiki/Special:FilePath/Kucukprens.jpg?width=1280", blank: "Prens", wrong: ["Kral", "Prenses", "Çoban"], text: "Dünyada en çok dile çevrilen kitaplardan biri Antoine de Saint-Exupéry'nin 'Küçük Prens' adlı eseridir." },
    { course: "Teknoloji", author: "yazilim_dunyasi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Ada_Lovelace_portrait.jpg?width=1280", blank: "Lovelace", wrong: ["Babbage", "Hopper", "Curie"], text: "İlk bilgisayar programcısı olarak, 1800'lü yıllarda yaşamış olan Ada Lovelace kabul edilir." },
    { course: "Müzecilik", author: "sanat_tarihi", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Louvre_Museum_Wikimedia_Commons.jpg/1280px-Louvre_Museum_Wikimedia_Commons.jpg", blank: "1989", wrong: ["1889","1793","2001"], source: "https://www.louvre.fr/en/explore/the-palace/a-pyramid-for-a-symbol", text: "Louvre Piramidi, mimar I. M. Pei tarafından tasarlanmış ve 1989 yılında açılmıştır. Cam yapısı, müzenin ana girişine ışık sağlar." },
    { course: "Tıp", author: "saglik_bilgisi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Cebocap.jpg?width=1280", blank: "Plasebo", wrong: ["Nosebo", "Halo", "Mandela"], source: "https://www.nccih.nih.gov/health/placebo-effect", text: "Plasebo etkisi, beklenti ve tedavi bağlamı gibi etkenlerin belirtilerde değişime katkıda bulunmasıdır. Bu etki, her hastalığın yalnızca inanarak iyileşeceği anlamına gelmez." },
    { course: "Fizik", author: "kuantum_fizik", img: "https://commons.wikimedia.org/wiki/Special:FilePath/SPDC_figure.png?width=1280", blank: "Dolanıklık", wrong: ["Süperpozisyon", "Tünelleme", "Girişim"], text: "Kuantum Dolanıklık: Dolanık iki parçacığın ölçüm sonuçları birbiriyle ilişkilidir; ancak bu yolla bilgi ışıktan hızlı iletilemez." },
    { course: "Tarih", author: "tarih_arsivi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Magna_Carta_%28British_Library_Cotton_MS_Augustus_II.106%29.jpg?width=1280", blank: "1215", wrong: ["1066", "1453", "1492"], text: "1215 yılında İngiltere’de kabul edilen Magna Carta, kralın yetkilerine sınırlar getiren tarihsel bir belgedir. Başlangıçta özellikle kral ile baronlar arasındaki anlaşmazlıklarla ilişkiliydi." },
    { course: "Biyoloji", author: "hayvanlar_alemi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Chamaelio_calyptratus.jpg?width=1280", blank: "bağımsız", wrong: ["eşzamanlı", "ritmik", "bilinçsiz"], text: "Bukalemunlar sadece renk değiştirmekle kalmaz, aynı zamanda iki gözlerini birbirinden bağımsız olarak farklı yönlere hareket ettirebilirler." },
    { course: "Sanat", author: "ressamlar_dernegi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/%27David%27_by_Michelangelo_Fir_JBU004.jpg?width=1280", blank: "Davut", wrong: ["Musa", "Pieta", "Atlas"], source: "https://www.galleriaaccademiafirenze.it/opere/david/", text: "Michelangelo’nun Davut heykeli, başka iki sanatçının daha önce çalışıp bıraktığı bir mermer bloktan yapılmıştır. Eser 1504 yılında Floransa’da halka gösterilmiştir." },
    { course: "Coğrafya", author: "dunya_atlasi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Atacama.png?width=1280", blank: "Atacama", wrong: ["Gobi", "Sahra", "Namib"], text: "Dünyanın en kurak yerlerinden biri olan Şili'deki Atacama Çölü'nün bazı bölgelerinde onlarca yıl boyunca ölçülebilir yağış kaydedilmemiştir." },
    { course: "Edebiyat", author: "kitap_kurdu", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Shakespeare.jpg?width=1280", blank: "Shakespeare", wrong: ["Dickens", "Milton", "Chaucer"], source: "https://www.shakespeare.org.uk/explore-shakespeare/shakespedia/shakespeares-words/", text: "William Shakespeare’in eserleri, birçok İngilizce sözcüğün erken yazılı kayıtları arasındadır. Bir sözcüğün ilk kaydının bu eserlerde görülmesi, onu kesin olarak Shakespeare’in icat ettiğini göstermez." },
    { course: "Psikoloji", author: "psiko_bilim", img: "https://commons.wikimedia.org/wiki/Special:FilePath/CognitiveDissonanceDiagram.jpg?width=1280", blank: "Bilişsel", wrong: ["Sosyal", "Davranışsal", "Duygusal"], text: "Bilişsel Çelişki (Cognitive Dissonance), inançlarımızla eylemlerimiz uyuşmadığında hissettiğimiz yoğun zihinsel rahatsızlıktır." },
    { course: "Astronomi", author: "uzay_bilim", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Jupiter_OPAL_2024.png?width=1280", blank: "Jüpiter", wrong: ["Satürn", "Neptün", "Mars"], text: "Jüpiter'in üzerindeki 'Büyük Kırmızı Leke', Dünya'dan bile daha büyük olan ve yüzyıllardır devam eden devasa bir fırtınadır." },
    { course: "Tarih", author: "tarih_arsivi", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hagia_Sophia_%28228968325%29.jpeg/1280px-Hagia_Sophia_%28228968325%29.jpeg", blank: "330", wrong: ["395", "476", "1453"], text: "I. Konstantin, mevcut Byzantion kentini genişleterek 330 yılında Konstantinopolis adıyla Roma İmparatorluğu’nun yeni başkenti olarak açmıştır." },
    { course: "Coğrafya", author: "dunya_atlasi", img: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Nile.png", blank: "11", wrong: ["7", "9", "14"], text: "Nil Nehri yaklaşık 6.650 km ile dünyanın en uzun nehirlerinden biridir; havzası 11 ülkeye yayılır." },
    { course: "Fizik", author: "kuantum_fizik", img: null, blank: "suda", wrong: ["boşlukta", "çelikte", "camda"], text: "Ses dalgaları suda, havadakine göre yaklaşık 4,5 kat daha hızlı yayılır." },
    { course: "Kimya", author: "kimyasal_bag", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Periodic_table_large-tr.svg/1280px-Periodic_table_large-tr.svg.png", blank: "Mendeleyev", wrong: ["Lavoisier", "Dalton", "Bohr"], text: "Periyodik tabloyu 1869'da Dmitri Mendeleyev düzenlemiş ve o dönemde henüz bulunmamış elementlerin yerlerini boş bırakmıştır." },
    { course: "Matematik", author: "matematik_evi", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Greek_lc_pi_icon.svg/1280px-Greek_lc_pi_icon.svg.png", blank: "irrasyoneldir", wrong: ["rasyoneldir", "periyodiktir", "tamsayıdır"], text: "Pi sayısı (π) irrasyoneldir: virgülden sonra sonsuza kadar tekrar etmeyen bir rakam dizisi olarak devam eder." },
    { course: "Biyoloji", author: "anatomi_bilimi", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Menschliche_Haut.jpg/1280px-Menschliche_Haut.jpg", blank: "deridir", wrong: ["karaciğerdir", "kalptir", "beyindir"], text: "İnsan vücudundaki en büyük organ deridir; yetişkin bir insanda yaklaşık 1,5-2 metrekare alan kaplar." },
    { course: "Astronomi", author: "uzay_bilim", img: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Olympus_Mons_-_topography_map.png", blank: "Olympus", wrong: ["Everest", "Fuji", "Etna"], text: "Güneş Sistemi'nin en büyük volkanı Mars'taki Olympus Mons'tur; yüksekliği yaklaşık 22 kilometredir." },
    { course: "Psikoloji", author: "psiko_bilim", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Leitner_system_alternative.svg/1280px-Leitner_system_alternative.svg.png", blank: "Aralıklı", wrong: ["Sürekli", "Ezberci", "Hızlı"], text: "Aralıklı tekrar etkisi: Bir bilgiyi tek seferde ezberlemek yerine günlere yayarak tekrar etmek, kalıcılığı belirgin biçimde artırır." },
    { course: "Edebiyat", author: "edebiyat_kulubu", img: null, blank: "Karabibik", wrong: ["Zehra", "Sergüzeşt", "Mai"], text: "Nabizade Nazım’ın Karabibik adlı uzun hikâyesi, Türk edebiyatında köy yaşamını konu alan anlatıların öncülerindendir." },
    { course: "Sanat", author: "ressamlar_dernegi", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Edvard_Munch%2C_1893%2C_The_Scream%2C_oil%2C_tempera_and_pastel_on_cardboard%2C_91_x_73_cm%2C_National_Gallery_of_Norway.jpg/1280px-Edvard_Munch%2C_1893%2C_The_Scream%2C_oil%2C_tempera_and_pastel_on_cardboard%2C_91_x_73_cm%2C_National_Gallery_of_Norway.jpg", blank: "Munch", wrong: ["Monet","Matisse","Klimt"], source: "https://www.munch.no/en/The-Scream/", text: "Edvard Munch, Çığlık motifini farklı resim, çizim ve baskı sürümlerinde işlemiştir. Motifin tanınmış resim sürümlerinden biri 1893 tarihlidir." },
    { course: "Felsefe", author: "dusunce_kosesi", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/An_Illustration_of_The_Allegory_of_the_Cave%2C_from_Plato%E2%80%99s_Republic.jpg/1280px-An_Illustration_of_The_Allegory_of_the_Cave%2C_from_Plato%E2%80%99s_Republic.jpg", blank: "Mağara", wrong: ["Orman", "Deniz", "Dağ"], text: "Platon’un Mağara alegorisinde, yalnızca duvardaki gölgeleri gören mahkûmlar bunları gerçek sanır. Alegori, görünüş ile bilgi arasındaki ilişkiyi tartışır." },
    { course: "Tıp", author: "saglik_bilgisi", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Heart_numlabels.svg/1280px-Heart_numlabels.svg.png", blank: "milyar", wrong: ["milyon", "trilyon", "bin"], source: "https://www.nhlbi.nih.gov/health/heart/heart-beats", text: "Dakikada 70 atış yapan bir kalp, bir günde yaklaşık yüz bin kez atar. Uzun bir yaşam boyunca toplam atış sayısı milyar düzeyine ulaşabilir; gerçek sayı nabız ve yaşam süresine bağlıdır." },
    { course: "Müzik", author: "klasik_muzik", img: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Grand_piano_and_upright_piano.jpg", blank: "çelik", wrong: ["naylon", "bağırsak", "plastik"], text: "Modern bir piyanoda genellikle 220'nin üzerinde çelik tel bulunur; ses, keçeyle kaplı çekiçlerin tellere vurmasıyla oluşur." },
    { course: "Vatandaşlık", author: "hukuk_notlari", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Election_MG_3455.JPG/1280px-Election_MG_3455.JPG", blank: "18", wrong: ["16", "21", "25"], source: "https://www.anayasa.gov.tr/media/9881/temel-metinler-892025.pdf", text: "Türkiye’de seçme hakkı için genel yaş sınırı 18 olarak belirlenmiştir. Hakkın kullanılmasına ilişkin anayasal istisnalar da bulunur." },
    { course: "Müzecilik", author: "sanat_tarihi", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Istanbularcheology.jpg/1280px-Istanbularcheology.jpg", blank: "Hümayun", wrong: ["Şahane", "Osmani", "Cedid"], text: "Türkiye'nin ilk müzelerinden Müze-i Hümayun, 19. yüzyılda İstanbul'da kurulmuş ve bugünkü İstanbul Arkeoloji Müzeleri'nin temelini atmıştır." },
    { course: "Teknoloji", author: "yazilim_dunyasi", img: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Arpanet_logical_map%2C_march_1977.png", blank: "1969", wrong: ["1957", "1975", "1983"], text: "ARPANET üzerinden ilk bilgisayarlar arası mesaj 1969 yılında gönderildi. LOGIN komutu iletilmek istenirken bağlantı kesildiği için ilk denemede yalnız LO harfleri ulaştı." },
    { course: "Mimari", author: "muhendis_bey", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Wells_Cathedral_West_Front_Exterior%2C_UK_-_Diliff.jpg/1280px-Wells_Cathedral_West_Front_Exterior%2C_UK_-_Diliff.jpg", blank: "sivri", wrong: ["yuvarlak", "düz", "basık"], text: "Gotik mimaride sivri kemer, uçan payanda ve kaburga tonoz kullanılır; bu sayede duvarlar incelir, pencereler büyür." },
    { course: "Tarih", author: "antik_cag", img: "https://upload.wikimedia.org/wikipedia/commons/9/91/Sumerian_26th_c_Adab.jpg", blank: "çivi", wrong: ["hiyeroglif", "runik", "Latin"], text: "Yazının bulunuşu tarih devirlerinin başlangıcı sayılır; Sümerler çivi yazısını yaklaşık MÖ 3200'lerde geliştirmiştir." },
    { course: "Biyoloji", author: "hayvanlar_alemi", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Apis_mellifera_Western_honey_bee.jpg/1280px-Apis_mellifera_Western_honey_bee.jpg", blank: "haplodiploidi", wrong: ["partenogenez", "simbiyoz", "metamorfoz"], text: "Arı kolonilerinde erkek arılar döllenmemiş yumurtalardan gelişir; bu sisteme haplodiploidi denir." },
    { course: "Psikoloji", author: "zihin_oyunlari", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Melatonin.svg/1280px-Melatonin.svg.png", blank: "melatonin", wrong: ["adrenalin", "insülin", "serotonin"], text: "Akşam saatlerinde yoğun ışık, özellikle kısa dalga boylu ışık, melatonin salgısını baskılayabilir. Etki, ışığın şiddetine, süresine ve maruz kalınan saate bağlıdır." },
    { course: "Tarih", author: "tarih_arsivi", img: null, blank: "1071", wrong: ["1176", "1243", "1299"], text: "Malazgirt Meydan Muharebesi 1071 yılında Alparslan komutasındaki Selçuklular ile Bizans arasında yapılmıştır." },
    { course: "Tarih", author: "tarih_arsivi", img: null, blank: "1453", wrong: ["1389", "1517", "1571"], text: "İstanbul’un fethi 1453 yılında gerçekleşmiştir. Bu tarih, Avrupa tarihi için kullanılan yaygın dönemlendirmelerden birinde Orta Çağ’ın sonu olarak alınır." },
    { course: "Tarih", author: "tarih_arsivi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Prise_de_la_Bastille.jpg?width=1280", blank: "1789", wrong: ["1648", "1815", "1848"], text: "Fransız İhtilali 1789'da başlamış ve özgürlük, eşitlik, kardeşlik fikirlerinin yayılmasına yol açmıştır." },
    { course: "Tarih", author: "tarih_arsivi", img: null, blank: "Lozan", wrong: ["Sevr", "Mudanya", "Mondros"], text: "Lozan Barış Antlaşması 24 Temmuz 1923'te imzalanmış ve Türkiye'nin bağımsızlığı uluslararası alanda tanınmıştır." },
    { course: "Tarih", author: "tarih_arsivi", img: null, blank: "Osman", wrong: ["Orhan", "Ertuğrul", "Murat"], text: "Osmanlı Devleti'nin kurucusu kabul edilen kişi Osman Bey'dir." },
    { course: "Tarih", author: "tarih_arsivi", img: null, blank: "Samsun", wrong: ["Trabzon", "Amasya", "Erzurum"], text: "Mustafa Kemal'in 19 Mayıs 1919'da Samsun'a çıkışı, Kurtuluş Savaşı'nın başlangıcı kabul edilir." },
    { course: "Tarih", author: "tarih_arsivi", img: null, blank: "1915", wrong: ["1912", "1914", "1918"], text: "Çanakkale Kara Savaşları 1915 yılında yaşanmış ve Osmanlı Devleti'nin büyük bir savunma başarısıyla sonuçlanmıştır." },
    { course: "Coğrafya", author: "cografya_tr", img: null, blank: "Ağrı", wrong: ["Erciyes", "Uludağ", "Kaçkar"], text: "Türkiye'nin en yüksek dağı olan Ağrı Dağı, yaklaşık 5.137 metre yüksekliğindedir." },
    { course: "Coğrafya", author: "cografya_tr", img: null, blank: "Kızılırmak", wrong: ["Fırat", "Sakarya", "Yeşilırmak"], text: "Sınırları içinde en uzun akan nehir olan Kızılırmak, yaklaşık 1.355 kilometre uzunluğundadır." },
    { course: "Coğrafya", author: "cografya_tr", img: null, blank: "Pasifik", wrong: ["Atlantik", "Hint", "Arktik"], text: "Dünyanın en büyük okyanusu, yüzeyin yaklaşık üçte birini kaplayan Pasifik Okyanusu'dur." },
    { course: "Coğrafya", author: "cografya_tr", img: null, blank: "Ekvator", wrong: ["Yengeç", "Oğlak", "Greenwich"], text: "Ekvator çizgisi 0 derece enlemdir ve Dünya'yı Kuzey ve Güney Yarımküre olarak ikiye böler." },
    { course: "Coğrafya", author: "cografya_tr", img: null, blank: "And", wrong: ["Alpler", "Himalaya", "Kayalık"], text: "Karalardaki en uzun dağ silsilesi olan And Dağları, Güney Amerika'nın batı kıyısı boyunca uzanır." },
    { course: "Coğrafya", author: "cografya_tr", img: null, blank: "Van", wrong: ["Tuz", "Beyşehir", "Eğirdir"], text: "Türkiye'nin yüzölçümü en büyük gölü olan Van Gölü'nün suyu sodalıdır; bu yüzden yalnızca inci kefali gibi çok az balık yaşar." },
    { course: "Vatandaşlık", author: "hukuk_notlari", img: null, blank: "1923", wrong: ["1921", "1924", "1925"], text: "Cumhuriyet, 29 Ekim 1923'te ilan edilmiş ve ilk Cumhurbaşkanı Mustafa Kemal Atatürk olmuştur." },
    { course: "Vatandaşlık", author: "hukuk_notlari", img: null, blank: "iki", wrong: ["bir", "üç", "dört"], source: "https://www.anayasa.gov.tr/media/9881/temel-metinler-892025.pdf", text: "Türkiye’de Cumhurbaşkanlığı için bir kişi kural olarak en fazla iki defa seçilebilir. Anayasa, ikinci dönemde Meclisin seçimleri yenilemesi halinde bir kez daha adaylık istisnası tanır." },
    { course: "Vatandaşlık", author: "hukuk_notlari", img: null, blank: "600", wrong: ["550", "450", "650"], text: "2017 Anayasa değişikliği sonrasında Türkiye Büyük Millet Meclisi'ndeki milletvekili sayısı 600 olmuştur." },
    { course: "Vatandaşlık", author: "hukuk_notlari", img: null, blank: "Danıştay", wrong: ["Yargıtay", "Sayıştay", "Uyuşmazlık"], text: "Danıştay, idari yargının en yüksek mahkemesidir." },
    { course: "Vatandaşlık", author: "hukuk_notlari", img: null, blank: "18", wrong: ["21", "25", "30"], text: "Milletvekili seçilebilmek için gereken yaş sınırı, 2017 değişikliğiyle 18'e indirilmiştir." },
    { course: "Müzecilik", author: "sanat_tarihi", img: null, blank: "1924", wrong: ["1923", "1930", "1938"], text: "Topkapı Sarayı, Cumhuriyet'in ilk yıllarında, 1924'te müzeye dönüştürülmüştür." },
    { course: "Müzecilik", author: "sanat_tarihi", img: null, blank: "ICOM", wrong: ["UNESCO", "ICOMOS", "UNICEF"], text: "Uluslararası Müzeler Konseyi'nin kısa adı ICOM'dur ve her yıl 18 Mayıs'ta Dünya Müzeler Günü kutlanır." },
    { course: "Müzecilik", author: "sanat_tarihi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Louvre_Museum_Wikimedia_Commons.jpg?width=1280", blank: "Louvre", wrong: ["Prado", "Hermitage", "Uffizi"], text: "Dünyanın en çok ziyaret edilen müzelerinden biri, Mona Lisa'ya ev sahipliği yapan Louvre'dur." },
    { course: "Müzecilik", author: "sanat_tarihi", img: null, blank: "önleyici", wrong: ["onarıcı", "geçici", "sergisel"], text: "Müzelerde eserleri zarardan korumak için ışık, nem ve sıcaklığı sürekli kontrol etmeye önleyici koruma denir." },
    { course: "Müzecilik", author: "sanat_tarihi", img: null, blank: "envanter", wrong: ["rehber", "afiş", "broşür"], text: "Müzelerde her eserin kimlik ve kaynak bilgilerinin düzenli biçimde kaydedildiği sisteme envanter denir." },
    { course: "Edebiyat", author: "edebiyat_kulubu", img: null, blank: "gazeldir", wrong: ["kasidedir", "mesnevidir", "rubaidir"], text: "Divan edebiyatında aşk ve güzellik gibi konuları işleyen yaygın nazım biçimlerinden biri gazeldir." },
    { course: "Edebiyat", author: "edebiyat_kulubu", img: null, blank: "ilahilerle", wrong: ["gazellerle", "kasidelerle", "mesnevilerle"], text: "Yunus Emre, halk diliyle yazdığı ilahilerle tanınan Türk mutasavvıf şairdir." },
    { course: "Edebiyat", author: "edebiyat_kulubu", img: null, blank: "Göktürkler", wrong: ["Uygurlar", "Karahanlılar", "Hunlar"], text: "Göktürkler tarafından dikilen Orhun Yazıtları, Türkçenin bilinen ilk yazılı belgeleri arasındadır." },
    { course: "Edebiyat", author: "edebiyat_kulubu", img: null, blank: "Silistre", wrong: ["Çanakkale", "Sakarya", "Plevne"], text: "Namık Kemal'in 'Vatan yahut Silistre' adlı eseri, vatan ve özgürlük temalarını işleyen ilk tiyatro eserlerimizdendir." },
    { course: "Edebiyat", author: "edebiyat_kulubu", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Victor_Hugo_by_%C3%89tienne_Carjat_1876_-_full.jpg?width=1280", blank: "Hugo", wrong: ["Balzac", "Zola", "Flaubert"], text: "'Sefiller' adlı romanın yazarı, Fransız edebiyatının büyük ismi Victor Hugo'dur." },
    { course: "Edebiyat", author: "edebiyat_kulubu", img: null, blank: "Feride", wrong: ["Leyla", "Peride", "Nermin"], text: "Reşat Nuri Güntekin'in 'Çalıkuşu' romanının baş kahramanı Feride'dir." },
    { course: "Psikoloji", author: "psiko_bilim", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Sigmund_Freud_LIFE.jpg?width=1280", blank: "psikanalizin", wrong: ["davranışçılığın", "hümanizmin", "geştaltın"], text: "Sigmund Freud, bilinçdışının davranışları etkilediğini savunan psikanalizin kurucusudur." },
    { course: "Psikoloji", author: "psiko_bilim", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Maslow%27s_hierarchy_of_needs.svg?width=1280", blank: "fizyolojik", wrong: ["güvenlik", "sosyal", "saygı"], text: "Maslow’un ihtiyaçlar hiyerarşisi kuramında fizyolojik ihtiyaçlar temel basamakta yer alır. Bu tarihsel model, her bireyin ihtiyaçlarını değişmez bir sırayla karşıladığını kanıtlamaz." },
    { course: "Psikoloji", author: "psiko_bilim", img: null, blank: "Piaget", wrong: ["Vygotsky", "Erikson", "Bandura"], text: "Piaget'ye göre çocuklar bilişsel gelişimde dört evreden geçer; ilk evre duyusal-motor dönemdir." },
    { course: "Psikoloji", author: "psiko_bilim", img: "https://commons.wikimedia.org/wiki/Special:FilePath/B.F._Skinner_at_Harvard_circa_1950.jpg?width=1280", blank: "Skinner", wrong: ["Watson", "Pavlov", "Freud"], text: "Skinner, davranışların pekiştirme ve ceza yoluyla şekillendiğini savunan edimsel koşullanma kuramını geliştirmiştir." },
    { course: "Psikoloji", author: "psiko_bilim", img: null, blank: "Stroop", wrong: ["Zeigarnik", "Asch", "Milgram"], text: "Stroop Etkisi'nde kelimenin anlamı ile yazıldığı renk uyuşmadığında, rengi söyleme süresi uzar." },
    { course: "Psikoloji", author: "psiko_bilim", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Stanley_Milgram.jpg?width=1280", blank: "Milgram", wrong: ["Asch", "Zimbardo", "Pavlov"], source: "https://doi.org/10.1037/h0040525", text: "Milgram’ın itaat deneylerinde katılımcılardan, başka birine elektrik şoku verdiğine inandıkları düzeneği kullanmaları istendi. Şoklar gerçek değildi; çalışma otoriteye uyma davranışını araştırıyordu." },
    { course: "Astronomi", author: "uzay_bilim", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Venus-real_color.jpg?width=1280", blank: "Venüs", wrong: ["Mars", "Jüpiter", "Neptün"], text: "Güneş'e en yakın gezegen Merkür'dür; ancak Güneş Sistemi'nin en sıcak gezegeni Venüs'tür." },
    { course: "Astronomi", author: "uzay_bilim", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Milky_Way_Arch.jpg?width=1280", blank: "sarmal", wrong: ["eliptik", "düzensiz", "küresel"], text: "Samanyolu, içinde Güneş Sistemi'nin de bulunduğu sarmal biçimli bir gökadadır." },
    { course: "Astronomi", author: "uzay_bilim", img: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg?width=1280", blank: "8", wrong: ["3", "15", "24"], text: "Işık, Güneş'ten Dünya'ya yaklaşık 8 dakikada ulaşır." },
    { course: "Astronomi", author: "uzay_bilim", img: "https://commons.wikimedia.org/wiki/Special:FilePath/OSIRIS_Mars_true_color.jpg?width=1280", blank: "demir", wrong: ["bakır", "kükürt", "karbon"], text: "Mars'ın kırmızı rengi, yüzeyindeki demir oksit yani pastan kaynaklanır." },
    { course: "Astronomi", author: "uzay_bilim", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Saturn_during_Equinox.jpg?width=1280", blank: "buz", wrong: ["kum", "kömür", "metal"], text: "Satürn'ün halkaları büyük oranda buz parçacıklarından oluşur." },
    { course: "Biyoloji", author: "genetik_kod", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Photosynthesis_en.svg?width=1280", blank: "karbondioksit", wrong: ["azot", "hidrojen", "metan"], text: "Fotosentezde bitkiler karbondioksit ve suyu kullanarak glikoz ve oksijen üretir." },
    { course: "Biyoloji", author: "genetik_kod", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Mitochondria%2C_mammalian_lung_-_TEM_(2).jpg?width=1280", blank: "mitokondridir", wrong: ["ribozomdur", "lizozomdur", "çekirdektir"], text: "Hücrenin enerji santrali olarak bilinen organel mitokondridir." },
    { course: "Biyoloji", author: "genetik_kod", img: "https://commons.wikimedia.org/wiki/Special:FilePath/DNA_Structure%2BKey%2BLabelled.pn_NoBB.png?width=1280", blank: "1953", wrong: ["1859", "1928", "1969"], source: "https://www.nature.com/articles/171737a0", text: "DNA’nın çift sarmal modeli 1953 yılında Watson ve Crick tarafından önerilmiştir. Franklin ve Wilkins’in X ışını çalışmaları bu yapının anlaşılmasına önemli katkı sağlamıştır." },
    { course: "Biyoloji", author: "genetik_kod", img: null, blank: "evrensel", wrong: ["yerel", "geçici", "genetik"], source: "https://www.redcrossblood.org/donate-blood/blood-types.html", text: "0 Rh negatif, ABO ve Rh açısından evrensel eritrosit vericisi olarak bilinir. Bu ifade tüm kan bileşenleri için geçerli değildir; güvenli nakilde uygunluk değerlendirilir." },
    { course: "Biyoloji", author: "genetik_kod", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Charles_Darwin_seated_crop.jpg?width=1280", blank: "Darwin", wrong: ["Lamarck", "Mendel", "Pasteur"], text: "Darwin, 1859'da yayımladığı Türlerin Kökeni adlı eserinde doğal seçilim kuramını açıklamıştır." },
    { course: "Biyoloji", author: "genetik_kod", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Gregor_Mendel.png?width=1280", blank: "bezelye", wrong: ["mısır", "buğday", "fasulye"], text: "Mendel, bezelye bitkileriyle yaptığı deneylerle kalıtımın temel yasalarını ortaya koymuştur." },
    { course: "Sanat", author: "ressamlar_dernegi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Leonardo_da_Vinci_(1452-1519)_-_The_Last_Supper_(1495-1498).jpg?width=1280", blank: "Milano", wrong: ["Roma", "Floransa", "Venedik"], text: "Leonardo da Vinci'nin Son Akşam Yemeği adlı duvar resmi, Milano'daki bir manastırın yemekhanesindedir." },
    { course: "Sanat", author: "ressamlar_dernegi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Les_Demoiselles_d%27Avignon.jpg?width=1280", blank: "Kübizm", wrong: ["Barok", "Dadaizm", "Romantizm"], text: "Pablo Picasso, Kübizm akımının öncülerinden biridir." },
    { course: "Sanat", author: "ressamlar_dernegi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Claude_Monet%2C_Impression%2C_soleil_levant.jpg?width=1280", blank: "Empresyonizm", wrong: ["Kübizm", "Dadaizm", "Romantizm"], text: "Claude Monet'nin İzlenim, Gün Doğumu tablosu, Empresyonizm akımına adını vermiştir." },
    { course: "Sanat", author: "ressamlar_dernegi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg?width=1280", blank: "İtalya", wrong: ["Fransa", "İngiltere", "Almanya"], text: "Rönesans, 14. yüzyılda İtalya'da başlayan ve antik kültüre dönüşü öne çıkaran sanat hareketidir." },
    { course: "Sanat", author: "ressamlar_dernegi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Persistence_of_Memory.jpg?width=1280", blank: "Sürrealizm", wrong: ["Kübizm", "Barok", "Fovizm"], text: "Salvador Dalí gibi ressamların öncülüğünü yaptığı Sürrealizm, rüyaları ve bilinçdışını resme taşır." },
    { course: "Felsefe", author: "dusunce_kosesi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Aristotle_Altemps_Inv8575.jpg?width=1280", blank: "İskender", wrong: ["Sezar", "Napolyon", "Hannibal"], text: "Aristoteles, Makedonya Kralı Büyük İskender'in hocası olmuştur." },
    { course: "Felsefe", author: "dusunce_kosesi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Kant_gemaelde_3.jpg?width=1280", blank: "eleştiricilik", wrong: ["şüphecilik", "varoluşçuluk", "pragmatizm"], text: "Kant'a göre bilgi hem deneyimden hem de aklın kendi kategorilerinden doğar; bu görüşe eleştiricilik denir." },
    { course: "Felsefe", author: "dusunce_kosesi", img: null, blank: "Thales", wrong: ["Pisagor", "Herakleitos", "Demokritos"], text: "Antik Yunan düşüncesinin öncülerinden Thales, doğadaki varlıkların temel ilkesini suyla açıklamıştır." },
    { course: "Felsefe", author: "dusunce_kosesi", img: null, blank: "ebelik", wrong: ["hekimlik", "öğretmenlik", "kâtiplik"], text: "Sokrates'in sorularla doğruyu ortaya çıkaran yöntemine ebelik yöntemi denir." },
    { course: "Felsefe", author: "dusunce_kosesi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Nietzsche187a.jpg?width=1280", blank: "Nietzsche", wrong: ["Kant", "Hegel", "Sartre"], text: "Nietzsche, 'Tanrı öldü' sözüyle geleneksel değerlerin çöküşüne dikkat çekmiştir." },
    { course: "Fizik", author: "kuantum_fizik", img: "https://commons.wikimedia.org/wiki/Special:FilePath/GodfreyKneller-IsaacNewton-1689.jpg?width=1280", blank: "eylemsizlik", wrong: ["sürtünme", "momentum", "yerçekimi"], text: "Newton’un birinci yasasındaki eylemsizlik ilkesine göre, bir cisme etki eden net dış kuvvet sıfırsa cisim durgunluğunu veya sabit hızlı doğrusal hareketini korur." },
    { course: "Fizik", author: "kuantum_fizik", img: null, blank: "amperdir", wrong: ["voltur", "ohmdur", "jouledir"], text: "Elektrik akımının birimi amperdir." },
    { course: "Fizik", author: "kuantum_fizik", img: null, blank: "boşlukta", wrong: ["suda", "havada", "çelikte"], text: "Ses dalgalarının ilerleyebilmesi için bir ortam gerekir; bu yüzden ses boşlukta yayılamaz." },
    { course: "Fizik", author: "kuantum_fizik", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Albert_Einstein_Head.jpg?width=1280", blank: "Einstein", wrong: ["Newton", "Bohr", "Galileo"], text: "Einstein'ın görelilik kuramına göre kütle ve enerji denktir; bu ilişki E=mc² ile ifade edilir." },
    { course: "Fizik", author: "kuantum_fizik", img: null, blank: "kelvindir", wrong: ["celsiustur", "fahrenheittir", "jouledir"], text: "Sıcaklığın SI birimi kelvindir." },
    { course: "Fizik", author: "kuantum_fizik", img: null, blank: "kırılma", wrong: ["yansıma", "soğurma", "saçılma"], text: "Işığın iki ortam arasında yayılma hızı değiştiğinde, eğik gelişte yönünün de değişmesine kırılma denir. Yüzeye dik gelen ışının doğrultusu değişmeyebilir." },
    { course: "Kimya", author: "kimyasal_bag", img: null, blank: "hidrojendir", wrong: ["helyumdur", "oksijendir", "lityumdur"], text: "Periyodik tabloda atom numarası 1 olan element hidrojendir." },
    { course: "Kimya", author: "kimyasal_bag", img: null, blank: "7", wrong: ["0", "10", "14"], source: "https://www.nist.gov/document/accumet-research-model-ar25-ph-meter-manual", text: "25 °C’de nötr bir sulu çözeltinin pH değeri yaklaşık 7 olarak alınır. Nötr pH, sıcaklık değiştiğinde farklı bir değer olabilir." },
    { course: "Kimya", author: "kimyasal_bag", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Salt_shaker_on_white_background.jpg?width=1280", blank: "sodyum", wrong: ["potasyum", "kalsiyum", "magnezyum"], text: "Sofra tuzunun kimyasal adı sodyum klorürdür." },
    { course: "Kimya", author: "kimyasal_bag", img: null, blank: "Au", wrong: ["Ag", "Al", "Fe"], text: "Altının simgesi Au, gümüşün simgesi Ag'dir." },
    { course: "Kimya", author: "kimyasal_bag", img: null, blank: "oksijen", wrong: ["azot", "hidrojen", "helyum"], text: "Demirin paslanması, demirin oksijen ve nemle tepkimeye girmesi sonucu oluşur." },
    { course: "Kimya", author: "kimyasal_bag", img: null, blank: "süblimleşme", wrong: ["yoğuşma", "erime", "donma"], text: "Katı bir maddenin sıvı hale geçmeden doğrudan gaz hale geçmesine süblimleşme denir." },
    { course: "Matematik", author: "matematik_evi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Pythagorean.svg?width=1280", blank: "Pisagor", wrong: ["Öklid", "Thales", "Arşimet"], text: "Dik üçgende hipotenüsün karesinin dik kenarların kareleri toplamına eşit olduğunu söyleyen teoreme Pisagor teoremi denir." },
    { course: "Matematik", author: "matematik_evi", img: null, blank: "çapına", wrong: ["yarıçapına", "alanına", "köşegenine"], text: "Bir dairenin çevresinin çapına oranı pi sayısını verir." },
    { course: "Matematik", author: "matematik_evi", img: null, blank: "2", wrong: ["1", "3", "5"], text: "En küçük asal sayı 2'dir; 1 asal sayı kabul edilmez." },
    { course: "Matematik", author: "matematik_evi", img: null, blank: "180", wrong: ["90", "270", "360"], text: "Öklid düzleminde bir üçgenin iç açıları toplamı 180 derecedir. Eğri yüzeylerde bu toplam farklı olabilir." },
    { course: "Matematik", author: "matematik_evi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Fibonacci_spiral_34.svg?width=1280", blank: "Fibonacci", wrong: ["Euler", "Gauss", "Fermat"], text: "Fibonacci dizisinde ilk iki terimden sonraki her terim, önceki iki terimin toplamıdır. Yaygın bir başlangıç 0 ve 1 ile kurulur." },
    { course: "Matematik", author: "matematik_evi", img: null, blank: "sıfırıncı", wrong: ["birinci", "ikinci", "üçüncü"], text: "Sıfırdan farklı her sayının sıfırıncı kuvveti 1'e eşittir." },
    { course: "Tıp", author: "anatomi_bilimi", img: null, blank: "femurdur", wrong: ["tibiadır", "humerustur", "radiustur"], text: "İnsan vücudundaki en uzun kemik, uyluk kemiği olan femurdur." },
    { course: "Tıp", author: "anatomi_bilimi", img: null, blank: "trombosit", wrong: ["lökosit", "eritrosit", "lenfosit"], source: "https://www.redcrossblood.org/donate-blood/how-to-donate/types-of-blood-donations/blood-components.html", text: "Pıhtılaşmaya katkı sağlayan küçük hücre parçacıkları trombosit adını taşır. Bunlar kemik iliğindeki megakaryositlerden oluşur." },
    { course: "Tıp", author: "anatomi_bilimi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Heart_diagram-en.svg?width=1280", blank: "kulakçık", wrong: ["kapakçık", "atardamar", "toplardamar"], text: "Kalp dört odacıktan oluşur: iki kulakçık ve iki karıncık." },
    { course: "Tıp", author: "anatomi_bilimi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Alexander_Fleming.jpg?width=1280", blank: "Fleming", wrong: ["Pasteur", "Koch", "Jenner"], text: "Penisilin, 1928'de Alexander Fleming tarafından tesadüfen keşfedilmiş ilk antibiyotiklerdendir." },
    { course: "Tıp", author: "anatomi_bilimi", img: null, blank: "pankreasta", wrong: ["karaciğerde", "böbrekte", "midede"], text: "İnsülin hormonu pankreasta üretilir ve kan şekerini düşürür." },
    { course: "Tıp", author: "anatomi_bilimi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Edward_Jenner.jpg?width=1280", blank: "Jenner", wrong: ["Pasteur", "Fleming", "Salk"], text: "Edward Jenner, 1796'da çiçek hastalığına karşı ilk aşıyı geliştirmiştir." },
    { course: "Müzik", author: "klasik_muzik", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Wolfgang-amadeus-mozart_1.jpg?width=1280", blank: "Mozart", wrong: ["Bach", "Chopin", "Vivaldi"], text: "Mozart, Eine kleine Nachtmusik eseriyle tanınan Klasik dönem bestecisidir." },
    { course: "Müzik", author: "klasik_muzik", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Vivaldi.jpg?width=1280", blank: "Vivaldi", wrong: ["Handel", "Haydn", "Verdi"], text: "Dört Mevsim eserinin bestecisi İtalyan Vivaldi'dir." },
    { course: "Müzik", author: "klasik_muzik", img: null, blank: "yaylı", wrong: ["üflemeli", "vurmalı", "tuşlu"], text: "Keman, viyola, çello ve kontrabas yaylı çalgılar ailesindendir." },
    { course: "Müzik", author: "klasik_muzik", img: null, blank: "forte", wrong: ["allegro", "adagio", "legato"], text: "Müzikte forte güçlü, piano ise hafif çalmayı ifade eden bir terimdir." },
    { course: "Müzik", author: "klasik_muzik", img: null, blank: "Bağlama", wrong: ["Ney", "Kanun", "Darbuka"], text: "Bağlama, Türk halk müziğinin en yaygın telli çalgısıdır." },
    { course: "Mimari", author: "muhendis_bey", img: null, blank: "Selimiye", wrong: ["Sultanahmet", "Beyazıt", "Fatih"], text: "Mimar Sinan'ın kendi ifadesiyle ustalık eseri Edirne'deki Selimiye Camii'dir." },
    { course: "Mimari", author: "muhendis_bey", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Hagia_Sophia_Mars_2013.jpg?width=1280", blank: "537", wrong: ["330", "476", "1071"], text: "Ayasofya, 537 yılında Bizans İmparatoru I. Justinianus döneminde tamamlanmıştır." },
    { course: "Mimari", author: "muhendis_bey", img: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Leaning_Tower_of_Pisa_SB.jpeg?width=1280", blank: "Pisa", wrong: ["Eiffel", "Galata", "Londra"], text: "İtalya'daki Pisa Kulesi, zemini yumuşak olduğu için inşası sırasında eğilmeye başlamış bir çan kulesidir." },
    { course: "Mimari", author: "muhendis_bey", img: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Great_Wall_of_China_at_Jinshanling-edit.jpg?width=1280", blank: "savunma", wrong: ["sulama", "ibadet", "ticaret"], text: "Çin Seddi, kuzeyden gelebilecek saldırılara karşı yüzyıllar boyunca inşa edilmiş devasa bir savunma yapısıdır." },
    { course: "Mimari", author: "muhendis_bey", img: null, blank: "süslü", wrong: ["sade", "kübik", "çıplak"], text: "Barok mimari, süslü ve dramatik biçimleriyle 17. yüzyıl Avrupa'sında öne çıkmıştır." },
    { course: "Teknoloji", author: "yazilim_dunyasi", img: "https://commons.wikimedia.org/wiki/Special:FilePath/Tim_Berners-Lee_CP_2.jpg?width=1280", blank: "1989", wrong: ["1969", "1995", "2004"], text: "World Wide Web, 1989'da Tim Berners-Lee tarafından önerilmiştir." },
    { course: "Teknoloji", author: "yazilim_dunyasi", img: null, blank: "işlemci", wrong: ["bellek", "ekran", "klavye"], text: "Komutları işleyen ve bilgisayarın beyni olarak anılan donanım parçasına işlemci denir." },
    { course: "Teknoloji", author: "yazilim_dunyasi", img: null, blank: "paketler", wrong: ["kablolar", "disketler", "şifreler"], text: "İnternette veriler, küçük parçalara bölünerek paketler halinde iletilir." },
    { course: "Teknoloji", author: "yazilim_dunyasi", img: null, blank: "şifrelenerek", wrong: ["sıkıştırılarak", "yedeklenerek", "hızlandırılarak"], text: "HTTPS'teki S harfi, bağlantının şifrelenerek güvenli hale getirildiğini gösterir." },
    { course: "Teknoloji", author: "yazilim_dunyasi", img: null, blank: "öğrenmesi", wrong: ["yazılımı", "kodlaması", "çizimi"], text: "Verilerdeki örüntülerden yararlanarak bir görevi yerine getiren modeller geliştirilmesine makine öğrenmesi denir. Başarı, kullanılan veri ve öğrenme yöntemine bağlıdır." },
    { course: "Teknoloji", author: "yazilim_dunyasi", img: null, blank: "bayt", wrong: ["kilobit", "piksel", "hertz"], text: "Bilgisayarda 8 bitlik veri bloğuna bayt denir." },
];
