/* V64 batch 1: append-only, old records unchanged. */
(()=>{const additions=[
  {
    "key": "v64-matematik-uygun-bolge-q1",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "En iyi nokta önce izin verilen bölgede olmalı",
    "text": "x≥0, y≥0, x+y≤7 ve x≤3 koşullarında 4x+2y ifadesinin en büyük değeri 20 olur.",
    "blank": "20",
    "wrong": [
      "28",
      "14",
      "12"
    ],
    "explanation": "Köşelerde (0,0), (3,0), (3,4), (0,7) değerleri 0,12,20,14 olur. En iyi nokta (3,4).",
    "source": "https://openstax.org/books/contemporary-mathematics/pages/5-11-linear-programming",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-matematik-uygun-bolge",
      "title": "Doğrusal optimizasyonda uygun bölge"
    },
    "lessonTitle": "Doğrusal optimizasyonda uygun bölge",
    "feedGroupKey": "v64-matematik-uygun-bolge-card-0",
    "feedHidden": false,
    "feedCard": {
      "title": "En iyi nokta önce izin verilen bölgede olmalı",
      "text": "Doğrusal bir amaç fonksiyonunu büyütürken yalnızca yüksek değer veren noktayı seçmek yetmez. Nokta bütün eşitsizlikleri aynı anda sağlamalıdır. Boş olmayan, kapalı ve sınırlı çokgensel bölgede en az bir en iyi köşe vardır.\n\nDikkat: Bir doğru kenara paralelse aynı en iyi değeri veren birden fazla nokta bulunabilir.",
      "intro": "Doğrusal bir amaç fonksiyonunu büyütürken yalnızca yüksek değer veren noktayı seçmek yetmez.",
      "source": "https://openstax.org/books/contemporary-mathematics/pages/5-11-linear-programming",
      "level": "Orta",
      "exams": [
        "Lise"
      ]
    }
  },
  {
    "key": "v64-matematik-uygun-bolge-q2",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "En iyi nokta önce izin verilen bölgede olmalı",
    "text": "x≥0, y≥0 ve x+y≤7 bölgesinde x+y en çok 7 olur. Bu değeri sağlayan noktaların sayısı sonsuzdur.",
    "blank": "sonsuzdur",
    "wrong": [
      "birdir",
      "ikidir",
      "sıfırdır"
    ],
    "explanation": "x+y=7 doğru parçasının tamamı uygundur ve aynı amaç değerini verir; değişkenler gerçek sayıdır.",
    "source": "https://openstax.org/books/contemporary-mathematics/pages/5-11-linear-programming",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-matematik-uygun-bolge",
      "title": "Doğrusal optimizasyonda uygun bölge"
    },
    "lessonTitle": "Doğrusal optimizasyonda uygun bölge",
    "feedGroupKey": "v64-matematik-uygun-bolge-card-0",
    "feedHidden": true
  },
  {
    "key": "v64-matematik-uygun-bolge-q3",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "En iyi nokta önce izin verilen bölgede olmalı",
    "text": "x≥0, y≥0 bölgesinde x+y ifadesinin en küçük değeri 0 olur.",
    "blank": "0",
    "wrong": [
      "1",
      "yoktur",
      "sonsuz"
    ],
    "explanation": "Bölge sınırsız olsa da (0,0) uygundur ve iki terim de negatif olamaz.",
    "source": "https://openstax.org/books/contemporary-mathematics/pages/5-11-linear-programming",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-matematik-uygun-bolge",
      "title": "Doğrusal optimizasyonda uygun bölge"
    },
    "lessonTitle": "Doğrusal optimizasyonda uygun bölge",
    "feedGroupKey": "v64-matematik-uygun-bolge-card-0",
    "feedHidden": true
  },
  {
    "key": "v64-matematik-uygun-bolge-q4",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Sınırsız bölge, sınırsız amaç değeri demek değildir",
    "text": "x≥4, y≥4 ve x+y≤7 koşullarını birlikte sağlayan gerçek sayı çifti yoktur.",
    "blank": "yoktur",
    "wrong": [
      "yalnız (4,4) olur",
      "sonsuzdur",
      "yalnız (0,7) olur"
    ],
    "explanation": "İlk iki koşul toplamı en az 8 yapar; bu, toplamın en çok 7 olmasıyla çelişir.",
    "source": "https://openstax.org/books/contemporary-mathematics/pages/5-11-linear-programming",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-matematik-uygun-bolge",
      "title": "Doğrusal optimizasyonda uygun bölge"
    },
    "lessonTitle": "Doğrusal optimizasyonda uygun bölge",
    "feedGroupKey": "v64-matematik-uygun-bolge-card-1",
    "feedHidden": false,
    "feedCard": {
      "title": "Sınırsız bölge, sınırsız amaç değeri demek değildir",
      "text": "x≥0 ve y≥0 bölgesi sonsuza uzanır; buna rağmen x+y ifadesinin en küçük değeri sıfırdır. En büyük değer ise üst sınır olmadan artabilir. Uygun bölgeyi ve amaç fonksiyonunun hangi yönde iyileştiğini birlikte incele.\n\nDikkat: Sürekli modelin köşe çözümü kesirliyse tam sayı koşulu ayrıca denetlenmelidir.",
      "intro": "x≥0 ve y≥0 bölgesi sonsuza uzanır; buna rağmen x+y ifadesinin en küçük değeri sıfırdır.",
      "source": "https://openstax.org/books/contemporary-mathematics/pages/5-11-linear-programming",
      "level": "Orta-zor",
      "exams": [
        "Lise"
      ]
    }
  },
  {
    "key": "v64-matematik-uygun-bolge-q5",
    "author": "lessogro",
    "course": "Matematik",
    "topic": "Sınırsız bölge, sınırsız amaç değeri demek değildir",
    "text": "Sürekli modelin tek en iyi noktası (2,5; 1,5) ise x ve y için tam sayı şartı eklendiğinde bu nokta uygun değildir.",
    "blank": "uygun değildir",
    "wrong": [
      "otomatik yuvarlanır",
      "kesin en iyi kalır",
      "sınırsızdır"
    ],
    "explanation": "Kesirli koordinatlar tam sayı şartını sağlamaz; komşuları denemeden yuvarlama en iyi çözüm garantisi vermez.",
    "source": "https://openstax.org/books/contemporary-mathematics/pages/5-11-linear-programming",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-matematik-uygun-bolge",
      "title": "Doğrusal optimizasyonda uygun bölge"
    },
    "lessonTitle": "Doğrusal optimizasyonda uygun bölge",
    "feedGroupKey": "v64-matematik-uygun-bolge-card-1",
    "feedHidden": true
  },
  {
    "key": "v64-fizik-potansiyel-egimi-q1",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Enerji grafiğinin yüksekliği kuvvet değildir",
    "text": "U(x)=5x+8 J bağıntısında x metreyle ölçülüyorsa kuvvetin x bileşeni −5 N olur.",
    "blank": "−5",
    "wrong": [
      "5",
      "8",
      "13"
    ],
    "explanation": "Kuvvet potansiyelin negatif türevidir; sabit 8 J türeve katkı yapmaz.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/8-4-potential-energy-diagrams-and-stability",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-fizik-potansiyel-egimi",
      "title": "Potansiyel enerji grafiğinden kuvvete"
    },
    "lessonTitle": "Potansiyel enerji grafiğinden kuvvete",
    "feedGroupKey": "v64-fizik-potansiyel-egimi-card-0",
    "feedHidden": false,
    "feedCard": {
      "title": "Enerji grafiğinin yüksekliği kuvvet değildir",
      "text": "Tek boyutlu korunumlu bir kuvvette Fₓ=−dU/dx olur. U–x grafiğinin pozitif eğimi negatif yönlü kuvvet, yatay parçası sıfır kuvvet gösterir. Grafiğe sabit enerji eklemek kuvveti değiştirmez.\n\nDikkat: Eğimin birimi J/m=N olmalıdır; enerji değeriyle eğimi birbirine karıştırma.",
      "intro": "Tek boyutlu korunumlu bir kuvvette Fₓ=−dU/dx olur.",
      "source": "https://openstax.org/books/university-physics-volume-1/pages/8-4-potential-energy-diagrams-and-stability",
      "level": "Orta",
      "exams": [
        "Lise"
      ]
    }
  },
  {
    "key": "v64-fizik-potansiyel-egimi-q2",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Enerji grafiğinin yüksekliği kuvvet değildir",
    "text": "U–x grafiği 1 m ile 4 m arasında doğrusal olarak 12 J’den 3 J’ye iniyorsa bu aralıktaki kuvvet 3 N olur.",
    "blank": "3",
    "wrong": [
      "−3",
      "9",
      "−9"
    ],
    "explanation": "Eğim (3−12)/(4−1)=−3 J/m, kuvvet bunun negatifidir.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/8-4-potential-energy-diagrams-and-stability",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-fizik-potansiyel-egimi",
      "title": "Potansiyel enerji grafiğinden kuvvete"
    },
    "lessonTitle": "Potansiyel enerji grafiğinden kuvvete",
    "feedGroupKey": "v64-fizik-potansiyel-egimi-card-0",
    "feedHidden": true
  },
  {
    "key": "v64-fizik-potansiyel-egimi-q3",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Enerji grafiğinin yüksekliği kuvvet değildir",
    "text": "Bir U(x) fonksiyonuna 100 J sabiti eklenirse kuvvet fonksiyonu değişmez.",
    "blank": "değişmez",
    "wrong": [
      "100 N artar",
      "100 N azalır",
      "tersine döner"
    ],
    "explanation": "Sabitin türevi sıfırdır; kuvvet enerji referansından bağımsızdır.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/8-4-potential-energy-diagrams-and-stability",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-fizik-potansiyel-egimi",
      "title": "Potansiyel enerji grafiğinden kuvvete"
    },
    "lessonTitle": "Potansiyel enerji grafiğinden kuvvete",
    "feedGroupKey": "v64-fizik-potansiyel-egimi-card-0",
    "feedHidden": true
  },
  {
    "key": "v64-fizik-potansiyel-egimi-q4",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Her sıfır eğim kararlı denge değildir",
    "text": "U(x)=a(x−2)² ve a>0 için x=2 noktası kararlı dengeye karşılık gelir.",
    "blank": "kararlı",
    "wrong": [
      "kararsız",
      "nötr",
      "dengesiz"
    ],
    "explanation": "Potansiyel minimumdur; iki yöndeki küçük sapmada kuvvet x=2 yönündedir.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/8-4-potential-energy-diagrams-and-stability",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-fizik-potansiyel-egimi",
      "title": "Potansiyel enerji grafiğinden kuvvete"
    },
    "lessonTitle": "Potansiyel enerji grafiğinden kuvvete",
    "feedGroupKey": "v64-fizik-potansiyel-egimi-card-1",
    "feedHidden": false,
    "feedCard": {
      "title": "Her sıfır eğim kararlı denge değildir",
      "text": "Denge noktasında kuvvet sıfır olabilir. Küçük yer değiştirmede geri çağırıcı kuvvet doğuran yerel potansiyel minimumu kararlı dengeyi gösterir. Yerel maksimumda küçük sapma uzaklaştırıcı etki doğurur.\n\nDikkat: Tamamen düz bir potansiyel aralığında geri çağırıcı etki yoktur; yalnız sıfır eğimden kararlılık sonucu çıkarma.",
      "intro": "Denge noktasında kuvvet sıfır olabilir.",
      "source": "https://openstax.org/books/university-physics-volume-1/pages/8-4-potential-energy-diagrams-and-stability",
      "level": "Orta-zor",
      "exams": [
        "Lise"
      ]
    }
  },
  {
    "key": "v64-fizik-potansiyel-egimi-q5",
    "author": "lessogro",
    "course": "Fizik",
    "topic": "Her sıfır eğim kararlı denge değildir",
    "text": "U(x)=−a(x−2)² ve a>0 için x=2 noktasında kuvvet sıfır olsa da küçük sapma büyüme eğilimindedir.",
    "blank": "büyüme eğilimindedir",
    "wrong": [
      "geri çağrılır",
      "kuvveti hep sıfır bırakır",
      "enerjiyi tanımsız yapar"
    ],
    "explanation": "Yerel maksimum kararsız dengedir; sapma yönünde uzaklaştırıcı kuvvet oluşur.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/8-4-potential-energy-diagrams-and-stability",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-fizik-potansiyel-egimi",
      "title": "Potansiyel enerji grafiğinden kuvvete"
    },
    "lessonTitle": "Potansiyel enerji grafiğinden kuvvete",
    "feedGroupKey": "v64-fizik-potansiyel-egimi-card-1",
    "feedHidden": true
  },
  {
    "key": "v64-kimya-arrhenius-egim-q1",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Doğru çizgiyi sıcaklığın tersiyle ara",
    "text": "ln k–1/T grafiğinin eğimi −6000 K ise R=8,3 J/(mol·K) alınarak Eₐ yaklaşık 49,8 kJ/mol bulunur.",
    "blank": "49,8",
    "wrong": [
      "0,0498",
      "6000",
      "722,9"
    ],
    "explanation": "Eₐ=6000×8,3=49800 J/mol=49,8 kJ/mol.",
    "source": "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "Lise",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v64-kimya-arrhenius-egim",
      "title": "Arrhenius grafiğinde eğim ve ölçek"
    },
    "lessonTitle": "Arrhenius grafiğinde eğim ve ölçek",
    "feedGroupKey": "v64-kimya-arrhenius-egim-card-0",
    "feedHidden": false,
    "feedCard": {
      "title": "Doğru çizgiyi sıcaklığın tersiyle ara",
      "text": "Arrhenius modelinde ln k = ln A − Eₐ/(RT) yazılır. ln k–1/T grafiğinin eğimi −Eₐ/R olur. Bu yorum, incelenen aralıkta mekanizmanın ve parametrelerin yaklaşık aynı kaldığı varsayımına dayanır.\n\nDikkat: Yatay eksende 1000/T kullanılmışsa eğimin katsayısı da değişir; eksen başlığını okumadan enerji hesaplama.",
      "intro": "Arrhenius modelinde ln k = ln A − Eₐ/(RT) yazılır.",
      "source": "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory",
      "level": "Orta",
      "exams": [
        "Lise",
        "AYT"
      ]
    }
  },
  {
    "key": "v64-kimya-arrhenius-egim-q2",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Doğru çizgiyi sıcaklığın tersiyle ara",
    "text": "Aynı Arrhenius modeli ln k yerine log₁₀ k ile çizilirse eğim, ln k grafiğinin eğiminin yaklaşık 0,434 katı olur.",
    "blank": "0,434",
    "wrong": [
      "2,303",
      "10",
      "1"
    ],
    "explanation": "log₁₀ k=ln k/ln 10; tüm düşey değerler ve eğim 2,303’e bölünür.",
    "source": "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v64-kimya-arrhenius-egim",
      "title": "Arrhenius grafiğinde eğim ve ölçek"
    },
    "lessonTitle": "Arrhenius grafiğinde eğim ve ölçek",
    "feedGroupKey": "v64-kimya-arrhenius-egim-card-0",
    "feedHidden": true
  },
  {
    "key": "v64-kimya-arrhenius-egim-q3",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Doğru çizgiyi sıcaklığın tersiyle ara",
    "text": "ln k–(1000/T) grafiğinin eğimi −6 ise ln k–(1/T) grafiğinin eğimi −6000 K olur.",
    "blank": "−6000",
    "wrong": [
      "−0,006",
      "−6",
      "6000"
    ],
    "explanation": "Yatay koordinat 1000 kat büyütülünce eğim 1000’e bölünür; tersine dönüşte 1000 ile çarpılır.",
    "source": "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "Lise",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v64-kimya-arrhenius-egim",
      "title": "Arrhenius grafiğinde eğim ve ölçek"
    },
    "lessonTitle": "Arrhenius grafiğinde eğim ve ölçek",
    "feedGroupKey": "v64-kimya-arrhenius-egim-card-0",
    "feedHidden": true
  },
  {
    "key": "v64-kimya-arrhenius-egim-q4",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Dik eğim, büyük hız sabiti anlamına gelmez",
    "text": "İki tepkimenin Arrhenius eğimleri eşit, ln A kesişimleri farklıysa aynı T’de hız sabitleri farklıdır.",
    "blank": "farklıdır",
    "wrong": [
      "zorunlu eşittir",
      "sıfırdır",
      "tanımsızdır"
    ],
    "explanation": "Aynı eğim aynı Eₐ/R demektir; düşey ayrım ln A farkından gelir.",
    "source": "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v64-kimya-arrhenius-egim",
      "title": "Arrhenius grafiğinde eğim ve ölçek"
    },
    "lessonTitle": "Arrhenius grafiğinde eğim ve ölçek",
    "feedGroupKey": "v64-kimya-arrhenius-egim-card-1",
    "feedHidden": false,
    "feedCard": {
      "title": "Dik eğim, büyük hız sabiti anlamına gelmez",
      "text": "Arrhenius grafiğinde daha negatif eğim daha büyük etkinleşme enerjisine karşılık gelir. Ancak belirli sıcaklıkta k değerini hem eğim hem ln A kesişimi belirler. Yalnız eğimleri karşılaştırarak bütün sıcaklıklarda hangisinin hızlı olduğunu söyleyemezsin.\n\nDikkat: Tepkime hızını karşılaştırırken ayrıca derişim ve hız yasasının aynı olup olmadığını kontrol et.",
      "intro": "Arrhenius grafiğinde daha negatif eğim daha büyük etkinleşme enerjisine karşılık gelir.",
      "source": "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory",
      "level": "Orta-zor",
      "exams": [
        "Lise",
        "AYT"
      ]
    }
  },
  {
    "key": "v64-kimya-arrhenius-egim-q5",
    "author": "lessogro",
    "course": "Kimya",
    "topic": "Dik eğim, büyük hız sabiti anlamına gelmez",
    "text": "A ve Eₐ pozitif ve sabitken sıcaklık Kelvin olarak artırıldığında Arrhenius k değeri artar.",
    "blank": "artar",
    "wrong": [
      "azalır",
      "sıfıra iner",
      "kesin değişmez"
    ],
    "explanation": "−Eₐ/(RT) daha az negatif olur; üstel çarpan büyür. Bu, derişim değişimlerini içeren her durumun hızını tek başına belirlemez.",
    "source": "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v64-kimya-arrhenius-egim",
      "title": "Arrhenius grafiğinde eğim ve ölçek"
    },
    "lessonTitle": "Arrhenius grafiğinde eğim ve ölçek",
    "feedGroupKey": "v64-kimya-arrhenius-egim-card-1",
    "feedHidden": true
  },
  {
    "key": "v64-teknoloji-sql-uc-deger-q1",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Bilinmeyen, yanlışın başka adı değildir",
    "text": "PostgreSQL’de TRUE OR NULL ifadesinin mantıksal sonucu TRUE olur.",
    "blank": "TRUE",
    "wrong": [
      "FALSE",
      "NULL",
      "hata"
    ],
    "explanation": "Diğer terim ne olursa olsun TRUE ile OR sonucu doğrudur.",
    "source": "https://www.postgresql.org/docs/current/functions-logical.html",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-teknoloji-sql-uc-deger",
      "title": "SQL’de belirsizliğin mantığı"
    },
    "lessonTitle": "SQL’de belirsizliğin mantığı",
    "feedGroupKey": "v64-teknoloji-sql-uc-deger-card-0",
    "feedHidden": false,
    "feedCard": {
      "title": "Bilinmeyen, yanlışın başka adı değildir",
      "text": "SQL mantığında TRUE ve FALSE yanında NULL ile gösterilen bilinmeyen sonuç vardır. TRUE OR NULL sonucu TRUE; FALSE AND NULL sonucu FALSE olur. NOT NULL ise yine bilinmeyendir.\n\nDikkat: Mantıksal ifadenin sonucunu, değeri bilinmiyor varsayımıyla hem doğru hem yanlış olasılığında dene.",
      "intro": "SQL mantığında TRUE ve FALSE yanında NULL ile gösterilen bilinmeyen sonuç vardır.",
      "source": "https://www.postgresql.org/docs/current/functions-logical.html",
      "level": "Orta",
      "exams": [
        "Lise"
      ]
    }
  },
  {
    "key": "v64-teknoloji-sql-uc-deger-q2",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Bilinmeyen, yanlışın başka adı değildir",
    "text": "PostgreSQL’de FALSE AND NULL ifadesinin sonucu FALSE olur.",
    "blank": "FALSE",
    "wrong": [
      "TRUE",
      "NULL",
      "hata"
    ],
    "explanation": "Bilinmeyen terim iki olasılıkta da FALSE ile AND sonucunu değiştiremez.",
    "source": "https://www.postgresql.org/docs/current/functions-logical.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-teknoloji-sql-uc-deger",
      "title": "SQL’de belirsizliğin mantığı"
    },
    "lessonTitle": "SQL’de belirsizliğin mantığı",
    "feedGroupKey": "v64-teknoloji-sql-uc-deger-card-0",
    "feedHidden": true
  },
  {
    "key": "v64-teknoloji-sql-uc-deger-q3",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "Bilinmeyen, yanlışın başka adı değildir",
    "text": "PostgreSQL’de NOT NULL ifadesinin mantıksal sonucu NULL olur.",
    "blank": "NULL",
    "wrong": [
      "TRUE",
      "FALSE",
      "0"
    ],
    "explanation": "Bilinmeyenin değili de bilinmeyendir; NULL yanlış sayılmaz.",
    "source": "https://www.postgresql.org/docs/current/functions-logical.html",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-teknoloji-sql-uc-deger",
      "title": "SQL’de belirsizliğin mantığı"
    },
    "lessonTitle": "SQL’de belirsizliğin mantığı",
    "feedGroupKey": "v64-teknoloji-sql-uc-deger-card-0",
    "feedHidden": true
  },
  {
    "key": "v64-teknoloji-sql-uc-deger-q4",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "WHERE ile CHECK aynı süzgeç değildir",
    "text": "PostgreSQL’de notu NULL olan satır WHERE notu≥0 koşulunda elenir.",
    "blank": "elenir",
    "wrong": [
      "geçer",
      "notu sıfır yapılır",
      "tabloyu siler"
    ],
    "explanation": "Karşılaştırma NULL sonucunu verir; WHERE yalnız TRUE olanları seçer.",
    "source": "https://www.postgresql.org/docs/current/functions-logical.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-teknoloji-sql-uc-deger",
      "title": "SQL’de belirsizliğin mantığı"
    },
    "lessonTitle": "SQL’de belirsizliğin mantığı",
    "feedGroupKey": "v64-teknoloji-sql-uc-deger-card-1",
    "feedHidden": false,
    "feedCard": {
      "title": "WHERE ile CHECK aynı süzgeç değildir",
      "text": "PostgreSQL WHERE koşulu yalnız TRUE olan satırları geçirir. CHECK kısıtı ise FALSE sonuçta ihlal oluşur; NULL sonucu tek başına ihlal sayılmaz. Bu yüzden CHECK (notu≥0) yazmak not alanını zorunlu yapmaz.\n\nDikkat: Boş değer istenmiyorsa NOT NULL kısıtı ayrıca gerekir; bu örnek PostgreSQL davranışıdır.",
      "intro": "PostgreSQL WHERE koşulu yalnız TRUE olan satırları geçirir.",
      "source": "https://www.postgresql.org/docs/current/functions-logical.html",
      "level": "Orta-zor",
      "exams": [
        "Lise"
      ]
    }
  },
  {
    "key": "v64-teknoloji-sql-uc-deger-q5",
    "author": "lessogro",
    "course": "Teknoloji",
    "topic": "WHERE ile CHECK aynı süzgeç değildir",
    "text": "Yalnız CHECK (notu≥0) bulunan ve NOT NULL bulunmayan PostgreSQL sütununa NULL eklemek, bu CHECK bakımından kabul edilir.",
    "blank": "kabul edilir",
    "wrong": [
      "reddedilir",
      "0’a çevrilir",
      "TRUE’ya çevrilir"
    ],
    "explanation": "CHECK, FALSE olduğunda ihlal eder; NULL tek başına ihlal değildir. NOT NULL ayrı gerekliliktir.",
    "source": "https://www.postgresql.org/docs/current/functions-logical.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-teknoloji-sql-uc-deger",
      "title": "SQL’de belirsizliğin mantığı"
    },
    "lessonTitle": "SQL’de belirsizliğin mantığı",
    "feedGroupKey": "v64-teknoloji-sql-uc-deger-card-1",
    "feedHidden": true
  },
  {
    "key": "v64-tarih-roma-gorsel-mesaj-q1",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Sikkedeki portre, tarafsız bir fotoğraf değildir",
    "text": "Bir Roma sikkesinde hükümdarın idealize portresinin bulunması doğrudan hükümdarın kamusal temsilini araştırmak için uygundur.",
    "blank": "kamusal temsilini",
    "wrong": [
      "gerçek boyunu",
      "okuryazarlık oranını",
      "her yurttaşın desteğini"
    ],
    "explanation": "İmge siyasal sunum hakkında kanıttır; fiziksel ölçü veya tüm halkın görüşü için yeterli veri sağlamaz.",
    "source": "https://resources.metmuseum.org/resources/metpublications/pdf/Roman_Art_A_Resource_for_Educators.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-tarih-roma-gorsel-mesaj",
      "title": "Roma imgelerini tarihsel kanıt olarak okumak"
    },
    "lessonTitle": "Roma imgelerini tarihsel kanıt olarak okumak",
    "feedGroupKey": "v64-tarih-roma-gorsel-mesaj-card-0",
    "feedHidden": false,
    "feedCard": {
      "title": "Sikkedeki portre, tarafsız bir fotoğraf değildir",
      "text": "Roma sikkelerindeki hükümdar portresi ve unvanlar iktidarın kendisini nasıl sunduğuna ilişkin kanıt olabilir. Dolaşıma giren bir nesne, siyasal mesajı taşır; bu mesaj bütün toplumun aynı düşüncede olduğunu kanıtlamaz.\n\nDikkat: Sikke basım tarihi, buluntu bağlamı ve başka kaynaklarla karşılaştırma yorumun gücünü artırır.",
      "intro": "Roma sikkelerindeki hükümdar portresi ve unvanlar iktidarın kendisini nasıl sunduğuna ilişkin kanıt olabilir.",
      "source": "https://resources.metmuseum.org/resources/metpublications/pdf/Roman_Art_A_Resource_for_Educators.pdf",
      "level": "Orta",
      "exams": [
        "Lise"
      ]
    }
  },
  {
    "key": "v64-tarih-roma-gorsel-mesaj-q2",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Sikkedeki portre, tarafsız bir fotoğraf değildir",
    "text": "Aynı unvanı taşıyan sikkelerden bütün halkın yönetimi desteklediği sonucu çıkarılırsa kanıtın sınırı aşılmış olur.",
    "blank": "aşılmış olur",
    "wrong": [
      "kesin korunur",
      "ortadan kalkar",
      "arkeolojiyle ilgisizleşir"
    ],
    "explanation": "Yönetimin yaydığı mesaj ile herkesin bu mesajı kabul etmesi farklı önermelerdir.",
    "source": "https://resources.metmuseum.org/resources/metpublications/pdf/Roman_Art_A_Resource_for_Educators.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-tarih-roma-gorsel-mesaj",
      "title": "Roma imgelerini tarihsel kanıt olarak okumak"
    },
    "lessonTitle": "Roma imgelerini tarihsel kanıt olarak okumak",
    "feedGroupKey": "v64-tarih-roma-gorsel-mesaj-card-0",
    "feedHidden": true
  },
  {
    "key": "v64-tarih-roma-gorsel-mesaj-q3",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Sikkedeki portre, tarafsız bir fotoğraf değildir",
    "text": "Sikkenin ilk basım tarihini bilmek, onun toprağa gömüldüğü kesin tarihi tek başına belirlemez.",
    "blank": "belirlemez",
    "wrong": [
      "kesinleştirir",
      "önemsiz yapar",
      "aynı yıl yapar"
    ],
    "explanation": "Sikke basımdan sonra uzun süre kullanılabilir; buluntu bağlamı ayrıca incelenir.",
    "source": "https://resources.metmuseum.org/resources/metpublications/pdf/Roman_Art_A_Resource_for_Educators.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-tarih-roma-gorsel-mesaj",
      "title": "Roma imgelerini tarihsel kanıt olarak okumak"
    },
    "lessonTitle": "Roma imgelerini tarihsel kanıt olarak okumak",
    "feedGroupKey": "v64-tarih-roma-gorsel-mesaj-card-0",
    "feedHidden": true
  },
  {
    "key": "v64-tarih-roma-gorsel-mesaj-q4",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Aynı yönetici, farklı yüzeylerde farklı mesajlar",
    "text": "Augustus portreli kameo ile dolaşımdaki sikkeyi karşılaştırırken öncelikle kullanım ve izleyici bağlamı farkı gözetilmelidir.",
    "blank": "kullanım ve izleyici bağlamı",
    "wrong": [
      "yalnız modern satış fiyatı",
      "yalnız bugünkü çerçevesi",
      "fotoğraf çözünürlüğü"
    ],
    "explanation": "Farklı nesne türleri temsilin kimlere hangi ortamda ulaştığını değiştirir.",
    "source": "https://resources.metmuseum.org/resources/metpublications/pdf/Roman_Art_A_Resource_for_Educators.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-tarih-roma-gorsel-mesaj",
      "title": "Roma imgelerini tarihsel kanıt olarak okumak"
    },
    "lessonTitle": "Roma imgelerini tarihsel kanıt olarak okumak",
    "feedGroupKey": "v64-tarih-roma-gorsel-mesaj-card-1",
    "feedHidden": false,
    "feedCard": {
      "title": "Aynı yönetici, farklı yüzeylerde farklı mesajlar",
      "text": "Augustus portresini içeren bir kameo ile dolaşım sikkesi aynı tür belge değildir. Malzeme, kullanım çevresi ve erişebilen kitle farklılaşabilir. Benzer simgeler ortak bir temsil diline işaret etse de tek nesneden tüm kullanım bağlamı çıkarılamaz.\n\nDikkat: Koleksiyon kaydı eserin tanımlanmasına yardım eder; antik izleyicilerin bütün tepkilerini doğrudan kaydetmez.",
      "intro": "Augustus portresini içeren bir kameo ile dolaşım sikkesi aynı tür belge değildir.",
      "source": "https://resources.metmuseum.org/resources/metpublications/pdf/Roman_Art_A_Resource_for_Educators.pdf",
      "level": "Orta-zor",
      "exams": [
        "Lise"
      ]
    }
  },
  {
    "key": "v64-tarih-roma-gorsel-mesaj-q5",
    "author": "lessogro",
    "course": "Tarih",
    "topic": "Aynı yönetici, farklı yüzeylerde farklı mesajlar",
    "text": "Bir sikkedeki siyasal iddiayı bağımsız yazıt ve arkeolojik bağlamla karşılaştırmak kaynakları çapraz denetleme yöntemidir.",
    "blank": "kaynakları çapraz denetleme",
    "wrong": [
      "kanıtı çoğaltmadan yineleme",
      "günümüze göre yargılama",
      "tek kaynağı mutlaklaştırma"
    ],
    "explanation": "Bağımsız kaynak türleri aynı yorumun kapsamını ve sınırlarını sınamayı sağlar.",
    "source": "https://resources.metmuseum.org/resources/metpublications/pdf/Roman_Art_A_Resource_for_Educators.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-tarih-roma-gorsel-mesaj",
      "title": "Roma imgelerini tarihsel kanıt olarak okumak"
    },
    "lessonTitle": "Roma imgelerini tarihsel kanıt olarak okumak",
    "feedGroupKey": "v64-tarih-roma-gorsel-mesaj-card-1",
    "feedHidden": true
  },
  {
    "key": "v64-sanat-suluboya-kenar-q1",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Yumuşak kenarı yalnız fırça biçimi belirlemez",
    "text": "Nemli kâğıda sürülen suluboyanın yayılıp sınırının yumuşaması en doğrudan yüzeydeki suyla etkisiyle ilgilidir.",
    "blank": "yüzeydeki suyla",
    "wrong": [
      "resmin kesin yaşıyla",
      "sadece çerçeveyle",
      "konunun tarihî olmasıyla"
    ],
    "explanation": "Su pigmentin yüzeyde dağılmasını etkiler; eserin yaşı bu deneyin açıklaması değildir.",
    "source": "https://www.metmuseum.org/perspectives/materials-and-techniques-drawing-watercolor",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-sanat-suluboya-kenar",
      "title": "Suluboyada kenar ve kâğıt ışığı"
    },
    "lessonTitle": "Suluboyada kenar ve kâğıt ışığı",
    "feedGroupKey": "v64-sanat-suluboya-kenar-card-0",
    "feedHidden": false,
    "feedCard": {
      "title": "Yumuşak kenarı yalnız fırça biçimi belirlemez",
      "text": "Suluboya nemli yüzeye uygulandığında renk yayılıp yumuşak sınırlar oluşturabilir. Kuru yüzey üzerindeki kontrollü sürüş daha belirgin kenar verebilir. Kâğıdın emiciliği ve kuruma zamanı da sonucu etkiler.\n\nDikkat: Bir eserdeki her yumuşak kenarın aynı yöntemle yapıldığını yalnız fotoğrafa bakarak kesinleştirme.",
      "intro": "Suluboya nemli yüzeye uygulandığında renk yayılıp yumuşak sınırlar oluşturabilir.",
      "source": "https://www.metmuseum.org/perspectives/materials-and-techniques-drawing-watercolor",
      "level": "Orta",
      "exams": [
        "Lise"
      ]
    }
  },
  {
    "key": "v64-sanat-suluboya-kenar-q2",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Yumuşak kenarı yalnız fırça biçimi belirlemez",
    "text": "Aynı pigmentle daha belirgin bir kenar hedefleniyorsa nemli yüzeye göre kuru yüzey daha uygundur.",
    "blank": "kuru",
    "wrong": [
      "suyla doygun",
      "akış halindeki",
      "boya gölü olan"
    ],
    "explanation": "Diğer koşullar benzerken kuru yüzey yayılmayı sınırlayabilir; sonuç kâğıdın özelliğine de bağlıdır.",
    "source": "https://www.metmuseum.org/perspectives/materials-and-techniques-drawing-watercolor",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-sanat-suluboya-kenar",
      "title": "Suluboyada kenar ve kâğıt ışığı"
    },
    "lessonTitle": "Suluboyada kenar ve kâğıt ışığı",
    "feedGroupKey": "v64-sanat-suluboya-kenar-card-0",
    "feedHidden": true
  },
  {
    "key": "v64-sanat-suluboya-kenar-q3",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Yumuşak kenarı yalnız fırça biçimi belirlemez",
    "text": "Saydam suluboyada korunmuş beyaz kâğıt alanı ışıklılık etkisine katkı sağlar.",
    "blank": "ışıklılık",
    "wrong": [
      "zorunlu opaklık",
      "metal parlaklığı",
      "heykel hacmi"
    ],
    "explanation": "Alt yüzeyin açıklığı saydam boya katmanlarının görünümüne katılır.",
    "source": "https://www.metmuseum.org/perspectives/materials-and-techniques-drawing-watercolor",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-sanat-suluboya-kenar",
      "title": "Suluboyada kenar ve kâğıt ışığı"
    },
    "lessonTitle": "Suluboyada kenar ve kâğıt ışığı",
    "feedGroupKey": "v64-sanat-suluboya-kenar-card-0",
    "feedHidden": true
  },
  {
    "key": "v64-sanat-suluboya-kenar-q4",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Beyazlık bazen eklenen boya değil, korunmuş yüzeydir",
    "text": "Bir suluboya fotoğrafındaki açık bölgeden beyaz boya kullanıldığını kesin çıkarmak güvenilir değildir.",
    "blank": "güvenilir değildir",
    "wrong": [
      "her zaman doğrudur",
      "kimyasal analizdir",
      "eserin imzasını verir"
    ],
    "explanation": "Kâğıt korunmuş veya pigment kaldırılmış olabilir; farklı teknikler benzer görünüm verir.",
    "source": "https://www.metmuseum.org/perspectives/materials-and-techniques-drawing-watercolor",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-sanat-suluboya-kenar",
      "title": "Suluboyada kenar ve kâğıt ışığı"
    },
    "lessonTitle": "Suluboyada kenar ve kâğıt ışığı",
    "feedGroupKey": "v64-sanat-suluboya-kenar-card-1",
    "feedHidden": false,
    "feedCard": {
      "title": "Beyazlık bazen eklenen boya değil, korunmuş yüzeydir",
      "text": "Saydam suluboyada kâğıdın açık rengi ışıklılık etkisine katılır. Beyaz alan korunarak, yaş pigment kaldırılarak veya farklı tekniklerle açık değerler elde edilebilir. Guaj ise daha örtücü bir etki sağlayabilir.\n\nDikkat: Açık alanın mutlaka beyaz boyayla yapıldığını varsayma; malzeme kaydı ve yakından inceleme gerekir.",
      "intro": "Saydam suluboyada kâğıdın açık rengi ışıklılık etkisine katılır.",
      "source": "https://www.metmuseum.org/perspectives/materials-and-techniques-drawing-watercolor",
      "level": "Orta-zor",
      "exams": [
        "Lise"
      ]
    }
  },
  {
    "key": "v64-sanat-suluboya-kenar-q5",
    "author": "lessogro",
    "course": "Sanat",
    "topic": "Beyazlık bazen eklenen boya değil, korunmuş yüzeydir",
    "text": "Saydam suluboyaya göre daha örtücü etki verebilen su bazlı malzeme guaj olarak adlandırılır.",
    "blank": "guaj",
    "wrong": [
      "kuru uç baskı",
      "mermer",
      "fresk sıvası"
    ],
    "explanation": "Guaj, su bazlı örtücü boya olarak suluboya kompozisyonlarıyla birlikte de kullanılabilir.",
    "source": "https://www.metmuseum.org/perspectives/materials-and-techniques-drawing-watercolor",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "Lise"
    ],
    "expansionUnit": {
      "id": "v64-sanat-suluboya-kenar",
      "title": "Suluboyada kenar ve kâğıt ışığı"
    },
    "lessonTitle": "Suluboyada kenar ve kâğıt ışığı",
    "feedGroupKey": "v64-sanat-suluboya-kenar-card-1",
    "feedHidden": true
  }
];const keys=new Set(baseFacts.map(f=>f.key));for(const f of additions)if(!keys.has(f.key)){baseFacts.push(f);keys.add(f.key);}window.StudyContentV64=Object.freeze({version:64,batch:1,cardCount:12,testCount:6,questionCount:30});})();
