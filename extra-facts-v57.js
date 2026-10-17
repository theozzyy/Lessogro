/* Lessogro v57 · 18 ders, 144 yeni akış kartı, 72 beş soruluk set / 360 soru.
 * tools/build-content-v57.cjs ile iki editoryal JSON'dan üretilir.
 * Eski kayıtlar ve sıraları korunur; yalnız kalıcı yeni anahtarlar sona eklenir. */
(() => {
    'use strict';
    const additions = [
  {
    "key": "v57-matematik-t01-q1",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Uzun bölme yapmadan kalanı bulmak",
    "text": "P(x)=x³+2x+5 polinomunun x−2 ile bölümünden kalan 17 olur.",
    "blank": "17",
    "wrong": [
      "13",
      "9",
      "21"
    ],
    "explanation": "Kalan P(2)=8+4+5 olarak hesaplanır.",
    "source": "https://openstax.org/books/college-algebra-2e/pages/5-5-zeros-of-polynomial-functions",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-matematik-01",
      "title": "Polinomda kalan ile çarpanın bağlantısı"
    },
    "lessonTitle": "Polinomda kalan ile çarpanın bağlantısı",
    "feedGroupKey": "v57-matematik-t01-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Uzun bölme yapmadan kalanı bulmak",
      "source": "https://openstax.org/books/college-algebra-2e/pages/5-5-zeros-of-polynomial-functions",
      "text": "Uzun bir polinomu bölmeden kalanını öğrenmek mümkün mü? Bölen x−a biçimindeyse polinomda x yerine a yazmak yeterlidir. Kalan teoremi bu kısa yolu tam olarak gerekçelendirir.\n\nP(x)=(x−a)Q(x)+r eşitliğinde x=a seçildiğinde çarpımlı terim sıfırlanır ve P(a)=r kalır. Bölen doğrusal olduğundan kalan sabittir; ikinci dereceli bir bölen için aynı sonuca doğrudan geçilemez.\n\nÖrneğin bir üretim modeli P(x)=x³+2x+5 ise x−2 ile bölümün kalanı P(2)=17 olur. Katsayıları tek tek bölmek gerekmez. Soruda bölen x+3 olduğunda yerine konacak değer −3 seçilmelidir.",
      "intro": "Uzun bir polinomu bölmeden kalanını öğrenmek mümkün mü?",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Kalanı kısa yoldan bul",
        "nodes": [
          "Bölen: x−a",
          "Polinomda x=a yaz",
          "Kalan: P(a)"
        ],
        "note": "Doğrusal bölenin kalanı sabittir."
      }
    }
  },
  {
    "key": "v57-matematik-t01-q2",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Uzun bölme yapmadan kalanı bulmak",
    "text": "P(x)=2x²−3x+4 polinomunun x+2 ile bölümünden kalan 18 olur.",
    "blank": "18",
    "wrong": [
      "6",
      "2",
      "−10"
    ],
    "explanation": "Bölenin kökü −2 olduğundan P(−2)=8+6+4 bulunur.",
    "source": "https://openstax.org/books/college-algebra-2e/pages/5-5-zeros-of-polynomial-functions",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-matematik-01",
      "title": "Polinomda kalan ile çarpanın bağlantısı"
    },
    "lessonTitle": "Polinomda kalan ile çarpanın bağlantısı",
    "feedGroupKey": "v57-matematik-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-matematik-t01-q3",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Uzun bölme yapmadan kalanı bulmak",
    "text": "P(x)=x³+ax+1 polinomunun x−2 ile bölümünden kalan 5 ise a=−2 bulunur.",
    "blank": "a=−2",
    "wrong": [
      "a=2",
      "a=−4",
      "a=4"
    ],
    "explanation": "P(2)=9+2a=5 eşitliği a=−2 verir.",
    "source": "https://openstax.org/books/college-algebra-2e/pages/5-5-zeros-of-polynomial-functions",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-matematik-01",
      "title": "Polinomda kalan ile çarpanın bağlantısı"
    },
    "lessonTitle": "Polinomda kalan ile çarpanın bağlantısı",
    "feedGroupKey": "v57-matematik-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-matematik-t01-q4",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Bir kök, hangi çarpanı haber verir?",
    "text": "P(x)=x²−7x+12 için P(3)=0 olduğundan x−3 ifadesi bir çarpandır.",
    "blank": "x−3",
    "wrong": [
      "x+3",
      "x−7",
      "x+12"
    ],
    "explanation": "Çarpan teoreminde sıfırlayan a sayısına karşılık x−a çarpanı gelir.",
    "source": "https://openstax.org/books/intermediate-algebra-2e/pages/5-4-dividing-polynomials",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-matematik-01",
      "title": "Polinomda kalan ile çarpanın bağlantısı"
    },
    "lessonTitle": "Polinomda kalan ile çarpanın bağlantısı",
    "feedGroupKey": "v57-matematik-t01-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir kök, hangi çarpanı haber verir?",
      "source": "https://openstax.org/books/intermediate-algebra-2e/pages/5-4-dividing-polynomials",
      "text": "Bir sayı polinomu sıfırlıyorsa cebirsel yapıda iz bırakır. P(a)=0 eşitliği, x−a ifadesinin o polinomun bir çarpanı olduğunu söyler; buna çarpan teoremi denir.\n\nBu ilişki iki yönde de geçerlidir. Bölme kalanı sıfır olduğunda tam bölünme vardır; x−a çarpanı varsa x=a yazılması polinomun değerini sıfırlar. Bir adayın gerçekten kök olup olmadığı böyle denetlenebilir.\n\nKökün bulunması bütün köklerin bulunduğu anlamına gelmez. P(x)=(x−a)Q(x) yazdıktan sonra kalan çarpan ayrıca incelenir. Tekrarlı köklerde aynı doğrusal çarpan birden fazla kez bulunabilir; farklı kök sayısı ile dereceyi bu nedenle ayırmak gerekir.",
      "intro": "Bir sayı polinomu sıfırlıyorsa cebirsel yapıda iz bırakır.",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ],
      "diagram": {
        "kind": "flow",
        "title": "Kök ve çarpan bağlantısı",
        "nodes": [
          "P(a)=0",
          "Bölme kalanı sıfır",
          "x−a, P(x) için çarpandır"
        ],
        "note": "Çarpan teoremi iki yönde de geçerlidir."
      }
    }
  },
  {
    "key": "v57-matematik-t01-q5",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Bir kök, hangi çarpanı haber verir?",
    "text": "P(x)=x³−4x²+x+6 polinomunda x−2 çarpanı çıkarıldıktan sonra kalan ikinci derece çarpanın kökleri −1 ve 3 olur.",
    "blank": "−1 ve 3",
    "wrong": [
      "1 ve −3",
      "−2 ve 3",
      "−1 ve −3"
    ],
    "explanation": "Bölüm x²−2x−3=(x−3)(x+1) olur; kökler −1 ve 3 olarak bulunur.",
    "source": "https://openstax.org/books/intermediate-algebra-2e/pages/5-4-dividing-polynomials",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-matematik-01",
      "title": "Polinomda kalan ile çarpanın bağlantısı"
    },
    "lessonTitle": "Polinomda kalan ile çarpanın bağlantısı",
    "feedGroupKey": "v57-matematik-t01-b",
    "feedHidden": true
  },
  {
    "key": "v57-matematik-t02-q1",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Kökleri çözmeden toplamlarını okumak",
    "text": "2x²−9x+4=0 denkleminin kökleri toplamı 9/2 olur.",
    "blank": "9/2",
    "wrong": [
      "−9/2",
      "2/9",
      "4/2"
    ],
    "explanation": "Kökler toplamı −b/a=−(−9)/2 olarak okunur.",
    "source": "https://openstax.org/books/intermediate-algebra-2e/pages/9-3-solve-quadratic-equations-using-the-quadratic-formula",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-matematik-02",
      "title": "Köklerden katsayılara ve yeni denkleme"
    },
    "lessonTitle": "Köklerden katsayılara ve yeni denkleme",
    "feedGroupKey": "v57-matematik-t02-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Kökleri çözmeden toplamlarını okumak",
      "source": "https://openstax.org/books/intermediate-algebra-2e/pages/9-3-solve-quadratic-equations-using-the-quadratic-formula",
      "text": "Kökleri tek tek bulmadan onlar hakkında bilgi toplanabilir. ax²+bx+c=0 denkleminin kökleri r ve s ise toplamları −b/a, çarpımları c/a değerindedir; burada a sıfır değildir.\n\nBu bağıntılar a(x−r)(x−s) çarpımını açarak görülür. Katsayı karşılaştırması, iki bilinmeyeni ayrı ayrı çözmekten daha kısa olabilir. Özellikle r²+s² ifadesi, (r+s)²−2rs biçiminde düzenlenebilir.\n\nKökler için gerçek sayı koşulu ayrıca gözetilmelidir. Toplam ve çarpım bağıntıları karmaşık köklerde de çalışır; bunların bilinmesi tek başına gerçek kök bulunduğunu kanıtlamaz. Bir soruda istenen simetrik ifadeyi önce toplam ve çarpım cinsinden yazmak işlem yükünü azaltır.",
      "intro": "Kökleri tek tek bulmadan onlar hakkında bilgi toplanabilir.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Köklerden simetrik ifadelere",
        "nodes": [
          "r+s=−b/a",
          "rs=c/a",
          "r²+s²=(r+s)²−2rs"
        ],
        "note": "ax²+bx+c=0 ve a≠0 için; kökler katlılıklarıyla alınır."
      }
    }
  },
  {
    "key": "v57-matematik-t02-q2",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Kökleri çözmeden toplamlarını okumak",
    "text": "x²−6x+7=0 denkleminin kökleri r ve s ise r²+s²=22 bulunur.",
    "blank": "22",
    "wrong": [
      "36",
      "14",
      "50"
    ],
    "explanation": "Toplam 6, çarpım 7; kareler toplamı 36−14=22 olur.",
    "source": "https://openstax.org/books/intermediate-algebra-2e/pages/9-3-solve-quadratic-equations-using-the-quadratic-formula",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-matematik-02",
      "title": "Köklerden katsayılara ve yeni denkleme"
    },
    "lessonTitle": "Köklerden katsayılara ve yeni denkleme",
    "feedGroupKey": "v57-matematik-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-matematik-t02-q3",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Kökleri çözmeden toplamlarını okumak",
    "text": "3x²−5x−2=0 denkleminin kökleri r ve s için 1/r+1/s=−5/2 olur.",
    "blank": "−5/2",
    "wrong": [
      "5/2",
      "−2/5",
      "5/3"
    ],
    "explanation": "Sıfır olmayan köklerde terslerin toplamı (r+s)/(rs)=(5/3)/(−2/3) olur.",
    "source": "https://openstax.org/books/intermediate-algebra-2e/pages/9-3-solve-quadratic-equations-using-the-quadratic-formula",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-matematik-02",
      "title": "Köklerden katsayılara ve yeni denkleme"
    },
    "lessonTitle": "Köklerden katsayılara ve yeni denkleme",
    "feedGroupKey": "v57-matematik-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-matematik-t02-q4",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Kökler kaydırılınca denklem nasıl değişir?",
    "text": "P(x)=x²−5x+4 polinomunun köklerini sağa üç birim taşıyan yeni polinom P(x−3) olur.",
    "blank": "P(x−3)",
    "wrong": [
      "P(x+3)",
      "P(3x)",
      "P(x)/3"
    ],
    "explanation": "Yeni x değeri eski kökten üç büyük olduğunda x−3 eski kökü verir.",
    "source": "https://openstax.org/books/college-algebra-2e/pages/3-5-transformation-of-functions",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-matematik-02",
      "title": "Köklerden katsayılara ve yeni denkleme"
    },
    "lessonTitle": "Köklerden katsayılara ve yeni denkleme",
    "feedGroupKey": "v57-matematik-t02-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Kökler kaydırılınca denklem nasıl değişir?",
      "source": "https://openstax.org/books/college-algebra-2e/pages/3-5-transformation-of-functions",
      "text": "Bir denklemin köklerini aynı miktarda kaydırmak, kökleri yeniden hesaplamayı gerektirmez. Eski kök r ise yeni kökün r+k olması için eski polinomda x yerine x−k yazılır.\n\nBu işaret seçimi grafik ötelemesiyle aynıdır. Yeni değişkenin eski köke karşılık gelmesi gerekir: x=r+k seçildiğinde x−k=r olur. Böylece P(x−k) yeni kökü sıfırlar.\n\nKöklerin her birini iki katına çıkarmak için P(x/2) kullanılabilir; paydalardan kurtulmak amacıyla sıfır olmayan bir sabitle çarpmak kökleri değiştirmez. Denklem kurarken önce dönüşümü tarif et, ardından yerine koy. Çarpan biçimi çoğu zaman açılmış polinomdan daha açık bir kontrol sağlar.",
      "intro": "Bir denklemin köklerini aynı miktarda kaydırmak, kökleri yeniden hesaplamayı gerektirmez.",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Kökleri k kadar sağa taşı",
        "nodes": [
          "Eski kök: r",
          "Yeni polinom: P(x−k)",
          "Yeni kök: r+k"
        ],
        "note": "Sıfır olmayan sabitle çarpma kökleri değiştirmez."
      }
    }
  },
  {
    "key": "v57-matematik-t02-q5",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Kökler kaydırılınca denklem nasıl değişir?",
    "text": "x²−5x+4=0 denkleminin iki kökünü de iki katına çıkaran, başkatsayısı bir olan denklem x²−10x+16=0 biçimindedir.",
    "blank": "x²−10x+16=0",
    "wrong": [
      "x²−5x+8=0",
      "x²−10x+8=0",
      "x²−20x+16=0"
    ],
    "explanation": "P(x/2)=x²/4−5x/2+4 sıfıra eşitlenir ve dörtle çarpılır.",
    "source": "https://openstax.org/books/college-algebra-2e/pages/3-5-transformation-of-functions",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-matematik-02",
      "title": "Köklerden katsayılara ve yeni denkleme"
    },
    "lessonTitle": "Köklerden katsayılara ve yeni denkleme",
    "feedGroupKey": "v57-matematik-t02-b",
    "feedHidden": true
  },
  {
    "key": "v57-matematik-t03-q1",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Tümevarımda ilk basamak niçin gerekir?",
    "text": "İlk n tek sayının toplamı n² iddiasında n=1 başlangıcının kontrolü 1=1 eşitliğini verir.",
    "blank": "1=1",
    "wrong": [
      "1=0",
      "1=2",
      "1=4"
    ],
    "explanation": "İlk tek sayı 1 ve başlangıç formülü 1² olduğundan iki taraf da birdir.",
    "source": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-matematik-03",
      "title": "Kanıtın başlangıcı ve iddiayı çürüten örnek"
    },
    "lessonTitle": "Kanıtın başlangıcı ve iddiayı çürüten örnek",
    "feedGroupKey": "v57-matematik-t03-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Tümevarımda ilk basamak niçin gerekir?",
      "source": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf",
      "text": "Bir merdivende her basamaktan sonrakine çıkabilmek, ilk basamağa hiç erişemiyorsan yeterli değildir. Matematiksel tümevarımda başlangıç durumunun ayrı doğrulanması tam bu nedenle zorunludur.\n\nÖnce iddia başlangıç doğal sayısı için gösterilir. Sonra keyfî bir k için doğru olduğu varsayılarak k+1 durumu kanıtlanır. Varsayım, bütün durumları peşinen doğru saymak anlamına gelmez; koşullu geçişin parçasıdır.\n\nÖrneğin ilk n tek sayının toplamı n² iddiasında sonraki terim 2n+1 olur. n² üzerine bu terim eklendiğinde (n+1)² elde edilir. Başlangıç ve geçiş birlikte, belirlenen başlangıçtan itibaren bütün doğal sayıları kapsar. Yalnız birkaç sayısal deneme aynı kanıtı sağlamaz.",
      "intro": "Bir merdivende her basamaktan sonrakine çıkabilmek, ilk basamağa hiç erişemiyorsan yeterli değildir.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Tümevarımın iki dayanağı",
        "nodes": [
          "Başlangıç durumunu doğrula",
          "Varsayım: P(k) doğru",
          "Geçişi kanıtla: P(k+1)"
        ],
        "note": "Başlangıç ve genel geçiş birlikte bütün uygun doğal sayıları kapsar."
      }
    }
  },
  {
    "key": "v57-matematik-t03-q2",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Tümevarımda ilk basamak niçin gerekir?",
    "text": "İlk k tek sayının toplamı k² ise sonraki basamağı kurmak için eklenecek yeni tek sayı 2k+1 olur.",
    "blank": "2k+1",
    "wrong": [
      "2k−1",
      "k+1",
      "k²+1"
    ],
    "explanation": "k+1 numaralı tek sayı 2(k+1)−1 biçiminde yazılır.",
    "source": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-matematik-03",
      "title": "Kanıtın başlangıcı ve iddiayı çürüten örnek"
    },
    "lessonTitle": "Kanıtın başlangıcı ve iddiayı çürüten örnek",
    "feedGroupKey": "v57-matematik-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-matematik-t03-q3",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Tümevarımda ilk basamak niçin gerekir?",
    "text": "P(k)⇒P(k+1) geçişi bütün uygun k değerleri için kanıtlansa da tümevarımı başlatmak için bir başlangıç durumu gerekir.",
    "blank": "başlangıç durumu",
    "wrong": [
      "geçişin aynı örnekte yinelenmesi",
      "yalnız sonuç formülü",
      "birkaç ek sayısal deneme"
    ],
    "explanation": "Geçiş bir koşullu önermedir; zincirin ilk doğru halkası ayrıca kurulmalıdır.",
    "source": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-matematik-03",
      "title": "Kanıtın başlangıcı ve iddiayı çürüten örnek"
    },
    "lessonTitle": "Kanıtın başlangıcı ve iddiayı çürüten örnek",
    "feedGroupKey": "v57-matematik-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-matematik-t03-q4",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Tek karşı örnek neden yeterlidir?",
    "text": "Her pozitif tam sayı asaldır iddiasını çürütmek için 4 sayısı uygun bir karşı örnektir.",
    "blank": "4",
    "wrong": [
      "2",
      "3",
      "5"
    ],
    "explanation": "Dört pozitif tam sayıdır ve bir ile kendisi dışında ikiye bölünür.",
    "source": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-matematik-03",
      "title": "Kanıtın başlangıcı ve iddiayı çürüten örnek"
    },
    "lessonTitle": "Kanıtın başlangıcı ve iddiayı çürüten örnek",
    "feedGroupKey": "v57-matematik-t03-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Tek karşı örnek neden yeterlidir?",
      "source": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/",
      "text": "Binlerce uygun örnek bulmak, bütün sayılarla ilgili bir iddiayı kanıtlamaz. Buna karşılık koşulları sağlayıp sonucu bozan tek bir örnek, evrensel iddiayı çürütmek için yeterlidir.\n\nHer n için doğru olduğu söylenen bir önermede karşı örnek de belirtilen tanım kümesinden seçilmelidir. Pozitif tam sayılarla ilgili bir iddiaya negatif sayı vermek, iddianın kapsamına girmediğinden karşı örnek oluşturmaz.\n\nİki yönlü ifadelerde her yön ayrı düşünülür. Bir sayı özelliğinin gerekli olması yeterli olmasını garanti etmez. Örneğin iki sayının çarpımının çift olması, ikisinin de çift olmasını gerektirmez. İddiayı sınarken koşul ile sonucu açıkça yazmak, uygun bir karşı örnek seçmeyi kolaylaştırır.",
      "intro": "Binlerce uygun örnek bulmak, bütün sayılarla ilgili bir iddiayı kanıtlamaz.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Evrensel iddiaya karşı örnek",
        "nodes": [
          "Tanım kümesinden bir örnek",
          "Koşul doğru, sonuç yanlış",
          "Evrensel iddia çürütülür"
        ],
        "note": "Çok sayıda uygun deneme, genel kanıtın yerini tutmaz."
      }
    }
  },
  {
    "key": "v57-matematik-t03-q5",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Tek karşı örnek neden yeterlidir?",
    "text": "Pozitif tam sayılar a ve b için ab çiftse a ve b çifttir iddiasına a=3, b=4 seçimi karşı örnek verir.",
    "blank": "a=3, b=4",
    "wrong": [
      "a=2, b=4",
      "a=3, b=5",
      "a=5, b=7"
    ],
    "explanation": "Seçimde çarpım 12 ile çifttir fakat a tektir; koşul doğruyken sonuç yanlıştır.",
    "source": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-matematik-03",
      "title": "Kanıtın başlangıcı ve iddiayı çürüten örnek"
    },
    "lessonTitle": "Kanıtın başlangıcı ve iddiayı çürüten örnek",
    "feedGroupKey": "v57-matematik-t03-b",
    "feedHidden": true
  },
  {
    "key": "v57-matematik-t04-q1",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Diklik bilgisini bileşenlerden çıkarmak",
    "text": "u=(2,−1) ve v=(3,4) vektörlerinin skaler çarpımı 2 olur.",
    "blank": "2 olur",
    "wrong": [
      "10 olur",
      "−2 olur",
      "−10 olur"
    ],
    "explanation": "Bileşenlerin karşılıklı çarpımları toplanır: 2·3+(−1)·4.",
    "source": "https://openstax.org/books/precalculus-2e/pages/8-8-vectors",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-matematik-04",
      "title": "Vektörde skaler çarpım ve izdüşüm"
    },
    "lessonTitle": "Vektörde skaler çarpım ve izdüşüm",
    "feedGroupKey": "v57-matematik-t04-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Diklik bilgisini bileşenlerden çıkarmak",
      "source": "https://openstax.org/books/precalculus-2e/pages/8-8-vectors",
      "text": "Çizim yapmadan iki yönün dik olup olmadığı bulunabilir. Düzlemde u=(a,b) ve v=(c,d) vektörlerinin skaler çarpımı ac+bd olarak hesaplanır; sonuç bir sayıdır.\n\nSıfır olmayan iki vektör için aynı çarpım |u||v|cosθ değerine eşittir. Bu nedenle sonuç sıfırsa aradaki açı diktir. Pozitif değer dar, negatif değer geniş açıya karşılık gelir; açı sıfır ile 180 derece arasında alınır.\n\nSkaler çarpımı bileşenleri çarparak yeni bir vektör üretmekle karıştırma. Örneğin (2,3) ile (3,−2) çarpımı sıfırdır. Uzunluklar değişse bile yönler aynı kalıyorsa diklik korunur. Sıfır vektörünün belirli bir yönü bulunmadığından açı yorumunda ayrıca dışarıda tutulması gerekir.",
      "intro": "Çizim yapmadan iki yönün dik olup olmadığı bulunabilir.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Bileşenlerden skaler çarpım",
        "nodes": [
          "u=(a,b), v=(c,d)",
          "u·v=ac+bd",
          "u·v=0 ise yönler diktir"
        ],
        "note": "Açı ve diklik yorumunda iki vektör de sıfırdan farklı olmalıdır."
      }
    }
  },
  {
    "key": "v57-matematik-t04-q2",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Diklik bilgisini bileşenlerden çıkarmak",
    "text": "u=(3,2) ve v=(k,−6) sıfır olmayan vektörleri dikse k=4 bulunur.",
    "blank": "k=4",
    "wrong": [
      "k=−4",
      "k=2",
      "k=6"
    ],
    "explanation": "Diklik 3k−12=0 koşulunu verir.",
    "source": "https://openstax.org/books/precalculus-2e/pages/8-8-vectors",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-matematik-04",
      "title": "Vektörde skaler çarpım ve izdüşüm"
    },
    "lessonTitle": "Vektörde skaler çarpım ve izdüşüm",
    "feedGroupKey": "v57-matematik-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-matematik-t04-q3",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Diklik bilgisini bileşenlerden çıkarmak",
    "text": "Uzunlukları 5 ve 4 olan iki vektörün skaler çarpımı −10 ise aralarındaki açı 120° olur.",
    "blank": "120°",
    "wrong": [
      "60°",
      "90°",
      "150°"
    ],
    "explanation": "cosθ=−10/(5·4)=−1/2 olduğundan ana açı 120 derecedir.",
    "source": "https://openstax.org/books/precalculus-2e/pages/8-8-vectors",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-matematik-04",
      "title": "Vektörde skaler çarpım ve izdüşüm"
    },
    "lessonTitle": "Vektörde skaler çarpım ve izdüşüm",
    "feedGroupKey": "v57-matematik-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-matematik-t04-q4",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Bir vektörün tek yöndeki payını bulmak",
    "text": "u=(6,8) vektörünün v=(1,0) doğrultusundaki vektörel izdüşümü (6,0) olur.",
    "blank": "(6,0)",
    "wrong": [
      "(0,8)",
      "(6,8)",
      "(8,0)"
    ],
    "explanation": "Birim yatay vektöre izdüşüm yalnız yatay bileşeni korur.",
    "source": "https://openstax.org/books/calculus-volume-3/pages/2-3-the-dot-product",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-matematik-04",
      "title": "Vektörde skaler çarpım ve izdüşüm"
    },
    "lessonTitle": "Vektörde skaler çarpım ve izdüşüm",
    "feedGroupKey": "v57-matematik-t04-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir vektörün tek yöndeki payını bulmak",
      "source": "https://openstax.org/books/calculus-volume-3/pages/2-3-the-dot-product",
      "text": "Bir kuvvetin tamamı, seçilen doğrultuda etkili olmayabilir. İzdüşüm, bir vektörün belirli bir yön boyunca ne kadar uzandığını ölçer; kalan bileşen bu doğrultuya dik kalır.\n\nu vektörünün sıfır olmayan v doğrultusundaki vektörel izdüşümü [(u·v)/(v·v)]v biçimindedir. Skaler bileşen ise (u·v)/|v| olur. Biri yönlü bir vektör, diğeri işaretli bir sayıdır.\n\nÖrneğin yatay doğrultuya izdüşüm alındığında düşey bileşen katkı yapmaz. Seçilen yön ters çevrilirse skaler bileşenin işareti değişebilir. Vektörel izdüşümün doğru üzerinde aynı kalması mümkündür. Soruda uzunluk mu, işaretli bileşen mi, vektör mü istendiğini ayırmak sonucu doğru biçimde yazmayı sağlar.",
      "intro": "Bir kuvvetin tamamı, seçilen doğrultuda etkili olmayabilir.",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "v doğrultusuna izdüşüm",
        "nodes": [
          "Ölçek: (u·v)/(v·v)",
          "Bu ölçeği v ile çarp",
          "Kalan bileşen v’ye diktir"
        ],
        "note": "v sıfırdan farklıdır; vektörel izdüşüm bir vektördür."
      }
    }
  },
  {
    "key": "v57-matematik-t04-q5",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Bir vektörün tek yöndeki payını bulmak",
    "text": "u=(4,2) vektörünün v=(1,1) doğrultusundaki vektörel izdüşümü (3,3) olur.",
    "blank": "(3,3)",
    "wrong": [
      "(6,6)",
      "(2,2)",
      "(4,0)"
    ],
    "explanation": "u·v=6 ve v·v=2; katsayı 3 bulunup v ile çarpılır.",
    "source": "https://openstax.org/books/calculus-volume-3/pages/2-3-the-dot-product",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-matematik-04",
      "title": "Vektörde skaler çarpım ve izdüşüm"
    },
    "lessonTitle": "Vektörde skaler çarpım ve izdüşüm",
    "feedGroupKey": "v57-matematik-t04-b",
    "feedHidden": true
  },
  {
    "key": "v57-fizik-t01-q1",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Yükler arasındaki uzaklık iki katına çıkarsa",
    "text": "Noktasal iki yük arasındaki uzaklık üç katına çıkarılıp yükler korunursa Coulomb kuvvetinin büyüklüğü dokuzda bire iner.",
    "blank": "dokuzda bire",
    "wrong": [
      "üçte bire",
      "üç katına",
      "dokuz katına"
    ],
    "explanation": "Kuvvet uzaklığın karesiyle ters orantılıdır: yeni oran 1/3² olur.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-01",
      "title": "Elektrostatikte kuvvet ve potansiyel"
    },
    "lessonTitle": "Elektrostatikte kuvvet ve potansiyel",
    "feedGroupKey": "v57-fizik-t01-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Yükler arasındaki uzaklık iki katına çıkarsa",
      "source": "https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law",
      "text": "İki yüklü küçük cismin arasını açmak, elektriksel etkiyi beklenenden hızlı azaltır. Noktasal yük modelinde Coulomb kuvvetinin büyüklüğü yüklerin çarpımıyla doğru, uzaklığın karesiyle ters orantılıdır.\n\nYükler sabitken uzaklığı iki katına çıkarmak kuvveti dörtte bire indirir. Yüklerden birini iki katına çıkarmak ise kuvveti iki katına çıkarır. İşaretler kuvvetin çekici mi itici mi olacağını belirler.\n\nBirden çok yük varsa her birinin kuvveti ayrı hesaplanıp vektörel olarak toplanır. Zıt yönlü etkiler büyüklük olarak çıkarılır; aynı doğrultuda olmayanlar doğrudan sayısal toplanamaz. Noktasal yaklaşımın uygun olmadığı geniş cisimlerde yük dağılımı ayrıca dikkate alınmalıdır. Oran sorularında sabiti yazmadan çarpanları izlemek çoğu zaman yeterlidir.",
      "intro": "İki yüklü küçük cismin arasını açmak, elektriksel etkiyi beklenenden hızlı azaltır.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Coulomb kuvvetinin ölçeği",
        "nodes": [
          "Yük çarpımı: |q₁q₂|",
          "Uzaklık etkisi: 1/r²",
          "Büyüklük: k|q₁q₂|/r²"
        ],
        "note": "Noktasal yükler için; işaretler çekme veya itmeyi belirler."
      }
    }
  },
  {
    "key": "v57-fizik-t01-q2",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Yükler arasındaki uzaklık iki katına çıkarsa",
    "text": "İki noktasal yükten biri iki, diğeri üç katına çıkarılırken uzaklık iki katına çıkarılırsa kuvvetin eskiye oranı 3/2 olur.",
    "blank": "3/2",
    "wrong": [
      "6",
      "2/3",
      "3/4"
    ],
    "explanation": "Yük çarpımı altı, uzaklığın karesi dört katına çıkar; oran 6/4 olur.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-01",
      "title": "Elektrostatikte kuvvet ve potansiyel"
    },
    "lessonTitle": "Elektrostatikte kuvvet ve potansiyel",
    "feedGroupKey": "v57-fizik-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-fizik-t01-q3",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Yükler arasındaki uzaklık iki katına çıkarsa",
    "text": "Doğu yönünde 12 N ve batı yönünde 5 N elektriksel kuvvet alan bir yükün net elektriksel kuvveti doğuya 7 N olur.",
    "blank": "doğuya 7 N",
    "wrong": [
      "batıya 7 N",
      "doğuya 17 N",
      "batıya 17 N"
    ],
    "explanation": "Aynı doğrultudaki zıt kuvvetlerin farkı, büyük kuvvetin yönündedir.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-01",
      "title": "Elektrostatikte kuvvet ve potansiyel"
    },
    "lessonTitle": "Elektrostatikte kuvvet ve potansiyel",
    "feedGroupKey": "v57-fizik-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-fizik-t01-q4",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Sıfır alan, sıfır potansiyel demek midir?",
    "text": "Eşit iki pozitif noktasal yükün orta noktasında elektrik alan sıfır olabilirken potansiyel pozitiftir.",
    "blank": "potansiyel pozitiftir",
    "wrong": [
      "potansiyel negatiftir",
      "potansiyel zorunlu sıfırdır",
      "alan zorunlu sonsuzdur"
    ],
    "explanation": "Sonsuzdaki sıfır referansıyla pozitif kaynak yüklerin potansiyelleri toplanır.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/7-3-calculations-of-electric-potential",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-01",
      "title": "Elektrostatikte kuvvet ve potansiyel"
    },
    "lessonTitle": "Elektrostatikte kuvvet ve potansiyel",
    "feedGroupKey": "v57-fizik-t01-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Sıfır alan, sıfır potansiyel demek midir?",
      "source": "https://openstax.org/books/university-physics-volume-2/pages/7-3-calculations-of-electric-potential",
      "text": "Elektrik alanın sıfır olduğu bir noktada potansiyel yine de sıfırdan farklı olabilir. Alan yönlü bir büyüklüktür; potansiyel ise seçilen sıfır düzeyine göre tanımlanan skaler bir büyüklüktür.\n\nEşit iki pozitif noktasal yükün tam ortasında alanlar zıt yönlü ve eşit büyüklükte olduğu için birbirini götürür. Potansiyellerin ikisi de pozitiftir ve toplanır; sonsuzdaki sıfır referansıyla toplam sıfır olmaz.\n\nEşit büyüklükte zıt yüklerin ortasında bu kez potansiyeller sıfırlanabilirken alanlar aynı yönde toplanır. Bu iki düzenek, alan ile potansiyeli ayırmak için iyi bir karşılaştırmadır. Potansiyel farkı birim yük başına enerji değişimini verir; tek bir noktadaki potansiyel değeri kuvvetin yönünü tek başına belirlemez.",
      "intro": "Elektrik alanın sıfır olduğu bir noktada potansiyel yine de sıfırdan farklı olabilir.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Orta noktada alan ve potansiyel",
        "nodes": [
          "Eşit +,+ yükler: E=0, V>0",
          "Eşit +,− yükler: V=0, E≠0",
          "Alan vektör, potansiyel skalerdir"
        ],
        "note": "Noktasal yükler için potansiyelin sıfır referansı sonsuzdadır."
      }
    }
  },
  {
    "key": "v57-fizik-t01-q5",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Sıfır alan, sıfır potansiyel demek midir?",
    "text": "Eşit büyüklükte zıt noktasal yüklerin orta noktasında, sonsuzdaki sıfır referansıyla potansiyel sıfır ve elektrik alan sıfırdan farklıdır.",
    "blank": "potansiyel sıfır ve elektrik alan sıfırdan farklıdır",
    "wrong": [
      "potansiyel ve elektrik alan sıfırdır",
      "potansiyel pozitif ve elektrik alan sıfırdır",
      "potansiyel negatif ve elektrik alan sıfırdır"
    ],
    "explanation": "Skaler potansiyeller birbirini götürür; alanlar pozitif yükten negatif yüke aynı yöndedir.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/7-3-calculations-of-electric-potential",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-01",
      "title": "Elektrostatikte kuvvet ve potansiyel"
    },
    "lessonTitle": "Elektrostatikte kuvvet ve potansiyel",
    "feedGroupKey": "v57-fizik-t01-b",
    "feedHidden": true
  },
  {
    "key": "v57-fizik-t02-q1",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Sürat sabitken ivme nasıl oluşur?",
    "text": "Yarıçapı 2 m olan çemberde 6 m/s sabit süratle dolanan cismin merkezcil ivmesi 18 m/s² olur.",
    "blank": "18 m/s²",
    "wrong": [
      "3 m/s²",
      "12 m/s²",
      "36 m/s²"
    ],
    "explanation": "a=v²/r=36/2 olarak hesaplanır.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/4-4-uniform-circular-motion",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-02",
      "title": "Çembersel harekette yön ve gerekli kuvvet"
    },
    "lessonTitle": "Çembersel harekette yön ve gerekli kuvvet",
    "feedGroupKey": "v57-fizik-t02-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Sürat sabitken ivme nasıl oluşur?",
      "source": "https://openstax.org/books/university-physics-volume-1/pages/4-4-uniform-circular-motion",
      "text": "Dönen bir cismin sürati sabit olsa da hızı sürekli değişir. Çünkü hızın yönü değişmektedir. Düzgün çembersel harekette bu değişimi merkeze yönelen ivme açıklar.\n\nMerkezcil ivmenin büyüklüğü v²/r bağıntısıyla bulunur. Aynı yarıçapta süratin iki katına çıkması ivmeyi dört katına çıkarır. Hız yörüngeye teğetken ivme yarıçap boyunca içeri yönelir; iki vektör o anda birbirine diktir.\n\nBir tur sonunda başlangıç noktasına dönülmesi, yolun sıfır olduğu anlamına gelmez. Bir turdaki yer değiştirme sıfır, alınan yol çevre kadardır. Ortalama hız ile ortalama sürati ayırmak bu nedenle önemlidir. Merkezcil ivme, süratin büyüklüğünü değiştirmek zorunda olmadan hareketin yönünü değiştirebilir.",
      "intro": "Dönen bir cismin sürati sabit olsa da hızı sürekli değişir.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "flow",
        "title": "Sürat sabit, yön değişiyor",
        "nodes": [
          "Hız yörüngeye teğet",
          "Hızın yönü sürekli değişir",
          "İvme merkeze: v²/r"
        ],
        "note": "Düzgün çembersel harekette hız ile ivme birbirine diktir."
      }
    }
  },
  {
    "key": "v57-fizik-t02-q2",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Sürat sabitken ivme nasıl oluşur?",
    "text": "Aynı yarıçaplı çemberde sürati iki katına çıkan cismin merkezcil ivmesi dört katına çıkar.",
    "blank": "dört katına",
    "wrong": [
      "iki katına",
      "yarısına",
      "sekiz katına"
    ],
    "explanation": "İvme süratin karesiyle orantılıdır.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/4-4-uniform-circular-motion",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-02",
      "title": "Çembersel harekette yön ve gerekli kuvvet"
    },
    "lessonTitle": "Çembersel harekette yön ve gerekli kuvvet",
    "feedGroupKey": "v57-fizik-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-fizik-t02-q3",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Sürat sabitken ivme nasıl oluşur?",
    "text": "Bir tam turu 8 saniyede tamamlayan cismin çemberin bir turundaki ortalama hız vektörü sıfırdır.",
    "blank": "sıfırdır",
    "wrong": [
      "teğet yönündedir",
      "merkez yönündedir",
      "süratine eşittir"
    ],
    "explanation": "Başlangıç ve bitiş konumları aynı olduğundan yer değiştirme ve ortalama hız sıfırdır.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/4-4-uniform-circular-motion",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-02",
      "title": "Çembersel harekette yön ve gerekli kuvvet"
    },
    "lessonTitle": "Çembersel harekette yön ve gerekli kuvvet",
    "feedGroupKey": "v57-fizik-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-fizik-t02-q4",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Merkezcil kuvvet yeni bir kuvvet türü değildir",
    "text": "Yatay sürtünmesiz masada ipe bağlı dönen cisim için merkezcil net kuvveti ip gerilmesi sağlar.",
    "blank": "ip gerilmesi",
    "wrong": [
      "ayrı bir merkezcil etkileşim",
      "ağırlığın yatay bileşeni",
      "yüzeyin sürtünmesi"
    ],
    "explanation": "Yatay düzlemde içe yönelik gerçek kuvvet gerilmedir.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/6-3-centripetal-force",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-02",
      "title": "Çembersel harekette yön ve gerekli kuvvet"
    },
    "lessonTitle": "Çembersel harekette yön ve gerekli kuvvet",
    "feedGroupKey": "v57-fizik-t02-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Merkezcil kuvvet yeni bir kuvvet türü değildir",
      "source": "https://openstax.org/books/university-physics-volume-1/pages/6-3-centripetal-force",
      "text": "Bir cismi çemberde tutan ayrı bir görünmez kuvvet aramak gerekmez. Merkezcil kuvvet sözü, mevcut kuvvetlerin merkeze yönelik bileşkesine verilen görev adını anlatır.\n\nYatay masada ipe bağlı cisimde bu görevi gerilme, düz yolda dönen araçta uygun koşullarda statik sürtünme üstlenebilir. Gerekli net iç kuvvet mv²/r kadardır; aynı hareket için kütle iki katına çıkarsa gereksinim de iki katına çıkar.\n\nBir kuvvet diyagramına hem ip gerilmesini hem de bunlardan bağımsız bir merkezcil kuvvet eklemek aynı etkiyi iki kez sayabilir. Önce gerçek etkileşimleri çiz, sonra radyal bileşenlerini topla. Gereken iç kuvvet sağlanmazsa cisim varsayılan yarıçap ve süratle çembersel hareketini sürdüremez; izlenen yol değişir.",
      "intro": "Bir cismi çemberde tutan ayrı bir görünmez kuvvet aramak gerekmez.",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Merkeze gereken net kuvvet",
        "nodes": [
          "Gerçek kuvvetleri belirle",
          "İçe yönelik bileşenleri topla",
          "Net radyal kuvvet: mv²/r"
        ],
        "note": "Merkezcil kuvvet, gerçek kuvvetlerin radyal bileşkesinin görev adıdır."
      }
    }
  },
  {
    "key": "v57-fizik-t02-q5",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Merkezcil kuvvet yeni bir kuvvet türü değildir",
    "text": "Kütlesi 3 kg olan bir cismin 2 m yarıçapta 4 m/s süratle dönmesi için gerekli içe yönelik net kuvvet 24 N olur.",
    "blank": "24 N",
    "wrong": [
      "12 N",
      "48 N",
      "6 N"
    ],
    "explanation": "F=mv²/r=3·16/2 bağıntısı kullanılır.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/6-3-centripetal-force",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-02",
      "title": "Çembersel harekette yön ve gerekli kuvvet"
    },
    "lessonTitle": "Çembersel harekette yön ve gerekli kuvvet",
    "feedGroupKey": "v57-fizik-t02-b",
    "feedHidden": true
  },
  {
    "key": "v57-fizik-t03-q1",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Salınımın uç noktasında cisim neden geri döner?",
    "text": "İdeal yay salınımında denge konumundan en uzaktaki noktada cismin sürati sıfır olur.",
    "blank": "sıfır",
    "wrong": [
      "en büyük",
      "sabit ve pozitif",
      "sonsuz"
    ],
    "explanation": "Uç noktada hareketin yönü değişmeden önce hız anlık olarak sıfırlanır.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-03",
      "title": "Salınımda konum, enerji ve dış etki"
    },
    "lessonTitle": "Salınımda konum, enerji ve dış etki",
    "feedGroupKey": "v57-fizik-t03-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Salınımın uç noktasında cisim neden geri döner?",
      "source": "https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion",
      "text": "Bir yaydaki cisim uç konumda bir an durur, ardından geri döner. Hızın sıfır olması net kuvvetin de sıfır olduğu anlamına gelmez; geri çağırıcı kuvvet burada en büyüktür.\n\nİdeal yay sisteminde ivme a=−ω²x bağıntısına uyar. İşaret, ivmenin denge konumuna yöneldiğini gösterir. Denge noktasında konum sıfır ve sürat en büyükken, uçlarda sürat sıfır ve ivmenin büyüklüğü en büyüktür.\n\nSürtünme yoksa kinetik ve yay potansiyel enerjileri birbirine dönüşür. Genliğin büyümesi toplam enerjiyi artırır; ideal doğrusal yayda periyot T=2π√(m/k) bağıntısına göre genlikten bağımsızdır. Bu sonucun büyük deformasyonda ya da doğrusal olmayan yaylarda otomatik olarak geçerli sayılmaması gerekir.",
      "intro": "Bir yaydaki cisim uç konumda bir an durur, ardından geri döner.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "İdeal yayda iki konum",
        "nodes": [
          "Dengede: sürat en büyük",
          "Uçlarda: sürat sıfır",
          "Toplam enerji: kA²/2"
        ],
        "note": "Sürtünmesiz doğrusal yayda uçlarda ivme büyüklüğü en büyüktür."
      }
    }
  },
  {
    "key": "v57-fizik-t03-q2",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Salınımın uç noktasında cisim neden geri döner?",
    "text": "İdeal doğrusal yayda k sabitken salınan kütle dört katına çıkarılırsa periyot iki katına çıkar.",
    "blank": "iki katına",
    "wrong": [
      "dört katına",
      "yarısına",
      "değişmeden"
    ],
    "explanation": "Periyot kütlenin kareköküyle orantılıdır.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-03",
      "title": "Salınımda konum, enerji ve dış etki"
    },
    "lessonTitle": "Salınımda konum, enerji ve dış etki",
    "feedGroupKey": "v57-fizik-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-fizik-t03-q3",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Salınımın uç noktasında cisim neden geri döner?",
    "text": "Sürtünmesiz yay sisteminde genlik iki katına çıkarılırsa toplam mekanik enerji dört katına çıkar.",
    "blank": "dört katına",
    "wrong": [
      "iki katına",
      "yarısına",
      "sekiz katına"
    ],
    "explanation": "Toplam enerji E=kA²/2 olduğundan genliğin karesiyle orantılıdır.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-03",
      "title": "Salınımda konum, enerji ve dış etki"
    },
    "lessonTitle": "Salınımda konum, enerji ve dış etki",
    "feedGroupKey": "v57-fizik-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-fizik-t03-q4",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Küçük tekrarlar büyük salınım üretebilir",
    "text": "Hafif sönümlü zorlanmış salınımda büyük genlikler, sürücü frekansı doğal frekansa yakınken beklenir.",
    "blank": "doğal frekansa yakınken",
    "wrong": [
      "daima sıfırken",
      "daima sonsuzken",
      "her frekansta eşitken"
    ],
    "explanation": "Rezonans tepesi hafif sönümde doğal frekansın yakınında ortaya çıkar.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-03",
      "title": "Salınımda konum, enerji ve dış etki"
    },
    "lessonTitle": "Salınımda konum, enerji ve dış etki",
    "feedGroupKey": "v57-fizik-t03-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Küçük tekrarlar büyük salınım üretebilir",
      "source": "https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations",
      "text": "Salıncağa doğru zamanda küçük itmeler yapmak neden işe yarar? Dış zorlayıcı etki uygun sıklıkta enerji aktarınca salınım belirgin biçimde büyüyebilir; rezonans bu davranışla ilişkilidir.\n\nZorlanmış salınımda uzun süreli yanıtın frekansı sürücünün frekansıdır. Genlik, sürücü ile sistemin doğal frekansının ilişkisine ve sönüme bağlıdır. Hafif sönümlü sistemlerde rezonans tepesi doğal frekansın yakınında görülür.\n\nSönüm enerjiyi çevreye aktararak tepkinin büyümesini sınırlar; güçlü sönüm rezonans tepesini azaltıp yayvanlaştırabilir. Aynı kuvvet genliği, farklı frekanslarda aynı hareket genliğini oluşturmaz. Rezonansı yalnız sesin yüksek çıkması olarak düşünmek yanıltıcıdır; mekanik yapılarda ve elektrik devrelerinde de ortak bir dinamik ilke olarak görülür.",
      "intro": "Salıncağa doğru zamanda küçük itmeler yapmak neden işe yarar?",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "flow",
        "title": "Zorlanmış salınım yanıtı",
        "nodes": [
          "Dış sürücü enerji aktarır",
          "Yakın frekansta büyük yanıt",
          "Sönüm genliği sınırlar"
        ],
        "note": "Hafif sönümde rezonans tepesi doğal frekansın yakınındadır."
      }
    }
  },
  {
    "key": "v57-fizik-t03-q5",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Küçük tekrarlar büyük salınım üretebilir",
    "text": "Dış sürücüsü 7 Hz olan sönümlü bir osilatörün geçici hareketi kaybolduktan sonraki zorlanmış yanıt frekansı yedi hertz olur.",
    "blank": "yedi hertz",
    "wrong": [
      "beş hertz",
      "on dört hertz",
      "üç buçuk hertz"
    ],
    "explanation": "Kararlı zorlanmış hareketin frekansını sürücü belirler; doğal frekans genlik ve faz yanıtını etkiler.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-03",
      "title": "Salınımda konum, enerji ve dış etki"
    },
    "lessonTitle": "Salınımda konum, enerji ve dış etki",
    "feedGroupKey": "v57-fizik-t03-b",
    "feedHidden": true
  },
  {
    "key": "v57-fizik-t04-q1",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Isı makinesi bütün ısıyı işe çevirebilir mi?",
    "text": "Sıcaklığı 600 K ve 300 K olan kaynaklar arasında çalışan Carnot makinesinin verimi yüzde 50 olur.",
    "blank": "yüzde 50",
    "wrong": [
      "yüzde 25",
      "yüzde 75",
      "yüzde 100"
    ],
    "explanation": "1−300/600=0,5 bulunur.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/4-5-the-carnot-cycle",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-04",
      "title": "Isı makinesinin sınırı ve entropi"
    },
    "lessonTitle": "Isı makinesinin sınırı ve entropi",
    "feedGroupKey": "v57-fizik-t04-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Isı makinesi bütün ısıyı işe çevirebilir mi?",
      "source": "https://openstax.org/books/university-physics-volume-2/pages/4-5-the-carnot-cycle",
      "text": "Bir ısı makinesinin aldığı enerjinin tamamı işe dönüşmez. Çevrimle çalışan makine sıcak kaynaktan ısı alır, bir bölümünü soğuk kaynağa verir ve aradaki fark kadar iş üretir.\n\nTersinir Carnot makinesinin üst verim sınırı 1−Tc/Th bağıntısıdır; sıcaklıklar mutlak ölçek olan Kelvin ile yazılır. Aynı iki kaynak arasında çalışan gerçek bir makine bu sınırı aşamaz.\n\nSıcak kaynağın derecesini Celsius ile ikiye katlamak verimi doğrudan belirlemez. Önce Kelvin dönüşümü yapılmalıdır. Soğuk kaynağın sıcaklığı düşürüldüğünde teorik üst sınır yükselir. Ancak bu bağıntı gerçek makinenin mutlaka o verimde çalıştığını söylemez; sürtünme ve tersinmez ısı geçişi gibi etkiler ayrıca kayıp yaratır.",
      "intro": "Bir ısı makinesinin aldığı enerjinin tamamı işe dönüşmez.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Carnot verim sınırı",
        "nodes": [
          "Th ve Tc: Kelvin cinsinden",
          "Üst sınır: 1−Tc/Th",
          "Gerçek makine sınırı aşamaz"
        ],
        "note": "Aynı iki ısı kaynağı arasında çalışan çevrimli makineler karşılaştırılır."
      }
    }
  },
  {
    "key": "v57-fizik-t04-q2",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Isı makinesi bütün ısıyı işe çevirebilir mi?",
    "text": "Çevrim başına 900 J ısı alıp 540 J ısı atan makinenin ürettiği iş 360 J olur.",
    "blank": "360 J",
    "wrong": [
      "540 J",
      "1440 J",
      "450 J"
    ],
    "explanation": "Bir çevrimde iç enerji değişimi sıfırdır; iş alınan ve atılan ısı farkıdır.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/4-5-the-carnot-cycle",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-04",
      "title": "Isı makinesinin sınırı ve entropi"
    },
    "lessonTitle": "Isı makinesinin sınırı ve entropi",
    "feedGroupKey": "v57-fizik-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-fizik-t04-q3",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Isı makinesi bütün ısıyı işe çevirebilir mi?",
    "text": "127 °C sıcak ve 27 °C soğuk kaynaklar için 273 eklenerek Kelvin dönüşümü yapıldığında Carnot verim sınırı yüzde 25 olur.",
    "blank": "yüzde 25",
    "wrong": [
      "yüzde 79",
      "yüzde 50",
      "yüzde 100"
    ],
    "explanation": "Sıcaklıklar 400 K ve 300 K; verim 1−300/400 olur.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/4-5-the-carnot-cycle",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-04",
      "title": "Isı makinesinin sınırı ve entropi"
    },
    "lessonTitle": "Isı makinesinin sınırı ve entropi",
    "feedGroupKey": "v57-fizik-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-fizik-t04-q4",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Enerji korunurken kullanılabilirlik azalabilir",
    "text": "300 K sıcaklıkta tersinir olarak 600 J ısı alan bir sistemin entropi değişimi +2 J/K olur.",
    "blank": "+2 J/K",
    "wrong": [
      "−2 J/K",
      "+0,5 J/K",
      "+180000 J/K"
    ],
    "explanation": "Sisteme giren Qrev pozitiftir; 600/300=2 bulunur.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/4-6-entropy",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-04",
      "title": "Isı makinesinin sınırı ve entropi"
    },
    "lessonTitle": "Isı makinesinin sınırı ve entropi",
    "feedGroupKey": "v57-fizik-t04-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Enerji korunurken kullanılabilirlik azalabilir",
      "source": "https://openstax.org/books/university-physics-volume-2/pages/4-6-entropy",
      "text": "Sıcak çay soğurken enerji kaybolmaz; çevreye yayılır. Yine de aynı enerjiyi bütünüyle işe çevirmek güçleşir. Entropi, süreçlerin yönünü ve enerjinin kullanılabilirliğini tartışmada önemli bir büyüklüktür.\n\nTersinir bir ısı aktarımında sabit mutlak sıcaklık için entropi değişimi ΔS=Qrev/T biçimindedir. Buradaki ısı sisteme giriyorsa pozitiftir. Birimi joule bölü Kelvin olarak yazılır.\n\nBir alt sistemin entropisi azalabilir; ikinci yasa için sistem ile çevrenin toplamına bakılır. Tersinir süreçte toplam değişim sıfır, tersinmez süreçte pozitiftir. Sıcak cisimden soğuk cisme kendiliğinden geçen aynı ısı, soğuk tarafta daha büyük entropi artışı üreterek toplamın pozitif olmasını sağlar.",
      "intro": "Sıcak çay soğurken enerji kaybolmaz; çevreye yayılır.",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Sıcaktan soğuğa ısı geçişi",
        "nodes": [
          "Sıcak kaynak: −Q/Th",
          "Soğuk kaynak: +Q/Tc",
          "Th>Tc ise toplam ΔS>0"
        ],
        "note": "Sabit sıcaklıklı kaynaklarda doğrudan Q ısısı aktarımı için."
      }
    }
  },
  {
    "key": "v57-fizik-t04-q5",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Enerji korunurken kullanılabilirlik azalabilir",
    "text": "600 K kaynaktan 300 K kaynağa doğrudan 120 J ısı geçerse iki kaynağın toplam entropi değişimi +0,2 J/K olur.",
    "blank": "+0,2 J/K",
    "wrong": [
      "0 J/K",
      "−0,2 J/K",
      "+0,6 J/K"
    ],
    "explanation": "Sıcak kaynağın değişimi −120/600, soğuğun +120/300; toplam +0,2 olur.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/4-6-entropy",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-fizik-04",
      "title": "Isı makinesinin sınırı ve entropi"
    },
    "lessonTitle": "Isı makinesinin sınırı ve entropi",
    "feedGroupKey": "v57-fizik-t04-b",
    "feedHidden": true
  },
  {
    "key": "v57-kimya-t01-q1",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Tepkime basamakları değişince toplam enerji",
    "text": "A→B için ΔH=−35 kJ ve B→C için ΔH=+12 kJ verilirse A→C değişimi −23 kJ olur.",
    "blank": "−23 kJ",
    "wrong": [
      "+23 kJ",
      "−47 kJ",
      "+47 kJ"
    ],
    "explanation": "Basamaklar aynı yönde toplanır: −35+12.",
    "source": "https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-01",
      "title": "Tepkime enerjisini farklı yollardan hesaplamak"
    },
    "lessonTitle": "Tepkime enerjisini farklı yollardan hesaplamak",
    "feedGroupKey": "v57-kimya-t01-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Tepkime basamakları değişince toplam enerji",
      "source": "https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy",
      "text": "Bir tepkimeyi tek adımda gerçekleştiremiyorsan enerji değişimini yine de bulabilirsin. Hess yasasında uygun tepkime denklemleri toplanır; bunlara karşılık gelen entalpi değişimleri de aynı biçimde toplanır.\n\nBir denklemi ters çevirmek entalpi değişiminin işaretini değiştirir. Katsayıları bir sayıyla çarpmak entalpi değerini de o sayıyla çarpmayı gerektirir. Ortak ara maddeler toplam denklemde karşılıklı olarak sadeleşir.\n\nBu yöntemin temeli entalpinin bir hâl fonksiyonu olmasıdır: aynı başlangıç ve bitiş hâlleri için toplam değişim izlenen yola bağlı değildir. Maddelerin katı, sıvı veya gaz hâllerini gözden kaçırmamak gerekir. Aynı kimyasal formül farklı fiziksel hâllerde bulunduğunda enerji hesabı da buna göre değişebilir.",
      "intro": "Bir tepkimeyi tek adımda gerçekleştiremiyorsan enerji değişimini yine de bulabilirsin.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Hess hesabı",
        "nodes": [
          "Ters çevir: ΔH işareti değişir",
          "Katsayıyı değiştir: ΔH da ölçeklenir",
          "Denklemleri ve ΔH değerlerini topla"
        ],
        "note": "Başlangıç ve bitiş hâlleri ile fiziksel hâller korunmalıdır."
      }
    }
  },
  {
    "key": "v57-kimya-t01-q2",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Tepkime basamakları değişince toplam enerji",
    "text": "Bir tepkimenin ΔH değeri −80 kJ ise ters tepkimenin iki katı için entalpi değişimi +160 kJ olur.",
    "blank": "+160 kJ",
    "wrong": [
      "−160 kJ",
      "+40 kJ",
      "−40 kJ"
    ],
    "explanation": "Ters çevirme işareti, ikiyle çarpma büyüklüğü değiştirir.",
    "source": "https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-01",
      "title": "Tepkime enerjisini farklı yollardan hesaplamak"
    },
    "lessonTitle": "Tepkime enerjisini farklı yollardan hesaplamak",
    "feedGroupKey": "v57-kimya-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-kimya-t01-q3",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Tepkime basamakları değişince toplam enerji",
    "text": "A→B için ΔH=+18 kJ ve A→C için ΔH=−27 kJ ise B→C tepkimesinin entalpisi −45 kJ olur.",
    "blank": "−45 kJ",
    "wrong": [
      "−9 kJ",
      "+45 kJ",
      "+9 kJ"
    ],
    "explanation": "B→A için −18 kJ alınır, A→C ile toplanır.",
    "source": "https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-01",
      "title": "Tepkime enerjisini farklı yollardan hesaplamak"
    },
    "lessonTitle": "Tepkime enerjisini farklı yollardan hesaplamak",
    "feedGroupKey": "v57-kimya-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-kimya-t01-q4",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Bağ kırmak mı enerji verir, bağ kurmak mı?",
    "text": "Ortalama bağ enerjileri yaklaşımında tepkime entalpisi, kırılan bağlar eksi oluşan bağlar enerji toplamıyla kestirilir.",
    "blank": "kırılan bağlar eksi oluşan bağlar",
    "wrong": [
      "oluşan bağlar eksi kırılan bağlar",
      "yalnız kırılan bağlar",
      "yalnız oluşan bağlar"
    ],
    "explanation": "Bağ kırma pozitif, bağ oluşturma negatif enerji katkısı verir.",
    "source": "https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-01",
      "title": "Tepkime enerjisini farklı yollardan hesaplamak"
    },
    "lessonTitle": "Tepkime enerjisini farklı yollardan hesaplamak",
    "feedGroupKey": "v57-kimya-t01-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Bağ kırmak mı enerji verir, bağ kurmak mı?",
      "source": "https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds",
      "text": "Yanma enerji veriyor diye bağ kırılmasının enerji verdiğini düşünmek kolaydır. Oysa bağları ayırmak enerji gerektirir; yeni bağların kurulması enerji açığa çıkarır. Tepkimenin net sonucu iki katkının farkıdır.\n\nGaz fazı için ortalama bağ enerjileri kullanıldığında yaklaşık entalpi, kırılan bağların enerji toplamından oluşan bağların enerji toplamı çıkarılarak bulunur. Ürün bağları daha çok enerji açığa çıkarıyorsa sonuç negatif olabilir.\n\nOrtalama bağ enerjileri belirli bir bağ türünün farklı moleküllerdeki değerlerini özetlediği için sonuç yaklaşık bir tahmindir. Hâl değişimleri ve ayrıntılı molekül çevresi hesabı etkileyebilir. Denklemdeki katsayılar kadar molekül ve her moleküldeki bağ sayısı da izlenmelidir; yalnız bağ türlerini saymak yeterli olmaz.",
      "intro": "Yanma enerji veriyor diye bağ kırılmasının enerji verdiğini düşünmek kolaydır.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Bağ enerjisi bütçesi",
        "nodes": [
          "Bağ kırma: enerji gerekir",
          "Bağ oluşumu: enerji açığa çıkar",
          "ΔH≈kırılan−oluşan bağ enerjileri"
        ],
        "note": "Ortalama gaz fazı bağ enerjileriyle sonuç yaklaşık hesaplanır."
      }
    }
  },
  {
    "key": "v57-kimya-t01-q5",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Bağ kırmak mı enerji verir, bağ kurmak mı?",
    "text": "Bir tepkimede bağları kırmak 620 kJ gerektiriyor ve yeni bağlar 790 kJ açığa çıkarıyorsa yaklaşık ΔH=−170 kJ olur.",
    "blank": "ΔH=−170 kJ",
    "wrong": [
      "ΔH=+170 kJ",
      "ΔH=−1410 kJ",
      "ΔH=+1410 kJ"
    ],
    "explanation": "Net entalpi 620−790 farkıdır.",
    "source": "https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-01",
      "title": "Tepkime enerjisini farklı yollardan hesaplamak"
    },
    "lessonTitle": "Tepkime enerjisini farklı yollardan hesaplamak",
    "feedGroupKey": "v57-kimya-t01-b",
    "feedHidden": true
  },
  {
    "key": "v57-kimya-t02-q1",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Aynı miktar çözünen, aynı donma noktası mı?",
    "text": "Donma noktası hesabında kullanılan molalite, çözünen molünün çözücünün kilogramına oranıdır.",
    "blank": "çözücünün kilogramına",
    "wrong": [
      "çözeltinin litresine",
      "çözünenin gramına",
      "kabın yüzey alanına"
    ],
    "explanation": "Molalite tanımı çözücü kütlesini esas alır.",
    "source": "https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-02",
      "title": "Çözeltide tanecik sayısının etkisi"
    },
    "lessonTitle": "Çözeltide tanecik sayısının etkisi",
    "feedGroupKey": "v57-kimya-t02-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Aynı miktar çözünen, aynı donma noktası mı?",
      "source": "https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties",
      "text": "Çözelti özelliklerini bazen taneciğin kimliği yerine sayısı belirler. Seyreltik ideal yaklaşımda uçucu olmayan çözünenin oluşturduğu donma noktası alçalması, çözeltideki etkin tanecik miktarıyla ilişkilidir.\n\nΔTf=iKf m bağıntısında m molaliteyi, Kf çözücüye ait sabiti, i ise etkin tanecik sayısını temsil eden van’t Hoff çarpanını gösterir. Molalite, çözeltinin litresine göre değil çözücünün kilogramına göre hesaplanır.\n\nİdeal tam ayrışma varsayımında bir mol NaCl yaklaşık iki mol iyon verirken bir mol glikoz ayrışmadan kalır. Gerçek iyonik çözeltilerde etkileşimler ideal değerden sapmaya yol açabilir. Aynı çözücü ve molalite karşılaştırılırken ayrışma varsayımını açık tutmak, ezberlenen sıralamadan daha güvenilir sonuç verir.",
      "intro": "Çözelti özelliklerini bazen taneciğin kimliği yerine sayısı belirler.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Donma noktasındaki alçalma",
        "nodes": [
          "Molalite: mol/kg çözücü",
          "Etkin çarpan: i",
          "ΔTf=iKf m"
        ],
        "note": "Seyreltik ideal yaklaşımda uçucu olmayan çözünen için."
      }
    }
  },
  {
    "key": "v57-kimya-t02-q2",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Aynı miktar çözünen, aynı donma noktası mı?",
    "text": "Kf=2 °C·kg/mol olan çözücüde i=1 ve m=0,3 mol/kg için donma noktası alçalması 0,6 °C olur.",
    "blank": "0,6 °C",
    "wrong": [
      "0,15 °C",
      "6 °C",
      "1,2 °C"
    ],
    "explanation": "ΔTf=iKf m=1·2·0,3 bulunur.",
    "source": "https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-02",
      "title": "Çözeltide tanecik sayısının etkisi"
    },
    "lessonTitle": "Çözeltide tanecik sayısının etkisi",
    "feedGroupKey": "v57-kimya-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-kimya-t02-q3",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Aynı miktar çözünen, aynı donma noktası mı?",
    "text": "Aynı çözücüde ideal tam ayrışma kabul edilirse 0,1 mol/kg CaCl₂ ile 0,3 mol/kg glikozun donma noktası alçalmaları eşit olur.",
    "blank": "eşit olur",
    "wrong": [
      "CaCl₂ için üç kat olur",
      "glikoz için üç kat olur",
      "ikisi de sıfır olur"
    ],
    "explanation": "CaCl₂ üç iyonla i·m=0,3, glikoz i=1 ile i·m=0,3 verir.",
    "source": "https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-02",
      "title": "Çözeltide tanecik sayısının etkisi"
    },
    "lessonTitle": "Çözeltide tanecik sayısının etkisi",
    "feedGroupKey": "v57-kimya-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-kimya-t02-q4",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Zardan su geçişini basınçla dengelemek",
    "text": "Seyreltik ideal çözeltide sıcaklık sabitken etkin tanecik molaritesini iki katına çıkarmak osmotik basıncı iki katına çıkarır.",
    "blank": "iki katına çıkarır",
    "wrong": [
      "dört katına çıkarır",
      "yarıya indirir",
      "değişmeden bırakır"
    ],
    "explanation": "π=iMRT bağıntısında diğer değişkenler sabittir.",
    "source": "https://openstax.org/books/chemistry-atoms-first-2e/pages/11-4-colligative-properties",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-02",
      "title": "Çözeltide tanecik sayısının etkisi"
    },
    "lessonTitle": "Çözeltide tanecik sayısının etkisi",
    "feedGroupKey": "v57-kimya-t02-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Zardan su geçişini basınçla dengelemek",
      "source": "https://openstax.org/books/chemistry-atoms-first-2e/pages/11-4-colligative-properties",
      "text": "Su, yarı geçirgen zarın iki tarafında farklı çözeltiler varsa yer değiştirebilir. Osmotik basınç, osmoz yönündeki net çözücü geçişini durdurmak için gerekli dış basınç farkını anlatır.\n\nSeyreltik ideal çözeltide π=iMRT bağıntısı kullanılır. Burada M molaritedir; donma noktası hesabındaki molaliteyle aynı büyüklük değildir. Sıcaklık Kelvin cinsinden alınır ve çözünenin zar tarafından tutulduğu varsayılır.\n\nAynı sıcaklıkta etkin tanecik derişimi iki katına çıkarsa osmotik basınç da yaklaşık iki katına çıkar. İki tarafta çözelti varsa basınç farkı etkin derişim farkına bağlıdır. Zar bütün tanecikleri aynı biçimde geçirmeyebilir; bu yüzden yalnız toplam madde miktarını bilmek biyolojik bir zarın davranışını açıklamaya yetmez.",
      "intro": "Su, yarı geçirgen zarın iki tarafında farklı çözeltiler varsa yer değiştirebilir.",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Osmotik basınç",
        "nodes": [
          "M: çözelti litresi başına mol",
          "T: mutlak sıcaklık",
          "π=iMRT"
        ],
        "note": "Seyreltik ideal çözeltide çözünenin zardan geçmediği varsayılır."
      }
    }
  },
  {
    "key": "v57-kimya-t02-q5",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Zardan su geçişini basınçla dengelemek",
    "text": "İdeal çözeltide M ve i sabitken sıcaklık 300 K değerinden 450 K değerine çıkarsa osmotik basıncın eskiye oranı 3/2 olur.",
    "blank": "3/2",
    "wrong": [
      "2/3",
      "3",
      "1/2"
    ],
    "explanation": "Osmotik basınç mutlak sıcaklıkla orantılıdır: 450/300.",
    "source": "https://openstax.org/books/chemistry-atoms-first-2e/pages/11-4-colligative-properties",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-02",
      "title": "Çözeltide tanecik sayısının etkisi"
    },
    "lessonTitle": "Çözeltide tanecik sayısının etkisi",
    "feedGroupKey": "v57-kimya-t02-b",
    "feedHidden": true
  },
  {
    "key": "v57-kimya-t03-q1",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Elektronlar aynı enerjili orbitallere nasıl yerleşir?",
    "text": "Bir p alt kabuğu en fazla altı elektron alabilir.",
    "blank": "altı",
    "wrong": [
      "iki",
      "dört",
      "on"
    ],
    "explanation": "Üç p orbitalinin her birinde en çok ikişer elektron bulunur.",
    "source": "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-03",
      "title": "Elektron yerleşimi ve iyonlaşma enerjisi"
    },
    "lessonTitle": "Elektron yerleşimi ve iyonlaşma enerjisi",
    "feedGroupKey": "v57-kimya-t03-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Elektronlar aynı enerjili orbitallere nasıl yerleşir?",
      "source": "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations",
      "text": "Bir alt kabuğun orbitalleri boşken elektronlar hemen eşleşmez. Temel hâl yerleşiminde Hund kuralı, eş enerjili orbitallerin önce paralel spinli tek elektronlarla dolmasını anlatır.\n\nPauli dışarlama ilkesine göre bir orbitalde en fazla iki elektron bulunabilir ve bunların spinleri zıt olmalıdır. Bir p alt kabuğu üç orbital içerdiğinden toplam kapasitesi altı elektrondur.\n\nÖrneğin p³ yerleşiminde üç orbitalin her birinde bir elektron vardır; p⁴ durumunda bunlardan biri eşleşir. Kutu diyagramı çizmek, yalnız üst indisle yazılmış dizilimden görülmeyen eşleşmemiş elektron sayısını ortaya çıkarır. Uyarılmış hâller ile temel hâl kuralları aynı soru içinde karıştırılmamalı; hangi hâlin istendiği dikkatle okunmalıdır.",
      "intro": "Bir alt kabuğun orbitalleri boşken elektronlar hemen eşleşmez.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Elektronları yerleştirmek",
        "nodes": [
          "Pauli: orbitalde en çok iki",
          "Aynı orbital: zıt spinler",
          "Hund: eş orbitaller önce tek dolar"
        ],
        "note": "Temel hâlde eş enerjili orbitallerin tek elektronları paralel spinlidir."
      }
    }
  },
  {
    "key": "v57-kimya-t03-q2",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Elektronlar aynı enerjili orbitallere nasıl yerleşir?",
    "text": "Temel hâlde p³ yerleşiminin eşleşmemiş elektron sayısı üç olur.",
    "blank": "üç",
    "wrong": [
      "bir",
      "iki",
      "sıfır"
    ],
    "explanation": "Hund kuralıyla üç orbital önce tek tek dolar.",
    "source": "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-03",
      "title": "Elektron yerleşimi ve iyonlaşma enerjisi"
    },
    "lessonTitle": "Elektron yerleşimi ve iyonlaşma enerjisi",
    "feedGroupKey": "v57-kimya-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-kimya-t03-q3",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Elektronlar aynı enerjili orbitallere nasıl yerleşir?",
    "text": "Temel hâlde p⁴ yerleşiminde eşleşmemiş elektron sayısı iki olur.",
    "blank": "iki",
    "wrong": [
      "dört",
      "bir",
      "sıfır"
    ],
    "explanation": "Üç tekli yerleşimden sonra dördüncü elektron bir orbitalde eşleşir; iki tekli kalır.",
    "source": "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-03",
      "title": "Elektron yerleşimi ve iyonlaşma enerjisi"
    },
    "lessonTitle": "Elektron yerleşimi ve iyonlaşma enerjisi",
    "feedGroupKey": "v57-kimya-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-kimya-t03-q4",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Bir periyotta enerji her adımda artar mı?",
    "text": "Birinci iyonlaşma enerjisi tanımlanırken elektron gaz hâlindeki atomdan uzaklaştırılır.",
    "blank": "gaz hâlindeki",
    "wrong": [
      "sıvı hâlindeki",
      "katı hâlindeki",
      "çözünmüş iyon hâlindeki"
    ],
    "explanation": "Standart atomik iyonlaşma enerjisi gaz atomu için tanımlanır.",
    "source": "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-03",
      "title": "Elektron yerleşimi ve iyonlaşma enerjisi"
    },
    "lessonTitle": "Elektron yerleşimi ve iyonlaşma enerjisi",
    "feedGroupKey": "v57-kimya-t03-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir periyotta enerji her adımda artar mı?",
      "source": "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties",
      "text": "Periyodik eğilimler güçlü rehberlerdir; fakat her komşu element için kusursuz bir merdiven oluşturmaz. Birinci iyonlaşma enerjisi, gaz hâlindeki temel durum atomundan elektron koparmanın gerektirdiği enerjidir.\n\nPeriyot boyunca genel artışın yanında alt kabuk enerjisi ve elektron eşleşmesi nedeniyle yerel sapmalar görülür. Berilyumdan bora geçişte kopan elektron farklı alt kabuktadır; azottan oksijene geçişte ise eşleşme etkisi önem kazanır.\n\nAynı atomdan ardışık elektronlar uzaklaştırıldığında büyük sıçrama, daha içteki kararlı elektron düzenine ulaşıldığını gösterebilir. Bu bilgi ana grup elementlerinin değerlik elektronlarını yorumlamada kullanılır. Ancak iyonlaşma enerjisi ile elektron ilgisi farklı süreçlerdir; birine ait işaret ve tanımı diğerine aktarmamak gerekir.",
      "intro": "Periyodik eğilimler güçlü rehberlerdir; fakat her komşu element için kusursuz bir merdiven oluşturmaz.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "steps",
        "title": "İyonlaşma enerjisini okumak",
        "nodes": [
          "Gaz hâlinde temel durum atomu",
          "Bir elektron uzaklaştırılır",
          "Ardışık koparmalarda sıçrama olabilir"
        ],
        "note": "Büyük sıçrama, iç kabuktan elektron koparılmaya başlandığını gösterebilir."
      }
    }
  },
  {
    "key": "v57-kimya-t03-q5",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Bir periyotta enerji her adımda artar mı?",
    "text": "Ana grup atomunun ardışık iyonlaşma enerjilerinde büyük sıçrama üçüncü elektron koparılırken görülüyorsa değerlik elektron sayısı iki olarak yorumlanır.",
    "blank": "iki",
    "wrong": [
      "bir",
      "üç",
      "dört"
    ],
    "explanation": "İlk iki elektron çıkarıldıktan sonra üçüncü elektron iç kabuktan koparılır; gereken enerji belirgin artar.",
    "source": "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-03",
      "title": "Elektron yerleşimi ve iyonlaşma enerjisi"
    },
    "lessonTitle": "Elektron yerleşimi ve iyonlaşma enerjisi",
    "feedGroupKey": "v57-kimya-t03-b",
    "feedHidden": true
  },
  {
    "key": "v57-kimya-t04-q1",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Aynı karbonil, iki farklı organik sınıf",
    "text": "Karbonil karbonuna en az bir hidrojen bağlı olan aldehit grubunun genel gösterimi R−CHO biçimindedir.",
    "blank": "R−CHO",
    "wrong": [
      "R−CO−R",
      "R−O−R",
      "R−OH"
    ],
    "explanation": "Aldehitte C=O karbonuna doğrudan hidrojen bağlıdır.",
    "source": "https://openstax.org/books/chemistry-atoms-first-2e/pages/21-3-aldehydes-ketones-carboxylic-acids-and-esters",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-04",
      "title": "Karbonil gruplarını ve ester tepkimesini ayırmak"
    },
    "lessonTitle": "Karbonil gruplarını ve ester tepkimesini ayırmak",
    "feedGroupKey": "v57-kimya-t04-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Aynı karbonil, iki farklı organik sınıf",
      "source": "https://openstax.org/books/chemistry-atoms-first-2e/pages/21-3-aldehydes-ketones-carboxylic-acids-and-esters",
      "text": "Bir molekülde C=O görmek, onu hemen keton yapmaz. Karbonil karbonunun hangi atomlara bağlı olduğu, aldehit ile keton gibi organik sınıfları birbirinden ayırır.\n\nAldehitte karbonil karbonuna en az bir hidrojen bağlıdır; genel gösterim R−CHO biçimindedir. Ketonda aynı karbon iki karbon grubuna bağlanır. Bu yapısal fark, adlandırmanın yanı sıra yükseltgenme davranışını da etkiler.\n\nEtanal ile propanonu karşılaştırırken molekülün toplam oksijen sayısı tek başına yeterli olmaz. Önce karbonili işaretle, ardından komşularına bak. Karboksilik asit ve esterde de karbonil bulunur; fakat karbonile bağlı ek oksijen onları başka sınıfa yerleştirir. Fonksiyonel grup belirleme, yalnız formül ezberinden daha fazla yapısal bilgi gerektirir.",
      "intro": "Bir molekülde C=O görmek, onu hemen keton yapmaz.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Karbonile bağlı komşular",
        "nodes": [
          "Aldehit: en az bir H bağlı",
          "Keton: iki karbon grubu bağlı",
          "Ester: karbonile tek bağlı O da var"
        ],
        "note": "Sınıfı belirlemek için karbonil karbonunun doğrudan komşuları incelenir."
      }
    }
  },
  {
    "key": "v57-kimya-t04-q2",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Aynı karbonil, iki farklı organik sınıf",
    "text": "CH₃COCH₃ molekülü karbonil karbonunun iki karbon grubuna bağlanması nedeniyle keton sınıfındadır.",
    "blank": "keton",
    "wrong": [
      "aldehit",
      "ester",
      "alkol"
    ],
    "explanation": "Ortadaki karbonil karbonunun iki yanında metil grubu bulunur.",
    "source": "https://openstax.org/books/chemistry-atoms-first-2e/pages/21-3-aldehydes-ketones-carboxylic-acids-and-esters",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-04",
      "title": "Karbonil gruplarını ve ester tepkimesini ayırmak"
    },
    "lessonTitle": "Karbonil gruplarını ve ester tepkimesini ayırmak",
    "feedGroupKey": "v57-kimya-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-kimya-t04-q3",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Aynı karbonil, iki farklı organik sınıf",
    "text": "CH₃COOCH₃ molekülünde karbonile bağlı tek bağ yapan oksijen bulunması, bileşiği ester sınıfına yerleştirir.",
    "blank": "ester",
    "wrong": [
      "keton",
      "eter",
      "aldehit"
    ],
    "explanation": "R−COO−R yapısı esterin ayırt edici bağlantısını taşır; yalnız karbonil içermek keton demek değildir.",
    "source": "https://openstax.org/books/chemistry-atoms-first-2e/pages/21-3-aldehydes-ketones-carboxylic-acids-and-esters",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-04",
      "title": "Karbonil gruplarını ve ester tepkimesini ayırmak"
    },
    "lessonTitle": "Karbonil gruplarını ve ester tepkimesini ayırmak",
    "feedGroupKey": "v57-kimya-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-kimya-t04-q4",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Ester bağı suyla açıldığında",
    "text": "Etil etanoatın asit katalizli hidrolizinde oluşan alkol etanol olur.",
    "blank": "etanol",
    "wrong": [
      "metanol",
      "propanol",
      "etandiol"
    ],
    "explanation": "Esterin oksijenine bağlı etil grubu alkol ürününde korunur.",
    "source": "https://openstax.org/books/organic-chemistry/pages/21-6-chemistry-of-esters",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-04",
      "title": "Karbonil gruplarını ve ester tepkimesini ayırmak"
    },
    "lessonTitle": "Karbonil gruplarını ve ester tepkimesini ayırmak",
    "feedGroupKey": "v57-kimya-t04-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Ester bağı suyla açıldığında",
      "source": "https://openstax.org/books/organic-chemistry/pages/21-6-chemistry-of-esters",
      "text": "Bir esterin suyla tepkimesi, molekülün iki tarafının izini sürmek için iyi bir örnektir. Asit katalizli hidrolizde ester, karboksilik asit ve alkol ürünlerine dönüşebilir.\n\nKarbonili taşıyan bölüm asit tarafını, tek bağlı oksijenin ötesindeki karbon grubu alkol tarafını belirler. Etil etanoatın hidrolizinde bu nedenle etanoik asit ile etanol beklenir. Atomların hangi ürüne gittiği yapıdan okunur.\n\nAsit katalizli süreç tersinirdir; suyun fazlalığı dengeyi hidroliz yönüne kaydırabilir. Bazik hidrolizde ise ürün karboksilat tuzudur; asit elde etmek için sonradan asitleştirme gerekir. İki ortamın ürünlerini aynıymış gibi yazmak önemli bir ayrıntıyı kaybettirir. Tepkime koşulları, organik sorularda formül kadar belirleyicidir.",
      "intro": "Bir esterin suyla tepkimesi, molekülün iki tarafının izini sürmek için iyi bir örnektir.",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Ester hidrolizinde ortam",
        "nodes": [
          "Asitte: asit ve alkol",
          "Bazda: karboksilat ve alkol",
          "Asitleştirme: serbest asit"
        ],
        "note": "Asit katalizli hidroliz tersinirdir; ürünün biçimi koşullara bağlıdır."
      }
    }
  },
  {
    "key": "v57-kimya-t04-q5",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Ester bağı suyla açıldığında",
    "text": "Bir esterin bazik hidrolizinde, asitleştirme yapılmadan önce karboksilik ürün karboksilat tuzu hâlindedir.",
    "blank": "karboksilat tuzu",
    "wrong": [
      "aldehit",
      "serbest karboksilik asit",
      "keton"
    ],
    "explanation": "Bazik ortamda oluşan asit deprotonlanmış karboksilat biçiminde kalır.",
    "source": "https://openstax.org/books/organic-chemistry/pages/21-6-chemistry-of-esters",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-kimya-04",
      "title": "Karbonil gruplarını ve ester tepkimesini ayırmak"
    },
    "lessonTitle": "Karbonil gruplarını ve ester tepkimesini ayırmak",
    "feedGroupKey": "v57-kimya-t04-b",
    "feedHidden": true
  },
  {
    "key": "v57-biyoloji-t01-q1",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Çekinik fenotipten alel sıklığına geçmek",
    "text": "Hardy–Weinberg dengesindeki iki alelli lokusta çekinik homozigot sıklığı 0,09 ise çekinik alel sıklığı 0,3 olur.",
    "blank": "0,3",
    "wrong": [
      "0,09",
      "0,6",
      "0,7"
    ],
    "explanation": "q²=0,09 eşitliğinin uygun kökü q=0,3 verir.",
    "source": "https://openstax.org/books/biology-2e/pages/19-1-population-evolution",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-01",
      "title": "Popülasyon genetiğinde model ve rastlantı"
    },
    "lessonTitle": "Popülasyon genetiğinde model ve rastlantı",
    "feedGroupKey": "v57-biyoloji-t01-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Çekinik fenotipten alel sıklığına geçmek",
      "source": "https://openstax.org/books/biology-2e/pages/19-1-population-evolution",
      "text": "Bir toplulukta çekinik özelliği gösterenlerin oranı, çekinik alelin oranıyla aynı değildir. Hardy–Weinberg modelinde iki alelli bir lokus için çekinik homozigotların sıklığı q² olarak yazılır.\n\nDenge varsayımları altında alel sıklıkları p+q=1, genotip sıklıkları p²+2pq+q²=1 eşitliklerine uyar. Heterozigotların sıklığı 2pq olduğundan önce q² değerinden q bulunmalı, ardından p hesaplanmalıdır.\n\nModel çok büyük popülasyon, rastgele çiftleşme ve ilgili lokusta seçilim, göç ile mutasyonun yokluğu gibi koşullara dayanır. Bu koşullar sağlanmıyorsa aynı hesap gözlemden zorunlu olarak çıkmaz. Modelin amacı bütün popülasyonları değişmez ilan etmek değil, değişimi karşılaştıracak açık bir başlangıç düzeni kurmaktır.",
      "intro": "Bir toplulukta çekinik özelliği gösterenlerin oranı, çekinik alelin oranıyla aynı değildir.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Dengedeki genotip sıklıkları",
        "nodes": [
          "Alel sıklıkları: p+q=1",
          "Genotipler: p², 2pq, q²",
          "Çekinik fenotipten q² okunur"
        ],
        "note": "İki alelli lokus ve Hardy–Weinberg varsayımları altında kullanılır."
      }
    }
  },
  {
    "key": "v57-biyoloji-t01-q2",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Çekinik fenotipten alel sıklığına geçmek",
    "text": "Hardy–Weinberg dengesinde p=0,8 ve q=0,2 ise heterozigotların sıklığı 0,32 olur.",
    "blank": "0,32",
    "wrong": [
      "0,16",
      "0,64",
      "0,04"
    ],
    "explanation": "Heterozigot sıklığı 2pq=2·0,8·0,2 olarak bulunur.",
    "source": "https://openstax.org/books/biology-2e/pages/19-1-population-evolution",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-01",
      "title": "Popülasyon genetiğinde model ve rastlantı"
    },
    "lessonTitle": "Popülasyon genetiğinde model ve rastlantı",
    "feedGroupKey": "v57-biyoloji-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-biyoloji-t01-q3",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Çekinik fenotipten alel sıklığına geçmek",
    "text": "Dengedeki iki alelli lokusta çekinik fenotip sıklığı 0,16 ise baskın homozigot sıklığı 0,36 olur.",
    "blank": "0,36",
    "wrong": [
      "0,4",
      "0,48",
      "0,84"
    ],
    "explanation": "q=0,4, p=0,6; baskın homozigot sıklığı p²=0,36 olur.",
    "source": "https://openstax.org/books/biology-2e/pages/19-1-population-evolution",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-01",
      "title": "Popülasyon genetiğinde model ve rastlantı"
    },
    "lessonTitle": "Popülasyon genetiğinde model ve rastlantı",
    "feedGroupKey": "v57-biyoloji-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-biyoloji-t01-q4",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Uyum avantajı olmadan alel sıklığı değişebilir",
    "text": "Az sayıda bireyin yeni bir adada kurduğu popülasyonda alel sıklıklarının kaynak popülasyondan rastlantıyla farklılaşması kurucu etkisi olarak adlandırılır.",
    "blank": "kurucu etkisi",
    "wrong": [
      "yönlendirici seçilim",
      "gen akışı",
      "yapay seçilim"
    ],
    "explanation": "Yeni popülasyonun sınırlı sayıdaki kurucuları gen havuzunun rastlantısal örneğidir.",
    "source": "https://openstax.org/books/biology-2e/pages/19-2-population-genetics",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-01",
      "title": "Popülasyon genetiğinde model ve rastlantı"
    },
    "lessonTitle": "Popülasyon genetiğinde model ve rastlantı",
    "feedGroupKey": "v57-biyoloji-t01-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Uyum avantajı olmadan alel sıklığı değişebilir",
      "source": "https://openstax.org/books/biology-2e/pages/19-2-population-genetics",
      "text": "Bir alelin yaygınlaşması, onun mutlaka yararlı olduğunu göstermez. Genetik sürüklenmede alel sıklıkları, nesillerin oluşumundaki rastlantısal örnekleme yüzünden değişir; etki küçük popülasyonlarda daha belirgin olabilir.\n\nBir felaketten sağ kalan küçük grubun gen havuzu başlangıç popülasyonunu tam temsil etmeyebilir; bu darboğaz etkisidir. Az sayıda bireyin yeni bir bölgeye yerleşmesiyle oluşan farklılık ise kurucu etkisi olarak adlandırılır.\n\nHer iki durumda da bazı aleller rastlantıyla kaybolabilir veya yaygınlaşabilir. Seçilimden ayrım yapmak için alelin üreme başarısına etkisi ile yalnız şansa bağlı değişimi ayrı düşünmek gerekir. Küçük bir örneklemde görülen yüksek sıklık, bütün tür için aynı sıklığın bulunduğunu kanıtlamaz; örneklemin nasıl oluştuğu sonuca etki eder.",
      "intro": "Bir alelin yaygınlaşması, onun mutlaka yararlı olduğunu göstermez.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Rastlantıyla değişen gen havuzu",
        "nodes": [
          "Küçük popülasyonda güçlü etki",
          "Darboğaz: az sayıda sağ kalan",
          "Kurucu: az sayıda yerleşen"
        ],
        "note": "Alel sıklığındaki artış tek başına uyum üstünlüğü kanıtı değildir."
      }
    }
  },
  {
    "key": "v57-biyoloji-t01-q5",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Uyum avantajı olmadan alel sıklığı değişebilir",
    "text": "Bir fırtınada sağ kalma olasılığı genotipten bağımsızken küçük popülasyonda bir alelin kaybolması, tek başına uyum üstünlüğünü kanıtlamaz.",
    "blank": "uyum üstünlüğünü kanıtlamaz",
    "wrong": [
      "alelin zararlı olduğunu kanıtlar",
      "doğal seçilimi zorunlu kanıtlar",
      "mutasyon hızının arttığını kanıtlar"
    ],
    "explanation": "Genotipten bağımsız rastlantısal sağ kalma, sürüklenme ve darboğazla alel kaybına yol açabilir.",
    "source": "https://openstax.org/books/biology-2e/pages/19-2-population-genetics",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-01",
      "title": "Popülasyon genetiğinde model ve rastlantı"
    },
    "lessonTitle": "Popülasyon genetiğinde model ve rastlantı",
    "feedGroupKey": "v57-biyoloji-t01-b",
    "feedHidden": true
  },
  {
    "key": "v57-biyoloji-t02-q1",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Yangın sonrası başlangıç gerçekten sıfır mı?",
    "text": "Toprağın henüz bulunmadığı yeni lav yüzeyinde başlayan topluluk kuruluşu birincil süksesyon örneğidir.",
    "blank": "birincil süksesyon",
    "wrong": [
      "ikincil süksesyon",
      "mevsimsel topluluk değişimi",
      "rekabetçi dışlanma"
    ],
    "explanation": "Başlangıçta toprağın yokluğu birincil süksesyonu ayırt eder.",
    "source": "https://openstax.org/books/biology-2e/pages/45-6-community-ecology",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-02",
      "title": "Topluluklarda yeniden kuruluş ve kaynak paylaşımı"
    },
    "lessonTitle": "Topluluklarda yeniden kuruluş ve kaynak paylaşımı",
    "feedGroupKey": "v57-biyoloji-t02-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Yangın sonrası başlangıç gerçekten sıfır mı?",
      "source": "https://openstax.org/books/biology-2e/pages/45-6-community-ecology",
      "text": "Çıplak kaya ile yangın geçirmiş orman aynı başlangıç çizgisinde değildir. Ekolojik süksesyonda toprağın bulunup bulunmaması, türlerin alana yerleşmesini ve topluluğun değişim hızını etkiler.\n\nBirincil süksesyon, başlangıçta toprak oluşmamış yüzeylerde görülür. İkincil süksesyonda önceki topluluk zarar görmüş olsa da toprak ve bazı canlı kalıntıları korunabilir. Bu miras, yeniden kuruluşu kolaylaştırabilir.\n\nHer alanın mutlaka tek ve değişmez bir son topluluğa ulaşacağını varsaymak doğru değildir; iklim, bozulmalar ve tür etkileşimleri farklı yollar oluşturabilir. Bir olayın adını ezberlemek yerine geriye hangi yapıların kaldığını incele. Volkanik yeni yüzey ile terk edilmiş tarım alanını ayıran temel ipucu, çoğu zaman toprağın varlığıdır.",
      "intro": "Çıplak kaya ile yangın geçirmiş orman aynı başlangıç çizgisinde değildir.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Süksesyonda başlangıç mirası",
        "nodes": [
          "Birincil: başlangıçta toprak yok",
          "İkincil: toprak korunabilir",
          "Kalan yapılar kuruluşu etkiler"
        ],
        "note": "Her alanın tek ve değişmez bir son topluluğa ulaşması zorunlu değildir."
      }
    }
  },
  {
    "key": "v57-biyoloji-t02-q2",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Yangın sonrası başlangıç gerçekten sıfır mı?",
    "text": "Yangın sonrasında toprağı korunmuş bir orman alanının yeniden bitkilenmesi ikincil süksesyon olarak değerlendirilir.",
    "blank": "ikincil süksesyon",
    "wrong": [
      "birincil süksesyon",
      "genetik sürüklenme",
      "mevsimsel göç"
    ],
    "explanation": "Önceki topluluğun toprağı ve biyolojik kalıntıları alanda kalmıştır.",
    "source": "https://openstax.org/books/biology-2e/pages/45-6-community-ecology",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-02",
      "title": "Topluluklarda yeniden kuruluş ve kaynak paylaşımı"
    },
    "lessonTitle": "Topluluklarda yeniden kuruluş ve kaynak paylaşımı",
    "feedGroupKey": "v57-biyoloji-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-biyoloji-t02-q3",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Yangın sonrası başlangıç gerçekten sıfır mı?",
    "text": "Yeni kaya yüzeyiyle terk edilmiş tarlanın süksesyonunu ayırırken en doğrudan başlangıç değişkeni toprağın varlığı olur.",
    "blank": "toprağın varlığı",
    "wrong": [
      "ilk yerleşen türün rengi",
      "alanın büyüklüğü tek başına",
      "gözlenen birey sayısı tek başına"
    ],
    "explanation": "Birincil ve ikincil ayrımı alanın korunmuş toprak mirasına dayanır.",
    "source": "https://openstax.org/books/biology-2e/pages/45-6-community-ecology",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-02",
      "title": "Topluluklarda yeniden kuruluş ve kaynak paylaşımı"
    },
    "lessonTitle": "Topluluklarda yeniden kuruluş ve kaynak paylaşımı",
    "feedGroupKey": "v57-biyoloji-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-biyoloji-t02-q4",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Birlikte yaşayan türler aynı kaynağı nasıl paylaşır?",
    "text": "İki türün aynı böcek grubunu günün farklı saatlerinde tüketerek rekabeti azaltması zamansal kaynak paylaşımı örneğidir.",
    "blank": "zamansal kaynak paylaşımı",
    "wrong": [
      "karşılıklı avcılık",
      "zamansal gen akışı",
      "zorunlu mutualizm"
    ],
    "explanation": "Kaynak kullanımı farklı zaman dilimlerine ayrılmıştır.",
    "source": "https://openstax.org/books/biology/pages/45-6-community-ecology",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-02",
      "title": "Topluluklarda yeniden kuruluş ve kaynak paylaşımı"
    },
    "lessonTitle": "Topluluklarda yeniden kuruluş ve kaynak paylaşımı",
    "feedGroupKey": "v57-biyoloji-t02-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Birlikte yaşayan türler aynı kaynağı nasıl paylaşır?",
      "source": "https://openstax.org/books/biology/pages/45-6-community-ecology",
      "text": "Aynı ağaçta yaşayan iki kuş türü neden hemen birbirini dışlamaz? Yaşadıkları yerin ortak olması, bütün kaynakları aynı biçimde kullandıkları anlamına gelmez; ekolojik niş daha kapsamlıdır.\n\nRekabetçi dışlanma ilkesi, aynı sınırlayıcı kaynakları aynı biçimde kullanan türlerin değişmeyen koşullarda uzun süre birlikte kalmasının güçlüğünü açıklar. Kaynakların yer, zaman veya tür bakımından paylaşılması doğrudan rekabeti azaltabilir.\n\nBiri ağacın dış dallarında, diğeri gövde yakınında besleniyorsa farklı mikroalanlar kullanılabilir. Rekabetin varlığı, iki türün bütün koşullarda birinin yok olacağını göstermez. Birlikte yetiştirme deneyi yorumlanırken ortamın sabitliği, kaynak kısıtı ve türlerin ayrı koşullardaki büyümesi de kontrol edilmelidir; yalnız ortak habitat bilgisi yeterli değildir.",
      "intro": "Aynı ağaçta yaşayan iki kuş türü neden hemen birbirini dışlamaz?",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Kaynak paylaşımının yolları",
        "nodes": [
          "Farklı besinleri kullanmak",
          "Farklı mikroalanlarda beslenmek",
          "Farklı saatlerde beslenmek"
        ],
        "note": "Kaynak kullanımındaki ayrışma doğrudan türler arası rekabeti azaltabilir."
      }
    }
  },
  {
    "key": "v57-biyoloji-t02-q5",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Birlikte yaşayan türler aynı kaynağı nasıl paylaşır?",
    "text": "Aynı ortamda bir türün uzaklaştırılması diğerinin kullandığı beslenme alanını genişletiyorsa önceki daralmaya rekabet katkıda bulunmuş olabilir.",
    "blank": "rekabet",
    "wrong": [
      "kommensalizm",
      "rastlantısal alel kaybı",
      "zorunlu parazitlik"
    ],
    "explanation": "Rakibin yokluğunda alan kullanımının genişlemesi gerçekleşen nişin rekabetle sınırlanmasına uygundur.",
    "source": "https://openstax.org/books/biology/pages/45-6-community-ecology",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-02",
      "title": "Topluluklarda yeniden kuruluş ve kaynak paylaşımı"
    },
    "lessonTitle": "Topluluklarda yeniden kuruluş ve kaynak paylaşımı",
    "feedGroupKey": "v57-biyoloji-t02-b",
    "feedHidden": true
  },
  {
    "key": "v57-biyoloji-t03-q1",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Hücre döngüsü neden kontrol noktalarında durur?",
    "text": "DNA eşlenmesinin tamamlanıp tamamlanmadığını mitoz öncesinde denetleyen aşama G2 kontrol noktasıyla ilişkilidir.",
    "blank": "G2",
    "wrong": [
      "G1",
      "M",
      "G0"
    ],
    "explanation": "G2, S aşamasından sonra mitoz öncesindeki denetimdir.",
    "source": "https://openstax.org/books/biology-2e/pages/10-3-control-of-the-cell-cycle",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-03",
      "title": "Hücre çoğalmasında denetim ve düzenli ölüm"
    },
    "lessonTitle": "Hücre çoğalmasında denetim ve düzenli ölüm",
    "feedGroupKey": "v57-biyoloji-t03-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Hücre döngüsü neden kontrol noktalarında durur?",
      "source": "https://openstax.org/books/biology-2e/pages/10-3-control-of-the-cell-cycle",
      "text": "Hücre bölünmesi yalnız bir zamanlayıcının işlemesi değildir. Kontrol noktaları, hücrenin sonraki aşamaya geçmeden önce belirli koşulları sağlayıp sağlamadığını denetleyen düzenleyici bağlantılar içerir.\n\nG1 denetimi büyüme koşulları ve DNA hasarıyla, G2 denetimi eşlenmenin tamamlanmasıyla ilişkilidir. M kontrolünde kromozomların iğ ipliklerine uygun bağlanması önem taşır; hatalı ayrılma böylece azaltılabilir.\n\nSiklinler ve sikline bağımlı kinazlar döngünün ilerlemesini düzenler. Hasar algılanması onarıma zaman verecek bir duraklama oluşturabilir. Denetim mekanizmalarının bozulması, kontrolsüz çoğalmaya katkı sağlayabilir; fakat tek bir bulgu bütün kanser türleri için aynı mekanizmayı kanıtlamaz. Soruda hangi aşamanın engellendiğine bakmak, ezberlenen kontrol noktası adını doğru süreçle eşleştirmeyi sağlar.",
      "intro": "Hücre bölünmesi yalnız bir zamanlayıcının işlemesi değildir.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Hücre döngüsünde denetim",
        "nodes": [
          "G1: koşullar ve DNA hasarı",
          "G2: eşlenmenin tamamlanması",
          "M: iğ ipliklerine uygun bağlanma"
        ],
        "note": "Kontrol noktaları, sonraki aşamaya geçişi hücrenin durumuyla ilişkilendirir."
      }
    }
  },
  {
    "key": "v57-biyoloji-t03-q2",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Hücre döngüsü neden kontrol noktalarında durur?",
    "text": "Kromozomların iğ ipliklerine uygun bağlanamaması durumunda ayrılmayı geciktiren mekanizma M kontrol noktasıdır.",
    "blank": "M kontrol noktasıdır",
    "wrong": [
      "G1 kontrol noktasıdır",
      "G2 kontrol noktasıdır",
      "G0 dinlenme evresidir"
    ],
    "explanation": "M kontrolü kromozomların doğru bağlanmasıyla ayrılma aşamasını ilişkilendirir.",
    "source": "https://openstax.org/books/biology-2e/pages/10-3-control-of-the-cell-cycle",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-03",
      "title": "Hücre çoğalmasında denetim ve düzenli ölüm"
    },
    "lessonTitle": "Hücre çoğalmasında denetim ve düzenli ölüm",
    "feedGroupKey": "v57-biyoloji-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-biyoloji-t03-q3",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Hücre döngüsü neden kontrol noktalarında durur?",
    "text": "DNA hasarı saptandığında hücre döngüsünün duraklaması, hasarlı bilginin çoğaltılmasını sınırlayıp onarıma zaman sağlayabilir.",
    "blank": "onarıma zaman",
    "wrong": [
      "koşulsuz eşlenmeye öncelik",
      "kromozom ayrılmasına öncelik",
      "hızlı sitokineze öncelik"
    ],
    "explanation": "Denetim duraklaması onarım mekanizmalarının çalışmasına fırsat verir.",
    "source": "https://openstax.org/books/biology-2e/pages/10-3-control-of-the-cell-cycle",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-03",
      "title": "Hücre çoğalmasında denetim ve düzenli ölüm"
    },
    "lessonTitle": "Hücre çoğalmasında denetim ve düzenli ölüm",
    "feedGroupKey": "v57-biyoloji-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-biyoloji-t03-q4",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Programlı hücre ölümü gelişime nasıl katkı sağlar?",
    "text": "Gelişim sırasında seçilmiş hücrelerin düzenli biçimde ortadan kaldırılması apoptoz ile gerçekleşebilir.",
    "blank": "apoptoz",
    "wrong": [
      "nekroz",
      "mitoz",
      "senesens"
    ],
    "explanation": "Apoptoz programlı hücre ölümünün bir biçimidir.",
    "source": "https://www.genome.gov/genetics-glossary/apoptosis",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-03",
      "title": "Hücre çoğalmasında denetim ve düzenli ölüm"
    },
    "lessonTitle": "Hücre çoğalmasında denetim ve düzenli ölüm",
    "feedGroupKey": "v57-biyoloji-t03-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Programlı hücre ölümü gelişime nasıl katkı sağlar?",
      "source": "https://www.genome.gov/genetics-glossary/apoptosis",
      "text": "Bir organizmanın gelişmesi bazen hücrelerin çoğalması kadar seçilmiş hücrelerin kaldırılmasını da gerektirir. Apoptoz, hücresel düzeneklerle yürütülen programlı hücre ölümü biçimlerinden biridir.\n\nEmbriyonik gelişimde bazı geçici yapıların kaldırılmasına ve dokularda gereksiz ya da hasarlı hücrelerin uzaklaştırılmasına katkı sağlayabilir. Süreç, hücrenin düzenli parçalanması ve parçaların çevredeki hücrelerce temizlenmesiyle ilişkilidir.\n\nHer hücre ölümü apoptoz değildir. Ağır hasarın ardından gelişen kontrolsüz ölüm süreçleri farklı özellikler taşıyabilir. Apoptozun aşırı azalması da aşırı artması da doku düzenini bozabilir; normal işlev bağlama bağlıdır. Bir deneyde hücre sayısının düşmesi tek başına hangi ölüm yolunun çalıştığını göstermez; mekanizmaya özgü ek bulgular aranmalıdır.",
      "intro": "Bir organizmanın gelişmesi bazen hücrelerin çoğalması kadar seçilmiş hücrelerin kaldırılmasını da gerektirir.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "flow",
        "title": "Düzenlenmiş hücre kaldırılması",
        "nodes": [
          "Programlı ölüm sinyalleri",
          "Apoptozun hücresel basamakları",
          "Hücre parçalarının temizlenmesi"
        ],
        "note": "Düşen hücre sayısı tek başına apoptoz yolunu tanımlamaz."
      }
    }
  },
  {
    "key": "v57-biyoloji-t03-q5",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Programlı hücre ölümü gelişime nasıl katkı sağlar?",
    "text": "Bir kültürde hücre sayısının azalması gözlenmişse yalnız bu gözlemden ölümün apoptoz olduğu kesinleşmez.",
    "blank": "apoptoz olduğu kesinleşmez",
    "wrong": [
      "kesin nekroz olduğu anlaşılır",
      "bölünmenin hızlandığı kesinleşir",
      "yalnız mayozun durduğu anlaşılır"
    ],
    "explanation": "Azalmayı ölüm, bölünme azalması veya kayıp etkileyebilir; apoptoz için özgül ek bulgu gerekir.",
    "source": "https://www.genome.gov/genetics-glossary/apoptosis",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-03",
      "title": "Hücre çoğalmasında denetim ve düzenli ölüm"
    },
    "lessonTitle": "Hücre çoğalmasında denetim ve düzenli ölüm",
    "feedGroupKey": "v57-biyoloji-t03-b",
    "feedHidden": true
  },
  {
    "key": "v57-biyoloji-t04-q1",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Sıcak ortamda karbonu yoğunlaştırmak",
    "text": "C4 bitkilerinde ilk karbon bağlanması sonucu oluşan kararlı ürünler dört karbonlu bileşiklerdir.",
    "blank": "dört karbonlu",
    "wrong": [
      "iki karbonlu",
      "beş karbonlu",
      "tek karbonlu"
    ],
    "explanation": "C4 adı ilk kararlı ürünlerin dört karbon taşımasıyla ilişkilidir.",
    "source": "https://openstax.org/books/biology-2e/pages/8-3-using-light-energy-to-make-organic-molecules",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-04",
      "title": "Karbon bağlamada çevreye uyum yolları"
    },
    "lessonTitle": "Karbon bağlamada çevreye uyum yolları",
    "feedGroupKey": "v57-biyoloji-t04-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Sıcak ortamda karbonu yoğunlaştırmak",
      "source": "https://openstax.org/books/biology-2e/pages/8-3-using-light-energy-to-make-organic-molecules",
      "text": "Sıcak ve kuru havada stomaların kapanması, yaprak içinde karbondioksiti azaltabilir. Rubisco oksijenle de tepkimeye girebildiğinden fotorespirasyon artabilir ve net karbon kazanımı sınırlanabilir.\n\nC4 bitkileri karbondioksiti önce dört karbonlu bileşiklere bağlayarak farklı hücrelerde yoğunlaştırır. Calvin döngüsünün çalıştığı bölgede karbondioksitin artması, rubisconun oksijenle tepkimeye girme olasılığını azaltmaya yardım eder.\n\nBu düzenek ek enerji gerektirir; bu yüzden her ortamda koşulsuz üstünlük sağlamaz. Sıcaklık, ışık ve su koşulları karşılaştırmada önemlidir. C4 yolunu Calvin döngüsünün kaldırılması olarak düşünme: döngü sürer, ona karbon sağlayan ön basamak ve hücresel düzen değişir. Mısır bu stratejiyle ilişkilendirilen yaygın örneklerden biridir.",
      "intro": "Sıcak ve kuru havada stomaların kapanması, yaprak içinde karbondioksiti azaltabilir.",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "flow",
        "title": "C4 yolunda karbon yoğunlaşması",
        "nodes": [
          "İlk bağlanma: dört karbonlu ürün",
          "Farklı hücrelerde CO₂ yoğunlaşır",
          "Calvin döngüsüne karbon sağlanır"
        ],
        "note": "Ek ATP maliyeti vardır; avantaj çevre koşullarına bağlıdır."
      }
    }
  },
  {
    "key": "v57-biyoloji-t04-q2",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Sıcak ortamda karbonu yoğunlaştırmak",
    "text": "C4 yolunda Calvin döngüsünün çevresinde karbondioksitin yoğunlaştırılması fotorespirasyonu azaltmaya yardımcı olur.",
    "blank": "fotorespirasyonu",
    "wrong": [
      "Calvin döngüsünü",
      "karbon yoğunlaşmasını",
      "karbonun ilk bağlanmasını"
    ],
    "explanation": "CO₂ yoğunlaşması rubisconun oksijenle tepkimesini sınırlar.",
    "source": "https://openstax.org/books/biology-2e/pages/8-3-using-light-energy-to-make-organic-molecules",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-04",
      "title": "Karbon bağlamada çevreye uyum yolları"
    },
    "lessonTitle": "Karbon bağlamada çevreye uyum yolları",
    "feedGroupKey": "v57-biyoloji-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-biyoloji-t04-q3",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Sıcak ortamda karbonu yoğunlaştırmak",
    "text": "C4 yolunun ek ATP maliyeti bulunduğundan bu yolun her sıcaklık ve ışık koşulunda üstün olduğu söylenemez.",
    "blank": "her sıcaklık ve ışık koşulunda üstün olduğu söylenemez",
    "wrong": [
      "her ortamda eşit net verim sağladığı söylenir",
      "düşük ışıkta da koşulsuz üstün olduğu söylenir",
      "ek ATP maliyetinin sonuca etkisiz olduğu söylenir"
    ],
    "explanation": "Avantaj çevreye ve fotorespirasyon yüküne bağlıdır; ek enerji maliyeti dikkate alınır.",
    "source": "https://openstax.org/books/biology-2e/pages/8-3-using-light-energy-to-make-organic-molecules",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-04",
      "title": "Karbon bağlamada çevreye uyum yolları"
    },
    "lessonTitle": "Karbon bağlamada çevreye uyum yolları",
    "feedGroupKey": "v57-biyoloji-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-biyoloji-t04-q4",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Gece alınan karbon gündüz nasıl kullanılır?",
    "text": "CAM bitkilerinde atmosferden karbondioksit alımı çoğunlukla gece gerçekleşir.",
    "blank": "gece",
    "wrong": [
      "gündüz",
      "yalnız şafak anında",
      "yalnız alacakaranlıkta"
    ],
    "explanation": "Gece açık stomalar su kaybını sınırlayan karbon alımına imkân verir.",
    "source": "https://openstax.org/books/biology/pages/8-3-using-light-energy-to-make-organic-molecules",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-04",
      "title": "Karbon bağlamada çevreye uyum yolları"
    },
    "lessonTitle": "Karbon bağlamada çevreye uyum yolları",
    "feedGroupKey": "v57-biyoloji-t04-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Gece alınan karbon gündüz nasıl kullanılır?",
      "source": "https://openstax.org/books/biology/pages/8-3-using-light-energy-to-make-organic-molecules",
      "text": "Bir kaktüs gündüz stomalarını büyük ölçüde kapalı tutarken fotosenteze nasıl devam eder? CAM metabolizmasında karbondioksitin ilk alınması ile Calvin döngüsünde kullanılması farklı zamanlara ayrılır.\n\nGece stomalar açılır ve karbondioksit organik asitler içinde depolanır. Gündüz bu depodan karbondioksit açığa çıkarılarak karbon bağlama süreçlerine sağlanır. Su kaybının daha düşük olduğu gece alışverişi, kurak koşullarda avantaj yaratabilir.\n\nC4 düzeninde önemli ayrım çoğunlukla hücreler arasındayken CAM düzeninde zaman ayrımı öne çıkar. Her iki strateji de karbonu yoğunlaştırmaya yardım eder; Calvin döngüsünün yerini bütünüyle başka bir döngü almaz. Bir deneyde gece asitliğin artması ve gündüz azalması, CAM düzeni için anlamlı bir ipucu olabilir.",
      "intro": "Bir kaktüs gündüz stomalarını büyük ölçüde kapalı tutarken fotosenteze nasıl devam eder?",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "steps",
        "title": "CAM bitkisinde gece ve gündüz",
        "nodes": [
          "Gece: stomalarla CO₂ alınır",
          "Organik asitlerde depolanır",
          "Gündüz: depodan CO₂ sağlanır"
        ],
        "note": "İlk alım ile Calvin döngüsüne sağlama zaman bakımından ayrılır."
      }
    }
  },
  {
    "key": "v57-biyoloji-t04-q5",
    "author": "lessogro",
    "course": "Biyoloji",
    "topic": "Gece alınan karbon gündüz nasıl kullanılır?",
    "text": "C4 ile CAM stratejilerini karşılaştırırken C4 için hücresel, CAM için zamansal ayrım öne çıkar.",
    "blank": "hücresel, CAM için zamansal",
    "wrong": [
      "zamansal, CAM için hücresel",
      "çekirdeksel, CAM için zamansal",
      "zamansal, CAM için hücreler arası"
    ],
    "explanation": "C4 farklı hücreler arasında, CAM gece ile gündüz arasında karbon yoğunlaştırmayı düzenler.",
    "source": "https://openstax.org/books/biology/pages/8-3-using-light-energy-to-make-organic-molecules",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-biyoloji-04",
      "title": "Karbon bağlamada çevreye uyum yolları"
    },
    "lessonTitle": "Karbon bağlamada çevreye uyum yolları",
    "feedGroupKey": "v57-biyoloji-t04-b",
    "feedHidden": true
  },
  {
    "key": "v57-astronomi-t01-q1",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Yıldız günü neden daha kısadır?",
    "text": "Dünya’nın uzak yıldızlara göre yaklaşık bir dönüş süresi 23 saat 56 dakika kadardır.",
    "blank": "23 saat 56 dakika",
    "wrong": [
      "24 saat 56 dakika",
      "12 saat",
      "365 gün"
    ],
    "explanation": "Yıldız günü ortalama güneş gününden yaklaşık dört dakika kısadır.",
    "source": "https://openstax.org/books/astronomy-2e/pages/4-3-keeping-time",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-01",
      "title": "Gökyüzünde iki farklı zaman ölçüsü"
    },
    "lessonTitle": "Gökyüzünde iki farklı zaman ölçüsü",
    "feedGroupKey": "v57-astronomi-t01-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Yıldız günü neden daha kısadır?",
      "source": "https://openstax.org/books/astronomy-2e/pages/4-3-keeping-time",
      "text": "Bir yıldız ertesi gece neden biraz daha erken aynı konuma gelir? Dünya’nın yıldızlara göre dönüş süresi, Güneş’in aynı meridyene dönmesini beklediğimiz ortalama güneş gününden kısadır.\n\nYıldız günü yaklaşık 23 saat 56 dakikadır. Dünya bir gün içinde yörüngesinde de ilerlediği için Güneş’in yeniden aynı doğrultuda görünmesi adına biraz daha dönmelidir; fark yaklaşık dört dakikadır.\n\nBu yüzden yıldız gözlemlerini planlarken takvimde aynı saat seçildiğinde gökyüzü her gece biraz kaymış görünür. Güneş günü ile yıldız gününü ayırmak, dönme ve dolanmanın birlikte gözlendiğini hatırlatır. Verilen değerler yaklaşık ortalama değerlerdir; gerçek güneş gününün uzunluğu yıl boyunca küçük değişimler gösterebilir.",
      "intro": "Bir yıldız ertesi gece neden biraz daha erken aynı konuma gelir?",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Dünya’da iki gün tanımı",
        "nodes": [
          "Yıldız günü: yaklaşık 23 sa 56 dk",
          "Ortalama güneş günü: 24 saat",
          "Farkın nedeni: yörüngede ilerleme"
        ],
        "note": "Güneş’in aynı meridyene dönmesi için biraz ek dönüş gerekir."
      }
    }
  },
  {
    "key": "v57-astronomi-t01-q2",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Yıldız günü neden daha kısadır?",
    "text": "Dünya’nın yörüngede ilerlemesi nedeniyle ortalama güneş günü yıldız gününden yaklaşık dört dakika daha uzundur.",
    "blank": "dört dakika",
    "wrong": [
      "dört saat",
      "bir saniye",
      "bir ay"
    ],
    "explanation": "Güneş’in yeniden aynı meridyene gelmesi için ek dönüş gerekir.",
    "source": "https://openstax.org/books/astronomy-2e/pages/4-3-keeping-time",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-01",
      "title": "Gökyüzünde iki farklı zaman ölçüsü"
    },
    "lessonTitle": "Gökyüzünde iki farklı zaman ölçüsü",
    "feedGroupKey": "v57-astronomi-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-astronomi-t01-q3",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Yıldız günü neden daha kısadır?",
    "text": "Bir yıldız her gece yaklaşık dört dakika erken aynı meridyenden geçiyorsa otuz gün sonraki geçiş yaklaşık iki saat erken olur.",
    "blank": "iki saat",
    "wrong": [
      "yarım saat",
      "dört saat",
      "sekiz saat"
    ],
    "explanation": "30·4=120 dakika hesaplanır; yaklaşım bir aylık kısa aralık için kullanılır.",
    "source": "https://openstax.org/books/astronomy-2e/pages/4-3-keeping-time",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-01",
      "title": "Gökyüzünde iki farklı zaman ölçüsü"
    },
    "lessonTitle": "Gökyüzünde iki farklı zaman ölçüsü",
    "feedGroupKey": "v57-astronomi-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-astronomi-t01-q4",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Bir gezegenin gökyüzündeki döngüsü yörünge yılı değildir",
    "text": "Gezegenin Dünya’dan benzer hizalanmaya dönüş süresine sinodik dönem denir.",
    "blank": "sinodik dönem",
    "wrong": [
      "yıldızlara göre dolanma dönemi",
      "dönme dönemi",
      "presesyon dönemi"
    ],
    "explanation": "Sinodik dönem gözlemci ile hedefin göreli dolanmasındaki tekrar süresidir.",
    "source": "https://astro.unl.edu/naap/ssm/ssm_advanced.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-01",
      "title": "Gökyüzünde iki farklı zaman ölçüsü"
    },
    "lessonTitle": "Gökyüzünde iki farklı zaman ölçüsü",
    "feedGroupKey": "v57-astronomi-t01-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir gezegenin gökyüzündeki döngüsü yörünge yılı değildir",
      "source": "https://astro.unl.edu/naap/ssm/ssm_advanced.html",
      "text": "Mars’ın aynı tür karşı konuma dönmesini beklemek, onun bir yörünge turunu beklemekle aynı şey değildir. Gözlemci Dünya da hareket ettiği için görünen tekrar süresi iki dolanmanın göreli hareketine bağlıdır.\n\nDairesel ve aynı yönde dolanma yaklaşımında sinodik süre S için 1/S=|1/P−1/E| kullanılır. P gezegenin, E Dünya’nın yıldızlara göre dolanma süresidir; bütün süreler aynı birimle yazılmalıdır.\n\nDış gezegenlerde Dünya daha hızlı dolanıp arayı yeniden kapatır. Bu göreli hareket, görünen geri hareketi de açıklamaya yardım eder; gezegenin yörüngede gerçekten ters dönmesini gerektirmez. Sorularda gözlenen tekrar süresi ile gerçek yörünge süresini ayırmak, özellikle oran hesaplarının hangi hareketi anlattığını netleştirir.",
      "intro": "Mars’ın aynı tür karşı konuma dönmesini beklemek, onun bir yörünge turunu beklemekle aynı şey değildir.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Sinodik süreyi hesaplamak",
        "nodes": [
          "Dünya dönemi: E; gezegen dönemi: P",
          "Göreli hız: |1/P−1/E|",
          "Sinodik süre: S=1/|1/P−1/E|"
        ],
        "note": "Aynı yönde dairesel dolanma yaklaşımında süreler aynı birimde olmalıdır."
      }
    }
  },
  {
    "key": "v57-astronomi-t01-q5",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Bir gezegenin gökyüzündeki döngüsü yörünge yılı değildir",
    "text": "Dünya yılı bir birim, dış gezegenin yıldızlara göre dolanma süresi üç birimse ideal modelde sinodik dönem 1,5 birim olur.",
    "blank": "1,5 birim",
    "wrong": [
      "3 birim",
      "0,5 birim",
      "2 birim"
    ],
    "explanation": "1/S=1−1/3=2/3 olduğundan S=3/2 bulunur.",
    "source": "https://astro.unl.edu/naap/ssm/ssm_advanced.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-01",
      "title": "Gökyüzünde iki farklı zaman ölçüsü"
    },
    "lessonTitle": "Gökyüzünde iki farklı zaman ölçüsü",
    "feedGroupKey": "v57-astronomi-t01-b",
    "feedHidden": true
  },
  {
    "key": "v57-astronomi-t02-q1",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Bir yıldızın ritmi uzaklığını nasıl söyler?",
    "text": "Aynı sınıftaki Sefeidlerde uzaklık hesabı için ölçülen temel zaman bilgisi parlaklık değişiminin periyodudur.",
    "blank": "periyodudur",
    "wrong": [
      "maksimuma ulaştığı saat dilimidir",
      "gökyüzünde kaldığı süredir",
      "tayf çizgilerinin genişliğidir"
    ],
    "explanation": "Periyot ile ışınım gücü ilişkisi uzaklık ölçümünün temelidir.",
    "source": "https://openstax.org/books/astronomy-2e/pages/19-3-variable-stars-one-key-to-cosmic-distances",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-02",
      "title": "Uzaklık merdiveninde değişen ışık"
    },
    "lessonTitle": "Uzaklık merdiveninde değişen ışık",
    "feedGroupKey": "v57-astronomi-t02-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir yıldızın ritmi uzaklığını nasıl söyler?",
      "source": "https://openstax.org/books/astronomy-2e/pages/19-3-variable-stars-one-key-to-cosmic-distances",
      "text": "Bir yıldızın düzenli parlaklık değişimi, kozmik bir ölçüm aracına dönüşebilir. Sefeid değişenlerinde periyot ile ortalama gerçek ışınım gücü arasında kalibre edilebilen bir ilişki vardır.\n\nAynı Sefeid sınıfında daha uzun periyot genellikle daha yüksek ışınım gücüne karşılık gelir. Periyot ölçülüp ilişki kullanıldıktan sonra gerçek ışınım gücü, gözlenen akıyla karşılaştırılarak uzaklık hesaplanabilir.\n\nYöntem, yalnız gökyüzünde ne kadar parlak göründüğüne bakmaktan daha fazla bilgi kullanır. Tozun ışığı soğurması, değişen yıldızın türü ve kalibrasyon belirsizliği sonuca etki edebilir. Işık eğrisindeki iki ardışık tepe arasındaki süreyi okumak ilk adımdır; her değişen yıldızın aynı periyot ile ışınım ilişkisine uyduğu varsayılmamalıdır.",
      "intro": "Bir yıldızın düzenli parlaklık değişimi, kozmik bir ölçüm aracına dönüşebilir.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Sefeidle uzaklık kestirimi",
        "nodes": [
          "Işık eğrisinden periyodu ölç",
          "Kalibrasyondan ışınımı bul",
          "Gözlenen akıyla uzaklığı çıkar"
        ],
        "note": "Sefeid sınıfı, toz ve kalibrasyon belirsizliği dikkate alınır."
      }
    }
  },
  {
    "key": "v57-astronomi-t02-q2",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Bir yıldızın ritmi uzaklığını nasıl söyler?",
    "text": "Bir Sefeid ışık eğrisinde ardışık tepeler 6, 14 ve 22. günlerde görülüyorsa periyot sekiz gündür.",
    "blank": "sekiz gündür",
    "wrong": [
      "altı gündür",
      "on dört gündür",
      "on altı gündür"
    ],
    "explanation": "Ardışık tepelerin zaman farkı 14−6=22−14=8 olur.",
    "source": "https://openstax.org/books/astronomy-2e/pages/19-3-variable-stars-one-key-to-cosmic-distances",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-02",
      "title": "Uzaklık merdiveninde değişen ışık"
    },
    "lessonTitle": "Uzaklık merdiveninde değişen ışık",
    "feedGroupKey": "v57-astronomi-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-astronomi-t02-q3",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Bir yıldızın ritmi uzaklığını nasıl söyler?",
    "text": "Işınım gücü kalibrasyonda dört kat fazla varsayılan bir yıldız için aynı gözlenen akıdan çıkarılan uzaklık iki kat fazla olur.",
    "blank": "iki kat fazla",
    "wrong": [
      "dört kat fazla",
      "yarısı kadar",
      "dörtte biri kadar"
    ],
    "explanation": "Akı L/d² ile orantılıdır; sabit akıda çıkarılan uzaklık L’nin kareköküyle değişir.",
    "source": "https://openstax.org/books/astronomy-2e/pages/19-3-variable-stars-one-key-to-cosmic-distances",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-02",
      "title": "Uzaklık merdiveninde değişen ışık"
    },
    "lessonTitle": "Uzaklık merdiveninde değişen ışık",
    "feedGroupKey": "v57-astronomi-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-astronomi-t02-q4",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Bir patlama nasıl uzaklık göstergesi olur?",
    "text": "Tip Ia süpernovaları uzaklık göstergesi olarak kullanırken ışık eğrisine göre standartlaştırma yapılır.",
    "blank": "standartlaştırma",
    "wrong": [
      "yalnız en parlak görüntüyü seçme",
      "yalnız görünen çapı eşitleme",
      "bütün patlamalara aynı ham tepe değeri atama"
    ],
    "explanation": "Ham tepe parlaklıklarındaki farklılıklar ışık eğrisi ve renk bilgileriyle düzeltilir.",
    "source": "https://openstax.org/books/astronomy-2e/pages/23-3-supernova-observations",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-02",
      "title": "Uzaklık merdiveninde değişen ışık"
    },
    "lessonTitle": "Uzaklık merdiveninde değişen ışık",
    "feedGroupKey": "v57-astronomi-t02-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir patlama nasıl uzaklık göstergesi olur?",
      "source": "https://openstax.org/books/astronomy-2e/pages/23-3-supernova-observations",
      "text": "Bir yıldız patlamasının ışığı, çok uzak galaksilerin ölçülmesine yardım edebilir. Tip Ia süpernovalar, ışık eğrilerinin özellikleri kullanılarak standartlaştırılabilen yüksek parlaklıklı uzaklık göstergeleridir.\n\nBütün patlamaların ham tepe ışınım gücü kusursuz biçimde aynı değildir. Parlaklığın azalma hızı ve renk gibi gözlemler düzeltmede kullanılır. Bu yüzden standart mum sözü, hiçbir kalibrasyon gerekmeyen özdeş lamba anlamına gelmez.\n\nStandartlaştırılmış gerçek parlaklık ile gözlenen akı karşılaştırıldığında uzaklık tahmini elde edilir. Toz, gözlem bandı ve örnek seçimi gibi etkiler hesaba katılmalıdır. Süpernovanın tipini belirleyen tayf bilgisi de önemlidir. Sırf parlak bir patlama görülmesi, onun aynı uzaklık bağıntısıyla güvenle kullanılabileceğini tek başına göstermeye yetmez.",
      "intro": "Bir yıldız patlamasının ışığı, çok uzak galaksilerin ölçülmesine yardım edebilir.",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Tip Ia ile uzaklık kestirimi",
        "nodes": [
          "Patlamanın türünü belirle",
          "Işık eğrisiyle standartlaştır",
          "Gerçek parlaklığı akıyla karşılaştır"
        ],
        "note": "Ham tepe parlaklıkları kusursuz özdeş sayılmaz; düzeltme gerekir."
      }
    }
  },
  {
    "key": "v57-astronomi-t02-q5",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Bir patlama nasıl uzaklık göstergesi olur?",
    "text": "Bir patlamanın Tip Ia olduğu belirlenmeden bütün süpernovalara tek tepe ışınım gücü atamak sınıflandırma belirsizliğini göz ardı eder.",
    "blank": "sınıflandırma belirsizliğini",
    "wrong": [
      "toz düzeltmesinin gereksizliğini",
      "görünür akının gerçek ışınımla eşitliğini",
      "bütün patlamaların aynı sınıfta olduğunu"
    ],
    "explanation": "Farklı süpernova türleri aynı standartlaştırılmış parlaklık modeline uymaz.",
    "source": "https://openstax.org/books/astronomy-2e/pages/23-3-supernova-observations",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-02",
      "title": "Uzaklık merdiveninde değişen ışık"
    },
    "lessonTitle": "Uzaklık merdiveninde değişen ışık",
    "feedGroupKey": "v57-astronomi-t02-b",
    "feedHidden": true
  },
  {
    "key": "v57-astronomi-t03-q1",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Gökyüzündeki yaylar neyin görüntüsüdür?",
    "text": "Kütleçekimsel merceklenmede ışık yollarını büken etki ön plandaki cismin kütleçekimidir.",
    "blank": "kütleçekimidir",
    "wrong": [
      "manyetik alanıdır",
      "ışığı soğurmasıdır",
      "gazının kırılma indisidir"
    ],
    "explanation": "Kütle uzayzaman geometrisini ve ışığın izlediği yolu etkiler.",
    "source": "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-gravitational-lenses/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-03",
      "title": "Kütleçekiminin ışık üzerindeki izi"
    },
    "lessonTitle": "Kütleçekiminin ışık üzerindeki izi",
    "feedGroupKey": "v57-astronomi-t03-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Gökyüzündeki yaylar neyin görüntüsüdür?",
      "source": "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-gravitational-lenses/",
      "text": "Uzak bir galaksi bazen gökyüzünde yaylar ya da birden fazla görüntü olarak görünür. Önündeki büyük kütle, ışığın izlediği yolları bükerek kütleçekimsel mercek etkisi oluşturabilir.\n\nMercek, yalnız görünür yıldızlardan oluşmak zorunda değildir; toplam kütle dağılımı önemlidir. Gözlenen şekiller arka plandaki kaynağın gerçek biçiminin doğrudan kopyası olmayabilir. Uygun hizalanma, görüntüyü büyütüp sönük kaynakların gözlenmesini kolaylaştırabilir.\n\nBirden çok görüntü aynı galaksinin farklı ışık yollarından ulaşmış görünümleri olabilir. Bu nedenle görüntü sayısını kaynak sayısı olarak saymak yanlış sonuç doğurur. Mercek modelleri kütle dağılımını ve geometrik düzeni birlikte kullanır; etkiyi gündelik cam merceğin maddesinden geçen ışıkla özdeş tutmamak gerekir.",
      "intro": "Uzak bir galaksi bazen gökyüzünde yaylar ya da birden fazla görüntü olarak görünür.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Kütleçekimsel mercek",
        "nodes": [
          "Ön planda kütle dağılımı",
          "Işık yollarının bükülmesi",
          "Yaylar ve çoklu görüntüler"
        ],
        "note": "Birden fazla görüntü aynı uzak kaynağa ait olabilir."
      }
    }
  },
  {
    "key": "v57-astronomi-t03-q2",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Gökyüzündeki yaylar neyin görüntüsüdür?",
    "text": "Bir galaksi kümesinin çevresindeki üç görüntü aynı arka galaksinin merceklenmiş görünümleriyse kaynak galaksi sayısı birdir.",
    "blank": "birdir",
    "wrong": [
      "üçtür",
      "altıdır",
      "sıfırdır"
    ],
    "explanation": "Birden çok ışık yolu tek kaynağın birden çok görüntüsünü oluşturabilir.",
    "source": "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-gravitational-lenses/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-03",
      "title": "Kütleçekiminin ışık üzerindeki izi"
    },
    "lessonTitle": "Kütleçekiminin ışık üzerindeki izi",
    "feedGroupKey": "v57-astronomi-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-astronomi-t03-q3",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Gökyüzündeki yaylar neyin görüntüsüdür?",
    "text": "Merceklenmeden toplam kütle haritası çıkarılırken yalnız görünen yıldızları hesaba katmak, görünmeyen kütle katkısını dışarıda bırakabilir.",
    "blank": "görünmeyen kütle katkısını",
    "wrong": [
      "görünen yıldız kütlesini de",
      "arka kaynağın görünür akısını",
      "merceğin bütün açısal konumunu"
    ],
    "explanation": "Mercek etkisi ışık yayan maddeye değil toplam kütle dağılımına duyarlıdır.",
    "source": "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-gravitational-lenses/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-03",
      "title": "Kütleçekiminin ışık üzerindeki izi"
    },
    "lessonTitle": "Kütleçekiminin ışık üzerindeki izi",
    "feedGroupKey": "v57-astronomi-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-astronomi-t03-q4",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Görünmeyen bir gezegen kısa bir parlama yaratabilir",
    "text": "Mikromerceklenme ile gezegen ararken gezegenin kendi ışığını doğrudan görüntülemek zorunlu değildir.",
    "blank": "zorunlu değildir",
    "wrong": [
      "her olayda zorunludur",
      "yalnız küçük gezegenlerde zorunludur",
      "yalnız karanlık merceklerde zorunludur"
    ],
    "explanation": "Gezegen, arka kaynağın merceklenme eğrisini kütleçekimiyle değiştirebilir.",
    "source": "https://www.nasa.gov/universe/exoplanets/exoplanet-detection-methods/gravitational-microlensing/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-03",
      "title": "Kütleçekiminin ışık üzerindeki izi"
    },
    "lessonTitle": "Kütleçekiminin ışık üzerindeki izi",
    "feedGroupKey": "v57-astronomi-t03-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Görünmeyen bir gezegen kısa bir parlama yaratabilir",
      "source": "https://www.nasa.gov/universe/exoplanets/exoplanet-detection-methods/gravitational-microlensing/",
      "text": "Bir yıldız kısa süreliğine parlarken kendi enerji üretimi artmış olmak zorunda değildir. Ön plandaki bir cisim arka yıldızın önüne yakın hizayla geldiğinde mikromerceklenme gözlenen ışığı büyütebilir.\n\nMercek yıldızın bir gezegeni varsa ana parlama eğrisinin üstünde kısa bir sapma oluşabilir. Bu işaret gezegenin doğrudan ışığının görüntülenmesini gerektirmez. Kütleçekiminin ışık yollarına etkisi, sönük veya ışık yaymayan mercekleri de incelemeye imkân verir.\n\nOlayın zaman ölçeği yalnız kütleye bağlı değildir; uzaklıklar ve göreli hareket de etkilidir. Bu yüzden tek bir süre ölçümü her zaman benzersiz kütle vermez. Uygun hizalanmalar geçici olabildiğinden gözlemin düzenli ve sık yapılması, kısa gezegen sapmalarını yakalamak için önem taşır.",
      "intro": "Bir yıldız kısa süreliğine parlarken kendi enerji üretimi artmış olmak zorunda değildir.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Gezegenin mikromercek izi",
        "nodes": [
          "Arka kaynak geçici parlaklaşır",
          "Gezegen ana eğriyi değiştirebilir",
          "Kısa sapmalar düzenli izlenir"
        ],
        "note": "Gezegenin kendi ışığının doğrudan görüntülenmesi gerekmez."
      }
    }
  },
  {
    "key": "v57-astronomi-t03-q5",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Görünmeyen bir gezegen kısa bir parlama yaratabilir",
    "text": "Bir mikromerceklenme olayının süresi tek başına mercek kütlesini her zaman benzersiz vermez; çünkü göreli hareket ve geometri de süreyi etkiler.",
    "blank": "göreli hareket ve geometri",
    "wrong": [
      "yalnız merceğin yüzey sıcaklığı",
      "yalnız gezegenin yansıtıcılığı",
      "yalnız kaynağın kimyasal bileşimi"
    ],
    "explanation": "Einstein yarıçapı geometriden ve kütleden, geçiş süresi de enine hızdan etkilenir.",
    "source": "https://www.nasa.gov/universe/exoplanets/exoplanet-detection-methods/gravitational-microlensing/",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-03",
      "title": "Kütleçekiminin ışık üzerindeki izi"
    },
    "lessonTitle": "Kütleçekiminin ışık üzerindeki izi",
    "feedGroupKey": "v57-astronomi-t03-b",
    "feedHidden": true
  },
  {
    "key": "v57-astronomi-t04-q1",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Daha fazla yakıt neden daha kısa ömür getirebilir?",
    "text": "Ana kol ömrünün basit kestiriminde kullanılabilir yakıt miktarı, enerji üretim hızıyla karşılaştırılır.",
    "blank": "enerji üretim hızıyla",
    "wrong": [
      "yalnız yüzey sıcaklığıyla",
      "yalnız görünen parlaklıkla",
      "yalnız teleskoptaki açısal çapla"
    ],
    "explanation": "Yakıt bütçesi ile ışınım gücü birlikte ömür ölçeğini belirler.",
    "source": "https://openstax.org/books/astronomy-2e/pages/22-1-evolution-from-the-main-sequence-to-red-giants",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-04",
      "title": "Yıldız ömrü ve kümelerin saati"
    },
    "lessonTitle": "Yıldız ömrü ve kümelerin saati",
    "feedGroupKey": "v57-astronomi-t04-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Daha fazla yakıt neden daha kısa ömür getirebilir?",
      "source": "https://openstax.org/books/astronomy-2e/pages/22-1-evolution-from-the-main-sequence-to-red-giants",
      "text": "Büyük kütleli yıldızın daha fazla yakıtı vardır; buna rağmen ana kolda daha kısa yaşayabilir. Çünkü enerji tüketim hızı, kullanılabilir yakıt miktarından çok daha hızlı artabilir.\n\nBasit karşılaştırmada ana kol ömrü, kullanılabilir yakıtın ışınım gücüne oranıyla ilişkilendirilir. Aynı yakıt oranı varsayımıyla ömür yaklaşık M/L ölçeğinde değişir; bu bir oran kestirimidir, bütün yıldızlar için kesin yasa değildir.\n\nÖrneğin kütlesi iki, ışınım gücü on kat olan bir model yıldızın ömrü referansın yaklaşık beşte biri çıkar. Kimyasal bileşim, iç karışım ve evrim aşaması ayrıntılı hesabı etkiler. Kırmızı görünen her yıldızı aynı yaşta saymak da doğru değildir; renk tek başına tüm yaşam öyküsünü vermez.",
      "intro": "Büyük kütleli yıldızın daha fazla yakıtı vardır; buna rağmen ana kolda daha kısa yaşayabilir.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Yakıt ve tüketimden ömür",
        "nodes": [
          "Yakıt için kütle ölçeği: M",
          "Tüketim için ışınım ölçeği: L",
          "Ömür kestirimi: M/L"
        ],
        "note": "Kullanılabilir yakıt oranı benzer kabul edilen basit karşılaştırmadır."
      }
    }
  },
  {
    "key": "v57-astronomi-t04-q2",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Daha fazla yakıt neden daha kısa ömür getirebilir?",
    "text": "Aynı kullanılabilir yakıt oranı varsayımıyla kütlesi üç, ışınım gücü on beş kat olan yıldızın ömrü referansın beşte biri olur.",
    "blank": "beşte biri",
    "wrong": [
      "beş katı",
      "on beşte biri",
      "üçte biri"
    ],
    "explanation": "M/L oranı 3/15=1/5 verir.",
    "source": "https://openstax.org/books/astronomy-2e/pages/22-1-evolution-from-the-main-sequence-to-red-giants",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-04",
      "title": "Yıldız ömrü ve kümelerin saati"
    },
    "lessonTitle": "Yıldız ömrü ve kümelerin saati",
    "feedGroupKey": "v57-astronomi-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-astronomi-t04-q3",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Daha fazla yakıt neden daha kısa ömür getirebilir?",
    "text": "Daha büyük kütleli bir ana kol yıldızının daha kısa yaşaması, yakıt tüketiminin kütleden daha hızlı artmasıyla açıklanabilir.",
    "blank": "yakıt tüketiminin kütleden daha hızlı artmasıyla",
    "wrong": [
      "daha büyük kütlenin daha az yakıt içermesiyle",
      "bütün kütleli yıldızların aynı ışınımı üretmesiyle",
      "yakıt oranının kütleden bağımsız sonsuz olmasıyla"
    ],
    "explanation": "Artan ışınım gücü yakıt avantajını aşarsa ömür kısalır.",
    "source": "https://openstax.org/books/astronomy-2e/pages/22-1-evolution-from-the-main-sequence-to-red-giants",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-04",
      "title": "Yıldız ömrü ve kümelerin saati"
    },
    "lessonTitle": "Yıldız ömrü ve kümelerin saati",
    "feedGroupKey": "v57-astronomi-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-astronomi-t04-q4",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Bir kümenin yaşını yıldızların ayrıldığı yer söyler",
    "text": "Birlikte oluşmuş yıldız kümesinin yaşını belirlemede H–R diyagramındaki ana koldan ayrılma noktası kullanılır.",
    "blank": "ana koldan ayrılma noktası",
    "wrong": [
      "yalnız en kırmızı yıldızın rengi",
      "yalnız kümenin açısal genişliği",
      "yalnız gökyüzündeki toplam yıldız sayısı"
    ],
    "explanation": "Ayrılma noktasındaki yıldızların ömrü ortak oluşum yaşını sınırlar.",
    "source": "https://openstax.org/books/astronomy-2e/pages/22-3-checking-out-the-theory",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-04",
      "title": "Yıldız ömrü ve kümelerin saati"
    },
    "lessonTitle": "Yıldız ömrü ve kümelerin saati",
    "feedGroupKey": "v57-astronomi-t04-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir kümenin yaşını yıldızların ayrıldığı yer söyler",
      "source": "https://openstax.org/books/astronomy-2e/pages/22-3-checking-out-the-theory",
      "text": "Yıldız kümesinde hangi yıldızların ana kolda kaldığı, ortak geçmiş hakkında ipucu taşır. Birlikte oluştuğu varsayılan yıldızların büyük kütlelileri ana kolu önce terk eder.\n\nH–R diyagramındaki ana koldan ayrılma noktası, kümenin yaşını yıldız evrim modelleriyle karşılaştırmaya yarar. Daha düşük kütleli yıldızların ayrılmaya başladığı bir küme, diğer koşullar benzerken genellikle daha yaşlıdır.\n\nBu yöntem yıldızları tek tek doğum tarihleriyle etiketlemez; ortak oluşum ve uygun model varsayımlarını kullanır. Uzaklık, toz ve kimyasal bileşim diyagramın yorumunu etkileyebilir. Mavi yıldız yokluğunu tek başına kesin yaş ölçüsü ilan etmek yerine ayrılma noktasını, gözlem sınırını ve küme üyeliğini birlikte değerlendirmek gerekir.",
      "intro": "Yıldız kümesinde hangi yıldızların ana kolda kaldığı, ortak geçmiş hakkında ipucu taşır.",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Yıldız kümesinin yaşını okumak",
        "nodes": [
          "Ortak oluşum varsayımı",
          "Ana koldan ayrılma noktası",
          "Evrim modeliyle yaş karşılaştırması"
        ],
        "note": "Daha düşük kütlede ayrılma, diğer koşullar benzerken daha ileri yaştır."
      }
    }
  },
  {
    "key": "v57-astronomi-t04-q5",
    "author": "lessogro",
    "course": "Astronomi",
    "topic": "Bir kümenin yaşını yıldızların ayrıldığı yer söyler",
    "text": "Diğer koşullar benzerken ana koldan ayrılan yıldızların kütlesi daha düşük olan küme genellikle daha yaşlıdır.",
    "blank": "daha yaşlıdır",
    "wrong": [
      "genellikle daha gençtir",
      "kütleden bağımsız aynı yaştadır",
      "yalnız daha yakın olduğu anlaşılır"
    ],
    "explanation": "Daha düşük kütleli yıldızların ana kol ömrü daha uzun olduğundan ayrılmaları daha fazla zaman gerektirir.",
    "source": "https://openstax.org/books/astronomy-2e/pages/22-3-checking-out-the-theory",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-astronomi-04",
      "title": "Yıldız ömrü ve kümelerin saati"
    },
    "lessonTitle": "Yıldız ömrü ve kümelerin saati",
    "feedGroupKey": "v57-astronomi-t04-b",
    "feedHidden": true
  },
  {
    "key": "v57-tip-t01-q1",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Otonom sistemin iki kolu her organda aynı mı davranır?",
    "text": "Kalp hızını genel olarak artıran otonom kol sempatik sistemdir.",
    "blank": "sempatik",
    "wrong": [
      "parasempatik",
      "somatik motor",
      "enterik"
    ],
    "explanation": "Sempatik kalp etkisi genel olarak hız ve kasılma gücünde artış yönündedir.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/15-1-divisions-of-the-autonomic-nervous-system",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-01",
      "title": "Sinirsel denetimde yön ve elektriksel eşik"
    },
    "lessonTitle": "Sinirsel denetimde yön ve elektriksel eşik",
    "feedGroupKey": "v57-tip-t01-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Otonom sistemin iki kolu her organda aynı mı davranır?",
      "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/15-1-divisions-of-the-autonomic-nervous-system",
      "text": "Kalbin hızlanması ile sindirim hareketlerinin artması her zaman birlikte gitmez. Otonom sinir sistemi, organların işlevlerini farklı reseptör ve bağlantılarla düzenleyen sempatik ve parasempatik kollar içerir.\n\nSempatik etkinlik genel olarak bedeni yoğun etkinliğe hazırlarken parasempatik etkinlik dinlenme ve sindirim işlevlerini destekler. Kalpte iki kolun etkileri çoğunlukla karşı yönlüdür; ancak bütün organlarda kusursuz bir karşıtlık bulunmaz.\n\nAynı haberci maddenin etkisi bağlandığı reseptöre göre değişebilir. Bu yüzden haberci adından tek başına her dokudaki yanıt çıkarılamaz. Bir şemayı yorumlarken sinyalin çıktığı yeri, aradaki gangliyonu ve hedef organı izle. Genel eğilimleri, tüm dokular için istisnasız kural olarak uygulamamak fizyolojik denetimi daha doğru anlamaya yardım eder.",
      "intro": "Kalbin hızlanması ile sindirim hareketlerinin artması her zaman birlikte gitmez.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Otonom etkinliğin iki kolu",
        "nodes": [
          "Sempatik: kalp hızında artış",
          "Parasempatik: kalp hızında azalma",
          "Yanıt hedef reseptöre bağlı"
        ],
        "note": "Genel kalp etkileri gösterilir; bütün organlarda tam karşıtlık bulunmaz."
      }
    }
  },
  {
    "key": "v57-tip-t01-q2",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Otonom sistemin iki kolu her organda aynı mı davranır?",
    "text": "Bir haberci maddenin farklı dokularda farklı etkiler göstermesinde hedef reseptörün türü önem taşır.",
    "blank": "reseptörün türü",
    "wrong": [
      "maddenin molekül büyüklüğü tek başına",
      "hedefin yalnız kanlanma düzeyi",
      "sinyalin yalnız taşınma uzaklığı"
    ],
    "explanation": "Etkiyi haberci ile reseptör ve hücre içi yanıt birlikte belirler.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/15-1-divisions-of-the-autonomic-nervous-system",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-01",
      "title": "Sinirsel denetimde yön ve elektriksel eşik"
    },
    "lessonTitle": "Sinirsel denetimde yön ve elektriksel eşik",
    "feedGroupKey": "v57-tip-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-tip-t01-q3",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Otonom sistemin iki kolu her organda aynı mı davranır?",
    "text": "Sempatik ve parasempatik kolların bütün organlarda tam karşıt çalıştığı genellemesi istisnasız kabul edilemez.",
    "blank": "istisnasız kabul edilemez",
    "wrong": [
      "her hedef için zorunlu kabul edilir",
      "yalnız haberci aynıysa zorunlu kabul edilir",
      "her hedefin çift innervasyonunu kanıtlar"
    ],
    "explanation": "Bazı hedeflerde çift innervasyon yoktur veya etkiler basit karşıtlık biçiminde değildir.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/15-1-divisions-of-the-autonomic-nervous-system",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-01",
      "title": "Sinirsel denetimde yön ve elektriksel eşik"
    },
    "lessonTitle": "Sinirsel denetimde yön ve elektriksel eşik",
    "feedGroupKey": "v57-tip-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-tip-t01-q4",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Nöronun her uyarıya hemen yeniden yanıt vermemesi",
    "text": "Yeni aksiyon potansiyelinin uyaran ne kadar güçlü olursa olsun başlatılamadığı evre mutlak refrakter dönemdir.",
    "blank": "mutlak refrakter dönemdir",
    "wrong": [
      "göreli refrakter dönemdir",
      "dinlenim eşiğidir",
      "yalnız kimyasal difüzyondur"
    ],
    "explanation": "Bu evrede gerekli sodyum kanallarının önemli bölümü yeniden açılamayan durumdadır.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/12-4-the-action-potential",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-01",
      "title": "Sinirsel denetimde yön ve elektriksel eşik"
    },
    "lessonTitle": "Sinirsel denetimde yön ve elektriksel eşik",
    "feedGroupKey": "v57-tip-t01-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Nöronun her uyarıya hemen yeniden yanıt vermemesi",
      "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/12-4-the-action-potential",
      "text": "Bir sinir hücresi güçlü biçimde uyarılsa bile aynı anda sınırsız sayıda impuls üretemez. Aksiyon potansiyelinin ardından iyon kanallarının durumuna bağlı bir refrakter dönem bulunur.\n\nMutlak refrakter dönemde yeni bir aksiyon potansiyeli başlatılamaz; voltaja duyarlı sodyum kanallarının inaktivasyonu bu sınıra katkı sağlar. Göreli refrakter dönemde ise normalden daha güçlü uyaranla yeni yanıt oluşabilir.\n\nEşik aşıldığında oluşan tek aksiyon potansiyelinin büyüklüğü, uyaran şiddetiyle sürekli artmaz. Şiddet bilgisi çoğu zaman impuls sıklığı ve devreye giren hücre sayısıyla kodlanır. Bu ayrım, daha güçlü uyarının her zaman daha yüksek tek bir elektrik darbesi anlamına geldiği yanılgısını önler; kanal durumu ve zamanlama birlikte düşünülmelidir.",
      "intro": "Bir sinir hücresi güçlü biçimde uyarılsa bile aynı anda sınırsız sayıda impuls üretemez.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Yeni impuls için iki evre",
        "nodes": [
          "Mutlak refrakter: yeni impuls yok",
          "Göreli refrakter: güçlü uyaran gerek",
          "Şiddet impuls sıklığıyla kodlanabilir"
        ],
        "note": "Tek aksiyon potansiyelinin genliği uyarı şiddetiyle sürekli büyümez."
      }
    }
  },
  {
    "key": "v57-tip-t01-q5",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Nöronun her uyarıya hemen yeniden yanıt vermemesi",
    "text": "Eşik üstü uyarı güçlendiğinde tek impulsun genliği yerine impuls sıklığı artabilir.",
    "blank": "impuls sıklığı",
    "wrong": [
      "tek impulsun genliği",
      "her impulsun iletim süresi zorunlu",
      "dinlenim potansiyelinin işareti zorunlu"
    ],
    "explanation": "Hep ya da hiç davranışında tek impuls genliği büyük ölçüde sabittir; şiddet frekansla kodlanabilir.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/12-4-the-action-potential",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-01",
      "title": "Sinirsel denetimde yön ve elektriksel eşik"
    },
    "lessonTitle": "Sinirsel denetimde yön ve elektriksel eşik",
    "feedGroupKey": "v57-tip-t01-b",
    "feedHidden": true
  },
  {
    "key": "v57-tip-t02-q1",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Daha güçlü kasılma daha çok birim çağırabilir",
    "text": "Bir motor nöron ve uyardığı bütün kas lifleri birlikte motor birim adını alır.",
    "blank": "motor birim",
    "wrong": [
      "kas fasikülü",
      "sarkomer",
      "motor uç plak"
    ],
    "explanation": "Motor birim sinirsel denetim birimidir; anatomik lif demetiyle aynı şey değildir.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/10-4-nervous-system-control-of-muscle-tension",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-02",
      "title": "Kas kuvvetinde birliklerin devreye girmesi"
    },
    "lessonTitle": "Kas kuvvetinde birliklerin devreye girmesi",
    "feedGroupKey": "v57-tip-t02-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Daha güçlü kasılma daha çok birim çağırabilir",
      "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/10-4-nervous-system-control-of-muscle-tension",
      "text": "Bir kalemi tutarken kullanılan kas kuvveti ile ağır çantayı kaldırırken gereken kuvvet aynı değildir. Sinir sistemi, motor birimlerin katılımını ve uyarı sıklığını değiştirerek kasın kuvvetini ayarlayabilir.\n\nBir motor birim, bir motor nöron ile onun uyardığı kas liflerinden oluşur. Daha fazla birimin etkinleşmesine katılım veya recruitment denir. İnce kontrol gerektiren kaslarda bir nöronun yönettiği lif sayısı daha az olabilir.\n\nTek lifin hep ya da hiç elektriksel yanıtı, bütün kasın yalnız iki kuvvet üretebildiği anlamına gelmez. Çok sayıda lifin farklı düzeyde katılımı kademeli kuvvet oluşturur. Bir deneyde kuvvet artışını yorumlarken etkin birim sayısı ile aynı birimlerin daha sık uyarılmasını birbirinden ayırmak gerekir.",
      "intro": "Bir kalemi tutarken kullanılan kas kuvveti ile ağır çantayı kaldırırken gereken kuvvet aynı değildir.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Kas kuvvetinde birim katılımı",
        "nodes": [
          "Motor nöron ve lifleri: birim",
          "Daha çok etkin motor birim",
          "Daha yüksek bütün kas kuvveti"
        ],
        "note": "Uyarı sıklığındaki değişim de kuvveti etkiler."
      }
    }
  },
  {
    "key": "v57-tip-t02-q2",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Daha güçlü kasılma daha çok birim çağırabilir",
    "text": "Daha fazla motor birimin etkinleşerek bütün kasın kuvvetini artırması katılım olarak adlandırılır.",
    "blank": "katılım",
    "wrong": [
      "zamansal toplamlanma",
      "kas gevşemesi",
      "uyarı eşiğinin yükselmesi"
    ],
    "explanation": "Recruitment, etkin motor birim sayısının artırılmasıdır.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/10-4-nervous-system-control-of-muscle-tension",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-02",
      "title": "Kas kuvvetinde birliklerin devreye girmesi"
    },
    "lessonTitle": "Kas kuvvetinde birliklerin devreye girmesi",
    "feedGroupKey": "v57-tip-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-tip-t02-q3",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Daha güçlü kasılma daha çok birim çağırabilir",
    "text": "Aynı lif sayısına sahip iki kasta motor birim başına daha az lif bulunması genellikle daha ince kuvvet kontrolüne imkân verir.",
    "blank": "daha ince kuvvet kontrolüne",
    "wrong": [
      "daha kaba kuvvet basamaklarına",
      "zorunlu daha az motor nörona",
      "her lifte daha büyük tek impuls genliğine"
    ],
    "explanation": "Küçük birimler kuvvete daha küçük artışlar ekleyerek hassas denetimi kolaylaştırır.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/10-4-nervous-system-control-of-muscle-tension",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-02",
      "title": "Kas kuvvetinde birliklerin devreye girmesi"
    },
    "lessonTitle": "Kas kuvvetinde birliklerin devreye girmesi",
    "feedGroupKey": "v57-tip-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-tip-t02-q4",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Sinirden kasa mesaj hangi molekülle geçer?",
    "text": "Sağlıklı iskelet kasının nöromüsküler kavşağında motor nöronun saldığı haberci asetilkolindir.",
    "blank": "asetilkolindir",
    "wrong": [
      "noradrenalindir",
      "dopamindir",
      "serotonindir"
    ],
    "explanation": "Motor uç plak reseptörleri asetilkolinle etkinleşir.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/10-2-skeletal-muscle",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-02",
      "title": "Kas kuvvetinde birliklerin devreye girmesi"
    },
    "lessonTitle": "Kas kuvvetinde birliklerin devreye girmesi",
    "feedGroupKey": "v57-tip-t02-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Sinirden kasa mesaj hangi molekülle geçer?",
      "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/10-2-skeletal-muscle",
      "text": "Bir motor sinir impulsu kas zarına doğrudan sıçramaz. Sinir ile kas arasındaki nöromüsküler kavşakta kimyasal haberleşme, elektriksel uyarının kas lifinde yeniden başlamasına yardım eder.\n\nMotor nöron ucundan salınan asetilkolin, kasın motor uç plağındaki reseptörlere bağlanır. İyon geçişi zarın depolarizasyonunu başlatır; yeterli yanıt kas aksiyon potansiyeline ve ardından hücre içi kalsiyum salınmasına bağlanır.\n\nAsetilkolinesteraz enzimi haberciyi parçalayarak etkinin sonlandırılmasına katkı sağlar. Bu basamaklar birbirinin aynısı değildir: sinir ucundaki salgı, kas zarındaki elektriksel yanıt ve kas içindeki kalsiyum etkisi ayrı olaylardır. Bir basamağın engellendiği senaryoda sinyalin hangi noktaya kadar ilerleyebileceğini izlemek, bütün sürecin neden durduğunu açıklamayı kolaylaştırır.",
      "intro": "Bir motor sinir impulsu kas zarına doğrudan sıçramaz.",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Sinirden kasa iletim",
        "nodes": [
          "Asetilkolin sinir ucundan salınır",
          "Uç plak reseptörleri etkinleşir",
          "Kas zarında depolarizasyon başlar"
        ],
        "note": "Kas impulsu, hücre içi kalsiyum salınmasına bağlanır."
      }
    }
  },
  {
    "key": "v57-tip-t02-q5",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Sinirden kasa mesaj hangi molekülle geçer?",
    "text": "Asetilkolin salınsa bile uç plak reseptörleri tamamen engellenmişse ilk aksayan basamak kas zarında depolarizasyonun başlatılması olur.",
    "blank": "kas zarında depolarizasyonun başlatılması",
    "wrong": [
      "motor nöron ucunda impulsun varlığı",
      "asetilkolinin reseptör öncesi salınması",
      "sinir aksonunda iletimin başlaması"
    ],
    "explanation": "Haberci reseptöre etki edemezse uç plak iyon kanalı yanıtı ve sonraki kas impulsu oluşamaz.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/10-2-skeletal-muscle",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-02",
      "title": "Kas kuvvetinde birliklerin devreye girmesi"
    },
    "lessonTitle": "Kas kuvvetinde birliklerin devreye girmesi",
    "feedGroupKey": "v57-tip-t02-b",
    "feedHidden": true
  },
  {
    "key": "v57-tip-t03-q1",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Enflamasyon yalnız mikrop öldürmek değildir",
    "text": "Yerel enflamasyonda damar genişlemesi bölgeye kan akımını artırarak kızarıklığa katkı sağlayabilir.",
    "blank": "damar genişlemesi",
    "wrong": [
      "damar daralması",
      "damar içi sıvı kaybının tamamen durması",
      "yerel kan akımının azalması"
    ],
    "explanation": "Vazodilatasyon yerel kanlanmayı artırır.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-2-barrier-defenses-and-the-innate-immune-response",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-03",
      "title": "Doğuştan savunmada yerel yanıt ve işaretleme"
    },
    "lessonTitle": "Doğuştan savunmada yerel yanıt ve işaretleme",
    "feedGroupKey": "v57-tip-t03-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Enflamasyon yalnız mikrop öldürmek değildir",
      "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-2-barrier-defenses-and-the-innate-immune-response",
      "text": "Bir bölgenin kızarması ve şişmesi, savunma hücrelerinin dokuya ulaşmasını sağlayan yerel değişimlerle ilişkili olabilir. Enflamasyon, hasar veya enfeksiyona verilen karmaşık bir doku yanıtıdır.\n\nDamarların genişlemesi kan akımını artırabilir; geçirgenliğin artması sıvı ve bazı plazma proteinlerinin dokuya geçişini kolaylaştırır. Kimyasal işaretler lökositlerin hasarlı bölgeye yönelmesine katkı sağlar.\n\nBu yanıt yalnız enfeksiyonlarda görülmez; steril doku hasarı da enflamasyonu başlatabilir. Dolayısıyla kızarıklık gözlemek tek başına belirli bir mikrobu tanımlamaz. Yerel yanıtın yararı ve dokuya olası zararı süresine, şiddetine ve nedenine bağlıdır. Süreci öğrenirken belirtiyi mekanizmayla eşleştirmek, bütün savunmayı tek bir hücre türünün faaliyetine indirgemeyi önler.",
      "intro": "Bir bölgenin kızarması ve şişmesi, savunma hücrelerinin dokuya ulaşmasını sağlayan yerel değişimlerle ilişkili olabilir.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Yerel enflamasyon yanıtı",
        "nodes": [
          "Damar genişlemesi ve geçirgenlik",
          "Dokuya sıvı ve hücrelerin ulaşması",
          "Hasara karşı yerel savunma yanıtı"
        ],
        "note": "Enflamasyon, enfeksiyon olmadan doku hasarıyla da başlayabilir."
      }
    }
  },
  {
    "key": "v57-tip-t03-q2",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Enflamasyon yalnız mikrop öldürmek değildir",
    "text": "Enflamasyonda damar geçirgenliğinin artması dokuya sıvı geçişini artırarak şişmeye katkı sağlayabilir.",
    "blank": "damar geçirgenliğinin artması",
    "wrong": [
      "damar geçirgenliğinin azalması",
      "doku sıvısının bütünüyle damara çekilmesi",
      "sıvı geçişinin tamamen kesilmesi"
    ],
    "explanation": "Sıvının damar dışına çıkışı ödemin mekanizmalarından biridir.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-2-barrier-defenses-and-the-innate-immune-response",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-03",
      "title": "Doğuştan savunmada yerel yanıt ve işaretleme"
    },
    "lessonTitle": "Doğuştan savunmada yerel yanıt ve işaretleme",
    "feedGroupKey": "v57-tip-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-tip-t03-q3",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Enflamasyon yalnız mikrop öldürmek değildir",
    "text": "Steril bir yaralanmada enflamasyon oluşabilmesi, enflamasyonun tek başına enfeksiyonu kanıtlamadığını gösterir.",
    "blank": "tek başına enfeksiyonu kanıtlamadığını",
    "wrong": [
      "her durumda mikrop gerektirdiğini",
      "yalnız bakteriyle oluştuğunu",
      "doku hasarı olmadan asla gelişmediğini"
    ],
    "explanation": "Doku hasarı, mikrop bulunmasa da yerel yanıtı başlatabilir.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-2-barrier-defenses-and-the-innate-immune-response",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-03",
      "title": "Doğuştan savunmada yerel yanıt ve işaretleme"
    },
    "lessonTitle": "Doğuştan savunmada yerel yanıt ve işaretleme",
    "feedGroupKey": "v57-tip-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-tip-t03-q4",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Mikrobun işaretlenmesi yutulmasını kolaylaştırabilir",
    "text": "Bir mikroorganizmanın fagositlerce tanınmasını kolaylaştıracak proteinlerle kaplanmasına opsonizasyon denir.",
    "blank": "opsonizasyon",
    "wrong": [
      "kemotaksi",
      "diyapedez",
      "degranülasyon"
    ],
    "explanation": "Opsoninler hedef ile fagosit arasında tanımayı kolaylaştırır.",
    "source": "https://openstax.org/books/microbiology/pages/17-2-chemical-defenses",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-03",
      "title": "Doğuştan savunmada yerel yanıt ve işaretleme"
    },
    "lessonTitle": "Doğuştan savunmada yerel yanıt ve işaretleme",
    "feedGroupKey": "v57-tip-t03-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Mikrobun işaretlenmesi yutulmasını kolaylaştırabilir",
      "source": "https://openstax.org/books/microbiology/pages/17-2-chemical-defenses",
      "text": "Bir savunma hücresinin hedefi bulması bazen yüzeyindeki işaretlerle kolaylaşır. Opsonizasyon, mikrobu fagositlerin tanımasını ve yutmasını kolaylaştıran moleküllerle kaplama sürecidir.\n\nKompleman sisteminin bazı bileşenleri ve belirli antikorlar bu işaretlemeye katkı sağlayabilir. Kompleman ayrıca enflamasyonun desteklenmesi ve uygun hedeflerde zar saldırı kompleksinin oluşması gibi farklı işlevler de taşır.\n\nOpsonizasyon ile mikrobu doğrudan parçalamak aynı basamak değildir. İşaretlenen hedefin ortadan kaldırılması için fagositin işlevi ve sonraki hücre içi süreçler gerekebilir. Bir deneyde yüzeye bağlanma arttığı hâlde öldürme değişmiyorsa tanıma ile öldürme ayrı ayrı değerlendirilmelidir. Bu ayrım, savunma proteinlerinin bütün etkilerini yalnız delik açma işlevine indirgemeyi engeller.",
      "intro": "Bir savunma hücresinin hedefi bulması bazen yüzeyindeki işaretlerle kolaylaşır.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Opsonizasyonun rolü",
        "nodes": [
          "Hedef yüzeyi opsoninle kaplanır",
          "Fagositin tanıması kolaylaşır",
          "Yutma ve öldürme ayrıca gerekir"
        ],
        "note": "Kompleman ve belirli antikorlar işaretlemeye katkı sağlayabilir."
      }
    }
  },
  {
    "key": "v57-tip-t03-q5",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Mikrobun işaretlenmesi yutulmasını kolaylaştırabilir",
    "text": "Komplemanla işaretlenme artıp fagositin yutma işlevi engellenirse, yalnız işaretleme artışından başarılı hücre içi öldürme sonucu çıkarılamaz.",
    "blank": "başarılı hücre içi öldürme",
    "wrong": [
      "fagositoz gereksiniminin kalkması",
      "bütün hedeflerde doğrudan zar parçalanması",
      "antikor üretiminin zorunlu artması"
    ],
    "explanation": "Opsonizasyon tanımayı destekler; yutma ve öldürme ayrı işlevsel basamaklardır.",
    "source": "https://openstax.org/books/microbiology/pages/17-2-chemical-defenses",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-03",
      "title": "Doğuştan savunmada yerel yanıt ve işaretleme"
    },
    "lessonTitle": "Doğuştan savunmada yerel yanıt ve işaretleme",
    "feedGroupKey": "v57-tip-t03-b",
    "feedHidden": true
  },
  {
    "key": "v57-tip-t04-q1",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Rastgele atama ile körleme aynı sorunu çözmez",
    "text": "Katılımcıların araştırma gruplarına şans mekanizmasıyla dağıtılması randomizasyon olarak adlandırılır.",
    "blank": "randomizasyon",
    "wrong": [
      "körleme",
      "rastgele örnekleme",
      "eşleştirme"
    ],
    "explanation": "Randomizasyon grup atama yöntemidir.",
    "source": "https://www.cdc.gov/field-epi-manual/php/chapters/design-conduct-analyze-field-studies.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-04",
      "title": "Klinik araştırmada karşılaştırmayı doğru okumak"
    },
    "lessonTitle": "Klinik araştırmada karşılaştırmayı doğru okumak",
    "feedGroupKey": "v57-tip-t04-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Rastgele atama ile körleme aynı sorunu çözmez",
      "source": "https://www.cdc.gov/field-epi-manual/php/chapters/design-conduct-analyze-field-studies.html",
      "text": "Bir araştırmada grupların rastgele kurulması ile katılımcının hangi grupta olduğunu bilmemesi farklı düzeneklerdir. Randomizasyon, bilinen ve bilinmeyen karıştırıcıları gruplar arasında dengelemeye yardım eder.\n\nKörleme ise beklenti, davranış veya sonuç değerlendirmesi nedeniyle oluşabilecek yanlılığı azaltmayı hedefler. Katılımcı, uygulayıcı ve değerlendirici için hangi bilginin saklandığı açıkça belirtilmelidir; tek bir kör ifadesi ayrıntıları her zaman anlatmaz.\n\nRastgele atama küçük örneklemde kusursuz eşitlik garanti etmez. Körleme de ölçümün otomatik olarak doğru olmasını sağlamaz. Bir çalışmayı okurken grup oluşturma, kayıp izlem ve sonuç tanımını ayrı ayrı incelemek gerekir. Bu yöntemler karşılaştırmanın güvenilirliğini artırabilir; ancak yorum yine uygulanan tasarımın ayrıntıları ve gözlenen verilerle sınırlıdır.",
      "intro": "Bir araştırmada grupların rastgele kurulması ile katılımcının hangi grupta olduğunu bilmemesi farklı düzeneklerdir.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Araştırmada iki farklı düzenek",
        "nodes": [
          "Randomizasyon: şansla grup atama",
          "Körleme: grup bilgisini saklama",
          "Farklı yanlılık kaynakları hedeflenir"
        ],
        "note": "Rastgele atama küçük örneklemde kusursuz denge garanti etmez."
      }
    }
  },
  {
    "key": "v57-tip-t04-q2",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Rastgele atama ile körleme aynı sorunu çözmez",
    "text": "Sonuç değerlendiricisinin grup bilgisinden habersiz tutulması değerlendirme yanlılığını azaltmaya yönelik körleme uygulamasıdır.",
    "blank": "körleme",
    "wrong": [
      "rastgele atama",
      "tabakalama",
      "izlem süresini eşitleme"
    ],
    "explanation": "Bilginin saklanması beklentinin değerlendirmeyi etkilemesini azaltabilir.",
    "source": "https://www.cdc.gov/field-epi-manual/php/chapters/design-conduct-analyze-field-studies.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-04",
      "title": "Klinik araştırmada karşılaştırmayı doğru okumak"
    },
    "lessonTitle": "Klinik araştırmada karşılaştırmayı doğru okumak",
    "feedGroupKey": "v57-tip-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-tip-t04-q3",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Rastgele atama ile körleme aynı sorunu çözmez",
    "text": "Randomizasyon yapılmış küçük bir çalışmada yaş ortalamalarının farklı çıkması, rastgele atamanın kusursuz denge garantisi vermediği bilgisiyle uyumludur.",
    "blank": "kusursuz denge garantisi vermediği",
    "wrong": [
      "hiç uygulanmış olamayacağı",
      "yalnız körlemeyle yapılabileceği",
      "her karıştırıcıyı kesin yok ettiği"
    ],
    "explanation": "Rastgele mekanizma dengeyi ortalamada destekler; küçük örneklemde rastlantısal farklar kalabilir.",
    "source": "https://www.cdc.gov/field-epi-manual/php/chapters/design-conduct-analyze-field-studies.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-04",
      "title": "Klinik araştırmada karşılaştırmayı doğru okumak"
    },
    "lessonTitle": "Klinik araştırmada karşılaştırmayı doğru okumak",
    "feedGroupKey": "v57-tip-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-tip-t04-q4",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Yüzde elli azalma kaç kişiyi etkiler?",
    "text": "Olay riski yüzde 12 değerinden yüzde 8 değerine düşerse mutlak risk azalması dört yüzde puanıdır.",
    "blank": "dört yüzde puanıdır",
    "wrong": [
      "yüzde 50’dir",
      "sekiz yüzde puanıdır",
      "yüzde 4 göreli azalmadır"
    ],
    "explanation": "Mutlak fark 12−8=4 yüzde puanıdır.",
    "source": "https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section6.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-04",
      "title": "Klinik araştırmada karşılaştırmayı doğru okumak"
    },
    "lessonTitle": "Klinik araştırmada karşılaştırmayı doğru okumak",
    "feedGroupKey": "v57-tip-t04-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Yüzde elli azalma kaç kişiyi etkiler?",
      "source": "https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section6.html",
      "text": "Bir riskin yarıya düşmesi büyük duyulabilir; fakat başlangıç riski bilinmeden kaç olayın önlendiği anlaşılamaz. Göreli risk oranı ile mutlak risk farkı farklı bilgiler taşır.\n\nKontrol grubunda olay yüzde 10, karşılaştırılan grupta yüzde 5 ise göreli risk 0,5 olur. Mutlak azalma beş yüzde puanıdır. Yüzde puanını yüzde değişimle karıştırmak etkinin büyüklüğünü olduğundan farklı gösterebilir.\n\nAynı göreli azalma, başlangıç riski yüzde 2 olduğunda yalnız bir yüzde puanı mutlak azalmaya karşılık gelir. Hesaplarda izlem süresi ve sonuç tanımı iki grupta uyumlu olmalıdır. Bu kavramlar araştırma bulgusunu anlatır; tek kişinin gelecekte kesin olay yaşayıp yaşamayacağını belirlemez ve nedensellik için çalışma tasarımı ayrıca değerlendirilir.",
      "intro": "Bir riskin yarıya düşmesi büyük duyulabilir; fakat başlangıç riski bilinmeden kaç olayın önlendiği anlaşılamaz.",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Aynı veride iki risk ölçüsü",
        "nodes": [
          "Kontrol %10; müdahale %5",
          "Göreli risk: 0,5",
          "Mutlak azalma: 5 yüzde puanı"
        ],
        "note": "Aynı sonuç tanımı ve izlem süresiyle karşılaştırma yapılır."
      }
    }
  },
  {
    "key": "v57-tip-t04-q5",
    "author": "lessogro",
    "course": "Tıp",
    "topic": "Yüzde elli azalma kaç kişiyi etkiler?",
    "text": "Aynı izlem süresinde kontrol riski yüzde 4 ve müdahale riski yüzde 2 ise göreli risk 0,5, mutlak risk azalması iki yüzde puanıdır.",
    "blank": "0,5, mutlak risk azalması iki yüzde puanıdır",
    "wrong": [
      "2, mutlak risk azalması iki yüzde puanıdır",
      "0,5, mutlak risk azalması yüzde 50 puandır",
      "0,02, mutlak risk azalması dört yüzde puanıdır"
    ],
    "explanation": "Göreli risk 2/4=0,5; mutlak fark 4−2=2 yüzde puanıdır.",
    "source": "https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section6.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-tip-04",
      "title": "Klinik araştırmada karşılaştırmayı doğru okumak"
    },
    "lessonTitle": "Klinik araştırmada karşılaştırmayı doğru okumak",
    "feedGroupKey": "v57-tip-t04-b",
    "feedHidden": true
  },
  {
    "key": "v57-teknoloji-t01-q1",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Son eklenen neden önce geri alınır?",
    "text": "Son giren öğeyi ilk çıkaran veri yapısı yığın olarak adlandırılır.",
    "blank": "yığın",
    "wrong": [
      "kuyruk",
      "öncelikli kuyruk",
      "sıralı liste"
    ],
    "explanation": "Yığın LIFO davranışı sağlar.",
    "source": "https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-01",
      "title": "Verinin işlenme sırasını seçmek"
    },
    "lessonTitle": "Verinin işlenme sırasını seçmek",
    "feedGroupKey": "v57-teknoloji-t01-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Son eklenen neden önce geri alınır?",
      "source": "https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks",
      "text": "Bir düzenleyicide son değişikliği geri almak istediğinde eski işlemlerin sırası önem taşır. Yığın, en son eklenen öğenin önce çıkarıldığı LIFO düzenini sağlayan soyut veri yapısıdır.\n\nYığının tepesine ekleme ve tepeden çıkarma temel işlemlerdir. İşlem geçmişi, parantez eşleme ve fonksiyon çağrıları gibi durumlar bu düzenle modellenebilir. Veri yapısının mantıksal davranışı ile bellekte hangi araçla kurulduğu aynı şey değildir.\n\nÖrneğin önce A, ardından B ve C eklenen bir yığından ilk C çıkar. Ara bir öğeye rastgele erişmek, yığının temel kullanım amacı değildir. Boş yığından çıkarma girişiminin nasıl ele alınacağı uygulamada tanımlanmalıdır. Sorularda her ekleme ve çıkarmadan sonra tepedeki öğeyi güncellemek, yalnız başlangıç dizisine bakmaktan daha güvenilir sonuç verir.",
      "intro": "Bir düzenleyicide son değişikliği geri almak istediğinde eski işlemlerin sırası önem taşır.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Yığından geri almak",
        "nodes": [
          "A ekle; sonra B ekle",
          "Tepedeki öğe B olur",
          "İlk çıkarılan B olur"
        ],
        "note": "LIFO: son eklenen öğe önce çıkar."
      }
    }
  },
  {
    "key": "v57-teknoloji-t01-q2",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Son eklenen neden önce geri alınır?",
    "text": "Boş yığına sırasıyla L, M ve N eklenip bir çıkarma yapılırsa çıkan öğe N olur.",
    "blank": "N olur",
    "wrong": [
      "L olur",
      "M olur",
      "hiçbiri olur"
    ],
    "explanation": "En son eklenen öğe yığının tepesindedir.",
    "source": "https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-01",
      "title": "Verinin işlenme sırasını seçmek"
    },
    "lessonTitle": "Verinin işlenme sırasını seçmek",
    "feedGroupKey": "v57-teknoloji-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-teknoloji-t01-q3",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Son eklenen neden önce geri alınır?",
    "text": "Boş yığına A, B eklenip bir öğe çıkarıldıktan sonra C eklenirse sonraki çıkarma C sonucunu verir.",
    "blank": "C sonucunu verir",
    "wrong": [
      "A sonucunu verir",
      "B sonucunu verir",
      "boş sonucu verir"
    ],
    "explanation": "İlk çıkarma B’yi alır; C eklendiğinde yeni tepe C olur.",
    "source": "https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-01",
      "title": "Verinin işlenme sırasını seçmek"
    },
    "lessonTitle": "Verinin işlenme sırasını seçmek",
    "feedGroupKey": "v57-teknoloji-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-teknoloji-t01-q4",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Yazıcı işleri neden sırayla ele alır?",
    "text": "İlk giren öğeyi ilk çıkaran temel kuyruk davranışı FIFO adıyla bilinir.",
    "blank": "FIFO",
    "wrong": [
      "LIFO",
      "önceliğe göre çıkarma",
      "rastgele çıkarma"
    ],
    "explanation": "FIFO, eklenme zamanına göre eski öğeyi önce işler.",
    "source": "https://docs.python.org/3/library/collections.html#collections.deque",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-01",
      "title": "Verinin işlenme sırasını seçmek"
    },
    "lessonTitle": "Verinin işlenme sırasını seçmek",
    "feedGroupKey": "v57-teknoloji-t01-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Yazıcı işleri neden sırayla ele alır?",
      "source": "https://docs.python.org/3/library/collections.html#collections.deque",
      "text": "Bir yazıcıya önce gönderilen belgenin önce işlenmesi isteniyorsa kuyruk uygun bir modeldir. Temel kuyruk davranışı FIFO, yani ilk girenin ilk çıkması düzenidir.\n\nYeni öğeler kuyruğun sonuna eklenir, çıkarılacak öğe baştan alınır. Bu mantık tek başına işlerin öncelik sırasını belirlemez; öncelikli kuyruk farklı bir seçim kuralı kullanır. Veri yapısının adını, gerçek sistemin bütün zamanlama politikasının garantisi saymamak gerekir.\n\nBir kuyruktan öğe çıkarıp yeni öğe eklemek, kalan eski öğeleri başta tutar. Çift uçlu kuyruk ise iki uçta da işlemleri destekleyebilir; bu araçla FIFO ya da LIFO davranışı kurulabilir. Soruda hangi uçtan ekleme ve çıkarma yapıldığını izlemek, benzer görünen işlem dizilerinin sonucunu ayırmayı sağlar.",
      "intro": "Bir yazıcıya önce gönderilen belgenin önce işlenmesi isteniyorsa kuyruk uygun bir modeldir.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Kuyrukta sırayı korumak",
        "nodes": [
          "A gelir; sonra B gelir",
          "Baştaki öğe A olur",
          "İlk çıkarılan A olur"
        ],
        "note": "FIFO: önce eklenen öğe önce çıkar."
      }
    }
  },
  {
    "key": "v57-teknoloji-t01-q5",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Yazıcı işleri neden sırayla ele alır?",
    "text": "Başlangıç kuyruğu K,L,M iken baştan bir öğe çıkarılıp sona N eklenirse sonraki çıkarma L sonucunu verir.",
    "blank": "L sonucunu verir",
    "wrong": [
      "K sonucunu verir",
      "M sonucunu verir",
      "N sonucunu verir"
    ],
    "explanation": "K ilk çıkarılır; kuyruk L,M,N olur ve sıradaki öğe L’dir.",
    "source": "https://docs.python.org/3/library/collections.html#collections.deque",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-01",
      "title": "Verinin işlenme sırasını seçmek"
    },
    "lessonTitle": "Verinin işlenme sırasını seçmek",
    "feedGroupKey": "v57-teknoloji-t01-b",
    "feedHidden": true
  },
  {
    "key": "v57-teknoloji-t02-q1",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Kendini çağıran işlem nerede durur?",
    "text": "Özyinelemeli çağrının yeni çağrı yapmadan sonuç verdiği koşula temel durum denir.",
    "blank": "temel durum",
    "wrong": [
      "özyinelemeli adım",
      "çağrı yığını",
      "döngü değişmezi"
    ],
    "explanation": "Temel durum çağrı zincirini sonlandırır.",
    "source": "https://developer.mozilla.org/en-US/docs/Glossary/Recursion",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-02",
      "title": "Özyineleme ve ağda katmanlı arama"
    },
    "lessonTitle": "Özyineleme ve ağda katmanlı arama",
    "feedGroupKey": "v57-teknoloji-t02-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Kendini çağıran işlem nerede durur?",
      "source": "https://developer.mozilla.org/en-US/docs/Glossary/Recursion",
      "text": "Bir problemi daha küçük benzer problemlere ayırmak çözümü sadeleştirebilir. Özyinelemede bir fonksiyon kendisini çağırır; ancak bu çağrıların duracağı erişilebilir bir temel durum gerekir.\n\nYalnız temel durum yazmak yeterli değildir. Her çağrı, uygun girdilerde o duruma yaklaşmalıdır. Pozitif sayıyı her adımda azaltan işlem sıfıra ulaşabilir; aynı sayıyı tekrar veren çağrı aynı noktada takılır.\n\nÖzyinelemeli çözüm her zaman en hızlı ya da en az bellek kullanan çözüm değildir. Çağrı yığını sınırlıdır ve bazı problemler döngüyle daha uygun çözülebilir. Bir işlem izinde önce temel durumu, sonra girdinin değişimini ve dönüşte yapılan işlemleri incelemek gerekir; yalnız kaç kez çağrıldığına bakmak sonucun nasıl biriktiğini açıklamayabilir.",
      "intro": "Bir problemi daha küçük benzer problemlere ayırmak çözümü sadeleştirebilir.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Sonlanan özyineleme",
        "nodes": [
          "Erişilebilir temel durum",
          "Daha küçük probleme çağrı",
          "Temel durumda sonuç döndürme"
        ],
        "note": "Her çağrının uygun girdilerde temel duruma yaklaşması gerekir."
      }
    }
  },
  {
    "key": "v57-teknoloji-t02-q2",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Kendini çağıran işlem nerede durur?",
    "text": "F(0)=2 ve n>0 için F(n)=F(n−1)+3 tanımında F(4)=14 bulunur.",
    "blank": "14",
    "wrong": [
      "11",
      "12",
      "17"
    ],
    "explanation": "Başlangıç değerine dört kez üç eklenir: 2+4·3.",
    "source": "https://developer.mozilla.org/en-US/docs/Glossary/Recursion",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-02",
      "title": "Özyineleme ve ağda katmanlı arama"
    },
    "lessonTitle": "Özyineleme ve ağda katmanlı arama",
    "feedGroupKey": "v57-teknoloji-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-teknoloji-t02-q3",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Kendini çağıran işlem nerede durur?",
    "text": "Temel durumu n=0 olan ve pozitif girdide sürekli n+1 ile kendini çağıran işlem, o girdilerde temel duruma yaklaşmaz.",
    "blank": "temel duruma yaklaşmaz",
    "wrong": [
      "her zaman bir adımda durur",
      "temel duruma kesin yaklaşır",
      "tam olarak n çağrıda sonlanır"
    ],
    "explanation": "Pozitif sayı artarken sıfıra ulaşmaz; tanımlanan durma koşulu erişilemez kalır.",
    "source": "https://developer.mozilla.org/en-US/docs/Glossary/Recursion",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-02",
      "title": "Özyineleme ve ağda katmanlı arama"
    },
    "lessonTitle": "Özyineleme ve ağda katmanlı arama",
    "feedGroupKey": "v57-teknoloji-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-teknoloji-t02-q4",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Ağda en az adımlı yolu katman katman aramak",
    "text": "Eş maliyetli kenarlara sahip grafikte genişlik öncelikli arama düğümleri başlangıca en az kenar sayısına göre katmanlar.",
    "blank": "en az kenar sayısına",
    "wrong": [
      "en az toplam ağırlığa her grafikte",
      "en yüksek düğüm derecesine",
      "en son eklenen kenara"
    ],
    "explanation": "BFS ilk önce bir, sonra iki kenar uzaklıktaki düğümleri keşfeder.",
    "source": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/resources/lecture-13-breadth-first-search-bfs/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-02",
      "title": "Özyineleme ve ağda katmanlı arama"
    },
    "lessonTitle": "Özyineleme ve ağda katmanlı arama",
    "feedGroupKey": "v57-teknoloji-t02-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Ağda en az adımlı yolu katman katman aramak",
      "source": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/resources/lecture-13-breadth-first-search-bfs/",
      "text": "Bir metro ağında en az duraklı yolu ararken önce yakındaki istasyonlara bakmak işe yarar. Genişlik öncelikli arama, başlangıç düğümünden erişilen düğümleri kenar sayısına göre katmanlar hâlinde keşfeder.\n\nTemel uygulamada kuyruk kullanılır. Düğüm keşfedildiğinde işaretlenmesi, aynı düğümün tekrar tekrar kuyruğa eklenmesini önler. Bütün kenarların eş maliyetli olduğu grafikte bulunan katman uzaklığı en az kenarlı yolu verir.\n\nKenar süreleri farklıysa en az kenar sayısı en kısa toplam süreyi garanti etmez. Bu durumda ağırlıkları dikkate alan uygun bir yöntem gerekir. Bir şemada komşuları dolaşma sırası aynı katmandaki ziyaret sırasını değiştirebilir; fakat başlangıçtan en az kenar uzaklıklarını değiştirmez. Aranan ölçütün ne olduğu algoritma seçimini belirler.",
      "intro": "Bir metro ağında en az duraklı yolu ararken önce yakındaki istasyonlara bakmak işe yarar.",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Genişlik öncelikli arama",
        "nodes": [
          "Başlangıç düğümünü keşfet",
          "Kuyrukla komşuları katmanla",
          "En az kenar uzaklıklarını bul"
        ],
        "note": "Bütün kenarların eş maliyetli olduğu grafikte en kısa yol ölçütüdür."
      }
    }
  },
  {
    "key": "v57-teknoloji-t02-q5",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Ağda en az adımlı yolu katman katman aramak",
    "text": "A–B–D yolunun kenarları 20 ve 20 dakika, A–C–E–D yolununkiler 2,2,2 dakika ise en az kenarlı yol en kısa süreli yol değildir.",
    "blank": "en kısa süreli yol değildir",
    "wrong": [
      "en kısa süreli yol olmak zorundadır",
      "bütün yollarla eşittir",
      "erişilemez olmak zorundadır"
    ],
    "explanation": "İki kenarlı yol 40, üç kenarlı yol 6 dakika sürer; kenar sayısı farklı ağırlıkları temsil etmez.",
    "source": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/resources/lecture-13-breadth-first-search-bfs/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-02",
      "title": "Özyineleme ve ağda katmanlı arama"
    },
    "lessonTitle": "Özyineleme ve ağda katmanlı arama",
    "feedGroupKey": "v57-teknoloji-t02-b",
    "feedHidden": true
  },
  {
    "key": "v57-teknoloji-t03-q1",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Önbellekte bulunmak güncel olmak değildir",
    "text": "HTTP yanıtındaki max-age=120 yönergesinde belirtilen zaman birimi saniyedir.",
    "blank": "saniyedir",
    "wrong": [
      "dakikadır",
      "saattir",
      "gündür"
    ],
    "explanation": "max-age değeri saniye cinsinden tazelik ömrünü belirtir.",
    "source": "https://www.rfc-editor.org/rfc/rfc9111.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-03",
      "title": "Önbellekte kopyanın ömrünü okumak"
    },
    "lessonTitle": "Önbellekte kopyanın ömrünü okumak",
    "feedGroupKey": "v57-teknoloji-t03-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Önbellekte bulunmak güncel olmak değildir",
      "source": "https://www.rfc-editor.org/rfc/rfc9111.html",
      "text": "Bir dosyanın tarayıcıda kopyası bulunması, her zaman o kopyanın kullanılabileceği anlamına gelmez. HTTP önbelleği, yanıtın saklanabilirliği ile yeniden kullanılmadan önceki tazelik süresini ayrı kurallarla değerlendirir.\n\nmax-age yönergesi uygun koşullarda yanıtın tazelik ömrünü saniye cinsinden belirler. Süresi dolan kopya otomatik olarak yok olmak zorunda değildir; sunucuyla yeniden doğrulanabilir. no-cache yönergesi de genel anlamda hiç saklama demek değildir.\n\nYeniden doğrulamada doğrulayıcı bilgileri kullanılarak içerik değişmemişse gövde tekrar aktarılmadan işlem tamamlanabilir. Ağ hızı ile içerik güncelliğini aynı ölçüt saymamak gerekir. Bir senaryoda kopyanın yaşı, ilgili yönergeler ve doğrulama yanıtı birlikte okunmalıdır; yalnız dosyanın indirilmiş olması karar vermeye yetmez.",
      "intro": "Bir dosyanın tarayıcıda kopyası bulunması, her zaman o kopyanın kullanılabileceği anlamına gelmez.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "HTTP kopyasının tazeliği",
        "nodes": [
          "Tazelik ömrü ve yaşı karşılaştır",
          "Süresi dolduysa doğrulama gerekebilir",
          "Değişmeyen içerik yeniden kullanılabilir"
        ],
        "note": "Saklanabilirlik ile doğrulama ve tazelik ayrı kurallardır."
      }
    }
  },
  {
    "key": "v57-teknoloji-t03-q2",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Önbellekte bulunmak güncel olmak değildir",
    "text": "Önbellek yaşı 80 saniye ve geçerli tazelik ömrü 200 saniye olan yanıtta kalan tazelik süresi 120 saniyedir.",
    "blank": "120 saniyedir",
    "wrong": [
      "280 saniyedir",
      "80 saniyedir",
      "200 saniyedir"
    ],
    "explanation": "Basitleştirilmiş koşullarda kalan süre 200−80 olur.",
    "source": "https://www.rfc-editor.org/rfc/rfc9111.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-03",
      "title": "Önbellekte kopyanın ömrünü okumak"
    },
    "lessonTitle": "Önbellekte kopyanın ömrünü okumak",
    "feedGroupKey": "v57-teknoloji-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-teknoloji-t03-q3",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Önbellekte bulunmak güncel olmak değildir",
    "text": "HTTP no-cache yönergesini her durumda hiç saklama olarak yorumlamak yanlıştır; saklanan yanıtın yeniden doğrulanması gerekebilir.",
    "blank": "yeniden doğrulanması",
    "wrong": [
      "zorunlu silinmesi",
      "doğrulamadan sürekli kullanılması",
      "yalnız tarayıcı kapandığında silinmesi"
    ],
    "explanation": "no-cache yeniden kullanım öncesi doğrulamayı gerektirir; no-store ile aynı değildir.",
    "source": "https://www.rfc-editor.org/rfc/rfc9111.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-03",
      "title": "Önbellekte kopyanın ömrünü okumak"
    },
    "lessonTitle": "Önbellekte kopyanın ömrünü okumak",
    "feedGroupKey": "v57-teknoloji-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-teknoloji-t03-q4",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Alan adı kaydının kopyası ne kadar tutulur?",
    "text": "DNS kaydında TTL=300 yazması, önbellek ömrü için beş dakikalık bir süre belirtir.",
    "blank": "beş dakikalık",
    "wrong": [
      "beş saatlik",
      "üç yüz dakikalık",
      "üç günlük"
    ],
    "explanation": "300 saniye beş dakikaya eşittir.",
    "source": "https://www.rfc-editor.org/rfc/rfc1035.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-03",
      "title": "Önbellekte kopyanın ömrünü okumak"
    },
    "lessonTitle": "Önbellekte kopyanın ömrünü okumak",
    "feedGroupKey": "v57-teknoloji-t03-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Alan adı kaydının kopyası ne kadar tutulur?",
      "source": "https://www.rfc-editor.org/rfc/rfc1035.html",
      "text": "Bir alan adı kaydı değiştirildiğinde herkes neden aynı anda yeni adresi görmez? DNS kayıtlarının önbellekte kullanılabileceği süre, TTL adı verilen yaşam süresi bilgisiyle sınırlandırılır.\n\nTTL saniye cinsindendir. Çözümleyici, aldığı kaydın kalan ömrünü izleyerek önbellekteki bilgiyi belirli süre yeniden kullanabilir. Bu süre sunucunun çalışacağına, ağın hızlı olacağına veya kaydın doğru kişiye ait olduğuna dair garanti vermez.\n\nYüksek TTL sorgu sayısını azaltabilir; düşük TTL ise değişikliklerin eski kopyalarda daha kısa süre kalmasına yardım edebilir. Daha önce dağıtılmış bir kaydın TTL değerini sonradan düşürmek, uzak önbelleklerdeki sayacı geriye dönük değiştirmez. Bir geçiş planında yeni ayarın ne zaman yayımlandığı ve eski kopyaların kalan süresi birlikte düşünülmelidir.",
      "intro": "Bir alan adı kaydı değiştirildiğinde herkes neden aynı anda yeni adresi görmez?",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "DNS önbelleğinde TTL",
        "nodes": [
          "Kayıt, TTL bilgisiyle alınır",
          "Kalan süre saniyelerle azalır",
          "Sorguda süresi dolmuş kayıt yenilenir"
        ],
        "note": "Yetkili sunucudaki yeni TTL, eski kopyayı geriye dönük değiştirmez."
      }
    }
  },
  {
    "key": "v57-teknoloji-t03-q5",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Alan adı kaydının kopyası ne kadar tutulur?",
    "text": "Uzak çözümleyici eski kaydı 600 saniyelik TTL ile yeni aldıktan hemen sonra yetkili sunucuda TTL düşürülürse eski kopyanın kalan süresi kendiliğinden geriye dönük kısalmaz.",
    "blank": "kendiliğinden geriye dönük kısalmaz",
    "wrong": [
      "bütün önbelleklerde hemen sıfırlanır",
      "yeni yetkili TTL ile anında eşitlenir",
      "önceki TTL süresi otomatik iki katına çıkar"
    ],
    "explanation": "Yeni TTL ancak yeni alınan bilgiye etki eder; önceden alınmış kaydın kendi sayacı sürer.",
    "source": "https://www.rfc-editor.org/rfc/rfc1035.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-03",
      "title": "Önbellekte kopyanın ömrünü okumak"
    },
    "lessonTitle": "Önbellekte kopyanın ömrünü okumak",
    "feedGroupKey": "v57-teknoloji-t03-b",
    "feedHidden": true
  },
  {
    "key": "v57-teknoloji-t04-q1",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Bilinmeyen değer neden sıfır değildir?",
    "text": "SQL tablosunda bilinmeyen yaş için kullanılan NULL değeri sıfırla aynı değildir.",
    "blank": "sıfırla aynı değildir",
    "wrong": [
      "daima sıfırdır",
      "daima boş metindir",
      "daima yanlış mantıksal değerdir"
    ],
    "explanation": "NULL eksik veya bilinmeyen bilgiyi temsil eder.",
    "source": "https://www.postgresql.org/docs/current/functions-comparison.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-04",
      "title": "Veritabanında bilinmeyen değer ve arama maliyeti"
    },
    "lessonTitle": "Veritabanında bilinmeyen değer ve arama maliyeti",
    "feedGroupKey": "v57-teknoloji-t04-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Bilinmeyen değer neden sıfır değildir?",
      "source": "https://www.postgresql.org/docs/current/functions-comparison.html",
      "text": "Bir tabloda boş bırakılmış yaş alanı, kişinin sıfır yaşında olduğunu söylemez. SQL’de NULL genellikle bilinmeyen veya eksik değeri temsil eder; sıfır ve boş metinle aynı değildir.\n\nOlağan karşılaştırmada bir değeri NULL ile eşitlemek doğru ya da yanlış yerine bilinmeyen sonuç üretebilir. NULL denetimi için IS NULL gibi uygun ifade kullanılır. WHERE koşulu yalnız doğru olan satırları tuttuğundan bu ayrım sonucu etkiler.\n\nİki kaydın yaş alanı da NULL olduğunda yaşlarının eşit olduğu çıkarılamaz; yalnız ikisi de bilinmiyordur. Gerçek bir sıfır değerini NULL’a dönüştürmek veya eksikliği sıfırla doldurmak analiz anlamını değiştirebilir. Önce alanın iş anlamı ve eksiklik nedeni açıklanmalı, ardından karşılaştırma ve hesaplama davranışı buna göre seçilmelidir.",
      "intro": "Bir tabloda boş bırakılmış yaş alanı, kişinin sıfır yaşında olduğunu söylemez.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "NULL ile gerçek değeri ayırmak",
        "nodes": [
          "NULL: bilinmeyen veya eksik",
          "Sıfır: bilinen sayısal değer",
          "NULL denetimi: IS NULL"
        ],
        "note": "Olağan eşitlik karşılaştırması NULL ile bilinmeyen sonuç verebilir."
      }
    }
  },
  {
    "key": "v57-teknoloji-t04-q2",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Bilinmeyen değer neden sıfır değildir?",
    "text": "Bir alanın NULL olup olmadığını denetlemek için olağan eşitlik yerine IS NULL ifadesi kullanılır.",
    "blank": "IS NULL",
    "wrong": [
      "= NULL",
      "< NULL",
      "+ NULL"
    ],
    "explanation": "Olağan karşılaştırmalar NULL ile bilinmeyen sonuç verebilir; IS NULL uygun denetimdir.",
    "source": "https://www.postgresql.org/docs/current/functions-comparison.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-04",
      "title": "Veritabanında bilinmeyen değer ve arama maliyeti"
    },
    "lessonTitle": "Veritabanında bilinmeyen değer ve arama maliyeti",
    "feedGroupKey": "v57-teknoloji-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-teknoloji-t04-q3",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Bilinmeyen değer neden sıfır değildir?",
    "text": "İki kaydın yaşının da NULL olması yaşlarının eşit olduğunu kanıtlamaz.",
    "blank": "eşit olduğunu kanıtlamaz",
    "wrong": [
      "eşit olduğunu kesin kanıtlar",
      "ikisini de sıfır yapar",
      "ikisini de aynı kişiye dönüştürür"
    ],
    "explanation": "İki bilinmeyen değer aynı gerçek değeri taşımak zorunda değildir.",
    "source": "https://www.postgresql.org/docs/current/functions-comparison.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-04",
      "title": "Veritabanında bilinmeyen değer ve arama maliyeti"
    },
    "lessonTitle": "Veritabanında bilinmeyen değer ve arama maliyeti",
    "feedGroupKey": "v57-teknoloji-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-teknoloji-t04-q4",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "İndeks aramayı hızlandırırken başka neye mal olur?",
    "text": "Bir tabloya indeks eklemek aramaya yardımcı olabilirken ek depolama gerektirir.",
    "blank": "ek depolama",
    "wrong": [
      "sıfır bakım maliyeti",
      "yalnız geçici oturum belleği",
      "her sorguda tam tablo kopyası"
    ],
    "explanation": "İndeks tablodan ayrı tutulan ek veri yapısıdır.",
    "source": "https://www.postgresql.org/docs/current/indexes-intro.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-04",
      "title": "Veritabanında bilinmeyen değer ve arama maliyeti"
    },
    "lessonTitle": "Veritabanında bilinmeyen değer ve arama maliyeti",
    "feedGroupKey": "v57-teknoloji-t04-b",
    "feedHidden": false,
    "feedCard": {
      "title": "İndeks aramayı hızlandırırken başka neye mal olur?",
      "source": "https://www.postgresql.org/docs/current/indexes-intro.html",
      "text": "Kalın bir kitabın dizini aranan bölümü bulmayı kolaylaştırır. Veritabanı indeksi de uygun sorgularda bütün satırları taramaya kıyasla daha az veri inceleyerek sonuca ulaşmayı sağlayabilir.\n\nBunun karşılığında indeks ek depolama kullanır ve kayıt değişikliklerinde güncel tutulur. Çok indeks oluşturmak bütün işlemleri otomatik hızlandırmaz; ekleme, güncelleme ve silme maliyetleri artabilir. Sorgunun koşulları ve veri dağılımı hangi indeksin yararlı olacağını etkiler.\n\nBir tablonun çoğu satırı isteniyorsa sıralı tarama daha uygun olabilir. Sorgu planlayıcısının indeks seçmemesi bu nedenle tek başına hata değildir. Performans kararında gerçek erişim örüntüsü, seçicilik ve güncelleme sıklığı birlikte değerlendirilir. İndeks bulunmasını, sonuçların ayrıca sıralama talebi olmadan kesin sırayla döneceğinin garantisi olarak yorumlamamak gerekir.",
      "intro": "Kalın bir kitabın dizini aranan bölümü bulmayı kolaylaştırır.",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "İndeksin yararı ve maliyeti",
        "nodes": [
          "Uygun aramada daha az okuma",
          "Ek depolama gereksinimi",
          "Yazma sırasında güncelleme maliyeti"
        ],
        "note": "Sorgu planında en uygun yol veri dağılımına ve koşullara bağlıdır."
      }
    }
  },
  {
    "key": "v57-teknoloji-t04-q5",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "İndeks aramayı hızlandırırken başka neye mal olur?",
    "text": "Satırların neredeyse tamamını isteyen bir sorguda planlayıcının sıralı taramayı seçmesi maliyet açısından uygun olabilir.",
    "blank": "maliyet açısından uygun olabilir",
    "wrong": [
      "her durumda hatalıdır",
      "indeksin kesin bozuk olduğunu gösterir",
      "tablonun kesin indeks içermediğini gösterir"
    ],
    "explanation": "Çok sayıda satıra erişimde indeks üzerinden dağınık okuma yerine sıralı tarama daha ucuz olabilir.",
    "source": "https://www.postgresql.org/docs/current/indexes-intro.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-teknoloji-04",
      "title": "Veritabanında bilinmeyen değer ve arama maliyeti"
    },
    "lessonTitle": "Veritabanında bilinmeyen değer ve arama maliyeti",
    "feedGroupKey": "v57-teknoloji-t04-b",
    "feedHidden": true
  },
  {
    "key": "v57-mimari-t01-q1",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Çatı sağlamken bağlantı neden kritik olabilir?",
    "text": "Yapıya gelen kuvvetlerin elemanlar ve bağlantılar üzerinden temele ulaşan zincirine yük yolu denir.",
    "blank": "yük yolu",
    "wrong": [
      "dilatasyon derzi",
      "dolaşım aksı",
      "modül ızgarası"
    ],
    "explanation": "Yük yolu kuvvet aktarımının sürekliliğini tanımlar.",
    "source": "https://www.fema.gov/sites/default/files/2020-08/fema55_volii_combined_rev.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-01",
      "title": "Yükün zemine yolculuğu ve geometrik kararlılık"
    },
    "lessonTitle": "Yükün zemine yolculuğu ve geometrik kararlılık",
    "feedGroupKey": "v57-mimari-t01-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Çatı sağlamken bağlantı neden kritik olabilir?",
      "source": "https://www.fema.gov/sites/default/files/2020-08/fema55_volii_combined_rev.pdf",
      "text": "Bir yapıda tek bir güçlü eleman bütün sistemi güvenli yapmaz. Yükün uygulandığı yüzeyden temele ve zemine aktarılabilmesi için elemanlar arasında süreklilik gösteren bir taşıma yolu gerekir.\n\nÇatıdan duvara, döşemeden düşey taşıyıcılara ve temele uzanan bu zincirde bağlantılar da kuvvet aktarır. Bir birleşimin kopması, sağlam görünen komşu elemanların beklenen görevi birlikte yapmasını engelleyebilir. Düşey yükler kadar yatay ve kaldırıcı etkiler de düşünülür.\n\nYük yolu çizmek, mimari biçim ile taşıyıcı sistem arasındaki ilişkiyi görünür kılar. Bir elemanı kaldırmanın etkisi yalnız o elemanın ağırlığı değildir; aktardığı kuvvetlerin gideceği yer de değişebilir. Örneğin büyük bir açıklık, üstteki yüklerin kenarlara aktarılacağı yeni taşıyıcı düzeni ve birleşim ayrıntılarını gerektirebilir.",
      "intro": "Bir yapıda tek bir güçlü eleman bütün sistemi güvenli yapmaz.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Sürekli yük yolu",
        "nodes": [
          "Çatı ve döşemeye gelen yükler",
          "Elemanlar ve bağlantılar",
          "Temel üzerinden zemine aktarım"
        ],
        "note": "Yük aktarımında birleşimler de zincirin taşıyıcı halkalarıdır."
      }
    }
  },
  {
    "key": "v57-mimari-t01-q2",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Çatı sağlamken bağlantı neden kritik olabilir?",
    "text": "Çatı ve duvar yeterli görünse bile aralarındaki bağlantının kopması yük aktarım sürekliliğini bozabilir.",
    "blank": "yük aktarım sürekliliğini",
    "wrong": [
      "yalnız elemanların kendi ağırlığını",
      "zeminin taşıma gücünü doğrudan",
      "malzemenin elastisite modülünü doğrudan"
    ],
    "explanation": "Birleşim, kuvvet zincirinin taşıyıcı halkalarından biridir.",
    "source": "https://www.fema.gov/sites/default/files/2020-08/fema55_volii_combined_rev.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-01",
      "title": "Yükün zemine yolculuğu ve geometrik kararlılık"
    },
    "lessonTitle": "Yükün zemine yolculuğu ve geometrik kararlılık",
    "feedGroupKey": "v57-mimari-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-mimari-t01-q3",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Çatı sağlamken bağlantı neden kritik olabilir?",
    "text": "Bir taşıyıcı elemanın kaldırılmasını incelerken kendi ağırlığına ek olarak aktardığı kuvvetlerin yeni yolu değerlendirilmelidir.",
    "blank": "aktardığı kuvvetlerin yeni yolu",
    "wrong": [
      "yalnız görünen kesit rengi",
      "yalnız kat yüksekliği",
      "yalnız toplam eleman sayısı"
    ],
    "explanation": "Eleman kaldırılınca yükler başka elemanlara ve bağlantılara yönelmek zorundadır.",
    "source": "https://www.fema.gov/sites/default/files/2020-08/fema55_volii_combined_rev.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-01",
      "title": "Yükün zemine yolculuğu ve geometrik kararlılık"
    },
    "lessonTitle": "Yükün zemine yolculuğu ve geometrik kararlılık",
    "feedGroupKey": "v57-mimari-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-mimari-t01-q4",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Bir çerçeveye çapraz eklemek neyi değiştirir?",
    "text": "Mafsallı dörtgen çerçeveye uygun çapraz eklenmesi üçgenleme yoluyla geometrik kararlılığı artırabilir.",
    "blank": "üçgenleme",
    "wrong": [
      "yalnız kütle ekleme",
      "yalnız esnek mafsal ekleme",
      "yalnız çubukları kısaltmadan yeniden adlandırma"
    ],
    "explanation": "Çapraz, dörtgenin çubuk boyları değişmeden yana yatma serbestliğini sınırlayabilir.",
    "source": "https://www.teachengineering.org/lessons/cub_trusses_lesson01",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-01",
      "title": "Yükün zemine yolculuğu ve geometrik kararlılık"
    },
    "lessonTitle": "Yükün zemine yolculuğu ve geometrik kararlılık",
    "feedGroupKey": "v57-mimari-t01-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir çerçeveye çapraz eklemek neyi değiştirir?",
      "source": "https://www.teachengineering.org/lessons/cub_trusses_lesson01",
      "text": "Mafsallı çubuklardan kurulan dikdörtgen yanlara kolayca yatabilirken üçgen biçimini daha iyi korur. Üçgenleme, çubuk boyları değişmeden oluşabilecek geometrik biçim değişimini sınırlamak için kullanılır.\n\nDikdörtgene uygun bir çapraz eklendiğinde iki üçgen oluşur. İdeal kafes modelinde yüklerin düğümlerde etkidiği ve bağlantıların mafsallı olduğu varsayımıyla çubuklar ağırlıkla eksenel çekme veya basınç taşır. Modelin varsayımları gerçek birleşim ayrıntılarıyla uyumlu değerlendirilmelidir.\n\nYalnız üçgen çizmek bütün dayanım sorunlarını çözmez; elemanların kesiti, burkulması, malzemesi ve mesnetleri de önemlidir. Geometrik kararlılık ile yeterli taşıma kapasitesi ayrı sorulardır. Bir makette biçimin korunması, aynı şeklin her ölçekte her yükü taşıyacağını göstermez; ölçek ve kuvvetler ayrıca hesaba katılır.",
      "intro": "Mafsallı çubuklardan kurulan dikdörtgen yanlara kolayca yatabilirken üçgen biçimini daha iyi korur.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Mafsallı dörtgeni üçgenlemek",
        "nodes": [
          "Dörtgende biçim değişimi olabilir",
          "Uygun çaprazla üçgenler oluşur",
          "Geometrik kararlılık artabilir"
        ],
        "note": "Eleman dayanımı, burkulma ve mesnetler ayrıca değerlendirilir."
      }
    }
  },
  {
    "key": "v57-mimari-t01-q5",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Bir çerçeveye çapraz eklemek neyi değiştirir?",
    "text": "Geometrik olarak kararlı bir kafeste ince basınç çubuğunun burkulabilmesi, kararlılık ile taşıma kapasitesinin ayrı değerlendirilmesi gerektiğini gösterir.",
    "blank": "kararlılık ile taşıma kapasitesinin ayrı değerlendirilmesi",
    "wrong": [
      "geometrik kararlılığın kapasiteyi garanti etmesi",
      "burkulmanın yalnız çekmede oluşması",
      "çubuk boyunun kapasiteye etkisiz olması"
    ],
    "explanation": "Şeklin mekanizma olmaması, eleman dayanımının ve burkulma kapasitesinin yeterli olduğunu kanıtlamaz.",
    "source": "https://www.teachengineering.org/lessons/cub_trusses_lesson01",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-01",
      "title": "Yükün zemine yolculuğu ve geometrik kararlılık"
    },
    "lessonTitle": "Yükün zemine yolculuğu ve geometrik kararlılık",
    "feedGroupKey": "v57-mimari-t01-b",
    "feedHidden": true
  },
  {
    "key": "v57-mimari-t02-q1",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Eğilen kirişin her lifi aynı biçimde mi uzar?",
    "text": "Homojen elastik kirişin saf eğilme modelinde boyuna şekil değiştirmenin sıfır olduğu çizgi nötr eksendir.",
    "blank": "nötr eksendir",
    "wrong": [
      "basınç dış lifidir",
      "çekme dış lifidir",
      "kesitin üst kenarıdır"
    ],
    "explanation": "Nötr eksen uzayan ve kısalan bölgeleri ayırır.",
    "source": "https://engineeringmechanicsoer.github.io/StrengthBook/Chapter%209.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-02",
      "title": "Kirişte eğilme ve kesit geometrisi"
    },
    "lessonTitle": "Kirişte eğilme ve kesit geometrisi",
    "feedGroupKey": "v57-mimari-t02-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Eğilen kirişin her lifi aynı biçimde mi uzar?",
      "source": "https://engineeringmechanicsoer.github.io/StrengthBook/Chapter%209.html",
      "text": "Bir kiriş eğildiğinde kesitin bir tarafı uzarken diğer tarafı kısalabilir. Basit elastik eğilme modelinde arada boy değişiminin sıfır olduğu nötr eksen bulunur.\n\nDüzlem kesitlerin düzlem kaldığı varsayımı altında boyuna şekil değiştirme nötr eksenden uzaklıkla değişir. Homojen doğrusal elastik kirişte eğilme gerilmesi de bu uzaklıkla orantılıdır. En dış liflerde gerilme büyüklüğü genellikle en yüksek olur.\n\nNötr eksende boyuna eğilme gerilmesinin sıfır olması, bütün gerilme türlerinin sıfır olduğu anlamına gelmez. Kesme etkileri ayrıca bulunabilir. Çekme tarafı, momentin yönü ters çevrilince değişebilir. Bir çizimde üst tarafı her durumda basınç bölgesi saymak yerine yük ve mesnet düzeninin oluşturduğu eğilmeyi izlemek gerekir.",
      "intro": "Bir kiriş eğildiğinde kesitin bir tarafı uzarken diğer tarafı kısalabilir.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Elastik eğilmede kesit",
        "nodes": [
          "Bir taraf uzar",
          "Nötr eksende boyuna uzama sıfır",
          "Diğer taraf kısalır"
        ],
        "note": "Boyuna eğilme gerilmesinin sıfırı, bütün gerilmelerin sıfırı değildir."
      }
    }
  },
  {
    "key": "v57-mimari-t02-q2",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Eğilen kirişin her lifi aynı biçimde mi uzar?",
    "text": "Aynı kesitte nötr eksenden uzaklık iki katına çıkarsa basit elastik eğilmede boyuna gerilme büyüklüğü iki katına çıkar.",
    "blank": "iki katına çıkar",
    "wrong": [
      "dört katına çıkar",
      "yarıya iner",
      "değişmeden kalır"
    ],
    "explanation": "σ=My/I bağıntısında aynı M ve I için gerilme y ile orantılıdır.",
    "source": "https://engineeringmechanicsoer.github.io/StrengthBook/Chapter%209.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-02",
      "title": "Kirişte eğilme ve kesit geometrisi"
    },
    "lessonTitle": "Kirişte eğilme ve kesit geometrisi",
    "feedGroupKey": "v57-mimari-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-mimari-t02-q3",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Eğilen kirişin her lifi aynı biçimde mi uzar?",
    "text": "Nötr eksende boyuna eğilme gerilmesinin sıfır olması, kesme gerilmesinin de sıfır olmasını zorunlu kılmaz.",
    "blank": "zorunlu kılmaz",
    "wrong": [
      "her durumda zorunlu kılar",
      "kesmenin her noktada sabitliğini kanıtlar",
      "kirişte hiç yük olmadığını gösterir"
    ],
    "explanation": "Boyuna eğilme ile kesme farklı gerilme bileşenleridir.",
    "source": "https://engineeringmechanicsoer.github.io/StrengthBook/Chapter%209.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-02",
      "title": "Kirişte eğilme ve kesit geometrisi"
    },
    "lessonTitle": "Kirişte eğilme ve kesit geometrisi",
    "feedGroupKey": "v57-mimari-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-mimari-t02-q4",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Kesitte malzemenin yeri neden miktarı kadar önemlidir?",
    "text": "Basit kiriş modelinde malzeme elastisite modülü ile kesit geometrisini birleştiren eğilme rijitliği EI çarpımıdır.",
    "blank": "EI",
    "wrong": [
      "E/I",
      "E+I",
      "I/E"
    ],
    "explanation": "E malzemeyi, I kesitin ilgili eksene göre alan dağılımını temsil eder.",
    "source": "https://engineeringlibrary.org/reference/simple-beam-bending-air-force-stress-manual",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-02",
      "title": "Kirişte eğilme ve kesit geometrisi"
    },
    "lessonTitle": "Kirişte eğilme ve kesit geometrisi",
    "feedGroupKey": "v57-mimari-t02-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Kesitte malzemenin yeri neden miktarı kadar önemlidir?",
      "source": "https://engineeringlibrary.org/reference/simple-beam-bending-air-force-stress-manual",
      "text": "Aynı malzeme miktarıyla iki kiriş farklı eğilme davranışı gösterebilir. Kesit alanının nötr eksene göre nasıl dağıldığı, alanın ikinci momenti üzerinden eğilme rijitliğini etkiler.\n\nBasit kiriş teorisinde eğilme rijitliği EI çarpımıyla ifade edilir. E malzemeye, I kesit geometrisine aittir. Dikdörtgen kesitte yatay eksene göre I=bh³/12 olduğundan kesit yüksekliğinin etkisi küplü biçimde ortaya çıkar.\n\nGenişliği sabit tutup yüksekliği iki katına çıkarmak bu eksene göre I değerini sekiz katına çıkarır; fakat kesit alanı yalnız iki katına çıkar. Kirişin yönü değiştirildiğinde aynı kesitin güçlü ve zayıf eksen davranışı farklılaşabilir. Taşıma kapasitesini tek bu sayıdan çıkarmamak gerekir; malzeme sınırları ve kararlılık da önemlidir.",
      "intro": "Aynı malzeme miktarıyla iki kiriş farklı eğilme davranışı gösterebilir.",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Dikdörtgen kesitte yüksekliğin etkisi",
        "nodes": [
          "Alan: A=bh",
          "Alan ikinci momenti: I=bh³/12",
          "Eğilme rijitliği: EI"
        ],
        "note": "İfadeler ilgili yatay merkez ekseni için basit kiriş modeline aittir."
      }
    }
  },
  {
    "key": "v57-mimari-t02-q5",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Kesitte malzemenin yeri neden miktarı kadar önemlidir?",
    "text": "Dikdörtgen kesitin genişliği korunup yüksekliği üç katına çıkarılırsa ilgili yatay eksene göre alanın ikinci momenti yirmi yedi katına çıkar.",
    "blank": "yirmi yedi katına",
    "wrong": [
      "üç katına",
      "dokuz katına",
      "altı katına"
    ],
    "explanation": "I=bh³/12 olduğundan yükseklik çarpanı 3³ olarak yansır.",
    "source": "https://engineeringlibrary.org/reference/simple-beam-bending-air-force-stress-manual",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-02",
      "title": "Kirişte eğilme ve kesit geometrisi"
    },
    "lessonTitle": "Kirişte eğilme ve kesit geometrisi",
    "feedGroupKey": "v57-mimari-t02-b",
    "feedHidden": true
  },
  {
    "key": "v57-mimari-t03-q1",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Ahşap her yönde aynı miktarda küçülmez",
    "text": "Ahşabın mekanik ve boyutsal özelliklerinin yöne göre değişmesi anizotropi olarak adlandırılır.",
    "blank": "anizotropi",
    "wrong": [
      "izotropi",
      "homojenlik",
      "süneklik"
    ],
    "explanation": "Anizotropik malzeme farklı doğrultularda aynı özellikleri göstermez.",
    "source": "https://research.fs.usda.gov/fpl/wood-handbook",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-03",
      "title": "Ahşapta nem, betonda hidratasyon"
    },
    "lessonTitle": "Ahşapta nem, betonda hidratasyon",
    "feedGroupKey": "v57-mimari-t03-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Ahşap her yönde aynı miktarda küçülmez",
      "source": "https://research.fs.usda.gov/fpl/wood-handbook",
      "text": "Ahşap bir elemanın nem kaybetmesi, boyutlarını her yönde aynı oranda değiştirmez. Lif doğrultusu, radyal doğrultu ve teğetsel doğrultudaki davranışlar farklıdır; malzeme anizotropiktir.\n\nLif doygunluğu altındaki nem değişimlerinde liflere dik yönlerdeki büzülme, lif boyunca olan değişimden genellikle daha büyüktür. Kesilme yönü ve yıllık halkaların yerleşimi tahtanın biçim değiştirmesini etkileyebilir. Aynı ölçüdeki iki parçanın farklı dönmesi bu nedenle şaşırtıcı değildir.\n\nBirleşimler tasarlanırken nem koşulları ve olası hareket payları dikkate alınır. Ahşabı tümüyle hareketsiz, tek tip bir malzeme gibi düşünmek ayrıntılarda sorun yaratabilir. Nem davranışı tür, ürün ve kullanım ortamına bağlıdır; genel eğilimler belirli bir elemanın tam kaç milimetre değişeceğini tek başına söylemez.",
      "intro": "Ahşap bir elemanın nem kaybetmesi, boyutlarını her yönde aynı oranda değiştirmez.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Ahşapta yönlere göre nem hareketi",
        "nodes": [
          "Lif boyunca değişim genelde küçük",
          "Liflere dik değişim daha büyük",
          "Kesim yönü çarpılmayı etkiler"
        ],
        "note": "Eğilimler nem düzeyi, tür ve ürüne bağlı olarak değerlendirilir."
      }
    }
  },
  {
    "key": "v57-mimari-t03-q2",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Ahşap her yönde aynı miktarda küçülmez",
    "text": "Ahşapta olağan nem değişiminde liflere dik büzülme, lif boyunca büzülmeden genellikle daha büyüktür.",
    "blank": "daha büyüktür",
    "wrong": [
      "daima sıfırdır",
      "her nem düzeyinde eşittir",
      "genellikle daha küçüktür"
    ],
    "explanation": "Odunun enine ve boyuna nem hareketleri belirgin farklıdır.",
    "source": "https://research.fs.usda.gov/fpl/wood-handbook",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-03",
      "title": "Ahşapta nem, betonda hidratasyon"
    },
    "lessonTitle": "Ahşapta nem, betonda hidratasyon",
    "feedGroupKey": "v57-mimari-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-mimari-t03-q3",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Ahşap her yönde aynı miktarda küçülmez",
    "text": "Aynı türden kesilmiş iki tahtanın nem değişiminde farklı çarpılması, yıllık halkaların kesite göre yönünün farklı olmasıyla ilişkili olabilir.",
    "blank": "yıllık halkaların kesite göre yönünün",
    "wrong": [
      "yalnız toplam boyların eşitliğiyle",
      "yalnız dış yüzey renginin aynı olmasıyla",
      "lif yönünün bütün kesitlerde özdeş davranmasıyla"
    ],
    "explanation": "Radyal ve teğetsel büzülmenin farklı olması kesim yönünü önemli kılar.",
    "source": "https://research.fs.usda.gov/fpl/wood-handbook",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-03",
      "title": "Ahşapta nem, betonda hidratasyon"
    },
    "lessonTitle": "Ahşapta nem, betonda hidratasyon",
    "feedGroupKey": "v57-mimari-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-mimari-t03-q4",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Betonun güçlenmesi yalnız kuruması değildir",
    "text": "Yeni betonun özelliklerini geliştiren çimento-su tepkimeleri hidratasyon adıyla anılır.",
    "blank": "hidratasyon",
    "wrong": [
      "yalnız buharlaşma",
      "karbonatlaşma tek başına",
      "yalnız priz öncesi çökelme"
    ],
    "explanation": "Çimento suyla tepkimeye girerek bağlayıcı hidrat ürünlerini oluşturur.",
    "source": "https://www.concrete.org/frequentlyaskedquestions.aspx?faqid=789",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-03",
      "title": "Ahşapta nem, betonda hidratasyon"
    },
    "lessonTitle": "Ahşapta nem, betonda hidratasyon",
    "feedGroupKey": "v57-mimari-t03-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Betonun güçlenmesi yalnız kuruması değildir",
      "source": "https://www.concrete.org/frequentlyaskedquestions.aspx?faqid=789",
      "text": "Yeni betonun dayanım kazanmasını yalnız suyun uçmasına bağlamak yanıltıcıdır. Çimento ile su arasındaki hidratasyon tepkimeleri, sertleşmenin ve iç yapının gelişmesinin temel parçalarındandır.\n\nKür, erken dönemde uygun nem ve sıcaklık koşullarını korumayı hedefler. Aşırı erken su kaybı hidratasyonu sınırlayabilir ve istenen özelliklerin gelişmesini olumsuz etkileyebilir. Bu yüzden kuru görünmek, yeterli dayanım kazanmış olmakla eş anlamlı değildir.\n\nKarışımın bileşimi, çevre sıcaklığı ve uygulama koşulları gerekli bakım düzenini etkiler. Tek bir bekleme süresini bütün betonlar için evrensel kural saymamak gerekir. Bir gözlem sorusunda yüzeyin görünümü ile içteki kimyasal gelişimi ayırmak önemlidir. Kür, sonradan su ekleyerek bütün hataları otomatik düzelten bir işlem olarak da düşünülmemelidir.",
      "intro": "Yeni betonun dayanım kazanmasını yalnız suyun uçmasına bağlamak yanıltıcıdır.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Betonda dayanım gelişimi",
        "nodes": [
          "Çimento ve su tepkimeye girer",
          "Hidrat ürünleri gelişir",
          "Kür nem ve sıcaklığı korur"
        ],
        "note": "Yüzeyin kuru görünmesi yeterli dayanım kazanıldığını kanıtlamaz."
      }
    }
  },
  {
    "key": "v57-mimari-t03-q5",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Betonun güçlenmesi yalnız kuruması değildir",
    "text": "Beton yüzeyinin kuru görünmesi yeterli dayanımı kanıtlamaz; çünkü erken su kaybı hidratasyonu sınırlayabilir.",
    "blank": "hidratasyonu sınırlayabilir",
    "wrong": [
      "bütün hidratasyonu zorunlu tamamlar",
      "nemin dayanım gelişimine etkisini kaldırır",
      "çimento miktarını kendiliğinden artırır"
    ],
    "explanation": "Kürün nemi koruma amacı, su kaybının kimyasal gelişimi aksatabilmesidir.",
    "source": "https://www.concrete.org/frequentlyaskedquestions.aspx?faqid=789",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-03",
      "title": "Ahşapta nem, betonda hidratasyon"
    },
    "lessonTitle": "Ahşapta nem, betonda hidratasyon",
    "feedGroupKey": "v57-mimari-t03-b",
    "feedHidden": true
  },
  {
    "key": "v57-mimari-t04-q1",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Bir duvarın boşluğu neden bütünlüğü etkiler?",
    "text": "Yangın veya duman yayılmasını mekânsal bariyerlerle sınırlama yaklaşımına kompartımanlama denir.",
    "blank": "kompartımanlama",
    "wrong": [
      "dumanı yalnız seyreltme",
      "yalnız mekanik soğutma",
      "doğal aydınlatma"
    ],
    "explanation": "Mekânlar arasındaki sınırlar yayılmayı sınırlamak amacıyla düzenlenir.",
    "source": "https://www.nist.gov/el/beed/nist-multizone-modeling/applications/smoke-management",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-04",
      "title": "Yangında mekânlar arası yayılmayı anlamak"
    },
    "lessonTitle": "Yangında mekânlar arası yayılmayı anlamak",
    "feedGroupKey": "v57-mimari-t04-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir duvarın boşluğu neden bütünlüğü etkiler?",
      "source": "https://www.nist.gov/el/beed/nist-multizone-modeling/applications/smoke-management",
      "text": "Yangın güvenliğinde mekânları bölümlere ayırmak, yayılmayı yavaşlatmaya yardım eder. Kompartımanlama, duvar, döşeme, kapı ve ilgili geçiş ayrıntılarıyla yangın veya dumanın başka alanlara ulaşmasını sınırlamayı hedefler.\n\nBir bariyerin etkisi yalnız ortasındaki dolu yüzeye bağlı değildir. Kapılar, tesisat geçişleri ve açıklıklar da bütünlüğün parçasıdır. Beklenen korumayı sağlayacak elemanın açık bırakılması veya uygun olmayan bir boşluk, yayılma yolunu değiştirebilir.\n\nDuman denetiminde pasif engeller ile basınçlandırma ve hava akımı gibi etkin yöntemler birlikte değerlendirilebilir. Kapının kapanmasıyla iki mekân arasındaki akış bağlantısı değişir; açık bir şaft ise başka katlara yol oluşturabilir. Plan üzerinde yalnız oda sınırlarını değil, bu sınırları kesen bağlantıları izlemek yayılma yollarını anlamayı kolaylaştırır.",
      "intro": "Yangın güvenliğinde mekânları bölümlere ayırmak, yayılmayı yavaşlatmaya yardım eder.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Kompartımanın bütünlüğü",
        "nodes": [
          "Duvar ve döşeme bariyerleri",
          "Kapılar ve tesisat geçişleri",
          "Bütün sınır boyunca süreklilik"
        ],
        "note": "Bariyerdeki açıklıklar dumanın yayılma yolunu etkileyebilir."
      }
    }
  },
  {
    "key": "v57-mimari-t04-q2",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Bir duvarın boşluğu neden bütünlüğü etkiler?",
    "text": "Bir duman bariyerinin değerlendirilmesinde duvar yüzeyine ek olarak kapılar ve tesisat geçişleri incelenmelidir.",
    "blank": "kapılar ve tesisat geçişleri",
    "wrong": [
      "yalnız duvarın yüzey rengi",
      "yalnız mobilyaların konumu",
      "yalnız odanın kullanım adı"
    ],
    "explanation": "Bariyeri kesen açıklıklar ve geçişler bütünlüğü etkiler.",
    "source": "https://www.nist.gov/el/beed/nist-multizone-modeling/applications/smoke-management",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-04",
      "title": "Yangında mekânlar arası yayılmayı anlamak"
    },
    "lessonTitle": "Yangında mekânlar arası yayılmayı anlamak",
    "feedGroupKey": "v57-mimari-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-mimari-t04-q3",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Bir duvarın boşluğu neden bütünlüğü etkiler?",
    "text": "Bariyer korunurken yeni ve uygun biçimde kapatılmamış tesisat deliği açılması, duman için yeni bir geçiş yolu oluşturabilir.",
    "blank": "yeni bir geçiş yolu",
    "wrong": [
      "kendiliğinden tam sızdırmazlık",
      "mutlaka sıfır basınç farkı",
      "bütün bölmelerde aynı sıcaklık"
    ],
    "explanation": "Açıklık, basınç farkı altında duman geçişine imkân veren bağlantı oluşturabilir.",
    "source": "https://www.nist.gov/el/beed/nist-multizone-modeling/applications/smoke-management",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-04",
      "title": "Yangında mekânlar arası yayılmayı anlamak"
    },
    "lessonTitle": "Yangında mekânlar arası yayılmayı anlamak",
    "feedGroupKey": "v57-mimari-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-mimari-t04-q4",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Dumanın hareketi neden yalnız yukarı yönlü değildir?",
    "text": "Dumanın yükselme eğilimine sıcak gazların kaldırma etkisi katkı sağlar.",
    "blank": "kaldırma etkisi",
    "wrong": [
      "moleküler difüzyon tek başına",
      "yalnız yatay rüzgâr",
      "duvar iletkenliği tek başına"
    ],
    "explanation": "Sıcak gazların düşük yoğunluğu buoyancy kaynaklı yükselmeyi destekler.",
    "source": "https://www.nist.gov/publications/compartment-fire-generated-environment-and-smoke-filling",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-04",
      "title": "Yangında mekânlar arası yayılmayı anlamak"
    },
    "lessonTitle": "Yangında mekânlar arası yayılmayı anlamak",
    "feedGroupKey": "v57-mimari-t04-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Dumanın hareketi neden yalnız yukarı yönlü değildir?",
      "source": "https://www.nist.gov/publications/compartment-fire-generated-environment-and-smoke-filling",
      "text": "Sıcak duman yükselme eğilimi gösterir; fakat binadaki bütün hareketi yalnız bu eğilim açıklamaz. Basınç farkları, rüzgâr ve mekanik havalandırma da dumanın hangi açıklıklardan geçeceğini etkileyebilir.\n\nKapalı bir mekânda sıcak gaz tabakası üst bölgede birikebilir. Dumanın diğer mekânlara taşınması ise bağlantıların konumuna ve akışı yöneten kuvvetlere bağlıdır. Tek bir okla çizilmiş yukarı yönlü şema, karmaşık bir binanın bütün davranışını temsil etmeyebilir.\n\nYangın modelleri mekân geometrisini, yangın büyüklüğünü ve sınır koşullarını kullanır. Varsayımları değiştirmek öngörülen koşulları da değiştirir. Bu nedenle bir senaryodan alınan sonucu farklı kapı ve havalandırma düzenine doğrudan taşımamak gerekir. Kavramsal öğrenmede önemli adım, duman kaynağı kadar onun geçebileceği yolları ve basınç ilişkilerini de izlemektir.",
      "intro": "Sıcak duman yükselme eğilimi gösterir; fakat binadaki bütün hareketi yalnız bu eğilim açıklamaz.",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Duman hareketini etkileyenler",
        "nodes": [
          "Sıcak gazların kaldırma etkisi",
          "Mekânlar arası basınç farkı",
          "Rüzgâr ve mekanik hava akımı"
        ],
        "note": "Kapı ve havalandırma düzeni modelin sınır koşullarını değiştirir."
      }
    }
  },
  {
    "key": "v57-mimari-t04-q5",
    "author": "lessogro",
    "course": "Mimari",
    "topic": "Dumanın hareketi neden yalnız yukarı yönlü değildir?",
    "text": "Kapı ve havalandırma düzeni değişen binada önceki duman modeli sonucunu doğrudan kullanmak uygun değildir; çünkü sınır koşulları değişmiştir.",
    "blank": "sınır koşulları değişmiştir",
    "wrong": [
      "yangın gücü her durumda sıfırlanmıştır",
      "gaz yoğunluğu sıcaklıktan bağımsızdır",
      "bütün odalar kendiliğinden yalıtılmıştır"
    ],
    "explanation": "Açıklıklar ve hava akımı modelin basınç ve taşınım düzenini etkiler.",
    "source": "https://www.nist.gov/publications/compartment-fire-generated-environment-and-smoke-filling",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-mimari-04",
      "title": "Yangında mekânlar arası yayılmayı anlamak"
    },
    "lessonTitle": "Yangında mekânlar arası yayılmayı anlamak",
    "feedGroupKey": "v57-mimari-t04-b",
    "feedHidden": true
  },
  {
    "key": "v57-muzik-t01-q1",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Yakın iki ses neden dalgalanarak duyulur?",
    "text": "Frekansları 330 Hz ve 334 Hz olan iki ideal sesin vuru frekansı 4 Hz olur.",
    "blank": "4 Hz",
    "wrong": [
      "664 Hz",
      "332 Hz",
      "2 Hz"
    ],
    "explanation": "Vuru frekansı |334−330| farkıdır.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/17-6-beats",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-01",
      "title": "Akortta vuru ve perde oranları"
    },
    "lessonTitle": "Akortta vuru ve perde oranları",
    "feedGroupKey": "v57-muzik-t01-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Yakın iki ses neden dalgalanarak duyulur?",
      "source": "https://openstax.org/books/university-physics-volume-1/pages/17-6-beats",
      "text": "Birbirine çok yakın iki sabit ses birlikte çalındığında şiddet sanki düzenli artıp azalabilir. Vuru denen bu davranış, yakın frekanslı dalgaların girişiminden kaynaklanan genlik değişimiyle ilişkilidir.\n\nİdeal iki sinüzoidal ses için vuru frekansı, frekansların farkının mutlak değeridir. 440 Hz ve 443 Hz birlikte duyulduğunda saniyede yaklaşık üç vuru oluşur. Seslerden birini diğerine yaklaştırmak vuruları yavaşlatır.\n\nVuruyu iki sesin ortalama perdesiyle karıştırmamak gerekir; hızlı taşıyıcı titreşim ve yavaş genlik zarfı farklı ölçeklerdir. Çalgı akort ederken kısmi sesler de etkileşime girebilir, dolayısıyla gerçek tını örneği daha karmaşıktır. Yine de fark frekansı ilkesi, küçük akort ayrımlarını duyma ve yorumlama için yararlı bir başlangıç sağlar.",
      "intro": "Birbirine çok yakın iki sabit ses birlikte çalındığında şiddet sanki düzenli artıp azalabilir.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Vuru frekansını bulmak",
        "nodes": [
          "Yakın frekanslı iki ses",
          "Genlik zarfında dalgalanma",
          "Vuru: |f₁−f₂|"
        ],
        "note": "İdeal sinüzoidal seslerde frekans farkının büyüklüğü kullanılır."
      }
    }
  },
  {
    "key": "v57-muzik-t01-q2",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Yakın iki ses neden dalgalanarak duyulur?",
    "text": "440 Hz ve 446 Hz seslerinden ikincisi 442 Hz değerine yaklaştırılırsa vuru frekansı 6 Hz değerinden 2 Hz değerine düşer.",
    "blank": "2 Hz",
    "wrong": [
      "4 Hz",
      "8 Hz",
      "884 Hz"
    ],
    "explanation": "Başlangıç farkı altı, son fark iki hertzdir.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/17-6-beats",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-01",
      "title": "Akortta vuru ve perde oranları"
    },
    "lessonTitle": "Akortta vuru ve perde oranları",
    "feedGroupKey": "v57-muzik-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-muzik-t01-q3",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Yakın iki ses neden dalgalanarak duyulur?",
    "text": "Bir referansla saniyede beş vuru oluşturan sesin frekansı, ek bilgi olmadan referanstan yüksek veya düşük olabilir.",
    "blank": "yüksek veya düşük olabilir",
    "wrong": [
      "kesin yüksek olmak zorundadır",
      "kesin düşük olmak zorundadır",
      "kesin tam oktav yukarıdadır"
    ],
    "explanation": "Mutlak fark işareti gizler; aynı vuru farkı referansın iki yanında da oluşabilir.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/17-6-beats",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-01",
      "title": "Akortta vuru ve perde oranları"
    },
    "lessonTitle": "Akortta vuru ve perde oranları",
    "feedGroupKey": "v57-muzik-t01-a",
    "feedHidden": true
  },
  {
    "key": "v57-muzik-t01-q4",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Eşit aralıklı klavyede frekanslar eşit miktarda artmaz",
    "text": "On iki eşit aralıklı akortta bir oktav boyunca frekans oranı 2 olur.",
    "blank": "2",
    "wrong": [
      "12",
      "1/12",
      "7"
    ],
    "explanation": "Oktav frekansın iki katına karşılık gelir.",
    "source": "https://phys.unsw.edu.au/jw/tartini-temperament.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-01",
      "title": "Akortta vuru ve perde oranları"
    },
    "lessonTitle": "Akortta vuru ve perde oranları",
    "feedGroupKey": "v57-muzik-t01-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Eşit aralıklı klavyede frekanslar eşit miktarda artmaz",
      "source": "https://phys.unsw.edu.au/jw/tartini-temperament.html",
      "text": "Piyanoda ardışık yarım sesler eşit aralık sayılır; fakat frekanslara aynı sayıyı ekleyerek kurulmaz. On iki eşit aralıklı düzende komşu perdelerin frekans oranı sabittir.\n\nBir oktav frekansı iki katına çıkardığından tek yarım ses oranı 2^(1/12) olur. Yedi yarım seslik tam beşli 2^(7/12) oranını verir; bu değer doğal saf beşlinin 3/2 oranına yakındır ama tam eşit değildir.\n\nBu düzen, farklı tonlara aktarımda aynı aralık yapısını korumaya yardım eder. Bunun karşılığında saf küçük tam sayı oranlarıyla bazı farklar oluşur. Akort sistemini tartışırken eşitliğin frekans farkında mı yoksa frekans oranında mı kurulduğunu açık tutmak gerekir. Aynı yarım ses, yüksek perdede daha büyük hertz farkı yaratır.",
      "intro": "Piyanoda ardışık yarım sesler eşit aralık sayılır; fakat frekanslara aynı sayıyı ekleyerek kurulmaz.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "On iki eşit aralıklı akort",
        "nodes": [
          "Oktav oranı: 2",
          "Yarım ses oranı: 2^(1/12)",
          "n yarım ses: 2^(n/12)"
        ],
        "note": "Eşitlik hertz farkında değil, frekans oranındadır."
      }
    }
  },
  {
    "key": "v57-muzik-t01-q5",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Eşit aralıklı klavyede frekanslar eşit miktarda artmaz",
    "text": "On iki eşit aralıklı sistemde altı yarım ses yukarı çıkıldığında frekans çarpanı √2 olur.",
    "blank": "√2",
    "wrong": [
      "2",
      "3/2",
      "6"
    ],
    "explanation": "Çarpan (2^(1/12))⁶=2^(1/2) olarak bulunur.",
    "source": "https://phys.unsw.edu.au/jw/tartini-temperament.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-01",
      "title": "Akortta vuru ve perde oranları"
    },
    "lessonTitle": "Akortta vuru ve perde oranları",
    "feedGroupKey": "v57-muzik-t01-b",
    "feedHidden": true
  },
  {
    "key": "v57-muzik-t02-q1",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Minör duyuluşun altıncı derecesini değiştirmek",
    "text": "Modern doryen, aynı tonikteki doğal minörden yükseltilmiş altıncı dereceyle ayrılır.",
    "blank": "altıncı",
    "wrong": [
      "ikinci",
      "üçüncü",
      "beşinci"
    ],
    "explanation": "Doryenin küçük üçüncüsü korunur; doğal minöre göre altıncı derece yükselir.",
    "source": "https://viva.pressbooks.pub/openmusictheory/chapter/diatonic-modes/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-02",
      "title": "Doryen ve miksolidyen renkleri"
    },
    "lessonTitle": "Doryen ve miksolidyen renkleri",
    "feedGroupKey": "v57-muzik-t02-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Minör duyuluşun altıncı derecesini değiştirmek",
      "source": "https://viva.pressbooks.pub/openmusictheory/chapter/diatonic-modes/",
      "text": "Aynı başlangıç notasını kullanan iki dizi farklı renkler taşıyabilir. Modern doryen dizi, doğal minörle karşılaştırıldığında altıncı derecesinin yarım ses daha yüksek olmasıyla ayırt edilir.\n\nRe doryen dizisi re, mi, fa, sol, la, si, do seslerinden oluşur. Re doğal minördeki si bemol yerine si kullanılır. Üçüncü derece küçük kaldığı için dizinin minör nitelikli merkezi korunur.\n\nBir diziyi beyaz tuşlarda farklı notadan başlatmak yalnız bir örnektir; doryen her uygun başlangıç notasına aktarılabilir. Modal merkezi belirlerken bitişler, vurgular ve armonik destek de önemlidir. Aynı nota kümesi tek başına duyulan merkezi kesinleştirmez; hangi sesin dinlenme noktası gibi işlendiği müzikal bağlam içinde incelenmelidir.",
      "intro": "Aynı başlangıç notasını kullanan iki dizi farklı renkler taşıyabilir.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Doryenin doğal minörden farkı",
        "nodes": [
          "Küçük üçüncü derece korunur",
          "Altıncı derece yarım ses yükselir",
          "Re doryen: si doğal içerir"
        ],
        "note": "Modern Batı müziği bağlamı; modal merkez nota kümesinden fazlasını gerektirir."
      }
    }
  },
  {
    "key": "v57-muzik-t02-q2",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Minör duyuluşun altıncı derecesini değiştirmek",
    "text": "Re doğal minörden re doryene geçerken değişen ses si bemol yerine si olur.",
    "blank": "si bemol yerine si",
    "wrong": [
      "fa yerine fa diyez",
      "do yerine do diyez",
      "mi yerine mi bemol"
    ],
    "explanation": "Doryende altıncı derece doğal minöre göre yarım ses yüksektir.",
    "source": "https://viva.pressbooks.pub/openmusictheory/chapter/diatonic-modes/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-02",
      "title": "Doryen ve miksolidyen renkleri"
    },
    "lessonTitle": "Doryen ve miksolidyen renkleri",
    "feedGroupKey": "v57-muzik-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-muzik-t02-q3",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Minör duyuluşun altıncı derecesini değiştirmek",
    "text": "La doryen dizisinin doğal la minörden farklı sesi fa diyez olur.",
    "blank": "fa diyez",
    "wrong": [
      "sol diyez",
      "do diyez",
      "si bemol"
    ],
    "explanation": "La doğal minörün altıncı derecesi fa yükseltilir; üçüncü do değişmez.",
    "source": "https://viva.pressbooks.pub/openmusictheory/chapter/diatonic-modes/",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-02",
      "title": "Doryen ve miksolidyen renkleri"
    },
    "lessonTitle": "Doryen ve miksolidyen renkleri",
    "feedGroupKey": "v57-muzik-t02-a",
    "feedHidden": true
  },
  {
    "key": "v57-muzik-t02-q4",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Majör duyuluşta yedinci dereceyi alçaltmak",
    "text": "Miksolidyen dizi aynı tonikteki majörden alçaltılmış yedinci dereceyle ayrılır.",
    "blank": "yedinci",
    "wrong": [
      "ikinci",
      "dördüncü",
      "altıncı"
    ],
    "explanation": "Miksolidyenin ayırt edici derecesi bemollü yedincidir.",
    "source": "https://viva.pressbooks.pub/openmusictheory/chapter/modal-schemas/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-02",
      "title": "Doryen ve miksolidyen renkleri"
    },
    "lessonTitle": "Doryen ve miksolidyen renkleri",
    "feedGroupKey": "v57-muzik-t02-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Majör duyuluşta yedinci dereceyi alçaltmak",
      "source": "https://viva.pressbooks.pub/openmusictheory/chapter/modal-schemas/",
      "text": "Majör nitelikli bir merkez, mutlaka majör dizinin bütün derecelerini kullanmaz. Modern miksolidyen dizi, aynı tonikteki majör diziye göre alçaltılmış yedinci derecesiyle tanınır.\n\nSol miksolidyen dizisinde fa diyez yerine fa bulunur; sol, la, si, do, re, mi, fa sesleri kullanılır. Üçüncü derece büyük kalır. Böylece doryenin küçük üçüncüsüyle karıştırılmaması gereken farklı bir modal renk oluşur.\n\nPopüler müzikte majör tonik ile alçaltılmış yedinci derece akoru arasında hareket, bu rengi destekleyebilir. Yine de tek bir değiştirilmiş notadan bütün parçanın modunu kesin ilan etmek doğru olmaz. Sık yinelenen merkez, cümle sonları ve eşlik birlikte değerlendirilir. Mod adları, farklı tarihsel geleneklerde başka kurallara bağlanabildiğinden kullanılan bağlam açık olmalıdır.",
      "intro": "Majör nitelikli bir merkez, mutlaka majör dizinin bütün derecelerini kullanmaz.",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Miksolidyenin majörden farkı",
        "nodes": [
          "Büyük üçüncü derece korunur",
          "Yedinci derece yarım ses alçalır",
          "Sol miksolidyen: fa doğal içerir"
        ],
        "note": "Tek bir değiştirilmiş nota bütün parçanın modunu kesinleştirmez."
      }
    }
  },
  {
    "key": "v57-muzik-t02-q5",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Majör duyuluşta yedinci dereceyi alçaltmak",
    "text": "Do miksolidyen dizisini do majörden elde etmek için si sesini si bemole dönüştürmek gerekir.",
    "blank": "si bemole",
    "wrong": [
      "mi bemole",
      "fa diyeze",
      "do diyeze"
    ],
    "explanation": "Do majörün yedinci derecesi si yarım ses alçaltılır.",
    "source": "https://viva.pressbooks.pub/openmusictheory/chapter/modal-schemas/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-02",
      "title": "Doryen ve miksolidyen renkleri"
    },
    "lessonTitle": "Doryen ve miksolidyen renkleri",
    "feedGroupKey": "v57-muzik-t02-b",
    "feedHidden": true
  },
  {
    "key": "v57-muzik-t03-q1",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Minörde güçlü yeden sesi nereden gelir?",
    "text": "Armonik minör, doğal minörün yedinci derecesini yarım ses yükseltir.",
    "blank": "yedinci",
    "wrong": [
      "ikinci",
      "dördüncü",
      "altıncı"
    ],
    "explanation": "Yükseltilen yedinci derece yeden işlevini destekler.",
    "source": "https://rwu.pressbooks.pub/musictheory/chapter/the-minor-mode-i-an-introduction/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-03",
      "title": "Minör dizide armonik ve melodik değişimler"
    },
    "lessonTitle": "Minör dizide armonik ve melodik değişimler",
    "feedGroupKey": "v57-muzik-t03-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Minörde güçlü yeden sesi nereden gelir?",
      "source": "https://rwu.pressbooks.pub/musictheory/chapter/the-minor-mode-i-an-introduction/",
      "text": "Doğal minörün yedinci derecesi tonikten tam ses uzaktadır. Armonik minör dizide bu derece yarım ses yükseltilerek toniğe yarım sesle yönelen yeden sesi elde edilir.\n\nLa armonik minörde sol yerine sol diyez kullanılır; fa doğal kalır. Bu düzen beşinci derece üzerindeki akorun büyük üçlü içermesine katkı sağlar. Fa ile sol diyez arasında artmış ikili aralık oluşur.\n\nArmonik minör, bir eserde yalnız bu yedi sesin kullanılacağı anlamına gelmez. Minör tonal müzikte altıncı ve yedinci dereceler ezgisel ve armonik bağlama göre değişebilir. Bir soruda önce tonik ve doğal minör seslerini belirlemek, sonra yalnız istenen dereceyi değiştirmek gerekir; majör donanımını bütünüyle kopyalamak farklı sonuç üretir.",
      "intro": "Doğal minörün yedinci derecesi tonikten tam ses uzaktadır.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Armonik minörü kurmak",
        "nodes": [
          "Doğal minör seslerinden başla",
          "Yedinci dereceyi yükselt",
          "Toniğe yarım sesli yeden elde et"
        ],
        "note": "La armonik minörde sol diyez vardır; altıncı derece fa doğal kalır."
      }
    }
  },
  {
    "key": "v57-muzik-t03-q2",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Minörde güçlü yeden sesi nereden gelir?",
    "text": "La armonik minörde doğal fa ile sol diyez arasında artmış ikili aralık bulunur.",
    "blank": "artmış ikili",
    "wrong": [
      "küçük ikili",
      "büyük üçlü",
      "tam dörtlü"
    ],
    "explanation": "Nota adları fa–sol ile ikili, üç yarım sesle artmış ikili olur.",
    "source": "https://rwu.pressbooks.pub/musictheory/chapter/the-minor-mode-i-an-introduction/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-03",
      "title": "Minör dizide armonik ve melodik değişimler"
    },
    "lessonTitle": "Minör dizide armonik ve melodik değişimler",
    "feedGroupKey": "v57-muzik-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-muzik-t03-q3",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Minörde güçlü yeden sesi nereden gelir?",
    "text": "Mi armonik minör oluşturulurken doğal mi minördeki re sesi re diyeze yükseltilir.",
    "blank": "re diyeze",
    "wrong": [
      "do diyeze",
      "fa doğala",
      "sol diyeze"
    ],
    "explanation": "Mi minörün yedinci derecesi re, yeden için yarım ses yükseltilir.",
    "source": "https://rwu.pressbooks.pub/musictheory/chapter/the-minor-mode-i-an-introduction/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-03",
      "title": "Minör dizide armonik ve melodik değişimler"
    },
    "lessonTitle": "Minör dizide armonik ve melodik değişimler",
    "feedGroupKey": "v57-muzik-t03-a",
    "feedHidden": true
  },
  {
    "key": "v57-muzik-t03-q4",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Melodik minörün çıkışı ile inişi her bağlamda aynı mı?",
    "text": "Klasik dizi öğretiminde çıkıcı melodik minörde doğal minöre göre altıncı ve yedinci dereceler yükseltilir.",
    "blank": "altıncı ve yedinci",
    "wrong": [
      "ikinci ve üçüncü",
      "dördüncü ve beşinci",
      "birinci ve beşinci"
    ],
    "explanation": "Çıkışta iki üst derece yükselir; iniş geleneksel olarak doğal minördür.",
    "source": "https://viva.pressbooks.pub/openmusictheory/chapter/minor-scales/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-03",
      "title": "Minör dizide armonik ve melodik değişimler"
    },
    "lessonTitle": "Minör dizide armonik ve melodik değişimler",
    "feedGroupKey": "v57-muzik-t03-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Melodik minörün çıkışı ile inişi her bağlamda aynı mı?",
      "source": "https://viva.pressbooks.pub/openmusictheory/chapter/minor-scales/",
      "text": "Klasik temel dizi öğretiminde melodik minör, çıkarken ve inerken farklı yazılabilir. Çıkışta doğal minörün altıncı ve yedinci dereceleri yükseltilir; inişte doğal minör biçimine dönülür.\n\nLa melodik minör çıkışında fa diyez ve sol diyez bulunur; geleneksel inişte fa ve sol doğal kullanılır. Bu değişim, armonik minördeki artmış ikiliyi çıkış çizgisinde ortadan kaldırır.\n\nBu bir eğitim modeli ve üslup geleneğidir; bütün minör ezgilerde zorunlu kural değildir. Caz bağlamında melodik minör adı çoğunlukla yükseltilmiş biçimin iki yönde de kullanımını anlatabilir. Dolayısıyla sorunun klasik dizi öğretimini mi yoksa başka bir uygulamayı mı sorduğu belirtilmelidir; müzikte bağlam, aynı terimin beklenen yorumunu etkiler.",
      "intro": "Klasik temel dizi öğretiminde melodik minör, çıkarken ve inerken farklı yazılabilir.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Klasik melodik minör modeli",
        "nodes": [
          "Çıkış: altıncı ve yedinci yükselir",
          "İniş: doğal minöre dönülür",
          "La çıkışında fa♯ ve sol♯ bulunur"
        ],
        "note": "Klasik eğitim modeli gösterilir; caz kullanımında iki yön aynı olabilir."
      }
    }
  },
  {
    "key": "v57-muzik-t03-q5",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Melodik minörün çıkışı ile inişi her bağlamda aynı mı?",
    "text": "Klasik dizi öğretiminde re melodik minörün çıkışında si ve do diyez, geleneksel inişinde si bemol ve do doğal kullanılır.",
    "blank": "si bemol ve do doğal",
    "wrong": [
      "si ve do diyez",
      "si bemol ve do diyez",
      "si ve do doğal"
    ],
    "explanation": "Re doğal minörde altıncı si bemol, yedinci do; çıkışta yükseltilen sesler inişte geri döner.",
    "source": "https://viva.pressbooks.pub/openmusictheory/chapter/minor-scales/",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-03",
      "title": "Minör dizide armonik ve melodik değişimler"
    },
    "lessonTitle": "Minör dizide armonik ve melodik değişimler",
    "feedGroupKey": "v57-muzik-t03-b",
    "feedHidden": true
  },
  {
    "key": "v57-muzik-t04-q1",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Eşlikte tekrarlanan desenin görevi",
    "text": "Bir partide uzun bölüm boyunca tekrarlanan ritmik veya melodik desene ostinato denir.",
    "blank": "ostinato",
    "wrong": [
      "sekans",
      "pedal sesi",
      "kadans"
    ],
    "explanation": "Ostinato ısrarlı tekrar eden örüntüdür.",
    "source": "https://viva.pressbooks.pub/openmusictheory/chapter/ground-bass/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-04",
      "title": "Süreklilik yaratan tekrar ve pedal sesi"
    },
    "lessonTitle": "Süreklilik yaratan tekrar ve pedal sesi",
    "feedGroupKey": "v57-muzik-t04-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Eşlikte tekrarlanan desenin görevi",
      "source": "https://viva.pressbooks.pub/openmusictheory/chapter/ground-bass/",
      "text": "Bir melodi değişirken altta aynı ritim veya ezgi deseni ısrarla dönebilir. Ostinato, belirli bir ses partisinde uzun bölüm boyunca tekrarlanan örüntüye verilen addır.\n\nDesen ritmik, melodik ya da ikisini birlikte içeren bir yapı olabilir. Bas sesinde yinelenen düzen, üstündeki değişimleri duyurmak için sabit bir zemin sağlar. Ancak her ostinato bas partisinde olmak zorunda değildir.\n\nBir motifin başka perdeden art arda tekrarlanması sekans gibi farklı bir işlem olabilir; birebir dönen desenle karıştırılmamalıdır. Analizde desenin uzunluğunu, tekrar yerini ve değişip değişmediğini izle. Ostinato bulunması bütün eserin aynı kaldığını göstermez; tını, yoğunluk, armoni veya üst melodi değişerek gelişme oluşturabilir.",
      "intro": "Bir melodi değişirken altta aynı ritim veya ezgi deseni ısrarla dönebilir.",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Ostinato ve çevresindeki değişim",
        "nodes": [
          "Bir partide tekrar eden desen",
          "Üst melodi veya tını değişebilir",
          "Sabit örüntü süreklilik sağlar"
        ],
        "note": "Ostinato bas dışında bir partide de bulunabilir."
      }
    }
  },
  {
    "key": "v57-muzik-t04-q2",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Eşlikte tekrarlanan desenin görevi",
    "text": "İki ölçülük bir ostinato on altı ölçü boyunca kesintisiz tekrar ederse sekiz tam tekrar duyulur.",
    "blank": "sekiz",
    "wrong": [
      "iki",
      "dört",
      "on altı"
    ],
    "explanation": "Toplam süre desen süresine bölünür: 16/2.",
    "source": "https://viva.pressbooks.pub/openmusictheory/chapter/ground-bass/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-04",
      "title": "Süreklilik yaratan tekrar ve pedal sesi"
    },
    "lessonTitle": "Süreklilik yaratan tekrar ve pedal sesi",
    "feedGroupKey": "v57-muzik-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-muzik-t04-q3",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Eşlikte tekrarlanan desenin görevi",
    "text": "Aynı desen sürerken üst melodinin ve çalgı dağılımının değişmesi ostinatonun varlığıyla çelişmez.",
    "blank": "ostinatonun varlığıyla çelişmez",
    "wrong": [
      "desenin mutlaka yok olduğunu kanıtlar",
      "bütün armonilerin aynı olduğunu kanıtlar",
      "her partinin aynı deseni kullandığını gösterir"
    ],
    "explanation": "Ostinato belirli partideki örüntüdür; diğer müzik bileşenleri değişebilir.",
    "source": "https://viva.pressbooks.pub/openmusictheory/chapter/ground-bass/",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-04",
      "title": "Süreklilik yaratan tekrar ve pedal sesi"
    },
    "lessonTitle": "Süreklilik yaratan tekrar ve pedal sesi",
    "feedGroupKey": "v57-muzik-t04-a",
    "feedHidden": true
  },
  {
    "key": "v57-muzik-t04-q4",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Armoni değişirken tek ses yerinde kalabilir",
    "text": "Armoniler değişirken bir sesin tutulması veya yinelenmesi pedal sesi oluşturabilir.",
    "blank": "pedal sesi",
    "wrong": [
      "yalnız sekans",
      "yalnız süs notası",
      "zorunlu akor çevrimi"
    ],
    "explanation": "Pedal, hareket eden armonilere karşı sabit kalan sestir.",
    "source": "https://viva.pressbooks.pub/openmusictheory/chapter/embellishing-tones/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-04",
      "title": "Süreklilik yaratan tekrar ve pedal sesi"
    },
    "lessonTitle": "Süreklilik yaratan tekrar ve pedal sesi",
    "feedGroupKey": "v57-muzik-t04-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Armoni değişirken tek ses yerinde kalabilir",
      "source": "https://viva.pressbooks.pub/openmusictheory/chapter/embellishing-tones/",
      "text": "Akorlar değişirken uzun tutulan ya da yinelenen tek bir ses duyulabilir. Pedal sesi, çevresindeki armonilerle bazen uyumlu bazen gerilimli ilişki kurarak süreklilik yaratır.\n\nPedal çoğunlukla bas partisinde görülse de üst seslerde de bulunabilir. Bir pedalı tanımak için yalnız uzun nota görmek yeterli değildir; altında veya üstünde armonik değişimle kurduğu ilişki incelenmelidir. Tonik ve dominant perdeleri yaygın seçeneklerdir.\n\nPedal sesi ile bir akorun çevrimini aynı işlem saymamak gerekir. Değişmeyen bas, farklı akorların altında sürüyor olabilir; bu durumda her dikey kesiti bağımsız kök konumu gibi adlandırmak eksik kalabilir. Önce sabit sesin sürekliliğini, ardından hareket eden partilerin oluşturduğu armonileri izlemek işlevi daha açık gösterir.",
      "intro": "Akorlar değişirken uzun tutulan ya da yinelenen tek bir ses duyulabilir.",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Pedal sesi ve armoni",
        "nodes": [
          "Bir ses tutulur veya yinelenir",
          "Diğer partilerde akorlar değişir",
          "Uyum ve gerilim ilişkisi değişebilir"
        ],
        "note": "Pedal çoğunlukla basta olsa da üst partilerde de bulunabilir."
      }
    }
  },
  {
    "key": "v57-muzik-t04-q5",
    "author": "lessogro",
    "course": "Müzik",
    "topic": "Armoni değişirken tek ses yerinde kalabilir",
    "text": "Bas do sesi sürerken üst partiler do majör ve sol majör seslerini sırayla veriyorsa değişmeyen do, armonik gerilim oluşturabilen pedal olarak yorumlanabilir.",
    "blank": "pedal",
    "wrong": [
      "her akorda kök ses",
      "zorunlu yeni tonik",
      "her akorda yeden ses"
    ],
    "explanation": "Sabit do, sol majör sesleriyle aynı akorun üyesi olmak zorunda değildir; farklı armoniler boyunca sürer.",
    "source": "https://viva.pressbooks.pub/openmusictheory/chapter/embellishing-tones/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzik-04",
      "title": "Süreklilik yaratan tekrar ve pedal sesi"
    },
    "lessonTitle": "Süreklilik yaratan tekrar ve pedal sesi",
    "feedGroupKey": "v57-muzik-t04-b",
    "feedHidden": true
  },
  {
    "key": "v57-tarih-t01-q1",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "İltizamda tahsil sorumluluğu",
    "text": "Osmanlı maliyesinde belirli vergi gelirlerini hazineye kararlaştırılan bedel karşılığında toplama işini üstlenen kişiye mültezim denirdi.",
    "blank": "mültezim",
    "wrong": [
      "muhassıl",
      "defterdar",
      "nişancı"
    ],
    "explanation": "Mültezim, iltizam sözleşmesiyle vergi tahsilini üstlenen kişidir.",
    "source": "https://islamansiklopedisi.org.tr/iltizam--vergi",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-01",
      "title": "İltizamda tahsil sorumluluğu / Malikânede süre ve peşin ödeme"
    },
    "lessonTitle": "İltizamda tahsil sorumluluğu / Malikânede süre ve peşin ödeme",
    "feedGroupKey": "v57-tarih-konu-01",
    "feedHidden": false,
    "feedCard": {
      "title": "Vergiyi kim topluyordu?",
      "intro": "İltizamda devletin vergi alacağı, belirlenmiş koşullarla bir tahsil yüklenicisine bırakılır.",
      "text": "Osmanlı maliyesinde iltizam, belirli vergi gelirlerinin tahsilini sözleşmeyle üstlenme usulüdür. Bu işi üstlenen mültezim, hazineye kararlaştırılan bedeli ödemeyi kabul eder; karşılığında ilgili gelirleri toplar.\n\nBu düzen, verginin kendiliğinden ortadan kalkması veya toprağın özel mülke dönüşmesi anlamına gelmez. Tahsil hakkı, taşınmazın mülkiyetinden farklı bir hukuki ilişkidir. Devlet açısından ödeme takvimini öngörebilmek önemliydi.\n\nBir soruda hazineye ödeme taahhüdü ve vergi toplama yetkisi birlikte anlatılıyorsa mali örgütlenmeye bakılır. Mültezimin kâr beklentisi ile hazinenin gelir ihtiyacı aynı mekanizmanın farklı taraflarını oluşturur.",
      "source": "https://islamansiklopedisi.org.tr/iltizam--vergi",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ],
      "diagram": {
        "kind": "flow",
        "title": "İltizam sözleşmesi",
        "nodes": [
          "Hazineye ödeme taahhüdü",
          "Süreli vergi tahsil hakkı",
          "Mültezimin tahsilatı"
        ],
        "note": "Tahsil hakkı ile toprağın mülkiyeti ayrıdır."
      }
    }
  },
  {
    "key": "v57-tarih-t01-q2",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "İltizamda tahsil sorumluluğu",
    "text": "Bir mukataanın iltizama verilmesi, öncelikle vergi tahsil hakkının sözleşmeyle devredilmesi anlamına gelir.",
    "blank": "vergi tahsil hakkının",
    "wrong": [
      "toprak mülkiyetinin",
      "yargılama yetkisinin",
      "asker toplama tekelinin"
    ],
    "explanation": "İltizamın konusu gelir tahsilidir; bu hakla toprağın mülkiyeti aynı değildir.",
    "source": "https://islamansiklopedisi.org.tr/iltizam--vergi",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-01",
      "title": "İltizamda tahsil sorumluluğu / Malikânede süre ve peşin ödeme"
    },
    "lessonTitle": "İltizamda tahsil sorumluluğu / Malikânede süre ve peşin ödeme",
    "feedGroupKey": "v57-tarih-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-tarih-t01-q3",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "İltizamda tahsil sorumluluğu",
    "text": "Hazineye belirli ödeme taahhüt eden mültezimin, tahsilat ile yükümlülüğü arasındaki farktan kâr beklemesi iltizamın mali teşvik yapısını gösterir.",
    "blank": "mali teşvik yapısını",
    "wrong": [
      "toprağın mülkiyet dağılımını",
      "vergi yükümlüsünün askerî statüsünü",
      "veraset usulündeki değişimi"
    ],
    "explanation": "Tahsil gelirleri, masraflar ve hazineye ödeme arasındaki ilişki yüklenicinin çıkarını etkiler.",
    "source": "https://islamansiklopedisi.org.tr/iltizam--vergi",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-01",
      "title": "İltizamda tahsil sorumluluğu / Malikânede süre ve peşin ödeme"
    },
    "lessonTitle": "İltizamda tahsil sorumluluğu / Malikânede süre ve peşin ödeme",
    "feedGroupKey": "v57-tarih-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-tarih-t01-q4",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Malikânede süre ve peşin ödeme",
    "text": "Malikâne ihalesinde tahsil hakkı için başlangıçta ödenen peşin bedele muaccele denirdi.",
    "blank": "muaccele",
    "wrong": [
      "yıllık mal",
      "iltizam tahvili",
      "mukataa"
    ],
    "explanation": "Muaccele, malikâne hakkı alınırken verilen peşin bedeldir.",
    "source": "https://islamansiklopedisi.org.tr/malikane",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-01",
      "title": "İltizamda tahsil sorumluluğu / Malikânede süre ve peşin ödeme"
    },
    "lessonTitle": "İltizamda tahsil sorumluluğu / Malikânede süre ve peşin ödeme",
    "feedGroupKey": "v57-tarih-konu-02",
    "feedHidden": false,
    "feedCard": {
      "title": "Ömür boyu vergi hakkı",
      "intro": "Malikâne, yıllık ödemenin yanında peşin bedel ve yaşam süresiyle ilişkilendirilen tahsil hakkıdır.",
      "text": "1695’te uygulamaya konulan malikâne usulünde bazı vergi gelirlerinin tahsil hakkı, sahibinin yaşamı boyunca sürmek üzere veriliyordu. İhalede muaccele adı verilen peşin ödeme önem taşıyordu.\n\nBuna ek olarak hazineye yıllık ödeme devam ederdi. Dolayısıyla uzun süreli hak verilmesi, bütün gelecek vergilerin bir defada satın alınması demek değildi. Vergi kaynağının kendisiyle tahsil hakkını ayırmak gerekir.\n\nKısa süreli iltizamla karşılaştırmada temel ipuçları süre ve ödeme düzenidir. Malikâne sahibinin ölümü hakkın sona ermesi bakımından belirleyicidir. Bu düzen, devletin peşin nakit ihtiyacını karşılama arayışı içinde değerlendirilir.",
      "source": "https://islamansiklopedisi.org.tr/malikane",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Malikâne ödemeleri",
        "nodes": [
          "Başlangıçta muaccele",
          "Yıllık ödemenin devamı",
          "Yaşam süresine bağlı hak"
        ],
        "note": "Peşin bedel, bütün yıllık ödemeleri ortadan kaldırmaz."
      }
    }
  },
  {
    "key": "v57-tarih-t01-q5",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Malikânede süre ve peşin ödeme",
    "text": "Malikâne sahibinin yaşamı boyunca süren tahsil hakkı, yıllık ödemenin de devam etmesi nedeniyle vergilerin sonsuza kadar peşinen satın alınması şeklinde yorumlanamaz.",
    "blank": "vergilerin sonsuza kadar peşinen satın alınması",
    "wrong": [
      "yaşam süresine bağlı bir tahsil düzeni",
      "peşin ve yıllık ödemelerin birleşmesi",
      "hazinenin nakit ihtiyacına bir yanıt"
    ],
    "explanation": "Malikâne, yaşam süresiyle sınırlıdır; yıllık mali yükümlülük peşin bedelle ortadan kalkmaz.",
    "source": "https://islamansiklopedisi.org.tr/malikane",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-01",
      "title": "İltizamda tahsil sorumluluğu / Malikânede süre ve peşin ödeme"
    },
    "lessonTitle": "İltizamda tahsil sorumluluğu / Malikânede süre ve peşin ödeme",
    "feedGroupKey": "v57-tarih-konu-02",
    "feedHidden": true
  },
  {
    "key": "v57-tarih-t02-q1",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Baltalimanı ticaret düzenlemesi",
    "text": "1838 Baltalimanı Ticaret Antlaşması, Osmanlı Devleti ile İngiltere arasında imzalandı.",
    "blank": "İngiltere",
    "wrong": [
      "Rusya",
      "Avusturya",
      "Prusya"
    ],
    "explanation": "1838 ticaret düzenlemesinin tarafı İngiltere idi.",
    "source": "https://islamansiklopedisi.org.tr/baltalimani-muahedesi",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-02",
      "title": "Baltalimanı ticaret düzenlemesi / Düyun-u Umumiye ve gelir tahsisi"
    },
    "lessonTitle": "Baltalimanı ticaret düzenlemesi / Düyun-u Umumiye ve gelir tahsisi",
    "feedGroupKey": "v57-tarih-konu-03",
    "feedHidden": false,
    "feedCard": {
      "title": "1838’de ticaretin kuralları",
      "intro": "Baltalimanı Antlaşması, Osmanlı ticaretindeki tekel ve izin düzenlerini etkiledi.",
      "text": "1838 Baltalimanı Ticaret Antlaşması Osmanlı Devleti ile İngiltere arasında yapıldı. Düzenleme, İngiliz tüccarların Osmanlı ülkesinde mal satın alması ve ticaret yapması üzerindeki sınırlamalarla yakından ilgiliydi.\n\nYed-i vâhid adıyla uygulanan ticaret tekellerinin kaldırılması önemli sonuçları arasındaydı. Bu nedenle antlaşmayı yalnız sınır değiştiren bir diplomasi belgesi gibi okumak, ekonomik içeriğini gözden kaçırır.\n\nTicari serbestleşme bütün üreticileri aynı biçimde etkilemek zorunda değildir. Değerlendirme yapılırken ithalat, ihracat, yerli üretici ve devlet gelirleri ayrı incelenir. Antlaşmanın varlığı tek başına bütün ekonomik değişimleri açıklayan yeterli neden sayılmaz.",
      "source": "https://islamansiklopedisi.org.tr/baltalimani-muahedesi",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ],
      "diagram": {
        "kind": "flow",
        "title": "1838 ticaret düzeni",
        "nodes": [
          "Osmanlı ile İngiltere",
          "Yed-i vâhidin kaldırılması",
          "Ticaret koşullarında değişim"
        ],
        "note": "Belge, dış ticaret ve iç ticaret kurallarını etkiler."
      }
    }
  },
  {
    "key": "v57-tarih-t02-q2",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Baltalimanı ticaret düzenlemesi",
    "text": "Baltalimanı düzenlemesinin ticaret üzerindeki önemli etkilerinden biri yed-i vâhid tekellerinin kaldırılması yönündeydi.",
    "blank": "yed-i vâhid tekellerinin kaldırılması",
    "wrong": [
      "ithalat tekellerinin güçlendirilmesi",
      "yabancı tüccarın iç ticaretten çıkarılması",
      "ihracat izinlerinin yaygınlaştırılması"
    ],
    "explanation": "Antlaşma ticari tekelleri ve tüccarların alım satım koşullarını etkiledi.",
    "source": "https://islamansiklopedisi.org.tr/baltalimani-muahedesi",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-02",
      "title": "Baltalimanı ticaret düzenlemesi / Düyun-u Umumiye ve gelir tahsisi"
    },
    "lessonTitle": "Baltalimanı ticaret düzenlemesi / Düyun-u Umumiye ve gelir tahsisi",
    "feedGroupKey": "v57-tarih-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-tarih-t02-q3",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Baltalimanı ticaret düzenlemesi",
    "text": "Bir metin Baltalimanı Antlaşması ile tüccarların mal alımındaki izin sınırlamalarını ilişkilendiriyorsa öncelikle ekonomik düzenlemeleri incelemektedir.",
    "blank": "ekonomik düzenlemeleri",
    "wrong": [
      "konsolosluk yargısının usullerini",
      "sınır güvenliği düzenlemelerini",
      "vergi tahsil yönteminin mirasla geçişini"
    ],
    "explanation": "Mal alımı, izinler ve ticaret tekelleri antlaşmanın ekonomik boyutudur.",
    "source": "https://islamansiklopedisi.org.tr/baltalimani-muahedesi",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-02",
      "title": "Baltalimanı ticaret düzenlemesi / Düyun-u Umumiye ve gelir tahsisi"
    },
    "lessonTitle": "Baltalimanı ticaret düzenlemesi / Düyun-u Umumiye ve gelir tahsisi",
    "feedGroupKey": "v57-tarih-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-tarih-t02-q4",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Düyun-u Umumiye ve gelir tahsisi",
    "text": "Düyun-u Umumiye İdaresinin kuruluşuyla ilişkili 1881 düzenlemesi Muharrem Kararnamesi olarak bilinir.",
    "blank": "Muharrem Kararnamesi",
    "wrong": [
      "Tanzimat Fermanı",
      "Sened-i İttifak",
      "Islahat Fermanı"
    ],
    "explanation": "Muharrem Kararnamesi borçların ve bunlara ayrılan gelirlerin yeniden düzenlenmesini sağladı.",
    "source": "https://ataturkansiklopedisi.gov.tr/detay/656/D%C3%BCyun-%C4%B1%20Umumiye",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-02",
      "title": "Baltalimanı ticaret düzenlemesi / Düyun-u Umumiye ve gelir tahsisi"
    },
    "lessonTitle": "Baltalimanı ticaret düzenlemesi / Düyun-u Umumiye ve gelir tahsisi",
    "feedGroupKey": "v57-tarih-konu-04",
    "feedHidden": false,
    "feedCard": {
      "title": "Borcun karşılığı hangi gelir?",
      "intro": "1881 düzenlemesi, belirli Osmanlı gelirlerini borç ödemelerine ayıran bir idare oluşturdu.",
      "text": "Osmanlı dış borçlarının ödenmesindeki kriz, 1881 Muharrem Kararnamesi ile yeniden düzenlendi. Düyun-u Umumiye İdaresi, alacaklıların çıkarlarını gözeterek belirli gelirlerin borç ödemelerine yönlendirilmesini üstlendi.\n\nTuz, tütün ve bazı vergiler gibi kaynakların bu düzen içinde yer alması, mali karar alanının daralması bakımından önemlidir. Borç miktarı kadar geliri kimin ve hangi amaçla topladığı da incelenmelidir.\n\nİdare, bütün Osmanlı yönetiminin ortadan kalkması anlamına gelmez. Ancak belirli gelirler üzerinde alacaklı denetimi oluşması, ekonomik bağımsızlık tartışmasının somut bir unsurudur. Soruda siyasi yorumdan önce gelir tahsisi mekanizması belirlenmelidir.",
      "source": "https://ataturkansiklopedisi.gov.tr/detay/656/D%C3%BCyun-%C4%B1%20Umumiye",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ],
      "diagram": {
        "kind": "flow",
        "title": "1881 borç düzeni",
        "nodes": [
          "Muharrem Kararnamesi",
          "Belirli gelirlerin tahsisi",
          "Borç ödemelerine yöneltme"
        ],
        "note": "Bütün devlet yönetimi ile belirli gelir denetimi aynı değildir."
      }
    }
  },
  {
    "key": "v57-tarih-t02-q5",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Düyun-u Umumiye ve gelir tahsisi",
    "text": "Belirli vergi gelirlerinin Düyun-u Umumiye aracılığıyla alacaklılara ayrılması, devletin bu gelirleri serbestçe kullanabilme alanını daraltmıştır.",
    "blank": "bu gelirleri serbestçe kullanabilme alanını daraltmıştır",
    "wrong": [
      "bu gelirleri borç ödemesi dışında kullanma esnekliğini artırmıştır",
      "bu gelirler üzerindeki alacaklı denetimini sona erdirmiştir",
      "borçların idare kurulmadan önce tamamen ödendiğini göstermiştir"
    ],
    "explanation": "Gelir tahsisi, tahsis edilen kaynakların başka kamu ihtiyaçlarına yönlendirilmesini sınırlar.",
    "source": "https://ataturkansiklopedisi.gov.tr/detay/656/D%C3%BCyun-%C4%B1%20Umumiye",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-02",
      "title": "Baltalimanı ticaret düzenlemesi / Düyun-u Umumiye ve gelir tahsisi"
    },
    "lessonTitle": "Baltalimanı ticaret düzenlemesi / Düyun-u Umumiye ve gelir tahsisi",
    "feedGroupKey": "v57-tarih-konu-04",
    "feedHidden": true
  },
  {
    "key": "v57-tarih-t03-q1",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Wilson İlkelerinde açık diplomasi",
    "text": "Wilson’ın Ocak 1918’de sunduğu On Dört İlkenin ilk maddesi açık diplomasi hedefini öne çıkarıyordu.",
    "blank": "açık diplomasi",
    "wrong": [
      "zorunlu tahkim",
      "denizlerin serbestliği",
      "silahsızlanma"
    ],
    "explanation": "İlk madde, barış antlaşmalarının açık biçimde yapılmasını savunur.",
    "source": "https://www.archives.gov/milestone-documents/president-woodrow-wilsons-14-points",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-03",
      "title": "Wilson İlkelerinde açık diplomasi / Milletler Cemiyeti ve ABD üyeliği"
    },
    "lessonTitle": "Wilson İlkelerinde açık diplomasi / Milletler Cemiyeti ve ABD üyeliği",
    "feedGroupKey": "v57-tarih-konu-05",
    "feedHidden": false,
    "feedCard": {
      "title": "Barış programındaki açıklık",
      "intro": "Wilson’ın 1918 programı gizli diplomasi yerine açık antlaşmalar hedefini dile getirdi.",
      "text": "Wilson, Ocak 1918’de açıkladığı On Dört İlke ile savaş sonrasına ilişkin bir barış programı sundu. İlk maddede açık biçimde varılan barış antlaşmaları ve gizli uluslararası anlaşmaların sona ermesi vurgulanıyordu.\n\nBu ifade, bütün ülkelerin aynı anda bu hedefe uyduğunu gösteren bir gerçekleşme kaydı değildir. Programın önerdiği ilke ile barış görüşmelerinin uygulaması ayrı araştırma konularıdır.\n\nBelgeyi okurken açıklık, silahsızlanma ve uluslararası iş birliği gibi amaçlar ayırt edilir. Her maddeyi bütün dünyanın koşulsuz benimsediği bir hukuk kuralı gibi sunmak doğru olmaz. Bir siyasal programın etkisi, sonraki kararlarla karşılaştırılarak değerlendirilir.",
      "source": "https://www.archives.gov/milestone-documents/president-woodrow-wilsons-14-points",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Wilson’ın barış programı",
        "nodes": [
          "Ocak 1918 programı",
          "Açık antlaşma hedefi",
          "Gizli diplomasiye itiraz"
        ],
        "note": "Bir hedefin yazılması, her yerde gerçekleştiğini kanıtlamaz."
      }
    }
  },
  {
    "key": "v57-tarih-t03-q2",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Wilson İlkelerinde açık diplomasi",
    "text": "Wilson’ın gizli antlaşmalara karşı olması bir siyasal hedefi gösterir; bu ifade tek başına hedefin her yerde gerçekleştiğini kanıtlamaz.",
    "blank": "hedefin her yerde gerçekleştiğini",
    "wrong": [
      "programın bir diplomatik öneri içerdiğini",
      "gizli diplomasiye itiraz edildiğini",
      "savaş sonrasına ilişkin bir amaç açıklandığını"
    ],
    "explanation": "Program metni, gerçekleşen bütün uygulamaların kanıtı değildir.",
    "source": "https://www.archives.gov/milestone-documents/president-woodrow-wilsons-14-points",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-03",
      "title": "Wilson İlkelerinde açık diplomasi / Milletler Cemiyeti ve ABD üyeliği"
    },
    "lessonTitle": "Wilson İlkelerinde açık diplomasi / Milletler Cemiyeti ve ABD üyeliği",
    "feedGroupKey": "v57-tarih-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-tarih-t03-q3",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Wilson İlkelerinde açık diplomasi",
    "text": "On Dört İlkenin silahlanmayı sınırlama ve açık antlaşmalar önerileri, savaş sonrası barış düzeni tasarısı kapsamında değerlendirilir.",
    "blank": "savaş sonrası barış düzeni tasarısı",
    "wrong": [
      "yenilgi sonrası mütareke hükümleri",
      "savaş öncesi güç dengesi ittifakı",
      "sömürge idaresinde vergi reformu"
    ],
    "explanation": "Program, Birinci Dünya Savaşı sonrası uluslararası düzen için ilkeler öneriyordu.",
    "source": "https://www.archives.gov/milestone-documents/president-woodrow-wilsons-14-points",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-03",
      "title": "Wilson İlkelerinde açık diplomasi / Milletler Cemiyeti ve ABD üyeliği"
    },
    "lessonTitle": "Wilson İlkelerinde açık diplomasi / Milletler Cemiyeti ve ABD üyeliği",
    "feedGroupKey": "v57-tarih-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-tarih-t03-q4",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Milletler Cemiyeti ve ABD üyeliği",
    "text": "Wilson’ın kuruluşunu savunduğu Milletler Cemiyetine Amerika Birleşik Devletleri üye olmadı.",
    "blank": "üye olmadı",
    "wrong": [
      "kurucu üye olarak katıldı",
      "Senato onayından sonra katıldı",
      "önce katılıp kısa süre sonra ayrıldı"
    ],
    "explanation": "ABD Senatosu Versay Antlaşması’nı onaylamadı ve ABD örgüte katılmadı.",
    "source": "https://www.archives.gov/milestone-documents/president-woodrow-wilsons-14-points",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-03",
      "title": "Wilson İlkelerinde açık diplomasi / Milletler Cemiyeti ve ABD üyeliği"
    },
    "lessonTitle": "Wilson İlkelerinde açık diplomasi / Milletler Cemiyeti ve ABD üyeliği",
    "feedGroupKey": "v57-tarih-konu-06",
    "feedHidden": false,
    "feedCard": {
      "title": "Öneren ülke neden üye olmadı?",
      "intro": "Wilson örgütü savundu; ABD’nin Milletler Cemiyetine katılması ise gerçekleşmedi.",
      "text": "Wilson’ın On Dört İlkesinin son maddesi, devletlerin bağımsızlığını ve toprak bütünlüğünü koruyacak genel bir birlik öneriyordu. Milletler Cemiyeti bu uluslararası örgütlenme arayışının sonucunda kuruldu.\n\nBuna rağmen Amerika Birleşik Devletleri örgüte katılmadı. ABD Senatosunun Versay Antlaşması’nı onaylamaması, başkanın dış politika hedefi ile iç siyasi onay sürecinin farklı aşamalar olduğunu gösterir.\n\nÖrgütü önermek, üyeliğin otomatik olarak tamamlanmasını sağlamaz. Bir tarih sorusunda düşüncenin sahibi, kuruluş belgesi ve fiilî üyeler ayrı ayrı kontrol edilmelidir. Uluslararası düzen tasarısı, ülkelerin kendi karar mekanizmalarıyla birlikte değerlendirilir; yalnız liderin niyetinden uygulama sonucu çıkarılmaz.",
      "source": "https://www.archives.gov/milestone-documents/president-woodrow-wilsons-14-points",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ],
      "diagram": {
        "kind": "flow",
        "title": "Öneri ile üyelik",
        "nodes": [
          "Wilson’ın örgüt önerisi",
          "Senatonun onay vermemesi",
          "ABD’nin üye olmaması"
        ],
        "note": "Uluslararası öneri ile ülke içindeki onay ayrı aşamalardır."
      }
    }
  },
  {
    "key": "v57-tarih-t03-q5",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Milletler Cemiyeti ve ABD üyeliği",
    "text": "Wilson’ın örgütü savunmasına rağmen ABD’nin katılmaması, dış politika önerisi ile iç hukukta gerekli onayın ayrı süreçler olduğunu gösterir.",
    "blank": "iç hukukta gerekli onayın",
    "wrong": [
      "başkanlık seçimi kampanyasının",
      "müzakerelerdeki protokol sırasının",
      "örgütün kuruluş yerinin"
    ],
    "explanation": "Bir liderin önerisi, ülkesinin ilgili antlaşmaya gerekli onayı verdiği anlamına gelmez.",
    "source": "https://www.archives.gov/milestone-documents/president-woodrow-wilsons-14-points",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-03",
      "title": "Wilson İlkelerinde açık diplomasi / Milletler Cemiyeti ve ABD üyeliği"
    },
    "lessonTitle": "Wilson İlkelerinde açık diplomasi / Milletler Cemiyeti ve ABD üyeliği",
    "feedGroupKey": "v57-tarih-konu-06",
    "feedHidden": true
  },
  {
    "key": "v57-tarih-t04-q1",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "1926 Medeni Kanunu ve aile hukuku",
    "text": "1926 Türk Medeni Kanunu, ağırlıklı olarak kişi ve aile hukukuna ilişkin düzenlemeler getirdi.",
    "blank": "kişi ve aile hukukuna",
    "wrong": [
      "milletvekili seçimlerinin usulüne",
      "ceza yargılamasının aşamalarına",
      "idari teşkilatın kuruluşuna"
    ],
    "explanation": "Medeni hukuk, kişiler ve aile ilişkileri gibi özel hukuk alanlarını düzenler.",
    "source": "https://www.tbmm.gov.tr/Milletvekili/UyeGenelKurulKonusmalariDetay?eid=64088",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-04",
      "title": "1926 Medeni Kanunu ve aile hukuku / Kadınların milletvekili seçimlerine katılması"
    },
    "lessonTitle": "1926 Medeni Kanunu ve aile hukuku / Kadınların milletvekili seçimlerine katılması",
    "feedGroupKey": "v57-tarih-konu-07",
    "feedHidden": false,
    "feedCard": {
      "title": "Aile hukukunda yeni düzen",
      "intro": "1926 Medeni Kanunu, aile ve kişi hukukundaki dönüşümün başlıca adımlarındandı.",
      "text": "1926’da kabul edilen Türk Medeni Kanunu, kişi ve aile ilişkilerini düzenleyen hukuk alanında kapsamlı bir değişim getirdi. Medeni nikâh ve tek eşlilik, bu dönüşümün okul programlarında öne çıkan örnekleridir.\n\nKanun; evlenme, boşanma ve miras gibi özel hukuk ilişkileriyle ilgilidir. Milletvekili seçimlerine katılma hakkının aynı düzenlemeyle verildiğini söylemek, medeni haklarla siyasi hakların farklı tarihlerini karıştırır.\n\nTarihsel değerlendirmede düzenlemenin kendi dönemindeki kazanımları incelenir. 1926 metnini bugünkü Medeni Kanun’un bütün hükümleriyle aynı saymak da doğru değildir. Sorularda hem olayın yılı hem düzenlenen hukuk alanı birlikte izlenmelidir.",
      "source": "https://www.tbmm.gov.tr/Milletvekili/UyeGenelKurulKonusmalariDetay?eid=64088",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ],
      "diagram": {
        "kind": "compare",
        "title": "1926’da medeni hukuk",
        "nodes": [
          "Kişi ve aile ilişkileri",
          "Medeni nikâh düzeni",
          "Tek eşlilik ilkesi"
        ],
        "note": "Milletvekili seçim hakkının tanınması ayrı bir gelişmedir."
      }
    }
  },
  {
    "key": "v57-tarih-t04-q2",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "1926 Medeni Kanunu ve aile hukuku",
    "text": "Medeni nikâhın düzenlenmesi ile milletvekili seçme hakkının tanınması karşılaştırıldığında medeni haklar ile siyasi haklar ayrımı yapılmalıdır.",
    "blank": "medeni haklar ile siyasi haklar",
    "wrong": [
      "yerel haklar ile çevre hakları",
      "sosyal güvenlik hakkı ile çalışma hakkı",
      "sendika hakkı ile dilekçe hakkı"
    ],
    "explanation": "Aile hukuku düzenlemesi ile seçim hakkı farklı hukuk ve hak alanlarıdır.",
    "source": "https://www.tbmm.gov.tr/Milletvekili/UyeGenelKurulKonusmalariDetay?eid=64088",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-04",
      "title": "1926 Medeni Kanunu ve aile hukuku / Kadınların milletvekili seçimlerine katılması"
    },
    "lessonTitle": "1926 Medeni Kanunu ve aile hukuku / Kadınların milletvekili seçimlerine katılması",
    "feedGroupKey": "v57-tarih-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-tarih-t04-q3",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "1926 Medeni Kanunu ve aile hukuku",
    "text": "1926 Medeni Kanunu ile günümüzdeki kanunun bütün maddelerinin aynı olduğunu varsaymak, sonraki hukuki değişiklikleri göz ardı eder.",
    "blank": "sonraki hukuki değişiklikleri",
    "wrong": [
      "1926’da bir kanun kabul edildiğini",
      "aile hukukunun düzenlendiğini",
      "tarihsel metnin kendi döneminde incelenmesini"
    ],
    "explanation": "Bugünkü hükümler geçmiş metne doğrudan aktarılmamalıdır.",
    "source": "https://www.tbmm.gov.tr/Milletvekili/UyeGenelKurulKonusmalariDetay?eid=64088",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-04",
      "title": "1926 Medeni Kanunu ve aile hukuku / Kadınların milletvekili seçimlerine katılması"
    },
    "lessonTitle": "1926 Medeni Kanunu ve aile hukuku / Kadınların milletvekili seçimlerine katılması",
    "feedGroupKey": "v57-tarih-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-tarih-t04-q4",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Kadınların milletvekili seçimlerine katılması",
    "text": "Türkiye’de kadınların milletvekili seçme ve seçilme hakkı 5 Aralık 1934 tarihinde tanındı.",
    "blank": "1934",
    "wrong": [
      "1926",
      "1930",
      "1933"
    ],
    "explanation": "1930 belediye, 1933 köy yönetimi, 1934 milletvekili seçimleriyle ilişkilidir.",
    "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/28b701d2-3d8a-4050-abf6-01866e9383db.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-04",
      "title": "1926 Medeni Kanunu ve aile hukuku / Kadınların milletvekili seçimlerine katılması"
    },
    "lessonTitle": "1926 Medeni Kanunu ve aile hukuku / Kadınların milletvekili seçimlerine katılması",
    "feedGroupKey": "v57-tarih-konu-08",
    "feedHidden": false,
    "feedCard": {
      "title": "1934’te ulusal temsil",
      "intro": "5 Aralık 1934 değişikliği, kadınların milletvekili seçme ve seçilme hakkını tanıdı.",
      "text": "Türkiye’de kadınların siyasi hakları farklı aşamalarda genişledi. Belediye seçimlerine katılım 1930’da, köy yönetimine ilişkin haklar 1933’te, milletvekili seçme ve seçilme hakkı ise 5 Aralık 1934’te tanındı.\n\nBu sıralama, bütün temsil düzeylerinin tek bir günde açıldığını düşünmeyi engeller. Ulusal parlamentoya ilişkin değişiklik, Anayasa ve seçim mevzuatındaki düzenlemelerle gerçekleşti; yalnızca yerel bir uygulama değildi.\n\nBir kronoloji sorusunda hakların hangi kurum ve seçim düzeyine ait olduğu belirlenmelidir. Medeni Kanun’un kabulüyle milletvekilliği hakkının tanınması farklı gelişmelerdir. İlk kadın milletvekillerinin 1935 seçimleriyle Meclise girmesi, hukuki değişiklik ile seçim uygulamasının zamanını ayırmayı sağlar.",
      "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/28b701d2-3d8a-4050-abf6-01866e9383db.pdf",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Kadınların siyasi hakları",
        "nodes": [
          "1930: Belediye seçimleri",
          "1933: Köy yönetimi",
          "1934: Milletvekili seçimleri"
        ],
        "note": "İlk kadın milletvekilleri 1935 seçimleriyle Meclise girdi."
      }
    }
  },
  {
    "key": "v57-tarih-t04-q5",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Kadınların milletvekili seçimlerine katılması",
    "text": "Kadınlara milletvekili seçilme hakkının 1934’te tanınması ve ilk kadın milletvekillerinin 1935’te seçilmesi, hak tanınması ile hakkın seçimde kullanılmasının farklı tarihlerde olabileceğini gösterir.",
    "blank": "hak tanınması ile hakkın seçimde kullanılmasının",
    "wrong": [
      "belediye seçimi ile köy seçiminin",
      "anayasa yapımı ile anayasa değişikliğinin",
      "aday gösterme ile adaylıktan çekilmenin"
    ],
    "explanation": "Hukuki düzenleme seçimden önce yapılır; hakla uygulamanın tarihleri ayrı kaydedilir.",
    "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/28b701d2-3d8a-4050-abf6-01866e9383db.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-tarih-04",
      "title": "1926 Medeni Kanunu ve aile hukuku / Kadınların milletvekili seçimlerine katılması"
    },
    "lessonTitle": "1926 Medeni Kanunu ve aile hukuku / Kadınların milletvekili seçimlerine katılması",
    "feedGroupKey": "v57-tarih-konu-08",
    "feedHidden": true
  },
  {
    "key": "v57-cografya-t01-q1",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Sıcaklık terselmesinde düşey profil",
    "text": "Bir hava katmanında yükseklik arttıkça sıcaklık da artıyorsa bu katmanda sıcaklık terselmesi vardır.",
    "blank": "sıcaklık terselmesi",
    "wrong": [
      "adiyabatik soğuma",
      "yatay adveksiyon",
      "orografik yağış"
    ],
    "explanation": "Terselmenin tanımlayıcı özelliği sıcaklığın yükseklikle artmasıdır.",
    "source": "https://www.weather.gov/lmk/inversion",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-01",
      "title": "Sıcaklık terselmesinde düşey profil / Kentsel ısı adasında yüzey özellikleri"
    },
    "lessonTitle": "Sıcaklık terselmesinde düşey profil / Kentsel ısı adasında yüzey özellikleri",
    "feedGroupKey": "v57-cografya-konu-01",
    "feedHidden": false,
    "feedCard": {
      "title": "Yükseldikçe ısınan katman",
      "intro": "Terselmede belirli bir hava katmanında sıcaklık, yükseklikle birlikte artar.",
      "text": "Troposferde sıcaklığın yükseldikçe azalması yaygın bir durumdur; ancak her zaman aynı düşey düzen görülmez. Sıcaklık terselmesinde belirli bir katmanda yukarı çıkıldıkça hava sıcaklığı artar.\n\nAçık ve sakin gecelerde yer yüzeyi hızla enerji kaybedebilir. Yere yakın hava soğurken üstündeki hava daha sıcak kalır. Bu durum, alttaki havanın dikey karışmasını sınırlayan kararlı bir tabaka oluşturabilir.\n\nKirleticilerin yüzeye yakın birikmesi, emisyonların ve atmosfer koşullarının birlikte değerlendirilmesini gerektirir. Terselme tek başına yeni kirletici üretmez; var olan kirleticilerin dağılmasını zorlaştırabilir. Bir sıcaklık grafiğinde karar verirken yatay mesafe yerine yükseklik ekseni okunmalıdır.",
      "source": "https://www.weather.gov/lmk/inversion",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Terselmede hava katmanları",
        "nodes": [
          "Yüzeye yakın soğuk hava",
          "Üstte daha sıcak hava",
          "Sınırlanabilen dikey karışma"
        ],
        "note": "Sıcaklık belirli katmanda yükseklikle artar."
      }
    }
  },
  {
    "key": "v57-cografya-t01-q2",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Sıcaklık terselmesinde düşey profil",
    "text": "Açık ve sakin bir gecede yer yüzeyinin hızla soğuması, yüzeye yakın havanın üstteki havadan daha soğuk kalmasına yol açabilir.",
    "blank": "üstteki havadan daha soğuk",
    "wrong": [
      "üstteki havayla aynı sıcaklıkta",
      "üstteki havadan daha sıcak",
      "yüzeyin sıcaklığından tamamen bağımsız"
    ],
    "explanation": "Gece yüzeyinin enerji kaybı, yere yakın soğuk bir katman oluşturabilir.",
    "source": "https://www.weather.gov/lmk/inversion",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-01",
      "title": "Sıcaklık terselmesinde düşey profil / Kentsel ısı adasında yüzey özellikleri"
    },
    "lessonTitle": "Sıcaklık terselmesinde düşey profil / Kentsel ısı adasında yüzey özellikleri",
    "feedGroupKey": "v57-cografya-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-cografya-t01-q3",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Sıcaklık terselmesinde düşey profil",
    "text": "Terselme sırasında kirletici birikiminin artması, dikey karışmanın sınırlanması ile açıklanabilir.",
    "blank": "dikey karışmanın sınırlanması",
    "wrong": [
      "dikey karışmanın hızlanması",
      "alttaki havanın sürekli yükselmesi",
      "kirleticilerin terselme boyunca hızla seyrelmesi"
    ],
    "explanation": "Kararlı tabaka kirleticilerin yukarı doğru dağılmasını zorlaştırır.",
    "source": "https://www.weather.gov/lmk/inversion",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-01",
      "title": "Sıcaklık terselmesinde düşey profil / Kentsel ısı adasında yüzey özellikleri"
    },
    "lessonTitle": "Sıcaklık terselmesinde düşey profil / Kentsel ısı adasında yüzey özellikleri",
    "feedGroupKey": "v57-cografya-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-cografya-t01-q4",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Kentsel ısı adasında yüzey özellikleri",
    "text": "Ağaçların gölgesi ve buharlaşma yoluyla serinleme, kentsel ısı adasını azaltabilen süreçlerdir.",
    "blank": "kentsel ısı adasını",
    "wrong": [
      "bölgesel yağış gölgesini",
      "dinamik yüksek basıncı",
      "denizelliğin yıllık sıcaklık farkına etkisini"
    ],
    "explanation": "Bitki örtüsü, yerel yüzey enerji dengesini ve sıcaklığı etkiler.",
    "source": "https://www.epa.gov/heatislands/what-are-heat-islands",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-01",
      "title": "Sıcaklık terselmesinde düşey profil / Kentsel ısı adasında yüzey özellikleri"
    },
    "lessonTitle": "Sıcaklık terselmesinde düşey profil / Kentsel ısı adasında yüzey özellikleri",
    "feedGroupKey": "v57-cografya-konu-02",
    "feedHidden": false,
    "feedCard": {
      "title": "Aynı kentte farklı sıcaklık",
      "intro": "Yüzey örtüsü, gölge ve ısı depolama özellikleri kent içindeki sıcaklık farklarını etkiler.",
      "text": "Kentsel ısı adası, yapılaşmış bir alanın çevresindeki daha az yapılaşmış bölgelere göre daha sıcak olmasıyla tanımlanır. Kentin kendi mahalleleri arasında da belirgin sıcaklık farkları oluşabilir.\n\nBeton ve asfalt gibi yüzeylerin enerji alışverişi, bitki örtüsünden farklıdır. Ağaçlar gölge sağlar; bitkilerin su kaybı ve buharlaşma çevreyi serinletebilir. Yapıların dizilişi hava akışını da etkiler.\n\nUyduyla ölçülen yüzey sıcaklığı ile yerden belirli yükseklikte ölçülen hava sıcaklığı aynı değişken değildir. İki mahalleyi karşılaştırırken ölçüm saati, yöntem ve hava durumu eşleştirilmelidir. Tek bir sıcak çatı görüntüsünden bütün kentin gece hava sıcaklığı hesaplanamaz.",
      "source": "https://www.epa.gov/heatislands/what-are-heat-islands",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ],
      "diagram": {
        "kind": "flow",
        "title": "Kentsel enerji dengesi",
        "nodes": [
          "Yapılaşmış yüzeyler",
          "Isı depolama ve salma",
          "Çevreye göre sıcak alanlar"
        ],
        "note": "Yüzey sıcaklığıyla hava sıcaklığı aynı ölçüm değildir."
      }
    }
  },
  {
    "key": "v57-cografya-t01-q5",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Kentsel ısı adasında yüzey özellikleri",
    "text": "Uydu görüntüsündeki sıcak bir çatı ile termometrenin ölçtüğü sokak havasını doğrudan eşitlemek, yüzey sıcaklığı ile hava sıcaklığını karıştırır.",
    "blank": "yüzey sıcaklığı ile hava sıcaklığını",
    "wrong": [
      "yüzey sıcaklığı ile albedo değerini",
      "hava sıcaklığı ile bağıl nemi",
      "gündüz sıcaklığı ile gece en düşük sıcaklığını"
    ],
    "explanation": "Uzaktan algılanan yüzey sıcaklığı ve hava sıcaklığı farklı ölçüm büyüklükleridir.",
    "source": "https://www.epa.gov/heatislands/what-are-heat-islands",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-01",
      "title": "Sıcaklık terselmesinde düşey profil / Kentsel ısı adasında yüzey özellikleri"
    },
    "lessonTitle": "Sıcaklık terselmesinde düşey profil / Kentsel ısı adasında yüzey özellikleri",
    "feedGroupKey": "v57-cografya-konu-02",
    "feedHidden": true
  },
  {
    "key": "v57-cografya-t02-q1",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "El Niño ve alize zayıflaması",
    "text": "ENSO’nun El Niño evresinde ekvatoral Pasifik’in orta ve doğu kesimlerinde yüzey suyu sıcaklığı olağanın üzerine çıkabilir.",
    "blank": "yüzey suyu sıcaklığı",
    "wrong": [
      "derin su tuzluluğu",
      "gelgit genliği",
      "deniz tabanı yükseltisi"
    ],
    "explanation": "El Niño, bu bölgelerdeki yüzey sularının olağandışı ısınmasıyla ilişkilidir.",
    "source": "https://oceanservice.noaa.gov/facts/ninonina.html",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-02",
      "title": "El Niño ve alize zayıflaması / Kıyısal yükselim ve besin taşınması"
    },
    "lessonTitle": "El Niño ve alize zayıflaması / Kıyısal yükselim ve besin taşınması",
    "feedGroupKey": "v57-cografya-konu-03",
    "feedHidden": false,
    "feedCard": {
      "title": "Pasifik’te değişen düzen",
      "intro": "El Niño sırasında ekvatoral Pasifik’in orta ve doğusunda yüzey suları olağandan sıcak olabilir.",
      "text": "El Niño, ekvatoral Pasifik’te okyanus ile atmosferin birlikte değiştiği ENSO sisteminin sıcak evresidir. Orta ve doğu kesimlerde yüzey suyu sıcaklıkları uzun dönem ortalamasının üzerine çıkar.\n\nAlizelerin zayıflaması, batıda birikmiş sıcak suyun doğuya yayılmasına katkı sağlar. Bu değişim, tropik yağış alanlarının ve daha uzak bölgelerdeki atmosfer dolaşımının da etkilenmesine yol açabilir.\n\nHer El Niño olayının şiddeti ve bölgesel etkisi aynı değildir. Bu yüzden bir ülkenin her yerinde mutlaka kuraklık yaratır biçiminde ezberlenmez. Deniz suyu sıcaklığı, rüzgâr ve olayın süresi birlikte izlenir; yalnız tek bir günün ölçümüyle ENSO evresi tanımlanmaz.",
      "source": "https://oceanservice.noaa.gov/facts/ninonina.html",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ],
      "diagram": {
        "kind": "flow",
        "title": "El Niño örüntüsü",
        "nodes": [
          "Alizelerde zayıflama",
          "Sıcak suyun doğuya yayılması",
          "Orta ve doğu Pasifik’te ısınma"
        ],
        "note": "Her olayın bölgesel yağış etkisi aynı değildir."
      }
    }
  },
  {
    "key": "v57-cografya-t02-q2",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "El Niño ve alize zayıflaması",
    "text": "El Niño sırasında alizelerin zayıflaması, batı Pasifik’teki sıcak yüzey suyunun doğuya yayılmasını kolaylaştırabilir.",
    "blank": "alizelerin zayıflaması",
    "wrong": [
      "alizelerin sürekli güçlenmesi",
      "doğu Pasifik’te yükselimin güçlenmesi",
      "sıcak yüzey suyunun batıda daha fazla birikmesi"
    ],
    "explanation": "Rüzgâr alanındaki değişim ekvator boyunca sıcak suyun dağılımını etkiler.",
    "source": "https://oceanservice.noaa.gov/facts/ninonina.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-02",
      "title": "El Niño ve alize zayıflaması / Kıyısal yükselim ve besin taşınması"
    },
    "lessonTitle": "El Niño ve alize zayıflaması / Kıyısal yükselim ve besin taşınması",
    "feedGroupKey": "v57-cografya-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-cografya-t02-q3",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "El Niño ve alize zayıflaması",
    "text": "İki El Niño olayının aynı kentte farklı yağış sonuçları doğurması, bölgesel etkilerin olayın özelliklerine göre değişebileceğini gösterir.",
    "blank": "olayın özelliklerine göre değişebileceğini",
    "wrong": [
      "aynı şiddetteki bütün olaylarda eşit olacağını",
      "tek bir sabit yağış sonucuna sahip olduğunu",
      "her olayda yalnız yerel buharlaşmayla belirlendiğini"
    ],
    "explanation": "ENSO etkileri olayın şiddetine, zamanlamasına ve bölgesel atmosfer koşullarına bağlıdır.",
    "source": "https://oceanservice.noaa.gov/facts/ninonina.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-02",
      "title": "El Niño ve alize zayıflaması / Kıyısal yükselim ve besin taşınması"
    },
    "lessonTitle": "El Niño ve alize zayıflaması / Kıyısal yükselim ve besin taşınması",
    "feedGroupKey": "v57-cografya-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-cografya-t02-q4",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Kıyısal yükselim ve besin taşınması",
    "text": "Kıyıdan uzaklaşan yüzey suyunun yerine daha derin suyun yükselmesine yükselim denir.",
    "blank": "yükselim",
    "wrong": [
      "çökme",
      "yatay adveksiyon",
      "gelgit"
    ],
    "explanation": "Yükselim, derin suyun yüzeye doğru dikey hareketidir.",
    "source": "https://oceanservice.noaa.gov/facts/upwelling.html",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-02",
      "title": "El Niño ve alize zayıflaması / Kıyısal yükselim ve besin taşınması"
    },
    "lessonTitle": "El Niño ve alize zayıflaması / Kıyısal yükselim ve besin taşınması",
    "feedGroupKey": "v57-cografya-konu-04",
    "feedHidden": false,
    "feedCard": {
      "title": "Derindeki su yüzeye çıktığında",
      "intro": "Yükselim, kıyıdan uzaklaşan yüzey suyunun yerini derin suyun almasıyla oluşabilir.",
      "text": "Bazı kıyılarda rüzgâr, yüzeydeki suyun kıyıdan uzaklaşmasına neden olur. Yerini daha derindeki su aldığında bu yükselme hareketine yükselim veya upwelling adı verilir.\n\nDerin su çoğunlukla daha soğuk ve besin maddelerince daha zengindir. Yüzeye ulaşan besinler, ışığın bulunduğu tabakada fitoplankton üretimini destekleyebilir. Bu nedenle yükselim alanları balıkçılık açısından önemli olabilir.\n\nYükselim ile bütün okyanusu dolaşan yatay akıntılar aynı hareket değildir. Sürecin güçlenmesi her canlı türünün aynı oranda artacağını da garanti etmez. Rüzgâr yönü, kıyı uzanışı ve okyanus koşulları birlikte değerlendirilerek yerel etki açıklanır.",
      "source": "https://oceanservice.noaa.gov/facts/upwelling.html",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ],
      "diagram": {
        "kind": "flow",
        "title": "Kıyısal yükselim",
        "nodes": [
          "Yüzey suyunun uzaklaşması",
          "Derin suyun yüzeye çıkması",
          "Besinlerin ışıklı alana taşınması"
        ],
        "note": "Üretkenlik, diğer çevre koşullarına da bağlıdır."
      }
    }
  },
  {
    "key": "v57-cografya-t02-q5",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Kıyısal yükselim ve besin taşınması",
    "text": "Yükselim alanlarında üretkenliğin artabilmesinin önemli nedeni derinden taşınan besin maddelerinin ışıklı tabakaya ulaşmasıdır.",
    "blank": "besin maddelerinin ışıklı tabakaya ulaşmasıdır",
    "wrong": [
      "derin suyun yüzeye göre her zaman daha sıcak olmasıdır",
      "besin maddelerinin ışık almayan tabakaya çekilmesidir",
      "yüzey suyunun kıyıdan uzaklaşmadan kalmasıdır"
    ],
    "explanation": "Besin bakımından zengin derin su, ışık alan bölgede birincil üretimi destekleyebilir.",
    "source": "https://oceanservice.noaa.gov/facts/upwelling.html",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-02",
      "title": "El Niño ve alize zayıflaması / Kıyısal yükselim ve besin taşınması"
    },
    "lessonTitle": "El Niño ve alize zayıflaması / Kıyısal yükselim ve besin taşınması",
    "feedGroupKey": "v57-cografya-konu-04",
    "feedHidden": true
  },
  {
    "key": "v57-cografya-t03-q1",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Toprak profilinde horizonlar",
    "text": "Toprak oluşum süreçleri sonucunda profil içinde farklılaşan düşey katmanlara horizon denir.",
    "blank": "horizon",
    "wrong": [
      "ana materyal",
      "toprak agregası",
      "jeolojik formasyon"
    ],
    "explanation": "Horizon, toprak profilindeki oluşumsal özelliklerle ayırt edilen katmandır.",
    "source": "https://www.nrcs.usda.gov/resources/guides-and-instructions/soil-taxonomy",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-03",
      "title": "Toprak profilinde horizonlar / Toprak dokusunda tane oranları"
    },
    "lessonTitle": "Toprak profilinde horizonlar / Toprak dokusunda tane oranları",
    "feedGroupKey": "v57-cografya-konu-05",
    "feedHidden": false,
    "feedCard": {
      "title": "Toprağın düşey katmanları",
      "intro": "Toprak horizonları; oluşum süreçlerinin renk, yapı ve bileşimde bıraktığı farklılıklarla tanınır.",
      "text": "Bir toprak profilinde yüzeyden derine doğru farklı özellikler gösteren katmanlara horizon denir. Bunlar yalnız değişik renkli rastgele çizgiler değildir; toprak oluşum süreçleriyle ilişkilidir.\n\nO horizonu organik materyalle, A horizonu ise genellikle organik maddeyle karışmış mineral üst toprakla ilişkilendirilir. Bazı profillerde yıkanma ve birikme süreçleri başka horizonları belirginleştirir. Her toprakta bütün horizonlar bulunmaz.\n\nHorizon adını belirlerken yalnız derinlik yeterli olmaz. Renk, yapı, bileşim ve sınırlar birlikte incelenir. Aşınmış bir yamaçta üst katmanın eksik olması, profilin ideal ders çizimine uymamasını açıklayabilir; doğal topraklar tek bir şablona zorlanmaz.",
      "source": "https://www.nrcs.usda.gov/resources/guides-and-instructions/soil-taxonomy",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Toprak profilini okumak",
        "nodes": [
          "O: Organik materyal",
          "A: Mineral üst toprak",
          "Profilde farklılaşan horizonlar"
        ],
        "note": "Her toprakta bütün horizonların bulunması gerekmez."
      }
    }
  },
  {
    "key": "v57-cografya-t03-q2",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Toprak profilinde horizonlar",
    "text": "Organik artıkların baskın olduğu bir yüzey katmanı, O horizonu ile ilişkilendirilir.",
    "blank": "O horizonu",
    "wrong": [
      "A horizonu",
      "C horizonu",
      "R ana kayası"
    ],
    "explanation": "O horizonu organik materyalin baskınlığıyla tanınır.",
    "source": "https://www.nrcs.usda.gov/resources/guides-and-instructions/soil-taxonomy",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-03",
      "title": "Toprak profilinde horizonlar / Toprak dokusunda tane oranları"
    },
    "lessonTitle": "Toprak profilinde horizonlar / Toprak dokusunda tane oranları",
    "feedGroupKey": "v57-cografya-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-cografya-t03-q3",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Toprak profilinde horizonlar",
    "text": "Bir toprak profilinde ders çizimindeki bütün horizonların bulunmaması, horizon dizisinin her toprakta aynı olmak zorunda olmadığını gösterir.",
    "blank": "her toprakta aynı olmak zorunda olmadığını",
    "wrong": [
      "bütün profillerin aynı horizon dizisini taşıdığını",
      "horizonların yalnız derinliğe göre belirlendiğini",
      "eksik her horizonun sınıflama hatası olduğunu"
    ],
    "explanation": "İklim, ana materyal, zaman ve aşınma gibi etkenler horizon gelişimini farklılaştırır.",
    "source": "https://www.nrcs.usda.gov/resources/guides-and-instructions/soil-taxonomy",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-03",
      "title": "Toprak profilinde horizonlar / Toprak dokusunda tane oranları"
    },
    "lessonTitle": "Toprak profilinde horizonlar / Toprak dokusunda tane oranları",
    "feedGroupKey": "v57-cografya-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-cografya-t03-q4",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Toprak dokusunda tane oranları",
    "text": "Toprak dokusunu sınıflandırmada kum, mil ve kil oranları temel alınır.",
    "blank": "kum, mil ve kil oranları",
    "wrong": [
      "agrega büyüklükleri ve biçimleri",
      "organik artıkların ayrışma derecesi",
      "gözeneklerin dağılım düzeni"
    ],
    "explanation": "Doku sınıfı mineral tanelerin boyut dağılımıyla belirlenir.",
    "source": "https://www.nrcs.usda.gov/sites/default/files/2022-10/SSIR45.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-03",
      "title": "Toprak profilinde horizonlar / Toprak dokusunda tane oranları"
    },
    "lessonTitle": "Toprak profilinde horizonlar / Toprak dokusunda tane oranları",
    "feedGroupKey": "v57-cografya-konu-06",
    "feedHidden": false,
    "feedCard": {
      "title": "Kum, mil ve kilin oranı",
      "intro": "Toprak dokusu, mineral ince toprak içindeki kum, mil ve kil oranlarıyla tanımlanır.",
      "text": "Toprak dokusu, kum, mil ve kil boyutundaki mineral tanelerin göreli oranlarıyla ilgilidir. Doku sınıfı; parçacıkların rengi veya toprağın yalnız kuru ağırlığı üzerinden belirlenmez.\n\nKum oranı yüksek bir örnekle kil oranı yüksek bir örnek su tutma ve hava geçişi bakımından farklı davranabilir. Bununla birlikte organik madde ve toprağın kümelenme yapısı da bu davranışları etkiler.\n\nDoku ile yapı kavramlarını ayırmak gerekir. Doku, tane boyutu dağılımını; yapı ise tanelerin bir araya gelme biçimini anlatır. Bir toprak parçasını ufalamak, kum tanelerini kendiliğinden kil boyutuna dönüştürmez; gözlenen değişimin hangi özelliğe ait olduğu sorulmalıdır.",
      "source": "https://www.nrcs.usda.gov/sites/default/files/2022-10/SSIR45.pdf",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Doku ile yapı",
        "nodes": [
          "Doku: Tane boyutu oranları",
          "Yapı: Tanelerin kümelenmesi",
          "İkisi su hareketini etkileyebilir"
        ],
        "note": "Toprak kümesini ufalamak, kumu kendiliğinden kile dönüştürmez."
      }
    }
  },
  {
    "key": "v57-cografya-t03-q5",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Toprak dokusunda tane oranları",
    "text": "Toprak kümelerinin parçalanmasıyla gözenek düzeninin değişmesi, tane boyutu oranları sabitse öncelikle yapı değişimidir.",
    "blank": "yapı değişimidir",
    "wrong": [
      "mineral tane boyutunun değişmesidir",
      "doku sınıfının zorunlu değişmesidir",
      "kum oranının zorunlu artmasıdır"
    ],
    "explanation": "Kümelenme ve gözenek düzeni yapıyla, tane boyutu oranları dokuyla ilgilidir.",
    "source": "https://www.nrcs.usda.gov/sites/default/files/2022-10/SSIR45.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-03",
      "title": "Toprak profilinde horizonlar / Toprak dokusunda tane oranları"
    },
    "lessonTitle": "Toprak profilinde horizonlar / Toprak dokusunda tane oranları",
    "feedGroupKey": "v57-cografya-konu-06",
    "feedHidden": true
  },
  {
    "key": "v57-cografya-t04-q1",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Uzaktan algılamada mekânsal çözünürlük",
    "text": "Uydu görüntüsünde bir pikselin yerde temsil ettiği alanın boyutu mekânsal çözünürlük ile ilişkilidir.",
    "blank": "mekânsal çözünürlük",
    "wrong": [
      "zamansal çözünürlük",
      "spektral çözünürlük",
      "radyometrik çözünürlük"
    ],
    "explanation": "Mekânsal çözünürlük, görüntüde ayırt edilebilir yer ayrıntısıyla ilişkilidir.",
    "source": "https://pubs.usgs.gov/gip/133/pdf/RemSens-Student_web.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-04",
      "title": "Uzaktan algılamada mekânsal çözünürlük / Coğrafi veride raster ve vektör"
    },
    "lessonTitle": "Uzaktan algılamada mekânsal çözünürlük / Coğrafi veride raster ve vektör",
    "feedGroupKey": "v57-cografya-konu-07",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir piksel ne kadar alan?",
      "intro": "Uydu görüntüsünde pikselin temsil ettiği yer alanı, görülebilecek ayrıntıyı sınırlar.",
      "text": "Uzaktan algılama, bir alan hakkında doğrudan temas kurmadan sensörlerle bilgi toplamaktır. Uydu görüntüleri, yansıyan veya yayılan elektromanyetik enerjinin ölçülmesiyle üretilebilir; görünür ışık tek seçenek değildir.\n\nMekânsal çözünürlük, görüntüdeki bir pikselin yerde temsil ettiği boyutla ilişkilidir. Küçük bir piksel daha küçük ayrıntıları ayırt etmeye yardımcı olabilir. Ancak bulut, gürültü ve algılayıcı özellikleri de sonucu etkiler.\n\nOn metre boyutlu bir piksel içindeki bütün küçük nesneler ayrı ayrı görünmez. Bir pikselde farklı yüzeyler bulunması karışık sinyal oluşturabilir. Ekranda görüntüyü büyütmek, ölçülmemiş yeni yer ayrıntısı yaratmaz; görüntüleme boyutu ile veri çözünürlüğü ayrılmalıdır.",
      "source": "https://pubs.usgs.gov/gip/133/pdf/RemSens-Student_web.pdf",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Uydu pikselinden ayrıntıya",
        "nodes": [
          "Sensörün enerji ölçümü",
          "Pikselin yerdeki alanı",
          "Ayırt edilebilen ayrıntı"
        ],
        "note": "Görüntüyü büyütmek, ölçülmemiş yeni ayrıntı üretmez."
      }
    }
  },
  {
    "key": "v57-cografya-t04-q2",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Uzaktan algılamada mekânsal çözünürlük",
    "text": "Aynı uydu görüntüsünü ekranda büyütmek, sensörün ölçmediği yeni arazi ayrıntısını üretmez.",
    "blank": "yeni arazi ayrıntısını üretmez",
    "wrong": [
      "yerdeki piksel boyutunu küçültür",
      "küçük nesneleri bağımsız olarak ölçer",
      "sensörün ilk ölçümünden daha ince ayrıntı kaydeder"
    ],
    "explanation": "Görüntüyü büyütmek mevcut veriyi büyütür; yeni fiziksel gözlem eklemez.",
    "source": "https://pubs.usgs.gov/gip/133/pdf/RemSens-Student_web.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-04",
      "title": "Uzaktan algılamada mekânsal çözünürlük / Coğrafi veride raster ve vektör"
    },
    "lessonTitle": "Uzaktan algılamada mekânsal çözünürlük / Coğrafi veride raster ve vektör",
    "feedGroupKey": "v57-cografya-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-cografya-t04-q3",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Uzaktan algılamada mekânsal çözünürlük",
    "text": "Bir piksel içinde hem tarla hem yol bulunması, kaydedilen sinyalin birden fazla yüzeyin katkısını içerebileceğini gösterir.",
    "blank": "birden fazla yüzeyin katkısını",
    "wrong": [
      "yalnız en büyük yüzeyin saf yansımasını",
      "yüzeylerin her birinin ayrı pikselde ölçüldüğünü",
      "karışık yüzeylerin otomatik ayırt edildiğini"
    ],
    "explanation": "Piksel alanındaki farklı örtüler karışık bir ölçüm oluşturabilir.",
    "source": "https://pubs.usgs.gov/gip/133/pdf/RemSens-Student_web.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-04",
      "title": "Uzaktan algılamada mekânsal çözünürlük / Coğrafi veride raster ve vektör"
    },
    "lessonTitle": "Uzaktan algılamada mekânsal çözünürlük / Coğrafi veride raster ve vektör",
    "feedGroupKey": "v57-cografya-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-cografya-t04-q4",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Coğrafi veride raster ve vektör",
    "text": "Bir arazinin yükselti değerlerini düzenli hücrelerde saklayan veri modeli raster modeldir.",
    "blank": "raster",
    "wrong": [
      "vektör",
      "nokta bulutu",
      "düzensiz üçgen ağı"
    ],
    "explanation": "Raster modelde uzay düzenli bir hücre ağıyla temsil edilir.",
    "source": "https://pubs.usgs.gov/unnumbered/70184440/report.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-04",
      "title": "Uzaktan algılamada mekânsal çözünürlük / Coğrafi veride raster ve vektör"
    },
    "lessonTitle": "Uzaktan algılamada mekânsal çözünürlük / Coğrafi veride raster ve vektör",
    "feedGroupKey": "v57-cografya-konu-08",
    "feedHidden": false,
    "feedCard": {
      "title": "Hücre mi, çizgi mi?",
      "intro": "Raster veri düzenli hücrelerden, vektör veri ise nokta, çizgi ve alan geometrilerinden yararlanır.",
      "text": "Coğrafi bilgi sistemlerinde raster model, alanı satır ve sütunlar hâlindeki hücrelerle temsil eder. Her hücreye yükselti veya arazi örtüsü gibi bir değer atanabilir; uydu görüntüleri yaygın örneklerdir.\n\nVektör modelde nokta, çizgi ve çokgen geometrileri kullanılır. Bir ölçüm istasyonu noktayla, yol çizgiyle, göl sınırı çokgenle gösterilebilir. Seçim, araştırılan olgunun niteliğine ve kullanım amacına bağlıdır.\n\nAynı olgu farklı modellerde temsil edilebilir; yolun vektör olması zorunlu bir doğa yasası değildir. Raster hücre boyutu ve vektörün ayrıntı düzeyi sonuçları etkiler. Modelin adı tek başına konum doğruluğunu veya verinin güncelliğini garanti etmez.",
      "source": "https://pubs.usgs.gov/unnumbered/70184440/report.pdf",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ],
      "diagram": {
        "kind": "compare",
        "title": "İki coğrafi veri modeli",
        "nodes": [
          "Raster: Düzenli hücreler",
          "Vektör: Nokta, çizgi, çokgen",
          "Amaca göre model seçimi"
        ],
        "note": "Model adı, konum doğruluğunu tek başına garanti etmez."
      }
    }
  },
  {
    "key": "v57-cografya-t04-q5",
    "author": "lessogro",
    "course": "Coğrafya",
    "topic": "Coğrafi veride raster ve vektör",
    "text": "Bir gölün çokgen olarak kaydedilmesi, kullanılan vektör modelin veri doğruluğunu kendiliğinden garanti ettiği anlamına gelmez.",
    "blank": "veri doğruluğunu kendiliğinden garanti ettiği",
    "wrong": [
      "alan geometrisi kullandığı",
      "koordinat bilgisi taşıyabildiği",
      "sınırın sayısal temsilini içerdiği"
    ],
    "explanation": "Doğruluk; ölçüm, ölçek, üretim yöntemi ve güncellikle ayrıca değerlendirilir.",
    "source": "https://pubs.usgs.gov/unnumbered/70184440/report.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-cografya-04",
      "title": "Uzaktan algılamada mekânsal çözünürlük / Coğrafi veride raster ve vektör"
    },
    "lessonTitle": "Uzaktan algılamada mekânsal çözünürlük / Coğrafi veride raster ve vektör",
    "feedGroupKey": "v57-cografya-konu-08",
    "feedHidden": true
  },
  {
    "key": "v57-vatandaslik-t01-q1",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Yazılı sorunun muhatabı ve işlevi",
    "text": "Anayasa’nın 98. maddesindeki yazılı sorunun muhatapları Cumhurbaşkanı yardımcıları ve bakanlardır.",
    "blank": "Cumhurbaşkanı yardımcıları ve bakanlardır",
    "wrong": [
      "Cumhurbaşkanı ve bakanlardır",
      "TBMM Başkanı ve komisyon başkanlarıdır",
      "Cumhurbaşkanı ile TBMM Başkanıdır"
    ],
    "explanation": "Madde 98, yazılı sorunun yürütme içindeki bu iki görev grubuna yöneltilmesini düzenler.",
    "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/37e7ee6c-8e27-4799-9c66-9156c92d92b0.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-01",
      "title": "Yazılı sorunun muhatabı ve işlevi / Genel görüşmenin konusu ve sonucu"
    },
    "lessonTitle": "Yazılı sorunun muhatabı ve işlevi / Genel görüşmenin konusu ve sonucu",
    "feedGroupKey": "v57-vatandaslik-konu-01",
    "feedHidden": false,
    "feedCard": {
      "title": "Milletvekili kime soru sorar?",
      "intro": "Yazılı soru, milletvekilinin Cumhurbaşkanı yardımcıları veya bakanlardan bilgi istemesidir.",
      "text": "Anayasa’nın 98. maddesine göre milletvekilleri, Cumhurbaşkanı yardımcılarına ve bakanlara yazılı soru yöneltebilir. Bu yol, yürütme faaliyetleri hakkında bilgi edinmeyi sağlar; sorunun kendisi bir yargı kararı değildir.\n\nÖrneğin bir bakanlığın yürüttüğü okul yapım programına ilişkin sayı ve takvim istenebilir. Muhatabı belirlerken konu alanı kadar Anayasa’da belirtilen görev grubu da dikkate alınır. Cumhurbaşkanı, bu maddede yazılı sorunun muhatabı olarak sayılmaz.\n\nYazılı soruyla genel görüşmeyi karıştırmamak gerekir. İlkinde belirli bir muhataptan yazılı cevap istenir; ikincisinde bir konu Genel Kurulda ele alınır. Sınavda yöntemin adı, muhatabı ve beklenen işlem birlikte okunmalıdır.",
      "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/37e7ee6c-8e27-4799-9c66-9156c92d92b0.pdf",
      "level": "Orta",
      "exams": [
        "KPSS"
      ],
      "diagram": {
        "kind": "flow",
        "title": "Yazılı sorunun yolu",
        "nodes": [
          "Milletvekilinin bilgi istemesi",
          "Bakan veya Cumhurbaşkanı yardımcısı",
          "Yazılı cevap"
        ],
        "note": "Bu yol, mahkûmiyet veya işlem iptali kararı değildir."
      }
    }
  },
  {
    "key": "v57-vatandaslik-t01-q2",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Yazılı sorunun muhatabı ve işlevi",
    "text": "Bir milletvekilinin bir bakana yönelttiği yazılı soru, doğrudan bilgi edinme yolu niteliğindedir.",
    "blank": "bilgi edinme yolu",
    "wrong": [
      "kanun kabul işlemi",
      "görevden alma kararı",
      "Meclis soruşturması kararı"
    ],
    "explanation": "Yazılı soru bilgi istemeyi sağlar; mahkeme hükmü veya işlem iptali oluşturmaz.",
    "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/37e7ee6c-8e27-4799-9c66-9156c92d92b0.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-01",
      "title": "Yazılı sorunun muhatabı ve işlevi / Genel görüşmenin konusu ve sonucu"
    },
    "lessonTitle": "Yazılı sorunun muhatabı ve işlevi / Genel görüşmenin konusu ve sonucu",
    "feedGroupKey": "v57-vatandaslik-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-vatandaslik-t01-q3",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Yazılı sorunun muhatabı ve işlevi",
    "text": "Bakanlıktan belirli bir yatırımın gerçekleşme oranının yazılı cevapla istenmesi, Meclis denetimi kapsamında yazılı soru örneğidir.",
    "blank": "yazılı soru",
    "wrong": [
      "genel görüşme",
      "Meclis araştırması",
      "Meclis soruşturması"
    ],
    "explanation": "Belirli bakandan yazılı bilgi istenmesi bu yöntemin ayırt edici özelliğidir.",
    "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/37e7ee6c-8e27-4799-9c66-9156c92d92b0.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-01",
      "title": "Yazılı sorunun muhatabı ve işlevi / Genel görüşmenin konusu ve sonucu"
    },
    "lessonTitle": "Yazılı sorunun muhatabı ve işlevi / Genel görüşmenin konusu ve sonucu",
    "feedGroupKey": "v57-vatandaslik-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-vatandaslik-t01-q4",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Genel görüşmenin konusu ve sonucu",
    "text": "Toplumu ve devlet faaliyetlerini ilgilendiren bir konunun TBMM Genel Kurulunda ele alınmasına genel görüşme denir.",
    "blank": "genel görüşme",
    "wrong": [
      "Meclis araştırması",
      "Meclis soruşturması",
      "yazılı soru"
    ],
    "explanation": "Genel görüşme, ilgili konunun Genel Kurulda görüşülmesidir.",
    "source": "https://tbmm.gov.tr/ParlamentoTerimleriSozluk",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-01",
      "title": "Yazılı sorunun muhatabı ve işlevi / Genel görüşmenin konusu ve sonucu"
    },
    "lessonTitle": "Yazılı sorunun muhatabı ve işlevi / Genel görüşmenin konusu ve sonucu",
    "feedGroupKey": "v57-vatandaslik-konu-02",
    "feedHidden": false,
    "feedCard": {
      "title": "Genel Kurulda ortak konu",
      "intro": "Genel görüşme, toplumu ve devlet faaliyetlerini ilgilendiren bir konunun Mecliste ele alınmasıdır.",
      "text": "Genel görüşme, toplumu ve devlet faaliyetlerini ilgilendiren belirli bir konunun TBMM Genel Kurulunda görüşülmesidir. Büyük bir çevre sorunu veya dış politika gelişmesi bu kapsamda gündeme gelebilir.\n\nYöntemin ayırt edici yanı, konunun Genel Kurul düzeyinde tartışılmasıdır. TBMM’nin Parlamento Terimleri Sözlüğü, genel görüşme sonunda oylama yapılmadığını ve karar alınmadığını belirtir. Görüşmelerin yapılmasıyla kanun kabul edilmesi farklı işlemlerdir.\n\nBu nedenle bir tartışmanın tamamlanması, kendiliğinden yürürlüğe girmiş yeni bir düzenleme yaratmaz. Soruda özel komisyonla bilgi toplama anlatılıyorsa Meclis araştırması da değerlendirilmelidir. Yöntemler, benzer konuları ele alsalar bile amaç ve işleyiş bakımından ayırt edilir.",
      "source": "https://tbmm.gov.tr/ParlamentoTerimleriSozluk",
      "level": "Orta",
      "exams": [
        "KPSS"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Genel görüşmenin işlevi",
        "nodes": [
          "Toplumu ilgilendiren konu",
          "Genel Kurulda görüşme",
          "Görüşlerin açıklanması"
        ],
        "note": "Görüşme sonunda kanun veya bağlayıcı karar oylaması yapılmaz."
      }
    }
  },
  {
    "key": "v57-vatandaslik-t01-q5",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Genel görüşmenin konusu ve sonucu",
    "text": "Bir genel görüşmenin tamamlanması, tek başına yeni bir kanunun yürürlüğe girdiği sonucunu doğurmaz.",
    "blank": "yeni bir kanunun yürürlüğe girdiği",
    "wrong": [
      "konunun Genel Kurulda tartışıldığı",
      "milletvekillerinin görüş açıklayabildiği",
      "Meclisin bilgi edinme işlevi yürüttüğü"
    ],
    "explanation": "Genel görüşme sonunda kanun oylaması veya bağlayıcı karar alınması söz konusu değildir.",
    "source": "https://tbmm.gov.tr/ParlamentoTerimleriSozluk",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-01",
      "title": "Yazılı sorunun muhatabı ve işlevi / Genel görüşmenin konusu ve sonucu"
    },
    "lessonTitle": "Yazılı sorunun muhatabı ve işlevi / Genel görüşmenin konusu ve sonucu",
    "feedGroupKey": "v57-vatandaslik-konu-02",
    "feedHidden": true
  },
  {
    "key": "v57-vatandaslik-t02-q1",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Meclis araştırmasında bilgi toplama",
    "text": "TBMM’nin belirli bir konuda bilgi edinmek amacıyla yaptığı inceleme Meclis araştırmasıdır.",
    "blank": "Meclis araştırmasıdır",
    "wrong": [
      "Meclis soruşturmasıdır",
      "genel görüşmedir",
      "yazılı sorudur"
    ],
    "explanation": "Anayasa madde 98, Meclis araştırmasını bu bilgi edinme amacıyla tanımlar.",
    "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/37e7ee6c-8e27-4799-9c66-9156c92d92b0.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-02",
      "title": "Meclis araştırmasında bilgi toplama / Meclis soruşturmasında cezai sorumluluk"
    },
    "lessonTitle": "Meclis araştırmasında bilgi toplama / Meclis soruşturmasında cezai sorumluluk",
    "feedGroupKey": "v57-vatandaslik-konu-03",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir sorun için komisyon",
      "intro": "Meclis araştırması, belirli bir konuda bilgi edinmek amacıyla yapılan incelemedir.",
      "text": "Meclis araştırması, belli bir konuda bilgi edinmek üzere yapılan incelemedir. TBMM kendi içinden bir araştırma komisyonu kurarak konuyla ilgili verileri ve açıklamaları değerlendirebilir.\n\nÖrneğin belirli bir sektördeki iş güvenliği sorunlarının nedenlerini araştırmak, bu yöntemin amacına uygundur. Komisyonun bilgi toplaması ve rapor hazırlaması, ceza mahkemesinin hüküm kurmasıyla aynı faaliyet değildir; rapor da kendiliğinden mahkûmiyet oluşturmaz.\n\nAraştırma ile soruşturma sözcüklerinin gündelik benzerliği sınavda yanıltıcı olabilir. Meclis araştırması genel bir sorun hakkında bilgi toplamaya yönelirken Meclis soruşturması özel anayasal koşullarda görevle ilgili cezai sorumluluğu araştırır. Önce incelenen konu ve süreçteki amaç belirlenmelidir.",
      "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/37e7ee6c-8e27-4799-9c66-9156c92d92b0.pdf",
      "level": "Orta",
      "exams": [
        "KPSS"
      ],
      "diagram": {
        "kind": "flow",
        "title": "Meclis araştırması",
        "nodes": [
          "Belirli konuda bilgi ihtiyacı",
          "Özel komisyonda inceleme",
          "Bulguların raporlanması"
        ],
        "note": "Araştırma raporu, mahkeme mahkûmiyeti oluşturmaz."
      }
    }
  },
  {
    "key": "v57-vatandaslik-t02-q2",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Meclis araştırmasında bilgi toplama",
    "text": "Bir sektördeki kazaların nedenlerini bilgi toplayarak inceleyen TBMM komisyonu, Meclis araştırmasının bilgi edinme işlevini yerine getirir.",
    "blank": "bilgi edinme işlevini",
    "wrong": [
      "görev suçu yargılamasını",
      "kesin hesap hükmü vermeyi",
      "idari işlemi iptal etmeyi"
    ],
    "explanation": "Araştırma komisyonu bir konuda inceleme yapar; ceza mahkemesi gibi hüküm vermez.",
    "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/37e7ee6c-8e27-4799-9c66-9156c92d92b0.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-02",
      "title": "Meclis araştırmasında bilgi toplama / Meclis soruşturmasında cezai sorumluluk"
    },
    "lessonTitle": "Meclis araştırmasında bilgi toplama / Meclis soruşturmasında cezai sorumluluk",
    "feedGroupKey": "v57-vatandaslik-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-vatandaslik-t02-q3",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Meclis araştırmasında bilgi toplama",
    "text": "Meclis araştırması raporunda bir sorun tespit edilmesi, ilgili kişilerin doğrudan mahkûm olması sonucunu kendiliğinden doğurmaz.",
    "blank": "doğrudan mahkûm olması",
    "wrong": [
      "sorun hakkında bilgi toplanması",
      "komisyonun bulgularını sunması",
      "Mecliste değerlendirme yapılabilmesi"
    ],
    "explanation": "Araştırma raporu yargısal mahkûmiyet hükmü değildir.",
    "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/37e7ee6c-8e27-4799-9c66-9156c92d92b0.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-02",
      "title": "Meclis araştırmasında bilgi toplama / Meclis soruşturmasında cezai sorumluluk"
    },
    "lessonTitle": "Meclis araştırmasında bilgi toplama / Meclis soruşturmasında cezai sorumluluk",
    "feedGroupKey": "v57-vatandaslik-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-vatandaslik-t02-q4",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Meclis soruşturmasında cezai sorumluluk",
    "text": "Cumhurbaşkanı yardımcıları ile bakanların görevleriyle ilgili suç iddialarının özel Meclis sürecinde incelenmesi Meclis soruşturması ile ilişkilidir.",
    "blank": "Meclis soruşturması",
    "wrong": [
      "Meclis araştırması",
      "genel görüşme",
      "yazılı soru"
    ],
    "explanation": "Anayasa madde 106, bu görevler bakımından soruşturma ve Yüce Divana sevk usulünü düzenler.",
    "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/37e7ee6c-8e27-4799-9c66-9156c92d92b0.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-02",
      "title": "Meclis araştırmasında bilgi toplama / Meclis soruşturmasında cezai sorumluluk"
    },
    "lessonTitle": "Meclis araştırmasında bilgi toplama / Meclis soruşturmasında cezai sorumluluk",
    "feedGroupKey": "v57-vatandaslik-konu-04",
    "feedHidden": false,
    "feedCard": {
      "title": "Araştırmadan farklı bir süreç",
      "intro": "Meclis soruşturması, belirli yürütme görevlilerinin görev suçları için özel bir anayasal yoldur.",
      "text": "Cumhurbaşkanı yardımcıları ve bakanların görevleriyle ilgili suç işledikleri iddiası için Anayasa’nın 106. maddesinde özel bir süreç düzenlenir. Bu kapsamda Meclis soruşturması, cezai sorumluluğun araştırılmasıyla ilişkilidir.\n\nSüreçte soruşturma açılması ve Yüce Divana sevk farklı kararlardır. Bir soruşturma başlatılması, suçun kesinleştiği veya kişinin otomatik olarak mahkûm olduğu anlamına gelmez. İddia, inceleme ve yargılama aşamaları birbirinden ayrılır.\n\nYüce Divan görevini Anayasa Mahkemesi yerine getirir. Bu özel yol, her kamu görevlisi hakkında her tür uyuşmazlığa uygulanmaz. Sorularda hem kişinin sıfatı hem fiilin görevle ilişkisi hem de hangi aşamanın anlatıldığı dikkatle izlenmelidir.",
      "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/37e7ee6c-8e27-4799-9c66-9156c92d92b0.pdf",
      "level": "Orta",
      "exams": [
        "KPSS"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Meclis soruşturması",
        "nodes": [
          "Görevle ilgili suç iddiası",
          "Özel anayasal soruşturma",
          "Koşulları varsa Yüce Divana sevk"
        ],
        "note": "Soruşturma açılması, suçun kesinleşmesi anlamına gelmez."
      }
    }
  },
  {
    "key": "v57-vatandaslik-t02-q5",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Meclis soruşturmasında cezai sorumluluk",
    "text": "Bir bakanın Yüce Divanda yargılanması hâlinde bu görevi Anayasa Mahkemesi yerine getirir.",
    "blank": "Anayasa Mahkemesi",
    "wrong": [
      "Yargıtay",
      "Danıştay",
      "Sayıştay"
    ],
    "explanation": "Anayasa Mahkemesi, Anayasa’da sayılan kişiler için Yüce Divan sıfatıyla yargılama yapar.",
    "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/37e7ee6c-8e27-4799-9c66-9156c92d92b0.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-02",
      "title": "Meclis araştırmasında bilgi toplama / Meclis soruşturmasında cezai sorumluluk"
    },
    "lessonTitle": "Meclis araştırmasında bilgi toplama / Meclis soruşturmasında cezai sorumluluk",
    "feedGroupKey": "v57-vatandaslik-konu-04",
    "feedHidden": true
  },
  {
    "key": "v57-vatandaslik-t03-q1",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Sayıştayın dış denetim görevi",
    "text": "Anayasa’da belirtilen kamu gelir, gider ve mallarını TBMM adına denetleyen kurum Sayıştaydır.",
    "blank": "Sayıştaydır",
    "wrong": [
      "Danıştaydır",
      "Kamu Denetçiliği Kurumudur",
      "Anayasa Mahkemesidir"
    ],
    "explanation": "Sayıştay kamu hesaplarının dış denetiminde anayasal görev üstlenir.",
    "source": "https://sayistay.gov.tr/pages/45-temel-ozellikleriyle-sayistay?lang=tr",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-03",
      "title": "Sayıştayın dış denetim görevi / Kesin hesapta gerçekleşen bütçe"
    },
    "lessonTitle": "Sayıştayın dış denetim görevi / Kesin hesapta gerçekleşen bütçe",
    "feedGroupKey": "v57-vatandaslik-konu-05",
    "feedHidden": false,
    "feedCard": {
      "title": "Kamu hesabını kim denetler?",
      "intro": "Sayıştay, Anayasa’da belirlenen kamu hesaplarını TBMM adına denetler.",
      "text": "Sayıştayın anayasal görevlerinden biri, merkezî yönetim bütçesi kapsamındaki kamu idareleri ile sosyal güvenlik kurumlarının gelir, gider ve mallarını TBMM adına denetlemektir. Bu, kamu kaynaklarının hesabının incelenmesini sağlar.\n\nDenetim, yalnız harcama tutarını toplayıp bir sayı duyurmaktan ibaret değildir. Kaynak kullanımının ilgili kurallarla ilişkisi de değerlendirilir. Sayıştayın sorumluların hesap ve işlemlerini kesin hükme bağlama görevi ayrıca bulunur.\n\nKurumun bu görevleri, belediye hizmeti yürütmek veya genel seçimleri yönetmekle karıştırılmamalıdır. Bir soruda kamu hesapları, mali denetim ve TBMM adına inceleme ifadeleri birlikte geçiyorsa Sayıştay öne çıkar. Görevin kapsamı Anayasa ve ilgili kanunlarla belirlenir.",
      "source": "https://sayistay.gov.tr/pages/45-temel-ozellikleriyle-sayistay?lang=tr",
      "level": "Orta",
      "exams": [
        "KPSS"
      ],
      "diagram": {
        "kind": "flow",
        "title": "Sayıştayın mali denetimi",
        "nodes": [
          "Anayasal kapsamdaki hesaplar",
          "TBMM adına dış denetim",
          "Hesap ve işlemlerin değerlendirmesi"
        ],
        "note": "Denetim yapmak, kurumun bütçesini bizzat harcamak değildir."
      }
    }
  },
  {
    "key": "v57-vatandaslik-t03-q2",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Sayıştayın dış denetim görevi",
    "text": "Bir merkezî yönetim idaresinin hesaplarının TBMM adına incelenmesi, Sayıştayın dış denetim göreviyle ilişkilidir.",
    "blank": "dış denetim",
    "wrong": [
      "kurum içi hiyerarşik denetim",
      "idari vesayet",
      "yasama organının kanun kabulü"
    ],
    "explanation": "Sayıştay idarenin mali hesap ve işlemlerini anayasal kapsam içinde inceler.",
    "source": "https://sayistay.gov.tr/pages/45-temel-ozellikleriyle-sayistay?lang=tr",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-03",
      "title": "Sayıştayın dış denetim görevi / Kesin hesapta gerçekleşen bütçe"
    },
    "lessonTitle": "Sayıştayın dış denetim görevi / Kesin hesapta gerçekleşen bütçe",
    "feedGroupKey": "v57-vatandaslik-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-vatandaslik-t03-q3",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Sayıştayın dış denetim görevi",
    "text": "Sayıştayın TBMM adına mali denetim yapması, denetlediği kurumların bütçesini bizzat harcama yetkisine sahip olduğu anlamına gelmez.",
    "blank": "bütçesini bizzat harcama yetkisine",
    "wrong": [
      "hesapları inceleme görevine",
      "denetim bulguları oluşturmasına",
      "mali sorumlulukları değerlendirmesine"
    ],
    "explanation": "Denetleyen kurumun görevi ile harcamayı yapan idarenin yetkisi farklıdır.",
    "source": "https://sayistay.gov.tr/pages/45-temel-ozellikleriyle-sayistay?lang=tr",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-03",
      "title": "Sayıştayın dış denetim görevi / Kesin hesapta gerçekleşen bütçe"
    },
    "lessonTitle": "Sayıştayın dış denetim görevi / Kesin hesapta gerçekleşen bütçe",
    "feedGroupKey": "v57-vatandaslik-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-vatandaslik-t03-q4",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Kesin hesapta gerçekleşen bütçe",
    "text": "Tamamlanan mali yılın bütçe uygulama sonuçlarını ortaya koyan belge kesin hesaptır.",
    "blank": "kesin hesaptır",
    "wrong": [
      "gelecek yıl bütçe teklifidir",
      "yatırım programıdır",
      "orta vadeli mali plandır"
    ],
    "explanation": "Kesin hesap, gerçekleşmiş bütçe uygulamasını incelemeye yarar.",
    "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/37e7ee6c-8e27-4799-9c66-9156c92d92b0.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-03",
      "title": "Sayıştayın dış denetim görevi / Kesin hesapta gerçekleşen bütçe"
    },
    "lessonTitle": "Sayıştayın dış denetim görevi / Kesin hesapta gerçekleşen bütçe",
    "feedGroupKey": "v57-vatandaslik-konu-06",
    "feedHidden": false,
    "feedCard": {
      "title": "Tahmin ile gerçekleşme",
      "intro": "Kesin hesap, bir bütçe döneminde gerçekleşen gelir ve giderlerin yasama denetimiyle ilişkilidir.",
      "text": "Bütçe, gelecek mali dönem için gelir tahminleri ve harcama yetkileri içerir. Kesin hesap ise tamamlanan dönemdeki bütçe uygulamasının sonuçlarını ortaya koyar; bu iki belge farklı zamanlara bakar.\n\nAnayasa’nın 161. maddesi, merkezî yönetim kesin hesap kanunu teklifinin sürecini düzenler. Sayıştayın genel uygunluk bildirimi de Meclisin bütçe uygulamasını incelemesinde rol oynar. Bu inceleme, başlangıçtaki hedefle gerçekleşen sonucun karşılaştırılmasına imkân verir.\n\nBir kalemin bütçede yer alması, o tutarın fiilen ve bütünüyle harcandığını tek başına göstermez. Gerçekleşen sonuçlar için uygulama kayıtlarına ve kesin hesaba bakılır. Tahmin, yetki ve gerçekleşme ayrımı mali soruların temelidir.",
      "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/37e7ee6c-8e27-4799-9c66-9156c92d92b0.pdf",
      "level": "Orta-zor",
      "exams": [
        "KPSS"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Bütçe ile kesin hesap",
        "nodes": [
          "Bütçe: Tahmin ve harcama yetkisi",
          "Kesin hesap: Gerçekleşen sonuçlar",
          "Mecliste uygulamanın incelenmesi"
        ],
        "note": "Başlangıç ödeneği, fiilî harcama miktarını tek başına göstermez."
      }
    }
  },
  {
    "key": "v57-vatandaslik-t03-q5",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Kesin hesapta gerçekleşen bütçe",
    "text": "Bir bütçe kalemindeki başlangıç ödeneği ile yıl sonunda fiilen yapılan harcamanın farklı olması, harcama yetkisi ile gerçekleşmenin farklı büyüklükler olduğunu gösterir.",
    "blank": "harcama yetkisi ile gerçekleşmenin",
    "wrong": [
      "gelir tahmini ile gelir kaynağının",
      "harcama türü ile harcama yerinin",
      "hesap yılı ile teklif tarihinin"
    ],
    "explanation": "Ödenek harcama yetkisi verir; tamamının fiilen harcandığını kanıtlamaz.",
    "source": "https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/37e7ee6c-8e27-4799-9c66-9156c92d92b0.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-03",
      "title": "Sayıştayın dış denetim görevi / Kesin hesapta gerçekleşen bütçe"
    },
    "lessonTitle": "Sayıştayın dış denetim görevi / Kesin hesapta gerçekleşen bütçe",
    "feedGroupKey": "v57-vatandaslik-konu-06",
    "feedHidden": true
  },
  {
    "key": "v57-vatandaslik-t04-q1",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Kamu Denetçiliğinde tavsiye kararı",
    "text": "İdarenin işleyişiyle ilgili şikâyetleri inceleyip tavsiyede bulunabilen kurum Kamu Denetçiliği Kurumudur.",
    "blank": "Kamu Denetçiliği Kurumudur",
    "wrong": [
      "Danıştaydır",
      "Sayıştaydır",
      "Anayasa Mahkemesidir"
    ],
    "explanation": "KDK, ombudsmanlık işleviyle idare hakkındaki şikâyetleri değerlendirir.",
    "source": "https://ombudsman.gov.tr/BizeHangiKonulardaBasvurabilirsiniz",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-04",
      "title": "Kamu Denetçiliğinde tavsiye kararı / Kişisel veride aydınlatma ve açık rıza"
    },
    "lessonTitle": "Kamu Denetçiliğinde tavsiye kararı / Kişisel veride aydınlatma ve açık rıza",
    "feedGroupKey": "v57-vatandaslik-konu-07",
    "feedHidden": false,
    "feedCard": {
      "title": "İdareye karşı ombudsman yolu",
      "intro": "KDK, idarenin işleyişiyle ilgili şikâyetleri inceler ve tavsiye kararları verebilir.",
      "text": "Kamu Denetçiliği Kurumu, idarenin işleyişiyle ilgili şikâyetleri inceleyen bir kurumdur. Kamu hizmetinden etkilenen kişinin başvurusu üzerine eylem, işlem veya davranışlar ilgili koşullar içinde değerlendirilir.\n\nKurumun tavsiye kararı verebilmesi, mahkeme gibi idari işlemi iptal ettiği anlamına gelmez. Tavsiyeye uyulup uyulmadığı ayrıca izlenir. Bu ayrım, yargısal denetimle ombudsman incelemesinin farklı araçlar olduğunu gösterir.\n\nHer uyuşmazlık için aynı başvuru yolu kullanılmaz; görev alanı ve başvuru koşulları incelenmelidir. Sınavda idarenin işleyişi, şikâyet ve tavsiye ifadeleri bir araya geldiğinde KDK düşünülür. Kurumun bir mahkeme olarak tanımlanması, kararının niteliğini yanlış aktarır.",
      "source": "https://ombudsman.gov.tr/BizeHangiKonulardaBasvurabilirsiniz",
      "level": "Orta",
      "exams": [
        "KPSS"
      ],
      "diagram": {
        "kind": "flow",
        "title": "Ombudsman incelemesi",
        "nodes": [
          "İdarenin işleyişine şikâyet",
          "KDK incelemesi ve tavsiye",
          "İdarenin yanıtının izlenmesi"
        ],
        "note": "Tavsiye kararı, mahkemenin iptal kararıyla aynı değildir."
      }
    }
  },
  {
    "key": "v57-vatandaslik-t04-q2",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Kamu Denetçiliğinde tavsiye kararı",
    "text": "KDK’nın idareye verdiği tavsiye kararı, mahkemenin verdiği iptal kararıyla aynı nitelikte değildir.",
    "blank": "mahkemenin verdiği iptal kararıyla",
    "wrong": [
      "şikâyetin incelenmesiyle",
      "iyi yönetim önerisiyle",
      "idarenin uygulamasının izlenmesiyle"
    ],
    "explanation": "KDK mahkeme değildir; tavsiye işlemi yargısal iptal hükmü oluşturmaz.",
    "source": "https://ombudsman.gov.tr/BizeHangiKonulardaBasvurabilirsiniz",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-04",
      "title": "Kamu Denetçiliğinde tavsiye kararı / Kişisel veride aydınlatma ve açık rıza"
    },
    "lessonTitle": "Kamu Denetçiliğinde tavsiye kararı / Kişisel veride aydınlatma ve açık rıza",
    "feedGroupKey": "v57-vatandaslik-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-vatandaslik-t04-q3",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Kamu Denetçiliğinde tavsiye kararı",
    "text": "Bir KDK tavsiyesinin idare tarafından uygulanıp uygulanmadığının izlenmesi, tavsiyenin uygulama sonucunun ayrıca takip edildiğini gösterir.",
    "blank": "uygulama sonucunun ayrıca takip edildiğini",
    "wrong": [
      "idarenin kesin olarak mahkûm edildiğini",
      "tavsiyenin kendiliğinden iptal hükmüne dönüştüğünü",
      "başvurunun kanun teklifi olarak kabul edildiğini"
    ],
    "explanation": "Tavsiye verilmesi ile idarenin buna nasıl karşılık verdiği ayrı aşamalardır.",
    "source": "https://ombudsman.gov.tr/BizeHangiKonulardaBasvurabilirsiniz",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-04",
      "title": "Kamu Denetçiliğinde tavsiye kararı / Kişisel veride aydınlatma ve açık rıza"
    },
    "lessonTitle": "Kamu Denetçiliğinde tavsiye kararı / Kişisel veride aydınlatma ve açık rıza",
    "feedGroupKey": "v57-vatandaslik-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-vatandaslik-t04-q4",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Kişisel veride aydınlatma ve açık rıza",
    "text": "Kişiye verilerinin hangi amaçla ve hangi hukuki sebeple işlendiğinin açıklanması aydınlatma yükümlülüğü kapsamındadır.",
    "blank": "aydınlatma yükümlülüğü",
    "wrong": [
      "açık rıza beyanı",
      "veri silme talebi",
      "ilgili kişinin itirazı"
    ],
    "explanation": "Veri işleme hakkında bilgi sunmak, aydınlatmanın temel işlevidir.",
    "source": "https://www.kvkk.gov.tr/Icerik/4132/aydinlatma-yukumlulugunun-yerine-getirilmesinde-uyulacak-usul-ve-esaslar-hakkinda-teblig",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-04",
      "title": "Kamu Denetçiliğinde tavsiye kararı / Kişisel veride aydınlatma ve açık rıza"
    },
    "lessonTitle": "Kamu Denetçiliğinde tavsiye kararı / Kişisel veride aydınlatma ve açık rıza",
    "feedGroupKey": "v57-vatandaslik-konu-08",
    "feedHidden": false,
    "feedCard": {
      "title": "Bilgilendirme onayla aynı şey mi?",
      "intro": "Aydınlatma, verinin işlenmesine ilişkin bilgi verir; açık rıza ise farklı bir hukuki işlemdir.",
      "text": "Kişisel veri işlenirken ilgili kişiye kimlik, amaç, aktarım ve hukuki sebep gibi konularda bilgi verilmesi aydınlatma yükümlülüğü kapsamındadır. Bu yükümlülük, kişinin yalnız sorması hâlinde doğan isteğe bağlı bir açıklama değildir.\n\nAçık rıza, belirli bir konuya ilişkin, bilgilendirmeye dayanan ve özgür iradeyle açıklanan iradedir. İşleme açık rızaya dayanıyorsa aydınlatma ile rıza alma işlemleri ayrı yerine getirilir; bir metni okumak otomatik rıza oluşturmaz.\n\nKanunda açık rıza dışında işleme şartları da vardır. Dolayısıyla her veri işlemede mutlaka rıza gerekir demek doğru değildir. Hangi şart kullanılırsa kullanılsın aydınlatmanın bağımsız niteliği değerlendirilmelidir.",
      "source": "https://www.kvkk.gov.tr/Icerik/4132/aydinlatma-yukumlulugunun-yerine-getirilmesinde-uyulacak-usul-ve-esaslar-hakkinda-teblig",
      "level": "Orta-zor",
      "exams": [
        "KPSS"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Aydınlatma ile açık rıza",
        "nodes": [
          "Aydınlatma: İşleme hakkında bilgi",
          "Açık rıza: Özgür irade beyanı",
          "Rızaya dayalıysa ayrı işlemler"
        ],
        "note": "Diğer işleme şartlarında da aydınlatma yükümlülüğü devam eder."
      }
    }
  },
  {
    "key": "v57-vatandaslik-t04-q5",
    "author": "lessogro",
    "course": "Vatandaşlık",
    "topic": "Kişisel veride aydınlatma ve açık rıza",
    "text": "Veri işleme açık rızaya dayansa bile aydınlatma ve rıza alma işlemleri ayrı ayrı yerine getirilmelidir.",
    "blank": "ayrı ayrı yerine getirilmelidir",
    "wrong": [
      "tek bir genel onayda birleştirilmelidir",
      "rıza verildiğinde aydınlatmadan vazgeçilmelidir",
      "yalnız rıza geri alındığında yapılmalıdır"
    ],
    "explanation": "Tebliğ, açık rızaya dayalı işlemede bu iki işlemin ayrı gerçekleştirilmesini öngörür.",
    "source": "https://www.kvkk.gov.tr/Icerik/4132/aydinlatma-yukumlulugunun-yerine-getirilmesinde-uyulacak-usul-ve-esaslar-hakkinda-teblig",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v57-vatandaslik-04",
      "title": "Kamu Denetçiliğinde tavsiye kararı / Kişisel veride aydınlatma ve açık rıza"
    },
    "lessonTitle": "Kamu Denetçiliğinde tavsiye kararı / Kişisel veride aydınlatma ve açık rıza",
    "feedGroupKey": "v57-vatandaslik-konu-08",
    "feedHidden": true
  },
  {
    "key": "v57-muzecilik-t01-q1",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Gözenekli seramikte tuz kristalleşmesi",
    "text": "Gözenekli seramiğin içindeki çözünebilir tuzların kristalleşmesi, yüzeyde parçalanma oluşturabilir.",
    "blank": "kristalleşmesi",
    "wrong": [
      "gözeneklerden yalnız buharlaşması",
      "bünye içinde kararlı biçimde çözünmüş kalması",
      "gözenek hacmini etkilemeden uzaklaşması"
    ],
    "explanation": "Gözeneklerde kristal oluşumu mekanik gerilme ve yüzey kaybına katkı sağlayabilir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/ceramics-glass-preventive-conservation.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-01",
      "title": "Gözenekli seramikte tuz kristalleşmesi / Demirde aktif korozyon belirtileri"
    },
    "lessonTitle": "Gözenekli seramikte tuz kristalleşmesi / Demirde aktif korozyon belirtileri",
    "feedGroupKey": "v57-muzecilik-konu-01",
    "feedHidden": false,
    "feedCard": {
      "title": "Seramiğin içindeki tuz",
      "intro": "Çözünebilir tuzların gözeneklerde kristalleşmesi, seramik yüzeyinde kayıplara neden olabilir.",
      "text": "Arkeolojik bir seramik, gömülü kaldığı ortamdan çözünebilir tuzlar almış olabilir. Bu tuzlar gözeneklerin içinde bulunabilir; nesnenin yüzeyinin ilk bakışta temiz görünmesi tuzsuz olduğunu kanıtlamaz.\n\nNem koşulları değiştiğinde tuzların çözünme ve kristalleşme davranışı da değişebilir. Gözeneklerde oluşan kristaller, yüzeyde tozuma veya parçalanmaya katkı sağlayabilir. Hasarın yalnız düşme ya da darbeden kaynaklandığı varsayılmamalıdır.\n\nBeyaz birikintiyi gelişigüzel kazımak, nedenini ortadan kaldırmaz ve özgün yüzeye zarar verebilir. Uygun yaklaşım, malzeme ve bozulma belirtilerini uzman değerlendirmesiyle incelemektir. Koruma kararı, nesnenin bünyesi ile önceki ortamının birlikte anlaşılmasına dayanır.",
      "source": "https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/ceramics-glass-preventive-conservation.html",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Seramikte tuzun etkisi",
        "nodes": [
          "Gözeneklerde çözünebilir tuz",
          "Koşullarla kristalleşme",
          "Yüzeyde kayıp riski"
        ],
        "note": "Yüzeyin temiz görünmesi, bünye içinde tuz bulunmadığını kanıtlamaz."
      }
    }
  },
  {
    "key": "v57-muzecilik-t01-q2",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Gözenekli seramikte tuz kristalleşmesi",
    "text": "Bir seramiğin yüzeyinde tuz görülmemesi, gözeneklerinin içinde tuz bulunmadığını kesin olarak göstermez.",
    "blank": "gözeneklerinin içinde tuz bulunmadığını",
    "wrong": [
      "yüzeyin o an çıplak gözle incelendiğini",
      "nesnenin gözenekli olabileceğini",
      "bozulma için inceleme gerekebileceğini"
    ],
    "explanation": "Çözünebilir tuzlar yüzeye çıkmadan bünye içinde bulunabilir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/ceramics-glass-preventive-conservation.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-01",
      "title": "Gözenekli seramikte tuz kristalleşmesi / Demirde aktif korozyon belirtileri"
    },
    "lessonTitle": "Gözenekli seramikte tuz kristalleşmesi / Demirde aktif korozyon belirtileri",
    "feedGroupKey": "v57-muzecilik-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-muzecilik-t01-q3",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Gözenekli seramikte tuz kristalleşmesi",
    "text": "Seramikte beyaz birikintinin niteliğini kazımadan önce belirlemek, özgün yüzeyi koruyan ve nedeni dikkate alan işlem seçmek için gereklidir.",
    "blank": "özgün yüzeyi koruyan ve nedeni dikkate alan işlem seçmek",
    "wrong": [
      "bütün seramiklerde aynı temizlik işlemini seçmek",
      "yalnız yüzey beyazlığını en hızlı biçimde gidermek",
      "belgesiz biçimde bütün eski onarımları kaldırmak"
    ],
    "explanation": "Birikintiyi kaldırmak, tuz kaynağını çözmeyebilir ve yüzeye zarar verebilir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/ceramics-glass-preventive-conservation.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-01",
      "title": "Gözenekli seramikte tuz kristalleşmesi / Demirde aktif korozyon belirtileri"
    },
    "lessonTitle": "Gözenekli seramikte tuz kristalleşmesi / Demirde aktif korozyon belirtileri",
    "feedGroupKey": "v57-muzecilik-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-muzecilik-t01-q4",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Demirde aktif korozyon belirtileri",
    "text": "Demir nesnenin altında yeniden oluşan pas döküntüleri aktif korozyon açısından uyarıcı bir belirtidir.",
    "blank": "aktif korozyon",
    "wrong": [
      "yüzeyin kesin kararlılığı",
      "özgün bir üretim kaplaması",
      "yalnız geçmişte tamamlanmış korozyon"
    ],
    "explanation": "Sürekli yeni döküntü ve tabaka kaybı, devam eden bozulmanın incelenmesini gerektirir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care-iron.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-01",
      "title": "Gözenekli seramikte tuz kristalleşmesi / Demirde aktif korozyon belirtileri"
    },
    "lessonTitle": "Gözenekli seramikte tuz kristalleşmesi / Demirde aktif korozyon belirtileri",
    "feedGroupKey": "v57-muzecilik-konu-02",
    "feedHidden": false,
    "feedCard": {
      "title": "Her pas aynı durumda değildir",
      "intro": "Yeni döküntüler ve ilerleyen tabaka kaybı, demirde aktif korozyon açısından incelenir.",
      "text": "Demir bir nesnenin paslı görünmesi, bozulmanın o anda aynı hızla sürdüğünü tek başına göstermez. Koruma uzmanları, yüzeye sıkı bağlı kararlı tabakayla yeni parçacık döken aktif korozyonu ayırmaya çalışır.\n\nNesnenin çevresinde sürekli oluşan pas tozu, çatlama ve tabaka ayrılması aktif süreç için uyarıcı belirtiler olabilir. Özellikle klorür içeren çözünebilir tuzlar, demirin bozulmasını hızlandırabilir; geçmiş kullanım ortamı bu nedenle önemlidir.\n\nGörünüşü parlatmak her durumda koruma hedefi değildir. Özgün yüzey bilgisini kaybettiren aşırı temizlikten önce durum kaydı ve malzeme değerlendirmesi gerekir. Aynı renk, farklı nesnelerde aynı bozulma hızını kanıtlamaz; zaman içindeki değişim izlenir.",
      "source": "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care-iron.html",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Demirde aktif bozulma",
        "nodes": [
          "Yeni pas döküntüleri",
          "Çatlama ve tabaka ayrılması",
          "Durumun zaman içinde izlenmesi"
        ],
        "note": "Yalnız pas rengi, korozyonun hızını belirlemez."
      }
    }
  },
  {
    "key": "v57-muzecilik-t01-q5",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Demirde aktif korozyon belirtileri",
    "text": "İki demir nesnenin pas renginin benzer olması, korozyon hızlarının kesinlikle aynı olduğunu kanıtlamaz.",
    "blank": "korozyon hızlarının kesinlikle aynı olduğunu",
    "wrong": [
      "benzer görünen yüzeyleri bulunduğunu",
      "ayrıntılı inceleme gerekebileceğini",
      "malzeme durumunun izlenebileceğini"
    ],
    "explanation": "Kararlılık, renk dışında döküntü, yapı ve zamana bağlı değişim gibi belirtilerle değerlendirilir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care-iron.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-01",
      "title": "Gözenekli seramikte tuz kristalleşmesi / Demirde aktif korozyon belirtileri"
    },
    "lessonTitle": "Gözenekli seramikte tuz kristalleşmesi / Demirde aktif korozyon belirtileri",
    "feedGroupKey": "v57-muzecilik-konu-02",
    "feedHidden": true
  },
  {
    "key": "v57-muzecilik-t02-q1",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Asetat filmde sirke sendromu",
    "text": "Selüloz asetat filmlerde sirke sendromu, bozulma sırasında asetik asit oluşumuyla ilişkilidir.",
    "blank": "asetik asit",
    "wrong": [
      "nitrik asit",
      "hidroklorik asit",
      "sülfürik asit"
    ],
    "explanation": "Asetatın bozulması asetik asit salımı ve fiziksel değişimlerle ilişkilidir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/technical-bulletins/care-plastic-negative.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-02",
      "title": "Asetat filmde sirke sendromu / Selüloz nitratın malzeme riski"
    },
    "lessonTitle": "Asetat filmde sirke sendromu / Selüloz nitratın malzeme riski",
    "feedGroupKey": "v57-muzecilik-konu-03",
    "feedHidden": false,
    "feedCard": {
      "title": "Negatifin taşıyıcısı da yaşlanır",
      "intro": "Selüloz asetat filmin bozulması, asetik asit oluşumu ve boyutsal değişimle ilişkili olabilir.",
      "text": "Fotoğraf koleksiyonunda korunacak bilgi yalnız görüntünün konusu değildir; görüntüyü taşıyan malzemenin kimyasal durumu da önemlidir. Selüloz asetat film bozulurken asetik asit açığa çıkarabilir; sirke sendromu adı buradan gelir.\n\nBüzülme ve görüntü tabakasında biçim bozuklukları görülebilir. Sirkeye benzer koku bir uyarı olabilir, ancak nesneyi burna yaklaştırmak güvenilir bir tanılama yöntemi olarak kullanılmaz. Taşıyıcı türü ve durum uzman yöntemleriyle değerlendirilir.\n\nGörüntünün sayısallaştırılması erişim kopyası sağlayabilir; özgün filmin bozulmasını kimyasal olarak durdurmaz. Koleksiyon yönetiminde içerik kopyalama kararı ile fiziksel taşıyıcının korunması için alınacak önlemler birbirini tamamlayan ayrı görevlerdir.",
      "source": "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/technical-bulletins/care-plastic-negative.html",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Asetat filmin bozulması",
        "nodes": [
          "Selüloz asetat taşıyıcı",
          "Asetik asit salımı",
          "Büzülme ve biçim bozukluğu"
        ],
        "note": "Tarama, özgün taşıyıcının kimyasal bozulmasını durdurmaz."
      }
    }
  },
  {
    "key": "v57-muzecilik-t02-q2",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Asetat filmde sirke sendromu",
    "text": "Asetat negatifin taranması erişim kopyası sağlayabilir; ancak bu işlem özgün filmin kimyasal bozulmasını kendiliğinden durdurmaz.",
    "blank": "kimyasal bozulmasını kendiliğinden durdurmaz",
    "wrong": [
      "kimyasal yapısını kendiliğinden kararlı hâle getirir",
      "asit miktarını otomatik olarak azaltır",
      "bozulma ürünlerini fiziksel olarak uzaklaştırır"
    ],
    "explanation": "Sayısallaştırma görüntüyü kopyalar; özgün filmin kimyasal yapısını onarmaz.",
    "source": "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/technical-bulletins/care-plastic-negative.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-02",
      "title": "Asetat filmde sirke sendromu / Selüloz nitratın malzeme riski"
    },
    "lessonTitle": "Asetat filmde sirke sendromu / Selüloz nitratın malzeme riski",
    "feedGroupKey": "v57-muzecilik-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-muzecilik-t02-q3",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Asetat filmde sirke sendromu",
    "text": "Bir negatifte büzülme görülmesiyle yalnız görüntü konusu değil taşıyıcı malzemenin durumu da incelenmelidir.",
    "blank": "taşıyıcı malzemenin durumu",
    "wrong": [
      "yalnız görüntünün tarihsel konusu",
      "yalnız önceki taramanın piksel boyutu",
      "yalnız görüntünün dosya biçimi"
    ],
    "explanation": "Fiziksel deformasyon filmin destek malzemesinin bozulmasıyla ilişkili olabilir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/technical-bulletins/care-plastic-negative.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-02",
      "title": "Asetat filmde sirke sendromu / Selüloz nitratın malzeme riski"
    },
    "lessonTitle": "Asetat filmde sirke sendromu / Selüloz nitratın malzeme riski",
    "feedGroupKey": "v57-muzecilik-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-muzecilik-t02-q4",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Selüloz nitratın malzeme riski",
    "text": "Selüloz nitratın özel depolama değerlendirmesi gerektirmesinin nedenlerinden biri yüksek yanıcılığıdır.",
    "blank": "yüksek yanıcılığıdır",
    "wrong": [
      "yüksek nemde kendiliğinden tamamen kararlılaşmasıdır",
      "asetatla aynı saklama koşullarının zorunlu olmasıdır",
      "görüntüsünün kopyalanmasının malzeme riskini kaldırmasıdır"
    ],
    "explanation": "Nitrat film malzeme özellikleri nedeniyle koleksiyon ve yangın güvenliği açısından özel değerlendirilir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/display-storage-objects-cellulose-nitrate.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-02",
      "title": "Asetat filmde sirke sendromu / Selüloz nitratın malzeme riski"
    },
    "lessonTitle": "Asetat filmde sirke sendromu / Selüloz nitratın malzeme riski",
    "feedGroupKey": "v57-muzecilik-konu-04",
    "feedHidden": false,
    "feedCard": {
      "title": "Film türünü bilmek neden gerekir?",
      "intro": "Selüloz nitrat, kimyasal kararsızlığı ve yanıcılığı nedeniyle özel koleksiyon yönetimi gerektirir.",
      "text": "Erken dönem esnek fotoğraf filmlerinde selüloz nitrat kullanılmıştır. Bu malzeme yüksek yanıcılığı ve bozulma ürünleri nedeniyle sıradan bir plastik gibi ele alınamaz; malzeme teşhisi depolama kararlarını etkiler.\n\nBozulma sırasında ortaya çıkan gazlar yakındaki metalleri ve organik materyalleri de olumsuz etkileyebilir. Bu yüzden risk yalnız tek bir görüntünün silinmesiyle sınırlı değildir. Miktar, paketleme ve ortam koşulları birlikte değerlendirilir.\n\nHer eski negatifin nitrat olduğunu varsaymak da doğru olmaz; asetat, cam ve başka taşıyıcılar bulunabilir. Bir tarih ipucu, her durumda tek başına kesin teşhis sağlamaz. Koleksiyonda güvenli işlem, tanımlama kayıtları ve uzman koruma planıyla yürütülür.",
      "source": "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/display-storage-objects-cellulose-nitrate.html",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Nitratın koleksiyon riski",
        "nodes": [
          "Selüloz nitrat malzeme",
          "Yanıcılık ve bozulma gazları",
          "Özel depolama değerlendirmesi"
        ],
        "note": "Her eski negatifin nitrat olduğu varsayılamaz."
      }
    }
  },
  {
    "key": "v57-muzecilik-t02-q5",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Selüloz nitratın malzeme riski",
    "text": "Bir negatifin eski olması onun kesinlikle selüloz nitrat olduğunu göstermeye yetmez.",
    "blank": "kesinlikle selüloz nitrat olduğunu",
    "wrong": [
      "malzeme incelemesine ihtiyaç duyulabileceğini",
      "bir taşıyıcısı bulunduğunu",
      "tarihinin teşhiste ipucu sağlayabileceğini"
    ],
    "explanation": "Eski fotoğraflarda cam, asetat ve başka taşıyıcılar da bulunabilir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/display-storage-objects-cellulose-nitrate.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-02",
      "title": "Asetat filmde sirke sendromu / Selüloz nitratın malzeme riski"
    },
    "lessonTitle": "Asetat filmde sirke sendromu / Selüloz nitratın malzeme riski",
    "feedGroupKey": "v57-muzecilik-konu-04",
    "feedHidden": true
  },
  {
    "key": "v57-muzecilik-t03-q1",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Röntgen görüntüsünde üst üste binen yapı",
    "text": "Radyografide bir malzemenin görüntüye katkısı, ışını soğurma özelliği ve kalınlığı ile ilişkilidir.",
    "blank": "ışını soğurma özelliği ve kalınlığı",
    "wrong": [
      "yalnız görünen yüzey rengi",
      "yalnız görünür ışık parlaklığı",
      "yalnız fotoğrafın beyaz dengesi"
    ],
    "explanation": "Röntgen görüntüsü, malzemelerin ışınla fiziksel etkileşiminden oluşur.",
    "source": "https://www.nationalgallery.org.uk/technical-bulletin/padfield_saunders_cupitt_atkinson2002",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-03",
      "title": "Röntgen görüntüsünde üst üste binen yapı / Kızılötesinde hazırlık çizgisi"
    },
    "lessonTitle": "Röntgen görüntüsünde üst üste binen yapı / Kızılötesinde hazırlık çizgisi",
    "feedGroupKey": "v57-muzecilik-konu-05",
    "feedHidden": false,
    "feedCard": {
      "title": "Yüzeyin arkasından gelen bilgi",
      "intro": "Radyografi, nesnenin iç yapısına ilişkin bilgi sunar; görüntüde katmanlar üst üste binebilir.",
      "text": "Müze incelemelerinde röntgen görüntülemesi, nesnenin gözle görülemeyen yapıları hakkında bilgi sağlayabilir. Bir tabloda çiviler, taşıyıcı birleşimleri veya boyanın farklı bölümleri görüntünün oluşmasına katkıda bulunabilir.\n\nGörüntünün açıklığı, malzemenin ışını soğurma özelliği ve kalınlığıyla ilişkilidir. İki boyutlu radyografide farklı derinliklerin izleri üst üste binebilir. Bu nedenle her çizgiyi yüzeydeki görünür bir fırça izi olarak okumak doğru değildir.\n\nRöntgen tek başına bütün pigmentleri adlandıran eksiksiz bir analiz sunmaz. Sonuçlar görünür ışık fotoğrafları, malzeme incelemeleri ve nesnenin fiziksel yapısıyla birlikte yorumlanır. Görünmeyeni incelemek, yorum ihtiyacını ortadan kaldırmaz.",
      "source": "https://www.nationalgallery.org.uk/technical-bulletin/padfield_saunders_cupitt_atkinson2002",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Radyografiyi yorumlamak",
        "nodes": [
          "Işının malzemeyle etkileşimi",
          "Kalınlık ve soğurma farkları",
          "Üst üste binen iç yapı izleri"
        ],
        "note": "Görüntü tek başına bütün pigmentleri kesin olarak adlandırmaz."
      }
    }
  },
  {
    "key": "v57-muzecilik-t03-q2",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Röntgen görüntüsünde üst üste binen yapı",
    "text": "İki boyutlu bir radyografide farklı derinliklerdeki yapıların izleri üst üste binebilir.",
    "blank": "üst üste binebilir",
    "wrong": [
      "her zaman ayrı derinlik düzlemlerine ayrılır",
      "yalnız en üst tabakadan gelir",
      "derinlik sırasını her zaman kesin gösterir"
    ],
    "explanation": "Radyografi projeksiyon görüntüsü olduğundan derinlik bilgileri aynı görüntü alanına yansıyabilir.",
    "source": "https://www.nationalgallery.org.uk/technical-bulletin/padfield_saunders_cupitt_atkinson2002",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-03",
      "title": "Röntgen görüntüsünde üst üste binen yapı / Kızılötesinde hazırlık çizgisi"
    },
    "lessonTitle": "Röntgen görüntüsünde üst üste binen yapı / Kızılötesinde hazırlık çizgisi",
    "feedGroupKey": "v57-muzecilik-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-muzecilik-t03-q3",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Röntgen görüntüsünde üst üste binen yapı",
    "text": "Bir tablonun röntgeninde çivi görülmesi, görüntünün yalnız boya yüzeyini değil taşıyıcı yapıyı da kaydedebildiğini gösterir.",
    "blank": "taşıyıcı yapıyı da kaydedebildiğini",
    "wrong": [
      "yalnız yüzeydeki fırça izlerini kaydettiğini",
      "malzeme kalınlığından bağımsız çalıştığını",
      "görünen resimle aynı bilgiyi verdiğini"
    ],
    "explanation": "Metal bağlantılar ve taşıyıcı öğeler radyografik görüntüye katkı yapabilir.",
    "source": "https://www.nationalgallery.org.uk/technical-bulletin/padfield_saunders_cupitt_atkinson2002",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-03",
      "title": "Röntgen görüntüsünde üst üste binen yapı / Kızılötesinde hazırlık çizgisi"
    },
    "lessonTitle": "Röntgen görüntüsünde üst üste binen yapı / Kızılötesinde hazırlık çizgisi",
    "feedGroupKey": "v57-muzecilik-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-muzecilik-t03-q4",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Kızılötesinde hazırlık çizgisi",
    "text": "Bazı tabloların boya altındaki karbonlu hazırlık çizgilerini incelemede kızılötesi reflektografi kullanılabilir.",
    "blank": "kızılötesi reflektografi",
    "wrong": [
      "UV floresans görüntülemesi",
      "eğik görünür ışık fotoğrafı",
      "polarizan mikroskopi"
    ],
    "explanation": "Yöntem, uygun tabaka ve malzemelerde hazırlık çizgilerini görünür kılabilir.",
    "source": "https://www.nationalgallery.org.uk/paintings/glossary/infrared",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-03",
      "title": "Röntgen görüntüsünde üst üste binen yapı / Kızılötesinde hazırlık çizgisi"
    },
    "lessonTitle": "Röntgen görüntüsünde üst üste binen yapı / Kızılötesinde hazırlık çizgisi",
    "feedGroupKey": "v57-muzecilik-konu-06",
    "feedHidden": false,
    "feedCard": {
      "title": "Boyanın altındaki ilk tasarım",
      "intro": "Kızılötesi görüntüleme, bazı boyaların altındaki karbonlu hazırlık çizgilerini ortaya çıkarabilir.",
      "text": "Bir ressam boyamaya başlamadan önce zemin üzerine tasarım çizmiş olabilir. Kızılötesi reflektografi, uygun malzeme koşullarında üst boya tabakalarının altındaki bu hazırlık çizgilerini görünür kılabilir.\n\nKarbon içeren koyu çizgilerin ışığı soğurması ve bazı boyaların kızılötesine daha geçirgen olması yöntem için önemlidir. Ancak bütün pigmentler ve çizim malzemeleri aynı davranmaz; her tabloda mutlaka çizgi bulunacağı söylenemez.\n\nGörüntüde hazırlık çizgisi görülmemesi, ressamın hiçbir taslak yapmadığını kesin olarak kanıtlamaz. Çizim malzemesi, boya kalınlığı ve cihazın dalga boyu aralığı sonucu etkileyebilir. Bir teknik görüntünün neyi gösterebildiğiyle neyi dışlayamadığı birlikte düşünülmelidir.",
      "source": "https://www.nationalgallery.org.uk/paintings/glossary/infrared",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Hazırlık çizgisini görmek",
        "nodes": [
          "Karbonlu hazırlık çizgisi",
          "Uygun boya geçirgenliği",
          "Kızılötesinde görünür iz"
        ],
        "note": "İz görülmemesi, çizimin hiç yapılmadığını kanıtlamaz."
      }
    }
  },
  {
    "key": "v57-muzecilik-t03-q5",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Kızılötesinde hazırlık çizgisi",
    "text": "Kızılötesi görüntüde çizgi görülmemesi, ressamın hiç hazırlık çizimi yapmadığını kesin olarak kanıtlamaz.",
    "blank": "hiç hazırlık çizimi yapmadığını",
    "wrong": [
      "yöntemin malzeme koşullarından etkilendiğini",
      "başka inceleme gerekebileceğini",
      "görüntünün sınırlı bilgi verdiğini"
    ],
    "explanation": "Çizim malzemesi ve boya tabakalarının geçirgenliği çizginin görünmesini etkiler.",
    "source": "https://www.nationalgallery.org.uk/paintings/glossary/infrared",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-03",
      "title": "Röntgen görüntüsünde üst üste binen yapı / Kızılötesinde hazırlık çizgisi"
    },
    "lessonTitle": "Röntgen görüntüsünde üst üste binen yapı / Kızılötesinde hazırlık çizgisi",
    "feedGroupKey": "v57-muzecilik-konu-06",
    "feedHidden": true
  },
  {
    "key": "v57-muzecilik-t04-q1",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Sergi metninde anlaşılır dil",
    "text": "Sergi etiketinde açıklanmamış uzmanlık terimlerinin azaltılması, metnin anlaşılabilirliğini artırmaya yöneliktir.",
    "blank": "anlaşılabilirliğini",
    "wrong": [
      "harflerin fiziksel boyutunu",
      "metnin arka plan kontrastını",
      "etiketin montaj yüksekliğini"
    ],
    "explanation": "Dilin ve bilgi yükünün düzenlenmesi ziyaretçinin anlam kurmasını kolaylaştırır.",
    "source": "https://exhibits.si.edu/wp-content/uploads/2021/09/SI-Guide-to-Interpretive-Writing-for-Exhibitions.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-04",
      "title": "Sergi metninde anlaşılır dil / Vitrinde görüş çizgisi ve yansıma"
    },
    "lessonTitle": "Sergi metninde anlaşılır dil / Vitrinde görüş çizgisi ve yansıma",
    "feedGroupKey": "v57-muzecilik-konu-07",
    "feedHidden": false,
    "feedCard": {
      "title": "Etikette tek ana fikir",
      "intro": "Sergi metninin anlaşılması, yalnız harf boyuna değil cümle yapısı ve bilgi yüküne de bağlıdır.",
      "text": "Bir sergi etiketi, ziyaretçinin nesneye bakarken kısa sürede kavrayabileceği bir düşünce sunmalıdır. Bilinmeyen terimlerin açıklanması ve somut örnekler, metnin farklı bilgi düzeylerinden kişilerce anlaşılmasını kolaylaştırır.\n\nBir cümleye çok sayıda tarih, parantez ve uzmanlık terimi yerleştirmek okuma yükünü artırabilir. Metnin kısa olması da tek başına anlaşılır olduğunu kanıtlamaz; bağlantılar belirsizse az sözcükle de karmaşa yaratılabilir.\n\nEtiket yazarken temel soru, ziyaretçinin nesnede neyi fark etmesinin istendiğidir. Ana fikir ile destekleyici ayrıntılar arasında düzen kurulur. Okunurluk için yazı boyutu ve kontrast gerekirken anlaşılabilirlik için anlam ve cümle yapısı da ele alınmalıdır.",
      "source": "https://exhibits.si.edu/wp-content/uploads/2021/09/SI-Guide-to-Interpretive-Writing-for-Exhibitions.pdf",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Anlaşılır sergi metni",
        "nodes": [
          "Nesnede tek ana fikir",
          "Açıklanan uzmanlık terimleri",
          "Somut ve bağlantılı cümleler"
        ],
        "note": "Kısalık, anlaşılır anlam yapısını tek başına garanti etmez."
      }
    }
  },
  {
    "key": "v57-muzecilik-t04-q2",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Sergi metninde anlaşılır dil",
    "text": "Kısa bir sergi metninin mantıksal bağlantıları belirsizse yalnız sözcük sayısının azlığı anlaşılır olduğunu garanti etmez.",
    "blank": "anlaşılır olduğunu garanti etmez",
    "wrong": [
      "her zaman yeterli bilgi içerdiğini kanıtlar",
      "terimlerin açıklanmasına gerek bırakmaz",
      "ziyaretçinin ön bilgisinden bağımsız anlaşılır"
    ],
    "explanation": "Anlaşılabilirlik cümle düzeni, kavramlar ve ilişkilerin açıklığına da bağlıdır.",
    "source": "https://exhibits.si.edu/wp-content/uploads/2021/09/SI-Guide-to-Interpretive-Writing-for-Exhibitions.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-04",
      "title": "Sergi metninde anlaşılır dil / Vitrinde görüş çizgisi ve yansıma"
    },
    "lessonTitle": "Sergi metninde anlaşılır dil / Vitrinde görüş çizgisi ve yansıma",
    "feedGroupKey": "v57-muzecilik-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-muzecilik-t04-q3",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Sergi metninde anlaşılır dil",
    "text": "Etiketteki ana fikri nesnede görülebilen belirli bir ayrıntıyla ilişkilendirmek, ziyaretçinin metin ile nesne arasında bağ kurmasını sağlar.",
    "blank": "metin ile nesne arasında bağ kurmasını",
    "wrong": [
      "bütün katalog ayrıntılarını etiketten öğrenmesini",
      "nesneye bakmadan bütün yorumları doğrulamasını",
      "nesnenin bağlamını yalnız yazı boyundan çıkarmasını"
    ],
    "explanation": "Nesneye dayalı açıklama okunan bilginin gözlemle ilişkilendirilmesini destekler.",
    "source": "https://exhibits.si.edu/wp-content/uploads/2021/09/SI-Guide-to-Interpretive-Writing-for-Exhibitions.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-04",
      "title": "Sergi metninde anlaşılır dil / Vitrinde görüş çizgisi ve yansıma"
    },
    "lessonTitle": "Sergi metninde anlaşılır dil / Vitrinde görüş çizgisi ve yansıma",
    "feedGroupKey": "v57-muzecilik-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-muzecilik-t04-q4",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Vitrinde görüş çizgisi ve yansıma",
    "text": "Bir vitrin etiketi oturan ziyaretçinin görüş çizgisinin dışında kalıyorsa yerleşimin fiziksel erişimi yeniden değerlendirilmelidir.",
    "blank": "yerleşimin fiziksel erişimi",
    "wrong": [
      "yalnız etiketin dil düzeyi",
      "yalnız nesnenin kavramsal tanımı",
      "yalnız etiketin kronolojik kapsamı"
    ],
    "explanation": "Yükseklik ve açı, ziyaretçinin etiketi görebilmesini etkiler.",
    "source": "https://www.sifacilities.si.edu/sites/default/files/Files/Accessibility/accessible-exhibition-design1.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-04",
      "title": "Sergi metninde anlaşılır dil / Vitrinde görüş çizgisi ve yansıma"
    },
    "lessonTitle": "Sergi metninde anlaşılır dil / Vitrinde görüş çizgisi ve yansıma",
    "feedGroupKey": "v57-muzecilik-konu-08",
    "feedHidden": false,
    "feedCard": {
      "title": "Görmek için doğru konum",
      "intro": "Etiketin ve nesnenin konumu, oturan ve ayakta duran ziyaretçilerin görüş çizgileriyle değerlendirilir.",
      "text": "Bir nesnenin vitrinde bulunması, bütün ziyaretçiler tarafından aynı kolaylıkla görüldüğünü göstermez. Etiket yüksekliği, vitrin derinliği ve görüş açısı erişimi etkiler; oturan bir ziyaretçinin bakış çizgisi farklı olabilir.\n\nEtiketi vitrinin çok arkasına koymak, yaklaşarak okumaya ihtiyaç duyan kişiler için engel yaratabilir. Parlak yüzeyler ve yansıma da harfleri seçmeyi zorlaştırabilir. Yerleşimle aydınlatma birlikte düşünülmelidir.\n\nErişilebilir düzenleme yalnız daha çok ışık kullanmak anlamına gelmez; ışığın parlamaya dönüşmesi ters etki oluşturabilir. Nesne ve metin farklı ziyaretçi konumlarından incelenir. Karar, ortalama bir boy varsayımına değil gerçek görüş ve yaklaşma koşullarına dayanır.",
      "source": "https://www.sifacilities.si.edu/sites/default/files/Files/Accessibility/accessible-exhibition-design1.pdf",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Görüş ve yaklaşma koşulları",
        "nodes": [
          "Ayakta ziyaretçinin bakışı",
          "Oturan ziyaretçinin bakışı",
          "Yaklaşma ve yansıma koşulları"
        ],
        "note": "Etiket konumu ile aydınlatma birlikte değerlendirilir."
      }
    }
  },
  {
    "key": "v57-muzecilik-t04-q5",
    "author": "lessogro",
    "course": "Müzecilik",
    "topic": "Vitrinde görüş çizgisi ve yansıma",
    "text": "Parlak etiket üzerindeki yansıma okumayı güçleştiriyorsa yalnız aydınlığı artırmak sorunu mutlaka çözmez.",
    "blank": "sorunu mutlaka çözmez",
    "wrong": [
      "yansıma açısını her durumda ortadan kaldırır",
      "parlak yüzeyi kendiliğinden matlaştırır",
      "ışığın yönünden bağımsız olarak okunmayı garanti eder"
    ],
    "explanation": "Parlama, ışığın yönü ve yüzey niteliğiyle ilişkilidir; daha çok ışık yansımayı artırabilir.",
    "source": "https://www.sifacilities.si.edu/sites/default/files/Files/Accessibility/accessible-exhibition-design1.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-muzecilik-04",
      "title": "Sergi metninde anlaşılır dil / Vitrinde görüş çizgisi ve yansıma"
    },
    "lessonTitle": "Sergi metninde anlaşılır dil / Vitrinde görüş çizgisi ve yansıma",
    "feedGroupKey": "v57-muzecilik-konu-08",
    "feedHidden": true
  },
  {
    "key": "v57-edebiyat-t01-q1",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Hece ölçüsünde sayı eşitliği",
    "text": "Hece ölçüsünde dizelerin düzenini belirlemede temel ölçüt hece sayısıdır.",
    "blank": "hece sayısıdır",
    "wrong": [
      "sözcük sayısıdır",
      "uzun ünlülerin sayısıdır",
      "dize sonu ses benzerliğidir"
    ],
    "explanation": "Hece ölçüsü, dizelerin hece sayısındaki düzeni temel alır.",
    "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-01",
      "title": "Hece ölçüsünde sayı eşitliği / Aruzda açık ve kapalı hece düzeni"
    },
    "lessonTitle": "Hece ölçüsünde sayı eşitliği / Aruzda açık ve kapalı hece düzeni",
    "feedGroupKey": "v57-edebiyat-konu-01",
    "feedHidden": false,
    "feedCard": {
      "title": "Dizede heceleri saymak",
      "intro": "Hece ölçüsü, dizelerin hece sayılarındaki düzeni temel alır.",
      "text": "Hece ölçüsünde ritmin temel dayanaklarından biri dizelerin hece sayılarındaki düzenliliktir. Türkçe sözcüklerde heceleri belirlerken söylenişteki ünlü çekirdekleri izlemek, yalnız harfleri saymaktan daha anlamlıdır.\n\nÖrneğin bu içerik için yazılan “Rüzgâr eser kıyılarda” dizesi sekiz hecedir. Uzatma işareti, Türkçe hece sayımında ilgili ünlüyü kendiliğinden iki hece yapmaz. Ölçü, kelime sayısıyla da eşit değildir.\n\nBir şiirin bütün düzenini anlamak için tek dizeyle yetinilmez; diğer dizeler de incelenir. Hece sayısının eşitliği, uyak bulunmasını zorunlu kılmaz. Ölçü ve uyak şiirin ses örgüsüne katkıda bulunan ayrı özelliklerdir.",
      "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Hece ölçüsünü belirlemek",
        "nodes": [
          "Dizeyi seslendirmek",
          "Heceleri saymak",
          "Dizeler arasında düzeni incelemek"
        ],
        "note": "Sözcük sayısı ile hece sayısı aynı ölçüt değildir."
      }
    }
  },
  {
    "key": "v57-edebiyat-t01-q2",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Hece ölçüsünde sayı eşitliği",
    "text": "Bu içerik için yazılan “Rüzgâr eser kıyılarda” dizesinin hece sayısı sekizdir.",
    "blank": "sekizdir",
    "wrong": [
      "yedidir",
      "dokuzdur",
      "ondur"
    ],
    "explanation": "Rüz-gâr iki, e-ser iki, kı-yı-lar-da dört hecedir; toplam sekizdir.",
    "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-01",
      "title": "Hece ölçüsünde sayı eşitliği / Aruzda açık ve kapalı hece düzeni"
    },
    "lessonTitle": "Hece ölçüsünde sayı eşitliği / Aruzda açık ve kapalı hece düzeni",
    "feedGroupKey": "v57-edebiyat-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-edebiyat-t01-q3",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Hece ölçüsünde sayı eşitliği",
    "text": "İki dizenin aynı sayıda sözcük içermesi, aynı hece sayısına sahip olduklarını zorunlu kılmaz.",
    "blank": "aynı hece sayısına sahip olduklarını",
    "wrong": [
      "sözcük sayılarının eşit olduğunu",
      "dizelerin karşılaştırılabileceğini",
      "sözcüklerden oluştuğunu"
    ],
    "explanation": "Sözcüklerin hece uzunlukları farklı olabilir; sözcük sayısı hece sayısını belirlemez.",
    "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-01",
      "title": "Hece ölçüsünde sayı eşitliği / Aruzda açık ve kapalı hece düzeni"
    },
    "lessonTitle": "Hece ölçüsünde sayı eşitliği / Aruzda açık ve kapalı hece düzeni",
    "feedGroupKey": "v57-edebiyat-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-edebiyat-t01-q4",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Aruzda açık ve kapalı hece düzeni",
    "text": "Aruz ölçüsünde kalıp, açık ve kapalı hecelerin düzenli sıralanışıyla ilişkilidir.",
    "blank": "açık ve kapalı hecelerin",
    "wrong": [
      "vurgulu ve vurgusuz sözcüklerin",
      "aynı görevli eklerin",
      "dize sonu sözcüklerinin"
    ],
    "explanation": "Aruz, hecelerin niteliklerini kalıp içinde düzenler.",
    "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-01",
      "title": "Hece ölçüsünde sayı eşitliği / Aruzda açık ve kapalı hece düzeni"
    },
    "lessonTitle": "Hece ölçüsünde sayı eşitliği / Aruzda açık ve kapalı hece düzeni",
    "feedGroupKey": "v57-edebiyat-konu-02",
    "feedHidden": false,
    "feedCard": {
      "title": "Sayıdan başka bir ritim",
      "intro": "Aruz ölçüsü, hecelerin açıklık ve kapalılık özelliklerinin kalıplaşmış düzenine dayanır.",
      "text": "Aruz, hecelerin açıklık ve kapalılık özelliklerini belirli kalıplar içinde düzenleyen bir ölçü sistemidir. Bu nedenle bir dizede yalnız toplam hece sayısını bulmak, aruz kalıbını belirlemek için yeterli değildir.\n\nOkul çözümlemelerinde ünlüyle biten heceler açık, ünsüzle biten heceler kapalı olarak incelenir; uzun ünlüler ve uygulama kuralları ayrıca değerlendirilir. Kalıp, bu değerlerin sıralanışıyla kurulur ve dizenin okunuşuna uygulanır.\n\nAynı sayıda hecesi olan iki dize, farklı açık ve kapalı hece dizilişine sahip olabilir. Bu durum, hece ölçüsüyle aruzu ayırmayı sağlar. Bir şiirin aruzla yazılması, temasının mutlaka aşk veya tasavvuf olduğu sonucunu doğurmaz.",
      "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Aruz kalıbını incelemek",
        "nodes": [
          "Açık hece değerleri",
          "Kapalı hece değerleri",
          "Kalıp içindeki diziliş"
        ],
        "note": "Toplam hece sayısı tek başına aruz kalıbını belirlemez."
      }
    }
  },
  {
    "key": "v57-edebiyat-t01-q5",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Aruzda açık ve kapalı hece düzeni",
    "text": "İki dizede hece sayılarının eşit olması, aruz bakımından aynı kalıpta olduklarını tek başına göstermez.",
    "blank": "aynı kalıpta olduklarını",
    "wrong": [
      "hecelerinin sayılabildiğini",
      "karşılaştırma yapılabildiğini",
      "dizelerin seslendirilebildiğini"
    ],
    "explanation": "Aruzda toplamın yanında açık ve kapalı hecelerin dizilişi de önemlidir.",
    "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-01",
      "title": "Hece ölçüsünde sayı eşitliği / Aruzda açık ve kapalı hece düzeni"
    },
    "lessonTitle": "Hece ölçüsünde sayı eşitliği / Aruzda açık ve kapalı hece düzeni",
    "feedGroupKey": "v57-edebiyat-konu-02",
    "feedHidden": true
  },
  {
    "key": "v57-edebiyat-t02-q1",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Mesnevide beyitler arası uyak düzeni",
    "text": "Mesnevinin geleneksel uyak düzeni aa bb cc biçimindedir.",
    "blank": "aa bb cc",
    "wrong": [
      "aa ba ca",
      "abab cdcd",
      "abba cddc"
    ],
    "explanation": "Mesnevide her beyit kendi içinde uyaklanır.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kavram_calismalari/10/edebiyat/tek/files/basic-html/page28.html",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-02",
      "title": "Mesnevide beyitler arası uyak düzeni / Koşmanın dörtlük ve hece yapısı"
    },
    "lessonTitle": "Mesnevide beyitler arası uyak düzeni / Koşmanın dörtlük ve hece yapısı",
    "feedGroupKey": "v57-edebiyat-konu-03",
    "feedHidden": false,
    "feedCard": {
      "title": "Her beyitte yeni uyak",
      "intro": "Mesnevinin aa bb cc biçimindeki uyak düzeni, uzun anlatılara alan açar.",
      "text": "Mesnevi, her beytin kendi içinde uyaklandığı bir nazım biçimidir. Uyak düzeni aa bb cc biçiminde gösterilir; bir sonraki beyitte yeni bir uyak kullanılması mümkündür.\n\nBu özellik, bütün metni tek bir uyağa bağlama yükünü azaltır ve uzun hikâyelerin anlatılmasına elveriş sağlar. Aşk, din, ahlak veya öğretici konular işlenebilir. Biçim, yalnız tek bir tema üzerinden tanınmaz; yapı özellikleri de belirlenir.\n\nBir metinde beyitlerin bulunması tek başına mesnevi tanısı koydurmaz; uyak ilişkisi de incelenir. Mesnevinin uzun olabilmesi her mesnevinin aynı uzunlukta olduğu anlamına gelmez. Nazım biçimi ile eserin konusu ayrı sorularla değerlendirilmelidir.",
      "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kavram_calismalari/10/edebiyat/tek/files/basic-html/page28.html",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Mesnevinin uyak örgüsü",
        "nodes": [
          "İlk beyit: aa",
          "İkinci beyit: bb",
          "Üçüncü beyit: cc"
        ],
        "note": "Her beytin kendi içinde uyaklanması uzun anlatıya alan açar."
      }
    }
  },
  {
    "key": "v57-edebiyat-t02-q2",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Mesnevide beyitler arası uyak düzeni",
    "text": "Bir mesnevide her beyitte yeni uyak kullanılabilmesi, uzun olay anlatımını kolaylaştıran bir biçim özelliğidir.",
    "blank": "uzun olay anlatımını kolaylaştıran",
    "wrong": [
      "bütün beyitleri tek uyağa bağlayan",
      "yalnız kısa lirik anlatıma izin veren",
      "beyitler arasında tek uyak zorunluluğu yaratan"
    ],
    "explanation": "Yeni beyitlerin önceki uyağı sürdürme zorunluluğu bulunmaması uzun anlatıya elveriş sağlar.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kavram_calismalari/10/edebiyat/tek/files/basic-html/page28.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-02",
      "title": "Mesnevide beyitler arası uyak düzeni / Koşmanın dörtlük ve hece yapısı"
    },
    "lessonTitle": "Mesnevide beyitler arası uyak düzeni / Koşmanın dörtlük ve hece yapısı",
    "feedGroupKey": "v57-edebiyat-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-edebiyat-t02-q3",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Mesnevide beyitler arası uyak düzeni",
    "text": "Beyitlerle yazılan bir şiirin mesnevi olduğunu belirlemek için beyit içi ve beyitler arası uyak ilişkisi de incelenmelidir.",
    "blank": "uyak ilişkisi",
    "wrong": [
      "yalnız işlenen aşk teması",
      "yalnız Arapça kelimelerin varlığı",
      "yalnız şairin kullandığı mahlas"
    ],
    "explanation": "Beyit başka biçimlerde de kullanılır; mesnevinin ayırıcı düzeni aa bb cc yapısıdır.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kavram_calismalari/10/edebiyat/tek/files/basic-html/page28.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-02",
      "title": "Mesnevide beyitler arası uyak düzeni / Koşmanın dörtlük ve hece yapısı"
    },
    "lessonTitle": "Mesnevide beyitler arası uyak düzeni / Koşmanın dörtlük ve hece yapısı",
    "feedGroupKey": "v57-edebiyat-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-edebiyat-t02-q4",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Koşmanın dörtlük ve hece yapısı",
    "text": "Koşmanın yaygın nazım birimi dörtlüktür.",
    "blank": "dörtlüktür",
    "wrong": [
      "beyittir",
      "üçlüktür",
      "tek dizedir"
    ],
    "explanation": "Âşık edebiyatındaki koşma dörtlüklerle kurulur.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tde/files/basic-html/page105.html",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-02",
      "title": "Mesnevide beyitler arası uyak düzeni / Koşmanın dörtlük ve hece yapısı"
    },
    "lessonTitle": "Mesnevide beyitler arası uyak düzeni / Koşmanın dörtlük ve hece yapısı",
    "feedGroupKey": "v57-edebiyat-konu-04",
    "feedHidden": false,
    "feedCard": {
      "title": "Koşmayı biçiminden tanımak",
      "intro": "Koşma, âşık edebiyatında çoğunlukla on birli hece ve dörtlüklerle kurulur.",
      "text": "Koşma, âşık edebiyatının yaygın nazım biçimlerindendir. Nazım birimi dörtlüktür ve çoğunlukla on birli hece ölçüsü kullanılır; farklı örnekler bulunabileceği için özellikler mutlak yasaya dönüştürülmez.\n\nKoşma biçimiyle konuya göre kullanılan güzelleme, koçaklama veya taşlama gibi adları ayırmak gerekir. Bir şiir biçim bakımından koşma, işlediği konu bakımından koçaklama olabilir. Bu iki ad birbirini dışlayan seçenekler değildir.\n\nŞairin mahlasını son dörtlükte kullanması yaygın bir gelenektir. İncelemede dörtlük, ölçü, uyak ve konu birlikte izlenir. Yalnız şiirde aşk sözcüğünün geçmesine bakarak nazım biçimi kesinleştirilemez; tema birden fazla biçimde işlenebilir.",
      "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tde/files/basic-html/page105.html",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Koşmanın biçim özellikleri",
        "nodes": [
          "Nazım birimi: Dörtlük",
          "Yaygın ölçü: On birli hece",
          "Son dörtlükte mahlas geleneği"
        ],
        "note": "Nazım biçimi ile konuya dayanan tür adı ayrı ölçütlerdir."
      }
    }
  },
  {
    "key": "v57-edebiyat-t02-q5",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Koşmanın dörtlük ve hece yapısı",
    "text": "Bir şiire biçimi bakımından koşma, konusu bakımından koçaklama denmesi, nazım biçimi ile nazım türünün farklı ölçütlere dayanmasıyla açıklanır.",
    "blank": "nazım biçimi ile nazım türünün",
    "wrong": [
      "nazım türü ile nazım biriminin",
      "ölçü ile durak yerinin",
      "uyak düzeni ile uyak türünün"
    ],
    "explanation": "Koşma biçimi; koçaklama ise kahramanlık konusuna dayanan türü belirtir.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tde/files/basic-html/page105.html",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-02",
      "title": "Mesnevide beyitler arası uyak düzeni / Koşmanın dörtlük ve hece yapısı"
    },
    "lessonTitle": "Mesnevide beyitler arası uyak düzeni / Koşmanın dörtlük ve hece yapısı",
    "feedGroupKey": "v57-edebiyat-konu-04",
    "feedHidden": true
  },
  {
    "key": "v57-edebiyat-t03-q1",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Redifte görev ve anlam eşitliği",
    "text": "Dize sonlarında aynı görevdeki eklerin tekrarı redif olarak değerlendirilir.",
    "blank": "redif",
    "wrong": [
      "uyak",
      "asonans",
      "aliterasyon"
    ],
    "explanation": "Redifin belirlenmesinde sesin yanında görev ve anlam ortaklığı aranır.",
    "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-03",
      "title": "Redifte görev ve anlam eşitliği / Uyakta ses benzerliğinin kapsamı"
    },
    "lessonTitle": "Redifte görev ve anlam eşitliği / Uyakta ses benzerliğinin kapsamı",
    "feedGroupKey": "v57-edebiyat-konu-05",
    "feedHidden": false,
    "feedCard": {
      "title": "Ses aynıysa görevine de bak",
      "intro": "Redif belirlenirken yinelenen eklerin görevine ve sözcüklerin anlamına bakılır.",
      "text": "Dize sonlarındaki tekrarın redif sayılmasında yalnız ses benzerliği aranmaz. Aynı görevdeki eklerin ya da aynı anlamda kullanılan sözcüklerin tekrarı önem taşır; dil bilgisiyle anlam birlikte incelenir.\n\nÖrneğin iki dize sonunda geçen aynı çokluk eki, görevleri de aynıysa redif oluşturabilir. Ancak her benzer heceyi ek kabul etmek veya farklı görevli parçaları otomatik redif saymak çözümlemeyi bozar.\n\nUyak aranırken önce redif olabilecek ortak bölüm ayrılır. Geriye kalan ses benzerliği ayrıca değerlendirilir; bütün ortak sesleri baştan uyak saymak yanlışa götürebilir. Yazılışın aynı olması yeterli değildir; sözcüğün kökü, eki ve bağlamdaki anlamı birlikte belirlenmelidir.",
      "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Redifi ayırmak",
        "nodes": [
          "Dize sonundaki ortak bölüm",
          "Ek görevi veya sözcük anlamı",
          "Aynı görev ve anlamın tekrarı"
        ],
        "note": "Yalnız ses benzerliği redif demek için yeterli değildir."
      }
    }
  },
  {
    "key": "v57-edebiyat-t03-q2",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Redifte görev ve anlam eşitliği",
    "text": "İki dize sonunda aynı sesleri taşıyan eklerin görevleri farklıysa yalnız ses benzerliğine bakılarak redif oldukları söylenemez.",
    "blank": "redif oldukları söylenemez",
    "wrong": [
      "son konumda bulundukları söylenemez",
      "ses bakımından benzedikleri söylenemez",
      "eklerin incelenebileceği söylenemez"
    ],
    "explanation": "Aynı görev redifin ölçütüdür; yazılış ve ses tek başına yeterli değildir.",
    "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-03",
      "title": "Redifte görev ve anlam eşitliği / Uyakta ses benzerliğinin kapsamı"
    },
    "lessonTitle": "Redifte görev ve anlam eşitliği / Uyakta ses benzerliğinin kapsamı",
    "feedGroupKey": "v57-edebiyat-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-edebiyat-t03-q3",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Redifte görev ve anlam eşitliği",
    "text": "Uyak çözümlemesinde aynı görevle yinelenen ek bölümünü önce ayırmak, redifi uyak seslerine katmamak içindir.",
    "blank": "redifi uyak seslerine katmamak",
    "wrong": [
      "hece sayısını eşitlemek",
      "aruz kalıbını belirlemek",
      "dizelerdeki vurguyu saymak"
    ],
    "explanation": "Redif çıkarıldıktan sonra kalan benzerlik uyak açısından incelenir.",
    "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-03",
      "title": "Redifte görev ve anlam eşitliği / Uyakta ses benzerliğinin kapsamı"
    },
    "lessonTitle": "Redifte görev ve anlam eşitliği / Uyakta ses benzerliğinin kapsamı",
    "feedGroupKey": "v57-edebiyat-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-edebiyat-t03-q4",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Uyakta ses benzerliğinin kapsamı",
    "text": "Redif dışında dize sonunda iki ses benzerliği bulunması tam uyak olarak adlandırılır.",
    "blank": "tam uyak",
    "wrong": [
      "yarım uyak",
      "zengin uyak",
      "cinaslı uyak"
    ],
    "explanation": "Okul sınıflamasında iki ses benzerliği tam uyaktır.",
    "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-03",
      "title": "Redifte görev ve anlam eşitliği / Uyakta ses benzerliğinin kapsamı"
    },
    "lessonTitle": "Redifte görev ve anlam eşitliği / Uyakta ses benzerliğinin kapsamı",
    "feedGroupKey": "v57-edebiyat-konu-06",
    "feedHidden": false,
    "feedCard": {
      "title": "Rediften sonra kalan benzerlik",
      "intro": "Uyak, dize sonlarında redif dışında kalan ses benzerliği üzerinden incelenir.",
      "text": "Uyak çözümlemesinde dize sonlarındaki ses benzerliği değerlendirilir. Ancak aynı görev ve anlamla yinelenen redif bölümü önce ayrılmalıdır; ses benzerliğinin hangi parçadan kaynaklandığı önem taşır.\n\nOkul sınıflamasında tek ses benzerliği yarım, iki ses benzerliği tam, üç veya daha fazla ses benzerliği zengin uyak olarak adlandırılır. Cinaslı uyakta ise aynı sesleri taşıyan sözcüklerin anlamları farklıdır; bu da ayrı bir özelliktir.\n\nSınıflama yapılırken yalnız son harflerin sayılması yeterli olmaz; sesler esas alınır. Uyak düzeni ile uyak türü de farklı sorulardır. Düzen dizelerin birbirine bağlanışını, tür ise benzerliğin niteliğini gösterir.",
      "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Uyak türünün kapsamı",
        "nodes": [
          "Bir ses: Yarım uyak",
          "İki ses: Tam uyak",
          "Üç ve üstü: Zengin uyak"
        ],
        "note": "Redif ayrıldıktan sonra kalan ses benzerliği incelenir."
      }
    }
  },
  {
    "key": "v57-edebiyat-t03-q5",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Uyakta ses benzerliğinin kapsamı",
    "text": "Bir şiirde abab düzenini belirlemekle iki seslik benzerliği saptamak, sırasıyla uyak düzeni ve uyak türü hakkında bilgi verir.",
    "blank": "uyak düzeni ve uyak türü",
    "wrong": [
      "uyak türü ve uyak düzeni",
      "nazım birimi ve ölçü",
      "ölçü ve durak"
    ],
    "explanation": "Düzen dizeler arası bağlantıyı; tür ses benzerliğinin niteliğini gösterir.",
    "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-03",
      "title": "Redifte görev ve anlam eşitliği / Uyakta ses benzerliğinin kapsamı"
    },
    "lessonTitle": "Redifte görev ve anlam eşitliği / Uyakta ses benzerliğinin kapsamı",
    "feedGroupKey": "v57-edebiyat-konu-06",
    "feedHidden": true
  },
  {
    "key": "v57-edebiyat-t04-q1",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Telmihte ortak kültürel gönderme",
    "text": "Bilinen bir kişi veya olayı ayrıntılı anlatmadan hatırlatan edebî gönderme telmih olarak adlandırılır.",
    "blank": "telmih",
    "wrong": [
      "tevriye",
      "istiare",
      "kinaye"
    ],
    "explanation": "Telmih, ortak kültürel veya tarihsel bilgiye gönderme yapar.",
    "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-04",
      "title": "Telmihte ortak kültürel gönderme / Tevriyede yakın ve uzak anlam"
    },
    "lessonTitle": "Telmihte ortak kültürel gönderme / Tevriyede yakın ve uzak anlam",
    "feedGroupKey": "v57-edebiyat-konu-07",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir öyküyü adıyla çağırmak",
      "intro": "Telmih, bilinen kişi veya olayı ayrıntılarıyla anlatmadan hatırlatan göndermedir.",
      "text": "Telmih, okurun bildiği varsayılan bir kişi, olay veya anlatıya kısa bir göndermeyle anlam alanı açar. Metnin gönderme yapılan öyküyü baştan sona yeniden anlatması gerekmez; birkaç ipucu yeterli olabilir.\n\nBu içerik için kurulan “Sabır yolunda Eyyub’u andı” sözü, ortak kültürel bilgiden yararlanır. Etki, yalnız adın görünmesine değil adın bağlamda çağırdığı öyküyle düşünce arasındaki ilişkiye dayanır.\n\nGöndermeyi çözerken okurun ön bilgisinin rolü önemlidir. Ancak bir özel adın her kullanımı otomatik olarak telmih değildir; kişi gündelik biçimde tanıtılıyor da olabilir. Yorum, metindeki işlev ve anlam ilişkisiyle desteklenmelidir; yalnız isim bulmaya indirgenmemelidir.",
      "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
      "level": "Orta",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "flow",
        "title": "Telmihte çağrışım",
        "nodes": [
          "Bilinen kişi veya anlatı",
          "Metindeki kısa gönderme",
          "Okurun kültürel bağı kurması"
        ],
        "note": "Her özel ad kullanımı kendiliğinden telmih oluşturmaz."
      }
    }
  },
  {
    "key": "v57-edebiyat-t04-q2",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Telmihte ortak kültürel gönderme",
    "text": "Bir metinde Eyyub’a sabır bağlamında gönderme yapılması, kültürel anlatının çağrışımından yararlanmaya örnektir.",
    "blank": "kültürel anlatının çağrışımından",
    "wrong": [
      "sözcüğün iki anlamını birlikte hedeflemekten",
      "bir varlığı başka varlığa benzetmekten",
      "sözü gerçek ölçüsünü aşacak biçimde kullanmaktan"
    ],
    "explanation": "Örnekteki anlam ilişkisi, okurun sabırla bağlantılı anlatıyı tanımasına dayanır.",
    "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-04",
      "title": "Telmihte ortak kültürel gönderme / Tevriyede yakın ve uzak anlam"
    },
    "lessonTitle": "Telmihte ortak kültürel gönderme / Tevriyede yakın ve uzak anlam",
    "feedGroupKey": "v57-edebiyat-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-edebiyat-t04-q3",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Telmihte ortak kültürel gönderme",
    "text": "Bir özel adın metinde bulunması, tek başına telmih yapıldığını kanıtlamaz.",
    "blank": "telmih yapıldığını",
    "wrong": [
      "özel ad kullanıldığını",
      "bağlamın incelenebileceğini",
      "metinde kişi adı geçebileceğini"
    ],
    "explanation": "Ad gündelik tanıtma amacıyla da kullanılabilir; gönderme işlevi gösterilmelidir.",
    "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-04",
      "title": "Telmihte ortak kültürel gönderme / Tevriyede yakın ve uzak anlam"
    },
    "lessonTitle": "Telmihte ortak kültürel gönderme / Tevriyede yakın ve uzak anlam",
    "feedGroupKey": "v57-edebiyat-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-edebiyat-t04-q4",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Tevriyede yakın ve uzak anlam",
    "text": "Tevriyede, birden çok anlamı olan sözün yakın anlamı çağrışırken uzak anlamı kastedilir.",
    "blank": "uzak anlamı",
    "wrong": [
      "yakın anlamı",
      "yalnız gerçek anlamı",
      "iki anlamı eşit ağırlıkla"
    ],
    "explanation": "Tevriyenin yaygın tanımı yakın ve uzak anlam ilişkisine dayanır.",
    "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-04",
      "title": "Telmihte ortak kültürel gönderme / Tevriyede yakın ve uzak anlam"
    },
    "lessonTitle": "Telmihte ortak kültürel gönderme / Tevriyede yakın ve uzak anlam",
    "feedGroupKey": "v57-edebiyat-konu-08",
    "feedHidden": false,
    "feedCard": {
      "title": "İki anlamdan hangisi kastediliyor?",
      "intro": "Tevriyede çok anlamlı sözün yakın anlamı çağrışırken uzak anlamı hedeflenir.",
      "text": "Tevriye, birden çok anlamı bulunan bir sözle kurulan anlatım inceliğidir. Yaygın okul tanımında sözün yakın anlamı akla gelirken asıl kastedilen uzak anlamıdır; bağlam bu seçimi desteklemelidir.\n\nBu nedenle yalnız eş anlamlı sözcükleri yan yana getirmek tevriye oluşturmaz. Tek sözcüğün farklı anlamlarının devreye girmesi ve amaçlanan anlamın belirlenebilmesi gerekir. Benzer sesli her tekrar da bu sanatın kanıtı değildir; anlam ilişkisi ayrıca kurulmalıdır.\n\nİncelemede önce sözcüğün olası anlamları listelenir, ardından bağlamın hangisini taşıdığı araştırılır. Uzak anlam, sözcüğe keyfî biçimde yüklenen herhangi bir düşünce değildir. Yorumun dilsel ve bağlamsal dayanağı bulunmalıdır.",
      "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Tevriyeyi çözümlemek",
        "nodes": [
          "Çok anlamlı söz",
          "Yakın anlamın çağrışımı",
          "Bağlamda hedeflenen uzak anlam"
        ],
        "note": "Uzak anlamın dilsel ve bağlamsal dayanağı bulunmalıdır."
      }
    }
  },
  {
    "key": "v57-edebiyat-t04-q5",
    "author": "lessogro",
    "course": "Edebiyat",
    "topic": "Tevriyede yakın ve uzak anlam",
    "text": "Bir sözün iki anlamı bulunduğu hâlde bağlamda yalnız yakın anlamı kullanılıyorsa bu durum tek başına tevriye için yeterli değildir.",
    "blank": "tek başına tevriye için yeterli değildir",
    "wrong": [
      "uzak anlamın kastedildiğini kanıtlar",
      "iki anlamın aynı anda hedeflendiğini zorunlu kılar",
      "sözcüğün mecaz anlamını otomatik belirler"
    ],
    "explanation": "Tevriyede asıl amaçlanan uzak anlamın bağlamsal desteği gerekir.",
    "source": "https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/9/tde.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-edebiyat-04",
      "title": "Telmihte ortak kültürel gönderme / Tevriyede yakın ve uzak anlam"
    },
    "lessonTitle": "Telmihte ortak kültürel gönderme / Tevriyede yakın ve uzak anlam",
    "feedGroupKey": "v57-edebiyat-konu-08",
    "feedHidden": true
  },
  {
    "key": "v57-psikoloji-t01-q1",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "Şekil ve zemin ayrımı",
    "text": "Görsel alanın öne çıkan nesne ile arka plan olarak örgütlenmesi şekil ve zemin ayrımıdır.",
    "blank": "şekil ve zemin ayrımıdır",
    "wrong": [
      "derinlik algısıdır",
      "renk değişmezliğidir",
      "duyusal uyumdur"
    ],
    "explanation": "Bu ayrım hangi bölgenin nesne, hangisinin arka plan olarak algılandığıyla ilgilidir.",
    "source": "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2015.01685/full",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-01",
      "title": "Şekil ve zemin ayrımı / Algısal tamamlamada kapanma"
    },
    "lessonTitle": "Şekil ve zemin ayrımı / Algısal tamamlamada kapanma",
    "feedGroupKey": "v57-psikoloji-konu-01",
    "feedHidden": false,
    "feedCard": {
      "title": "Bakışta öne çıkan hangisi?",
      "intro": "Şekil ve zemin ayrımı, görsel alanın nesne ve arka plan olarak örgütlenmesini anlatır.",
      "text": "Görsel alanda bazı bölgeleri belirgin nesne, diğerlerini arka plan olarak algılarız. Şekil ve zemin ayrımı, bu örgütlenmeyle ilgilidir. Şekil olarak görülen bölge genellikle sınırlı bir nesne gibi öne çıkar.\n\nİki yönlü yorumlanabilen çizimlerde aynı alanlar sırayla şekil veya zemin hâline gelebilir. Algının değişmesi için kâğıttaki çizgilerin fiziksel olarak yeniden çizilmesi gerekmez. Değişen, sınırların hangi bölgeye ait kabul edildiği olabilir.\n\nBir desende şekli belirleyen ipuçları arasında çevrelenmişlik ve dışbükeylik gibi özellikler araştırılır. Bunlar her resimde değişmez bir sonuç üreten tek kural değildir. Görsel örgütlenme, birden fazla ipucunun ilişkisi içinde incelenir.",
      "source": "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2015.01685/full",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Şekil ve zemin",
        "nodes": [
          "Öne çıkan nesne bölgesi",
          "Arka plan olarak görülen bölge",
          "Sınırın algısal sahipliği"
        ],
        "note": "Sabit çizimde şekil ve zemin yorumları değişebilir."
      }
    }
  },
  {
    "key": "v57-psikoloji-t01-q2",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "Şekil ve zemin ayrımı",
    "text": "Değişmeyen iki anlamlı bir çizimde şekil olarak algılanan bölgenin değişmesi, algısal örgütlenmenin değişebildiğini gösterir.",
    "blank": "algısal örgütlenmenin",
    "wrong": [
      "çizgilerin fiziksel yerleşiminin",
      "ışığın dalga boyunun zorunlu olarak",
      "nesnenin gerçek boyutunun"
    ],
    "explanation": "Fiziksel uyaran sabitken hangi bölgenin şekil sayıldığı değişebilir.",
    "source": "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2015.01685/full",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-01",
      "title": "Şekil ve zemin ayrımı / Algısal tamamlamada kapanma"
    },
    "lessonTitle": "Şekil ve zemin ayrımı / Algısal tamamlamada kapanma",
    "feedGroupKey": "v57-psikoloji-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-psikoloji-t01-q3",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "Şekil ve zemin ayrımı",
    "text": "Bir sınırın görsel alandaki hangi bölgeye ait algılandığını incelemek, şekil-zemin örgütlenmesi sorusudur.",
    "blank": "şekil-zemin örgütlenmesi",
    "wrong": [
      "derinlik ipuçları",
      "renk sabitliği",
      "uzaklık algısı"
    ],
    "explanation": "Sınır sahipliği, nesnenin arka plandan ayrılmasına ilişkin bir algı sorunudur.",
    "source": "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2015.01685/full",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-01",
      "title": "Şekil ve zemin ayrımı / Algısal tamamlamada kapanma"
    },
    "lessonTitle": "Şekil ve zemin ayrımı / Algısal tamamlamada kapanma",
    "feedGroupKey": "v57-psikoloji-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-psikoloji-t01-q4",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "Algısal tamamlamada kapanma",
    "text": "Kesintili çember çizgilerini tamamlanmış bir çember olarak algılama, Gestalt yaklaşımında kapanma ilkesiyle ilişkilidir.",
    "blank": "kapanma",
    "wrong": [
      "yakınlık",
      "benzerlik",
      "süreklilik"
    ],
    "explanation": "Kapanma, eksik parçaların bir bütün hâlinde örgütlenmesi eğilimidir.",
    "source": "https://openstax.org/books/psychology-2e/pages/5-6-gestalt-principles-of-perception",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-01",
      "title": "Şekil ve zemin ayrımı / Algısal tamamlamada kapanma"
    },
    "lessonTitle": "Şekil ve zemin ayrımı / Algısal tamamlamada kapanma",
    "feedGroupKey": "v57-psikoloji-konu-02",
    "feedHidden": false,
    "feedCard": {
      "title": "Eksik çizgide bütün şekil",
      "intro": "Kapanma ilkesi, kesintili parçaları tamamlanmış bir bütün olarak örgütleme eğilimini anlatır.",
      "text": "Bir çemberin çizgisinde küçük boşluklar bulunsa da onu çoğu zaman tamamlanmış bir çember gibi görürüz. Gestalt yaklaşımındaki kapanma ilkesi, bu tür algısal bütünleme eğilimini açıklar.\n\nUyaranın fiziksel olarak eksik olmasıyla algılanan bütünün tamamlanması farklı düzeylerdir. Kişinin çember görmesi, kâğıttaki boşlukların gerçekten boyandığını göstermez. Algı, parçalar arasındaki ilişkileri kullanarak bir düzen oluşturur.\n\nYakınlık ilkesi ise birbirine yakın öğelerin gruplanmasıyla ilgilidir; kapanmayla aynı ölçüt değildir. Bir örnekte parçaların uzaklığı mı, yoksa eksik sınırların bütünlenmesi mi vurgulanıyor diye bakılır. İlkeler, belirli görsel düzenlerde görülen eğilimlerdir; her kişi ve uyaran için mutlak sonuç vaat etmez.",
      "source": "https://openstax.org/books/psychology-2e/pages/5-6-gestalt-principles-of-perception",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Kapanma ilkesi",
        "nodes": [
          "Kesintili çizgi parçaları",
          "Parçaların bütünlenmesi",
          "Tam şekil algısı"
        ],
        "note": "Algısal tamamlama, kâğıttaki boşluğu fiziksel olarak doldurmaz."
      }
    }
  },
  {
    "key": "v57-psikoloji-t01-q5",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "Algısal tamamlamada kapanma",
    "text": "Bir kişinin boşluklu şekli bütün olarak algılaması, uyaran üzerindeki boşlukların fiziksel olarak doldurulduğunu göstermez.",
    "blank": "boşlukların fiziksel olarak doldurulduğunu",
    "wrong": [
      "algısal tamamlama oluşabildiğini",
      "parçaların ilişkilendirildiğini",
      "bütün bir şeklin algılanabildiğini"
    ],
    "explanation": "Algısal bütünleme uyaranın maddi yapısını değiştirmez.",
    "source": "https://openstax.org/books/psychology-2e/pages/5-6-gestalt-principles-of-perception",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-01",
      "title": "Şekil ve zemin ayrımı / Algısal tamamlamada kapanma"
    },
    "lessonTitle": "Şekil ve zemin ayrımı / Algısal tamamlamada kapanma",
    "feedGroupKey": "v57-psikoloji-konu-02",
    "feedHidden": true
  },
  {
    "key": "v57-psikoloji-t02-q1",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "REM uykusunda etkinlik örüntüsü",
    "text": "Hızlı göz hareketleriyle adlandırılan uyku evresi REM uykusudur.",
    "blank": "REM",
    "wrong": [
      "NREM birinci evre",
      "NREM ikinci evre",
      "NREM üçüncü evre"
    ],
    "explanation": "REM kısaltması hızlı göz hareketlerini ifade eder.",
    "source": "https://www.ninds.nih.gov/sites/default/files/2025-05/understanding-sleep.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-02",
      "title": "REM uykusunda etkinlik örüntüsü / NREM evrelerinde derin uyku"
    },
    "lessonTitle": "REM uykusunda etkinlik örüntüsü / NREM evrelerinde derin uyku",
    "feedGroupKey": "v57-psikoloji-konu-03",
    "feedHidden": false,
    "feedCard": {
      "title": "Uyuyan beyin her evrede aynı mı?",
      "intro": "REM uykusunda hızlı göz hareketleri ve uyanıklığa benzeyen bazı beyin etkinlikleri görülür.",
      "text": "REM uykusu, hızlı göz hareketleriyle adlandırılan bir uyku evresidir. Beyin etkinliği bazı yönlerden uyanıklığa benzeyebilir; uyumak beynin bütünüyle kapanması anlamına gelmez. Uyku evreleri farklı fizyolojik örüntülerle ayırt edilir.\n\nCanlı rüyalar REM sırasında sık bildirilir. Bununla birlikte rüya görme yalnız bu evreye özgü değildir; REM dışı evrelerde de rüyalar yaşanabilir. Bu nedenle rüya hatırlamak tek başına kesin bir evre ölçümü oluşturmaz.\n\nUyku evreleri gece boyunca döngüler hâlinde değişir. Bir rüyayı hatırlamayan kişinin hiç REM uykusu yaşamadığı sonucuna varılamaz. Ölçüm yapılırken kişinin anlatımı ile göz hareketi ve beyin etkinliği kayıtlarının farklı bilgi türleri olduğu hatırlanmalıdır.",
      "source": "https://www.ninds.nih.gov/sites/default/files/2025-05/understanding-sleep.pdf",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "REM örüntüsünü tanımak",
        "nodes": [
          "Hızlı göz hareketleri",
          "Etkin beyin örüntüsü",
          "Sıklıkla canlı rüya bildirimi"
        ],
        "note": "Rüyalar REM dışında da görülebilir."
      }
    }
  },
  {
    "key": "v57-psikoloji-t02-q2",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "REM uykusunda etkinlik örüntüsü",
    "text": "Bir kişinin rüya hatırlamaması, hiç REM uykusu yaşamadığını kesin olarak göstermez.",
    "blank": "hiç REM uykusu yaşamadığını",
    "wrong": [
      "rüyasını anlatamadığını",
      "öznel bir hatırlama bildirdiğini",
      "uyku kaydı gerekebileceğini"
    ],
    "explanation": "Rüya hatırlama ile REM evresinin gerçekleşmesi aynı ölçüm değildir.",
    "source": "https://www.ninds.nih.gov/sites/default/files/2025-05/understanding-sleep.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-02",
      "title": "REM uykusunda etkinlik örüntüsü / NREM evrelerinde derin uyku"
    },
    "lessonTitle": "REM uykusunda etkinlik örüntüsü / NREM evrelerinde derin uyku",
    "feedGroupKey": "v57-psikoloji-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-psikoloji-t02-q3",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "REM uykusunda etkinlik örüntüsü",
    "text": "Rüyaların REM dışında da görülebilmesi, rüya anlatımından uyku evresini kesin belirlemenin uygun olmadığını gösterir.",
    "blank": "uyku evresini kesin belirlemenin",
    "wrong": [
      "uykunun incelenmesinin",
      "beyin etkinliğinin kaydedilmesinin",
      "öznel deneyimin sorulmasının"
    ],
    "explanation": "Rüya REM’e özgü olmadığından tek başına kesin evre göstergesi değildir.",
    "source": "https://www.ninds.nih.gov/sites/default/files/2025-05/understanding-sleep.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-02",
      "title": "REM uykusunda etkinlik örüntüsü / NREM evrelerinde derin uyku"
    },
    "lessonTitle": "REM uykusunda etkinlik örüntüsü / NREM evrelerinde derin uyku",
    "feedGroupKey": "v57-psikoloji-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-psikoloji-t02-q4",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "NREM evrelerinde derin uyku",
    "text": "NREM uykusunun derin veya yavaş dalga uykusu olarak adlandırılan bölümü üçüncü evredir.",
    "blank": "üçüncü evredir",
    "wrong": [
      "birinci evredir",
      "ikinci evredir",
      "REM evresidir"
    ],
    "explanation": "NREM evre 3 yavaş dalga örüntüsüyle ilişkilidir.",
    "source": "https://www.nhlbi.nih.gov/health/sleep/stages-of-sleep",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-02",
      "title": "REM uykusunda etkinlik örüntüsü / NREM evrelerinde derin uyku"
    },
    "lessonTitle": "REM uykusunda etkinlik örüntüsü / NREM evrelerinde derin uyku",
    "feedGroupKey": "v57-psikoloji-konu-04",
    "feedHidden": false,
    "feedCard": {
      "title": "REM dışındaki üç evre",
      "intro": "NREM uykusu üç evre içerir; üçüncü evre derin veya yavaş dalga uykusu olarak anılır.",
      "text": "NREM, hızlı göz hareketli REM evresinin dışındaki uyku bölümüdür. Güncel temel sınıflamada üç evresi bulunur. Birinci evre uyanıklıktan uykuya geçiş, üçüncü evre ise derin veya yavaş dalga uykusuyla ilişkilidir.\n\nÜçüncü evrenin adı, kaydedilen beyin etkinliğindeki yavaş dalga örüntüsüne dayanır. Bu evre genellikle gecenin erken bölümünde daha fazla yer tutar; uyku boyunca aynı dağılımın sürmesi gerekmez ve döngüler değişebilir.\n\nGece içindeki evreler art arda tekrarlanan döngüler oluşturur. NREM sözcüğünü tek bir değişmez derinlik düzeyi gibi düşünmek yanlıştır. Evreyi belirlemek için yalnız kişinin yatakta bulunması değil, ilgili fizyolojik kayıtlar değerlendirilir.",
      "source": "https://www.nhlbi.nih.gov/health/sleep/stages-of-sleep",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "NREM’in üç evresi",
        "nodes": [
          "Evre 1: Uykuya geçiş",
          "Evre 2: Uyku sürer",
          "Evre 3: Yavaş dalga uykusu"
        ],
        "note": "Derin uyku genellikle gecenin erken bölümünde daha fazladır."
      }
    }
  },
  {
    "key": "v57-psikoloji-t02-q5",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "NREM evrelerinde derin uyku",
    "text": "NREM’in üç evre içermesi, REM dışı uykunun tek ve değişmez derinlik düzeyi olmadığı anlamına gelir.",
    "blank": "tek ve değişmez derinlik düzeyi olmadığı",
    "wrong": [
      "yalnız en derin uykuyu ifade ettiği",
      "gecenin her bölümünde eşit dağıldığı",
      "REM başlamadan önce yalnız bir kez yaşandığı"
    ],
    "explanation": "NREM içinde geçiş, hafif ve derin uyku örüntüleri ayrılır.",
    "source": "https://www.nhlbi.nih.gov/health/sleep/stages-of-sleep",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-02",
      "title": "REM uykusunda etkinlik örüntüsü / NREM evrelerinde derin uyku"
    },
    "lessonTitle": "REM uykusunda etkinlik örüntüsü / NREM evrelerinde derin uyku",
    "feedGroupKey": "v57-psikoloji-konu-04",
    "feedHidden": true
  },
  {
    "key": "v57-psikoloji-t03-q1",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "Temel yükleme hatasında durumun payı",
    "text": "Başkasının davranışını açıklarken durumu küçümseyip kişilik özelliklerini fazla vurgulamak temel yükleme hatası olarak adlandırılır.",
    "blank": "temel yükleme hatası",
    "wrong": [
      "aktör-gözlemci yanlılığı",
      "kendine hizmet eden yükleme",
      "erişilebilirlik kestirmesi"
    ],
    "explanation": "Temel yükleme hatası kişisel ve durumsal açıklamaların ağırlığıyla ilgilidir.",
    "source": "https://dictionary.apa.org/fundamental-attribution-error",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-03",
      "title": "Temel yükleme hatasında durumun payı / Kendine hizmet eden yüklemede başarı"
    },
    "lessonTitle": "Temel yükleme hatasında durumun payı / Kendine hizmet eden yüklemede başarı",
    "feedGroupKey": "v57-psikoloji-konu-05",
    "feedHidden": false,
    "feedCard": {
      "title": "Davranışı yalnız kişilikle açıklamak",
      "intro": "Temel yükleme hatası, başkasının davranışında durumu küçümseyip kişisel özellikleri fazla vurgulama eğilimidir.",
      "text": "Birinin gecikmesini yalnız sorumsuz kişiliğine bağlayıp ulaşım arızası gibi koşulları önemsememek temel yükleme hatasına örnek olabilir. Burada kişisel özelliklerin payı büyütülürken durumun etkisi küçümsenir.\n\nBu kavram, bütün davranışların yalnız çevreden kaynaklandığını söylemez. Sorun, olası nedenlerin dengeli değerlendirilmemesidir. Aynı gözlem; kişinin özelliği, içinde bulunduğu koşullar ve bunların etkileşimi açısından araştırılabilir.\n\nBir senaryoda eğilimi tanımak için hangi bilgiye ağırlık verildiği gösterilmelidir. Tek bir olumsuz yargıdan kişinin bütün düşünme biçimi veya klinik durumu çıkarılmaz. Bu yükleme eğiliminin görülme düzeyi kültür ve bağlamla değişebilir; herkeste değişmez bir özellik olarak sunulmaz.",
      "source": "https://dictionary.apa.org/fundamental-attribution-error",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Temel yükleme hatası",
        "nodes": [
          "Başkasının davranışı",
          "Durumu küçümseme",
          "Kişisel özellikleri fazla vurgulama"
        ],
        "note": "Kavram, kişiliğin bütün etkilerini reddetmez."
      }
    }
  },
  {
    "key": "v57-psikoloji-t03-q2",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "Temel yükleme hatasında durumun payı",
    "text": "Kesinleşmiş ulaşım arızasını önemsemeyip bir çalışanın gecikmesini yalnız tembelliğine bağlamak, durumsal etkiyi küçümseyen bir açıklamadır.",
    "blank": "durumsal etkiyi küçümseyen",
    "wrong": [
      "durumsal bilgiye kişilikten fazla ağırlık veren",
      "kişilik ve durum etkisini kanıtla karşılaştıran",
      "gecikmeyi bütünüyle ulaşım arızasına bağlayan"
    ],
    "explanation": "Örnekte mevcut durum bilgisi dışlanıp kişisel açıklama büyütülmektedir.",
    "source": "https://dictionary.apa.org/fundamental-attribution-error",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-03",
      "title": "Temel yükleme hatasında durumun payı / Kendine hizmet eden yüklemede başarı"
    },
    "lessonTitle": "Temel yükleme hatasında durumun payı / Kendine hizmet eden yüklemede başarı",
    "feedGroupKey": "v57-psikoloji-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-psikoloji-t03-q3",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "Temel yükleme hatasında durumun payı",
    "text": "Temel yükleme hatasını tanımlamak, davranış üzerinde kişiliğin hiçbir etkisi olmadığını savunmak değildir.",
    "blank": "kişiliğin hiçbir etkisi olmadığını",
    "wrong": [
      "durumsal koşulların incelenebileceğini",
      "nedensel açıklamaların tartışılabileceğini",
      "kişisel nedenlerin fazla vurgulanabildiğini"
    ],
    "explanation": "Kavram kişisel nedenlerin tümünü reddetmez; durumun küçümsenmesini ele alır.",
    "source": "https://dictionary.apa.org/fundamental-attribution-error",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-03",
      "title": "Temel yükleme hatasında durumun payı / Kendine hizmet eden yüklemede başarı"
    },
    "lessonTitle": "Temel yükleme hatasında durumun payı / Kendine hizmet eden yüklemede başarı",
    "feedGroupKey": "v57-psikoloji-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-psikoloji-t03-q4",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "Kendine hizmet eden yüklemede başarı",
    "text": "Başarıyı kendi yeteneğiyle, başarısızlığı yalnız kötü şansla açıklama örüntüsü kendine hizmet eden yükleme eğilimi olabilir.",
    "blank": "kendine hizmet eden yükleme",
    "wrong": [
      "temel yükleme hatası",
      "aktör-gözlemci yanlılığı",
      "doğrulama yanlılığı"
    ],
    "explanation": "İçsel başarı ve dışsal başarısızlık açıklamaları olumlu benlik görünümünü destekleyebilir.",
    "source": "https://openstax.org/books/psychology-2e/pages/12-1-what-is-social-psychology",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-03",
      "title": "Temel yükleme hatasında durumun payı / Kendine hizmet eden yüklemede başarı"
    },
    "lessonTitle": "Temel yükleme hatasında durumun payı / Kendine hizmet eden yüklemede başarı",
    "feedGroupKey": "v57-psikoloji-konu-06",
    "feedHidden": false,
    "feedCard": {
      "title": "Başarı benden, hata koşullardan",
      "intro": "Başarıyı içsel, başarısızlığı dışsal nedenlerle açıklamak kendine hizmet eden yükleme eğilimi olabilir.",
      "text": "Bir kişi başarılı olduğunda yeteneğini, başarısız olduğunda yalnız kötü şansı öne çıkarabilir. Bu asimetrik açıklama, kendine hizmet eden yükleme eğiliminin yaygın bir örneğidir; kişinin olumlu benlik görünümünü destekleyebilir.\n\nAncak gerçek nedenler ayrıca incelenmelidir. Bir sınavın gerçekten hatalı hazırlanmış olması mümkündür; dışsal neden belirtmek tek başına yanlılık kanıtı değildir. Eğilim, başarı ve başarısızlık açıklamalarının örüntüsüne bakılarak değerlendirilir.\n\nBu kavramı temel yükleme hatasıyla aynı saymamak gerekir. Biri kişinin kendi sonuçlarını olumlu yorumlamasına, diğeri başkasının davranışında durumun küçümsenmesine odaklanır. İki eğilim bir örnekte birlikte bulunabilir; terimler yine de farklı sorulara cevap verir.",
      "source": "https://openstax.org/books/psychology-2e/pages/12-1-what-is-social-psychology",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Kendine hizmet eden yükleme",
        "nodes": [
          "Başarıya içsel açıklama",
          "Başarısızlığa dışsal açıklama",
          "Olumlu benlik görünümü"
        ],
        "note": "Her dışsal açıklama tek başına yanlılık kanıtı değildir."
      }
    }
  },
  {
    "key": "v57-psikoloji-t03-q5",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "Kendine hizmet eden yüklemede başarı",
    "text": "Bir başarısızlığın gerçekten dış koşullardan kaynaklanabilmesi, her dışsal açıklamanın kendine hizmet eden yanlılık sayılamayacağını gösterir.",
    "blank": "her dışsal açıklamanın kendine hizmet eden yanlılık sayılamayacağını",
    "wrong": [
      "dışsal açıklamanın her durumda yanlış olacağını",
      "içsel açıklamanın her durumda yanlı olacağını",
      "sonucun nedeninin yalnız benlik saygısıyla belirleneceğini"
    ],
    "explanation": "Yanlılık değerlendirmesinde tek etiket yerine kanıtlar ve açıklama örüntüsü incelenir.",
    "source": "https://openstax.org/books/psychology-2e/pages/12-1-what-is-social-psychology",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-03",
      "title": "Temel yükleme hatasında durumun payı / Kendine hizmet eden yüklemede başarı"
    },
    "lessonTitle": "Temel yükleme hatasında durumun payı / Kendine hizmet eden yüklemede başarı",
    "feedGroupKey": "v57-psikoloji-konu-06",
    "feedHidden": true
  },
  {
    "key": "v57-psikoloji-t04-q1",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "Grup düşünmesinde eleştirinin bastırılması",
    "text": "Bir ekipte uyumu koruma baskısının alternatiflerin eleştirel incelemesini bastırması grup düşünmesi ile ilişkilidir.",
    "blank": "grup düşünmesi",
    "wrong": [
      "grup kutuplaşması",
      "sosyal kaytarma",
      "sosyal kolaylaştırma"
    ],
    "explanation": "Grup düşünmesinde uzlaşma arayışı kararın eleştirel değerlendirilmesini zayıflatabilir.",
    "source": "https://www.apa.org/ed/precollege/topss/lessons/social-psychology.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-04",
      "title": "Grup düşünmesinde eleştirinin bastırılması / Grup kutuplaşmasında başlangıç yönü"
    },
    "lessonTitle": "Grup düşünmesinde eleştirinin bastırılması / Grup kutuplaşmasında başlangıç yönü",
    "feedGroupKey": "v57-psikoloji-konu-07",
    "feedHidden": false,
    "feedCard": {
      "title": "Herkes aynı fikirde görününce",
      "intro": "Grup düşünmesinde uzlaşmayı koruma baskısı, alternatiflerin eleştirel değerlendirilmesini zayıflatabilir.",
      "text": "Bir ekipte uyumun korunması, seçeneklerin gerçekçi incelenmesinden daha önemli hâle gelebilir. Üyelerin itirazlarını saklaması ve karşı görüşlerin bastırılması, grup düşünmesi olarak incelenen karar sorunuyla ilişkilidir.\n\nOybirliği görüntüsü, bütün üyelerin bağımsız değerlendirmeyle aynı sonuca ulaştığını kanıtlamaz. Bazıları görüşünü açıklamıyor olabilir. Sorun grup olarak çalışmanın kendisi değildir; alternatiflerin ve olası risklerin değerlendirme dışına itilmesidir.\n\nLiderin görüşünü en başta dayatmaması ve karşı seçeneklerin açıkça ele alınması daha geniş değerlendirmeye alan açabilir. Bununla birlikte tek bir düzenleme bütün karar hatalarını ortadan kaldırmaz. Senaryoda hangi iletişim ve inceleme koşullarının bulunduğu somut olarak gösterilmelidir.",
      "source": "https://www.apa.org/ed/precollege/topss/lessons/social-psychology.pdf",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Grup düşünmesi riski",
        "nodes": [
          "Uyumu koruma baskısı",
          "İtirazların bastırılması",
          "Alternatiflerin zayıf incelenmesi"
        ],
        "note": "Görünen oybirliği bağımsız değerlendirmeyi kanıtlamaz."
      }
    }
  },
  {
    "key": "v57-psikoloji-t04-q2",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "Grup düşünmesinde eleştirinin bastırılması",
    "text": "Toplantıda hiç itiraz duyulmaması, bütün üyelerin bağımsız olarak aynı sonuca ulaştığını kesin biçimde kanıtlamaz.",
    "blank": "bağımsız olarak aynı sonuca ulaştığını",
    "wrong": [
      "o toplantıda itiraz sesinin duyulmadığını",
      "üyelerin görüşlerinin ayrıca sorulabileceğini",
      "görüş açıklama koşullarının önemli olduğunu"
    ],
    "explanation": "Sessizlik, kendini sansürleme veya baskıdan da kaynaklanabilir.",
    "source": "https://www.apa.org/ed/precollege/topss/lessons/social-psychology.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-04",
      "title": "Grup düşünmesinde eleştirinin bastırılması / Grup kutuplaşmasında başlangıç yönü"
    },
    "lessonTitle": "Grup düşünmesinde eleştirinin bastırılması / Grup kutuplaşmasında başlangıç yönü",
    "feedGroupKey": "v57-psikoloji-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-psikoloji-t04-q3",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "Grup düşünmesinde eleştirinin bastırılması",
    "text": "Bir karar grubunda karşı seçenekleri açıkça incelemek, eleştirel değerlendirmeye alan açan bir uygulamadır.",
    "blank": "eleştirel değerlendirmeye alan açan",
    "wrong": [
      "oybirliğini tek doğruluk ölçütü yapan",
      "karar sorumluluğunu dışarıya aktaran",
      "her görüşü kanıttan bağımsız eşit kabul eden"
    ],
    "explanation": "Alternatiflerin incelenmesi uzlaşma baskısının bilgi kaybını azaltmaya yardımcı olabilir.",
    "source": "https://www.apa.org/ed/precollege/topss/lessons/social-psychology.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-04",
      "title": "Grup düşünmesinde eleştirinin bastırılması / Grup kutuplaşmasında başlangıç yönü"
    },
    "lessonTitle": "Grup düşünmesinde eleştirinin bastırılması / Grup kutuplaşmasında başlangıç yönü",
    "feedGroupKey": "v57-psikoloji-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-psikoloji-t04-q4",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "Grup kutuplaşmasında başlangıç yönü",
    "text": "Hafif temkinli bir grubun tartışmadan sonra çok daha temkinli olması grup kutuplaşmasına örnektir.",
    "blank": "grup kutuplaşmasına",
    "wrong": [
      "grup düşünmesine",
      "sosyal kolaylaştırmaya",
      "sosyal kaytarmaya"
    ],
    "explanation": "Başlangıçtaki eğilimin aynı yönde güçlenmesi kutuplaşmanın ayırt edici özelliğidir.",
    "source": "https://dictionary.apa.org/group-polarization",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-04",
      "title": "Grup düşünmesinde eleştirinin bastırılması / Grup kutuplaşmasında başlangıç yönü"
    },
    "lessonTitle": "Grup düşünmesinde eleştirinin bastırılması / Grup kutuplaşmasında başlangıç yönü",
    "feedGroupKey": "v57-psikoloji-konu-08",
    "feedHidden": false,
    "feedCard": {
      "title": "Tartışma görüşü güçlendirdiğinde",
      "intro": "Grup kutuplaşması, tartışma sonrasında başlangıçtaki eğilimin daha uç bir yönde güçlenmesidir.",
      "text": "Bir grubun üyeleri tartışmadan önce bir seçeneğe hafifçe sıcak bakabilir. Tartışma sonrasında aynı seçeneği çok daha güçlü desteklemeleri, başlangıç yönünde grup kutuplaşması örneği olabilir.\n\nKutuplaşma yalnız risk alma yönünde gerçekleşmez. Başlangıçta temkinli bir grup daha temkinli de olabilir; önemli olan önceden var olan eğilimin güçlenmesidir. Bu nedenle her tartışmanın görüşleri ortalamaya yaklaştırdığı varsayılmaz.\n\nKavramı ölçmek için tartışma öncesi ve sonrası yargılar karşılaştırılır. Yalnız grubun son kararına bakmak, değişimin yönünü göstermeye yetmez. Grup kutuplaşması ile karşı görüşlerin bastırıldığı grup düşünmesi ilişkili olabilir; fakat aynı olgunun iki zorunlu adı değildir.",
      "source": "https://dictionary.apa.org/group-polarization",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Grup kutuplaşmasını ölçmek",
        "nodes": [
          "Tartışma öncesi eğilim",
          "Grup içi tartışma",
          "Başlangıç yönünde güçlenme"
        ],
        "note": "Kutuplaşma daha fazla temkin yönünde de görülebilir."
      }
    }
  },
  {
    "key": "v57-psikoloji-t04-q5",
    "author": "lessogro",
    "course": "Psikoloji",
    "topic": "Grup kutuplaşmasında başlangıç yönü",
    "text": "Grup kutuplaşmasını göstermek için yalnız son kararı bilmek yerine tartışma öncesi ve sonrası eğilimleri karşılaştırmak gerekir.",
    "blank": "tartışma öncesi ve sonrası eğilimleri",
    "wrong": [
      "yalnız tartışma sonrasındaki ortalama puanı",
      "yalnız katılımcıların yaş dağılımını",
      "yalnız toplantının ne kadar sürdüğünü"
    ],
    "explanation": "Başlangıç yönü ve değişimin büyüklüğü ancak öncesiyle karşılaştırılarak anlaşılır.",
    "source": "https://dictionary.apa.org/group-polarization",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-psikoloji-04",
      "title": "Grup düşünmesinde eleştirinin bastırılması / Grup kutuplaşmasında başlangıç yönü"
    },
    "lessonTitle": "Grup düşünmesinde eleştirinin bastırılması / Grup kutuplaşmasında başlangıç yönü",
    "feedGroupKey": "v57-psikoloji-konu-08",
    "feedHidden": true
  },
  {
    "key": "v57-sanat-t01-q1",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Aquatintte ton oluşturan yüzey",
    "text": "Aquatintte reçine tanecikleri çevresinde asitle oluşturulan küçük oyuklar, baskıda ton alanları üretmeye yardım eder.",
    "blank": "ton alanları",
    "wrong": [
      "yalnız keskin kontur çizgileri",
      "kâğıtta kabartılmış hacimler",
      "yağlıboya katmanları"
    ],
    "explanation": "Mürekkep tutan küçük oyuklar yüzeysel ton etkileri oluşturur.",
    "source": "https://www.metmuseum.org/essays/the-printed-image-in-the-west-aquatint",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-01",
      "title": "Aquatintte ton oluşturan yüzey / Mezzotintte koyudan açığa çalışma"
    },
    "lessonTitle": "Aquatintte ton oluşturan yüzey / Mezzotintte koyudan açığa çalışma",
    "feedGroupKey": "v57-sanat-konu-01",
    "feedHidden": false,
    "feedCard": {
      "title": "Çizginin yanında ton alanları",
      "intro": "Aquatint, metal plaka üzerindeki küçük oyuklarla baskıda ton alanları oluşturur.",
      "text": "Aquatint, çukur baskı ailesinde ton alanları oluşturmaya elverişli bir tekniktir. Plaka üzerindeki reçine taneciklerinin çevresinin asitle aşındırılması, mürekkebi tutan çok sayıda küçük boşluk yaratır.\n\nBöylece yalnız belirgin sınır çizgileri değil, açık ve koyu yüzey etkileri de basılabilir. Farklı tonlar, kontrollü koruma ve aşındırma işlemleriyle düzenlenir. Sonucun suluboya yıkamalarına benzemesi, kullanılan malzemenin gerçekten suluboya olduğu anlamına gelmez.\n\nBir eser birden fazla baskı tekniğini birlikte kullanabilir. Bu nedenle aquatint ile çizgisel asitli oyma birbirini her zaman dışlamaz. Teknik adını belirlerken görüntünün etkisi kadar plakanın hazırlanma biçimi de önemlidir; benzer görünüşler farklı süreçlerden doğabilir.",
      "source": "https://www.metmuseum.org/essays/the-printed-image-in-the-west-aquatint",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Aquatintte tonun oluşması",
        "nodes": [
          "Reçine tanecikleri",
          "Tanecikler çevresinde aşındırma",
          "Mürekkep tutan küçük oyuklar"
        ],
        "note": "Ton alanları çizgisel oyma ile aynı eserde birleşebilir."
      }
    }
  },
  {
    "key": "v57-sanat-t01-q2",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Aquatintte ton oluşturan yüzey",
    "text": "Aquatint baskının suluboya etkisine benzemesi, tekniğin gerçekten suluboyayla yapıldığını zorunlu olarak göstermez.",
    "blank": "gerçekten suluboyayla yapıldığını",
    "wrong": [
      "ton alanları oluşturabildiğini",
      "benzer görsel etki verebildiğini",
      "görüntünün açık koyu ilişkisi taşıdığını"
    ],
    "explanation": "Görsel benzerlik ile kullanılan üretim yöntemi aynı bilgi değildir.",
    "source": "https://www.metmuseum.org/essays/the-printed-image-in-the-west-aquatint",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-01",
      "title": "Aquatintte ton oluşturan yüzey / Mezzotintte koyudan açığa çalışma"
    },
    "lessonTitle": "Aquatintte ton oluşturan yüzey / Mezzotintte koyudan açığa çalışma",
    "feedGroupKey": "v57-sanat-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-sanat-t01-q3",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Aquatintte ton oluşturan yüzey",
    "text": "Bir baskıda aquatint tonlarıyla çizgisel asitli oymanın birlikte kullanılması, tekniklerin aynı eserde birleşebildiğini gösterir.",
    "blank": "aynı eserde birleşebildiğini",
    "wrong": [
      "aynı baskıda birlikte kullanılamadığını",
      "her zaman tek ve aynı işlem olduğunu",
      "birinin ötekini uygulamadan önce zorunlu sildiğini"
    ],
    "explanation": "Aquatint ve çizgisel oyma bir plaka veya eserde birlikte kullanılabilir.",
    "source": "https://www.metmuseum.org/essays/the-printed-image-in-the-west-aquatint",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-01",
      "title": "Aquatintte ton oluşturan yüzey / Mezzotintte koyudan açığa çalışma"
    },
    "lessonTitle": "Aquatintte ton oluşturan yüzey / Mezzotintte koyudan açığa çalışma",
    "feedGroupKey": "v57-sanat-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-sanat-t01-q4",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Mezzotintte koyudan açığa çalışma",
    "text": "Mezzotintte başlangıçta pürüzlendirilmiş yüzeyin düzleştirilmesi, genellikle baskıda daha açık alan oluşmasını sağlar.",
    "blank": "daha açık alan",
    "wrong": [
      "daha koyu alan",
      "daha kalın boya katmanı",
      "daha derin mürekkep oyuğu"
    ],
    "explanation": "Düzleştirilen alan daha az mürekkep tutar ve daha açık basar.",
    "source": "https://www.metmuseum.org/essays/the-printed-image-in-the-west-mezzotint",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-01",
      "title": "Aquatintte ton oluşturan yüzey / Mezzotintte koyudan açığa çalışma"
    },
    "lessonTitle": "Aquatintte ton oluşturan yüzey / Mezzotintte koyudan açığa çalışma",
    "feedGroupKey": "v57-sanat-konu-02",
    "feedHidden": false,
    "feedCard": {
      "title": "Pürüzü düzleştirerek aydınlatmak",
      "intro": "Mezzotintte pürüzlendirilmiş plaka koyu basar; düzleştirilen bölgeler daha açık ton verir.",
      "text": "Mezzotintte metal plaka önce yoğun biçimde pürüzlendirilir. Bu yüzey mürekkep tutarak koyu bir baskı oluşturabilir. Sanatçı seçili bölgeleri kazıyıp düzleştirerek daha açık tonlara ulaşır ve böylece ışık alanlarını kurar.\n\nBu çalışma mantığı, beyaz kâğıda koyu çizgi eklemekten farklıdır. Açık alan oluşturmak için plakanın mürekkep tutma kapasitesi azaltılır. Tonların yumuşak geçişleri, tekniğin özellikle resimsel etkilerinde öne çıkar.\n\nPlakanın üzerindeki işlemin yönüyle baskıdaki açıklık ilişkisini birlikte düşünmek gerekir. Daha pürüzsüz alan her zaman daha koyu demek değildir. Mezzotintte üretim aşamasını bilmek, görünür sonucun nasıl oluştuğunu açıklamaya yardım eder.",
      "source": "https://www.metmuseum.org/essays/the-printed-image-in-the-west-mezzotint",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Mezzotintte açık ton",
        "nodes": [
          "Pürüzlü plaka koyu basar",
          "Seçili alanlar düzleştirilir",
          "Daha az mürekkep, daha açık ton"
        ],
        "note": "Üretim mantığı koyu zeminden açık alanlar oluşturmaktır."
      }
    }
  },
  {
    "key": "v57-sanat-t01-q5",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Mezzotintte koyudan açığa çalışma",
    "text": "Mezzotintte ışıklı bölge elde etmek için yüzeyi düzleştirmek, mürekkep tutma kapasitesini azaltmakla ilişkilidir.",
    "blank": "mürekkep tutma kapasitesini azaltmakla",
    "wrong": [
      "mürekkep tutma kapasitesini artırmakla",
      "plakanın bütün yüzeyini daha çok pürüzlendirmekle",
      "kâğıdın yalnız arka yüzünü boyamakla"
    ],
    "explanation": "Koyu basan pürüzlü zeminden seçili alanların açılması tonları oluşturur.",
    "source": "https://www.metmuseum.org/essays/the-printed-image-in-the-west-mezzotint",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-01",
      "title": "Aquatintte ton oluşturan yüzey / Mezzotintte koyudan açığa çalışma"
    },
    "lessonTitle": "Aquatintte ton oluşturan yüzey / Mezzotintte koyudan açığa çalışma",
    "feedGroupKey": "v57-sanat-konu-02",
    "feedHidden": true
  },
  {
    "key": "v57-sanat-t02-q1",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Siyanotipte ışığa duyarlı yüzey",
    "text": "Siyanotip, karakteristik mavi görüntüsüyle tanınan fotoğrafik süreçlerden biridir.",
    "blank": "Siyanotip",
    "wrong": [
      "Albümin baskı",
      "Gümüş jelatin baskı",
      "Fotogravür"
    ],
    "explanation": "Siyanotip demir bileşiklerine dayanan bir fotoğrafik süreçtir.",
    "source": "https://www.metmuseum.org/art/collection/search/286656",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-02",
      "title": "Siyanotipte ışığa duyarlı yüzey / Fotogramda kamerasız görüntü"
    },
    "lessonTitle": "Siyanotipte ışığa duyarlı yüzey / Fotogramda kamerasız görüntü",
    "feedGroupKey": "v57-sanat-konu-03",
    "feedHidden": false,
    "feedCard": {
      "title": "Mavi zeminde ışık izi",
      "intro": "Siyanotip, demir tuzlarına dayanan ve mavi görüntülerle tanınan fotoğrafik bir süreçtir.",
      "text": "Siyanotip, ışığa duyarlı demir bileşikleriyle hazırlanan bir yüzeyde görüntü oluşturur. İşlem sonunda ortaya çıkan mavi renk, tekniğin ayırt edici özelliklerinden biridir; yalnız sonradan yapılmış mavi boyama gibi düşünülmez.\n\nAnna Atkins, bitkileri doğrudan duyarlı kâğıdın üzerine yerleştirerek oluşturduğu örneklerle tanınır. Nesnenin ışığı örttüğü alanlarla ışık alan bölgeler farklı sonuç verir. Bu yaklaşım, bilimsel kayıtla görsel düzenlemeyi aynı yaprakta birleştirebilir.\n\nSiyanotip bir süreç adı, fotogram ise kamerasız görüntü oluşturma yöntemiyle ilgili bir addır. Bir görüntü hem siyanotip hem fotogram olabilir. Kavramların birbirini dışlayan seçenekler olması gerekmez; farklı sınıflama ölçütlerine dikkat edilmelidir.",
      "source": "https://www.metmuseum.org/art/collection/search/286656",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Siyanotip görüntüsü",
        "nodes": [
          "Işığa duyarlı demir bileşikleri",
          "Işığa maruz bırakma",
          "Karakteristik mavi görüntü"
        ],
        "note": "Siyanotip süreciyle fotogram yöntemi birlikte kullanılabilir."
      }
    }
  },
  {
    "key": "v57-sanat-t02-q2",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Siyanotipte ışığa duyarlı yüzey",
    "text": "Anna Atkins’in bitkileri duyarlı yüzeye doğrudan yerleştirmesi, ışığın engellenmesiyle görüntü oluşturma yöntemine örnektir.",
    "blank": "ışığın engellenmesiyle",
    "wrong": [
      "kamera merceğinin görüntüyü yansıtmasıyla",
      "negatifin büyütücüyle yansıtılmasıyla",
      "boyanın yüzeye fırçayla sürülmesiyle"
    ],
    "explanation": "Nesnenin ışığı örtmesi, duyarlı yüzeyde farklı pozlanmış alanlar oluşturur.",
    "source": "https://www.metmuseum.org/art/collection/search/286656",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-02",
      "title": "Siyanotipte ışığa duyarlı yüzey / Fotogramda kamerasız görüntü"
    },
    "lessonTitle": "Siyanotipte ışığa duyarlı yüzey / Fotogramda kamerasız görüntü",
    "feedGroupKey": "v57-sanat-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-sanat-t02-q3",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Siyanotipte ışığa duyarlı yüzey",
    "text": "Bir siyanotipin aynı zamanda fotogram olması mümkündür; çünkü süreç adı ile görüntü oluşturma yöntemi farklı ölçütlerdir.",
    "blank": "süreç adı ile görüntü oluşturma yöntemi",
    "wrong": [
      "renk adı ile sanatçı imzası",
      "eser adı ile üretim tarihi",
      "kâğıt boyutu ile baskı sayısı"
    ],
    "explanation": "Siyanotip kimyasal süreci, fotogram kamerasız görüntü yöntemini belirtir.",
    "source": "https://www.metmuseum.org/art/collection/search/286656",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-02",
      "title": "Siyanotipte ışığa duyarlı yüzey / Fotogramda kamerasız görüntü"
    },
    "lessonTitle": "Siyanotipte ışığa duyarlı yüzey / Fotogramda kamerasız görüntü",
    "feedGroupKey": "v57-sanat-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-sanat-t02-q4",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Fotogramda kamerasız görüntü",
    "text": "Kamera kullanmadan nesnelerin ışığa duyarlı yüzeyde bıraktığı izlerle elde edilen fotoğrafik görüntüye fotogram denir.",
    "blank": "fotogram",
    "wrong": [
      "fotogravür",
      "kamera negatifi",
      "dijital fotomontaj"
    ],
    "explanation": "Fotogramda kamera yerine nesne ile duyarlı yüzeyin ışık ilişkisi kullanılır.",
    "source": "https://www.moma.org/collection/terms/photogram",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-02",
      "title": "Siyanotipte ışığa duyarlı yüzey / Fotogramda kamerasız görüntü"
    },
    "lessonTitle": "Siyanotipte ışığa duyarlı yüzey / Fotogramda kamerasız görüntü",
    "feedGroupKey": "v57-sanat-konu-04",
    "feedHidden": false,
    "feedCard": {
      "title": "Kameradan önce ışığa bak",
      "intro": "Fotogram, nesnenin ışığa duyarlı yüzeyle ilişkisi üzerinden kamera kullanmadan görüntü oluşturur.",
      "text": "Fotogram, kamera kullanmadan fotoğrafik görüntü üretmenin bir yoludur. Nesneler genellikle ışığa duyarlı yüzeyin üzerine veya yakınına yerleştirilir; ışığa maruz bırakılan yüzey nesnelerin geçirdiği ve engellediği ışığı kaydeder.\n\nSaydam ve opak nesneler farklı izler oluşturabilir. Dolayısıyla sonuç yalnız nesnenin dış konturuyla sınırlı değildir; ışık geçirgenliği ve yerleşim de görüntüyü etkiler. Fotoğraf makinesinin bulunmaması, ışığa duyarlı malzemenin rolünü ortadan kaldırmaz.\n\nBir fotogramın dijital araçlarla taklit edilebilmesi, her benzer siluetin tarihsel olarak fotogramla yapıldığını göstermez. Üretim süreci, görsel benzerlikten ayrı bir bilgidir. İncelemede teknik kayıtlar ve malzeme özellikleri görüntüyle birlikte değerlendirilir.",
      "source": "https://www.moma.org/collection/terms/photogram",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Kamerasız fotogram",
        "nodes": [
          "Duyarlı yüzeyde nesne",
          "Işığı geçirme veya engelleme",
          "Yüzeyde fotoğrafik iz"
        ],
        "note": "Nesnenin saydamlığı ve konumu görüntüyü etkiler."
      }
    }
  },
  {
    "key": "v57-sanat-t02-q5",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Fotogramda kamerasız görüntü",
    "text": "Fotogramda saydam bir nesnenin opak nesneden farklı iz bırakması, ışık geçirgenliğinin sonucu etkilediğini gösterir.",
    "blank": "ışık geçirgenliğinin",
    "wrong": [
      "yalnız nesnenin dış konturunun",
      "yalnız nesnenin tek renk görünmesinin",
      "yalnız kâğıdın çerçeve ölçüsünün"
    ],
    "explanation": "Nesnenin ilettiği ve engellediği ışık yüzeyin pozlanmasını değiştirir.",
    "source": "https://www.moma.org/collection/terms/photogram",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-02",
      "title": "Siyanotipte ışığa duyarlı yüzey / Fotogramda kamerasız görüntü"
    },
    "lessonTitle": "Siyanotipte ışığa duyarlı yüzey / Fotogramda kamerasız görüntü",
    "feedGroupKey": "v57-sanat-konu-04",
    "feedHidden": true
  },
  {
    "key": "v57-sanat-t03-q1",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Batikte balmumuyla boyaya direnç",
    "text": "Batikte kumaşın belirli alanlarına sürülen balmumu, boyaya karşı direnç oluşturur.",
    "blank": "boyaya karşı direnç",
    "wrong": [
      "boya emilimini artıran açıklık",
      "bütün yüzeyde eşit boya dağılımı",
      "liflerde ağartıcı etki"
    ],
    "explanation": "Balmumuyla kaplanan alanlar boyanın nüfuz etmesine karşı korunur.",
    "source": "https://ich.unesco.org/en/RL/batik-00170",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-03",
      "title": "Batikte balmumuyla boyaya direnç / Tapestride atkıyla kurulan desen"
    },
    "lessonTitle": "Batikte balmumuyla boyaya direnç / Tapestride atkıyla kurulan desen",
    "feedGroupKey": "v57-sanat-konu-05",
    "feedHidden": false,
    "feedCard": {
      "title": "Boya almayan çizgiler",
      "intro": "Batikte kumaş üzerine uygulanan balmumu, seçili bölgelerin boyanmasını engeller.",
      "text": "Batikte desen, kumaşın belirli alanlarına balmumu uygulanarak oluşturulabilir. Balmumu boya geçişine direnç sağlar; kumaş boyandığında korunan alanlarla açık bırakılan alanlar farklı renklerde kalır.\n\nÇok renkli sonuçlar için belirli bölgeler yeniden korunup boyama aşamaları tekrarlanabilir. Böylece desen yalnız fırçayla renk sürme işlemiyle kurulmaz. Boyaya karşı direnç oluşturma, tekniği tanımlayan temel mekanizmadır.\n\nUNESCO’nun Endonezya batik geleneğine ilişkin kaydı, tekniğin toplumsal ve kültürel aktarımına da dikkat çeker. Bir üretim yöntemini bilmek, bütün motiflerin aynı anlama geldiğini göstermez. Malzeme süreci ile motifin kullanıldığı kültürel bağlam ayrı sorularla incelenmelidir.",
      "source": "https://ich.unesco.org/en/RL/batik-00170",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Batikte direnç tekniği",
        "nodes": [
          "Kumaşta balmumu deseni",
          "Boyaya karşı korunan alan",
          "Korunan ve boyanan renk alanları"
        ],
        "note": "Motifin kültürel anlamı teknik süreçten ayrı incelenir."
      }
    }
  },
  {
    "key": "v57-sanat-t03-q2",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Batikte balmumuyla boyaya direnç",
    "text": "Batikte bir alanın balmumuyla korunup kumaşın boyanması, o alanın çevresinden farklı renkte kalmasını sağlayabilir.",
    "blank": "farklı renkte kalmasını",
    "wrong": [
      "çevresiyle zorunlu olarak aynı miktarda boya almasını",
      "korunan bölgenin daha çok boya tutmasını",
      "bütün kumaşın tek renk olmasını"
    ],
    "explanation": "Direnç uygulanan alanın boya alması sınırlanır.",
    "source": "https://ich.unesco.org/en/RL/batik-00170",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-03",
      "title": "Batikte balmumuyla boyaya direnç / Tapestride atkıyla kurulan desen"
    },
    "lessonTitle": "Batikte balmumuyla boyaya direnç / Tapestride atkıyla kurulan desen",
    "feedGroupKey": "v57-sanat-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-sanat-t03-q3",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Batikte balmumuyla boyaya direnç",
    "text": "Bir batik motifinin anlamını belirlemek için yalnız balmumu kullanıldığını bilmek yeterli değildir; kültürel bağlam da incelenmelidir.",
    "blank": "kültürel bağlam",
    "wrong": [
      "yalnız kullanılan boya miktarı",
      "yalnız balmumunun erime süresi",
      "yalnız kumaşın dokuma sıklığı"
    ],
    "explanation": "Üretim tekniği motifin bütün toplumsal anlamlarını tek başına açıklamaz.",
    "source": "https://ich.unesco.org/en/RL/batik-00170",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-03",
      "title": "Batikte balmumuyla boyaya direnç / Tapestride atkıyla kurulan desen"
    },
    "lessonTitle": "Batikte balmumuyla boyaya direnç / Tapestride atkıyla kurulan desen",
    "feedGroupKey": "v57-sanat-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-sanat-t03-q4",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Tapestride atkıyla kurulan desen",
    "text": "Tapestri dokumada desenin renk alanlarını oluşturan iplikler ağırlıklı olarak atkı iplikleridir.",
    "blank": "atkı",
    "wrong": [
      "çözgü",
      "kenar saçağı",
      "nakış ipliği"
    ],
    "explanation": "Renkli atkılar çözgüler arasında ilerleyerek görüntüyü kurar.",
    "source": "https://www.vam.ac.uk/articles/what-is-tapestry",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-03",
      "title": "Batikte balmumuyla boyaya direnç / Tapestride atkıyla kurulan desen"
    },
    "lessonTitle": "Batikte balmumuyla boyaya direnç / Tapestride atkıyla kurulan desen",
    "feedGroupKey": "v57-sanat-konu-06",
    "feedHidden": false,
    "feedCard": {
      "title": "Resmi iplikle örmek",
      "intro": "Tapestri dokumada renkli atkılar, çözgü üzerinde belirli alanlarda ilerleyerek görüntüyü kurar.",
      "text": "Tapestri, renkli atkı ipliklerinin çözgüler arasından geçirilmesiyle desen oluşturulan bir dokuma yöntemidir. Çözgü tezgâhta gerili temel düzeni sağlar; renkli atkılar ise görünür resim veya bezemeyi kurar.\n\nAyırt edici özelliklerden biri, atkıların her zaman bütün genişlik boyunca ilerlememesidir. Belirli renk alanları için seçili çözgü bölümleri arasında gidip gelirler. Böylece yan yana farklı renk blokları dokunabilir; desen üretim sırasında oluşur.\n\nBu yapı, hazır kumaşın üzerine sonradan işlenen nakışla aynı üretim süreci değildir. İki eser benzer görünebilir, fakat ipliklerin birbirine bağlanma biçimi değişebilir. Tekniği tanımlamak için yüzeydeki motif kadar dokuma yapısı da incelenir.",
      "source": "https://www.vam.ac.uk/articles/what-is-tapestry",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "Tapestride renk alanı",
        "nodes": [
          "Tezgâhta gerili çözgüler",
          "Bölgesel renkli atkılar",
          "Dokumayla kurulan desen"
        ],
        "note": "Desen dokuma sırasında oluşur; sonradan nakışla aynı süreç değildir."
      }
    }
  },
  {
    "key": "v57-sanat-t03-q5",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Tapestride atkıyla kurulan desen",
    "text": "Tapestride bazı renkli atkıların yalnız belirli bir bölümde gidip gelmesi, kesintili atkı kullanımıyla ilişkilidir.",
    "blank": "kesintili atkı",
    "wrong": [
      "kesintisiz atkı",
      "sonradan nakış",
      "baskı şablonu"
    ],
    "explanation": "Atkıların bütün dokuma genişliğini katetmemesi yerel renk alanları oluşturur.",
    "source": "https://www.vam.ac.uk/articles/what-is-tapestry",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-03",
      "title": "Batikte balmumuyla boyaya direnç / Tapestride atkıyla kurulan desen"
    },
    "lessonTitle": "Batikte balmumuyla boyaya direnç / Tapestride atkıyla kurulan desen",
    "feedGroupKey": "v57-sanat-konu-06",
    "feedHidden": true
  },
  {
    "key": "v57-sanat-t04-q1",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Grisaille resimde tek renk tonları",
    "text": "Çoğunlukla siyah, beyaz ve gri tonlarıyla kurulan resim yaklaşımına grisaille denir.",
    "blank": "grisaille",
    "wrong": [
      "sfumato",
      "lavis",
      "pointilizm"
    ],
    "explanation": "Grisaille, sınırlı renk ve gri tonlarıyla ilişkilendirilen resim terimidir.",
    "source": "https://www.nationalgallery.org.uk/paintings/rembrandt-the-lamentation-over-the-dead-christ",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-04",
      "title": "Grisaille resimde tek renk tonları / Seramik sgraffitoda alt rengin açılması"
    },
    "lessonTitle": "Grisaille resimde tek renk tonları / Seramik sgraffitoda alt rengin açılması",
    "feedGroupKey": "v57-sanat-konu-07",
    "feedHidden": false,
    "feedCard": {
      "title": "Griyle kurulan hacim",
      "intro": "Grisaille, çoğunlukla siyah, beyaz ve gri tonlarıyla kurulan resim yaklaşımıdır.",
      "text": "Grisaille, çoğunlukla siyah, beyaz ve gri tonlarıyla yapılan resimler için kullanılan bir terimdir. Renk çeşitliliği sınırlanırken açık ve koyu değerlerin ilişkisiyle biçimler ve hacim duygusu kurulabilir.\n\nBu nedenle çok sayıda renk kullanılmaması, eserde ton farkı bulunmadığı anlamına gelmez. Gri bir yüzeyin farklı değerleri, ışık ve gölgeyi güçlü biçimde betimleyebilir. Bazı örneklerde heykel veya rölyef etkisi de amaçlanır.\n\nGrisaille bir eserin tamamında ya da hazırlık aşamasında kullanılabilir; her örneğin işlevi aynı değildir. Bir resmi bu terimle tanımlamak, onun mutlaka fotoğraf olduğunu göstermez. Teknik, kullanılan ton düzeni ve üretim bağlamı üzerinden değerlendirilir.",
      "source": "https://www.nationalgallery.org.uk/paintings/rembrandt-the-lamentation-over-the-dead-christ",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "Grisaille ton düzeni",
        "nodes": [
          "Siyah ve beyaz değerler",
          "Ara gri tonları",
          "Açık koyuyla hacim etkisi"
        ],
        "note": "Sınırlı renk kullanımı, ton farklarının yokluğu anlamına gelmez."
      }
    }
  },
  {
    "key": "v57-sanat-t04-q2",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Grisaille resimde tek renk tonları",
    "text": "Bir grisaille resimde hacim duygusu, çok renk kullanmadan açık ve koyu değer ilişkileriyle kurulabilir.",
    "blank": "açık ve koyu değer ilişkileriyle",
    "wrong": [
      "yalnız renklerin tamamlayıcılığıyla",
      "yalnız renk sıcaklığı karşıtlığıyla",
      "yalnız üç ana rengin karışımıyla"
    ],
    "explanation": "Ton değerleri ışık ve gölgeyi betimleyerek hacim etkisi oluşturabilir.",
    "source": "https://www.nationalgallery.org.uk/paintings/rembrandt-the-lamentation-over-the-dead-christ",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-04",
      "title": "Grisaille resimde tek renk tonları / Seramik sgraffitoda alt rengin açılması"
    },
    "lessonTitle": "Grisaille resimde tek renk tonları / Seramik sgraffitoda alt rengin açılması",
    "feedGroupKey": "v57-sanat-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-sanat-t04-q3",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Grisaille resimde tek renk tonları",
    "text": "Grisaille terimi, bir eserin mutlaka fotoğraf olduğu sonucunu doğurmaz.",
    "blank": "mutlaka fotoğraf olduğu",
    "wrong": [
      "gri tonları kullanabildiği",
      "resimsel bir uygulama olabildiği",
      "ton ilişkileriyle incelenebildiği"
    ],
    "explanation": "Terim renk ve resim yaklaşımını belirtir; fotoğraf üretimini zorunlu kılmaz.",
    "source": "https://www.nationalgallery.org.uk/paintings/rembrandt-the-lamentation-over-the-dead-christ",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-04",
      "title": "Grisaille resimde tek renk tonları / Seramik sgraffitoda alt rengin açılması"
    },
    "lessonTitle": "Grisaille resimde tek renk tonları / Seramik sgraffitoda alt rengin açılması",
    "feedGroupKey": "v57-sanat-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-sanat-t04-q4",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Seramik sgraffitoda alt rengin açılması",
    "text": "Seramik sgraffitoda üst astarın seçili bölümlerinin kazınması, farklı renkteki alt bünyeyi görünür kılar.",
    "blank": "alt bünyeyi",
    "wrong": [
      "altındaki farklı renkli bünyeyi örten yeni sır tabakasını",
      "yalnız pişirme sonrası verniği",
      "yalnız üzerine eklenmiş metal yaprağı"
    ],
    "explanation": "Astarın kaldırılması alttaki seramik rengini desene katar.",
    "source": "https://www.philamuseum.org/objects/38428",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-04",
      "title": "Grisaille resimde tek renk tonları / Seramik sgraffitoda alt rengin açılması"
    },
    "lessonTitle": "Grisaille resimde tek renk tonları / Seramik sgraffitoda alt rengin açılması",
    "feedGroupKey": "v57-sanat-konu-08",
    "feedHidden": false,
    "feedCard": {
      "title": "Kazınan astardan çıkan desen",
      "intro": "Sgraffitoda üstteki astarın kazınması, farklı renkteki alt bünyeyi görünür kılar.",
      "text": "Seramik sgraffito tekniğinde, gövdeyi örten farklı renkli astar tabakası desen oluşturacak biçimde kazınabilir. Alttaki rengin açığa çıkması, çizgi ve yüzeylerde renk karşıtlığı yaratır; desen katman ilişkisiyle oluşur.\n\nBu yöntem yalnız yüzeye boya eklemek değildir; üst tabakanın seçili bölümleri kaldırılır. Bu yüzden katmanların sırası, görünür sonucun anlaşılması için önemlidir. Astarla seramiğin bünyesi aynı katman olarak düşünülmemelidir; görevleri birbirinden ayrılır.\n\nGörüntüdeki her kazıma izi de sgraffito değildir; aşınma veya sonradan hasar bulunabilir. Üretim tekniğini tanımlamak için izin düzeni, malzeme ve tabakalar birlikte incelenir. Kasıtlı bezeme ile sonraki kayıp arasında ayrım yapılır.",
      "source": "https://www.philamuseum.org/objects/38428",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "Seramikte sgraffito",
        "nodes": [
          "Farklı renkli üst astar",
          "Desen boyunca kazıma",
          "Alt bünyenin renginin açılması"
        ],
        "note": "Üretim bezemesi ile sonradan oluşan çizikler ayrılmalıdır."
      }
    }
  },
  {
    "key": "v57-sanat-t04-q5",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Seramik sgraffitoda alt rengin açılması",
    "text": "Seramikte görülen her çizik sgraffito sayılmaz; üretim bezemesiyle sonradan oluşmuş hasar ayrılmalıdır.",
    "blank": "üretim bezemesiyle sonradan oluşmuş hasar",
    "wrong": [
      "astarın inceliğiyle pişirme sıcaklığı",
      "desen şablonuyla desenin tekrar sayısı",
      "renk doygunluğuyla açık koyu derecesi"
    ],
    "explanation": "Teknik tanımlama, izlerin katman ve üretim bağlamındaki düzenine dayanır.",
    "source": "https://www.philamuseum.org/objects/38428",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-sanat-04",
      "title": "Grisaille resimde tek renk tonları / Seramik sgraffitoda alt rengin açılması"
    },
    "lessonTitle": "Grisaille resimde tek renk tonları / Seramik sgraffitoda alt rengin açılması",
    "feedGroupKey": "v57-sanat-konu-08",
    "feedHidden": true
  },
  {
    "key": "v57-felsefe-t01-q1",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Aristoteles’te dört neden",
    "text": "Aristoteles’in dört neden şemasında bir heykelin yapıldığı mermer, maddi neden örneğidir.",
    "blank": "maddi neden",
    "wrong": [
      "ereksel neden",
      "fail neden",
      "biçimsel neden"
    ],
    "explanation": "Maddi neden, nesnenin hangi malzemeden oluştuğunu açıklayan yöndür.",
    "source": "https://plato.stanford.edu/archives/spr2026/entries/aristotle-causality/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-01",
      "title": "Aristoteles’te dört neden / Aristoteles’te olanak ve edim"
    },
    "lessonTitle": "Aristoteles’te dört neden / Aristoteles’te olanak ve edim",
    "feedGroupKey": "v57-felsefe-konu-01",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir nesne için dört soru",
      "intro": "Aristoteles’in nedenleri; malzeme, biçim, meydana getiren etken ve amaç açısından açıklama sunar.",
      "text": "Aristoteles’in dört neden yaklaşımı, bir şeyi açıklarken farklı türde sorular sorar. Bir heykelin hangi maddeden yapıldığı maddi nedenle, düzenlenişi biçimsel nedenle, onu yapan etken fail nedenle ilişkilidir.\n\nHeykelin hangi amaçla yapıldığı ise ereksel neden bakımından değerlendirilir. Buradaki neden sözcüğü yalnız önce gerçekleşen bir olay anlamında kullanılmaz. Yaklaşım, açıklamanın farklı yönlerini sistemleştirmeye çalışır; malzemeyi bilmek tek başına bütün soruları yanıtlamaz.\n\nBir örnekte aynı nesneye ilişkin bu soruların cevapları karıştırılmamalıdır. Mermer, heykelin amacı değildir; heykeltıraş da malzemesi değildir. Dört neden, dört ayrı nesne bulmak değil, açıklamanın türünü belirlemek için kullanılır.",
      "source": "https://plato.stanford.edu/archives/spr2026/entries/aristotle-causality/",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Aristoteles’te açıklama",
        "nodes": [
          "Maddi: Neyden yapılmış?",
          "Biçimsel: Nasıl düzenlenmiş?",
          "Fail ve erek: Kim, ne için?"
        ],
        "note": "Dört neden, açıklamanın farklı sorularını ayırır."
      }
    }
  },
  {
    "key": "v57-felsefe-t01-q2",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Aristoteles’te dört neden",
    "text": "Aristotelesçi açıklamada bir kâsenin su içmek amacıyla yapılması, ereksel neden ile ilişkilidir.",
    "blank": "ereksel neden",
    "wrong": [
      "fail neden",
      "biçimsel neden",
      "maddi neden"
    ],
    "explanation": "Ereksel neden, bir şeyin ne için olduğu sorusuna karşılık verir.",
    "source": "https://plato.stanford.edu/archives/spr2026/entries/aristotle-causality/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-01",
      "title": "Aristoteles’te dört neden / Aristoteles’te olanak ve edim"
    },
    "lessonTitle": "Aristoteles’te dört neden / Aristoteles’te olanak ve edim",
    "feedGroupKey": "v57-felsefe-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-felsefe-t01-q3",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Aristoteles’te dört neden",
    "text": "Bir masanın marangozunu belirtmek ile tahtasını belirtmek, sırasıyla fail neden ve maddi neden hakkında bilgi verir.",
    "blank": "fail neden ve maddi neden",
    "wrong": [
      "ereksel neden ve biçimsel neden",
      "maddi neden ve ereksel neden",
      "biçimsel neden ve fail neden"
    ],
    "explanation": "Marangoz meydana getiren etken, tahta ise kullanılan maddedir.",
    "source": "https://plato.stanford.edu/archives/spr2026/entries/aristotle-causality/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-01",
      "title": "Aristoteles’te dört neden / Aristoteles’te olanak ve edim"
    },
    "lessonTitle": "Aristoteles’te dört neden / Aristoteles’te olanak ve edim",
    "feedGroupKey": "v57-felsefe-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-felsefe-t01-q4",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Aristoteles’te olanak ve edim",
    "text": "Aristoteles’te bir yetiye sahip olmakla onu fiilen kullanmak arasındaki ayrım, olanak ve edim kavramlarıyla açıklanır.",
    "blank": "olanak ve edim",
    "wrong": [
      "töz ve ilinek",
      "özne ve yüklem",
      "doğruluk ve tutarlılık"
    ],
    "explanation": "Olanak kapasiteyi, edim onun gerçekleşmiş etkinliğini ayırt eder.",
    "source": "https://plato.stanford.edu/entries/aristotle-metaphysics/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-01",
      "title": "Aristoteles’te dört neden / Aristoteles’te olanak ve edim"
    },
    "lessonTitle": "Aristoteles’te dört neden / Aristoteles’te olanak ve edim",
    "feedGroupKey": "v57-felsefe-konu-02",
    "feedHidden": false,
    "feedCard": {
      "title": "Olabilen ile gerçekleşen",
      "intro": "Olanak ve edim ayrımı, bir kapasiteyle onun gerçekleşmiş durumunu ayırt eder.",
      "text": "Aristoteles’te olanak ve edim ayrımı, değişimi anlamak için kullanılan kavramlardandır. Bir kapasiteye sahip olmak ile o kapasiteyi fiilen gerçekleştirmek aynı durum değildir; ayrım bu ilişkiye odaklanır.\n\nÖrneğin belli koşullarda filizlenebilecek bir tohumla büyümüş bitki aynı gelişim aşamasında değildir. Olanak, bir şeyin her koşulda ve zorunlu olarak gerçekleşeceği anlamına gelmez; uygun koşulların ve engellerin değerlendirilmesi gerekir.\n\nBu kavramları sırf hayal edilebilen her şeyle eşitlemek de doğru olmaz. Sözü edilen kapasite, ilgili varlığın özelliklerine dayanır. Sorularda henüz gerçekleşmemiş yetkinlik ile fiilen etkin durum ayrı belirlenir; iki durumun ilişkisi değişimin açıklanmasına katkı sağlar.",
      "source": "https://plato.stanford.edu/entries/aristotle-metaphysics/",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ],
      "diagram": {
        "kind": "flow",
        "title": "Olanaktan edime",
        "nodes": [
          "Varlıkta kapasite",
          "Uygun gerçekleşme koşulları",
          "Kapasitenin fiilî etkinliği"
        ],
        "note": "Olanak, koşullardan bağımsız gerçekleşme garantisi değildir."
      }
    }
  },
  {
    "key": "v57-felsefe-t01-q5",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Aristoteles’te olanak ve edim",
    "text": "Bir tohumun filizlenme olanağı bulunması, uygun koşullar olmasa da mutlaka filizleneceğini gerektirmez.",
    "blank": "mutlaka filizleneceğini",
    "wrong": [
      "bir kapasite taşıdığını",
      "koşulların incelenebileceğini",
      "henüz gelişimin tamamlanmadığını"
    ],
    "explanation": "Olanak, gerçekleşme garantisi değildir; koşullar ve engeller önem taşır.",
    "source": "https://plato.stanford.edu/entries/aristotle-metaphysics/",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-01",
      "title": "Aristoteles’te dört neden / Aristoteles’te olanak ve edim"
    },
    "lessonTitle": "Aristoteles’te dört neden / Aristoteles’te olanak ve edim",
    "feedGroupKey": "v57-felsefe-konu-02",
    "feedHidden": true
  },
  {
    "key": "v57-felsefe-t02-q1",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Epiktetos’ta denetim ayrımı",
    "text": "Epiktetos’un denetim ayrımında kişinin kendi yargı ve seçimleri, kendisine bağlı olanlar arasında değerlendirilir.",
    "blank": "kendi yargı ve seçimleri",
    "wrong": [
      "başkalarının bütün düşünceleri",
      "hava koşullarının tamamı",
      "şöhretinin kesin düzeyi"
    ],
    "explanation": "El Kitabı’nın başlangıcı, kendi eylemlerimizle bize bütünüyle bağlı olmayanları ayırır.",
    "source": "https://classics.mit.edu/Epictetus/epicench.html",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-02",
      "title": "Epiktetos’ta denetim ayrımı / Epikür’de haz ve ölçülü seçim"
    },
    "lessonTitle": "Epiktetos’ta denetim ayrımı / Epikür’de haz ve ölçülü seçim",
    "feedGroupKey": "v57-felsefe-konu-03",
    "feedHidden": false,
    "feedCard": {
      "title": "Eylemim ile dış sonuç",
      "intro": "Epiktetos, bize bağlı yargı ve seçimlerle bütünüyle bize bağlı olmayan dış durumları ayırır.",
      "text": "Epiktetos’un El Kitabı, bazı şeylerin bize bağlı, bazılarının ise bize bağlı olmadığını söyleyen bir ayrımla başlar. Yargılarımız ve seçimlerimizle dış dünyadaki sonuçları aynı denetim düzeyinde değerlendirmez.\n\nBir konuşmaya özenle hazırlanmak ile herkesin beğenisini kesin olarak sağlamak farklıdır. Başkalarının tepkisi bütünüyle konuşmacının yönetiminde değildir. Bu ayrım, çabanın yöneltileceği alanı düşünmeye yarar; dış dünyanın hiç bulunmadığı iddiası değildir.\n\nStoacı yaklaşımı yalnız hareketsizlik veya her olaya kayıtsız kalmak biçiminde özetlemek eksik olur. Verilen durumda nasıl yargıda bulunulacağı ve nasıl davranılacağı önem taşır. Kavram, tarihsel bir etik görüş olarak kendi gerekçeleriyle değerlendirilir.",
      "source": "https://classics.mit.edu/Epictetus/epicench.html",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Epiktetos’un ayrımı",
        "nodes": [
          "Kendi yargı ve seçimlerimiz",
          "Bütünüyle yönetemediğimiz sonuçlar",
          "Çabayı yöneltilecek alanı ayırmak"
        ],
        "note": "Başkalarının bütün tepkileri kendi denetimimizde değildir."
      }
    }
  },
  {
    "key": "v57-felsefe-t02-q2",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Epiktetos’ta denetim ayrımı",
    "text": "Bir sunuma hazırlanıp herkesin beğenisini garanti edememek, çaba ile dış sonucun aynı denetim düzeyinde olmadığını gösterir.",
    "blank": "aynı denetim düzeyinde olmadığını",
    "wrong": [
      "dış sonuçların yalnız niyetle belirlendiğini",
      "başkalarının yargısının zorunlu yönetilebildiğini",
      "çabayla sonucun her durumda özdeş olduğunu"
    ],
    "explanation": "Kişinin kendi hazırlığı ile başkalarının değerlendirmesi farklı biçimde denetlenebilir.",
    "source": "https://classics.mit.edu/Epictetus/epicench.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-02",
      "title": "Epiktetos’ta denetim ayrımı / Epikür’de haz ve ölçülü seçim"
    },
    "lessonTitle": "Epiktetos’ta denetim ayrımı / Epikür’de haz ve ölçülü seçim",
    "feedGroupKey": "v57-felsefe-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-felsefe-t02-q3",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Epiktetos’ta denetim ayrımı",
    "text": "Epiktetos’un dış sonuçları bütünüyle bize bağlı saymaması, kişinin nasıl davranacağını önemsemediği sonucunu doğurmaz.",
    "blank": "nasıl davranacağını önemsemediği",
    "wrong": [
      "yargıları ayırt ettiği",
      "seçime önem verdiği",
      "dış sonuçlarla eylemi ayırdığı"
    ],
    "explanation": "Stoacı ayrım, kendi yargı ve eylemlerine yönelik sorumluluğu öne çıkarır.",
    "source": "https://classics.mit.edu/Epictetus/epicench.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-02",
      "title": "Epiktetos’ta denetim ayrımı / Epikür’de haz ve ölçülü seçim"
    },
    "lessonTitle": "Epiktetos’ta denetim ayrımı / Epikür’de haz ve ölçülü seçim",
    "feedGroupKey": "v57-felsefe-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-felsefe-t02-q4",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Epikür’de haz ve ölçülü seçim",
    "text": "Epikür’e göre daha büyük sıkıntı doğuracak kısa bir hazdan kaçınılabilmesi, sonuçları tartan seçimin önemini gösterir.",
    "blank": "sonuçları tartan seçimin",
    "wrong": [
      "anlık hazzı tek başına ölçüt saymanın",
      "sonuçlardan bağımsız haz seçiminin",
      "bütün hazları eşit saymanın"
    ],
    "explanation": "Epikür haz ve acıyı sonraki etkileriyle değerlendirmeyi savunur.",
    "source": "https://classics.mit.edu/Epicurus/menoec.html",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-02",
      "title": "Epiktetos’ta denetim ayrımı / Epikür’de haz ve ölçülü seçim"
    },
    "lessonTitle": "Epiktetos’ta denetim ayrımı / Epikür’de haz ve ölçülü seçim",
    "feedGroupKey": "v57-felsefe-konu-04",
    "feedHidden": false,
    "feedCard": {
      "title": "Her haz seçilmek zorunda mı?",
      "intro": "Epikür, hazları ve acıları sonuçlarına göre değerlendirir; her anlık haz otomatik olarak seçilmez.",
      "text": "Epikür’ün haz anlayışı, kesintisiz aşırılık arayışı olarak özetlenemez. Menoikeus’a Mektup’ta haz ve acının değerlendirilmesi, seçimlerin sonraki sonuçlarını da dikkate alan bir düşünmeyle ilişkilidir; anlık etki tek ölçüt değildir.\n\nKısa süreli bir haz daha büyük sıkıntıya yol açabilir; bazı güçlükler ise daha iyi bir duruma ulaşmak için katlanılabilir görülür. Bu nedenle her haz seçilmez, her acı da her koşulda kaçınılacak sayılmaz. Ölçülü değerlendirme önemlidir.\n\nArzuların niteliği ve gereksiz kaygılardan kurtulma düşüncesi bu yaklaşımda yer tutar. Bir soruda Epikür adına sınırsız tüketimi zorunlu gören bir yargı verilmişse görüşün gerekçeleriyle karşılaştırılmalıdır.",
      "source": "https://classics.mit.edu/Epicurus/menoec.html",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Epikür’de seçim",
        "nodes": [
          "Haz ve acıyı tanımak",
          "Sonraki etkileri değerlendirmek",
          "Ölçülü tercih yapmak"
        ],
        "note": "Her anlık haz otomatik olarak seçilmek zorunda değildir."
      }
    }
  },
  {
    "key": "v57-felsefe-t02-q5",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Epikür’de haz ve ölçülü seçim",
    "text": "Epikür’ün bazı acılara daha iyi bir sonuç için katlanılabileceğini söylemesi, anlık hazzı tek ölçüt saymadığını gösterir.",
    "blank": "anlık hazzı tek ölçüt saymadığını",
    "wrong": [
      "en yoğun hazzı her durumda seçtiğini",
      "bütün hazları aynı değerde gördüğünü",
      "seçimleri sonraki sonuçlardan bağımsız yaptığını"
    ],
    "explanation": "Seçimde süre ve sonuç dikkate alındığından anlık haz otomatik tercih değildir.",
    "source": "https://classics.mit.edu/Epicurus/menoec.html",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-02",
      "title": "Epiktetos’ta denetim ayrımı / Epikür’de haz ve ölçülü seçim"
    },
    "lessonTitle": "Epiktetos’ta denetim ayrımı / Epikür’de haz ve ölçülü seçim",
    "feedGroupKey": "v57-felsefe-konu-04",
    "feedHidden": true
  },
  {
    "key": "v57-felsefe-t03-q1",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Analitik ve sentetik yargı ayrımı",
    "text": "Kant’ın ayrımında yüklemin özne kavramında içerildiği yargı analitik yargı olarak adlandırılır.",
    "blank": "analitik yargı",
    "wrong": [
      "sentetik yargı",
      "çelişik yargı",
      "tekil gözlem yargısı"
    ],
    "explanation": "Analitik yargı özne kavramında içerileni açımlar.",
    "source": "https://plato.stanford.edu/entries/analytic-synthetic/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-03",
      "title": "Analitik ve sentetik yargı ayrımı / A priori ve a posteriori gerekçelendirme"
    },
    "lessonTitle": "Analitik ve sentetik yargı ayrımı / A priori ve a posteriori gerekçelendirme",
    "feedGroupKey": "v57-felsefe-konu-05",
    "feedHidden": false,
    "feedCard": {
      "title": "Anlamdan mı, yeni bilgiden mi?",
      "intro": "Kant’ın ayrımında analitik yargı kavramı açımlar; sentetik yargı ona yeni içerik ekler.",
      "text": "Kant’ın kullandığı ayrımda analitik yargı, yüklemin özne kavramında içerildiği bir açıklama olarak düşünülür. Sentetik yargıda ise özne kavramına onu yalnız çözümleyerek çıkaramayacağımız bir içerik eklenir.\n\n“Bütün üçgenler üç kenarlıdır” örneği, üçgen kavramını açıklayan analitik yargı olarak ele alınabilir. “Bu masanın ağırlığı on kilogramdır” yargısında ise masanın kavramı tek başına belirli ağırlığı vermez; ek bilgi gerekir.\n\nBu ayrım, bir cümlenin güzel veya yararlı bulunmasıyla ilgili değildir. Ayrıca felsefe tarihinde sınırları tartışılmıştır. Soruda önce verilen yaklaşımın ölçütü uygulanır; yargının analitik olması onu yalnız kolay ezberlenen bir cümle anlamına getirmez.",
      "source": "https://plato.stanford.edu/entries/analytic-synthetic/",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Analitik ve sentetik",
        "nodes": [
          "Analitik: Kavramı açımlar",
          "Sentetik: Yeni içerik ekler",
          "Yargının içeriğini incelemek"
        ],
        "note": "Ayrım felsefe tarihinde tartışılmıştır."
      }
    }
  },
  {
    "key": "v57-felsefe-t03-q2",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Analitik ve sentetik yargı ayrımı",
    "text": "“Bütün üçgenler üç kenarlıdır” yargısı, üçgen kavramını açımladığı için analitik örnek olarak verilebilir.",
    "blank": "kavramını açımladığı",
    "wrong": [
      "üçgenlerin tek tek ölçülmesine dayandığı",
      "belirli bir üçgenin rengini bildirdiği",
      "üçgen kavramına rastlantısal özellik eklediği"
    ],
    "explanation": "Üç kenarlılık üçgen kavramının tanımsal içeriğidir.",
    "source": "https://plato.stanford.edu/entries/analytic-synthetic/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-03",
      "title": "Analitik ve sentetik yargı ayrımı / A priori ve a posteriori gerekçelendirme"
    },
    "lessonTitle": "Analitik ve sentetik yargı ayrımı / A priori ve a posteriori gerekçelendirme",
    "feedGroupKey": "v57-felsefe-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-felsefe-t03-q3",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Analitik ve sentetik yargı ayrımı",
    "text": "Belirli bir masanın on kilogram olduğunu söylemek, masa kavramını çözümlemekle bulunamayan ek içerik sunduğundan sentetik yargı örneğidir.",
    "blank": "sentetik yargı",
    "wrong": [
      "analitik yargı",
      "tanımsal özdeşlik",
      "kavramsal açımlama"
    ],
    "explanation": "Belirli ağırlık, masa olma kavramının içinde zorunlu olarak bulunmaz.",
    "source": "https://plato.stanford.edu/entries/analytic-synthetic/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-03",
      "title": "Analitik ve sentetik yargı ayrımı / A priori ve a posteriori gerekçelendirme"
    },
    "lessonTitle": "Analitik ve sentetik yargı ayrımı / A priori ve a posteriori gerekçelendirme",
    "feedGroupKey": "v57-felsefe-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-felsefe-t03-q4",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "A priori ve a posteriori gerekçelendirme",
    "text": "Bir yargının gerekçesinin deneysel gözleme dayanması a posteriori gerekçelendirmeyle ilişkilidir.",
    "blank": "a posteriori",
    "wrong": [
      "a priori",
      "analitik",
      "zorunlu"
    ],
    "explanation": "A posteriori, gerekçelendirmede deneyimin rolünü belirtir.",
    "source": "https://plato.stanford.edu/entries/apriori/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-03",
      "title": "Analitik ve sentetik yargı ayrımı / A priori ve a posteriori gerekçelendirme"
    },
    "lessonTitle": "Analitik ve sentetik yargı ayrımı / A priori ve a posteriori gerekçelendirme",
    "feedGroupKey": "v57-felsefe-konu-06",
    "feedHidden": false,
    "feedCard": {
      "title": "Gerekçenin deneyimle ilişkisi",
      "intro": "A priori ve a posteriori ayrımı, bilginin gerekçelendirilmesinde deneyimin rolünü sorgular.",
      "text": "A priori ve a posteriori ayrımı, bir yargının nasıl gerekçelendirildiğiyle ilgilidir. A posteriori gerekçe deneyime dayanırken a priori gerekçe, ilgili doğruluğu savunmak için deneysel gözleme ihtiyaç duymayan biçimde düşünülür.\n\nBir sözcüğü ilk kez deneyim yoluyla öğrenmiş olmak, o sözcükle kurulan her yargının gerekçesini otomatik olarak deneysel yapmaz. Kavramı edinmenin tarihi ile yargıyı doğrulamanın dayanağı farklı sorulardır; öğrenme sırası belirleyici ölçüt değildir.\n\nAnalitik ve sentetik ayrımıyla bu ayrım bağlantılı olsa da anlamları aynı değildir. Kant’ın sentetik a priori tartışması bu farkın önemini gösterir. Sorularda yargının içeriği ile gerekçelendirme türü ayrı değerlendirilmelidir.",
      "source": "https://plato.stanford.edu/entries/apriori/",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT"
      ],
      "diagram": {
        "kind": "compare",
        "title": "Gerekçenin deneyimle ilişkisi",
        "nodes": [
          "A priori: Deneyimden bağımsız gerekçe",
          "A posteriori: Deneyime dayalı gerekçe",
          "Gerekçelendirme türünü ayırmak"
        ],
        "note": "Kavramı öğrenmenin tarihi, yargının gerekçesiyle aynı soru değildir."
      }
    }
  },
  {
    "key": "v57-felsefe-t03-q5",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "A priori ve a posteriori gerekçelendirme",
    "text": "A priori ile a posteriori ayrımında belirleyici olan, sözcüğün ilk öğrenildiği tarih değil yargının gerekçesinin deneyime dayanıp dayanmadığıdır.",
    "blank": "yargının gerekçesinin deneyime dayanıp dayanmadığıdır",
    "wrong": [
      "sözcüğün ilk kez hangi yaşta öğrenildiğidir",
      "sözcüğü öğrenirken hangi dilin kullanıldığıdır",
      "kavramın ilk öğrenildiği tarihsel dönemdir"
    ],
    "explanation": "Kavram edinimi ile belirli yargıyı doğrulamanın dayanağı birbirinden ayrılır.",
    "source": "https://plato.stanford.edu/entries/apriori/",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-03",
      "title": "Analitik ve sentetik yargı ayrımı / A priori ve a posteriori gerekçelendirme"
    },
    "lessonTitle": "Analitik ve sentetik yargı ayrımı / A priori ve a posteriori gerekçelendirme",
    "feedGroupKey": "v57-felsefe-konu-06",
    "feedHidden": true
  },
  {
    "key": "v57-felsefe-t04-q1",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Wittgenstein’da dil oyunları",
    "text": "Wittgenstein’ın sonraki dönemindeki dil oyunları yaklaşımı, sözlerin kullanım içindeki işlevine dikkat çeker.",
    "blank": "kullanım içindeki işlevine",
    "wrong": [
      "değişmez tek nesneye gönderimine",
      "yalnız sözlükteki sırasına",
      "kullanımdan bağımsız özüne"
    ],
    "explanation": "Dil oyunları sözlerin farklı etkinliklerde nasıl kullanıldığını araştırır.",
    "source": "https://plato.stanford.edu/entries/wittgenstein/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-04",
      "title": "Wittgenstein’da dil oyunları / Hermeneutikte parça ve bütün ilişkisi"
    },
    "lessonTitle": "Wittgenstein’da dil oyunları / Hermeneutikte parça ve bütün ilişkisi",
    "feedGroupKey": "v57-felsefe-konu-07",
    "feedHidden": false,
    "feedCard": {
      "title": "Sözcüğün yaptığı işe bakmak",
      "intro": "Dil oyunları, sözlerin kuralları ve kullanım bağlamları içinde farklı işler görebildiğini vurgular.",
      "text": "Wittgenstein’ın sonraki döneminde dil oyunları, dilin farklı etkinlikler içindeki kullanımına dikkat çeker. Emir vermek, soru sormak, bir öykü anlatmak ve teşekkür etmek aynı işlevi yerine getirmez; sözler farklı işler yapar.\n\nBu yaklaşımda bir sözcüğün anlamını araştırırken onun kullanımına bakmak önemlidir. Aynı söz, farklı kuralları ve beklentileri bulunan etkinliklerde başka roller üstlenebilir. Tek bir nesneyi adlandırmak, bütün dil biçimlerinin açıklaması değildir.\n\nDil oyunu ifadesi, dilin kuralsız veya yalnız eğlenceli olduğu anlamına gelmez. Kurallar, ortak etkinlik ve yaşam biçimleriyle bağlantılıdır. Soruda sözün hangi bağlamda hangi işi yaptığı incelenir; yalnız sözlük karşılığıyla yetinilmez.",
      "source": "https://plato.stanford.edu/entries/wittgenstein/",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ],
      "diagram": {
        "kind": "steps",
        "title": "Dil oyununa bakmak",
        "nodes": [
          "Ortak etkinlik",
          "Kullanımın kuralları",
          "Sözün bağlamdaki işi"
        ],
        "note": "Emir, soru ve teşekkür aynı dil işlevini yerine getirmez."
      }
    }
  },
  {
    "key": "v57-felsefe-t04-q2",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Wittgenstein’da dil oyunları",
    "text": "Aynı sözün emir vermede ve bir oyunun hamlesini bildirmede farklı roller taşıması, anlamı incelerken bağlamın önemini gösterir.",
    "blank": "bağlamın önemini",
    "wrong": [
      "bütün kullanımların aynı kuralı taşıdığını",
      "her sözün tek bir adlandırma yaptığını",
      "anlamın etkinlikten bağımsız olduğunu"
    ],
    "explanation": "Dil oyunlarında sözün etkinlik içindeki kullanımı ve kurallar önemlidir.",
    "source": "https://plato.stanford.edu/entries/wittgenstein/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-04",
      "title": "Wittgenstein’da dil oyunları / Hermeneutikte parça ve bütün ilişkisi"
    },
    "lessonTitle": "Wittgenstein’da dil oyunları / Hermeneutikte parça ve bütün ilişkisi",
    "feedGroupKey": "v57-felsefe-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-felsefe-t04-q3",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Wittgenstein’da dil oyunları",
    "text": "Dil oyunu terimi, bütün dil kullanımının yalnız eğlence amacı taşıdığı anlamına gelmez.",
    "blank": "yalnız eğlence amacı taşıdığı",
    "wrong": [
      "kurallarla ilişkili olabildiği",
      "ortak etkinlikte yer alabildiği",
      "farklı işlevler taşıyabildiği"
    ],
    "explanation": "Terim oyun benzetmesiyle dilin kullanım çeşitliliğini anlatır; bütün konuşmaların eğlence olduğu savı değildir.",
    "source": "https://plato.stanford.edu/entries/wittgenstein/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-04",
      "title": "Wittgenstein’da dil oyunları / Hermeneutikte parça ve bütün ilişkisi"
    },
    "lessonTitle": "Wittgenstein’da dil oyunları / Hermeneutikte parça ve bütün ilişkisi",
    "feedGroupKey": "v57-felsefe-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-felsefe-t04-q4",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Hermeneutikte parça ve bütün ilişkisi",
    "text": "Bir cümleyi bütün metinle, bütün metni de cümlelerle birlikte yorumlama ilişkisine hermeneutik döngü denir.",
    "blank": "hermeneutik döngü",
    "wrong": [
      "kısır döngü",
      "tümdengelim",
      "analitik çözümleme"
    ],
    "explanation": "Hermeneutik döngü, parça ve bütünün karşılıklı anlaşılma ilişkisini ifade eder.",
    "source": "https://plato.stanford.edu/entries/hermeneutics/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-04",
      "title": "Wittgenstein’da dil oyunları / Hermeneutikte parça ve bütün ilişkisi"
    },
    "lessonTitle": "Wittgenstein’da dil oyunları / Hermeneutikte parça ve bütün ilişkisi",
    "feedGroupKey": "v57-felsefe-konu-08",
    "feedHidden": false,
    "feedCard": {
      "title": "Cümle metni, metin cümleyi açıklar",
      "intro": "Hermeneutik döngü, parçanın bütünle ve bütünün parçalarla birlikte anlaşılması ilişkisini anlatır.",
      "text": "Bir metindeki cümlenin anlamını bütün metin ışığında, bütün metni de cümleleri inceleyerek anlarız. Hermeneutik döngü, parça ve bütün arasındaki bu karşılıklı yorum ilişkisini anlatmak için kullanılır.\n\nİlk okuma, bütün hakkında geçici bir beklenti oluşturabilir. Ayrıntılar incelendikçe bu beklenti değişebilir; yeni bütün anlayışı da parçaların yeniden yorumlanmasına yol açar. Bu nedenle yorumda düzeltme ve yeniden okuma önemli bir yer tutar.\n\nDöngü sözcüğü burada her yorumun otomatik olarak kısır ve değersiz olduğu anlamına gelmez. Öte yandan metinden bütünüyle bağımsız her yorum da eşit derecede desteklenmiş sayılmaz. Yorumun dayanakları parçalarla bağlam arasındaki ilişki üzerinden gösterilir.",
      "source": "https://plato.stanford.edu/entries/hermeneutics/",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT"
      ],
      "diagram": {
        "kind": "flow",
        "title": "Hermeneutik döngü",
        "nodes": [
          "Bütün hakkında ilk yorum",
          "Parçaların bağlamla incelenmesi",
          "Bütün yorumunun gözden geçirilmesi"
        ],
        "note": "Parça ve bütün birbirinin anlaşılmasına katkı sağlar."
      }
    }
  },
  {
    "key": "v57-felsefe-t04-q5",
    "author": "lessogro",
    "course": "Felsefe",
    "topic": "Hermeneutikte parça ve bütün ilişkisi",
    "text": "Metnin ayrıntıları ilk bütün yorumunu değiştirdiğinde yeniden okuma yapılması, yorumun gözden geçirilebilir olduğunu gösterir.",
    "blank": "yorumun gözden geçirilebilir olduğunu",
    "wrong": [
      "ilk yorumun ayrıntılardan etkilenmemesi gerektiğini",
      "yalnız bütünün parçaları değiştirebildiğini",
      "parçaların bağlamdan bağımsız anlaşılacağını"
    ],
    "explanation": "Parça ve bütün arasındaki ilişki yeni ayrıntılarla başlangıç yorumunun düzeltilmesine imkân verir.",
    "source": "https://plato.stanford.edu/entries/hermeneutics/",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v57-felsefe-04",
      "title": "Wittgenstein’da dil oyunları / Hermeneutikte parça ve bütün ilişkisi"
    },
    "lessonTitle": "Wittgenstein’da dil oyunları / Hermeneutikte parça ve bütün ilişkisi",
    "feedGroupKey": "v57-felsefe-konu-08",
    "feedHidden": true
  },
  {
    "key": "v57-ingilizce-t01-q1",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Dolaylı anlatımda zaman geriye kaydırma",
    "text": "Use tense backshift to report “I am repairing the lamp”: Ada said that she was repairing the lamp.",
    "blank": "was",
    "wrong": [
      "is",
      "has",
      "does"
    ],
    "explanation": "Backshift istendiğinde am repairing, was repairing biçimine dönüşür.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/reported-speech-statements",
    "language": "en",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-01",
      "title": "Dolaylı anlatımda zaman geriye kaydırma / Dolaylı sorularda sözcük sırası"
    },
    "lessonTitle": "Dolaylı anlatımda zaman geriye kaydırma / Dolaylı sorularda sözcük sırası",
    "feedGroupKey": "v57-ingilizce-konu-01",
    "feedHidden": false,
    "feedCard": {
      "title": "B1/B2 · Sözü daha sonra aktarmak",
      "intro": "Dolaylı anlatımda backshift uygulanıyorsa zaman biçimleri ve bağlama bağlı sözcükler birlikte değerlendirilir.",
      "text": "Dolaylı anlatım, birinin söylediğini başka bir konuşma içinde aktarmaya yarar. Geçmiş bir aktarma fiilinden sonra backshift uygulandığında present simple, past simple biçimine; present continuous ise past continuous biçimine kayabilir.\n\nBu dönüşüm her bağlamda zorunlu değildir. Bilgi hâlâ geçerliyse zaman aynı kalabilir. Bu nedenle bir soruda geriye kaydırmanın özellikle istendiği veya bağlamın bunu gerektirdiği açık olmalıdır; tek bir ezber bütün örneklere uygulanmaz.\n\nZamirler, yer ve zaman ifadeleri de anlatanın konumuna göre değerlendirilir. Amaç sözcükleri mekanik değiştirmek değil, kimin neyi hangi zamanda söylediğini tutarlı biçimde aktarmaktır. B1/B2 düzeyinde önce bağlam okunur.",
      "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/reported-speech-statements",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "B1/B2 · Backshift",
        "nodes": [
          "am repairing → was repairing",
          "have finished → had finished",
          "will collect → would collect"
        ],
        "note": "Geriye kaydırma her bağlamda zorunlu değildir."
      }
    }
  },
  {
    "key": "v57-ingilizce-t01-q2",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Dolaylı anlatımda zaman geriye kaydırma",
    "text": "Use tense backshift to report “We have finished the model”: They said that they had finished the model.",
    "blank": "had",
    "wrong": [
      "have",
      "are",
      "do"
    ],
    "explanation": "Present perfect, backshift uygulandığında past perfect olur; yardımcı fiil had kullanılır.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/reported-speech-statements",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-01",
      "title": "Dolaylı anlatımda zaman geriye kaydırma / Dolaylı sorularda sözcük sırası"
    },
    "lessonTitle": "Dolaylı anlatımda zaman geriye kaydırma / Dolaylı sorularda sözcük sırası",
    "feedGroupKey": "v57-ingilizce-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-ingilizce-t01-q3",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Dolaylı anlatımda zaman geriye kaydırma",
    "text": "Use tense backshift to report “I will collect the parcel”: Bora said that he would collect the parcel.",
    "blank": "would",
    "wrong": [
      "will",
      "does",
      "has"
    ],
    "explanation": "Will, geriye kaydırılan dolaylı anlatımda would biçimini alır.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/reported-speech-statements",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-01",
      "title": "Dolaylı anlatımda zaman geriye kaydırma / Dolaylı sorularda sözcük sırası"
    },
    "lessonTitle": "Dolaylı anlatımda zaman geriye kaydırma / Dolaylı sorularda sözcük sırası",
    "feedGroupKey": "v57-ingilizce-konu-01",
    "feedHidden": true
  },
  {
    "key": "v57-ingilizce-t01-q4",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Dolaylı sorularda sözcük sırası",
    "text": "In a reported question, use statement word order: She asked where the studio was.",
    "blank": "the studio was",
    "wrong": [
      "was the studio",
      "did the studio be",
      "the studio did be"
    ],
    "explanation": "Dolaylı soru bölümünde özne fiilden önce gelir; doğrudan soru devrikliği kullanılmaz.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/reported-speech-questions",
    "language": "en",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-01",
      "title": "Dolaylı anlatımda zaman geriye kaydırma / Dolaylı sorularda sözcük sırası"
    },
    "lessonTitle": "Dolaylı anlatımda zaman geriye kaydırma / Dolaylı sorularda sözcük sırası",
    "feedGroupKey": "v57-ingilizce-konu-02",
    "feedHidden": false,
    "feedCard": {
      "title": "B1/B2 · Soru artık cümlenin içinde",
      "intro": "Dolaylı soruda, doğrudan sorudaki yardımcı fiil devrikliği yerine bildirme cümlesi sırası kullanılır.",
      "text": "Doğrudan bir soru dolaylı biçimde aktarıldığında, aktarılan bölümde bildirme cümlesi sırası kullanılır. “Where is the studio?” sorusu uygun geçmiş bağlamda “She asked where the studio was” biçiminde aktarılabilir.\n\nEvet veya hayırla cevaplanabilen sorular için if veya whether kullanılabilir. Soru sözcüğü bulunan yapılarda ise where, why veya when gibi sözcükler korunur. Doğrudan sorudaki do veya does yardımcıları otomatik olarak taşınmaz.\n\nDolaylı soru, geçmiş zamanla sınırlı bir yöntem değildir; aktarma bağlamı ayrıca belirlenir. B1/B2 çözümlemesinde önce soru türü, sonra özne ve fiilin sırası kontrol edilir. Zamir ve zaman değişiklikleri bu yapısal sıradan ayrı değerlendirilir.",
      "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/reported-speech-questions",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "steps",
        "title": "B1/B2 · Dolaylı soru",
        "nodes": [
          "Doğrudan soru türünü belirle",
          "if / whether veya soru sözcüğü",
          "Özne + fiil sırasını kullan"
        ],
        "note": "Dolaylı bölümde doğrudan soru devrikliği kullanılmaz."
      }
    }
  },
  {
    "key": "v57-ingilizce-t01-q5",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Dolaylı sorularda sözcük sırası",
    "text": "The original question was “Have you locked the door?” Using backshift, he asked whether I had locked the door.",
    "blank": "whether I had locked",
    "wrong": [
      "whether had I locked",
      "that I have locked",
      "whether I have lock"
    ],
    "explanation": "Evet hayır sorusu whether ile aktarılır; dolaylı soruda bildirme sırası ve backshift ile past perfect kullanılır.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/reported-speech-questions",
    "language": "en",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-01",
      "title": "Dolaylı anlatımda zaman geriye kaydırma / Dolaylı sorularda sözcük sırası"
    },
    "lessonTitle": "Dolaylı anlatımda zaman geriye kaydırma / Dolaylı sorularda sözcük sırası",
    "feedGroupKey": "v57-ingilizce-konu-02",
    "feedHidden": true
  },
  {
    "key": "v57-ingilizce-t02-q1",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Wish ile şimdiki duruma aykırı dilek",
    "text": "I do not know the answer now. I wish I knew the answer.",
    "blank": "knew",
    "wrong": [
      "know",
      "will know",
      "am knowing"
    ],
    "explanation": "Şimdiki duruma aykırı dilekte wish sonrasında past simple kullanılabilir.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/wishes-hypotheses",
    "language": "en",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-02",
      "title": "Wish ile şimdiki duruma aykırı dilek / Wish ile geçmiş seçime pişmanlık"
    },
    "lessonTitle": "Wish ile şimdiki duruma aykırı dilek / Wish ile geçmiş seçime pişmanlık",
    "feedGroupKey": "v57-ingilizce-konu-03",
    "feedHidden": false,
    "feedCard": {
      "title": "B1/B2 · Şimdi farklı olsaydı",
      "intro": "Wish sonrasındaki geçmiş biçim, bağlama göre şimdiki duruma aykırı bir dileği anlatabilir.",
      "text": "İngilizcede wish sonrasında past simple kullanılması her zaman geçmişteki bir olayı anlatmaz. “I wish I knew the route” cümlesi, şu an yolu bilmemekten duyulan hoşnutsuzluğu ifade edebilir; zaman bağlamla belirlenir.\n\nMevcut beceriye yönelik dileklerde could kullanılabilir. Konuşan kişi gerçekte yapamadığı bir şeyi yapabilmeyi ister. Böylece biçim olarak geçmiş görünen yapı, şimdiki gerçeklikle farklılık kurar; geçmiş olay anlatımından ayrılır.\n\nGeçmiş bir seçime ilişkin pişmanlıkta ise past perfect beklenir. B1/B2 sorularında now veya yesterday gibi ipuçları önce okunmalıdır. Fiilin biçimini seçmeden önce dileğin hangi zamandaki durumu değiştirdiği belirlenir; bütün wish cümleleri tek şablona indirgenmez.",
      "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/wishes-hypotheses",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "B1/B2 · Şimdiye yönelik wish",
        "nodes": [
          "Şimdi bilinmeyen: wish + knew",
          "Şimdi yapılamayan: wish + could",
          "Şimdiki gerçeğe aykırı dilek"
        ],
        "note": "Geçmiş biçim, burada geçmiş olayı anlatmak zorunda değildir."
      }
    }
  },
  {
    "key": "v57-ingilizce-t02-q2",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Wish ile şimdiki duruma aykırı dilek",
    "text": "I cannot speak Swedish at present. I wish I could speak Swedish.",
    "blank": "could",
    "wrong": [
      "can",
      "will",
      "have"
    ],
    "explanation": "Mevcut becerinin farklı olmasını dilemek için wish ile could kullanılır.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/wishes-hypotheses",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-02",
      "title": "Wish ile şimdiki duruma aykırı dilek / Wish ile geçmiş seçime pişmanlık"
    },
    "lessonTitle": "Wish ile şimdiki duruma aykırı dilek / Wish ile geçmiş seçime pişmanlık",
    "feedGroupKey": "v57-ingilizce-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-ingilizce-t02-q3",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Wish ile şimdiki duruma aykırı dilek",
    "text": "The room is noisy now. I wish it were quieter.",
    "blank": "were",
    "wrong": [
      "is",
      "has",
      "does"
    ],
    "explanation": "Were, şimdiki duruma aykırı dilekte kullanılabilen biçimdir; seçeneklerde diğer biçimler uygun değildir.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/wishes-hypotheses",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-02",
      "title": "Wish ile şimdiki duruma aykırı dilek / Wish ile geçmiş seçime pişmanlık"
    },
    "lessonTitle": "Wish ile şimdiki duruma aykırı dilek / Wish ile geçmiş seçime pişmanlık",
    "feedGroupKey": "v57-ingilizce-konu-03",
    "feedHidden": true
  },
  {
    "key": "v57-ingilizce-t02-q4",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Wish ile geçmiş seçime pişmanlık",
    "text": "I did not check the address yesterday, and I regret that now. I wish I had checked it.",
    "blank": "had checked",
    "wrong": [
      "check",
      "will check",
      "am checking"
    ],
    "explanation": "Tamamlanmış geçmişe ilişkin karşı dilekte wish ile past perfect kullanılır.",
    "source": "https://dictionary.cambridge.org/grammar/british-grammar/wish%3A",
    "language": "en",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-02",
      "title": "Wish ile şimdiki duruma aykırı dilek / Wish ile geçmiş seçime pişmanlık"
    },
    "lessonTitle": "Wish ile şimdiki duruma aykırı dilek / Wish ile geçmiş seçime pişmanlık",
    "feedGroupKey": "v57-ingilizce-konu-04",
    "feedHidden": false,
    "feedCard": {
      "title": "B1/B2 · Geçmişi farklı istemek",
      "intro": "Geçmişteki bir olayın farklı olmasını dilemek için wish sonrasında past perfect kullanılabilir.",
      "text": "Wish ile tamamlanmış geçmişe dönük pişmanlık anlatılırken had ve fiilin üçüncü biçimi kullanılır. Konuşan, olmuş bir şeyi geri almak veya gerçekleşmemiş bir şeyi farklı hayal etmek ister; olayın zamanı geçmiştedir.\n\n“I wish I had checked the address” örneğinde adres daha önce kontrol edilmemiştir; konuşan şimdi bu eksikliğe üzülmektedir. Bu ifade, geçmişte gerçekten kontrol yapıldığını anlatan sıradan bir past perfect cümlesi değildir.\n\nOlumsuz yapı da geçmişte yapılmış bir eylemden pişmanlığı gösterebilir: “I wish I had not deleted the draft.” B1/B2 düzeyinde gerçek olay ve arzu edilen karşı durum ayrı kurulur. Böylece olumlu ve olumsuz biçimin anlamı karıştırılmaz.",
      "source": "https://dictionary.cambridge.org/grammar/british-grammar/wish%3A",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "flow",
        "title": "B1/B2 · Geçmişe yönelik wish",
        "nodes": [
          "Gerçekte olmuş geçmiş olay",
          "Şimdi duyulan pişmanlık",
          "wish + had + üçüncü biçim"
        ],
        "note": "Olumlu ve olumsuz biçimler arzu edilen karşı duruma göre seçilir."
      }
    }
  },
  {
    "key": "v57-ingilizce-t02-q5",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Wish ile geçmiş seçime pişmanlık",
    "text": "I deleted the draft last night and now regret doing so. I wish I had not deleted it.",
    "blank": "had not deleted",
    "wrong": [
      "do not delete",
      "will not delete",
      "am not deleting"
    ],
    "explanation": "Gerçekte yapılmış geçmiş eylem, had not deleted ile karşı durum olarak dile getirilir.",
    "source": "https://dictionary.cambridge.org/grammar/british-grammar/wish%3A",
    "language": "en",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-02",
      "title": "Wish ile şimdiki duruma aykırı dilek / Wish ile geçmiş seçime pişmanlık"
    },
    "lessonTitle": "Wish ile şimdiki duruma aykırı dilek / Wish ile geçmiş seçime pişmanlık",
    "feedGroupKey": "v57-ingilizce-konu-04",
    "feedHidden": true
  },
  {
    "key": "v57-ingilizce-t03-q1",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Stop sonrasında eylem ve amaç ayrımı",
    "text": "The librarian asked for silence, so I stopped talking and remained quiet.",
    "blank": "talking",
    "wrong": [
      "to talk",
      "talk",
      "talked"
    ],
    "explanation": "Konuşma eylemi sonlanmıştır; bu anlam için stop ve ing biçimi kullanılır.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/verbs-followed-ing-or-infinitive-change-meaning",
    "language": "en",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-03",
      "title": "Stop sonrasında eylem ve amaç ayrımı / Regret sonrasında pişmanlık ve bildirim"
    },
    "lessonTitle": "Stop sonrasında eylem ve amaç ayrımı / Regret sonrasında pişmanlık ve bildirim",
    "feedGroupKey": "v57-ingilizce-konu-05",
    "feedHidden": false,
    "feedCard": {
      "title": "B1/B2 · Yapmayı bırakmak mı, yapmak için durmak mı?",
      "intro": "Stop doing bir eylemi sonlandırır; stop to do başka bir eylemi yapmak amacıyla durmayı anlatır.",
      "text": "Stop sonrasında gelen yapı, cümlenin anlamını değiştirebilir. Stop ve ing biçimi, belirtilen eylemin sona ermesini anlatır. “She stopped whistling” cümlesinde sona eren eylem ıslık çalmaktır; başka bir amaç verilmez.\n\nStop ve to infinitive birleşiminde ise kişi başka bir iş yapmak için sürdürdüğü işe ara verir. “She stopped to tie her shoe” cümlesinde durmanın amacı ayakkabısını bağlamaktır. Önceki hareket bağlamdan anlaşılır.\n\nBu nedenle her iki biçimi aynı anlama gelen serbest seçenekler gibi görmek yanlıştır. B1/B2 sorusunda hangi eylemin bırakıldığı, hangisinin amaçlandığı belirlenir. Dil bilgisi biçimi, olayların ilişkisinden koparılarak seçilmez; bağlam seçenekleri ayırır.",
      "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/verbs-followed-ing-or-infinitive-change-meaning",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "B1/B2 · Stop kalıpları",
        "nodes": [
          "stop talking: Konuşmayı bırakmak",
          "stop to drink: İçmek için durmak",
          "Bırakılan eylem ile amacı ayırmak"
        ],
        "note": "Fiilin tamamlayıcısı anlamı değiştirir."
      }
    }
  },
  {
    "key": "v57-ingilizce-t03-q2",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Stop sonrasında eylem ve amaç ayrımı",
    "text": "We paused our walk because we were thirsty. We stopped to drink some water.",
    "blank": "to drink",
    "wrong": [
      "drinking",
      "drink",
      "drank"
    ],
    "explanation": "Durmanın amacı su içmektir; stop to drink bu amacı belirtir.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/verbs-followed-ing-or-infinitive-change-meaning",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-03",
      "title": "Stop sonrasında eylem ve amaç ayrımı / Regret sonrasında pişmanlık ve bildirim"
    },
    "lessonTitle": "Stop sonrasında eylem ve amaç ayrımı / Regret sonrasında pişmanlık ve bildirim",
    "feedGroupKey": "v57-ingilizce-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-ingilizce-t03-q3",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Stop sonrasında eylem ve amaç ayrımı",
    "text": "She stopped painting means that her painting activity ended; stopped to paint means that painting was the purpose of stopping.",
    "blank": "the purpose of stopping",
    "wrong": [
      "the activity she had already stopped",
      "an action forbidden by stop",
      "an impossible verb pattern"
    ],
    "explanation": "Stop to paint, resim yapmak için başka bir faaliyete ara verme anlamını taşır.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/verbs-followed-ing-or-infinitive-change-meaning",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-03",
      "title": "Stop sonrasında eylem ve amaç ayrımı / Regret sonrasında pişmanlık ve bildirim"
    },
    "lessonTitle": "Stop sonrasında eylem ve amaç ayrımı / Regret sonrasında pişmanlık ve bildirim",
    "feedGroupKey": "v57-ingilizce-konu-05",
    "feedHidden": true
  },
  {
    "key": "v57-ingilizce-t03-q4",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Regret sonrasında pişmanlık ve bildirim",
    "text": "I shared a private message yesterday and feel sorry now. I regret sharing it.",
    "blank": "sharing",
    "wrong": [
      "to share",
      "share",
      "will share"
    ],
    "explanation": "Önceden yapılmış bir eylemden pişmanlık duyulurken regret ve ing biçimi kullanılır.",
    "source": "https://dictionary.cambridge.org/dictionary/learner-english/regret?q=regret_1",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-03",
      "title": "Stop sonrasında eylem ve amaç ayrımı / Regret sonrasında pişmanlık ve bildirim"
    },
    "lessonTitle": "Stop sonrasında eylem ve amaç ayrımı / Regret sonrasında pişmanlık ve bildirim",
    "feedGroupKey": "v57-ingilizce-konu-06",
    "feedHidden": false,
    "feedCard": {
      "title": "B1/B2 · Pişman olmak ve üzülerek bildirmek",
      "intro": "Regret doing önceki eyleme pişmanlığı, regret to inform ise resmî bir bildirimi sunabilir.",
      "text": "Regret sonrasındaki yapı, üzülmenin neyle ilgili olduğunu ayırt etmeye yardım eder. Regret ve ing biçimi, daha önce yapılan veya yapılmayan bir davranışa ilişkin pişmanlığı anlatabilir; konuşan geriye bakar.\n\nRegret to inform gibi kalıplar ise olumsuz bir haberi resmî biçimde vermek için kullanılır. Burada konuşan, bildirmek üzere olduğu bilgi nedeniyle üzüntüsünü ifade eder. Sadece fiilin biçimi değil iletişim amacı da değişir.\n\nAynı fiilin iki tamamlayıcısını öğrenirken tek bir Türkçe çeviriye bağlı kalmamak gerekir. B1/B2 sorularında önceden gerçekleşmiş davranışla şimdi sunulan haber ayrılır. Bağlamdaki zaman ve iletişim amacı uygun yapıyı seçmeyi sağlar.",
      "source": "https://dictionary.cambridge.org/dictionary/learner-english/regret?q=regret_1",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "B1/B2 · Regret kalıpları",
        "nodes": [
          "regret sharing: Geçmişe pişmanlık",
          "regret to inform: Üzülerek bildirme",
          "Zamanı ve iletişim amacını ayırmak"
        ],
        "note": "Aynı fiilin tamamlayıcıları farklı anlamlar kurabilir."
      }
    }
  },
  {
    "key": "v57-ingilizce-t03-q5",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Regret sonrasında pişmanlık ve bildirim",
    "text": "In a formal notice announcing bad news now, we regret to inform you that the event has been cancelled.",
    "blank": "to inform",
    "wrong": [
      "inform",
      "informed",
      "will inform"
    ],
    "explanation": "Regret to inform, olumsuz bilgiyi resmî biçimde sunan yerleşik yapıdır.",
    "source": "https://dictionary.cambridge.org/dictionary/learner-english/regret?q=regret_1",
    "language": "en",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-03",
      "title": "Stop sonrasında eylem ve amaç ayrımı / Regret sonrasında pişmanlık ve bildirim"
    },
    "lessonTitle": "Stop sonrasında eylem ve amaç ayrımı / Regret sonrasında pişmanlık ve bildirim",
    "feedGroupKey": "v57-ingilizce-konu-06",
    "feedHidden": true
  },
  {
    "key": "v57-ingilizce-t04-q1",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "So ve such ile derece ve sonuç",
    "text": "The explanation was so clear that nobody needed another example.",
    "blank": "so",
    "wrong": [
      "such",
      "too",
      "enough"
    ],
    "explanation": "So ve sıfat ile that sonucu bağlanabilir; diğer seçenekler bu sıraya uymaz.",
    "source": "https://downloads.bbc.co.uk/learningenglish/intermediate/unit28/b2_u28_6min_gram_so_such_enough_too.pdf",
    "language": "en",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-04",
      "title": "So ve such ile derece ve sonuç / Enough yerleşimi ve too ile aşırılık"
    },
    "lessonTitle": "So ve such ile derece ve sonuç / Enough yerleşimi ve too ile aşırılık",
    "feedGroupKey": "v57-ingilizce-konu-07",
    "feedHidden": false,
    "feedCard": {
      "title": "B1/B2 · Sıfat mı, isim grubu mu?",
      "intro": "So çoğunlukla sıfat veya zarfı, such ise isim grubunu güçlendirir; that sonucu bağlayabilir.",
      "text": "So ve such, dereceyi güçlendiren yapılarda farklı tamamlayıcılarla kullanılır. So bir sıfat veya zarfın önüne gelebilir. Such ise isim grubuyla kullanılır; tekil sayılabilir isimlerde uygun artikel de yer alır.\n\n“The explanation was so clear that I understood it” cümlesinde sıfat öne çıkar. “It was such a clear explanation that I understood it” cümlesinde ise isim grubu kullanılır. Her iki yapı bir sonucu that ile bağlayabilir.\n\nMany ve much gibi miktar sözcükleriyle so kullanılması ayrıca öğrenilmelidir. B1/B2 çözümlemesinde yalnız anlam değil sonraki grubun yapısı da okunur. So veya such seçimi, kelimelerin cümledeki görevine dayanır.",
      "source": "https://downloads.bbc.co.uk/learningenglish/intermediate/unit28/b2_u28_6min_gram_so_such_enough_too.pdf",
      "level": "Orta",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "B1/B2 · So ve such",
        "nodes": [
          "so + sıfat + that",
          "such + a + sıfat + isim + that",
          "so many / so much"
        ],
        "note": "İsim grubunun yapısı ve miktar sözcüğü seçimde önemlidir."
      }
    }
  },
  {
    "key": "v57-ingilizce-t04-q2",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "So ve such ile derece ve sonuç",
    "text": "It was such a useful guide that I kept it in my bag.",
    "blank": "such",
    "wrong": [
      "so",
      "too",
      "enough"
    ],
    "explanation": "Such a ve sıfat isim grubu, bu yapıda birlikte kullanılır.",
    "source": "https://downloads.bbc.co.uk/learningenglish/intermediate/unit28/b2_u28_6min_gram_so_such_enough_too.pdf",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-04",
      "title": "So ve such ile derece ve sonuç / Enough yerleşimi ve too ile aşırılık"
    },
    "lessonTitle": "So ve such ile derece ve sonuç / Enough yerleşimi ve too ile aşırılık",
    "feedGroupKey": "v57-ingilizce-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-ingilizce-t04-q3",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "So ve such ile derece ve sonuç",
    "text": "There were so many visitors that we opened a second entrance.",
    "blank": "so",
    "wrong": [
      "such",
      "too",
      "enough"
    ],
    "explanation": "Many gibi miktar sözcüklerini güçlendirmede so kullanılır.",
    "source": "https://downloads.bbc.co.uk/learningenglish/intermediate/unit28/b2_u28_6min_gram_so_such_enough_too.pdf",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-04",
      "title": "So ve such ile derece ve sonuç / Enough yerleşimi ve too ile aşırılık"
    },
    "lessonTitle": "So ve such ile derece ve sonuç / Enough yerleşimi ve too ile aşırılık",
    "feedGroupKey": "v57-ingilizce-konu-07",
    "feedHidden": true
  },
  {
    "key": "v57-ingilizce-t04-q4",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Enough yerleşimi ve too ile aşırılık",
    "text": "This stool is strong enough to support an adult.",
    "blank": "enough",
    "wrong": [
      "too",
      "so",
      "such"
    ],
    "explanation": "Enough sıfattan sonra gelir; to infinitive yeterliliğin amacını belirtir.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/using-enough",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-04",
      "title": "So ve such ile derece ve sonuç / Enough yerleşimi ve too ile aşırılık"
    },
    "lessonTitle": "So ve such ile derece ve sonuç / Enough yerleşimi ve too ile aşırılık",
    "feedGroupKey": "v57-ingilizce-konu-08",
    "feedHidden": false,
    "feedCard": {
      "title": "B1/B2 · Yeterli mi, gereğinden fazla mı?",
      "intro": "Enough sıfattan sonra ve isimden önce gelebilir; too ise istenen sınırı aşmayı anlatır.",
      "text": "Enough, gerekli miktar veya dereceye ulaşmayı ifade eder. Sıfatla kullanıldığında sıfattan sonra, isimle kullanıldığında isimden önce yer alır: strong enough ve enough space bu farklı sıraları gösterir.\n\nToo ve sıfat birleşimi ise ilgili amaç için sınırın aşıldığını anlatabilir. “The box is too wide to enter” ifadesi genişliğin girişe engel olduğunu söyler; sadece kutunun geniş olduğunu vurgulamakla kalmaz. Amaç, değerlendirmedeki sınırı belirler.\n\nOlumsuz enough yapılarıyla too arasında anlam ilişkileri kurulabilir; ancak sıfatın yönüne dikkat edilir. B1/B2 sorularında ölçütün ne olduğu ve grubun sırası birlikte kontrol edilir. Yalnız sözcüğün Türkçe karşılığına bakarak karar verilmez.",
      "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/using-enough",
      "level": "Orta-zor",
      "exams": [],
      "diagram": {
        "kind": "compare",
        "title": "B1/B2 · Yeterlilik",
        "nodes": [
          "sıfat + enough",
          "enough + isim",
          "too narrow = not wide enough"
        ],
        "note": "Yeterlilik değerlendirilirken amaç ve sıfatın yönü okunur."
      }
    }
  },
  {
    "key": "v57-ingilizce-t04-q5",
    "author": "lessogro",
    "course": "İngilizce",
    "topic": "Enough yerleşimi ve too ile aşırılık",
    "text": "The passage is too narrow for the cart. The same meaning is: The passage is not wide enough for the cart.",
    "blank": "not wide enough",
    "wrong": [
      "not narrow enough",
      "wide enough",
      "too wide"
    ],
    "explanation": "Too narrow, genişliğin yetersizliğini belirtir; zıt sıfatla not wide enough aynı ilişkiyi kurar.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/using-enough",
    "language": "en",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v57-ingilizce-04",
      "title": "So ve such ile derece ve sonuç / Enough yerleşimi ve too ile aşırılık"
    },
    "lessonTitle": "So ve such ile derece ve sonuç / Enough yerleşimi ve too ile aşırılık",
    "feedGroupKey": "v57-ingilizce-konu-08",
    "feedHidden": true
  }
];
    const keys = new Set(baseFacts.map(f => f.key));
    for (const f of additions) if (!keys.has(f.key)) { baseFacts.push(f); keys.add(f.key); }
    window.StudyContentV57 = Object.freeze({version:57,cardCount:144,questionCount:360,testCount:72,keys:Object.freeze(additions.map(f=>f.key))});
})();
