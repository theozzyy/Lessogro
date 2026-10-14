/* Lessogro v53 · 50 özgün akış kartı / 150 soru.
 * Önceki baseFacts kayıtlarına dokunmaz; yalnız kalıcı yeni anahtarları sona ekler.
 * Bir konunun üç sorusu test havuzundadır; feedHidden ile yalnız bir konu kartı akışta görünür.
 * Kaynaklar bilgi doğrulaması içindir; soru ve açıklamalar Lessogro için özgün yazılmıştır. */
(() => {
    'use strict';
    const additions = [
  {
    "key": "v53-matematik-kosullu-olasilik-tablosu-q1",
    "course": "Matematik",
    "author": "matematik_evi",
    "topic": "Koşullu olasılık ve tablo okuma",
    "text": "Bir sınıfta sayısal alanı seçen 30 öğrencinin 18'i satranç kulübündedir. Sayısal alandan rastgele seçilen bir öğrencinin bu kulüpte olma olasılığı 3/5 olarak bulunur.",
    "blank": "3/5",
    "wrong": [
      "2/5",
      "3/10",
      "5/3"
    ],
    "explanation": "Koşul sayısal alanı seçmektir; örnek uzay 30 kişiye daralır. Olasılık 18/30=3/5 olur.",
    "source": "https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [
      "0,6",
      "0.6",
      "18/30"
    ],
    "feedGroupKey": "v53-matematik-kosullu-olasilik-tablosu",
    "feedHidden": false,
    "feedCard": {
      "title": "Koşul değişince örnek uzay da değişir",
      "text": "Koşullu olasılıkta payda bütün evren değil, verilen koşulu sağlayan gruptur: P(A|B)=P(A∩B)/P(B), P(B)>0. Bir tabloyu önce koşula göre daralt, sonra istenen kişileri say. P(A|B) ile P(B|A) genellikle farklıdır. Yerine koymadan seçimlerde ilk sonuç ikinci seçimin olasılığını değiştirebilir; olayları otomatik olarak bağımsız kabul etme.",
      "source": "https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-matematik-uygulama",
      "title": "Matematik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Koşullu olasılık ve tablo okuma · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "geometry",
      "title": "Koşullu olasılık ve tablo okuma",
      "focus": "Koşul değişince örnek uzay da değişir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-matematik-kosullu-olasilik-tablosu-q2",
    "course": "Matematik",
    "author": "matematik_evi",
    "topic": "Koşullu olasılık ve tablo okuma",
    "text": "Torbadaki beş mavi ve üç beyaz bilyeden ilk çekilenin mavi olduğu biliniyor; bilye geri konmuyor. İkinci çekilişin mavi olma olasılığı 4/7 olur.",
    "blank": "4/7",
    "wrong": [
      "5/8",
      "5/7",
      "1/2"
    ],
    "explanation": "İlk mavi çıkarılınca torbada dört mavi ve üç beyaz kalır. Koşula göre toplam yedi bilye vardır.",
    "source": "https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-matematik-kosullu-olasilik-tablosu",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-matematik-uygulama",
      "title": "Matematik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Koşullu olasılık ve tablo okuma · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "geometry",
      "title": "Koşullu olasılık ve tablo okuma",
      "focus": "Koşul değişince örnek uzay da değişir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-matematik-kosullu-olasilik-tablosu-q3",
    "course": "Matematik",
    "author": "matematik_evi",
    "topic": "Koşullu olasılık ve tablo okuma",
    "text": "80 öğrencinin 20'si koroda, 40'ı spor takımında, 10'u her ikisindedir. Korodaki bir öğrencinin spor takımında olma olasılığı, spor takımındakinin koroda olma olasılığının iki katı büyüklüğündedir.",
    "blank": "iki katı",
    "wrong": [
      "dört katı",
      "üç katı",
      "beş katı"
    ],
    "explanation": "İlk koşulda 10/20, ters koşulda 10/40 hesaplanır. 1/2, 1/4'ün iki katıdır; koşulların yönü önemlidir.",
    "source": "https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [
      "2 katı"
    ],
    "feedGroupKey": "v53-matematik-kosullu-olasilik-tablosu",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-matematik-uygulama",
      "title": "Matematik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Koşullu olasılık ve tablo okuma · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "geometry",
      "title": "Koşullu olasılık ve tablo okuma",
      "focus": "Koşul değişince örnek uzay da değişir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-matematik-diziler-modelleme-q1",
    "course": "Matematik",
    "author": "matematik_evi",
    "topic": "Aritmetik ve geometrik dizi modelleri",
    "text": "Bir depodaki miktar ilk gün 80 birimdir ve her gün bir önceki günün yüzde 25'i kadar artar. Üçüncü gün sonunda, ilk günü ilk terim sayınca, miktar 125 birimdir.",
    "blank": "125",
    "wrong": [
      "120",
      "130",
      "160"
    ],
    "explanation": "Artış çarpanı 1,25'tir. İlk gün 80, ikinci gün 100, üçüncü gün 125 olur; yüzde artış bir önceki değere uygulanır.",
    "source": "https://openstax.org/books/college-algebra-2e/pages/9-3-geometric-sequences",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-matematik-diziler-modelleme",
    "feedHidden": false,
    "feedCard": {
      "title": "Sabit artış ile sabit oranı ayırt et",
      "text": "Her adımda aynı miktarın eklenmesi aritmetik, aynı çarpanla değişim geometrik dizi modeli verir. Aritmetikte aₙ=a₁+(n−1)d; geometrikte aₙ=a₁rⁿ⁻¹ kullanılır. Yüzde artışlar başlangıca sürekli uygulanmaz, bir önceki değere uygulanır. Azalan bir dizinin geometrik olması için yalnızca azalması yetmez; ardışık oranların da sabit olması gerekir.",
      "source": "https://openstax.org/books/college-algebra-2e/pages/9-3-geometric-sequences",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-matematik-uygulama",
      "title": "Matematik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Aritmetik ve geometrik dizi modelleri · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "geometry",
      "title": "Aritmetik ve geometrik dizi modelleri",
      "focus": "Sabit artış ile sabit oranı ayırt et",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-matematik-diziler-modelleme-q2",
    "course": "Matematik",
    "author": "matematik_evi",
    "topic": "Aritmetik ve geometrik dizi modelleri",
    "text": "Bir doğrusal tasarruf planında ikinci ayın birikimi 210, beşinci ayın birikimi 345 liradır. Her ay aynı tutar ekleniyorsa sekizinci ayın birikimi 480 liradır.",
    "blank": "480",
    "wrong": [
      "435",
      "525",
      "690"
    ],
    "explanation": "Üç aylık fark 135 olduğundan aylık artış 45'tir. Beşinci aydan sekizinci aya üç artış eklenir: 345+135.",
    "source": "https://openstax.org/books/college-algebra-2e/pages/9-2-arithmetic-sequences",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-matematik-diziler-modelleme",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-matematik-uygulama",
      "title": "Matematik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Aritmetik ve geometrik dizi modelleri · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "geometry",
      "title": "Aritmetik ve geometrik dizi modelleri",
      "focus": "Sabit artış ile sabit oranı ayırt et",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-matematik-diziler-modelleme-q3",
    "course": "Matematik",
    "author": "matematik_evi",
    "topic": "Aritmetik ve geometrik dizi modelleri",
    "text": "Bir ölçüm dizisinin ilk dört terimi 90, 60, 40 ve 80/3'tür. Bu geometrik dizide beşinci terim 160/9 değerini alır.",
    "blank": "160/9",
    "wrong": [
      "20",
      "40/3",
      "120/9"
    ],
    "explanation": "Her terim öncekinin 2/3'üdür. 80/3 ile 2/3 çarpılınca 160/9 elde edilir.",
    "source": "https://openstax.org/books/college-algebra-2e/pages/9-3-geometric-sequences",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-matematik-diziler-modelleme",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-matematik-uygulama",
      "title": "Matematik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Aritmetik ve geometrik dizi modelleri · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "geometry",
      "title": "Aritmetik ve geometrik dizi modelleri",
      "focus": "Sabit artış ile sabit oranı ayırt et",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-matematik-rasyonel-esitsizlik-sinir-q1",
    "course": "Matematik",
    "author": "matematik_evi",
    "topic": "Rasyonel eşitsizlik ve tanım kısıtı",
    "text": "(x−2)/(x+1) ≥ 0 eşitsizliğinin çözüm kümesi, paydanın sıfır olduğu nokta dışlanarak, (−∞,−1) ∪ [2,∞) olur.",
    "blank": "(−∞,−1) ∪ [2,∞)",
    "wrong": [
      "[−1,2]",
      "(−1,2)",
      "(−∞,−1] ∪ (2,∞)"
    ],
    "explanation": "İşaret kritik değerlerin dışında pozitiftir. Payın kökü 2 eşitlik nedeniyle alınır; −1 tanımsız olduğu için alınmaz.",
    "source": "https://www.wtamu.edu/academic/anns/mps/math/mathlab/col_algebra/col_alg_tut23b_ratineq.htm",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [
      "x < -1 veya x >= 2",
      "(-∞,-1) ∪ [2,∞)"
    ],
    "feedGroupKey": "v53-matematik-rasyonel-esitsizlik-sinir",
    "feedHidden": false,
    "feedCard": {
      "title": "İşaret tablosunda yasak değerleri unutma",
      "text": "Rasyonel eşitsizlikte ifade tek tarafta ve tek kesirde toplanır; pay ile paydanın kökleri sayı doğrusunu aralıklara ayırır. Paydanın sıfır olduğu değerler her zaman dışlanır. Sadeleşen bir çarpan, ilk ifadenin tanım kısıtını ortadan kaldırmaz. İşareti bilinmeyen payda ile doğrudan çarpmak yerine işaret tablosu kullanmak eşitsizliğin yönünü korur.",
      "source": "https://www.wtamu.edu/academic/anns/mps/math/mathlab/col_algebra/col_alg_tut23b_ratineq.htm",
      "level": "Zor",
      "exams": [
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-matematik-uygulama",
      "title": "Matematik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Rasyonel eşitsizlik ve tanım kısıtı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "geometry",
      "title": "Rasyonel eşitsizlik ve tanım kısıtı",
      "focus": "İşaret tablosunda yasak değerleri unutma",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-matematik-rasyonel-esitsizlik-sinir-q2",
    "course": "Matematik",
    "author": "matematik_evi",
    "topic": "Rasyonel eşitsizlik ve tanım kısıtı",
    "text": "(x²−9)/(x−3) < 0 eşitsizliğinde sadeleştirme yapılırken başlangıçtaki tanım kısıtı korunur. Çözüm kümesi (−∞,−3) olarak bulunur.",
    "blank": "(−∞,−3)",
    "wrong": [
      "(−∞,3)",
      "(−3,3)",
      "[−3,∞)"
    ],
    "explanation": "x≠3 koşuluyla ifade x+3'tür. x+3<0, x<−3 verir; −3 katı eşitsizlikten dolayı dışlanır.",
    "source": "https://www.wtamu.edu/academic/anns/mps/math/mathlab/col_algebra/col_alg_tut23b_ratineq.htm",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [
      "x < -3",
      "(-∞,-3)"
    ],
    "feedGroupKey": "v53-matematik-rasyonel-esitsizlik-sinir",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-matematik-uygulama",
      "title": "Matematik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Rasyonel eşitsizlik ve tanım kısıtı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "geometry",
      "title": "Rasyonel eşitsizlik ve tanım kısıtı",
      "focus": "İşaret tablosunda yasak değerleri unutma",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-matematik-rasyonel-esitsizlik-sinir-q3",
    "course": "Matematik",
    "author": "matematik_evi",
    "topic": "Rasyonel eşitsizlik ve tanım kısıtı",
    "text": "(x−4)²/(x+2) ≤ 0 eşitsizliğinde çift katlı pay kökü işareti değiştirmez. Negatif aralığa eklenen tek nokta dikkate alındığında çözüm (−∞,−2) ∪ {4} olur.",
    "blank": "(−∞,−2) ∪ {4}",
    "wrong": [
      "(−∞,−2)",
      "(−2,4]",
      "[−2,∞)"
    ],
    "explanation": "Pay negatif olamaz. Payda negatifken kesir negatiftir; ayrıca x=4'te kesir sıfırdır. x=−2 tanımsızdır.",
    "source": "https://www.wtamu.edu/academic/anns/mps/math/mathlab/col_algebra/col_alg_tut23b_ratineq.htm",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [
      "x < -2 veya x = 4",
      "(-∞,-2) ∪ {4}"
    ],
    "feedGroupKey": "v53-matematik-rasyonel-esitsizlik-sinir",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-matematik-uygulama",
      "title": "Matematik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Rasyonel eşitsizlik ve tanım kısıtı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "geometry",
      "title": "Rasyonel eşitsizlik ve tanım kısıtı",
      "focus": "İşaret tablosunda yasak değerleri unutma",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-matematik-agirlikli-karisim-q1",
    "course": "Matematik",
    "author": "matematik_evi",
    "topic": "Karışım problemleri ve ağırlıklı oran",
    "text": "Kütlece yüzde 10 tuz içeren 200 g çözelti, yüzde 30 tuz içeren 300 g çözeltiyle kayıpsız karıştırılıyor. Yeni karışımın tuz yüzdesi 22 olur.",
    "blank": "22",
    "wrong": [
      "20",
      "24",
      "40"
    ],
    "explanation": "Tuz kütleleri 20 ve 90 gramdır. 110/500×100=22; miktarlar eşit olmadığından yüzdelerin ortalaması alınmaz.",
    "source": "https://openstax.org/books/intermediate-algebra-2e/pages/4-3-solve-mixture-applications-with-systems-of-equations",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "KPSS"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-matematik-agirlikli-karisim",
    "feedHidden": false,
    "feedCard": {
      "title": "Karışım oranında miktarların ağırlığı",
      "text": "Karışımın oranını bulurken bileşen oranlarının basit ortalaması ancak eşit miktarlar karıştırıldığında geçerlidir. Önce her bölümdeki saf madde miktarını hesapla; bunları toplam karışım miktarına böl. Su eklenmesi saf maddeyi artırmaz. Su buharlaştırıldığı ve çözünenin kaybolmadığı kabulünde ise pay aynı kalır, toplam kütle azalır ve derişim yükselir.",
      "source": "https://openstax.org/books/intermediate-algebra-2e/pages/4-3-solve-mixture-applications-with-systems-of-equations",
      "level": "Orta",
      "exams": [
        "TYT",
        "KPSS"
      ]
    },
    "expansionUnit": {
      "id": "v53-matematik-uygulama",
      "title": "Matematik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Karışım problemleri ve ağırlıklı oran · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "geometry",
      "title": "Karışım problemleri ve ağırlıklı oran",
      "focus": "Karışım oranında miktarların ağırlığı",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-matematik-agirlikli-karisim-q2",
    "course": "Matematik",
    "author": "matematik_evi",
    "topic": "Karışım problemleri ve ağırlıklı oran",
    "text": "Kütlece yüzde 18 tuz içeren 400 g çözeltinin oranını yüzde 12'ye indirmek için, tuz kaybı olmadan, 200 g saf su eklenmelidir.",
    "blank": "200",
    "wrong": [
      "100",
      "150",
      "300"
    ],
    "explanation": "Tuz kütlesi 72 gramdır. Hedef toplam kütle 72/0,12=600 gram olduğundan 600−400 gram su gerekir.",
    "source": "https://openstax.org/books/intermediate-algebra-2e/pages/4-3-solve-mixture-applications-with-systems-of-equations",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "KPSS"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-matematik-agirlikli-karisim",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-matematik-uygulama",
      "title": "Matematik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Karışım problemleri ve ağırlıklı oran · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "geometry",
      "title": "Karışım problemleri ve ağırlıklı oran",
      "focus": "Karışım oranında miktarların ağırlığı",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-matematik-agirlikli-karisim-q3",
    "course": "Matematik",
    "author": "matematik_evi",
    "topic": "Karışım problemleri ve ağırlıklı oran",
    "text": "Kütlece yüzde 16 tuz içeren 250 g çözeltiden yalnızca 50 g su buharlaşıyor. Çözünen kaybı yoksa son çözeltinin tuz yüzdesi 20 olur.",
    "blank": "20",
    "wrong": [
      "12,8",
      "16",
      "24"
    ],
    "explanation": "Başlangıçta 40 gram tuz vardır; buharlaşmayla tuz değişmez. Kalan 200 gram çözeltide 40/200×100=20 bulunur.",
    "source": "https://openstax.org/books/intermediate-algebra-2e/pages/4-3-solve-mixture-applications-with-systems-of-equations",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "KPSS"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-matematik-agirlikli-karisim",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-matematik-uygulama",
      "title": "Matematik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Karışım problemleri ve ağırlıklı oran · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "geometry",
      "title": "Karışım problemleri ve ağırlıklı oran",
      "focus": "Karışım oranında miktarların ağırlığı",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-matematik-parabol-kisitli-minimum-q1",
    "course": "Matematik",
    "author": "matematik_evi",
    "topic": "Parabolde tepe noktası ve sınırlı aralık",
    "text": "f(x)=x²−8x+19 fonksiyonunda x yalnızca [0,3] aralığında alınabiliyor. Bu aralıktaki en küçük fonksiyon değeri 4 olur.",
    "blank": "4",
    "wrong": [
      "3",
      "6",
      "19"
    ],
    "explanation": "f(x)=(x−4)²+3'tür. Tepe noktası aralık dışındadır; fonksiyon aralıkta azalır ve x=3'te minimum 4 alınır.",
    "source": "https://openstax.org/books/college-algebra-2e/pages/5-1-quadratic-functions",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-matematik-parabol-kisitli-minimum",
    "feedHidden": false,
    "feedCard": {
      "title": "Tepe noktası her zaman kullanılabilir mi?",
      "text": "a>0 olan ikinci derece fonksiyonun tüm gerçek sayılardaki minimumu tepe noktasındadır. Ancak uygulama değişkeni bir aralıkla kısıtlıysa tepe noktasının bu aralığa girip girmediğini denetle; uç değerleri de karşılaştır. Tam sayılı üretim gibi koşullarda gerçek sayılarda bulunan sonuç doğrudan alınamaz. Kareye tamamlama, hem minimumu hem simetriyi görünür kılar.",
      "source": "https://openstax.org/books/college-algebra-2e/pages/5-1-quadratic-functions",
      "level": "Zor",
      "exams": [
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-matematik-uygulama",
      "title": "Matematik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Parabolde tepe noktası ve sınırlı aralık · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "geometry",
      "title": "Parabolde tepe noktası ve sınırlı aralık",
      "focus": "Tepe noktası her zaman kullanılabilir mi?",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-matematik-parabol-kisitli-minimum-q2",
    "course": "Matematik",
    "author": "matematik_evi",
    "topic": "Parabolde tepe noktası ve sınırlı aralık",
    "text": "Çevresi 30 birim olan dikdörtgende bir kenar x, diğeri 15−x'tir. Pozitif tam sayı kenarlar için ulaşılabilecek en büyük alan 56 birimkaredir.",
    "blank": "56",
    "wrong": [
      "54",
      "55",
      "56,25"
    ],
    "explanation": "Alan x(15−x), gerçek sayılarda x=7,5'te en büyüktür. Tam sayı kısıtıyla x=7 veya 8 seçilir ve alan 7×8 olur.",
    "source": "https://openstax.org/books/college-algebra-2e/pages/5-1-quadratic-functions",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-matematik-parabol-kisitli-minimum",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-matematik-uygulama",
      "title": "Matematik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Parabolde tepe noktası ve sınırlı aralık · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "geometry",
      "title": "Parabolde tepe noktası ve sınırlı aralık",
      "focus": "Tepe noktası her zaman kullanılabilir mi?",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-matematik-parabol-kisitli-minimum-q3",
    "course": "Matematik",
    "author": "matematik_evi",
    "topic": "Parabolde tepe noktası ve sınırlı aralık",
    "text": "f(x)=2x²−12x+23 için f(t)=f(5) ve t≠5 koşulları veriliyor. Parabolün simetrisi kullanıldığında t değeri bir olarak bulunur.",
    "blank": "bir",
    "wrong": [
      "üç",
      "altı",
      "yedi"
    ],
    "explanation": "Simetri ekseni x=3'tür. 5'in bu eksene göre simetriği 2×3−5=1'dir.",
    "source": "https://openstax.org/books/college-algebra-2e/pages/5-1-quadratic-functions",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [
      "1"
    ],
    "feedGroupKey": "v53-matematik-parabol-kisitli-minimum",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-matematik-uygulama",
      "title": "Matematik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Parabolde tepe noktası ve sınırlı aralık · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "geometry",
      "title": "Parabolde tepe noktası ve sınırlı aralık",
      "focus": "Tepe noktası her zaman kullanılabilir mi?",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-psikoloji-ornekleme-yanliligi-q1",
    "course": "Psikoloji",
    "author": "psiko_bilim",
    "topic": "Örneklem temsili ve genelleme",
    "text": "Tüm lise öğrencilerinin uyku alışkanlığını araştıran anket yalnızca gece açık bir çalışma forumunda yayımlanıyor. On bin yanıt alınması, anketteki seçilim yanlılığını tek başına ortadan kaldırmaz.",
    "blank": "seçilim yanlılığını",
    "wrong": [
      "gruplara rastgele atamayı",
      "ölçüm birimini",
      "deneysel müdahaleyi"
    ],
    "explanation": "Foruma gece girenler tüm öğrencilerle aynı dağılımı göstermeyebilir. Büyük sayı, ulaşılmayan öğrencileri temsil etmeyi garanti etmez.",
    "source": "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "örnekleme yanlılığını",
      "örneklem yanlılığını"
    ],
    "feedGroupKey": "v53-psikoloji-ornekleme-yanliligi",
    "feedHidden": false,
    "feedCard": {
      "title": "Çok katılımcı, doğru örneklem demek değildir",
      "text": "Bir araştırmayı genellerken katılımcı sayısı kadar kimlerin seçilebildiğine de bakılır. Sadece gönüllülerin veya kolay ulaşılan kişilerin yanıtları hedef toplumu temsil etmeyebilir. Örneklemi büyütmek sistematik dışlamayı kendiliğinden düzeltmez. Rastgele örnekleme temsil sorununa, koşullara rastgele atama ise grupların başlangıç farklarına yöneliktir; bu iki yöntem birbirinin yerine geçmez.",
      "source": "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling",
      "level": "Orta-zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-psikoloji-uygulama",
      "title": "Psikoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Örneklem temsili ve genelleme · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Örneklem temsili ve genelleme",
      "focus": "Çok katılımcı, doğru örneklem demek değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-psikoloji-ornekleme-yanliligi-q2",
    "course": "Psikoloji",
    "author": "psiko_bilim",
    "topic": "Örneklem temsili ve genelleme",
    "text": "Araştırmacı gönüllü bir üniversite grubunu iki koşula kura ile ayırıyor. Kura, deney gruplarını karşılaştırmayı güçlendirse de sonuçların bütün yetişkinlere genellenmesini garanti etmez.",
    "blank": "genellenmesini",
    "wrong": [
      "ölçülmesini",
      "kaydedilmesini",
      "karşılaştırılmasını"
    ],
    "explanation": "Rastgele atama koşullar arasındaki farkları azaltır. Gönüllü üniversite örnekleminin hedef yetişkin nüfusu temsil etmesi ayrı bir sorudur.",
    "source": "https://openstax.org/books/psychology-2e/pages/2-3-analyzing-findings",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "genelleştirilmesini"
    ],
    "feedGroupKey": "v53-psikoloji-ornekleme-yanliligi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-psikoloji-uygulama",
      "title": "Psikoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Örneklem temsili ve genelleme · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Örneklem temsili ve genelleme",
      "focus": "Çok katılımcı, doğru örneklem demek değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-psikoloji-ornekleme-yanliligi-q3",
    "course": "Psikoloji",
    "author": "psiko_bilim",
    "topic": "Örneklem temsili ve genelleme",
    "text": "Bir okulun üç sınıf düzeyinden de öğrenci seçmek isteyen araştırmacı, her düzeyin öğrenci sayısıyla orantılı rastgele seçim yapıyor. Bu düzenleme tabakalı örnekleme örneğidir.",
    "blank": "tabakalı örnekleme",
    "wrong": [
      "kolayda örnekleme",
      "gönüllü katılım örneklemesi",
      "yalnızca rastgele atama"
    ],
    "explanation": "Önce sınıf düzeyi tabakaları oluşturulur, sonra her tabakadan rastgele öğrenci seçilir; yalnız en kolay ulaşılan sınıf alınmaz.",
    "source": "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "tabakalı örneklem"
    ],
    "feedGroupKey": "v53-psikoloji-ornekleme-yanliligi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-psikoloji-uygulama",
      "title": "Psikoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Örneklem temsili ve genelleme · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Örneklem temsili ve genelleme",
      "focus": "Çok katılımcı, doğru örneklem demek değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-psikoloji-cift-kor-beklenti-q1",
    "course": "Psikoloji",
    "author": "psiko_bilim",
    "topic": "Körleme ve beklenti etkileri",
    "text": "İki farklı çalışma yönteminin etkisi ölçülürken sonuçları puanlayan kişi, hangi öğrencinin hangi yöntemi kullandığını bilmiyor. Bu önlem öncelikle değerlendirici beklentisini sınırlar.",
    "blank": "değerlendirici beklentisini",
    "wrong": [
      "katılımcı sayısındaki azlığı",
      "hedef toplumun büyüklüğünü",
      "test süresinin uzunluğunu"
    ],
    "explanation": "Koşulu bilmeyen değerlendirici, belirsiz bir yanıtı belirli yöntem lehine yorumlama eğiliminden daha iyi korunur.",
    "source": "https://openstax.org/books/psychology-2e/pages/2-3-analyzing-findings",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [
      "araştırmacı beklentisini",
      "değerlendirici yanlılığını"
    ],
    "feedGroupKey": "v53-psikoloji-cift-kor-beklenti",
    "feedHidden": false,
    "feedCard": {
      "title": "Beklenti etkisini araştırma tasarımından ayır",
      "text": "Çift kör araştırmada katılımcılar ile uygulama veya değerlendirmede görevli araştırmacılar kimin hangi koşulda olduğunu bilmez. Amaç beklentinin yanıt ve değerlendirmeyi etkilemesini sınırlamaktır. Körleme, rastgele atama veya uygun karşılaştırma grubunun yerini tutmaz. Tek gruptaki iyileşme özgül etkiyi kanıtlamaz; doğal değişim de incelenir.",
      "source": "https://openstax.org/books/psychology-2e/pages/2-3-analyzing-findings",
      "level": "Orta",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-psikoloji-uygulama",
      "title": "Psikoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Körleme ve beklenti etkileri · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Körleme ve beklenti etkileri",
      "focus": "Beklenti etkisini araştırma tasarımından ayır",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-psikoloji-cift-kor-beklenti-q2",
    "course": "Psikoloji",
    "author": "psiko_bilim",
    "topic": "Körleme ve beklenti etkileri",
    "text": "Katılımcılar aldıkları koşulu bilmiyor, fakat sonuçları puanlayan araştırmacı koşul listesini görüyor. Bu düzen, iki taraf da bilgiden uzak tutulmadığı için çift kör değildir.",
    "blank": "çift kör",
    "wrong": [
      "tek kör",
      "karşılaştırmalı",
      "katılımcılı"
    ],
    "explanation": "Çift körlük iki ilgili tarafın da koşul bilgisinden korunmasını gerektirir; yalnız katılımcıların bilmemesi yeterli değildir.",
    "source": "https://openstax.org/books/psychology-2e/pages/2-3-analyzing-findings",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [
      "çift-kör"
    ],
    "feedGroupKey": "v53-psikoloji-cift-kor-beklenti",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-psikoloji-uygulama",
      "title": "Psikoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Körleme ve beklenti etkileri · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Körleme ve beklenti etkileri",
      "focus": "Beklenti etkisini araştırma tasarımından ayır",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-psikoloji-cift-kor-beklenti-q3",
    "course": "Psikoloji",
    "author": "psiko_bilim",
    "topic": "Körleme ve beklenti etkileri",
    "text": "Aynı süre destek alan iki gruptan yalnız biri araştırılan uygulamayı kullanıyor. İki grubun başlangıç ve son değişimlerini karşılaştırmak, tek grubun iyileşmesini doğrudan uygulamaya bağlamaktan daha güçlü kanıt sağlar.",
    "blank": "daha güçlü",
    "wrong": [
      "daha zayıf",
      "kesin ve hatasız",
      "tamamen gereksiz"
    ],
    "explanation": "Karşılaştırma, ortak ilgi ve zamanla değişim gibi açıklamaları ayırmaya yardımcı olur; yine de hiçbir tasarım hatasızlığı garanti etmez.",
    "source": "https://openstax.org/books/psychology-2e/pages/2-3-analyzing-findings",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-psikoloji-cift-kor-beklenti",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-psikoloji-uygulama",
      "title": "Psikoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Körleme ve beklenti etkileri · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Körleme ve beklenti etkileri",
      "focus": "Beklenti etkisini araştırma tasarımından ayır",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-psikoloji-pekistirme-tarifeleri-q1",
    "course": "Psikoloji",
    "author": "psiko_bilim",
    "topic": "Pekiştirme tarifelerinde oran ve aralık",
    "text": "Bir laboratuvar görevinde katılımcı her sekizinci doğru tepkisinden sonra puan alıyor. Burada geçen süre değil tepki sayısı ölçüt olduğu için sabit oranlı tarife kullanılır.",
    "blank": "sabit oranlı",
    "wrong": [
      "sabit aralıklı",
      "değişken oranlı",
      "değişken aralıklı"
    ],
    "explanation": "Ölçüt her seferinde aynı sayıda tepkidir. Sayı oranı, değişmemesi ise sabitliği gösterir.",
    "source": "https://openstax.org/books/psychology-2e/pages/6-3-operant-conditioning",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "sabit oran"
    ],
    "feedGroupKey": "v53-psikoloji-pekistirme-tarifeleri",
    "feedHidden": false,
    "feedCard": {
      "title": "Pekiştirmede sayı mı zaman mı belirleyici?",
      "text": "Pekiştirme tarifeleri iki ayrımla okunur: oran tarifesinde davranış sayısı, aralık tarifesinde geçen süre belirleyicidir; sabit tarifede ölçüt öngörülebilir, değişken tarifede farklılaşır. Süre dolunca ödülün kendiliğinden verilmesi ile süre dolduktan sonraki ilk uygun davranışın pekiştirilmesi aynı düzen değildir. Bir uyaranın ödül sayılması için davranışı gerçekten artırması gerekir.",
      "source": "https://openstax.org/books/psychology-2e/pages/6-3-operant-conditioning",
      "level": "Orta-zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-psikoloji-uygulama",
      "title": "Psikoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Pekiştirme tarifelerinde oran ve aralık · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Pekiştirme tarifelerinde oran ve aralık",
      "focus": "Pekiştirmede sayı mı zaman mı belirleyici?",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-psikoloji-pekistirme-tarifeleri-q2",
    "course": "Psikoloji",
    "author": "psiko_bilim",
    "topic": "Pekiştirme tarifelerinde oran ve aralık",
    "text": "Bir düzenekte, önceki pekiştirmeden sonra bazen dört bazen yedi dakika geçince yapılan ilk uygun tepki pekiştiriliyor. Bu düzen değişken aralıklı tarife örneğidir.",
    "blank": "değişken aralıklı",
    "wrong": [
      "sabit oranlı",
      "değişken oranlı",
      "sabit aralıklı"
    ],
    "explanation": "Pekiştirme için beklenen süre değişir; belirli sayıda tepki istenmez. Bu yüzden tarife değişken aralıklıdır.",
    "source": "https://openstax.org/books/psychology-2e/pages/6-3-operant-conditioning",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "değişken aralık"
    ],
    "feedGroupKey": "v53-psikoloji-pekistirme-tarifeleri",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-psikoloji-uygulama",
      "title": "Psikoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Pekiştirme tarifelerinde oran ve aralık · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Pekiştirme tarifelerinde oran ve aralık",
      "focus": "Pekiştirmede sayı mı zaman mı belirleyici?",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-psikoloji-pekistirme-tarifeleri-q3",
    "course": "Psikoloji",
    "author": "psiko_bilim",
    "topic": "Pekiştirme tarifelerinde oran ve aralık",
    "text": "Bir görevde her on dakikalık süre dolduktan sonraki ilk tepki pekiştiriliyor. Katılımcının erken verdiği çok sayıda tepkinin ödül zamanını öne çekmemesi, aralık ölçütünün kullanıldığını gösterir.",
    "blank": "aralık",
    "wrong": [
      "oran",
      "sürekli pekiştirme",
      "yalnız tepki sayısı"
    ],
    "explanation": "Süre tamamlanmadan yapılan ek tepkiler ölçütü tamamlamaz. Oran tarifesinde ise belirleyici olan tepki sayısıdır.",
    "source": "https://openstax.org/books/psychology-2e/pages/6-3-operant-conditioning",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-psikoloji-pekistirme-tarifeleri",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-psikoloji-uygulama",
      "title": "Psikoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Pekiştirme tarifelerinde oran ve aralık · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Pekiştirme tarifelerinde oran ve aralık",
      "focus": "Pekiştirmede sayı mı zaman mı belirleyici?",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-psikoloji-sinyal-karar-olcutu-q1",
    "course": "Psikoloji",
    "author": "psiko_bilim",
    "topic": "Sinyal belirleme ve karar ölçütü",
    "text": "Sinyalin bulunmadığı 60 denemenin 12'sinde katılımcı 'var' yanıtı veriyor. Bu koşuldaki yanlış alarm oranı yüzde 20 olarak hesaplanır.",
    "blank": "20",
    "wrong": [
      "12",
      "25",
      "80"
    ],
    "explanation": "Yanlış alarm paydası sinyal olmayan denemelerdir. 12/60×100=20 hesaplanır; bütün denemelerin sayısı kullanılmaz.",
    "source": "https://www.cns.nyu.edu/~david/handouts/sdt/sdt.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-psikoloji-sinyal-karar-olcutu",
    "feedHidden": false,
    "feedCard": {
      "title": "Duyarlılık ile karar eğilimini ayır",
      "text": "Sinyal belirleme görevinde gerçek durum ile verilen yanıt ayrı eksenlerdir: isabet, kaçırma, yanlış alarm ve doğru ret oluşabilir. Daha sık 'var' demek isabeti yükseltirken yanlış alarmı da yükseltebilir; bu tek başına ayırt etme becerisinin arttığını göstermez. Duyarlılık ve karar ölçütünü ayırmak için hem sinyal varken hem yokken verilen yanıtları incelemek gerekir.",
      "source": "https://www.cns.nyu.edu/~david/handouts/sdt/sdt.html",
      "level": "Zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-psikoloji-uygulama",
      "title": "Psikoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Sinyal belirleme ve karar ölçütü · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Sinyal belirleme ve karar ölçütü",
      "focus": "Duyarlılık ile karar eğilimini ayır",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-psikoloji-sinyal-karar-olcutu-q2",
    "course": "Psikoloji",
    "author": "psiko_bilim",
    "topic": "Sinyal belirleme ve karar ölçütü",
    "text": "Aynı uyaranlarda 'var' deme ölçütünü düşüren gözlemcinin isabetleriyle yanlış alarmları birlikte artıyor. Bu örüntü tek başına duyarlılık artışından çok karar ölçütünün değişmesine işaret eder.",
    "blank": "karar ölçütünün",
    "wrong": [
      "uyaran şiddetinin",
      "sinyal sayısının",
      "örneklem büyüklüğünün"
    ],
    "explanation": "Ölçütün düşmesi daha fazla 'var' yanıtına neden olur. Sinyal ile gürültünün ayırt edilebilirliği aynı kalmış olabilir.",
    "source": "https://www.cns.nyu.edu/~david/handouts/sdt/sdt.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "acceptedAnswers": [
      "yanıt ölçütünün"
    ],
    "feedGroupKey": "v53-psikoloji-sinyal-karar-olcutu",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-psikoloji-uygulama",
      "title": "Psikoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Sinyal belirleme ve karar ölçütü · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Sinyal belirleme ve karar ölçütü",
      "focus": "Duyarlılık ile karar eğilimini ayır",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-psikoloji-sinyal-karar-olcutu-q3",
    "course": "Psikoloji",
    "author": "psiko_bilim",
    "topic": "Sinyal belirleme ve karar ölçütü",
    "text": "İki gözlemcinin isabet oranı aynı olsa da birinin yanlış alarm oranı bilinmiyor. Yalnız bu bilgiyle iki gözlemcinin ayırt etme duyarlılıklarının eşit olduğu kesinleştirilemez.",
    "blank": "kesinleştirilemez",
    "wrong": [
      "kesinleştirilir",
      "her durumda kabul edilir",
      "denemesiz kanıtlanır"
    ],
    "explanation": "Duyarlılık için yalnız isabetler yeterli değildir; sinyal yokken verilen yanıtlar da bilinmelidir.",
    "source": "https://www.cns.nyu.edu/~david/handouts/sdt/sdt.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "acceptedAnswers": [
      "kanıtlanamaz",
      "belirlenemez"
    ],
    "feedGroupKey": "v53-psikoloji-sinyal-karar-olcutu",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-psikoloji-uygulama",
      "title": "Psikoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Sinyal belirleme ve karar ölçütü · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Sinyal belirleme ve karar ölçütü",
      "focus": "Duyarlılık ile karar eğilimini ayır",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-kimya-sinirlayici-bilesen-verim-q1",
    "course": "Kimya",
    "author": "kimyasal_bag",
    "topic": "Sınırlayıcı bileşen ve tepkime verimi",
    "text": "N₂+3H₂→2NH₃ denklemine göre 4 mol azot ve 9 mol hidrojen tam verimle tepkimeye giriyor. Oluşabilecek amonyak miktarı 6 mol olur.",
    "blank": "6",
    "wrong": [
      "8",
      "9",
      "12"
    ],
    "explanation": "Azot için 4/1, hidrojen için 9/3=3 tepkime birimi bulunur. Hidrojen sınırlar; 3×2 mol amonyak oluşur.",
    "source": "https://openstax.org/books/chemistry-2e/pages/4-4-reaction-yields",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-kimya-sinirlayici-bilesen-verim",
    "feedHidden": false,
    "feedCard": {
      "title": "Ürünü en az sağlayan bileşen sınırı belirler",
      "text": "Sınırlayıcı bileşen, mol sayısı en küçük olan madde olmak zorunda değildir. Her girenin molünü denklem katsayısına bölerek tepkimenin kaç kez gerçekleşebileceğini karşılaştır. En küçük oran teorik ürün miktarını belirler. Gerçek verim, oluşan ürünün teorik ürüne oranıdır; yüzde verimi uygulamak, başlangıçta artan maddeyi baştan sıfır saymak anlamına gelmez.",
      "source": "https://openstax.org/books/chemistry-2e/pages/4-4-reaction-yields",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-kimya-uygulama",
      "title": "Kimya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Sınırlayıcı bileşen ve tepkime verimi · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "molecule",
      "title": "Sınırlayıcı bileşen ve tepkime verimi",
      "focus": "Ürünü en az sağlayan bileşen sınırı belirler",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-kimya-sinirlayici-bilesen-verim-q2",
    "course": "Kimya",
    "author": "kimyasal_bag",
    "topic": "Sınırlayıcı bileşen ve tepkime verimi",
    "text": "2A+B→3C tepkimesinde 7 mol A ve 2 mol B başlangıçta bulunuyor. Tam verimle B tükendiğinde tepkimeye girmeden kalan A miktarı üç mol olur.",
    "blank": "üç",
    "wrong": [
      "bir",
      "iki",
      "beş"
    ],
    "explanation": "B'nin iki molü A'nın dört molünü tüketir. Başlangıçtaki yedi molden geriye üç mol A kalır.",
    "source": "https://openstax.org/books/chemistry-2e/pages/4-4-reaction-yields",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "3"
    ],
    "feedGroupKey": "v53-kimya-sinirlayici-bilesen-verim",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-kimya-uygulama",
      "title": "Kimya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Sınırlayıcı bileşen ve tepkime verimi · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "molecule",
      "title": "Sınırlayıcı bileşen ve tepkime verimi",
      "focus": "Ürünü en az sağlayan bileşen sınırı belirler",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-kimya-sinirlayici-bilesen-verim-q3",
    "course": "Kimya",
    "author": "kimyasal_bag",
    "topic": "Sınırlayıcı bileşen ve tepkime verimi",
    "text": "Bir üretimde sınırlayıcı bileşene göre teorik ürün kütlesi 80 g hesaplanıyor; gerçekte 60 g saf ürün elde ediliyor. Ürünün yüzde verimi 75 olur.",
    "blank": "75",
    "wrong": [
      "20",
      "60",
      "133,3"
    ],
    "explanation": "Yüzde verim gerçek/teorik×100'dür. 60/80×100=75; aradaki kütle farkı doğrudan yüzde verim değildir.",
    "source": "https://openstax.org/books/chemistry-2e/pages/4-4-reaction-yields",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-kimya-sinirlayici-bilesen-verim",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-kimya-uygulama",
      "title": "Kimya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Sınırlayıcı bileşen ve tepkime verimi · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "molecule",
      "title": "Sınırlayıcı bileşen ve tepkime verimi",
      "focus": "Ürünü en az sağlayan bileşen sınırı belirler",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-kimya-seyreltme-hacim-ayrimi-q1",
    "course": "Kimya",
    "author": "kimyasal_bag",
    "topic": "Molarite ve seyreltmede son hacim",
    "text": "2,0 mol/L derişimli çözeltiden 75 mL alınarak hacim saf suyla 300 mL'ye tamamlanıyor. Çözünen kaybı yoksa son derişim 0,50 mol/L olur.",
    "blank": "0,50",
    "wrong": [
      "0,25",
      "1,50",
      "8,00"
    ],
    "explanation": "Son hacim 300 mL'dir. 2,0×75/300=0,50 mol/L; hesapta eklenen su hacmi kullanılmaz.",
    "source": "https://openstax.org/books/chemistry-2e/pages/3-3-molarity",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "0.50",
      "0,5",
      "0.5",
      "1/2"
    ],
    "feedGroupKey": "v53-kimya-seyreltme-hacim-ayrimi",
    "feedHidden": false,
    "feedCard": {
      "title": "Eklenen su ile son çözelti hacmini karıştırma",
      "text": "Seyreltmede çözünenin molü korunuyorsa M₁V₁=M₂V₂ kullanılır. Buradaki V₂ eklenen su değil, hazırlanan çözeltinin son hacmidir. Aynı çözünenin çözeltileri karıştırıldığında toplam mol toplanır; yeni derişim toplam mole göre bulunur. Tepkime, çökelme veya hacim büzülmesi varsa basit hacim toplama kabulü ayrıca denetlenmelidir.",
      "source": "https://openstax.org/books/chemistry-2e/pages/3-3-molarity",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-kimya-uygulama",
      "title": "Kimya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Molarite ve seyreltmede son hacim · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "molecule",
      "title": "Molarite ve seyreltmede son hacim",
      "focus": "Eklenen su ile son çözelti hacmini karıştırma",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-kimya-seyreltme-hacim-ayrimi-q2",
    "course": "Kimya",
    "author": "kimyasal_bag",
    "topic": "Molarite ve seyreltmede son hacim",
    "text": "0,40 mol/L çözelti hazırlamak için 1,6 mol/L stoktan 50 mL alınıyor. Çözünen korunarak tamamlanması gereken son çözelti hacmi 200 mL'dir.",
    "blank": "200",
    "wrong": [
      "125",
      "150",
      "250"
    ],
    "explanation": "M₁V₁=M₂V₂ ile V₂=1,6×50/0,40=200 mL bulunur. Bu değer toplam son hacimdir.",
    "source": "https://openstax.org/books/chemistry-2e/pages/3-3-molarity",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-kimya-seyreltme-hacim-ayrimi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-kimya-uygulama",
      "title": "Kimya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Molarite ve seyreltmede son hacim · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "molecule",
      "title": "Molarite ve seyreltmede son hacim",
      "focus": "Eklenen su ile son çözelti hacmini karıştırma",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-kimya-seyreltme-hacim-ayrimi-q3",
    "course": "Kimya",
    "author": "kimyasal_bag",
    "topic": "Molarite ve seyreltmede son hacim",
    "text": "Aynı çözünenin 100 mL 0,30 mol/L ve 200 mL 0,60 mol/L çözeltileri tepkimesiz karıştırılıyor. Hacimler toplanabilir kabul edilirse derişim 0,50 mol/L olur.",
    "blank": "0,50",
    "wrong": [
      "0,45",
      "0,90",
      "0,30"
    ],
    "explanation": "Mol miktarları 0,03 ve 0,12'dir. Toplam 0,15 mol, 0,300 L'ye bölünür; hacimler eşit olmadığından basit ortalama alınmaz.",
    "source": "https://openstax.org/books/chemistry-2e/pages/3-3-molarity",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "0.50",
      "0,5",
      "0.5",
      "1/2"
    ],
    "feedGroupKey": "v53-kimya-seyreltme-hacim-ayrimi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-kimya-uygulama",
      "title": "Kimya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Molarite ve seyreltmede son hacim · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "molecule",
      "title": "Molarite ve seyreltmede son hacim",
      "focus": "Eklenen su ile son çözelti hacmini karıştırma",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-kimya-deneysel-hiz-yasasi-q1",
    "course": "Kimya",
    "author": "kimyasal_bag",
    "topic": "Başlangıç hızları ve deneysel hız yasası",
    "text": "Sabit sıcaklıkta B değişmezken A derişimi iki katına çıkarılınca hız dört kat, A değişmezken B iki katına çıkarılınca hız iki kat oluyor. v=k[A]ᵐ[B]ⁿ için toplam derece 3'tür.",
    "blank": "3",
    "wrong": [
      "1",
      "2",
      "4"
    ],
    "explanation": "A için 2ᵐ=4, yani m=2; B için 2ⁿ=2, yani n=1 bulunur. Toplam derece m+n'dir.",
    "source": "https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-kimya-deneysel-hiz-yasasi",
    "feedHidden": false,
    "feedCard": {
      "title": "Hız üssü denklem katsayısından okunmaz",
      "text": "Hız yasasındaki derişim üsleri, genel olarak deney verilerinden belirlenir; toplam tepkimenin katsayılarından doğrudan alınamaz. Bir değişkeni sabit tutup diğerini değiştiren deneyleri karşılaştır. Sıcaklık aynı kaldığında hız sabiti aynı kabul edilir. Derişimi iki kat artırmak hızı her zaman iki kat artırmaz; sonuç o girene göre tepkime derecesine bağlıdır.",
      "source": "https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws",
      "level": "Zor",
      "exams": [
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-kimya-uygulama",
      "title": "Kimya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Başlangıç hızları ve deneysel hız yasası · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "molecule",
      "title": "Başlangıç hızları ve deneysel hız yasası",
      "focus": "Hız üssü denklem katsayısından okunmaz",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-kimya-deneysel-hiz-yasasi-q2",
    "course": "Kimya",
    "author": "kimyasal_bag",
    "topic": "Başlangıç hızları ve deneysel hız yasası",
    "text": "Sabit sıcaklıkta hız yasası v=k[A]²[B] olan tepkimede A derişimi üç katına çıkarılıp B derişimi yarıya indiriliyor. Yeni hız eskisinin 4,5 katı olur.",
    "blank": "4,5",
    "wrong": [
      "1,5",
      "3",
      "18"
    ],
    "explanation": "Hız oranı 3²×(1/2)=9/2'dir. A'daki değişim karesiyle, B'deki değişim birinci kuvvetiyle etki eder.",
    "source": "https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [
      "4.5",
      "9/2"
    ],
    "feedGroupKey": "v53-kimya-deneysel-hiz-yasasi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-kimya-uygulama",
      "title": "Kimya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Başlangıç hızları ve deneysel hız yasası · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "molecule",
      "title": "Başlangıç hızları ve deneysel hız yasası",
      "focus": "Hız üssü denklem katsayısından okunmaz",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-kimya-deneysel-hiz-yasasi-q3",
    "course": "Kimya",
    "author": "kimyasal_bag",
    "topic": "Başlangıç hızları ve deneysel hız yasası",
    "text": "Bir toplam tepkimenin denklemi 2A+B→C olarak veriliyor; tek basamaklı olduğu belirtilmiyor ve hız ölçümü yok. Bu bilgilerle A'ya göre hız derecesi belirlenemez.",
    "blank": "belirlenemez",
    "wrong": [
      "zorunlu olarak ikidir",
      "zorunlu olarak birdir",
      "zorunlu olarak sıfırdır"
    ],
    "explanation": "Toplam denklem tepkime mekanizmasını vermez. Genel bir tepkimede hız derecesi katsayıdan değil deneysel hız yasasından alınır.",
    "source": "https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [
      "hesaplanamaz",
      "kesinleştirilemez"
    ],
    "feedGroupKey": "v53-kimya-deneysel-hiz-yasasi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-kimya-uygulama",
      "title": "Kimya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Başlangıç hızları ve deneysel hız yasası · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "molecule",
      "title": "Başlangıç hızları ve deneysel hız yasası",
      "focus": "Hız üssü denklem katsayısından okunmaz",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-kimya-geometri-molekul-polaritesi-q1",
    "course": "Kimya",
    "author": "kimyasal_bag",
    "topic": "Molekül geometrisi ve dipol toplamı",
    "text": "CO₂'de iki C=O bağı polardır ve molekül doğrusal biçimdedir. Eş büyüklükte zıt yönlü bağ dipolleri birbirini götürdüğünden molekül apolar kabul edilir.",
    "blank": "apolar",
    "wrong": [
      "polar",
      "iyonik",
      "metalik"
    ],
    "explanation": "Doğrusal ve simetrik yerleşimde iki dipolün vektörel toplamı sıfırdır; bağ polaritesi ile molekül polaritesi aynı değildir.",
    "source": "https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "kutupsuz"
    ],
    "feedGroupKey": "v53-kimya-geometri-molekul-polaritesi",
    "feedHidden": false,
    "feedCard": {
      "title": "Polar bağ, mutlaka polar molekül değildir",
      "text": "Molekülün polaritesi yalnız bağların polar olmasına bağlı değildir; bağ dipollerinin uzaysal toplamı değerlendirilir. Eş bağların simetrik yerleşimi net dipolü sıfırlayabilir. Merkez atomdaki ortaklanmamış elektron çiftleri geometriyi değiştirerek dipollerin birbirini götürmesini engelleyebilir. Elektron bölgesi geometrisi ile atomların oluşturduğu molekül geometrisini aynı ad sanma.",
      "source": "https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-kimya-uygulama",
      "title": "Kimya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Molekül geometrisi ve dipol toplamı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "molecule",
      "title": "Molekül geometrisi ve dipol toplamı",
      "focus": "Polar bağ, mutlaka polar molekül değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-kimya-geometri-molekul-polaritesi-q2",
    "course": "Kimya",
    "author": "kimyasal_bag",
    "topic": "Molekül geometrisi ve dipol toplamı",
    "text": "H₂O ve CO₂'de merkez atom çevresindeki bağlar polar olsa da net dipoller farklıdır. H₂O'nun dipollerinin birbirini götürmemesinde açısal geometri belirleyicidir.",
    "blank": "açısal",
    "wrong": [
      "doğrusal",
      "düzgün dörtyüzlü",
      "üçgen düzlemsel"
    ],
    "explanation": "Su molekülünde O−H dipolleri zıt doğrultuda değildir; açısal yerleşimleri net dipol oluşturur.",
    "source": "https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "kırık doğru",
      "bükülmüş"
    ],
    "feedGroupKey": "v53-kimya-geometri-molekul-polaritesi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-kimya-uygulama",
      "title": "Kimya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Molekül geometrisi ve dipol toplamı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "molecule",
      "title": "Molekül geometrisi ve dipol toplamı",
      "focus": "Polar bağ, mutlaka polar molekül değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-kimya-geometri-molekul-polaritesi-q3",
    "course": "Kimya",
    "author": "kimyasal_bag",
    "topic": "Molekül geometrisi ve dipol toplamı",
    "text": "Merkez atomu çevresinde üç bağ ve bir ortaklanmamış elektron çifti olan NH₃, üçgen piramidal şekillidir. Bütün bağların aynı tür olması, net dipolün sıfır olmasını garanti etmez.",
    "blank": "garanti etmez",
    "wrong": [
      "zorunlu kılar",
      "her zaman kanıtlar",
      "tek başına sağlar"
    ],
    "explanation": "NH₃'ün üç boyutlu asimetrik yerleşiminde bağ dipolleri birbirini götürmez. Eş bağlar tek başına yeterli değildir.",
    "source": "https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "sağlamaz"
    ],
    "feedGroupKey": "v53-kimya-geometri-molekul-polaritesi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-kimya-uygulama",
      "title": "Kimya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Molekül geometrisi ve dipol toplamı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "molecule",
      "title": "Molekül geometrisi ve dipol toplamı",
      "focus": "Polar bağ, mutlaka polar molekül değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-fizik-hareket-grafigi-alan-egim-q1",
    "course": "Fizik",
    "author": "kuantum_fizik",
    "topic": "Hareket grafiklerinde alan ve eğim",
    "text": "Cisim aynı doğrultuda önce 3 saniye +2 m/s, sonra 4 saniye −1 m/s hızla gidiyor. Hız-zaman alanları kullanıldığında toplam alınan yol 10 metre olur.",
    "blank": "10",
    "wrong": [
      "2",
      "6",
      "14"
    ],
    "explanation": "İlk bölümde 6, ikinci bölümde 4 metre yol alınır; yol toplamı 10'dur. İşaretli alan toplamı olan 2 metre yer değiştirmedir.",
    "source": "https://openstax.org/books/college-physics-2e/pages/2-8-graphical-analysis-of-one-dimensional-motion",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-fizik-hareket-grafigi-alan-egim",
    "feedHidden": false,
    "feedCard": {
      "title": "Alınan yol ile yer değiştirmeyi ayır",
      "text": "Konum-zaman grafiğinin eğimi hızı, hız-zaman grafiğinin işaretli alanı yer değiştirmeyi verir. Alınan yol için negatif hız bölgelerinin alanları da pozitif büyüklükleriyle toplanır. Bu nedenle başlangıca dönen bir cisim sıfır yer değiştirmeye rağmen yol alabilir. Ortalama sürat yol/zaman, ortalama hız ise yer değiştirme/zamandır; yön değişiminde bu ikisi genellikle eşit olmaz.",
      "source": "https://openstax.org/books/college-physics-2e/pages/2-8-graphical-analysis-of-one-dimensional-motion",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-fizik-uygulama",
      "title": "Fizik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Hareket grafiklerinde alan ve eğim · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "wave",
      "title": "Hareket grafiklerinde alan ve eğim",
      "focus": "Alınan yol ile yer değiştirmeyi ayır",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-fizik-hareket-grafigi-alan-egim-q2",
    "course": "Fizik",
    "author": "kuantum_fizik",
    "topic": "Hareket grafiklerinde alan ve eğim",
    "text": "Bir cismin konumu başlangıçta 4 m, üçüncü saniyede 10 m, beşinci saniyede 6 m'dir. İlk beş saniyedeki ortalama hızının büyüklüğü 0,4 m/s olur.",
    "blank": "0,4",
    "wrong": [
      "1,2",
      "2,0",
      "2,8"
    ],
    "explanation": "Net yer değiştirme 6−4=2 metredir. Ortalama hız 2/5=0,4 m/s; ara konum alınan yol için gereklidir.",
    "source": "https://openstax.org/books/college-physics-2e/pages/2-8-graphical-analysis-of-one-dimensional-motion",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "0.4",
      "2/5"
    ],
    "feedGroupKey": "v53-fizik-hareket-grafigi-alan-egim",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-fizik-uygulama",
      "title": "Fizik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Hareket grafiklerinde alan ve eğim · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "wave",
      "title": "Hareket grafiklerinde alan ve eğim",
      "focus": "Alınan yol ile yer değiştirmeyi ayır",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-fizik-hareket-grafigi-alan-egim-q3",
    "course": "Fizik",
    "author": "kuantum_fizik",
    "topic": "Hareket grafiklerinde alan ve eğim",
    "text": "Hız-zaman grafiğinde bir cismin hızı −6 m/s'den −2 m/s'ye doğru doğrusal artıyor. Cisim negatif yönde ilerlemeyi sürdürürken süratinin azalması, pozitif ivme ile uyumludur.",
    "blank": "pozitif",
    "wrong": [
      "negatif",
      "sıfır",
      "tanımsız"
    ],
    "explanation": "İvme hızdaki değişimdir: −2−(−6) pozitiftir. Hızın büyüklüğü azaldığı için cisim yavaşlar; ivme ve hız farklı işaretlidir.",
    "source": "https://openstax.org/books/college-physics-2e/pages/2-8-graphical-analysis-of-one-dimensional-motion",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-fizik-hareket-grafigi-alan-egim",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-fizik-uygulama",
      "title": "Fizik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Hareket grafiklerinde alan ve eğim · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "wave",
      "title": "Hareket grafiklerinde alan ve eğim",
      "focus": "Alınan yol ile yer değiştirmeyi ayır",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-fizik-guc-devre-kosullari-q1",
    "course": "Fizik",
    "author": "kuantum_fizik",
    "topic": "Dirençte güç ve devre koşulları",
    "text": "İdeal 12 V kaynağa tek başına bağlanan 4 Ω dirençte harcanan güç 36 W olur.",
    "blank": "36",
    "wrong": [
      "3",
      "24",
      "48"
    ],
    "explanation": "Gerilim ve direnç biliniyor: P=V²/R=144/4=36 W. V/R ise akımı verir, gücü değil.",
    "source": "https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-fizik-guc-devre-kosullari",
    "feedHidden": false,
    "feedCard": {
      "title": "Güç karşılaştırmasında sabit kalan büyüklük",
      "text": "Dirençte harcanan güç P=VI=I²R=V²/R ile hesaplanır; hangi büyüklüğün sabit olduğu sonucu değiştirir. Sabit gerilimde küçük direnç daha fazla güç, sabit akımda büyük direnç daha fazla güç harcar. Seri bağlı dirençler aynı akımı, paralel dirençler aynı gerilimi paylaşır. Güç enerji değildir: belli sürede harcanan enerji E=Pt ile bulunur.",
      "source": "https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-fizik-uygulama",
      "title": "Fizik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Dirençte güç ve devre koşulları · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "wave",
      "title": "Dirençte güç ve devre koşulları",
      "focus": "Güç karşılaştırmasında sabit kalan büyüklük",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-fizik-guc-devre-kosullari-q2",
    "course": "Fizik",
    "author": "kuantum_fizik",
    "topic": "Dirençte güç ve devre koşulları",
    "text": "3 Ω ve 6 Ω direnç seri bağlı olduğunda büyük direncin gücü küçük direncinkinin iki katıdır; aynı dirençler paralel bağlıysa bu oran tersine döner.",
    "blank": "iki",
    "wrong": [
      "dört",
      "üç",
      "bir"
    ],
    "explanation": "Seride akımlar eşit ve P=I²R olduğundan oran 6/3'tür. Paralelde gerilimler eşit ve P=V²/R'dir.",
    "source": "https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "2"
    ],
    "feedGroupKey": "v53-fizik-guc-devre-kosullari",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-fizik-uygulama",
      "title": "Fizik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Dirençte güç ve devre koşulları · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "wave",
      "title": "Dirençte güç ve devre koşulları",
      "focus": "Güç karşılaştırmasında sabit kalan büyüklük",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-fizik-guc-devre-kosullari-q3",
    "course": "Fizik",
    "author": "kuantum_fizik",
    "topic": "Dirençte güç ve devre koşulları",
    "text": "Sabit 60 W güçle çalışan bir düzenek 3 dakika boyunca açık kalıyor. Enerji tüketimi joule cinsinden 10800 olarak hesaplanır.",
    "blank": "10800",
    "wrong": [
      "180",
      "3600",
      "6000"
    ],
    "explanation": "Üç dakika 180 saniyedir. E=Pt=60×180=10800 J; watt enerji değil saniye başına enerji birimidir.",
    "source": "https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "10 800",
      "10.800"
    ],
    "feedGroupKey": "v53-fizik-guc-devre-kosullari",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-fizik-uygulama",
      "title": "Fizik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Dirençte güç ve devre koşulları · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "wave",
      "title": "Dirençte güç ve devre koşulları",
      "focus": "Güç karşılaştırmasında sabit kalan büyüklük",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-fizik-esnek-olmayan-carpisma-q1",
    "course": "Fizik",
    "author": "kuantum_fizik",
    "topic": "Yapışmalı çarpışmada enerji ve momentum",
    "text": "Sürtünmesiz doğruda 3 kg'lık cisim +8 m/s ile, 1 kg'lık cisim −4 m/s ile gelip yapışıyor. Birleşik cismin ortak hızı +5 m/s olur.",
    "blank": "+5",
    "wrong": [
      "+7",
      "+3",
      "−5"
    ],
    "explanation": "Başlangıç momentumu 3×8+1×(−4)=20 kg·m/s'dir. Toplam 4 kg kütleye bölününce +5 m/s bulunur.",
    "source": "https://openstax.org/books/college-physics-2e/pages/8-5-inelastic-collisions-in-one-dimension",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [
      "5"
    ],
    "feedGroupKey": "v53-fizik-esnek-olmayan-carpisma",
    "feedHidden": false,
    "feedCard": {
      "title": "Momentum korunur, kinetik enerji azalabilir",
      "text": "Tam esnek olmayan çarpışmada cisimler birleşip ortak hızla hareket eder. Çarpışma süresince dış kuvvetlerin itkisi ihmal edilebiliyorsa toplam momentum korunur; kinetik enerjinin korunması gerekmez. Azalan kinetik enerji ısı ve şekil değişimi gibi iç enerjiye dönüşebilir. Zıt yönlü hızlara aynı işareti vermek, hem ortak hızı hem enerji kaybını yanlış hesaplatır.",
      "source": "https://openstax.org/books/college-physics-2e/pages/8-5-inelastic-collisions-in-one-dimension",
      "level": "Zor",
      "exams": [
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-fizik-uygulama",
      "title": "Fizik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Yapışmalı çarpışmada enerji ve momentum · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "wave",
      "title": "Yapışmalı çarpışmada enerji ve momentum",
      "focus": "Momentum korunur, kinetik enerji azalabilir",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-fizik-esnek-olmayan-carpisma-q2",
    "course": "Fizik",
    "author": "kuantum_fizik",
    "topic": "Yapışmalı çarpışmada enerji ve momentum",
    "text": "Eşit kütleli iki cisim aynı doğrultuda eşit süratle birbirine yaklaşarak yapışıyor; dış itki ihmal ediliyor. Ortak hız sıfır olduğundan başlangıç kinetik enerjisinin tamamı başka enerji biçimlerine dönüşür.",
    "blank": "tamamı",
    "wrong": [
      "yarısı",
      "dörtte biri",
      "hiçbiri"
    ],
    "explanation": "Zıt momentumlar birbirini götürür ve son kinetik enerji sıfırdır. Enerji yok olmaz; iç enerji ve benzeri biçimlere aktarılır.",
    "source": "https://openstax.org/books/college-physics-2e/pages/8-5-inelastic-collisions-in-one-dimension",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [
      "tümü",
      "hepsi"
    ],
    "feedGroupKey": "v53-fizik-esnek-olmayan-carpisma",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-fizik-uygulama",
      "title": "Fizik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Yapışmalı çarpışmada enerji ve momentum · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "wave",
      "title": "Yapışmalı çarpışmada enerji ve momentum",
      "focus": "Momentum korunur, kinetik enerji azalabilir",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-fizik-esnek-olmayan-carpisma-q3",
    "course": "Fizik",
    "author": "kuantum_fizik",
    "topic": "Yapışmalı çarpışmada enerji ve momentum",
    "text": "Sürtünmesiz zeminde hareketli bir cisim, durgun ve aynı kütledeki cisme yapışıyor. Ortak sürat başlangıç süratinin 1/2'sine inerken toplam son kinetik enerji başlangıcın yarısı olur.",
    "blank": "yarısı",
    "wrong": [
      "dörtte biri",
      "tamamı",
      "dört katı"
    ],
    "explanation": "Momentumdan ortak hız v/2, kütle ise 2m'dir. Son enerji (1/2)(2m)(v/2)²=mv²/4; ilk enerji mv²/2'dir.",
    "source": "https://openstax.org/books/college-physics-2e/pages/8-5-inelastic-collisions-in-one-dimension",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [
      "1/2",
      "yarım"
    ],
    "feedGroupKey": "v53-fizik-esnek-olmayan-carpisma",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-fizik-uygulama",
      "title": "Fizik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Yapışmalı çarpışmada enerji ve momentum · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "wave",
      "title": "Yapışmalı çarpışmada enerji ve momentum",
      "focus": "Momentum korunur, kinetik enerji azalabilir",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-fizik-tam-yansima-kritik-aci-q1",
    "course": "Fizik",
    "author": "kuantum_fizik",
    "topic": "Tam yansıma ve kritik açı koşulu",
    "text": "Kırılma indisi 1,50 olan ortamdan indisi 1,00 olan ortama giden ışık için kritik açının sinüsü 2/3 değerindedir.",
    "blank": "2/3",
    "wrong": [
      "3/2",
      "1/3",
      "1/2"
    ],
    "explanation": "sinθc=n₂/n₁=1,00/1,50=2/3. Büyük indisli ortamdan küçük indisliye geçiş koşulu sağlanır.",
    "source": "https://openstax.org/books/college-physics-2e/pages/25-4-total-internal-reflection",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-fizik-tam-yansima-kritik-aci",
    "feedHidden": false,
    "feedCard": {
      "title": "Her sınırda tam yansıma oluşmaz",
      "text": "Tam yansıma için ışığın büyük kırılma indisli ortamdan küçük indisli ortama yönelmesi ve normalle yaptığı geliş açısının kritik açıyı aşması gerekir. Kritik açıda kırılan ışın sınır boyunca gider; tam yansıma koşulu bunun üstüdür. sinθc=n₂/n₁ bağıntısı yalnız n₁>n₂ için anlamlıdır. Açıyı yüzeyle değil yüzeye dik normalle ölçmek kritik bir ayrımdır.",
      "source": "https://openstax.org/books/college-physics-2e/pages/25-4-total-internal-reflection",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-fizik-uygulama",
      "title": "Fizik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Tam yansıma ve kritik açı koşulu · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "wave",
      "title": "Tam yansıma ve kritik açı koşulu",
      "focus": "Her sınırda tam yansıma oluşmaz",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-fizik-tam-yansima-kritik-aci-q2",
    "course": "Fizik",
    "author": "kuantum_fizik",
    "topic": "Tam yansıma ve kritik açı koşulu",
    "text": "Kritik açısı 42° olan cam-hava sınırında, cam içindeki ışın yüzeyle 35° açı yapıyor. Normalle açı 55° olduğundan tam yansıma gerçekleşir.",
    "blank": "tam yansıma",
    "wrong": [
      "yalnız kırılma",
      "kritik açı boyunca yayılma",
      "ortam indisinin eşitlenmesi"
    ],
    "explanation": "Geliş açısı normalle ölçülür: 90−35=55°. Bu değer kritik açıdan büyük ve ışık büyük indisli ortamdan geliyor.",
    "source": "https://openstax.org/books/college-physics-2e/pages/25-4-total-internal-reflection",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-fizik-tam-yansima-kritik-aci",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-fizik-uygulama",
      "title": "Fizik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Tam yansıma ve kritik açı koşulu · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "wave",
      "title": "Tam yansıma ve kritik açı koşulu",
      "focus": "Her sınırda tam yansıma oluşmaz",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-fizik-tam-yansima-kritik-aci-q3",
    "course": "Fizik",
    "author": "kuantum_fizik",
    "topic": "Tam yansıma ve kritik açı koşulu",
    "text": "Havadan daha büyük kırılma indisli cama geçen ışında geliş açısı artırılıyor. Bu geçiş yönünde, açı büyüse de tam yansıma oluşmaz.",
    "blank": "tam yansıma",
    "wrong": [
      "kırılma",
      "yansıyan ışın",
      "ışık geçişi"
    ],
    "explanation": "Tam yansıma küçük indisten büyüğe geçişte oluşmaz. Hava-cam sınırında kısmi yansıma olabilir; bu başka bir olaydır.",
    "source": "https://openstax.org/books/college-physics-2e/pages/25-4-total-internal-reflection",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-fizik-tam-yansima-kritik-aci",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-fizik-uygulama",
      "title": "Fizik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Tam yansıma ve kritik açı koşulu · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "wave",
      "title": "Tam yansıma ve kritik açı koşulu",
      "focus": "Her sınırda tam yansıma oluşmaz",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-tip-tani-olcutleri-yayginlik-q1",
    "course": "Tıp",
    "author": "anatomi_bilimi",
    "topic": "Tanısal test ölçütleri ve yaygınlık",
    "text": "Gerçek durumları doğrulanmış 100 hastanın 85'ine test pozitif sonuç veriyor. Hasta olmayanların sonuçları bu hesapta kullanılmadan test duyarlılığı yüzde 85 bulunur.",
    "blank": "yüzde 85",
    "wrong": [
      "yüzde 15",
      "yüzde 100",
      "yüzde 65"
    ],
    "explanation": "Duyarlılık, hasta kişilerde doğru pozitif sayısının tüm hasta sayısına oranıdır: 85/100. Pozitif kestirim değerinin paydası farklıdır.",
    "source": "https://www.cdc.gov/mmwr/preview/mmwrhtml/00001769.htm",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "85",
      "%85",
      "% 85"
    ],
    "feedGroupKey": "v53-tip-tani-olcutleri-yayginlik",
    "feedHidden": false,
    "feedCard": {
      "title": "Pozitif sonuç ile kesin tanı aynı değildir",
      "text": "Duyarlılık gerçekten hasta olanların, özgüllük gerçekten hasta olmayanların doğru sınıflanma oranıdır. Pozitif kestirim değeri ise pozitif sonuç alanlar içinde gerçekten hasta olanların oranıdır; farklı bir payda kullanır. Aynı duyarlılık ve özgüllükte, durumun yaygınlığı azalınca yanlış pozitiflerin göreli ağırlığı büyüyebilir. Bu kavramlar eğitim içindir; tek sonuç kişisel tanı yerine geçmez.",
      "source": "https://www.cdc.gov/mmwr/preview/mmwrhtml/00001769.htm",
      "level": "Orta-zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-tip-uygulama",
      "title": "Tıp · Kavramlar ve uygulama"
    },
    "lessonTitle": "Tanısal test ölçütleri ve yaygınlık · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "body",
      "title": "Tanısal test ölçütleri ve yaygınlık",
      "focus": "Pozitif sonuç ile kesin tanı aynı değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-tip-tani-olcutleri-yayginlik-q2",
    "course": "Tıp",
    "author": "anatomi_bilimi",
    "topic": "Tanısal test ölçütleri ve yaygınlık",
    "text": "Bir taramada 20 gerçek pozitif ve 80 yanlış pozitif sonuç var. Pozitif sonuç alan bir kişinin gerçekten hasta olma oranı yüzde 20 bulunur.",
    "blank": "yüzde 20",
    "wrong": [
      "yüzde 80",
      "yüzde 25",
      "yüzde 100"
    ],
    "explanation": "Pozitif kestirim değeri 20/(20+80)'dir. Gerçek pozitifler, bütün pozitif sonuçlara bölünür.",
    "source": "https://www.cdc.gov/mmwr/preview/mmwrhtml/00001769.htm",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "20",
      "%20",
      "% 20"
    ],
    "feedGroupKey": "v53-tip-tani-olcutleri-yayginlik",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-tip-uygulama",
      "title": "Tıp · Kavramlar ve uygulama"
    },
    "lessonTitle": "Tanısal test ölçütleri ve yaygınlık · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "body",
      "title": "Tanısal test ölçütleri ve yaygınlık",
      "focus": "Pozitif sonuç ile kesin tanı aynı değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-tip-tani-olcutleri-yayginlik-q3",
    "course": "Tıp",
    "author": "anatomi_bilimi",
    "topic": "Tanısal test ölçütleri ve yaygınlık",
    "text": "Duyarlılığı ve özgüllüğü değişmeyen bir test, durumun daha az yaygın olduğu toplulukta uygulanıyor. Diğer koşullar aynıysa pozitif kestirim değerinin azalması beklenir.",
    "blank": "azalması",
    "wrong": [
      "artması",
      "zorunlu olarak aynı kalması",
      "kesin olarak yüzde yüz olması"
    ],
    "explanation": "Daha az hasta bulununca gerçek pozitiflerin bütün pozitifler içindeki payı düşebilir; yaygınlık bu ölçütü etkiler.",
    "source": "https://www.cdc.gov/mmwr/preview/mmwrhtml/00001769.htm",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "düşmesi"
    ],
    "feedGroupKey": "v53-tip-tani-olcutleri-yayginlik",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-tip-uygulama",
      "title": "Tıp · Kavramlar ve uygulama"
    },
    "lessonTitle": "Tanısal test ölçütleri ve yaygınlık · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "body",
      "title": "Tanısal test ölçütleri ve yaygınlık",
      "focus": "Pozitif sonuç ile kesin tanı aynı değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-tip-bagisiklik-bellek-aktif-pasif-q1",
    "course": "Tıp",
    "author": "anatomi_bilimi",
    "topic": "Bağışıklık belleği ve aktif-pasif ayrımı",
    "text": "Bir deneyde aynı antijenin ikinci uygulanışından sonra antikor düzeyi ilk uygulamaya göre daha hızlı yükseliyor. Bu farkın temelinde bağışıklık belleği bulunur.",
    "blank": "bağışıklık belleği",
    "wrong": [
      "antijenlerin kendiliğinden antikora dönüşmesi",
      "alyuvarların çoğalması",
      "bütün mikroplara eşit tepki"
    ],
    "explanation": "İlk karşılaşmadan kalan özgül bellek hücreleri sonraki yanıtı hızlandırır. Etki aynı antijene özgüdür.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-4-the-adaptive-immune-response-b-lymphocytes-and-antibodies",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [
      "immünolojik bellek"
    ],
    "feedGroupKey": "v53-tip-bagisiklik-bellek-aktif-pasif",
    "feedHidden": false,
    "feedCard": {
      "title": "Hazır antikor ile bağışıklık belleği farklıdır",
      "text": "Aynı antijenle yeniden karşılaşmada bellek hücreleri daha hızlı ve güçlü özgül yanıtı destekler. Yeni bir antijen için bu üstünlük otomatik oluşmaz. Aktif bağışıklıkta kişinin kendi yanıtı gelişir; pasif bağışıklıkta hazır antikor aktarılır. Pasif aktarım hızlı koruma sağlayabilse de kişinin kendi bağışıklık belleğini aynı biçimde oluşturmaz. Aşılar tanı veya tedavi yerine korunma amacıyla değerlendirilir.",
      "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-4-the-adaptive-immune-response-b-lymphocytes-and-antibodies",
      "level": "Orta",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-tip-uygulama",
      "title": "Tıp · Kavramlar ve uygulama"
    },
    "lessonTitle": "Bağışıklık belleği ve aktif-pasif ayrımı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "body",
      "title": "Bağışıklık belleği ve aktif-pasif ayrımı",
      "focus": "Hazır antikor ile bağışıklık belleği farklıdır",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-tip-bagisiklik-bellek-aktif-pasif-q2",
    "course": "Tıp",
    "author": "anatomi_bilimi",
    "topic": "Bağışıklık belleği ve aktif-pasif ayrımı",
    "text": "Bir kişiye dışarıda üretilmiş hazır antikor veriliyor. Kendi özgül yanıtını başlatmasının beklendiği aşı uygulamasından farklı olarak bu durum pasif bağışıklık örneğidir.",
    "blank": "pasif bağışıklık",
    "wrong": [
      "aktif bağışıklık",
      "antijen üretimi",
      "yalnız doğal bağışıklık"
    ],
    "explanation": "Hazır antikorun aktarılması pasiftir. Aktif bağışıklıkta koruyucu yanıtı kişinin kendi bağışıklık sistemi oluşturur.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-4-the-adaptive-immune-response-b-lymphocytes-and-antibodies",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-tip-bagisiklik-bellek-aktif-pasif",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-tip-uygulama",
      "title": "Tıp · Kavramlar ve uygulama"
    },
    "lessonTitle": "Bağışıklık belleği ve aktif-pasif ayrımı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "body",
      "title": "Bağışıklık belleği ve aktif-pasif ayrımı",
      "focus": "Hazır antikor ile bağışıklık belleği farklıdır",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-tip-bagisiklik-bellek-aktif-pasif-q3",
    "course": "Tıp",
    "author": "anatomi_bilimi",
    "topic": "Bağışıklık belleği ve aktif-pasif ayrımı",
    "text": "A antijeniyle iki kez karşılaşmış bir kişiye farklı B antijeni ilk kez uygulanıyor. B'ye özgü yanıtın, yalnız A için bellek oluştu diye doğrudan ikincil yanıt sayılması doğru değildir.",
    "blank": "doğru değildir",
    "wrong": [
      "zorunludur",
      "her zaman geçerlidir",
      "antijen farkından bağımsızdır"
    ],
    "explanation": "Bellek antijene özgüdür. B ile ilk karşılaşma, A'ya karşı oluşmuş bellek nedeniyle B'nin ikinci karşılaşmasına dönüşmez.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-4-the-adaptive-immune-response-b-lymphocytes-and-antibodies",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [
      "yanlıştır"
    ],
    "feedGroupKey": "v53-tip-bagisiklik-bellek-aktif-pasif",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-tip-uygulama",
      "title": "Tıp · Kavramlar ve uygulama"
    },
    "lessonTitle": "Bağışıklık belleği ve aktif-pasif ayrımı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "body",
      "title": "Bağışıklık belleği ve aktif-pasif ayrımı",
      "focus": "Hazır antikor ile bağışıklık belleği farklıdır",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-astronomi-parlaklik-uzaklik-q1",
    "course": "Astronomi",
    "author": "uzay_bilim",
    "topic": "Görünür parlaklık ve ışınım gücü",
    "text": "Soğurma yokken aynı ışınım gücüne sahip yıldızlardan biri diğerinin üç katı uzaktadır. Uzak yıldızdan alınan akı yakın yıldızın akısının 1/9'u olur.",
    "blank": "1/9",
    "wrong": [
      "1/3",
      "1/6",
      "3/1"
    ],
    "explanation": "Akı uzaklığın karesiyle ters orantılıdır. Uzaklık oranı üç ise akı oranı 1/3²'dir.",
    "source": "https://openstax.org/books/astronomy-2e/pages/17-1-the-brightness-of-stars",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-astronomi-parlaklik-uzaklik",
    "feedHidden": false,
    "feedCard": {
      "title": "Parlak görünmek, daha güçlü ışımak demek değildir",
      "text": "Bir yıldızın ışınım gücü toplam enerji yayma hızıdır; bize ulaşan görünür parlaklık ayrıca uzaklığa bağlıdır. Soğurma ihmal edilirse akı L/(4πd²) ile azalır. Aynı ışınım gücündeki yıldız iki kat uzakta dörtte bir akıyla görünür. İki yıldızın yalnız görünür parlaklığına bakarak hangisinin özünde daha güçlü olduğunu seçmek, uzaklık bilgisi olmadan güvenilir değildir.",
      "source": "https://openstax.org/books/astronomy-2e/pages/17-1-the-brightness-of-stars",
      "level": "Orta-zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-astronomi-uygulama",
      "title": "Astronomi · Kavramlar ve uygulama"
    },
    "lessonTitle": "Görünür parlaklık ve ışınım gücü · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "orbit",
      "title": "Görünür parlaklık ve ışınım gücü",
      "focus": "Parlak görünmek, daha güçlü ışımak demek değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-astronomi-parlaklik-uzaklik-q2",
    "course": "Astronomi",
    "author": "uzay_bilim",
    "topic": "Görünür parlaklık ve ışınım gücü",
    "text": "A yıldızının ışınım gücü B'nin dört katı, uzaklığı ise B'nin iki katıdır. Soğurma ihmal edildiğinde A ve B'nin görünür akıları eşit olur.",
    "blank": "eşit",
    "wrong": [
      "A lehine dört kat farklı",
      "B lehine dört kat farklı",
      "A lehine iki kat farklı"
    ],
    "explanation": "Akı oranı 4/(2²)=1'dir. Büyük ışınım gücü ile büyük uzaklığın etkileri bu örnekte birbirini dengeler.",
    "source": "https://openstax.org/books/astronomy-2e/pages/17-1-the-brightness-of-stars",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "aynı"
    ],
    "feedGroupKey": "v53-astronomi-parlaklik-uzaklik",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-astronomi-uygulama",
      "title": "Astronomi · Kavramlar ve uygulama"
    },
    "lessonTitle": "Görünür parlaklık ve ışınım gücü · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "orbit",
      "title": "Görünür parlaklık ve ışınım gücü",
      "focus": "Parlak görünmek, daha güçlü ışımak demek değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-astronomi-parlaklik-uzaklik-q3",
    "course": "Astronomi",
    "author": "uzay_bilim",
    "topic": "Görünür parlaklık ve ışınım gücü",
    "text": "İki yıldız Dünya'dan aynı akıyla gözleniyor ve biri diğerinden iki kat uzaktadır. Soğurma aynı ve ihmal edilebilir ise uzak yıldızın ışınım gücü dört kat fazladır.",
    "blank": "dört",
    "wrong": [
      "iki",
      "bir",
      "sekiz"
    ],
    "explanation": "Eşit akı için L/d² aynı olmalıdır. Uzaklık iki kat olduğunda ışınım gücü dört kat olmalıdır.",
    "source": "https://openstax.org/books/astronomy-2e/pages/17-1-the-brightness-of-stars",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "4"
    ],
    "feedGroupKey": "v53-astronomi-parlaklik-uzaklik",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-astronomi-uygulama",
      "title": "Astronomi · Kavramlar ve uygulama"
    },
    "lessonTitle": "Görünür parlaklık ve ışınım gücü · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "orbit",
      "title": "Görünür parlaklık ve ışınım gücü",
      "focus": "Parlak görünmek, daha güçlü ışımak demek değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-astronomi-gecis-derinligi-yaricap-q1",
    "course": "Astronomi",
    "author": "uzay_bilim",
    "topic": "Geçiş derinliği ve gezegen yarıçapı",
    "text": "Tam geçiş ve eş parlaklıklı yıldız diski modelinde gezegen-yıldız yarıçap oranı 0,1'dir. Beklenen bağıl parlaklık düşüşü yüzde 1 olur.",
    "blank": "yüzde 1",
    "wrong": [
      "yüzde 10",
      "yüzde 0,1",
      "yüzde 20"
    ],
    "explanation": "Örtülen alan oranı yarıçap oranının karesidir: 0,1²=0,01, yani yüzde 1.",
    "source": "https://openstax.org/books/astronomy-2e/pages/21-4-planets-beyond-the-solar-system-search-and-discovery",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "%1",
      "% 1"
    ],
    "feedGroupKey": "v53-astronomi-gecis-derinligi-yaricap",
    "feedHidden": false,
    "feedCard": {
      "title": "Parlaklık düşüşü alan oranını ölçer",
      "text": "Bir gezegen yıldızın önünden bütünüyle geçtiğinde, basitleştirilmiş eş parlaklıklı disk modelinde bağıl parlaklık düşüşü yaklaşık (Rp/Ry)² olur. Bu, yarıçap değil örtülen alan oranıdır. Yıldızın yarıçapı bilinmeden gezegenin mutlak boyutu bulunamaz. Tek bir parlaklık düşüşü de yeterli kanıt değildir; düzenli tekrar ve başka gözlemler olası açıklamaları ayırmaya yardım eder.",
      "source": "https://openstax.org/books/astronomy-2e/pages/21-4-planets-beyond-the-solar-system-search-and-discovery",
      "level": "Orta-zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-astronomi-uygulama",
      "title": "Astronomi · Kavramlar ve uygulama"
    },
    "lessonTitle": "Geçiş derinliği ve gezegen yarıçapı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "orbit",
      "title": "Geçiş derinliği ve gezegen yarıçapı",
      "focus": "Parlaklık düşüşü alan oranını ölçer",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-astronomi-gecis-derinligi-yaricap-q2",
    "course": "Astronomi",
    "author": "uzay_bilim",
    "topic": "Geçiş derinliği ve gezegen yarıçapı",
    "text": "Aynı basit disk modelinde geçiş sırasında yıldızın parlaklığı yüzde 4 azalıyor. Gezegen-yıldız yarıçap oranı 0,2 olarak bulunur.",
    "blank": "0,2",
    "wrong": [
      "0,04",
      "0,4",
      "0,8"
    ],
    "explanation": "Derinlik 0,04'tür ve yarıçap oranının karesine eşittir. Karekök alınca 0,2 bulunur.",
    "source": "https://openstax.org/books/astronomy-2e/pages/21-4-planets-beyond-the-solar-system-search-and-discovery",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "0.2",
      "1/5"
    ],
    "feedGroupKey": "v53-astronomi-gecis-derinligi-yaricap",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-astronomi-uygulama",
      "title": "Astronomi · Kavramlar ve uygulama"
    },
    "lessonTitle": "Geçiş derinliği ve gezegen yarıçapı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "orbit",
      "title": "Geçiş derinliği ve gezegen yarıçapı",
      "focus": "Parlaklık düşüşü alan oranını ölçer",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-astronomi-gecis-derinligi-yaricap-q3",
    "course": "Astronomi",
    "author": "uzay_bilim",
    "topic": "Geçiş derinliği ve gezegen yarıçapı",
    "text": "İki geçişin derinliği aynı; ikinci yıldızın yarıçapı birincinin iki katı. Tam geçiş ve eş parlaklıklı disk kabullerinde ikinci gezegenin yarıçapı da iki kat olur.",
    "blank": "iki kat olur",
    "wrong": [
      "aynı kalır",
      "dört kat olur",
      "yarıya iner"
    ],
    "explanation": "Eşit derinlik, Rp/Ry oranının eşitliği demektir. Yıldız yarıçapı iki kat büyüyünce gezegen yarıçapı da aynı oranda büyür.",
    "source": "https://openstax.org/books/astronomy-2e/pages/21-4-planets-beyond-the-solar-system-search-and-discovery",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "2 kat olur"
    ],
    "feedGroupKey": "v53-astronomi-gecis-derinligi-yaricap",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-astronomi-uygulama",
      "title": "Astronomi · Kavramlar ve uygulama"
    },
    "lessonTitle": "Geçiş derinliği ve gezegen yarıçapı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "orbit",
      "title": "Geçiş derinliği ve gezegen yarıçapı",
      "focus": "Parlaklık düşüşü alan oranını ölçer",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-cografya-yogunluk-payda-secimi-q1",
    "course": "Coğrafya",
    "author": "cografya_tr",
    "topic": "Nüfus yoğunluğu türlerini karşılaştırma",
    "text": "Toplam nüfusu 120000, toplam alanı 600 km², tarım alanı 150 km² olan bölgenin fizyolojik nüfus yoğunluğu 800 kişi/km² olur.",
    "blank": "800",
    "wrong": [
      "200",
      "600",
      "1500"
    ],
    "explanation": "Fizyolojik yoğunlukta toplam nüfus tarım alanına bölünür: 120000/150. Toplam alan kullanılsaydı aritmetik yoğunluk bulunurdu.",
    "source": "https://orgm.meb.gov.tr/meb_iys_dosyalar/2023_12/21151051_cografya1.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-cografya-yogunluk-payda-secimi",
    "feedHidden": false,
    "feedCard": {
      "title": "Aynı nüfus, farklı paydalar",
      "text": "Aritmetik yoğunluk toplam nüfusu tüm alana, fizyolojik yoğunluk toplam nüfusu tarım alanına böler. Tarımsal yoğunlukta ise pay tarımla geçinen nüfustur. Bu ölçütlerin aynı birimi taşıması aynı şeyi ölçtükleri anlamına gelmez. Tarım alanı daralınca toplam nüfus değişmese de fizyolojik yoğunluk artabilir. Tek bir yoğunluk göstergesinden verimlilik veya refah sonucu kesin çıkarılamaz.",
      "source": "https://orgm.meb.gov.tr/meb_iys_dosyalar/2023_12/21151051_cografya1.pdf",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    },
    "expansionUnit": {
      "id": "v53-cografya-uygulama",
      "title": "Coğrafya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Nüfus yoğunluğu türlerini karşılaştırma · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "map",
      "title": "Nüfus yoğunluğu türlerini karşılaştırma",
      "focus": "Aynı nüfus, farklı paydalar",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-cografya-yogunluk-payda-secimi-q2",
    "course": "Coğrafya",
    "author": "cografya_tr",
    "topic": "Nüfus yoğunluğu türlerini karşılaştırma",
    "text": "Tarım alanı ve toplam alanı değişmeyen bölgede toplam nüfus artarken tarımla geçinen kişi sayısı aynı kalıyor. Bu bilgilerle tarımsal nüfus yoğunluğu değişmez.",
    "blank": "tarımsal",
    "wrong": [
      "aritmetik",
      "fizyolojik",
      "toplam nüfusun tarım alanına oranı olan"
    ],
    "explanation": "Tarımsal yoğunlukta tarımla geçinen nüfus ve tarım alanı kullanılır; ikisi de sabittir. Diğer iki yoğunluk toplam nüfustan etkilenir.",
    "source": "https://orgm.meb.gov.tr/meb_iys_dosyalar/2023_12/21151051_cografya1.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-cografya-yogunluk-payda-secimi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-cografya-uygulama",
      "title": "Coğrafya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Nüfus yoğunluğu türlerini karşılaştırma · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "map",
      "title": "Nüfus yoğunluğu türlerini karşılaştırma",
      "focus": "Aynı nüfus, farklı paydalar",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-cografya-yogunluk-payda-secimi-q3",
    "course": "Coğrafya",
    "author": "cografya_tr",
    "topic": "Nüfus yoğunluğu türlerini karşılaştırma",
    "text": "A ve B bölgelerinin nüfusları ve toplam alanları eşit; A'nın tarım alanı B'ninkinin yarısıdır. A'nın fizyolojik yoğunluğu B'ninkinin iki katıdır.",
    "blank": "iki",
    "wrong": [
      "bir",
      "dört",
      "yarım"
    ],
    "explanation": "Paylar aynı, A'nın paydası yarım olduğundan oran iki katına çıkar. Aritmetik yoğunluklar ise eşittir.",
    "source": "https://orgm.meb.gov.tr/meb_iys_dosyalar/2023_12/21151051_cografya1.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "acceptedAnswers": [
      "2"
    ],
    "feedGroupKey": "v53-cografya-yogunluk-payda-secimi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-cografya-uygulama",
      "title": "Coğrafya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Nüfus yoğunluğu türlerini karşılaştırma · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "map",
      "title": "Nüfus yoğunluğu türlerini karşılaştırma",
      "focus": "Aynı nüfus, farklı paydalar",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-cografya-olcek-uzunluk-alan-q1",
    "course": "Coğrafya",
    "author": "cografya_tr",
    "topic": "Harita ölçeğinde uzunluk ve alan",
    "text": "1/250000 ölçekli haritada bir yol 6 cm ölçülüyor. Haritanın gösterdiği gerçek uzunluk 15 km olur.",
    "blank": "15",
    "wrong": [
      "1,5",
      "24",
      "150"
    ],
    "explanation": "6×250000=1500000 cm'dir. 100000 cm bir kilometre olduğundan uzaklık 15 km bulunur.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/cografya/files/basic-html/page63.html",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "KPSS"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-cografya-olcek-uzunluk-alan",
    "feedHidden": false,
    "feedCard": {
      "title": "Ölçek değişince alan karesel değişir",
      "text": "Kesir ölçek, haritadaki uzunluğun aynı birimdeki gerçek uzunluğa oranıdır. 1/100000, haritada 1 cm'nin gerçekte 1 km olduğunu söyler. Alan dönüşümünde ölçeğin paydasının karesi kullanılır. Aynı bölge daha büyük ölçekte çizilince haritadaki uzunluklar ve kapladığı alan büyür. Payda büyüdükçe ölçek küçülür; büyük sayı ile büyük ölçek ifadelerini karıştırma.",
      "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/cografya/files/basic-html/page63.html",
      "level": "Orta",
      "exams": [
        "TYT",
        "KPSS"
      ]
    },
    "expansionUnit": {
      "id": "v53-cografya-uygulama",
      "title": "Coğrafya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Harita ölçeğinde uzunluk ve alan · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "map",
      "title": "Harita ölçeğinde uzunluk ve alan",
      "focus": "Ölçek değişince alan karesel değişir",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-cografya-olcek-uzunluk-alan-q2",
    "course": "Coğrafya",
    "author": "cografya_tr",
    "topic": "Harita ölçeğinde uzunluk ve alan",
    "text": "Aynı bölge 1/400000 yerine 1/200000 ölçekte, aynı oranlar korunarak çiziliyor. Haritada kapladığı alan dört katına çıkar.",
    "blank": "dört",
    "wrong": [
      "iki",
      "sekiz",
      "bir"
    ],
    "explanation": "Yeni haritadaki uzunluklar iki katına çıkar; alan uzunluk oranının karesiyle dört kat olur.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/cografya/files/basic-html/page63.html",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "KPSS"
    ],
    "acceptedAnswers": [
      "4"
    ],
    "feedGroupKey": "v53-cografya-olcek-uzunluk-alan",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-cografya-uygulama",
      "title": "Coğrafya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Harita ölçeğinde uzunluk ve alan · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "map",
      "title": "Harita ölçeğinde uzunluk ve alan",
      "focus": "Ölçek değişince alan karesel değişir",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-cografya-olcek-uzunluk-alan-q3",
    "course": "Coğrafya",
    "author": "cografya_tr",
    "topic": "Harita ölçeğinde uzunluk ve alan",
    "text": "1/300000 ölçekli haritada bir göl 5 cm² alan kaplıyor. İzdüşüm alanı, uzunluk-alan dönüşümü ayrımına dikkat edilince 45 km² olur.",
    "blank": "45",
    "wrong": [
      "15",
      "1,5",
      "150"
    ],
    "explanation": "Bir santimetre üç kilometreye karşılık gelir; bir santimetrekare dokuz kilometrekareye karşılık gelir. 5×9=45 km².",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/cografya/files/basic-html/page63.html",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "KPSS"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-cografya-olcek-uzunluk-alan",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-cografya-uygulama",
      "title": "Coğrafya · Kavramlar ve uygulama"
    },
    "lessonTitle": "Harita ölçeğinde uzunluk ve alan · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "map",
      "title": "Harita ölçeğinde uzunluk ve alan",
      "focus": "Ölçek değişince alan karesel değişir",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-tarih-radyokarbon-kanit-siniri-q1",
    "course": "Tarih",
    "author": "tarih_arsivi",
    "topic": "Tarihlendirme yöntemlerinin kanıt sınırları",
    "text": "Bir kazıdaki taş aletin yakınında farklı malzemeler bulunuyor. Radyokarbon yöntemiyle doğrudan yaş ölçümü için uygun örnek, işlenmemiş kaya veya metal yerine odun kömürüdür.",
    "blank": "odun kömürüdür",
    "wrong": [
      "granit parçasıdır",
      "bakır levhadır",
      "kuvars kristalidir"
    ],
    "explanation": "Odun kömürü, geçmişte canlı olan karbonlu malzemedir. Taş veya metal doğrudan aynı yöntemle tarihlenmez.",
    "source": "https://humanorigins.si.edu/evidence/dating",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "odun kömürü"
    ],
    "feedGroupKey": "v53-tarih-radyokarbon-kanit-siniri",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir örneğin yaşı, olayın tarihi değildir",
      "text": "Radyokarbon yöntemi bir zamanlar canlı olan karbonlu kalıntıları tarihlendirmede kullanılır; taş aletin üretim günü doğrudan bu yöntemle ölçülmez. Yaklaşık elli bin yıllık üst sınırın ötesinde başka yöntemler gerekir. Ölçülen numune ile tarihsel olay arasında bağ kurarken örneğin bulunduğu katmana sonradan taşınması veya eski malzemenin yeniden kullanılması gibi olasılıklar araştırılmalıdır.",
      "source": "https://humanorigins.si.edu/evidence/dating",
      "level": "Orta-zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-tarih-uygulama",
      "title": "Tarih · Kavramlar ve uygulama"
    },
    "lessonTitle": "Tarihlendirme yöntemlerinin kanıt sınırları · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "timeline",
      "title": "Tarihlendirme yöntemlerinin kanıt sınırları",
      "focus": "Bir örneğin yaşı, olayın tarihi değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-tarih-radyokarbon-kanit-siniri-q2",
    "course": "Tarih",
    "author": "tarih_arsivi",
    "topic": "Tarihlendirme yöntemlerinin kanıt sınırları",
    "text": "Bir araştırmacı yüz binlerce yıllık organik kalıntının yaşını yalnız radyokarbonla kesinleştirmek istiyor. Yöntemin kullanılabilir yaş aralığı aşılmış olduğundan bu plan uygun değildir.",
    "blank": "uygun değildir",
    "wrong": [
      "tek başına yeterlidir",
      "her malzemeye uygulanır",
      "takvim yaşı için hatasızdır"
    ],
    "explanation": "Radyokarbonun pratik aralığı yaklaşık elli bin yıla kadardır. Çok daha eski örnekler için uygun başka tarihlendirme yöntemleri gerekir.",
    "source": "https://humanorigins.si.edu/evidence/dating",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "uygunsuzdur"
    ],
    "feedGroupKey": "v53-tarih-radyokarbon-kanit-siniri",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-tarih-uygulama",
      "title": "Tarih · Kavramlar ve uygulama"
    },
    "lessonTitle": "Tarihlendirme yöntemlerinin kanıt sınırları · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "timeline",
      "title": "Tarihlendirme yöntemlerinin kanıt sınırları",
      "focus": "Bir örneğin yaşı, olayın tarihi değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-tarih-radyokarbon-kanit-siniri-q3",
    "course": "Tarih",
    "author": "tarih_arsivi",
    "topic": "Tarihlendirme yöntemlerinin kanıt sınırları",
    "text": "Bir tabakada tarihlenen kömür parçasının eski bir yangından taşınmış olabileceği biliniyor. Kömürün yaşını doğrudan tabakanın oluştuğu tarihle eşitlemeden önce bağlam ilişkisi araştırılmalıdır.",
    "blank": "bağlam ilişkisi",
    "wrong": [
      "yalnız kazı ekibinin sayısı",
      "yalnız taşın rengi",
      "güncel piyasa değeri"
    ],
    "explanation": "Numunenin daha eski olması veya sonradan taşınması, bulunduğu birikimin yaşıyla aynı olmadığını gösterebilir.",
    "source": "https://www.nps.gov/moja/learn/upload/2019MOJAscience_508.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "numunenin bağlamı",
      "örneğin bağlamı"
    ],
    "feedGroupKey": "v53-tarih-radyokarbon-kanit-siniri",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-tarih-uygulama",
      "title": "Tarih · Kavramlar ve uygulama"
    },
    "lessonTitle": "Tarihlendirme yöntemlerinin kanıt sınırları · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "timeline",
      "title": "Tarihlendirme yöntemlerinin kanıt sınırları",
      "focus": "Bir örneğin yaşı, olayın tarihi değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-tarih-kongre-kararlari-karsilastirma-q1",
    "course": "Tarih",
    "author": "tarih_arsivi",
    "topic": "Millî Mücadele kongrelerinde temsil ve bağımsızlık",
    "text": "Erzurum'da bölgesel temsilcilerin katıldığı kongre, millî sınırlar içindeki bütün vatanın ayrılamayacağını ilan ediyor. Buna göre kararların kapsamı yalnız katılımcıların bölgesiyle sınırlı değildir.",
    "blank": "sınırlı değildir",
    "wrong": [
      "zorunlu olarak sınırlıdır",
      "yalnız ekonomik ilişkilerdir",
      "dış devletlere bırakılmıştır"
    ],
    "explanation": "Katılımcı kapsamı bölgesel olsa da vatanın bütünlüğü ilkesi ülkenin bütününe ilişkindir.",
    "source": "https://ataturkansiklopedisi.gov.tr/detay/673/Erzurum-Kongresi",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "acceptedAnswers": [
      "sınırlanamaz"
    ],
    "feedGroupKey": "v53-tarih-kongre-kararlari-karsilastirma",
    "feedHidden": false,
    "feedCard": {
      "title": "Toplanış kapsamı ile kararların kapsamı",
      "text": "Erzurum Kongresi bölgesel temsil temeliyle toplansa da vatanın bütünlüğü ve millî irade gibi bütün ülkeye ilişkin kararlar aldı. Sivas'ta bu ilkeler ülke çapındaki örgütlenmeyle genişledi. Bir kongrenin toplandığı yer veya katılımcı kökeni kararlarının yalnız o bölgeyi ilgilendirdiğini göstermez. Dış yardımı bütünüyle reddetmek ile bağımsızlığı zedeleyen manda ve himayeyi reddetmek de aynı tutum değildir.",
      "source": "https://ataturkansiklopedisi.gov.tr/detay/673/Erzurum-Kongresi",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    },
    "expansionUnit": {
      "id": "v53-tarih-uygulama",
      "title": "Tarih · Kavramlar ve uygulama"
    },
    "lessonTitle": "Millî Mücadele kongrelerinde temsil ve bağımsızlık · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "timeline",
      "title": "Millî Mücadele kongrelerinde temsil ve bağımsızlık",
      "focus": "Toplanış kapsamı ile kararların kapsamı",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-tarih-kongre-kararlari-karsilastirma-q2",
    "course": "Tarih",
    "author": "tarih_arsivi",
    "topic": "Millî Mücadele kongrelerinde temsil ve bağımsızlık",
    "text": "Kongre kararlarında bağımsızlığı zedelemeyen dış yardım kabul edilirken manda reddediliyor. Bu iki tutum, bütün dış ilişkileri kesmekten çok siyasal bağımsızlığı koruma amacıyla uyumludur.",
    "blank": "siyasal bağımsızlığı",
    "wrong": [
      "yabancı yönetimi",
      "bölgesel ayrılığı",
      "dış himayeyi"
    ],
    "explanation": "Yardımın kabulü egemenliğin devrini zorunlu kılmaz; manda karşıtlığının belirleyici amacı bağımsızlıktır.",
    "source": "https://ataturkansiklopedisi.gov.tr/detay/673/Erzurum-Kongresi",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "acceptedAnswers": [
      "millî bağımsızlığı"
    ],
    "feedGroupKey": "v53-tarih-kongre-kararlari-karsilastirma",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-tarih-uygulama",
      "title": "Tarih · Kavramlar ve uygulama"
    },
    "lessonTitle": "Millî Mücadele kongrelerinde temsil ve bağımsızlık · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "timeline",
      "title": "Millî Mücadele kongrelerinde temsil ve bağımsızlık",
      "focus": "Toplanış kapsamı ile kararların kapsamı",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-tarih-kongre-kararlari-karsilastirma-q3",
    "course": "Tarih",
    "author": "tarih_arsivi",
    "topic": "Millî Mücadele kongrelerinde temsil ve bağımsızlık",
    "text": "Sivas Kongresi, önceki bölgesel örgütlenmenin ilkelerini ülke bütününü kapsayan bir yapı içinde genişletiyor. Bu gelişme mücadelede ortak temsilin güçlenmesi olarak yorumlanabilir.",
    "blank": "ortak temsilin",
    "wrong": [
      "bölgesel kopuşun",
      "yabancı vesayetin",
      "yerel ayrışmanın"
    ],
    "explanation": "Ülke çapındaki örgütlenme, ayrı bölgelerin birlikte hareket etmesini ve temsilin genişlemesini destekler.",
    "source": "https://ataturkansiklopedisi.gov.tr/detay/294/Sivas-Kongresi",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "acceptedAnswers": [
      "millî temsilin"
    ],
    "feedGroupKey": "v53-tarih-kongre-kararlari-karsilastirma",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-tarih-uygulama",
      "title": "Tarih · Kavramlar ve uygulama"
    },
    "lessonTitle": "Millî Mücadele kongrelerinde temsil ve bağımsızlık · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "timeline",
      "title": "Millî Mücadele kongrelerinde temsil ve bağımsızlık",
      "focus": "Toplanış kapsamı ile kararların kapsamı",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-mimari-isi-koprusu-sureklilik-q1",
    "course": "Mimari",
    "author": "muhendis_bey",
    "topic": "Yapı kabuğunda ısı akışı",
    "text": "Bir cephede tuğla araları yalıtılmıştır; beton döşeme uçlarında ise yalıtım kesilir. Kışın özellikle bu uçların iç yüzeyi daha soğuktur. Malzeme üzerinden oluşan bu yerel ısı geçişi ısı köprüsü ile açıklanır.",
    "blank": "ısı köprüsü",
    "wrong": [
      "hava sızıntısı",
      "güneş ışınımı",
      "yalnız iç yüzey yoğuşması"
    ],
    "explanation": "Beton bağlantı, yalıtılmış alanı aşan bir iletim yolu oluşturur. Açık bir çatlak veya hava hareketi verilmediğinden hava sızıntısı sonucu çıkarılamaz.",
    "source": "https://www.energy.gov/cmei/buildings/zeb-technologies-building-envelope-architectural-considerations",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-mimari-isi-koprusu-sureklilik",
    "feedHidden": false,
    "feedCard": {
      "title": "Yalıtımda en zayıf bağlantıyı bulmak",
      "text": "Duvarın iyi yalıtılması, beton döşeme ucu veya metal bağlantı üzerinden oluşan ısı kaybını tek başına çözmez. Yalıtımın kesildiği bu yollar ısı köprüsü oluşturabilir. Sürekli dış yalıtım, bağlantıları da kapsayarak kaybı azaltır. Isı köprüsü ile hava sızıntısı farklıdır: biri malzeme üzerinden iletim, diğeri açıklıktan hava hareketidir; çözüm seçmeden önce mekanizma belirlenmelidir.",
      "source": "https://www.energy.gov/cmei/buildings/zeb-technologies-building-envelope-architectural-considerations",
      "level": "Orta-zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-mimari-uygulama",
      "title": "Mimari · Kavramlar ve uygulama"
    },
    "lessonTitle": "Yapı kabuğunda ısı akışı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "architecture",
      "title": "Yapı kabuğunda ısı akışı",
      "focus": "Yalıtımda en zayıf bağlantıyı bulmak",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-mimari-isi-koprusu-sureklilik-q2",
    "course": "Mimari",
    "author": "muhendis_bey",
    "topic": "Yapı kabuğunda ısı akışı",
    "text": "Bir tasarımda taşıyıcı dikmeler arasındaki boşluklar yalıtılmış, ancak dikmeler açıkta kalmıştır. Bu bağlantılardan geçen ısıyı azaltmak için boşluk dolgusuna ek olarak seçilecek yaklaşım sürekli dış yalıtım olmalıdır.",
    "blank": "sürekli dış yalıtım",
    "wrong": [
      "yalnız boşluk dolgusunu kalınlaştırma",
      "yalnız hava sızdırmazlık contasını yenileme",
      "yalnız iç sıvayı kalınlaştırma"
    ],
    "explanation": "Dıştaki kesintisiz katman yalnız boşlukları değil, taşıyıcı elemanların oluşturduğu yolları da örter. Boya rengi aynı işi görmez.",
    "source": "https://www.energy.gov/cmei/buildings/articles/structural-support-windows-walls-continuous-insulation",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "kesintisiz dış yalıtım"
    ],
    "feedGroupKey": "v53-mimari-isi-koprusu-sureklilik",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-mimari-uygulama",
      "title": "Mimari · Kavramlar ve uygulama"
    },
    "lessonTitle": "Yapı kabuğunda ısı akışı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "architecture",
      "title": "Yapı kabuğunda ısı akışı",
      "focus": "Yalıtımda en zayıf bağlantıyı bulmak",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-mimari-isi-koprusu-sureklilik-q3",
    "course": "Mimari",
    "author": "muhendis_bey",
    "topic": "Yapı kabuğunda ısı akışı",
    "text": "Bir duvar birleşiminde açıklıklar hava geçirmeyecek biçimde kapatılmıştır; buna rağmen içeriden dışarı uzanan metal bağlantı sıcaklık farkında ısı taşır. Bu gözlemde azaltılması gereken aktarım mekanizması iletim olarak belirlenir.",
    "blank": "iletim",
    "wrong": [
      "taşınım",
      "ışıma",
      "buharlaşma"
    ],
    "explanation": "Hava geçişi kesilse de katı metal ısı iletebilir. Hava sızdırmazlığı ile ısı yalıtımının sürekliliği bu nedenle ayrı değerlendirilir.",
    "source": "https://www.energy.gov/cmei/buildings/zeb-technologies-building-envelope-architectural-considerations",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "ısı iletimi"
    ],
    "feedGroupKey": "v53-mimari-isi-koprusu-sureklilik",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-mimari-uygulama",
      "title": "Mimari · Kavramlar ve uygulama"
    },
    "lessonTitle": "Yapı kabuğunda ısı akışı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "architecture",
      "title": "Yapı kabuğunda ısı akışı",
      "focus": "Yalıtımda en zayıf bağlantıyı bulmak",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-mimari-miras-mudahale-kaniti-q1",
    "course": "Mimari",
    "author": "muhendis_bey",
    "topic": "Mimari mirasta koruma kararları",
    "text": "Bir antik yapının yerinde bulunan özgün sütun parçaları belgelenerek yeniden birleştiriliyor; bütünlük için gereken az miktardaki yeni malzeme ayırt edilebilir tutuluyor. Bu işlem, varsayımsal yeniden yapımdan farklı olarak anastiloz kapsamında değerlendirilir.",
    "blank": "anastiloz",
    "wrong": [
      "rekonstrüksiyon",
      "yüzey konsolidasyonu",
      "başka yere taşıma"
    ],
    "explanation": "Anastiloz mevcut, dağılmış özgün parçaların bir araya getirilmesine dayanır; yeni bir yapıyı tahminle üretmek değildir.",
    "source": "https://www.icomos.org/images/DOCUMENTS/Charters/venice_e.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "acceptedAnswers": [
      "anastylosis"
    ],
    "feedGroupKey": "v53-mimari-miras-mudahale-kaniti",
    "feedHidden": false,
    "feedCard": {
      "title": "Restorasyon neden geçmişi taklit etmez?",
      "text": "Venedik Tüzüğü, restorasyonu tarihsel kanıtla sınırlar: belgesiz ayrıntılar kesin geçmiş gibi üretilmez. Eksik bölüme eklenen unsur bütüne uyarken özgünden ayırt edilebilmelidir. Farklı dönemlerin değerli katkıları sırf tek üslup elde etmek için kaldırılmaz. Kazı kalıntılarında özgün, dağılmış parçaların birleştirilmesi olan anastiloz ile varsayıma dayalı yeniden yapım aynı işlem değildir.",
      "source": "https://www.icomos.org/images/DOCUMENTS/Charters/venice_e.pdf",
      "level": "Zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-mimari-uygulama",
      "title": "Mimari · Kavramlar ve uygulama"
    },
    "lessonTitle": "Mimari mirasta koruma kararları · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "architecture",
      "title": "Mimari mirasta koruma kararları",
      "focus": "Restorasyon neden geçmişi taklit etmez?",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-mimari-miras-mudahale-kaniti-q2",
    "course": "Mimari",
    "author": "muhendis_bey",
    "topic": "Mimari mirasta koruma kararları",
    "text": "Tarihî cephede eksik bir bezeme tamamlanacaktır. Venedik Tüzüğü'ne uygun tasarım, bütüne uyum sağlarken yeni kısmın özgün bölümden ayırt edilebilir olmasını gözetir.",
    "blank": "ayırt edilebilir",
    "wrong": [
      "özgünle tamamen karıştırılabilir",
      "belgesiz biçimde tamamlanmış",
      "özgün dokuyu bütünüyle örten"
    ],
    "explanation": "Uyum, eklentinin özgün tarihsel kanıt gibi sunulması anlamına gelmez. Ayrım, yapının geçmişinin yanlış okunmasını önler.",
    "source": "https://www.icomos.org/images/DOCUMENTS/Charters/venice_e.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-mimari-miras-mudahale-kaniti",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-mimari-uygulama",
      "title": "Mimari · Kavramlar ve uygulama"
    },
    "lessonTitle": "Mimari mirasta koruma kararları · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "architecture",
      "title": "Mimari mirasta koruma kararları",
      "focus": "Restorasyon neden geçmişi taklit etmez?",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-mimari-miras-mudahale-kaniti-q3",
    "course": "Mimari",
    "author": "muhendis_bey",
    "topic": "Mimari mirasta koruma kararları",
    "text": "Bir yapının iki farklı döneme ait, tarihsel değeri olan bölümleri korunmuştur. Yalnız ilk dönemin görünüşünü elde etmek için sonraki değerli ekleri kaldırmak, koruma yaklaşımında üslup birliği amacının yeterli gerekçe olmadığını gözden kaçırır.",
    "blank": "üslup birliği",
    "wrong": [
      "yapısal güvenlik",
      "özgün malzemeyi belgeleme",
      "düzenli bakım"
    ],
    "explanation": "Tüzük farklı dönemlerin geçerli katkılarına saygıyı vurgular. Bir yapıyı tek döneme benzetme arzusu tek başına kaldırma gerekçesi değildir.",
    "source": "https://www.icomos.org/images/DOCUMENTS/Charters/venice_e.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-mimari-miras-mudahale-kaniti",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-mimari-uygulama",
      "title": "Mimari · Kavramlar ve uygulama"
    },
    "lessonTitle": "Mimari mirasta koruma kararları · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "architecture",
      "title": "Mimari mirasta koruma kararları",
      "focus": "Restorasyon neden geçmişi taklit etmez?",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-mimari-rampa-egim-hesabi-q1",
    "course": "Mimari",
    "author": "muhendis_bey",
    "topic": "Erişilebilir dolaşımda ölçü ve eğim",
    "text": "Bir rampanın kot farkı 0,60 m, yatay uzunluğu 12 m'dir. Kot farkı yatay uzunluğa bölünüp yüzle çarpıldığında rampanın eğimi %5 olarak hesaplanır.",
    "blank": "%5",
    "wrong": [
      "%0,5",
      "%20",
      "%60"
    ],
    "explanation": "0,60 / 12 = 0,05'tir. Yüzdeye çevirmek için 100 ile çarpılır; sonuç yüzde beştir.",
    "source": "https://www.access-board.gov/ada/guides/chapter-4-ramps-and-curb-ramps/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [
      "5%",
      "yüzde 5",
      "yüzde beş"
    ],
    "feedGroupKey": "v53-mimari-rampa-egim-hesabi",
    "feedHidden": false,
    "feedCard": {
      "title": "Rampa çiziminde kot ile uzunluğu ayırmak",
      "text": "Rampa eğimi, kot farkının yatay uzunluğa oranıdır; eğik yüzeyin uzunluğuyla karıştırılmaz. Aynı yüksekliği daha uzun bir yatay mesafede aşmak eğimi azaltır. Sahanlık, korkuluk ve yüzey koşulları da erişilebilirliği etkiler; yalnız eğim hesabı yeterli değildir. Buradaki yüzde sınırları soru içinde verilen tasarım hedefleridir, Türkiye için genel bir yasal sınır iddiası değildir.",
      "source": "https://www.access-board.gov/ada/guides/chapter-4-ramps-and-curb-ramps/",
      "level": "Orta",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-mimari-uygulama",
      "title": "Mimari · Kavramlar ve uygulama"
    },
    "lessonTitle": "Erişilebilir dolaşımda ölçü ve eğim · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "architecture",
      "title": "Erişilebilir dolaşımda ölçü ve eğim",
      "focus": "Rampa çiziminde kot ile uzunluğu ayırmak",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-mimari-rampa-egim-hesabi-q2",
    "course": "Mimari",
    "author": "muhendis_bey",
    "topic": "Erişilebilir dolaşımda ölçü ve eğim",
    "text": "Bir projede 0,80 m kot farkı için soru koşulu olarak en fazla %5 eğim hedefleniyor. Sahanlıklar hariç gerekli en kısa yatay rampa uzunluğu 16 m olur.",
    "blank": "16 m",
    "wrong": [
      "4 m",
      "8 m",
      "40 m"
    ],
    "explanation": "Uzunluk = 0,80 / 0,05 = 16 metredir. Sahanlıkların alanı bu eğimli bölüm hesabına ayrıca eklenir.",
    "source": "https://www.access-board.gov/ada/guides/chapter-4-ramps-and-curb-ramps/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [
      "16 metre"
    ],
    "feedGroupKey": "v53-mimari-rampa-egim-hesabi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-mimari-uygulama",
      "title": "Mimari · Kavramlar ve uygulama"
    },
    "lessonTitle": "Erişilebilir dolaşımda ölçü ve eğim · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "architecture",
      "title": "Erişilebilir dolaşımda ölçü ve eğim",
      "focus": "Rampa çiziminde kot ile uzunluğu ayırmak",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-mimari-rampa-egim-hesabi-q3",
    "course": "Mimari",
    "author": "muhendis_bey",
    "topic": "Erişilebilir dolaşımda ölçü ve eğim",
    "text": "Bir çizimde 40 cm yükselen rampanın yatay uzunluğu 8 m gösterilmiştir. Eğim hesabında santimetre ile metreyi doğrudan bölmek yerine aynı uzunluk birimi kullanılması gerekir.",
    "blank": "aynı uzunluk birimi",
    "wrong": [
      "kot yerine kat yüksekliği",
      "yatay yerine çizim uzunluğu",
      "uzunluk yerine yüzey alanı"
    ],
    "explanation": "40 cm, 0,40 m olarak dönüştürülür; 0,40/8 hesabı yapılır. Birimlerin karıştırılması eğimi yüz kat hatalı gösterebilir.",
    "source": "https://www.access-board.gov/aba/chapter/ch04/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [
      "aynı birim"
    ],
    "feedGroupKey": "v53-mimari-rampa-egim-hesabi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-mimari-uygulama",
      "title": "Mimari · Kavramlar ve uygulama"
    },
    "lessonTitle": "Erişilebilir dolaşımda ölçü ve eğim · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "architecture",
      "title": "Erişilebilir dolaşımda ölçü ve eğim",
      "focus": "Rampa çiziminde kot ile uzunluğu ayırmak",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzik-bilesik-olcu-yorumlama-q1",
    "course": "Müzik",
    "author": "klasik_muzik",
    "topic": "Ölçü gruplaması ve tempo",
    "text": "Altı sekizlikten oluşan bir ölçüde vurgular birinci ve dördüncü sekizlikte toplanıyor. Olağan 6/8 yorumunda ölçünün ana vuruş sayısı iki olarak duyulur.",
    "blank": "iki",
    "wrong": [
      "üç",
      "altı",
      "sekiz"
    ],
    "explanation": "Sekizlikler 3+3 gruplandığında her grup bir ana vuruştur. Üstteki 6, altı ana vuruş anlamına gelmez.",
    "source": "https://viva.pressbooks.pub/openmusictheory/chapter/compound-meters-and-time-signatures/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "2"
    ],
    "feedGroupKey": "v53-muzik-bilesik-olcu-yorumlama",
    "feedHidden": false,
    "feedCard": {
      "title": "6/8 ile 3/4 neden aynı hissedilmez?",
      "text": "6/8 ve 3/4 bir ölçüde aynı toplam nota değerini taşıyabilir; fakat olağan vurgu grupları farklıdır. 6/8'de iki ana vuruş üçer sekizliğe, 3/4'te üç ana vuruş ikişer sekizliğe bölünür. Tempo sayısı ancak belirtilen vuruş birimiyle anlam kazanır. Noktalı dörtlüğe verilen hız ile dörtlüğe verilen aynı sayı, ölçüyü aynı sürede bitirmez.",
      "source": "https://viva.pressbooks.pub/openmusictheory/chapter/compound-meters-and-time-signatures/",
      "level": "Orta-zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-muzik-uygulama",
      "title": "Müzik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Ölçü gruplaması ve tempo · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "music",
      "title": "Ölçü gruplaması ve tempo",
      "focus": "6/8 ile 3/4 neden aynı hissedilmez?",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzik-bilesik-olcu-yorumlama-q2",
    "course": "Müzik",
    "author": "klasik_muzik",
    "topic": "Ölçü gruplaması ve tempo",
    "text": "Bir 6/8 parçada noktalı dörtlük dakikada 60 vuruştur. Her ölçü iki ana vuruş sürdüğüne göre bir ölçünün süresi 2 saniye olur.",
    "blank": "2 saniye",
    "wrong": [
      "1 saniye",
      "3 saniye",
      "6 saniye"
    ],
    "explanation": "Dakikada 60 ana vuruş, saniyede bir vuruştur. İki vuruşluk ölçü iki saniye sürer.",
    "source": "https://viva.pressbooks.pub/openmusictheory/chapter/compound-meters-and-time-signatures/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "iki saniye",
      "2 sn"
    ],
    "feedGroupKey": "v53-muzik-bilesik-olcu-yorumlama",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-muzik-uygulama",
      "title": "Müzik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Ölçü gruplaması ve tempo · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "music",
      "title": "Ölçü gruplaması ve tempo",
      "focus": "6/8 ile 3/4 neden aynı hissedilmez?",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzik-bilesik-olcu-yorumlama-q3",
    "course": "Müzik",
    "author": "klasik_muzik",
    "topic": "Ölçü gruplaması ve tempo",
    "text": "Bir ölçüde altı sekizlik eşit sürelerle çalınırken vurgular birinci, üçüncü ve beşinci notalara veriliyor. Üç ana vuruşun ikişerli bölündüğü bu düzen, olağan yorumuyla 3/4 ölçüsüne uygundur.",
    "blank": "3/4",
    "wrong": [
      "6/8",
      "9/8",
      "12/8"
    ],
    "explanation": "Vurgular 2+2+2 gruplamasını kurar. 6/8'in olağan gruplaması 3+3, 9/8'inki 3+3+3'tür.",
    "source": "https://viva.pressbooks.pub/openmusictheory/chapter/simple-meter-and-time-signatures/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-muzik-bilesik-olcu-yorumlama",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-muzik-uygulama",
      "title": "Müzik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Ölçü gruplaması ve tempo · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "music",
      "title": "Ölçü gruplaması ve tempo",
      "focus": "6/8 ile 3/4 neden aynı hissedilmez?",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzik-kadans-baglami-q1",
    "course": "Müzik",
    "author": "klasik_muzik",
    "topic": "Tonal cümlede bitiş ve beklenti",
    "text": "Do majörde cümle sonundaki sol-si-re akorunu do-mi-sol izliyor. Kök durumundaki V–I çözülmesi, bu bitiş bağlamında otantik kadans ailesine girer.",
    "blank": "otantik kadans",
    "wrong": [
      "plagal kadans",
      "yarım kadans",
      "aldatıcı kadans"
    ],
    "explanation": "V'ten tonik I'e bitiş otantik kadanstır. Tam veya eksik otantik ayrımı için soprano ve çevrim bilgileri de gerekir.",
    "source": "https://viva.pressbooks.pub/openmusictheorycopy/chapter/intro-to-harmony/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-muzik-kadans-baglami",
    "feedHidden": false,
    "feedCard": {
      "title": "Akor dizisini cümle sonuyla birlikte okumak",
      "text": "Tonal müzikte kadans, cümle sonunda kurulan bitiş işleviyle anlaşılır; her akor değişimi kadans değildir. V'ten I'e yönelim güçlü bir çözülme sağlayabilir. V'ten vi'ye geçiş beklenen tonik çözülmesini erteler. Aynı akor dizisinin cümle ortasında bulunmasıyla sonda durak oluşturması farklı yorumlanır. Akor numarası kadar ritim, melodi ve cümlenin yeri de önemlidir.",
      "source": "https://viva.pressbooks.pub/openmusictheorycopy/chapter/intro-to-harmony/",
      "level": "Orta-zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-muzik-uygulama",
      "title": "Müzik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Tonal cümlede bitiş ve beklenti · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "music",
      "title": "Tonal cümlede bitiş ve beklenti",
      "focus": "Akor dizisini cümle sonuyla birlikte okumak",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzik-kadans-baglami-q2",
    "course": "Müzik",
    "author": "klasik_muzik",
    "topic": "Tonal cümlede bitiş ve beklenti",
    "text": "Do majörde cümle sonunda dominanttan sonra beklenen do-mi-sol yerine la-do-mi geliyor. V–vi hareketi tonik beklentisini değiştirerek aldatıcı kadans oluşturur.",
    "blank": "aldatıcı kadans",
    "wrong": [
      "plagal kadans",
      "tam otantik kadans",
      "yarım kadans"
    ],
    "explanation": "Dominantın tonik yerine vi'ye yönelmesi beklenen kapanışı erteler. Yarım kadansta ise cümle dominantta biter.",
    "source": "https://viva.pressbooks.pub/openmusictheory/chapter/la-in-the-bass/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "aldatıcı bitiş"
    ],
    "feedGroupKey": "v53-muzik-kadans-baglami",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-muzik-uygulama",
      "title": "Müzik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Tonal cümlede bitiş ve beklenti · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "music",
      "title": "Tonal cümlede bitiş ve beklenti",
      "focus": "Akor dizisini cümle sonuyla birlikte okumak",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzik-kadans-baglami-q3",
    "course": "Müzik",
    "author": "klasik_muzik",
    "topic": "Tonal cümlede bitiş ve beklenti",
    "text": "Bir öğrenci parçada gördüğü her V–I bağlantısını otomatik olarak cümle bitişi sayıyor. Kadans yargısını doğrulamak için akor adlarının yanında cümle sonu bağlamını incelemesi gerekir.",
    "blank": "cümle sonu",
    "wrong": [
      "yalnız tonalite adı",
      "yalnız çalgının ses alanı",
      "yalnız akorların ses sayısı"
    ],
    "explanation": "Kadans bir bitiş işlevidir. Aynı armonik hareket devam eden bir cümlenin içinde de bulunabilir.",
    "source": "https://viva.pressbooks.pub/openmusictheorycopy/chapter/intro-to-harmony/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "cümlenin bitiş"
    ],
    "feedGroupKey": "v53-muzik-kadans-baglami",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-muzik-uygulama",
      "title": "Müzik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Tonal cümlede bitiş ve beklenti · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "music",
      "title": "Tonal cümlede bitiş ve beklenti",
      "focus": "Akor dizisini cümle sonuyla birlikte okumak",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzik-armonik-spektrum-q1",
    "course": "Müzik",
    "author": "klasik_muzik",
    "topic": "Çalgı sesinde spektrum ve tını",
    "text": "İdeal harmonik bir sesin ikinci ve üçüncü harmonikleri sırasıyla 600 ve 900 Hz olarak ölçülüyor. Bu kat ilişkisini açıklayan temel frekans 300 Hz olarak belirlenir.",
    "blank": "300 Hz",
    "wrong": [
      "150 Hz",
      "450 Hz",
      "900 Hz"
    ],
    "explanation": "İkinci harmonik 2f, üçüncü harmonik 3f değerindedir. 600/2 ve 900/3 aynı temel frekansı, 300 hertzi verir.",
    "source": "https://animations.physics.unsw.edu.au/jw/timbre-spectrum.htm",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "acceptedAnswers": [
      "300 hertz"
    ],
    "feedGroupKey": "v53-muzik-armonik-spektrum",
    "feedHidden": false,
    "feedCard": {
      "title": "Aynı nota, farklı çalgı sesi",
      "text": "Perdeyi yalnız sesin gürlüğüyle açıklayamayız. İdeal harmonik bir seste bileşenlerin frekansları temel frekansın tam katlarıdır; göreli güçleri ve sesin başlayıp sönme biçimi tınıya katkı verir. Temel bileşen fiziksel spektrumda zayıf olsa da harmonik düzen perde algısını destekleyebilir. Gerçek çalgılarda ideal kat ilişkilerinden sapmalar bulunabileceği için model ile ölçüm ayrılmalıdır.",
      "source": "https://animations.physics.unsw.edu.au/jw/timbre-spectrum.htm",
      "level": "Zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-muzik-uygulama",
      "title": "Müzik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Çalgı sesinde spektrum ve tını · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "music",
      "title": "Çalgı sesinde spektrum ve tını",
      "focus": "Aynı nota, farklı çalgı sesi",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzik-armonik-spektrum-q2",
    "course": "Müzik",
    "author": "klasik_muzik",
    "topic": "Çalgı sesinde spektrum ve tını",
    "text": "İki çalgı aynı perdeyi ve aynı toplam ses düzeyini üretmektedir; fakat üst harmoniklerinin göreli güçleri farklıdır. Bu ölçüm, duyulan tını farkının bir kaynağını açıklar.",
    "blank": "tını",
    "wrong": [
      "perde",
      "tempo",
      "ölçü"
    ],
    "explanation": "Aynı temel perdeyi taşıyan seslerde harmoniklerin dağılımı farklı olabilir. Bu fark çalgı rengini etkiler; tını yalnız buna da indirgenmez.",
    "source": "https://animations.physics.unsw.edu.au/jw/timbre-spectrum.htm",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "acceptedAnswers": [
      "ses rengi"
    ],
    "feedGroupKey": "v53-muzik-armonik-spektrum",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-muzik-uygulama",
      "title": "Müzik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Çalgı sesinde spektrum ve tını · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "music",
      "title": "Çalgı sesinde spektrum ve tını",
      "focus": "Aynı nota, farklı çalgı sesi",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzik-armonik-spektrum-q3",
    "course": "Müzik",
    "author": "klasik_muzik",
    "topic": "Çalgı sesinde spektrum ve tını",
    "text": "Bir harmonik sesin 200 Hz bileşeni filtrelenmiş, 400, 600 ve 800 Hz bileşenleri korunmuştur. İşitsel sistemin hâlâ 200 Hz perdesini algılayabilmesi, eksik temel olgusuyla açıklanabilir.",
    "blank": "eksik temel",
    "wrong": [
      "oktav eşdeğerliği",
      "yalnız rezonans",
      "yalnız genlik artışı"
    ],
    "explanation": "Kalan harmoniklerin ortak düzeni temel frekansın perdesini destekleyebilir. Fiziksel olarak temel bileşenin bulunmaması o perdenin hiç algılanamayacağı anlamına gelmez.",
    "source": "https://phys.unsw.edu.au/jw/musFAQ.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "acceptedAnswers": [
      "kayıp temel"
    ],
    "feedGroupKey": "v53-muzik-armonik-spektrum",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-muzik-uygulama",
      "title": "Müzik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Çalgı sesinde spektrum ve tını · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "music",
      "title": "Çalgı sesinde spektrum ve tını",
      "focus": "Aynı nota, farklı çalgı sesi",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-vatandaslik-cbk-kanun-siniri-q1",
    "course": "Vatandaşlık",
    "author": "hukuk_notlari",
    "topic": "Anayasal normların uygulama ilişkisi",
    "text": "Olağan dönemde daha yeni tarihli bir Cumhurbaşkanlığı kararnamesi ile yürürlükteki kanun aynı konuda farklı hükümler içeriyor. Anayasa'nın 104. maddesine göre uygulamada kanun hükümleri esas alınır.",
    "blank": "kanun hükümleri",
    "wrong": [
      "kararname hükümleri",
      "idari genelge hükümleri",
      "daha sonra yayımlananın hükümleri"
    ],
    "explanation": "Anayasa bu uyuşmazlıkta kanunun uygulanacağını belirtir. Kararnameyi yalnız daha yeni olduğu için üstün saymak yanlıştır.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "KPSS"
    ],
    "acceptedAnswers": [
      "kanun"
    ],
    "feedGroupKey": "v53-vatandaslik-cbk-kanun-siniri",
    "feedHidden": false,
    "feedCard": {
      "title": "Kanun ile kararnameyi aynı düzlemde okumamak",
      "text": "Olağan dönemde Cumhurbaşkanlığı kararnamesi yürütme alanında düzenleme aracıdır; sınırsız bir kanun yerine geçmez. Kanunda açıkça düzenlenen konu yeniden bu araçla düzenlenemez. Kanunla farklı hükümler varsa kanun uygulanır; Meclis sonradan aynı konuda kanun çıkarırsa kararname hükümsüz kalır. Olağanüstü hâl kararnamelerinin ayrı anayasal rejimi bu örneklerle karıştırılmamalıdır.",
      "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa",
      "level": "Zor",
      "exams": [
        "KPSS"
      ]
    },
    "expansionUnit": {
      "id": "v53-vatandaslik-uygulama",
      "title": "Vatandaşlık · Kavramlar ve uygulama"
    },
    "lessonTitle": "Anayasal normların uygulama ilişkisi · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "document",
      "title": "Anayasal normların uygulama ilişkisi",
      "focus": "Kanun ile kararnameyi aynı düzlemde okumamak",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-vatandaslik-cbk-kanun-siniri-q2",
    "course": "Vatandaşlık",
    "author": "hukuk_notlari",
    "topic": "Anayasal normların uygulama ilişkisi",
    "text": "Olağan dönemde kararnameyle düzenlenmiş bir konuda TBMM sonradan kanun çıkarıyor. Aynı konudaki Cumhurbaşkanlığı kararnamesi Anayasa uyarınca hükümsüz hâle gelir.",
    "blank": "hükümsüz hâle gelir",
    "wrong": [
      "kanunu hükümsüz bırakır",
      "kanunla birlikte zorunlu uygulanır",
      "yalnız mahkeme kararıyla etkisizleşir"
    ],
    "explanation": "Sonradan aynı konuda çıkarılan kanun, kararnamenin hükümsüz kalması sonucunu doğurur; bu durum Meclisin düzenleme yetkisini ortadan kaldırmaz.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "KPSS"
    ],
    "acceptedAnswers": [
      "hükümsüz hale gelir",
      "hükümsüz kalır"
    ],
    "feedGroupKey": "v53-vatandaslik-cbk-kanun-siniri",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-vatandaslik-uygulama",
      "title": "Vatandaşlık · Kavramlar ve uygulama"
    },
    "lessonTitle": "Anayasal normların uygulama ilişkisi · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "document",
      "title": "Anayasal normların uygulama ilişkisi",
      "focus": "Kanun ile kararnameyi aynı düzlemde okumamak",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-vatandaslik-cbk-kanun-siniri-q3",
    "course": "Vatandaşlık",
    "author": "hukuk_notlari",
    "topic": "Anayasal normların uygulama ilişkisi",
    "text": "Olağan dönemde bir konuda kanunun ayrıntılı ve açık düzenlemesi bulunuyor. Yürütmenin bu konuyu yeniden Cumhurbaşkanlığı kararnamesiyle düzenlemek istemesi, kanunda açıkça düzenlenen konular sınırına takılır.",
    "blank": "kanunda açıkça düzenlenen konular",
    "wrong": [
      "yalnız bütçeye ilişkin konular",
      "yalnız taşra örgütlenmesi",
      "yalnız uluslararası konular"
    ],
    "explanation": "104. madde kanunda açıkça düzenlenen konularda kararname çıkarılamayacağını söyler. Sorudaki olağan dönem koşulu önemlidir.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "KPSS"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-vatandaslik-cbk-kanun-siniri",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-vatandaslik-uygulama",
      "title": "Vatandaşlık · Kavramlar ve uygulama"
    },
    "lessonTitle": "Anayasal normların uygulama ilişkisi · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "document",
      "title": "Anayasal normların uygulama ilişkisi",
      "focus": "Kanun ile kararnameyi aynı düzlemde okumamak",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-vatandaslik-meclis-yeter-sayisi-q1",
    "course": "Vatandaşlık",
    "author": "hukuk_notlari",
    "topic": "TBMM toplantı ve karar yeter sayıları",
    "text": "600 üyeli TBMM'de Anayasa'nın 96. maddesindeki genel toplantı kuralı uygulanıyor. Üye tam sayısının üçte biri gerektiğinden toplantı için en az 200 milletvekili bulunmalıdır.",
    "blank": "200",
    "wrong": [
      "151",
      "301",
      "400"
    ],
    "explanation": "600/3 = 200 toplantı yeter sayısıdır. 151, genel karar kuralının alt sınırıdır; toplantı sınırı değildir.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "acceptedAnswers": [
      "iki yüz",
      "ikiyüz"
    ],
    "feedGroupKey": "v53-vatandaslik-meclis-yeter-sayisi",
    "feedHidden": false,
    "feedCard": {
      "title": "Salt çoğunluk her zaman aynı sayı değildir",
      "text": "Anayasa'da özel bir hüküm yoksa TBMM üye tam sayısının en az üçte biriyle toplanır. Karar için toplantıya katılanların salt çoğunluğu gerekir; ancak sayı üye tam sayısının dörtte birinin bir fazlasının altına inemez. 600 üyeli Mecliste taban 151'dir. Katılım arttığında gerekli oy da artabilir. Toplantı yeter sayısı, karar tabanı ve özel anayasal çoğunluklar birbirine karıştırılmamalıdır.",
      "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa",
      "level": "Orta-zor",
      "exams": [
        "KPSS"
      ]
    },
    "expansionUnit": {
      "id": "v53-vatandaslik-uygulama",
      "title": "Vatandaşlık · Kavramlar ve uygulama"
    },
    "lessonTitle": "TBMM toplantı ve karar yeter sayıları · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "document",
      "title": "TBMM toplantı ve karar yeter sayıları",
      "focus": "Salt çoğunluk her zaman aynı sayı değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-vatandaslik-meclis-yeter-sayisi-q2",
    "course": "Vatandaşlık",
    "author": "hukuk_notlari",
    "topic": "TBMM toplantı ve karar yeter sayıları",
    "text": "600 üyeli TBMM'de genel kurala tabi oylamaya 240 kişi katılıyor. Katılanların salt çoğunluğu 121 olsa da anayasal karar tabanı nedeniyle kabul için en az 151 olumlu oy gerekir.",
    "blank": "151",
    "wrong": [
      "121",
      "120",
      "200"
    ],
    "explanation": "Karar tabanı 600/4+1 = 151'dir. Katılanların salt çoğunluğu daha düşük kaldığında bu alt sınır uygulanır.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "acceptedAnswers": [
      "yüz elli bir"
    ],
    "feedGroupKey": "v53-vatandaslik-meclis-yeter-sayisi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-vatandaslik-uygulama",
      "title": "Vatandaşlık · Kavramlar ve uygulama"
    },
    "lessonTitle": "TBMM toplantı ve karar yeter sayıları · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "document",
      "title": "TBMM toplantı ve karar yeter sayıları",
      "focus": "Salt çoğunluk her zaman aynı sayı değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-vatandaslik-meclis-yeter-sayisi-q3",
    "course": "Vatandaşlık",
    "author": "hukuk_notlari",
    "topic": "TBMM toplantı ve karar yeter sayıları",
    "text": "600 üyeli TBMM'de özel çoğunluk gerektirmeyen bir kararın oylamasına 500 kişi katılıyor. Katılanların yarısından fazlası gerektiğinden kabul için en az 251 olumlu oy gerekir.",
    "blank": "251",
    "wrong": [
      "151",
      "250",
      "301"
    ],
    "explanation": "Salt çoğunluk 500/2+1 = 251'dir ve 151 tabanının üzerindedir. Genel kuralda sadece tabanı ezberlemek yeterli değildir.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "acceptedAnswers": [
      "iki yüz elli bir"
    ],
    "feedGroupKey": "v53-vatandaslik-meclis-yeter-sayisi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-vatandaslik-uygulama",
      "title": "Vatandaşlık · Kavramlar ve uygulama"
    },
    "lessonTitle": "TBMM toplantı ve karar yeter sayıları · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "document",
      "title": "TBMM toplantı ve karar yeter sayıları",
      "focus": "Salt çoğunluk her zaman aynı sayı değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-vatandaslik-bireysel-basvuru-sinirlari-q1",
    "course": "Vatandaşlık",
    "author": "hukuk_notlari",
    "topic": "Anayasa Mahkemesinde bireysel başvuru",
    "text": "Bir kişi etkili ve kullanılabilir istinaf yoluna başvurmadan doğrudan bireysel başvuru yapıyor. Genel kabul edilebilirlik kuralında önce başvuru yollarının tüketilmesi aranır.",
    "blank": "başvuru yollarının tüketilmesi",
    "wrong": [
      "ilk derece kararının alınması",
      "yalnız ihlal iddiasının yazılması",
      "istenen tazminatın hesaplanması"
    ],
    "explanation": "Bireysel başvuru ikincil bir hak arama yoludur. Verilen koşullarda etkili olağan yol kullanılmadan başvuru yapılması bu kurala takılır.",
    "source": "https://www.anayasa.gov.tr/tr/iletisim/sikca-sorulan-sorular/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "KPSS"
    ],
    "acceptedAnswers": [
      "olağan yolların tüketilmesi"
    ],
    "feedGroupKey": "v53-vatandaslik-bireysel-basvuru-sinirlari",
    "feedHidden": false,
    "feedCard": {
      "title": "Hak ihlali denetimi ile temyizi ayırmak",
      "text": "Bireysel başvuru, kamu gücünden kaynaklanan ve Anayasa ile AİHS'nin ortak koruma alanındaki hak ihlali iddiaları içindir. Olağan başvuru yolları kural olarak önce tüketilir. Anayasa Mahkemesi her davada ikinci bir temyiz mahkemesi değildir; yalnız kararın beğenilmemesi yeterli olmaz. Doğrudan bir kanunu iptal ettirme talebi ile kişiyi etkileyen somut hak ihlali başvurusu ayrı yollardır.",
      "source": "https://www.anayasa.gov.tr/tr/iletisim/sikca-sorulan-sorular/",
      "level": "Orta",
      "exams": [
        "KPSS"
      ]
    },
    "expansionUnit": {
      "id": "v53-vatandaslik-uygulama",
      "title": "Vatandaşlık · Kavramlar ve uygulama"
    },
    "lessonTitle": "Anayasa Mahkemesinde bireysel başvuru · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "document",
      "title": "Anayasa Mahkemesinde bireysel başvuru",
      "focus": "Hak ihlali denetimi ile temyizi ayırmak",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-vatandaslik-bireysel-basvuru-sinirlari-q2",
    "course": "Vatandaşlık",
    "author": "hukuk_notlari",
    "topic": "Anayasa Mahkemesinde bireysel başvuru",
    "text": "Bir başvurucu temel hak ihlali gerekçesi sunmadan, mahkemenin delilleri kendi istediği gibi değerlendirmesini istiyor. Bu talep yalnız kanun yolu şikâyeti niteliğinde kalır.",
    "blank": "kanun yolu şikâyeti",
    "wrong": [
      "soyut norm denetimi",
      "somut norm denetimi",
      "idari itiraz"
    ],
    "explanation": "Bireysel başvuru her delil veya hukuk yorumunun yeniden incelendiği bir temyiz yolu değildir. Başvuru somut hak ihlaliyle temellendirilmelidir.",
    "source": "https://www.anayasa.gov.tr/tr/iletisim/sikca-sorulan-sorular/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "KPSS"
    ],
    "acceptedAnswers": [
      "kanun yolu şikayeti"
    ],
    "feedGroupKey": "v53-vatandaslik-bireysel-basvuru-sinirlari",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-vatandaslik-uygulama",
      "title": "Vatandaşlık · Kavramlar ve uygulama"
    },
    "lessonTitle": "Anayasa Mahkemesinde bireysel başvuru · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "document",
      "title": "Anayasa Mahkemesinde bireysel başvuru",
      "focus": "Hak ihlali denetimi ile temyizi ayırmak",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-vatandaslik-bireysel-basvuru-sinirlari-q3",
    "course": "Vatandaşlık",
    "author": "hukuk_notlari",
    "topic": "Anayasa Mahkemesinde bireysel başvuru",
    "text": "Bir kişi, kendisini etkileyen somut işlem göstermeden bir kanunun herkese yönelik iptalini bireysel başvuruyla istiyor. 6216 sayılı Kanun bakımından yasama işlemi aleyhine doğrudan bireysel başvuru yapılamaz.",
    "blank": "doğrudan bireysel başvuru",
    "wrong": [
      "yetkili organın iptal davası",
      "mahkemenin itiraz yoluna başvurması",
      "derdest davada aykırılık itirazı"
    ],
    "explanation": "Yasama işlemlerine doğrudan bireysel başvuru ile iptal davası farklı usullerdir. İptal davasının ayrıca yetki ve süre koşulları vardır.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/kanun/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "KPSS"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-vatandaslik-bireysel-basvuru-sinirlari",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-vatandaslik-uygulama",
      "title": "Vatandaşlık · Kavramlar ve uygulama"
    },
    "lessonTitle": "Anayasa Mahkemesinde bireysel başvuru · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "document",
      "title": "Anayasa Mahkemesinde bireysel başvuru",
      "focus": "Hak ihlali denetimi ile temyizi ayırmak",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzecilik-provenans-karar-q1",
    "course": "Müzecilik",
    "author": "sanat_tarihi",
    "topic": "Koleksiyon ediniminde kanıt değerlendirme",
    "text": "Bir eser için yakın tarihli satış faturası bulunuyor, ancak bulunduğu ülkeden ne zaman ve hangi izinle çıkarıldığı bilinmiyor. Edinim kararı öncesinde ihracat geçmişi ayrıca araştırılmalıdır.",
    "blank": "ihracat geçmişi",
    "wrong": [
      "sergileme maliyeti",
      "malzeme bileşimi",
      "restorasyon takvimi"
    ],
    "explanation": "Fatura son işlemi gösterebilir; eserin ülkeler arası hareketinin hukuka uygunluğunu tek başına kanıtlamaz.",
    "source": "https://icom.museum/wp-content/uploads/2018/07/ICOM-code-En-web.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-muzecilik-provenans-karar",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir fatura, eserin bütün geçmişi değildir",
      "text": "Koleksiyona alınacak eserde estetik değer ile edinimin hukuki ve etik uygunluğu ayrı incelenir. Satıcının faturası, önceki sahiplik ve ihracat zincirindeki boşlukları tek başına kapatmaz. Köken araştırmasında belgeler karşılaştırılır; bilinmeyen dönemler açıkça belirtilir. İyi niyetli bir alıcı olmak, şüpheli geçmişi araştırma sorumluluğunu ortadan kaldırmaz.",
      "source": "https://icom.museum/en/resources/standards-guidelines/code-of-ethics/",
      "level": "Orta-zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-muzecilik-uygulama",
      "title": "Müzecilik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Koleksiyon ediniminde kanıt değerlendirme · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "museum",
      "title": "Koleksiyon ediniminde kanıt değerlendirme",
      "focus": "Bir fatura, eserin bütün geçmişi değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzecilik-provenans-karar-q2",
    "course": "Müzecilik",
    "author": "sanat_tarihi",
    "topic": "Koleksiyon ediniminde kanıt değerlendirme",
    "text": "Bir koleksiyon kaydında eserin 1950–1980 arasındaki sahipleri bilinmiyor. Araştırmacının bu aralığı varsayımla doldurmak yerine belgelenmemiş dönem olarak işaretlemesi bilimsel açıdan uygundur.",
    "blank": "belgelenmemiş dönem",
    "wrong": [
      "kesin yasal sahiplik",
      "kanıtlanmış bağış zinciri",
      "kesintisiz provenans"
    ],
    "explanation": "Kaynakların sustuğu aralık kesin bilgiye dönüştürülemez. Boşluğu görünür tutmak sonraki araştırmanın neyi çözmesi gerektiğini gösterir.",
    "source": "https://www.obs-traffic.museum/due-diligence-good-faith",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-muzecilik-provenans-karar",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-muzecilik-uygulama",
      "title": "Müzecilik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Koleksiyon ediniminde kanıt değerlendirme · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "museum",
      "title": "Koleksiyon ediniminde kanıt değerlendirme",
      "focus": "Bir fatura, eserin bütün geçmişi değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzecilik-provenans-karar-q3",
    "course": "Müzecilik",
    "author": "sanat_tarihi",
    "topic": "Koleksiyon ediniminde kanıt değerlendirme",
    "text": "Bir müzeye bağış önerilen eserin kaçak kazıdan geldiğine ilişkin makul şüphe bulunuyor. Bedelsiz oluşuna bakmadan edinim öncesi kökenini ve sahiplik belgelerini incelemek, özenli araştırma ilkesinin uygulamasıdır.",
    "blank": "özenli araştırma",
    "wrong": [
      "yalnız durum raporu",
      "eser ödüncü",
      "envanter sayımı"
    ],
    "explanation": "Satın alma kadar bağış için de kaynağın araştırılması gerekir. Bedelin sıfır olması kökene ilişkin riski yok etmez.",
    "source": "https://icom.museum/wp-content/uploads/2018/07/ICOM-code-En-web.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "durum tespiti",
      "due diligence"
    ],
    "feedGroupKey": "v53-muzecilik-provenans-karar",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-muzecilik-uygulama",
      "title": "Müzecilik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Koleksiyon ediniminde kanıt değerlendirme · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "museum",
      "title": "Koleksiyon ediniminde kanıt değerlendirme",
      "focus": "Bir fatura, eserin bütün geçmişi değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzecilik-isik-butcesi-q1",
    "course": "Müzecilik",
    "author": "sanat_tarihi",
    "topic": "Sergide ışık maruziyetinin değerlendirilmesi",
    "text": "Aynı duyarlı malzeme ve ışık spektrumu için sergi programları şöyledir: A = 50 lux × 120 saat, B = 100 lux × 40 saat. Toplam ışık dozunu karşılaştırınca A sergisi daha yüksek maruziyet oluşturur.",
    "blank": "A sergisi",
    "wrong": [
      "B sergisi",
      "iki sergi eşit",
      "lux bilgisi tek başına yeterli"
    ],
    "explanation": "A'nın dozu 6000, B'nin dozu 4000 lux-saattir. Tek başına aydınlık değerinin düşük olması toplam dozun düşük olduğu anlamına gelmez.",
    "source": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/light.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "A"
    ],
    "feedGroupKey": "v53-muzecilik-isik-butcesi",
    "feedHidden": false,
    "feedCard": {
      "title": "Aydınlık düzeyi kadar sergi süresini okumak",
      "text": "Işığa duyarlı nesnelerde sergileme planı, şiddet ile sürenin çarpımı olan maruziyeti izler. Aynı malzemede aynı ışık spektrumu varsayımıyla, daha loş ama uzun sergi daha yüksek doz verebilir. UV'yi süzmek görünür ışığın solma etkisini bütünüyle kaldırmaz. Karartma geçmişteki solmayı geri almaz; gelecekteki maruziyeti azaltır. Farklı malzemeleri aynı hassasiyette saymak yanlıştır.",
      "source": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/light.html",
      "level": "Orta-zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-muzecilik-uygulama",
      "title": "Müzecilik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Sergide ışık maruziyetinin değerlendirilmesi · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "museum",
      "title": "Sergide ışık maruziyetinin değerlendirilmesi",
      "focus": "Aydınlık düzeyi kadar sergi süresini okumak",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzecilik-isik-butcesi-q2",
    "course": "Müzecilik",
    "author": "sanat_tarihi",
    "topic": "Sergide ışık maruziyetinin değerlendirilmesi",
    "text": "Bir kâğıt eser UV filtresinden geçmiş güçlü görünür ışık altında sergileniyor. Sıcaklık ve nem sabit, mekanik temas yoktur. UV azalmasına rağmen görünür ışık kaynaklı solma riski sürebilir.",
    "blank": "görünür ışık kaynaklı solma",
    "wrong": [
      "yalnız UV kaynaklı bozulma",
      "yalnız sıcaklığa bağlı genleşme",
      "yalnız mekanik aşınma"
    ],
    "explanation": "UV filtresi belirli ışınımı azaltır. Duyarlı renklerde görünür ışığın birikimli etkisini ortadan kaldırmaz.",
    "source": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/light.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-muzecilik-isik-butcesi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-muzecilik-uygulama",
      "title": "Müzecilik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Sergide ışık maruziyetinin değerlendirilmesi · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "museum",
      "title": "Sergide ışık maruziyetinin değerlendirilmesi",
      "focus": "Aydınlık düzeyi kadar sergi süresini okumak",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzecilik-isik-butcesi-q3",
    "course": "Müzecilik",
    "author": "sanat_tarihi",
    "topic": "Sergide ışık maruziyetinin değerlendirilmesi",
    "text": "Solmuş bir tekstil sergiden çıkarılıp karanlık depoya alınıyor. Bu karar, eski rengi geri getirmekten çok gelecekteki ışık hasarını azaltma amacı taşır.",
    "blank": "gelecekteki ışık hasarını azaltma",
    "wrong": [
      "önceki solmayı tersine çevirme",
      "renk hassasiyetini azaltma",
      "önceki ışık dozunu sıfırlama"
    ],
    "explanation": "Işıkla oluşan solma genellikle birikimli ve geri döndürülemezdir. Dinlendirme kalan renkleri korumaya yönelik maruziyet azaltımıdır.",
    "source": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/light.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-muzecilik-isik-butcesi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-muzecilik-uygulama",
      "title": "Müzecilik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Sergide ışık maruziyetinin değerlendirilmesi · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "museum",
      "title": "Sergide ışık maruziyetinin değerlendirilmesi",
      "focus": "Aydınlık düzeyi kadar sergi süresini okumak",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzecilik-zararli-verisi-q1",
    "course": "Müzecilik",
    "author": "sanat_tarihi",
    "topic": "Entegre zararlı yönetimi",
    "text": "Bir müzenin aynı kapı yanındaki izleme tuzağında üç hafta boyunca koleksiyona zarar verebilen böcekler artıyor; diğer alanlarda artış yok. Öncelikle kapı çevresindeki giriş koşullarını araştırmak uygundur.",
    "blank": "kapı çevresindeki giriş koşullarını",
    "wrong": [
      "tüm eserleri hasarlı saymak",
      "izleme kayıtlarını bırakmak",
      "tür tespiti yapmadan toplu ilaçlama"
    ],
    "explanation": "Mekânsal yoğunlaşma olası giriş ya da barınma yerini daraltır. İzleme verisi kaynağı araştırmaya yarar; tek başına her nesnenin hasarlı olduğunu kanıtlamaz.",
    "source": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/pests.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-muzecilik-zararli-verisi",
    "feedHidden": false,
    "feedCard": {
      "title": "Tuzak sayısını değil, yer ve zamanı karşılaştırmak",
      "text": "Entegre zararlı yönetimi; girişleri sınırlama, temizlik, izleme ve gerektiğinde uzman müdahalesini birlikte kullanır. Tuzakta böcek görülmesi, eserin mutlaka zarar gördüğünü tek başına göstermez. Kayıtlarda tür, yer ve tarih karşılaştırılarak kaynak araştırılır. Yeni gelen şüpheli nesneyi doğrudan depoya koymak yerine ayırmak, sorunun bütün koleksiyona yayılmasını önlemeye yardım eder.",
      "source": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/pests.html",
      "level": "Orta",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-muzecilik-uygulama",
      "title": "Müzecilik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Entegre zararlı yönetimi · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "museum",
      "title": "Entegre zararlı yönetimi",
      "focus": "Tuzak sayısını değil, yer ve zamanı karşılaştırmak",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzecilik-zararli-verisi-q2",
    "course": "Müzecilik",
    "author": "sanat_tarihi",
    "topic": "Entegre zararlı yönetimi",
    "text": "Yeni gelen bir ahşap nesnede etkin böceklenme şüphesi vardır. Diğer koleksiyon nesneleriyle temas etmeden incelenebilmesi için uygun ilk adım izolasyon olarak seçilir.",
    "blank": "izolasyon",
    "wrong": [
      "doğrudan ortak depoya yerleştirme",
      "hemen halka açık sergiye çıkarma",
      "kayıtsız biçimde kutulama"
    ],
    "explanation": "Şüpheli nesneyi ayrı tutmak yayılma riskini sınırlar. Tedavi yöntemi, tür ve malzeme incelemesinden sonra uzman tarafından belirlenir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/pests.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [
      "ayırma",
      "karantina"
    ],
    "feedGroupKey": "v53-muzecilik-zararli-verisi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-muzecilik-uygulama",
      "title": "Müzecilik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Entegre zararlı yönetimi · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "museum",
      "title": "Entegre zararlı yönetimi",
      "focus": "Tuzak sayısını değil, yer ve zamanı karşılaştırmak",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-muzecilik-zararli-verisi-q3",
    "course": "Müzecilik",
    "author": "sanat_tarihi",
    "topic": "Entegre zararlı yönetimi",
    "text": "Aynı tür için iki depoda aynı modelden birer izleme tuzağı karşılaştırılıyor. A tuzağı 30 gün, B tuzağı 3 gün açık kalmıştır. Yakalanan ham sayıları karşılaştırmadan önce izleme süresi farkı dikkate alınmalıdır.",
    "blank": "izleme süresi",
    "wrong": [
      "hedef böcek türü",
      "yakalama düzeneği",
      "tuzakların sayısı"
    ],
    "explanation": "Farklı sürelerde biriken sayılar eşdeğer gözlem çabası değildir. Tür, yer, tarih ve izleme düzeni birlikte değerlendirilmelidir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/pests.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [
      "tuzakların açık kalma süresi"
    ],
    "feedGroupKey": "v53-muzecilik-zararli-verisi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-muzecilik-uygulama",
      "title": "Müzecilik · Kavramlar ve uygulama"
    },
    "lessonTitle": "Entegre zararlı yönetimi · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "museum",
      "title": "Entegre zararlı yönetimi",
      "focus": "Tuzak sayısını değil, yer ve zamanı karşılaştırmak",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-biyoloji-enzim-veri-yorumlama-q1",
    "course": "Biyoloji",
    "author": "genetik_kod",
    "topic": "Enzim etkinliğinde deney yorumlama",
    "text": "Sıcaklık, pH ve enzim miktarı sabit bir deneyde substrat derişimi iki katına çıkarılınca başlangıç hızı artmıyor. Başka engel bulunmadığı varsayımıyla aktif bölgelerin doygunluğa ulaşması bu sonuçla uyumludur.",
    "blank": "doygunluğa ulaşması",
    "wrong": [
      "enzimin tümünün tüketilmesi",
      "substratın tamamen tükenmesi",
      "pH'ın mutlaka değişmesi"
    ],
    "explanation": "Enzim kapasitesi sınır olduğunda daha fazla substrat hızı artırmaz. Enzimler tepkimede tüketilen reaktifler değildir.",
    "source": "https://openstax.org/books/biology-2e/pages/6-5-enzymes",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "doyması"
    ],
    "feedGroupKey": "v53-biyoloji-enzim-veri-yorumlama",
    "feedHidden": false,
    "feedCard": {
      "title": "Tepkime hızındaki değişimin nedenini ayırmak",
      "text": "Enzim miktarı sabitken substrat artışı hızı önce artırabilir; aktif bölgeler doygunluğa ulaştığında artış sınırlanır. Rekabetçi inhibitör aktif bölge için yarıştığından yeterli substratla etkisi azaltılabilir. Ürün miktarı, ilk hız ve en yüksek hız aynı büyüklük değildir. Deneyde bir nedeni sınamak için sıcaklık, pH ve enzim miktarı gibi diğer değişkenler kontrol edilmelidir.",
      "source": "https://openstax.org/books/biology-2e/pages/6-5-enzymes",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-biyoloji-uygulama",
      "title": "Biyoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Enzim etkinliğinde deney yorumlama · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "cell",
      "title": "Enzim etkinliğinde deney yorumlama",
      "focus": "Tepkime hızındaki değişimin nedenini ayırmak",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-biyoloji-enzim-veri-yorumlama-q2",
    "course": "Biyoloji",
    "author": "genetik_kod",
    "topic": "Enzim etkinliğinde deney yorumlama",
    "text": "Bir inhibitörün düşürdüğü hız, substrat derişimi çok artırıldığında inhibitörsüz en yüksek hıza yaklaşabiliyor. Basit modelde bu örüntü rekabetçi inhibisyon ile uyumludur.",
    "blank": "rekabetçi inhibisyon",
    "wrong": [
      "geri dönüşsüz denatürasyon",
      "saf rekabetçi olmayan inhibisyon",
      "enzimin tamamen yok edilmesi"
    ],
    "explanation": "Aktif bölge için yarışan inhibitörün etkisi yüksek substratla aşılabilir. Saf rekabetçi olmayan modelde en yüksek hız düşer.",
    "source": "https://openstax.org/books/biology-2e/pages/6-5-enzymes",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "kompetitif inhibisyon"
    ],
    "feedGroupKey": "v53-biyoloji-enzim-veri-yorumlama",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-biyoloji-uygulama",
      "title": "Biyoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Enzim etkinliğinde deney yorumlama · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "cell",
      "title": "Enzim etkinliğinde deney yorumlama",
      "focus": "Tepkime hızındaki değişimin nedenini ayırmak",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-biyoloji-enzim-veri-yorumlama-q3",
    "course": "Biyoloji",
    "author": "genetik_kod",
    "topic": "Enzim etkinliğinde deney yorumlama",
    "text": "Bir öğrenci yalnız pH'ın enzim hızına etkisini araştırıyor. Gruplarda pH değiştirirken sıcaklık, enzim miktarı ve başlangıç substrat miktarını aynı tutması, kontrol değişkenleri kullanması anlamına gelir.",
    "blank": "kontrol değişkenleri",
    "wrong": [
      "bağımlı değişkenler",
      "bağımsız değişkenler",
      "rastgele değişkenler"
    ],
    "explanation": "Diğer koşullar sabit tutulursa gözlenen hız farkını pH ile ilişkilendirmek daha güvenilir olur. Birden fazla koşulu değiştirmek neden ayrımını güçleştirir.",
    "source": "https://openstax.org/books/biology-2e/pages/1-1-the-science-of-biology",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "kontrollü değişkenler"
    ],
    "feedGroupKey": "v53-biyoloji-enzim-veri-yorumlama",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-biyoloji-uygulama",
      "title": "Biyoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Enzim etkinliğinde deney yorumlama · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "cell",
      "title": "Enzim etkinliğinde deney yorumlama",
      "focus": "Tepkime hızındaki değişimin nedenini ayırmak",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-biyoloji-mayoz-n-c-tablosu-q1",
    "course": "Biyoloji",
    "author": "genetik_kod",
    "topic": "Mayozda kromozom ve DNA miktarı",
    "text": "Altı homolog çift taşıyan bir hücrede DNA eşlenmesi tamamlanmıştır, ancak kardeş kromatitler henüz ayrılmamıştır. Sentromer esaslı sayımda bu hücrenin kromozom sayısı 12 olarak kalır.",
    "blank": "12",
    "wrong": [
      "6",
      "24",
      "48"
    ],
    "explanation": "DNA eşlenmesi her kromozomu iki kromatitli yapar. Ayrılmamış kardeş kromatitler hâlâ bir kromozom olarak sayılır.",
    "source": "https://openstax.org/books/biology-2e/pages/11-1-the-process-of-meiosis",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "on iki"
    ],
    "feedGroupKey": "v53-biyoloji-mayoz-n-c-tablosu",
    "feedHidden": false,
    "feedCard": {
      "title": "Kromozom sayısı ile DNA miktarı aynı değildir",
      "text": "Kromozom sayısı sentromer sayısıyla, DNA miktarı ise kopyalanmış genetik maddeyle ilişkilidir. S evresinde DNA eşlenince kromozom sayısı hemen iki katına çıkmaz. Mayoz I'de homologlar, mayoz II'de kardeş kromatitler ayrılır. 2n ve n kromozom takımını; 4C, 2C ve C ise DNA miktarını anlatır. Sayımın tüm bölünme hücresinde mi yoksa tek yeni çekirdekte mi yapıldığı belirtilmelidir.",
      "source": "https://openstax.org/books/biology-2e/pages/11-1-the-process-of-meiosis",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-biyoloji-uygulama",
      "title": "Biyoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Mayozda kromozom ve DNA miktarı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "cell",
      "title": "Mayozda kromozom ve DNA miktarı",
      "focus": "Kromozom sayısı ile DNA miktarı aynı değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-biyoloji-mayoz-n-c-tablosu-q2",
    "course": "Biyoloji",
    "author": "genetik_kod",
    "topic": "Mayozda kromozom ve DNA miktarı",
    "text": "Başlangıç G1 hücresi iki kromozom takımı ve iki birim DNA taşımaktadır. Normal mayoz I ve hücre ayrılması sonrasında oluşan hücrelerden birinin kromozom takımı ile DNA miktarı n ve 2C olur.",
    "blank": "n ve 2C",
    "wrong": [
      "2n ve 4C",
      "n ve C",
      "2n ve 2C"
    ],
    "explanation": "Homologlar ayrıldığı için takım n'e iner; her kromozom iki kromatit taşıdığından DNA miktarı henüz C'ye inmez.",
    "source": "https://openstax.org/books/biology-2e/pages/11-1-the-process-of-meiosis",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "n, 2C"
    ],
    "feedGroupKey": "v53-biyoloji-mayoz-n-c-tablosu",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-biyoloji-uygulama",
      "title": "Biyoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Mayozda kromozom ve DNA miktarı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "cell",
      "title": "Mayozda kromozom ve DNA miktarı",
      "focus": "Kromozom sayısı ile DNA miktarı aynı değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-biyoloji-mayoz-n-c-tablosu-q3",
    "course": "Biyoloji",
    "author": "genetik_kod",
    "topic": "Mayozda kromozom ve DNA miktarı",
    "text": "Normal mayozun iki bölünmesi arasında yeni bir S evresi gerçekleşmez. Bu nedenle mayoz I ile mayoz II arasında DNA eşlenmesi beklenmez.",
    "blank": "DNA eşlenmesi",
    "wrong": [
      "iğ ipliği oluşumu",
      "kromozom hareketi",
      "kardeş kromatit ayrılması"
    ],
    "explanation": "Bir kez eşlenen genetik madde iki bölünmeyle dağıtılır. Bölünmeler arasında tekrar eşlenme DNA miktarının yarıya inmesini engellerdi.",
    "source": "https://openstax.org/books/biology-2e/pages/11-1-the-process-of-meiosis",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "DNA replikasyonu"
    ],
    "feedGroupKey": "v53-biyoloji-mayoz-n-c-tablosu",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-biyoloji-uygulama",
      "title": "Biyoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Mayozda kromozom ve DNA miktarı · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "cell",
      "title": "Mayozda kromozom ve DNA miktarı",
      "focus": "Kromozom sayısı ile DNA miktarı aynı değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-biyoloji-bagli-genler-test-caprazlama-q1",
    "course": "Biyoloji",
    "author": "genetik_kod",
    "topic": "Bağlı genlerde çaprazlama verileri",
    "text": "AB/ab bireyi ab/ab ile çaprazlanıyor. Eşit yaşam başarısı varsayımıyla 1000 yavrunun gamet karşılıkları AB:420, ab:420, Ab:80, aB:80'dir. Rekombinant yavruların toplam oranı %16 olur.",
    "blank": "%16",
    "wrong": [
      "%8",
      "%42",
      "%84"
    ],
    "explanation": "Rekombinant sınıflar Ab ve aB'dir. (80+80)/1000 × 100 = 16 hesaplanır; iki sınıftan yalnız birini saymak eksik kalır.",
    "source": "https://openstax.org/books/biology-2e/pages/13-1-chromosomal-theory-and-genetic-linkage",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [
      "16%",
      "yüzde 16"
    ],
    "feedGroupKey": "v53-biyoloji-bagli-genler-test-caprazlama",
    "feedHidden": false,
    "feedCard": {
      "title": "Dört eşit gamet varsayımı ne zaman bozulur?",
      "text": "İki gen farklı kromozomlardaysa bağımsız dağılım beklenebilir; aynı kromozomdaki genler ise birlikte aktarılma eğilimi gösterebilir. Kontrol çaprazlamasında, uygun basit model altında yavrular heterozigot ebeveynin gametlerini yansıtır. Sık sınıflar ebeveyn, az sınıflar rekombinant olabilir. Yorumda örnek büyüklüğü, yaşam başarısı ve baskınlık varsayımları belirtilmeli; tek küçük örnek kesin kanıt sayılmamalıdır.",
      "source": "https://openstax.org/books/biology-2e/pages/13-1-chromosomal-theory-and-genetic-linkage",
      "level": "Zor",
      "exams": [
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-biyoloji-uygulama",
      "title": "Biyoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Bağlı genlerde çaprazlama verileri · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "cell",
      "title": "Bağlı genlerde çaprazlama verileri",
      "focus": "Dört eşit gamet varsayımı ne zaman bozulur?",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-biyoloji-bagli-genler-test-caprazlama-q2",
    "course": "Biyoloji",
    "author": "genetik_kod",
    "topic": "Bağlı genlerde çaprazlama verileri",
    "text": "Kontrol çaprazlamasında dört sınıfın sayıları Ab:460, aB:460, AB:40 ve ab:40'tır. Seçilim ve örnekleme etkilerinin ihmal edildiği basit modelde heterozigot ebeveyndeki iki baskın alel farklı homolog kromozomlardadır; bu bağlantı düzeni trans olarak adlandırılır.",
    "blank": "trans",
    "wrong": [
      "cis",
      "çift homozigot",
      "bağımsız dağılım"
    ],
    "explanation": "Yüksek sıklıklı Ab ve aB sınıfları ebeveyn düzenini yansıtır. A ile B baskın alelleri farklı homologlarda bulunur; bu, trans (itme) düzenidir. Küçük AB ve ab sınıfları rekombinanttır.",
    "source": "https://openstax.org/books/biology-2e/pages/13-1-chromosomal-theory-and-genetic-linkage",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [
      "trans düzeni"
    ],
    "feedGroupKey": "v53-biyoloji-bagli-genler-test-caprazlama",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-biyoloji-uygulama",
      "title": "Biyoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Bağlı genlerde çaprazlama verileri · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "cell",
      "title": "Bağlı genlerde çaprazlama verileri",
      "focus": "Dört eşit gamet varsayımı ne zaman bozulur?",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-biyoloji-bagli-genler-test-caprazlama-q3",
    "course": "Biyoloji",
    "author": "genetik_kod",
    "topic": "Bağlı genlerde çaprazlama verileri",
    "text": "AaBb bireyi aabb ile çaprazlanıyor; genler bağımsız dağılıyor, tam baskınlık ve eşit yaşam başarısı varsayılıyor. A ve B baskın özelliklerini birlikte gösteren yavrunun beklenen olasılığı 1/4 olur.",
    "blank": "1/4",
    "wrong": [
      "1/2",
      "3/4",
      "9/16"
    ],
    "explanation": "AaBb ebeveyninin AB gameti olasılığı 1/2 × 1/2'dir. Diğer ebeveyn yalnız ab verir; bu kontrol çaprazlaması dihibrit F2 çaprazlaması değildir.",
    "source": "https://openstax.org/books/biology-2e/pages/12-3-laws-of-inheritance",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [
      "0,25",
      "0.25",
      "%25",
      "yüzde 25"
    ],
    "feedGroupKey": "v53-biyoloji-bagli-genler-test-caprazlama",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-biyoloji-uygulama",
      "title": "Biyoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Bağlı genlerde çaprazlama verileri · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "cell",
      "title": "Bağlı genlerde çaprazlama verileri",
      "focus": "Dört eşit gamet varsayımı ne zaman bozulur?",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-teknoloji-model-genelleme-q1",
    "course": "Teknoloji",
    "author": "yazilim_dunyasi",
    "topic": "Makine öğrenmesinde değerlendirme",
    "text": "Bir araştırmacı veriyi ayırmadan önce bütün kayıtların ortalamasıyla ölçekleyici öğreniyor; sonra test başarısını raporluyor. Test grubunun bilgisinin öğrenime girmesi veri sızıntısı riski oluşturur.",
    "blank": "veri sızıntısı",
    "wrong": [
      "aşırı düzenlileştirme",
      "yalnız dağılım kayması",
      "salt örnekleme hatası"
    ],
    "explanation": "Ön işleme parametreleri de eğitimden öğrenilmelidir. Test verisinin ortalamaya katılması, bağımsız ölçüme dışarıdan bilgi taşır.",
    "source": "https://scikit-learn.org/stable/common_pitfalls.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "data leakage"
    ],
    "feedGroupKey": "v53-teknoloji-model-genelleme",
    "feedHidden": false,
    "feedCard": {
      "title": "Yüksek başarı ölçümü her zaman genelleme değildir",
      "text": "Model geliştirmede eğitim verisi ile değerlendirme verisi ayrılır. Test grubunun bilgisi özellik seçimine veya ölçekleyici öğrenimine katılırsa veri sızıntısı, başarıyı olduğundan yüksek gösterebilir. Eğitimde çok iyi, yeni veride zayıf sonuç aşırı uyuma işaret edebilir. Test kümesini sürekli model seçmek için kullanmak onun bağımsızlığını bozar; doğrulama ile son testin görevleri ayrılmalıdır.",
      "source": "https://scikit-learn.org/stable/common_pitfalls.html",
      "level": "Orta-zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-teknoloji-uygulama",
      "title": "Teknoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Makine öğrenmesinde değerlendirme · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "network",
      "title": "Makine öğrenmesinde değerlendirme",
      "focus": "Yüksek başarı ölçümü her zaman genelleme değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-teknoloji-model-genelleme-q2",
    "course": "Teknoloji",
    "author": "yazilim_dunyasi",
    "topic": "Makine öğrenmesinde değerlendirme",
    "text": "İki model aynı görevde karşılaştırılıyor. A eğitimde %99, bağımsız testte %61; B eğitimde %89, bağımsız testte %85 başarı veriyor. Veriler temsil ediciyse genelleme açısından B modeli daha güçlü kanıt sunar.",
    "blank": "B modeli",
    "wrong": [
      "A modeli",
      "yalnız daha çok parametreli model",
      "ikisi kesinlikle eşit"
    ],
    "explanation": "Eğitim başarısı tek başına yeterli değildir. Bağımsız veride daha iyi performans veren B, bu ölçümde daha iyi genelleme gösterir.",
    "source": "https://scikit-learn.org/stable/modules/learning_curve.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "B"
    ],
    "feedGroupKey": "v53-teknoloji-model-genelleme",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-teknoloji-uygulama",
      "title": "Teknoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Makine öğrenmesinde değerlendirme · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "network",
      "title": "Makine öğrenmesinde değerlendirme",
      "focus": "Yüksek başarı ölçümü her zaman genelleme değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-teknoloji-model-genelleme-q3",
    "course": "Teknoloji",
    "author": "yazilim_dunyasi",
    "topic": "Makine öğrenmesinde değerlendirme",
    "text": "Bir ekip aynı son test kümesini yüzlerce kez deneyip en yüksek sonucu veren modeli seçiyor. Daha güvenilir değerlendirme için model seçimi doğrulama kümesi üzerinde yapılıp son test ayrı tutulmalıdır.",
    "blank": "doğrulama kümesi",
    "wrong": [
      "son test kümesi",
      "eğitim ve son testin birleşimi",
      "yalnız eğitim başarı ölçümü"
    ],
    "explanation": "Tekrarlanan seçim, test bilgisini geliştirme sürecine taşır. Doğrulama seçim içindir; son test daha sonra bağımsız değerlendirme sağlar.",
    "source": "https://scikit-learn.org/stable/modules/cross_validation.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "validation kümesi"
    ],
    "feedGroupKey": "v53-teknoloji-model-genelleme",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-teknoloji-uygulama",
      "title": "Teknoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Makine öğrenmesinde değerlendirme · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "network",
      "title": "Makine öğrenmesinde değerlendirme",
      "focus": "Yüksek başarı ölçümü her zaman genelleme değildir",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-teknoloji-islem-butunlugu-q1",
    "course": "Teknoloji",
    "author": "yazilim_dunyasi",
    "topic": "Veritabanında işlem bütünlüğü",
    "text": "Bir aktarımda A hesabından tutar düşülüyor; B hesabına ekleme sırasında hata oluşuyor. İki adımı aynı işlemde geri alarak yarım aktarımı önleyen özellik atomiklik olarak adlandırılır.",
    "blank": "atomiklik",
    "wrong": [
      "yalıtım",
      "dayanıklılık",
      "kimlik doğrulama"
    ],
    "explanation": "İşlem ya bütünüyle tamamlanır ya da etkileri geri alınır. Yalnız ilk adımın kalması veri bütünlüğünü bozar.",
    "source": "https://www.postgresql.org/docs/current/tutorial-transactions.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [
      "atomik olma"
    ],
    "feedGroupKey": "v53-teknoloji-islem-butunlugu",
    "feedHidden": false,
    "feedCard": {
      "title": "İki güncelleme tek bir işi tamamlamalı",
      "text": "Bir para aktarımında bir hesaptan düşme ve diğerine ekleme aynı işlem bütünlüğünde ele alınır. Atomiklik, işin parçalarının ya birlikte kalıcılaşmasını ya da geri alınmasını sağlar. COMMIT işlemi onaylar, ROLLBACK geri alır. Atomiklik ile aynı isteğin ikinci kez gönderilmesini engelleme ayrı sorunlardır: başarılı bir işlem tekrar başlatılırsa ayrıca kararlı işlem kimliğiyle tekilleştirme gerekir.",
      "source": "https://www.postgresql.org/docs/current/tutorial-transactions.html",
      "level": "Orta",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-teknoloji-uygulama",
      "title": "Teknoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Veritabanında işlem bütünlüğü · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "network",
      "title": "Veritabanında işlem bütünlüğü",
      "focus": "İki güncelleme tek bir işi tamamlamalı",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-teknoloji-islem-butunlugu-q2",
    "course": "Teknoloji",
    "author": "yazilim_dunyasi",
    "topic": "Veritabanında işlem bütünlüğü",
    "text": "Bir işlemde yapılan değişiklikler henüz onaylanmadan hatalı oldukları fark ediliyor. PostgreSQL'de bu işlemin değişikliklerini geri almak için ROLLBACK komutu kullanılır.",
    "blank": "ROLLBACK",
    "wrong": [
      "COMMIT",
      "SELECT",
      "ORDER BY"
    ],
    "explanation": "COMMIT kalıcılaştırma talebidir; ROLLBACK işlemi geri alır. Okuma veya sıralama komutları bu işi yapmaz.",
    "source": "https://www.postgresql.org/docs/current/tutorial-transactions.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-teknoloji-islem-butunlugu",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-teknoloji-uygulama",
      "title": "Teknoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Veritabanında işlem bütünlüğü · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "network",
      "title": "Veritabanında işlem bütünlüğü",
      "focus": "İki güncelleme tek bir işi tamamlamalı",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-teknoloji-islem-butunlugu-q3",
    "course": "Teknoloji",
    "author": "yazilim_dunyasi",
    "topic": "Veritabanında işlem bütünlüğü",
    "text": "Sunucu bir aktarımı başarıyla tamamlıyor, fakat cevap kaybolunca istemci aynı aktarımı yeniden gönderiyor. İşlem ikinci kez yürütülmesin diye aynı aktarım için kararlı işlem kimliği kullanılması gerekir.",
    "blank": "kararlı işlem kimliği",
    "wrong": [
      "her denemede yeni kimlik",
      "yalnız atomiklik",
      "yalnız şifreli bağlantı"
    ],
    "explanation": "Sunucu aynı işin tekrarını bu kimlikle tanıyabilir. Atomik bir işlemin iki ayrı başarılı çalışması, tek başına atomiklikle önlenmez.",
    "source": "https://docs.stripe.com/api/idempotent_requests",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [
      "tekilleştirme anahtarı",
      "idempotency key"
    ],
    "feedGroupKey": "v53-teknoloji-islem-butunlugu",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-teknoloji-uygulama",
      "title": "Teknoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Veritabanında işlem bütünlüğü · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "network",
      "title": "Veritabanında işlem bütünlüğü",
      "focus": "İki güncelleme tek bir işi tamamlamalı",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-teknoloji-imza-gizlilik-q1",
    "course": "Teknoloji",
    "author": "yazilim_dunyasi",
    "topic": "Sayısal imzada güvenlik özellikleri",
    "text": "Bir belge sayısal imzalıdır, fakat içeriği açık biçimde gönderilmiştir. İmzanın tek başına sağlamadığı güvenlik özelliği gizlilik olarak belirlenir.",
    "blank": "gizlilik",
    "wrong": [
      "bütünlük doğrulaması",
      "kaynak doğrulaması",
      "inkâr edilemezliğe destek"
    ],
    "explanation": "İmza içeriğin değişmediğini ve uygun anahtarla imzalandığını denetlemeye yarar. Okumayı engellemek için ayrıca şifreleme gerekir.",
    "source": "https://pages.nist.gov/800-63-4/sp800-63.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "acceptedAnswers": [
      "içeriğin gizliliği"
    ],
    "feedGroupKey": "v53-teknoloji-imza-gizlilik",
    "feedHidden": false,
    "feedCard": {
      "title": "İmzalı belge neden herkese okunabilir olabilir?",
      "text": "Sayısal imza, gönderinin bütünlüğü ve kaynağının doğrulanmasına katkı verir; belgeyi kendiliğinden gizlemez. İmza özel anahtarla üretilir, karşılık gelen açık anahtarla doğrulanır. Anahtarın kime ait olduğuna güven de ayrıca kurulmalıdır. Eski bir geçerli mesaj tekrar gönderilirse imza yine doğrulanabilir; tekrar saldırısını önlemek için zaman, sıra veya tek kullanımlık değer gibi ek bağlam gerekir.",
      "source": "https://pages.nist.gov/800-63-4/sp800-63.html",
      "level": "Zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-teknoloji-uygulama",
      "title": "Teknoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Sayısal imzada güvenlik özellikleri · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "network",
      "title": "Sayısal imzada güvenlik özellikleri",
      "focus": "İmzalı belge neden herkese okunabilir olabilir?",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-teknoloji-imza-gizlilik-q2",
    "course": "Teknoloji",
    "author": "yazilim_dunyasi",
    "topic": "Sayısal imzada güvenlik özellikleri",
    "text": "Bir kullanıcı belgesini kendi özel anahtarıyla imzalıyor. Bu imzayı doğrulayan alıcı, güvenilir biçimde kullanıcıya bağlanmış açık anahtar kullanır.",
    "blank": "açık anahtar",
    "wrong": [
      "göndericinin özel anahtarı",
      "alıcının özel anahtarı",
      "alıcının açık anahtarı"
    ],
    "explanation": "Alıcı imzayı doğrulamak için göndericinin gizli anahtarını almaz. Açık anahtarın kimlikle bağlantısının güvenilirliği de önemlidir.",
    "source": "https://csrc.nist.gov/glossary/term/digital_signature",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "acceptedAnswers": [
      "public key"
    ],
    "feedGroupKey": "v53-teknoloji-imza-gizlilik",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-teknoloji-uygulama",
      "title": "Teknoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Sayısal imzada güvenlik özellikleri · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "network",
      "title": "Sayısal imzada güvenlik özellikleri",
      "focus": "İmzalı belge neden herkese okunabilir olabilir?",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-teknoloji-imza-gizlilik-q3",
    "course": "Teknoloji",
    "author": "yazilim_dunyasi",
    "topic": "Sayısal imzada güvenlik özellikleri",
    "text": "Saldırgan değiştirmediği eski ve geçerli bir imzalı isteği yeniden yolluyor. İmza kontrolü geçebileceği için ayrıca önlenmesi gereken risk tekrar saldırısı olarak adlandırılır.",
    "blank": "tekrar saldırısı",
    "wrong": [
      "içerik tahrifi",
      "yalnız anahtar taklidi",
      "anahtarın çalınması"
    ],
    "explanation": "Bütünlük ve kaynak kontrolü mesajın yeni olduğunu kanıtlamaz. İşlem kimliği, sıra veya tek kullanımlık değer yeniden kullanımı ayırabilir.",
    "source": "https://pages.nist.gov/800-63-4/sp800-63.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "acceptedAnswers": [
      "yeniden oynatma saldırısı",
      "replay saldırısı"
    ],
    "feedGroupKey": "v53-teknoloji-imza-gizlilik",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-teknoloji-uygulama",
      "title": "Teknoloji · Kavramlar ve uygulama"
    },
    "lessonTitle": "Sayısal imzada güvenlik özellikleri · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "network",
      "title": "Sayısal imzada güvenlik özellikleri",
      "focus": "İmzalı belge neden herkese okunabilir olabilir?",
      "labels": [
        "Zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-felsefe-yanlislanabilirlik-uygulama-q1",
    "course": "Felsefe",
    "author": "dusunce_kosesi",
    "topic": "Bilimsel iddiaların sınanabilirliği",
    "text": "Bir araştırmacı, iddiasıyla bağdaşmayan olası bir gözlemi deneyden önce açıkça tarif ediyor. Popper'ın bilim anlayışında bu tutum yanlışlanabilirlik ölçütüne uygundur.",
    "blank": "yanlışlanabilirlik",
    "wrong": [
      "kesin doğrulama",
      "otoriteye dayanma",
      "çoğunlukla uzlaşma"
    ],
    "explanation": "Ölçüt, iddianın bir gözlemle çatışabilmesini ister. İddianın fiilen yanlış olduğuna karar vermiş olmaz.",
    "source": "https://plato.stanford.edu/entries/popper/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-felsefe-yanlislanabilirlik-uygulama",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir iddiayı hangi gözlem çürütebilir?",
      "text": "Popper'ın ölçütünde bir iddia, hangi olası gözlemle çatışacağını belirtebildiğinde yanlışlanabilir olur. Yanlışlanabilir olmak yanlış olmak demek değildir; sınanma olanağıdır. Her sonuca uyacak biçimde sürekli değiştirilen açıklama ciddi sınamadan kaçabilir. Çok sayıda olumlu gözlem evrensel bir iddiayı kesinleştirmez; iyi sınamalardan geçen açıklama geçici olarak desteklenir.",
      "source": "https://plato.stanford.edu/entries/popper/",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-felsefe-uygulama",
      "title": "Felsefe · Kavramlar ve uygulama"
    },
    "lessonTitle": "Bilimsel iddiaların sınanabilirliği · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Bilimsel iddiaların sınanabilirliği",
      "focus": "Bir iddiayı hangi gözlem çürütebilir?",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-felsefe-yanlislanabilirlik-uygulama-q2",
    "course": "Felsefe",
    "author": "dusunce_kosesi",
    "topic": "Bilimsel iddiaların sınanabilirliği",
    "text": "Bir açıklama, sonuç olumluysa da olumsuzsa da hiçbir ek sınama gerektirmeden aynı biçimde doğru sayılıyor. Popper açısından temel sorun açıklamanın gözlemle çürütülememesi durumudur.",
    "blank": "gözlemle çürütülememesi",
    "wrong": [
      "kuramın popüler olmaması",
      "yalnız nitel veri kullanılması",
      "olumlu örnek sayısının azlığı"
    ],
    "explanation": "Her mümkün sonuç açıklamayla uyumlu sayılırsa onun aleyhine sınama yapılamaz. Sorun popülerliği veya metnin uzunluğu değildir.",
    "source": "https://plato.stanford.edu/entries/popper/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-felsefe-yanlislanabilirlik-uygulama",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-felsefe-uygulama",
      "title": "Felsefe · Kavramlar ve uygulama"
    },
    "lessonTitle": "Bilimsel iddiaların sınanabilirliği · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Bilimsel iddiaların sınanabilirliği",
      "focus": "Bir iddiayı hangi gözlem çürütebilir?",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-felsefe-yanlislanabilirlik-uygulama-q3",
    "course": "Felsefe",
    "author": "dusunce_kosesi",
    "topic": "Bilimsel iddiaların sınanabilirliği",
    "text": "Bir evrensel iddia ciddi deneylerden başarıyla geçmiş, ancak bütün olası durumlar gözlenmemiştir. Popper'a uygun sonuç, bu iddianın kesin kanıtlandığı değil geçici destek aldığı yönündedir.",
    "blank": "geçici destek",
    "wrong": [
      "kesin doğrulama",
      "zorunlu gerçeklik",
      "tüm rakiplerin yanlışlığı"
    ],
    "explanation": "Başarılı sınamalar açıklamayı destekler; gelecekteki bir karşı gözlem olasılığını mantıksal olarak kaldırmaz.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/felsefe/files/basic-html/page157.html",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "geçici doğrulanma"
    ],
    "feedGroupKey": "v53-felsefe-yanlislanabilirlik-uygulama",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-felsefe-uygulama",
      "title": "Felsefe · Kavramlar ve uygulama"
    },
    "lessonTitle": "Bilimsel iddiaların sınanabilirliği · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Bilimsel iddiaların sınanabilirliği",
      "focus": "Bir iddiayı hangi gözlem çürütebilir?",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-felsefe-kant-niyet-evrensellik-q1",
    "course": "Felsefe",
    "author": "dusunce_kosesi",
    "topic": "Ahlaki eylemde gerekçe ve evrensellik",
    "text": "İki satıcı doğru para üstü verir. Biri yalnız müşteri kaybetmemek, diğeri dürüstlüğü yükümlülük saydığı için bunu yapar. Kant açısından ahlaki değeri ayıran temel unsur eylemin gerekçesi olur.",
    "blank": "eylemin gerekçesi",
    "wrong": [
      "davranışın sonuçları",
      "toplam yarar",
      "toplumsal onay"
    ],
    "explanation": "Aynı dış davranış ödeve uygun olabilir; ödevden yapılması ise ahlaki motivasyonu anlatır. Yalnız sonuca bakmak bu ayrımı kaçırır.",
    "source": "https://plato.stanford.edu/entries/kant-moral/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "niyet"
    ],
    "feedGroupKey": "v53-felsefe-kant-niyet-evrensellik",
    "feedHidden": false,
    "feedCard": {
      "title": "Ödeve uygun davranmak ile ödevden davranmak",
      "text": "Kantçı değerlendirmede dışarıdan aynı görünen iki eylemin gerekçesi farklı olabilir. Yalnız kazanç için dürüst davranmakla dürüstlüğü ödev sayarak davranmak aynı ahlaki temele dayanmaz. Evrenselleştirme, bir eylem ilkesinin herkesçe benimsenmesini düşünmektir; çoğunluğun fiilen onayını toplamak değildir. İyi sonuç tek başına iyi niyet ve ödev gerekçesinin yerini tutmaz.",
      "source": "https://plato.stanford.edu/entries/kant-moral/",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-felsefe-uygulama",
      "title": "Felsefe · Kavramlar ve uygulama"
    },
    "lessonTitle": "Ahlaki eylemde gerekçe ve evrensellik · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Ahlaki eylemde gerekçe ve evrensellik",
      "focus": "Ödeve uygun davranmak ile ödevden davranmak",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-felsefe-kant-niyet-evrensellik-q2",
    "course": "Felsefe",
    "author": "dusunce_kosesi",
    "topic": "Ahlaki eylemde gerekçe ve evrensellik",
    "text": "Bir kişi kendi söz tutmama ilkesinin herkes için genel kural olmasını düşünüp bu ilkenin söz verme kurumuyla çelişip çelişmeyeceğini sorguluyor. Bu yöntem evrenselleştirme sınamasıdır.",
    "blank": "evrenselleştirme",
    "wrong": [
      "çoğunluk oylaması",
      "kişisel yarar hesabı",
      "sonuçların toplam faydası"
    ],
    "explanation": "Sorgulanan şey ilkenin genel yasa olarak düşünülebilmesidir. İnsanların çoğunun davranışı beğenmesi aynı ölçüt değildir.",
    "source": "https://plato.stanford.edu/entries/kant-moral/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-felsefe-kant-niyet-evrensellik",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-felsefe-uygulama",
      "title": "Felsefe · Kavramlar ve uygulama"
    },
    "lessonTitle": "Ahlaki eylemde gerekçe ve evrensellik · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Ahlaki eylemde gerekçe ve evrensellik",
      "focus": "Ödeve uygun davranmak ile ödevden davranmak",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-felsefe-kant-niyet-evrensellik-q3",
    "course": "Felsefe",
    "author": "dusunce_kosesi",
    "topic": "Ahlaki eylemde gerekçe ve evrensellik",
    "text": "Bir kişi, beklediği ödül verilmediğinde dürüst davranmaktan vazgeçeceğini söylüyor. Kant'ın ayrımıyla onun davranışı koşulsuz ödevden değil çıkar beklentisinden kaynaklanmaktadır.",
    "blank": "çıkar beklentisinden",
    "wrong": [
      "ödev bilincinden",
      "evrensel yasaya saygıdan",
      "koşulsuz ahlaki yükümlülükten"
    ],
    "explanation": "Eylemin ödüle bağlanması koşullu bir güdüyü gösterir. Kantçı ödev gerekçesi bu kişisel kazanım koşulundan bağımsızdır.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/felsefe/10/unite3/files/basic-html/page33.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "kişisel çıkardan"
    ],
    "feedGroupKey": "v53-felsefe-kant-niyet-evrensellik",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-felsefe-uygulama",
      "title": "Felsefe · Kavramlar ve uygulama"
    },
    "lessonTitle": "Ahlaki eylemde gerekçe ve evrensellik · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Ahlaki eylemde gerekçe ve evrensellik",
      "focus": "Ödeve uygun davranmak ile ödevden davranmak",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-felsefe-ozgurluk-nedensellik-q1",
    "course": "Felsefe",
    "author": "dusunce_kosesi",
    "topic": "Özgürlük tartışmasında uyumluluk",
    "text": "Bir düşünür, eylemlerin önceki nedenleri olmasını kabul ederken kişinin kendi gerekçeleriyle, zorlanmadan karar vermesini özgürlükle bağdaştırıyor. Bu yaklaşım bağdaşırcılık olarak adlandırılır.",
    "blank": "bağdaşırcılık",
    "wrong": [
      "katı belirlenimcilik",
      "indeterminizm",
      "liberteryen özgür irade"
    ],
    "explanation": "Bağdaşırcılık özgürlük ile belirlenimciliğin bir arada mümkün olduğunu savunur. Bu, her eylemi özgür ilan etmek değildir.",
    "source": "https://plato.stanford.edu/entries/compatibilism/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [
      "uyumculuk",
      "compatibilism"
    ],
    "feedGroupKey": "v53-felsefe-ozgurluk-nedensellik",
    "feedHidden": false,
    "feedCard": {
      "title": "Nedeni olan her seçim zorlanmış mıdır?",
      "text": "Özgür irade tartışması, nedensellik ile zorlama kavramlarını ayırmayı gerektirir. Bağdaşırcı görüş, belirlenmiş bir dünyada da kişinin kendi gerekçeleriyle ve uygun koşullarda seçiminin özgür sayılabileceğini savunur. Bu görüş, her davranışın özgür olduğunu söylemez. Tehdit altında eylem ile nedenleri bulunan gönüllü eylem aynı değildir; karşıt görüşler bu uyumluluğu farklı gerekçelerle reddeder.",
      "source": "https://plato.stanford.edu/entries/compatibilism/",
      "level": "Orta",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-felsefe-uygulama",
      "title": "Felsefe · Kavramlar ve uygulama"
    },
    "lessonTitle": "Özgürlük tartışmasında uyumluluk · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Özgürlük tartışmasında uyumluluk",
      "focus": "Nedeni olan her seçim zorlanmış mıdır?",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-felsefe-ozgurluk-nedensellik-q2",
    "course": "Felsefe",
    "author": "dusunce_kosesi",
    "topic": "Özgürlük tartışmasında uyumluluk",
    "text": "Bir öğrencinin çalışma kararı hedeflerinden doğuyor; diğer öğrenci ciddi tehdit altında aynı davranışı yapıyor. Bağdaşırcı çözümlemede ilk kararın nedenli oluşuyla ikinci olayın zorlama niteliği aynı sayılmaz.",
    "blank": "zorlama",
    "wrong": [
      "nedensel belirlenmişlik",
      "gerekçeli karar",
      "niyetlilik"
    ],
    "explanation": "Davranışın bir nedeninin olması, tehditle zorlanmasıyla aynı kavram değildir. İki durumda seçimi yönetebilme koşulları farklıdır.",
    "source": "https://plato.stanford.edu/entries/compatibilism/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [
      "zorlanma"
    ],
    "feedGroupKey": "v53-felsefe-ozgurluk-nedensellik",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-felsefe-uygulama",
      "title": "Felsefe · Kavramlar ve uygulama"
    },
    "lessonTitle": "Özgürlük tartışmasında uyumluluk · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Özgürlük tartışmasında uyumluluk",
      "focus": "Nedeni olan her seçim zorlanmış mıdır?",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-felsefe-ozgurluk-nedensellik-q3",
    "course": "Felsefe",
    "author": "dusunce_kosesi",
    "topic": "Özgürlük tartışmasında uyumluluk",
    "text": "Bir görüş özgürlükle belirlenimciliğin bir arada olamayacağını savunuyor. Bu görüşün yalnız bu tezinden hareketle belirlenimciliği mutlaka kabul ettiği çıkarımı yapılamaz.",
    "blank": "belirlenimciliği mutlaka kabul ettiği",
    "wrong": [
      "uyumluluğu reddettiği",
      "iki kavramı birlikte sorunlaştırdığı",
      "özgürlük hakkında bir iddia sunduğu"
    ],
    "explanation": "Bağdaşmazlık, iki tezin birlikte doğru olamayacağını söyler. Hangisinin kabul edildiği hakkında ayrıca bilgi gerekir.",
    "source": "https://plato.stanford.edu/entries/freewill/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-felsefe-ozgurluk-nedensellik",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-felsefe-uygulama",
      "title": "Felsefe · Kavramlar ve uygulama"
    },
    "lessonTitle": "Özgürlük tartışmasında uyumluluk · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "mind",
      "title": "Özgürlük tartışmasında uyumluluk",
      "focus": "Nedeni olan her seçim zorlanmış mıdır?",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-sanat-goruntu-anlam-katmanlari-q1",
    "course": "Sanat",
    "author": "ressamlar_dernegi",
    "topic": "Sanat eserinde betimleme ve yorum",
    "text": "Bir araştırmacı, bir resim için önce yalnız 'Masada üç kişi ve bir kap bulunuyor' kaydını yazıyor; kişilerin kimliğini veya simgesel anlamı ileri sürmüyor. Bu aşama betimleme düzeyindedir.",
    "blank": "betimleme",
    "wrong": [
      "ikonografik belirleme",
      "tarihsel anlamı yorumlama",
      "sanatçı üslubunu tanımlama"
    ],
    "explanation": "Görülebilen öğeler adlandırılmıştır. Öykü, özel kişiler veya simgesel anlam hakkında ek iddia kurulmamıştır.",
    "source": "https://www.getty.edu/publications/resources/virtuallibrary/0892366664.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [
      "gözlemsel betimleme"
    ],
    "feedGroupKey": "v53-sanat-goruntu-anlam-katmanlari",
    "feedHidden": false,
    "feedCard": {
      "title": "Gördüğümüz biçim ile yüklediğimiz anlamı ayırmak",
      "text": "Bir eseri okumada önce görülen kişiler, nesneler ve hareketler betimlenir; sonra belirli öykü veya kişilerin kimliği araştırılır. Tarihsel ve kültürel anlamı yorumlamak daha fazla bağlam gerektirir. Aynı nesne farklı geleneklerde farklı anlam taşıyabilir. Bu yüzden görünen bir şekli adlandırmak, sembolik anlamını kanıtlamak değildir; gözlem, kimlik belirleme ve yorum ayrı gerekçeler ister.",
      "source": "https://www.getty.edu/publications/resources/virtuallibrary/0892366664.pdf",
      "level": "Orta",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-sanat-uygulama",
      "title": "Sanat · Kavramlar ve uygulama"
    },
    "lessonTitle": "Sanat eserinde betimleme ve yorum · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "art",
      "title": "Sanat eserinde betimleme ve yorum",
      "focus": "Gördüğümüz biçim ile yüklediğimiz anlamı ayırmak",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-sanat-goruntu-anlam-katmanlari-q2",
    "course": "Sanat",
    "author": "ressamlar_dernegi",
    "topic": "Sanat eserinde betimleme ve yorum",
    "text": "Bir araştırmacı, görüntüdeki kişinin kim olduğunu başlığını, dönemin anlatılarını ve benzer tasvirleri karşılaştırarak belirliyor. Bu işlem genel betimlemenin ötesinde ikonografik belirleme niteliğindedir.",
    "blank": "ikonografik belirleme",
    "wrong": [
      "ön ikonografik betimleme",
      "malzeme incelemesi",
      "biçimsel çözümleme"
    ],
    "explanation": "İkonografik belirleme, tasvir edilen konu veya kişinin geleneğe dayalı kimliğini araştırır. Fiziksel ölçüm aynı soruyu yanıtlamaz.",
    "source": "https://www.getty.edu/publications/resources/virtuallibrary/0892366664.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [
      "ikonografik tanımlama"
    ],
    "feedGroupKey": "v53-sanat-goruntu-anlam-katmanlari",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-sanat-uygulama",
      "title": "Sanat · Kavramlar ve uygulama"
    },
    "lessonTitle": "Sanat eserinde betimleme ve yorum · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "art",
      "title": "Sanat eserinde betimleme ve yorum",
      "focus": "Gördüğümüz biçim ile yüklediğimiz anlamı ayırmak",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-sanat-goruntu-anlam-katmanlari-q3",
    "course": "Sanat",
    "author": "ressamlar_dernegi",
    "topic": "Sanat eserinde betimleme ve yorum",
    "text": "Bir nesnenin iki ayrı kültürde farklı simgesel anlamlar taşıdığı gösterilmiştir. Bir resimdeki anlamını seçmek için yalnız nesnenin biçimine değil tarihsel bağlama başvurmak gerekir.",
    "blank": "tarihsel bağlama",
    "wrong": [
      "yalnız biçimsel benzerliğe",
      "yalnız yüzey tekniğine",
      "yalnız pigment bileşimine"
    ],
    "explanation": "Yorum eserin üretildiği gelenek ve bağlamla sınanır. Günümüzdeki çağrışım veya teknik görüntü niteliği tek başına tarihsel anlamı kanıtlamaz.",
    "source": "https://www.getty.edu/vow/AATFullDisplay?find=&logic=AND&note=earthenware&subjectid=300054235",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "acceptedAnswers": [
      "kültürel ve tarihsel bağlama"
    ],
    "feedGroupKey": "v53-sanat-goruntu-anlam-katmanlari",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-sanat-uygulama",
      "title": "Sanat · Kavramlar ve uygulama"
    },
    "lessonTitle": "Sanat eserinde betimleme ve yorum · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "art",
      "title": "Sanat eserinde betimleme ve yorum",
      "focus": "Gördüğümüz biçim ile yüklediğimiz anlamı ayırmak",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-sanat-baski-edisyon-kanit-q1",
    "course": "Sanat",
    "author": "ressamlar_dernegi",
    "topic": "Özgün baskıda edisyon ve prova",
    "text": "Bir özgün baskıda 7/30 numarası görülüyor. Edisyon kaydındaki payda, bu numaralı baskı grubunun toplam sayısını belirtir.",
    "blank": "numaralı baskı grubunun toplam sayısını",
    "wrong": [
      "sanatçının toplam eser sayısını",
      "baskıda kullanılan renk sayısını",
      "baskı yüzeyinin santimetre ölçüsünü"
    ],
    "explanation": "30 numaralı edisyonun sayısıdır; 7 o gruptaki baskının numarasıdır. Edisyon dışındaki provalar ayrıca bulunabilir.",
    "source": "https://mobile-api.moma.org/collection/terms/edition",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-sanat-baski-edisyon-kanit",
    "feedHidden": false,
    "feedCard": {
      "title": "7/30 neyi gösterir, neyi göstermez?",
      "text": "Sınırlı baskı edisyonunda 7/30 kaydı, numaralı grubun 30 baskısından yedincisini belirtir; sanatçının bütün eserlerinden yedinciyi göstermez. Sanatçı veya basımcı provaları numaralı grubun dışında saklanabilir. Deneme provaları yapım sırasında değişiklikleri değerlendirmeye yarar. Bir baskının kayıtlarını okurken numara, prova türü ve baskı yüzeyindeki değişmiş durumlar birlikte incelenir.",
      "source": "https://www.moma.org/collection/terms/edition",
      "level": "Orta-zor",
      "exams": []
    },
    "expansionUnit": {
      "id": "v53-sanat-uygulama",
      "title": "Sanat · Kavramlar ve uygulama"
    },
    "lessonTitle": "Özgün baskıda edisyon ve prova · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "art",
      "title": "Özgün baskıda edisyon ve prova",
      "focus": "7/30 neyi gösterir, neyi göstermez?",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-sanat-baski-edisyon-kanit-q2",
    "course": "Sanat",
    "author": "ressamlar_dernegi",
    "topic": "Özgün baskıda edisyon ve prova",
    "text": "Bir kayıt aynı edisyonda 30 numaralı baskı ve ayrıca 3 sanatçı provasının varlığını belirtiyor. Buradan toplam fiziksel baskı sayısının yalnız 30 olduğu sonucu çıkarılamaz.",
    "blank": "yalnız 30 olduğu",
    "wrong": [
      "en az 33 olabildiği",
      "provaların ayrıca bulunduğu",
      "numaralı grubun 30 içerdiği"
    ],
    "explanation": "Edisyon dışında ayrılan provalar toplam baskı sayısına katılabilir. Kesir gösterimi her fiziksel örneği kapsamak zorunda değildir.",
    "source": "https://www.moma.org/collection/terms/proof",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-sanat-baski-edisyon-kanit",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-sanat-uygulama",
      "title": "Sanat · Kavramlar ve uygulama"
    },
    "lessonTitle": "Özgün baskıda edisyon ve prova · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "art",
      "title": "Özgün baskıda edisyon ve prova",
      "focus": "7/30 neyi gösterir, neyi göstermez?",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-sanat-baski-edisyon-kanit-q3",
    "course": "Sanat",
    "author": "ressamlar_dernegi",
    "topic": "Özgün baskıda edisyon ve prova",
    "text": "Sanatçı baskı yüzeyini değiştirip yeni çizgiler ekledikten sonra ikinci bir grup basıyor. Önceki ve sonraki tasarımı ayıran kayıt, farklı baskı durumu bilgisi olmalıdır.",
    "blank": "baskı durumu",
    "wrong": [
      "edisyon büyüklüğü",
      "provenans",
      "baskı kâğıdı boyutu"
    ],
    "explanation": "Baskı yüzeyindeki değişim farklı bir 'state' yaratır. Aynı görüntünün kaç örneğinin basıldığı edisyon sorusundan ayrıdır.",
    "source": "https://production-gcp.moma.org/s/lb/curated_lb/guide.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "acceptedAnswers": [
      "state"
    ],
    "feedGroupKey": "v53-sanat-baski-edisyon-kanit",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-sanat-uygulama",
      "title": "Sanat · Kavramlar ve uygulama"
    },
    "lessonTitle": "Özgün baskıda edisyon ve prova · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "art",
      "title": "Özgün baskıda edisyon ve prova",
      "focus": "7/30 neyi gösterir, neyi göstermez?",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-edebiyat-anlatim-mesafesi-q1",
    "course": "Edebiyat",
    "author": "edebiyat_kulubu",
    "topic": "Öyküde sahneleme, özetleme ve iç çözümleme",
    "text": "'Anahtarı masaya bıraktı. —Yarın dönecek misin? —Bilmiyorum, dedi ve kapıya yürüdü.' parçasında olay, konuşma ve hareketlerle doğrudan sunulduğu için sahneleme öne çıkar.",
    "blank": "sahneleme",
    "wrong": [
      "uzun zamanın özetlenmesi",
      "anlatıcının iç çözümlemesi",
      "kronolojik geriye dönüş"
    ],
    "explanation": "Okur konuşma ve hareketi sahne içinde izler. Yılları sıkıştıran bir özet veya anlatıcının ruh çözümlemesi verilmemiştir.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/fasikul/gctsdriv00c.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [
      "gösterme"
    ],
    "feedGroupKey": "v53-edebiyat-anlatim-mesafesi",
    "feedHidden": false,
    "feedCard": {
      "title": "Anlatıcı zamanı ve karakteri nasıl sunuyor?",
      "text": "Sahneleme, konuşma ve hareketleri olay gerçekleşiyormuş gibi okura sunabilir; özetleme uzun zamanı birkaç cümlede sıkıştırır. İç çözümlemede anlatıcı karakterin ruh durumunu yorumlar; karakterin kendi zihinsel sözleri doğrudan verilmez. Aynı öykü bu teknikleri birlikte kullanabilir. Öyküleme bir anlatım biçimi, sahneleme ve özetleme ise bunun kurulmasında yararlanılan tekniklerdir.",
      "source": "https://ogmmateryal.eba.gov.tr/panel/upload/fasikul/gctsdriv00c.pdf",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-edebiyat-uygulama",
      "title": "Edebiyat · Kavramlar ve uygulama"
    },
    "lessonTitle": "Öyküde sahneleme, özetleme ve iç çözümleme · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "book",
      "title": "Öyküde sahneleme, özetleme ve iç çözümleme",
      "focus": "Anlatıcı zamanı ve karakteri nasıl sunuyor?",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-edebiyat-anlatim-mesafesi-q2",
    "course": "Edebiyat",
    "author": "edebiyat_kulubu",
    "topic": "Öyküde sahneleme, özetleme ve iç çözümleme",
    "text": "'Sonraki dört yıl farklı şehirlerde çalıştı; her yaz eve kısa süreliğine döndü.' cümlesi geniş bir zaman aralığını az sözle aktardığından özetleme tekniği kullanır.",
    "blank": "özetleme",
    "wrong": [
      "sahneleme",
      "bilinç akışı",
      "ayrıntılı dış diyalog"
    ],
    "explanation": "Dört yılın olayları tek tek sahnelenmez; anlatıcı yoğunlaştırılmış bilgi verir. Bu durum anlatının zamanını hızlandırır.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/files/wmh53azsvmt.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-edebiyat-anlatim-mesafesi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-edebiyat-uygulama",
      "title": "Edebiyat · Kavramlar ve uygulama"
    },
    "lessonTitle": "Öyküde sahneleme, özetleme ve iç çözümleme · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "book",
      "title": "Öyküde sahneleme, özetleme ve iç çözümleme",
      "focus": "Anlatıcı zamanı ve karakteri nasıl sunuyor?",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-edebiyat-anlatim-mesafesi-q3",
    "course": "Edebiyat",
    "author": "edebiyat_kulubu",
    "topic": "Öyküde sahneleme, özetleme ve iç çözümleme",
    "text": "'Başarısızlığını başkalarına yüklemesi, kendi yetersizliğiyle yüzleşmekten korktuğunu gösteriyordu.' cümlesinde anlatıcı karakterin iç dünyasını yorumladığı için iç çözümleme vardır.",
    "blank": "iç çözümleme",
    "wrong": [
      "karakterin doğrudan iç konuşması",
      "bilinç akışının kesintisiz sunumu",
      "yalnız dış görünüş betimlemesi"
    ],
    "explanation": "Karakterin zihninden geçen sözler doğrudan duyurulmuyor; dış anlatıcı psikolojik yorum yapıyor. İç monologdan ayrım buradadır.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/files/wmh53azsvmt.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-edebiyat-anlatim-mesafesi",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-edebiyat-uygulama",
      "title": "Edebiyat · Kavramlar ve uygulama"
    },
    "lessonTitle": "Öyküde sahneleme, özetleme ve iç çözümleme · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "book",
      "title": "Öyküde sahneleme, özetleme ve iç çözümleme",
      "focus": "Anlatıcı zamanı ve karakteri nasıl sunuyor?",
      "labels": [
        "Orta",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-edebiyat-metinlerarasi-yontem-q1",
    "course": "Edebiyat",
    "author": "edebiyat_kulubu",
    "topic": "Metinlerarasılıkta biçim ve anlam",
    "text": "Bir romancı yeni bir olayı, eski bir seyahatnamenin cümle kuruluşuna ve anlatıcı üslubuna bilinçli biçimde öykünerek yazıyor; amacı eski metni gülünçleştirmek değil. Bu biçemsel ilişki pastiş örneği sayılabilir.",
    "blank": "pastiş",
    "wrong": [
      "parodi",
      "iç çözümleme",
      "doğrudan alıntı"
    ],
    "explanation": "Biçem ve anlatım özelliklerine öykünme pastişin belirgin yönüdür. Öykünme mutlaka mizah veya eski metni küçültme içermez.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kavram_calismalari/12/edebiyat/files/basic-html/page54.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-edebiyat-metinlerarasi-yontem",
    "feedHidden": false,
    "feedCard": {
      "title": "Öykünme ile dönüştürmeyi ayırt etmek",
      "text": "Metinlerarasılık, bir metnin başka metinlerle kurduğu tanınabilir ilişkileri kapsar. Pastiş biçem veya anlatım biçimine öykünebilir; parodi önceki metni dönüştürür ve çoğu kullanımda mizahi ya da eleştirel etki kurar. İntihal, başkasının emeğini kendi üretimi gibi göstermektir; metinlerarasılığın meşru yöntemi sayılmaz. Her benzerlik otomatik olarak parodi veya intihal kanıtı değildir; ilişki biçimi incelenir.",
      "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kavram_calismalari/12/edebiyat/files/basic-html/page54.html",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ]
    },
    "expansionUnit": {
      "id": "v53-edebiyat-uygulama",
      "title": "Edebiyat · Kavramlar ve uygulama"
    },
    "lessonTitle": "Metinlerarasılıkta biçim ve anlam · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "book",
      "title": "Metinlerarasılıkta biçim ve anlam",
      "focus": "Öykünme ile dönüştürmeyi ayırt etmek",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-edebiyat-metinlerarasi-yontem-q2",
    "course": "Edebiyat",
    "author": "edebiyat_kulubu",
    "topic": "Metinlerarasılıkta biçim ve anlam",
    "text": "Bir öykü, bilinen bir kahramanlık anlatısının olay örgüsünü gündelik bir ofis tartışmasına dönüştürerek önceki metinle mizahi ilişki kuruyor. Bu dönüşüm parodi tekniğiyle açıklanabilir.",
    "blank": "parodi",
    "wrong": [
      "pastiş",
      "iç monolog",
      "geriye dönüş"
    ],
    "explanation": "Tanıdık içerik yeni bağlamda dönüştürülmüştür. Parodi ile biçemi izleme olan pastiş ayrımında ilişkinin hangi yönü öne çıktığı önemlidir.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kavram_calismalari/12/edebiyat/edebiyat.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [],
    "feedGroupKey": "v53-edebiyat-metinlerarasi-yontem",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-edebiyat-uygulama",
      "title": "Edebiyat · Kavramlar ve uygulama"
    },
    "lessonTitle": "Metinlerarasılıkta biçim ve anlam · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "book",
      "title": "Metinlerarasılıkta biçim ve anlam",
      "focus": "Öykünme ile dönüştürmeyi ayırt etmek",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  },
  {
    "key": "v53-edebiyat-metinlerarasi-yontem-q3",
    "course": "Edebiyat",
    "author": "edebiyat_kulubu",
    "topic": "Metinlerarasılıkta biçim ve anlam",
    "text": "Bir yazar başka bir metnin uzun bölümünü kaynak belirtmeden kendi özgün üretimi gibi sunuyor. Bunu metinlerarasılık adıyla savunmak, intihal sorununu ortadan kaldırmaz.",
    "blank": "intihal",
    "wrong": [
      "açık alıntı",
      "kaynaklı gönderme",
      "biçemsel pastiş"
    ],
    "explanation": "Emeğin sahibini gizleyerek sahiplenme intihaldir. Açık bir metin ilişkisi kurmakla başkasının sözlerini kendine mal etmek aynı değildir.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kavram_calismalari/12/edebiyat/files/basic-html/page54.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "acceptedAnswers": [
      "aşırma"
    ],
    "feedGroupKey": "v53-edebiyat-metinlerarasi-yontem",
    "feedHidden": true,
    "expansionUnit": {
      "id": "v53-edebiyat-uygulama",
      "title": "Edebiyat · Kavramlar ve uygulama"
    },
    "lessonTitle": "Metinlerarasılıkta biçim ve anlam · Uygulama",
    "mediaMode": "schematic",
    "visual": {
      "kind": "book",
      "title": "Metinlerarasılıkta biçim ve anlam",
      "focus": "Öykünme ile dönüştürmeyi ayırt etmek",
      "labels": [
        "Orta-zor",
        "Kavram ve uygulama"
      ],
      "detail": "Lessogro için hazırlanmış özgün konu şeması"
    }
  }
];
    const keys = new Set(baseFacts.map(fact => fact.key));
    for (const fact of additions) {
        if (keys.has(fact.key)) continue;
        baseFacts.push(fact); keys.add(fact.key);
    }
    window.StudyContentV53 = Object.freeze({version:53, cardCount:50, questionCount:150, keys:Object.freeze(additions.map(fact => fact.key))});
})();
