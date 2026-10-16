/* Lessogro v56 · 18 ders, 144 yeni akış kartı, 72 beş soruluk set / 360 soru.
 * tools/build-content-v56.cjs ile üç editoryal JSON'dan üretilir.
 * Eski kayıtlar ve sıraları korunur; yalnız kalıcı yeni anahtarlar sona eklenir. */
(() => {
    'use strict';
    const additions = [
  {
    "key": "v56-matematik-t01-q1",
    "course": "Matematik",
    "topic": "Bileşkede tanım kümesini izlemek",
    "text": "f(x)=3x−2 ve g(x)=x² olduğunda f(g(−2)) işleminin sonucu 10 olur.",
    "blank": "10",
    "wrong": [
      "34",
      "−14",
      "16"
    ],
    "explanation": "İçteki g(−2)=4 bulunur; ardından f(4)=12−2=10 hesaplanır.",
    "source": "https://openstax.org/books/precalculus-2e/pages/1-4-composition-of-functions",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-01",
      "title": "Fonksiyonlarda işlem sırası ve ters görüntü"
    },
    "lessonTitle": "Fonksiyonlarda işlem sırası ve ters görüntü",
    "feedGroupKey": "v56-matematik-t01-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Bileşkede tanım kümesini izlemek",
      "text": "Bileşke, iki fonksiyonu çarpmak değil, birinin sonucunu diğerinin girdisi yapmaktır. Bu yüzden işlem sırası genellikle sonucu değiştirir. Önce içteki fonksiyonun tanımlı olduğu değerleri seç; sonra elde edilen çıktının dıştaki fonksiyonun tanım kümesine uyduğunu denetle. Örneğin f(x)=√x ve g(x)=x−5 için f(g(x)) ancak x≥5 olduğunda gerçektir. Buna karşılık g(f(x)) için x≥0 yeterlidir. Bir makine önce indirim, sonra sabit taşıma bedeli uyguluyorsa bu işlemlerin sırası da önem taşır. Sorularda yalnız cebirsel ifadeyi bulmakla yetinme: sadeleştirme sırasında kaybolan başlangıç kısıtlarını ayrıca koru. Bir bileşkenin aynı noktadaki iki farklı sıralamasını hesaplamak, değişme özelliğinin bulunmadığını göstermek için yeterlidir.",
      "source": "https://openstax.org/books/precalculus-2e/pages/1-4-composition-of-functions",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-matematik-t01-q2",
    "course": "Matematik",
    "topic": "Bileşkede tanım kümesini izlemek",
    "text": "f(x)=√x ve g(x)=x−7 için f(g(x)) bileşkesinin gerçek sayılarda tanımlı olması x≥7 koşulunu gerektirir.",
    "blank": "x≥7",
    "wrong": [
      "x≥0",
      "x≤7",
      "x≠7"
    ],
    "explanation": "Kök içindeki x−7 negatif olmamalıdır; dolayısıyla x−7≥0.",
    "source": "https://openstax.org/books/precalculus-2e/pages/1-4-composition-of-functions",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-01",
      "title": "Fonksiyonlarda işlem sırası ve ters görüntü"
    },
    "lessonTitle": "Fonksiyonlarda işlem sırası ve ters görüntü",
    "feedGroupKey": "v56-matematik-t01-a",
    "feedHidden": true
  },
  {
    "key": "v56-matematik-t01-q3",
    "course": "Matematik",
    "topic": "Bileşkede tanım kümesini izlemek",
    "text": "f(x)=x+4 ve g(x)=2x için f(g(x))−g(f(x)) farkı, tanımlı her x için −4 değerindedir.",
    "blank": "−4",
    "wrong": [
      "4",
      "0",
      "2x"
    ],
    "explanation": "f(g(x))=2x+4, g(f(x))=2x+8 olur; ikinci ifade birinciden çıkarılır.",
    "source": "https://openstax.org/books/precalculus-2e/pages/1-4-composition-of-functions",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-01",
      "title": "Fonksiyonlarda işlem sırası ve ters görüntü"
    },
    "lessonTitle": "Fonksiyonlarda işlem sırası ve ters görüntü",
    "feedGroupKey": "v56-matematik-t01-a",
    "feedHidden": true
  },
  {
    "key": "v56-matematik-t01-q4",
    "course": "Matematik",
    "topic": "Ters fonksiyonda aralıkları değiştirmek",
    "text": "f(x)=5x+6 fonksiyonunda çıktı 41 olduğunda bu çıktının ters görüntüsü 7 olur.",
    "blank": "7",
    "wrong": [
      "35",
      "9",
      "235"
    ],
    "explanation": "41=5x+6 eşitliğinden 5x=35 ve x=7 bulunur.",
    "source": "https://openstax.org/books/precalculus-2e/pages/1-7-inverse-functions",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-01",
      "title": "Fonksiyonlarda işlem sırası ve ters görüntü"
    },
    "lessonTitle": "Fonksiyonlarda işlem sırası ve ters görüntü",
    "feedGroupKey": "v56-matematik-t01-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Ters fonksiyonda aralıkları değiştirmek",
      "text": "Bir fonksiyonun tersi, girdiyi çıktıdan geri bulur; bu işlem sayının çarpmaya göre tersiyle karıştırılmamalıdır. f⁻¹(x), 1/f(x) demek değildir. Tersin fonksiyon olabilmesi için her çıktı yalnız bir girdiye karşılık gelmelidir. Örneğin x² bütün gerçek sayılarda bire bir değildir; tanım kümesini x≥0 ile sınırlayınca tersi √x olur. Tanım ve görüntü kümeleri ters alınırken yer değiştirir. Ücretin kilogram başına bedel ve sabit ücretten oluştuğu doğrusal bir modelde, ters fonksiyon toplam ücretten miktara ulaşır. Ters ifadeyi yazdıktan sonra hem f(f⁻¹(x)) hem f⁻¹(f(x)) bileşkelerini ilgili aralıklarda denetlemek, yanlış işaret veya eksik küme kısıtını ortaya çıkarır.",
      "source": "https://openstax.org/books/precalculus-2e/pages/1-7-inverse-functions",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-matematik-t01-q5",
    "course": "Matematik",
    "topic": "Ters fonksiyonda aralıkları değiştirmek",
    "text": "f(x)=(x−2)² fonksiyonu x≥2 aralığına kısıtlanırsa f⁻¹(25) değeri 7 olur.",
    "blank": "7",
    "wrong": [
      "−3",
      "23",
      "27"
    ],
    "explanation": "Ters fonksiyon √x+2 biçimindedir; pozitif kök dalı tanım kısıtından gelir.",
    "source": "https://openstax.org/books/precalculus-2e/pages/1-7-inverse-functions",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-01",
      "title": "Fonksiyonlarda işlem sırası ve ters görüntü"
    },
    "lessonTitle": "Fonksiyonlarda işlem sırası ve ters görüntü",
    "feedGroupKey": "v56-matematik-t01-b",
    "feedHidden": true
  },
  {
    "key": "v56-matematik-t02-q1",
    "course": "Matematik",
    "topic": "Logaritmada argüman koşullarını korumak",
    "text": "log₂(x−2)+log₂(x−5) ifadesinin gerçek sayılarda tanımlı olduğu aralık x>5 biçimindedir.",
    "blank": "x>5",
    "wrong": [
      "x>2",
      "x<2",
      "x≠5"
    ],
    "explanation": "İki argüman da pozitif olmalıdır; x>2 ve x>5 koşullarının kesişimi alınır.",
    "source": "https://openstax.org/books/precalculus-2e/pages/4-6-exponential-and-logarithmic-equations",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-02",
      "title": "Logaritmada kısıt ve denklem çözümü"
    },
    "lessonTitle": "Logaritmada kısıt ve denklem çözümü",
    "feedGroupKey": "v56-matematik-t02-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Logaritmada argüman koşullarını korumak",
      "text": "Gerçek sayılarda logaritmanın içi pozitif, tabanı pozitif ve birden farklı olmalıdır. Bu şartlar cebirsel işlemlerin sonunda kontrol edilecek bir ayrıntı değil, çözümün başlangıç parçasıdır. log₂(x−1)+log₂(x−3) ifadesinde ortak koşul x>3 olur. Çarpım kuralı uygulandığında (x−1)(x−3) pozitif görünse bile x<1 aralığı ilk ifadeye geri getirilemez. Çünkü iki negatif sayının çarpımının pozitif olması, ayrı ayrı logaritmalarını gerçek yapmaz. Bir eşitliğin karesini almak veya paydaları kaldırmak da aday kök üretebilir; adayları başlangıç koşullarından geçirmek gerekir. Bu yaklaşım, sınavda doğru cebir işlemi yapıp geçersiz kökü cevap olarak seçme hatasını önler ve çözüm kümesini açık tutar.",
      "source": "https://openstax.org/books/precalculus-2e/pages/4-6-exponential-and-logarithmic-equations",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-matematik-t02-q2",
    "course": "Matematik",
    "topic": "Logaritmada argüman koşullarını korumak",
    "text": "log₂(x−1)+log₂(x−4)=2 denkleminde başlangıç koşulları uygulandığında tek çözüm 5 olur.",
    "blank": "5",
    "wrong": [
      "0",
      "4",
      "−1"
    ],
    "explanation": "Çarpım 4 olur: x²−5x+4=4, yani x(x−5)=0. x>4 koşulu yalnız 5’i bırakır.",
    "source": "https://openstax.org/books/precalculus-2e/pages/4-6-exponential-and-logarithmic-equations",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-02",
      "title": "Logaritmada kısıt ve denklem çözümü"
    },
    "lessonTitle": "Logaritmada kısıt ve denklem çözümü",
    "feedGroupKey": "v56-matematik-t02-a",
    "feedHidden": true
  },
  {
    "key": "v56-matematik-t02-q3",
    "course": "Matematik",
    "topic": "Logaritmada argüman koşullarını korumak",
    "text": "logₓ(16)=2 denkleminde gerçek logaritma koşullarını sağlayan taban 4 olur.",
    "blank": "4",
    "wrong": [
      "−4",
      "1",
      "8"
    ],
    "explanation": "x²=16 iki cebirsel aday üretir; taban pozitif olduğundan −4 elenir.",
    "source": "https://openstax.org/books/precalculus-2e/pages/4-6-exponential-and-logarithmic-equations",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-02",
      "title": "Logaritmada kısıt ve denklem çözümü"
    },
    "lessonTitle": "Logaritmada kısıt ve denklem çözümü",
    "feedGroupKey": "v56-matematik-t02-a",
    "feedHidden": true
  },
  {
    "key": "v56-matematik-t02-q4",
    "course": "Matematik",
    "topic": "Logaritmanın çarpım ve kuvvet ilişkisi",
    "text": "log₅a=2 ve log₅b=3 ise log₅(a²/b) ifadesinin değeri 1 olur.",
    "blank": "1",
    "wrong": [
      "7",
      "−1",
      "4/3"
    ],
    "explanation": "Kuvvet ve bölüm kurallarıyla 2·log₅a−log₅b=4−3=1 elde edilir.",
    "source": "https://openstax.org/books/precalculus-2e/pages/4-5-logarithmic-properties",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-02",
      "title": "Logaritmada kısıt ve denklem çözümü"
    },
    "lessonTitle": "Logaritmada kısıt ve denklem çözümü",
    "feedGroupKey": "v56-matematik-t02-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Logaritmanın çarpım ve kuvvet ilişkisi",
      "text": "Logaritma, çarpımı toplama ve pozitif niceliklerin kuvvetini katsayıya dönüştürür. Fakat toplama işlemini terimlere ayıran benzer bir kural yoktur: log(a+b), log a+log b değildir. Örneğin log₂(8·4), 3+2=5 değerini verir; aynı gerekçe log₂(8+4) için kullanılamaz. Birim değişiminde de taban değiştirme ilişkisi kullanılabilir; logₐb ile log_ba birbirinin çarpmaya göre tersidir. Bu ifadelerde taban ve argüman şartları korunmalıdır. Bilinmeyen değerleri tek tek yaklaşık hesaplamak yerine uygun çarpım veya oranı oluşturmak çoğu kez daha etkilidir. Örneğin log₃u=2 ve log₃v=4 bilgileri, log₃(u²/v) değerini sayıları büyütmeden 2·2−4=0 olarak verir.",
      "source": "https://openstax.org/books/precalculus-2e/pages/4-5-logarithmic-properties",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-matematik-t02-q5",
    "course": "Matematik",
    "topic": "Logaritmanın çarpım ve kuvvet ilişkisi",
    "text": "log₂3·log₃8 çarpımı, taban değiştirme ilişkisiyle 3 değerine eşittir.",
    "blank": "3",
    "wrong": [
      "8",
      "6",
      "log₂24"
    ],
    "explanation": "Aradaki tabanlar sadeleşir; çarpım log₂8=3 olur.",
    "source": "https://openstax.org/books/precalculus-2e/pages/4-5-logarithmic-properties",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-02",
      "title": "Logaritmada kısıt ve denklem çözümü"
    },
    "lessonTitle": "Logaritmada kısıt ve denklem çözümü",
    "feedGroupKey": "v56-matematik-t02-b",
    "feedHidden": true
  },
  {
    "key": "v56-matematik-t03-q1",
    "course": "Matematik",
    "topic": "Açı toplamında bileşenleri birlikte kullanmak",
    "text": "a dar açı ve sin a=5/13 olduğunda sin(2a) değeri 120/169 olur.",
    "blank": "120/169",
    "wrong": [
      "25/169",
      "144/169",
      "60/169"
    ],
    "explanation": "cos a=12/13 bulunur; sin(2a)=2·sin a·cos a uygulanır.",
    "source": "https://openstax.org/books/precalculus-2e/pages/7-2-sum-and-difference-identities",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-03",
      "title": "Trigonometrik bağıntı ve üçgen yorumu"
    },
    "lessonTitle": "Trigonometrik bağıntı ve üçgen yorumu",
    "feedGroupKey": "v56-matematik-t03-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Açı toplamında bileşenleri birlikte kullanmak",
      "text": "Bir açının sinüsü veya kosinüsü, toplam açının aynı fonksiyonuna tek başına dönüşmez. sin(a+b)=sin a·cos b+cos a·sin b bağıntısı iki bileşeni birlikte kullanır. cos(a+b) içinse çarpımlar arasında eksi işareti vardır. Dar açılarda bilinen bir sinüs değerinden kosinüs pozitif kökle bulunabilir; geniş veya diğer bölgelerde işareti ayrıca belirlemek gerekir. Örneğin sin a=3/5 ve a dar açıysa cos a=4/5 olur. Bu bilgi, sin(a+30°) değerini 3√3/10+2/5 olarak verir. Çift açı sorularında da aynı toplam formülünü a=b seçerek türetmek, ezberlenen ifadeleri karıştırmayı azaltır. Önce açının bölgesini, sonra işaretleri, en son sayısal işlemi belirle.",
      "source": "https://openstax.org/books/precalculus-2e/pages/7-2-sum-and-difference-identities",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-matematik-t03-q2",
    "course": "Matematik",
    "topic": "Açı toplamında bileşenleri birlikte kullanmak",
    "text": "a dar açı ve cos a=4/5 ise cos(2a) değeri 7/25 olur.",
    "blank": "7/25",
    "wrong": [
      "−7/25",
      "16/25",
      "24/25"
    ],
    "explanation": "cos(2a)=2cos²a−1=32/25−25/25=7/25.",
    "source": "https://openstax.org/books/precalculus-2e/pages/7-2-sum-and-difference-identities",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-03",
      "title": "Trigonometrik bağıntı ve üçgen yorumu"
    },
    "lessonTitle": "Trigonometrik bağıntı ve üçgen yorumu",
    "feedGroupKey": "v56-matematik-t03-a",
    "feedHidden": true
  },
  {
    "key": "v56-matematik-t03-q3",
    "course": "Matematik",
    "topic": "Açı toplamında bileşenleri birlikte kullanmak",
    "text": "sin(75°)−sin(15°) farkı, toplam ve fark bağıntılarıyla √2/2 değerini verir.",
    "blank": "√2/2",
    "wrong": [
      "√6/2",
      "√3/2",
      "1/2"
    ],
    "explanation": "75°=45°+30° ve 15°=45°−30° yazılınca ortak terimler sadeleşir.",
    "source": "https://openstax.org/books/precalculus-2e/pages/7-2-sum-and-difference-identities",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-03",
      "title": "Trigonometrik bağıntı ve üçgen yorumu"
    },
    "lessonTitle": "Trigonometrik bağıntı ve üçgen yorumu",
    "feedGroupKey": "v56-matematik-t03-a",
    "feedHidden": true
  },
  {
    "key": "v56-matematik-t03-q4",
    "course": "Matematik",
    "topic": "Sinüs teoreminde karşılıklı eşleşme",
    "text": "Bir üçgende 30° karşısındaki kenar 9 ve 90° karşısındaki kenar b ise b değeri 18 olur.",
    "blank": "18",
    "wrong": [
      "9/2",
      "9√3",
      "27"
    ],
    "explanation": "a/sin30°=b/sin90° eşitliğinde 9/(1/2)=b/1 elde edilir.",
    "source": "https://openstax.org/books/precalculus-2e/pages/8-1-non-right-triangles-law-of-sines",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-03",
      "title": "Trigonometrik bağıntı ve üçgen yorumu"
    },
    "lessonTitle": "Trigonometrik bağıntı ve üçgen yorumu",
    "feedGroupKey": "v56-matematik-t03-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Sinüs teoreminde karşılıklı eşleşme",
      "text": "Sinüs teoreminde her kenar, karşısındaki açının sinüsüyle eşleştirilir; çizimde yan yana duran kenar ve açıyı eşlemek hatalıdır. a/sin A=b/sin B=2R ilişkisi, çevrel çemberin yarıçapını da verir. Örneğin 30° karşısındaki kenar 6 ise ortak oran 12, çevrel yarıçap 6 olur. Sinüsün dar ve geniş iki açıda aynı değeri alabilmesi, iki kenar ve karşı açı verilen bazı problemlerde iki farklı üçgen olasılığı doğurur. Bu nedenle yalnız ters sinüs hesabına bakarak tek çözüm bulunduğu varsayılmaz. Üçgenin açı toplamı ve kenar sıralaması da kontrol edilmelidir. Büyük açının karşısındaki kenarın büyük olması, sonuçların tutarlılığını hızla sınayan ek bir ölçüttür.",
      "source": "https://openstax.org/books/precalculus-2e/pages/8-1-non-right-triangles-law-of-sines",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-matematik-t03-q5",
    "course": "Matematik",
    "topic": "Sinüs teoreminde karşılıklı eşleşme",
    "text": "60° karşısındaki kenarı √300 olan bir üçgenin çevrel çember yarıçapı 10 olur.",
    "blank": "10",
    "wrong": [
      "20",
      "5",
      "10√3"
    ],
    "explanation": "√300=10√3 yazılır. a/sin A=2R bağıntısında 10√3/(√3/2)=20=2R bulunur.",
    "source": "https://openstax.org/books/precalculus-2e/pages/8-1-non-right-triangles-law-of-sines",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-03",
      "title": "Trigonometrik bağıntı ve üçgen yorumu"
    },
    "lessonTitle": "Trigonometrik bağıntı ve üçgen yorumu",
    "feedGroupKey": "v56-matematik-t03-b",
    "feedHidden": true
  },
  {
    "key": "v56-matematik-t04-q1",
    "course": "Matematik",
    "topic": "Sayma problemlerinde yasak durumu çıkarmak",
    "text": "Altı farklı kitap rafa dizilirken belirli iki kitabın yan yana olmadığı düzen sayısı 480 olur.",
    "blank": "480",
    "wrong": [
      "240",
      "600",
      "120"
    ],
    "explanation": "6!−2·5!=720−240=480; yan yana iki kitabın kendi sırası iki türlüdür.",
    "source": "https://openstax.org/books/precalculus-2e/pages/11-5-counting-principles",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-04",
      "title": "Saymada kısıt ve binom katsayıları"
    },
    "lessonTitle": "Saymada kısıt ve binom katsayıları",
    "feedGroupKey": "v56-matematik-t04-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Sayma problemlerinde yasak durumu çıkarmak",
      "text": "Bir sayma sorusunda her koşulu doğrudan sağlayan düzenleri kurmak yerine bütün durumları sayıp istenmeyenleri çıkarmak daha kısa olabilir. Beş farklı kişi sıralanırken iki belirli kişinin yan yana olmaması isteniyorsa tüm 5! düzenlerden bu ikiliyi bir blok sayan 2·4! düzen çıkarılır. Sonuç 72 olur. Burada blok içindeki iki sırayı unutmak eksik saymaya yol açar. Seçim sorularında ise sıra önem taşımıyorsa permütasyon yerine kombinasyon gerekir. Bir kurulda en az bir belirli grup üyesi bulunması koşulu, hiç bulunmaması durumunun tüm seçimlerden çıkarılmasıyla çözülebilir. Birden fazla yasak koşul varsa ortak yasakların iki kez çıkarılmamasına dikkat ederek kümeler mantığını uygula.",
      "source": "https://openstax.org/books/precalculus-2e/pages/11-5-counting-principles",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-matematik-t04-q2",
    "course": "Matematik",
    "topic": "Sayma problemlerinde yasak durumu çıkarmak",
    "text": "Dört kadın ve üç erkek arasından seçilen üç kişilik kurulun en az bir kadın içermesini sağlayan seçim sayısı 34 olur.",
    "blank": "34",
    "wrong": [
      "35",
      "31",
      "18"
    ],
    "explanation": "Tüm seçimler C(7,3)=35, yalnız erkeklerden oluşan seçim C(3,3)=1; fark 34.",
    "source": "https://openstax.org/books/precalculus-2e/pages/11-5-counting-principles",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-04",
      "title": "Saymada kısıt ve binom katsayıları"
    },
    "lessonTitle": "Saymada kısıt ve binom katsayıları",
    "feedGroupKey": "v56-matematik-t04-a",
    "feedHidden": true
  },
  {
    "key": "v56-matematik-t04-q3",
    "course": "Matematik",
    "topic": "Sayma problemlerinde yasak durumu çıkarmak",
    "text": "A, B, C, D, E harfleri birer kez kullanılarak oluşturulan ve A harfi B harfinden önce gelen dizilişlerin sayısı 60 olur.",
    "blank": "60",
    "wrong": [
      "24",
      "120",
      "48"
    ],
    "explanation": "Her sıralama A ve B yer değiştirilerek bir eşle eşlenir; 5! düzenin yarısında A önce gelir.",
    "source": "https://openstax.org/books/precalculus-2e/pages/11-5-counting-principles",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-04",
      "title": "Saymada kısıt ve binom katsayıları"
    },
    "lessonTitle": "Saymada kısıt ve binom katsayıları",
    "feedGroupKey": "v56-matematik-t04-a",
    "feedHidden": true
  },
  {
    "key": "v56-matematik-t04-q4",
    "course": "Matematik",
    "topic": "Binomda terim ile katsayıyı ayırmak",
    "text": "(2x−1)⁵ açılımında x³ teriminin katsayısı 80 olur.",
    "blank": "80",
    "wrong": [
      "−80",
      "40",
      "10"
    ],
    "explanation": "x³ için C(5,3)·2³·(−1)²=10·8=80 hesaplanır.",
    "source": "https://openstax.org/books/precalculus-2e/pages/11-6-binomial-theorem",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-04",
      "title": "Saymada kısıt ve binom katsayıları"
    },
    "lessonTitle": "Saymada kısıt ve binom katsayıları",
    "feedGroupKey": "v56-matematik-t04-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Binomda terim ile katsayıyı ayırmak",
      "text": "(a+b)ⁿ açılımında katsayıların kaynağı, n çarpandan hangilerinden b seçildiğidir. Bu nedenle aⁿ⁻ᵏbᵏ teriminin katsayısı C(n,k) olur. Ancak parantez içinde 2x veya −y bulunuyorsa bu niceliklerin kuvvetleri de katsayıya katılır. Örneğin (2+x)⁴ içinde x² katsayısı C(4,2)·2²=24 olur; yalnız C(4,2)=6 yazmak eksiktir. Tüm katsayıların toplamı için x=1, işaretli katsayı farkı için x=−1 yerine koymak kullanılabilir. Terim sayısı ile katsayı toplamı aynı büyüklük değildir. Üs negatif olmayan bir tam sayı olduğunda standart sonlu binom açılımı uygulanır; başka üslerde aynı terim sayısı varsayılmaz.",
      "source": "https://openstax.org/books/precalculus-2e/pages/11-6-binomial-theorem",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-matematik-t04-q5",
    "course": "Matematik",
    "topic": "Binomda terim ile katsayıyı ayırmak",
    "text": "(1+x)⁸ açılımındaki çift kuvvetli terimlerin katsayıları toplamı 128 olur.",
    "blank": "128",
    "wrong": [
      "256",
      "64",
      "8"
    ],
    "explanation": "P(1)=256 ve P(−1)=0; çift katsayılar toplamı [P(1)+P(−1)]/2=128.",
    "source": "https://openstax.org/books/precalculus-2e/pages/11-6-binomial-theorem",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-matematik-04",
      "title": "Saymada kısıt ve binom katsayıları"
    },
    "lessonTitle": "Saymada kısıt ve binom katsayıları",
    "feedGroupKey": "v56-matematik-t04-b",
    "feedHidden": true
  },
  {
    "key": "v56-fizik-t01-q1",
    "course": "Fizik",
    "topic": "Dengede kuvvet toplamı ve moment",
    "text": "Ağırlıksız, 5 m uzunluğunda yatay kiriş uçlarından desteklenmiştir. Soldan 2 m uzaktaki 100 N yük nedeniyle sağ destek kuvveti 40 N olur.",
    "blank": "40 N",
    "wrong": [
      "20 N",
      "60 N",
      "100 N"
    ],
    "explanation": "Sol uç etrafında tork dengesi: sağ kuvvet·5=100·2; sağ destek 40 N taşır.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/12-1-conditions-for-static-equilibrium",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-01",
      "title": "Denge ve sıvı içinde kuvvet yorumu"
    },
    "lessonTitle": "Denge ve sıvı içinde kuvvet yorumu",
    "feedGroupKey": "v56-fizik-t01-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Dengede kuvvet toplamı ve moment",
      "text": "Bir çubuğun durması, yalnız aşağı ve yukarı kuvvetlerin birbirini dengelemesiyle açıklanamaz; dönmeye neden olan toplam tork da sıfır olmalıdır. İki desteğe oturan bir kirişte toplam destek kuvveti toplam ağırlığı verir, yükün konumu ise bu kuvvetlerin nasıl paylaşılacağını belirler. Örneğin ağırlıksız dört metrelik bir kirişin sol ucundan bir metre uzağa 80 N yük konursa sağ destek 20 N, sol destek 60 N taşır. Tork hesabında uzaklık, kuvvetin doğrultusuna olan dik uzaklıktır. Kuvvet uygulama noktası ile eksen arasındaki her uzunluk doğrudan kuvvet kolu değildir. Uygun eksen seçmek bilinmeyen bir destek kuvvetinin torkunu sıfırlayarak işlemi azaltır.",
      "source": "https://openstax.org/books/university-physics-volume-1/pages/12-1-conditions-for-static-equilibrium",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ]
    }
  },
  {
    "key": "v56-fizik-t01-q2",
    "course": "Fizik",
    "topic": "Dengede kuvvet toplamı ve moment",
    "text": "Bir eksene 0,8 m uzaklıktan, bu uzaklık doğrultusuyla 30° açı yapan 50 N kuvvetin tork büyüklüğü 20 N·m olur.",
    "blank": "20 N·m",
    "wrong": [
      "40 N·m",
      "25 N·m",
      "80 N·m"
    ],
    "explanation": "Tork=rFsinθ=0,8·50·sin30°=20 N·m; dik kuvvet bileşeni kullanılır.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/12-1-conditions-for-static-equilibrium",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-01",
      "title": "Denge ve sıvı içinde kuvvet yorumu"
    },
    "lessonTitle": "Denge ve sıvı içinde kuvvet yorumu",
    "feedGroupKey": "v56-fizik-t01-a",
    "feedHidden": true
  },
  {
    "key": "v56-fizik-t01-q3",
    "course": "Fizik",
    "topic": "Dengede kuvvet toplamı ve moment",
    "text": "Ağırlıksız bir çubukta dayanağın soluna 0,4 m uzakta 90 N yük asılıdır. Sağda 0,6 m uzaktaki dengeleyici yükün ağırlığı 60 N olmalıdır.",
    "blank": "60 N",
    "wrong": [
      "135 N",
      "36 N",
      "150 N"
    ],
    "explanation": "Zıt torklar eşitlenir: 90·0,4=F·0,6; buradan F=60 N.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/12-1-conditions-for-static-equilibrium",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-01",
      "title": "Denge ve sıvı içinde kuvvet yorumu"
    },
    "lessonTitle": "Denge ve sıvı içinde kuvvet yorumu",
    "feedGroupKey": "v56-fizik-t01-a",
    "feedHidden": true
  },
  {
    "key": "v56-fizik-t01-q4",
    "course": "Fizik",
    "topic": "Kaldırma kuvvetinden batma oranına",
    "text": "Yoğunluğu 750 kg/m³ olan homojen bir cisim, yoğunluğu 1000 kg/m³ olan sıvıda serbestçe yüzerken hacminin %75 kadarı batar.",
    "blank": "%75",
    "wrong": [
      "%25",
      "%50",
      "%100"
    ],
    "explanation": "Yüzmede ρcisim·V=ρsıvı·Vbatan; oran 750/1000=0,75 olur.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-01",
      "title": "Denge ve sıvı içinde kuvvet yorumu"
    },
    "lessonTitle": "Denge ve sıvı içinde kuvvet yorumu",
    "feedGroupKey": "v56-fizik-t01-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Kaldırma kuvvetinden batma oranına",
      "text": "Serbestçe yüzen bir cisim için kaldırma kuvveti ağırlığa eşittir; cismin tüm hacmi değil yalnız batan hacim sıvı yer değiştirir. Homojen bir cismin batan hacim oranı, cisim yoğunluğunun sıvı yoğunluğuna oranıdır. Örneğin yoğunluğu suyun yoğunluğunun 0,7 katı olan cisim, hacminin yüzde 70’i batmış olarak yüzer. Tam batırılıp bir dinamometreyle tutulduğunda ise görünür ağırlık, gerçek ağırlık ile kaldırma kuvvetinin farkıdır. Cismin derinliği arttıkça sıvı basıncı artsa da sıkıştırılamaz sıvıda tamamen batmış, hacmi değişmeyen cisme etkiyen kaldırma kuvveti sırf bu yüzden artmaz. Yüzme problemlerinde ip gerilmesi veya taban teması varsa serbest yüzme eşitliğini doğrudan kullanma.",
      "source": "https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ]
    }
  },
  {
    "key": "v56-fizik-t01-q5",
    "course": "Fizik",
    "topic": "Kaldırma kuvvetinden batma oranına",
    "text": "Havadaki ağırlığı 36 N olan cisim tamamen sıvıya batırıldığında dinamometre 24 N gösteriyorsa kaldırma kuvveti 12 N olur.",
    "blank": "12 N",
    "wrong": [
      "24 N",
      "36 N",
      "60 N"
    ],
    "explanation": "Dengede gerilme+kaldırma=ağırlık; Fk=36−24=12 N.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-01",
      "title": "Denge ve sıvı içinde kuvvet yorumu"
    },
    "lessonTitle": "Denge ve sıvı içinde kuvvet yorumu",
    "feedGroupKey": "v56-fizik-t01-b",
    "feedHidden": true
  },
  {
    "key": "v56-fizik-t02-q1",
    "course": "Fizik",
    "topic": "Isıl dengede enerji paylaşımı",
    "text": "Isı kaybı ve kap ısısı ihmal edildiğinde 100 g, 80 °C su ile 300 g, 20 °C suyun denge sıcaklığı 35 °C olur.",
    "blank": "35 °C",
    "wrong": [
      "50 °C",
      "40 °C",
      "60 °C"
    ],
    "explanation": "Aynı öz ısılar sadeleşir: (100·80+300·20)/400=35 °C.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-02",
      "title": "Isıl denge ve gaz durumları"
    },
    "lessonTitle": "Isıl denge ve gaz durumları",
    "feedGroupKey": "v56-fizik-t02-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Isıl dengede enerji paylaşımı",
      "text": "Isı alışverişinde sıcaklık ortalaması alınmadan önce kütle ve öz ısılar dikkate alınır. Dışarıya ısı kaçırmayan, kap ısısı ihmal edilen iki sıvı karışımında sıcak cismin verdiği enerji soğuğun aldığı enerjiye eşittir. Aynı maddeden 200 g su 70 °C, 300 g su 20 °C ise denge sıcaklığı 40 °C bulunur. Farklı maddelerde yalnız kütlelerin ağırlıklı ortalaması yeterli değildir; ısı sığası mc kullanılmalıdır. Ayrıca hâl değişimi varsa alınan enerji sıcaklık yerine faz değişimine harcanabilir. Buzlu su problemlerinde önce buzun tamamen eriyip erimediğini kontrol etmek bu yüzden önemlidir. Enerji denklemini yazarken başlangıç sıcaklığı, son sıcaklık ve birimleri açıkça ayırmak işaret hatalarını azaltır.",
      "source": "https://openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ]
    }
  },
  {
    "key": "v56-fizik-t02-q2",
    "course": "Fizik",
    "topic": "Isıl dengede enerji paylaşımı",
    "text": "Öz ısısı 400 J/(kg·°C) olan 0,5 kg metalin sıcaklığını 30 °C artırmak için gereken enerji 6000 J olur.",
    "blank": "6000 J",
    "wrong": [
      "600 J",
      "12000 J",
      "24000 J"
    ],
    "explanation": "Hâl değişimi yoksa Q=mcΔT=0,5·400·30=6000 J.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-02",
      "title": "Isıl denge ve gaz durumları"
    },
    "lessonTitle": "Isıl denge ve gaz durumları",
    "feedGroupKey": "v56-fizik-t02-a",
    "feedHidden": true
  },
  {
    "key": "v56-fizik-t02-q3",
    "course": "Fizik",
    "topic": "Isıl dengede enerji paylaşımı",
    "text": "Isıca yalıtılmış kapta ısı sığaları 2C ve C olan iki cisim sırasıyla 90 °C ve 30 °C’dedir. Hâl değişimi yoksa son sıcaklık 70 °C olur.",
    "blank": "70 °C",
    "wrong": [
      "60 °C",
      "50 °C",
      "80 °C"
    ],
    "explanation": "2C(90−T)=C(T−30); 180−2T=T−30 ve T=70 °C.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-02",
      "title": "Isıl denge ve gaz durumları"
    },
    "lessonTitle": "Isıl denge ve gaz durumları",
    "feedGroupKey": "v56-fizik-t02-a",
    "feedHidden": true
  },
  {
    "key": "v56-fizik-t02-q4",
    "course": "Fizik",
    "topic": "İdeal gazda sıcaklığı Kelvin ile okumak",
    "text": "Mol sayısı ve hacmi sabit ideal gaz 300 K’den 450 K’ye çıkarılırsa basıncı başlangıcının 1,5 katı olur.",
    "blank": "1,5",
    "wrong": [
      "0,5",
      "2",
      "3"
    ],
    "explanation": "P/T sabittir; P₂/P₁=450/300=1,5.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/2-1-molecular-model-of-an-ideal-gas",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-02",
      "title": "Isıl denge ve gaz durumları"
    },
    "lessonTitle": "Isıl denge ve gaz durumları",
    "feedGroupKey": "v56-fizik-t02-b",
    "feedHidden": false,
    "feedCard": {
      "title": "İdeal gazda sıcaklığı Kelvin ile okumak",
      "text": "İdeal gaz bağıntısı basıncı, hacmi, madde miktarını ve mutlak sıcaklığı ilişkilendirir. Aynı gaz örneğinde iki durumu karşılaştırırken PV/T sabittir; ancak sıcaklık mutlaka Kelvin cinsinden kullanılmalıdır. 27 °C’den 327 °C’ye ısıtmak, 300 K’den 600 K’ye çıkmak demektir. Sabit hacimde basınç iki katına yükselir; 327/27 oranı kullanılmaz. Sabit basınçta ise hacim mutlak sıcaklıkla orantılıdır. Kap açılıyor veya gaz ekleniyorsa mol sayısı sabit kabul edilemez. Ayrıca ideal yaklaşım, gazların her koşulda kusursuz davrandığı anlamına gelmez; yüksek basınç ve yoğunlaşmaya yakın koşullarda tanecik hacmi ile etkileşimler önem kazanabilir. Sorunun sabit tuttuğu büyüklükleri önceden işaretlemek yanlış orantıyı önler.",
      "source": "https://openstax.org/books/university-physics-volume-2/pages/2-1-molecular-model-of-an-ideal-gas",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ]
    }
  },
  {
    "key": "v56-fizik-t02-q5",
    "course": "Fizik",
    "topic": "İdeal gazda sıcaklığı Kelvin ile okumak",
    "text": "Aynı miktar ideal gazın basıncı iki katına, Kelvin sıcaklığı üç katına çıkarılırsa son hacmi ilk hacmin 3/2 katı olur.",
    "blank": "3/2",
    "wrong": [
      "2/3",
      "6",
      "1/6"
    ],
    "explanation": "P₁V₁/T₁=P₂V₂/T₂; hacim oranı sıcaklık oranının basınç oranına bölünmesidir.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/2-1-molecular-model-of-an-ideal-gas",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-02",
      "title": "Isıl denge ve gaz durumları"
    },
    "lessonTitle": "Isıl denge ve gaz durumları",
    "feedGroupKey": "v56-fizik-t02-b",
    "feedHidden": true
  },
  {
    "key": "v56-fizik-t03-q1",
    "course": "Fizik",
    "topic": "Duran dalgada düğüm sayısından frekansa",
    "text": "İki ucu sabit 1,5 m telde dalga hızı 180 m/s ise temel frekans 60 Hz olur.",
    "blank": "60 Hz",
    "wrong": [
      "120 Hz",
      "180 Hz",
      "270 Hz"
    ],
    "explanation": "Temel modda λ=2L=3 m; f=v/λ=180/3=60 Hz.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/16-6-standing-waves-and-resonance",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-03",
      "title": "Dalgalarda sınır koşulu ve gözlenen frekans"
    },
    "lessonTitle": "Dalgalarda sınır koşulu ve gözlenen frekans",
    "feedGroupKey": "v56-fizik-t03-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Duran dalgada düğüm sayısından frekansa",
      "text": "İki ucu sabit bir telde uçlar düğüm noktasıdır. Tel boyuna yarım dalga boylarının tam sayısı sığar; n’inci harmonikte L=nλ/2 ve f=nv/(2L) olur. Temel frekans en küçük frekanstır; ikinci harmonik iki kat frekansta iki karın taşır. Titreşim frekansı artınca aynı tel üzerindeki dalga hızı kendiliğinden artmış sayılmaz: hız, gerilme ve birim uzunluk başına kütleyle belirlenir. Örneğin L=1 m ve v=120 m/s olan telin temel frekansı 60 Hz’dir. Borularda ise açık ve kapalı uçların sınır koşulları farklıdır; iki ucu sabit telin bütün harmonik dizisini tek ucu kapalı boruya taşımak yanlıştır. Önce ortamı ve uçların hareket koşullarını belirle.",
      "source": "https://openstax.org/books/university-physics-volume-1/pages/16-6-standing-waves-and-resonance",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-fizik-t03-q2",
    "course": "Fizik",
    "topic": "Duran dalgada düğüm sayısından frekansa",
    "text": "İki ucu sabit telin üçüncü harmoniğinde uçlar dahil toplam düğüm sayısı 4 olur.",
    "blank": "4",
    "wrong": [
      "2",
      "3",
      "6"
    ],
    "explanation": "Üç yarım dalga, üç karın ve uçlarla birlikte dört düğüm oluşturur.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/16-6-standing-waves-and-resonance",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-03",
      "title": "Dalgalarda sınır koşulu ve gözlenen frekans"
    },
    "lessonTitle": "Dalgalarda sınır koşulu ve gözlenen frekans",
    "feedGroupKey": "v56-fizik-t03-a",
    "feedHidden": true
  },
  {
    "key": "v56-fizik-t03-q3",
    "course": "Fizik",
    "topic": "Duran dalgada düğüm sayısından frekansa",
    "text": "Uzunluğu ve birim uzunluk kütlesi değişmeyen ideal telin gerilmesi dokuz katına çıkarılırsa temel frekansı 3 katına çıkar.",
    "blank": "3",
    "wrong": [
      "9",
      "81",
      "1/3"
    ],
    "explanation": "v=√(F/μ), dolayısıyla frekans gerilmenin kareköküyle değişir.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/16-6-standing-waves-and-resonance",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-03",
      "title": "Dalgalarda sınır koşulu ve gözlenen frekans"
    },
    "lessonTitle": "Dalgalarda sınır koşulu ve gözlenen frekans",
    "feedGroupKey": "v56-fizik-t03-a",
    "feedHidden": true
  },
  {
    "key": "v56-fizik-t03-q4",
    "course": "Fizik",
    "topic": "Doppler hesabında kaynak ile gözlemciyi ayırmak",
    "text": "Durgun 600 Hz ses kaynağına 34 m/s hızla yaklaşan gözlemci, ses hızı 340 m/s ise 660 Hz frekans duyar.",
    "blank": "660 Hz",
    "wrong": [
      "540 Hz",
      "600 Hz",
      "720 Hz"
    ],
    "explanation": "Durgun kaynakta f′=600·(340+34)/340=660 Hz.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-03",
      "title": "Dalgalarda sınır koşulu ve gözlenen frekans"
    },
    "lessonTitle": "Dalgalarda sınır koşulu ve gözlenen frekans",
    "feedGroupKey": "v56-fizik-t03-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Doppler hesabında kaynak ile gözlemciyi ayırmak",
      "text": "Sesin Doppler etkisi, gözlenen frekansın kaynak ve gözlemcinin ortama göre hareketine bağlı değişmesidir. Durgun kaynak için ona yaklaşan gözlemci, bir saniyede daha çok dalga cephesiyle karşılaşır. Kaynağın frekansı f ve ses hızı v ise doğrudan yaklaşan gözlemcide f′=f(v+vg)/v olur. Kaynak hareketliyse dalga cephelerinin aralığı da değişir; bu kez aynı formüle gözlemci hızı yerine kaynak hızı yazılamaz. Örneğin v=340 m/s ve gözlemci yaklaşma hızı 34 m/s olduğunda frekans yüzde 10 artar. Sesin ortamdaki hızı, yalnız gözlemci hızlandı diye değişmez. İşaretleri ezberlemek yerine yaklaşma ve uzaklaşmanın alınan cephe sayısını nasıl etkilediğini düşünmek daha güvenlidir.",
      "source": "https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-fizik-t03-q5",
    "course": "Fizik",
    "topic": "Doppler hesabında kaynak ile gözlemciyi ayırmak",
    "text": "Durgun gözlemciden 34 m/s hızla uzaklaşan 550 Hz kaynak için ses hızı 340 m/s alınırsa gözlenen frekans 500 Hz olur.",
    "blank": "500 Hz",
    "wrong": [
      "605 Hz",
      "495 Hz",
      "550 Hz"
    ],
    "explanation": "Uzaklaşan kaynak dalga boyunu artırır; f′=550·340/(340+34)=500 Hz.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-03",
      "title": "Dalgalarda sınır koşulu ve gözlenen frekans"
    },
    "lessonTitle": "Dalgalarda sınır koşulu ve gözlenen frekans",
    "feedGroupKey": "v56-fizik-t03-b",
    "feedHidden": true
  },
  {
    "key": "v56-fizik-t04-q1",
    "course": "Fizik",
    "topic": "Fotoelektrikte enerji ile elektron sayısı",
    "text": "İş fonksiyonu 2,5 eV olan metale 6 eV enerjili fotonlar gönderildiğinde en büyük elektron kinetik enerjisi 3,5 eV olur.",
    "blank": "3,5 eV",
    "wrong": [
      "8,5 eV",
      "2,4 eV",
      "6 eV"
    ],
    "explanation": "Kmax=Efoton−W=6−2,5=3,5 eV.",
    "source": "https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-04",
      "title": "Modern fizik ve manyetik yörünge"
    },
    "lessonTitle": "Modern fizik ve manyetik yörünge",
    "feedGroupKey": "v56-fizik-t04-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Fotoelektrikte enerji ile elektron sayısı",
      "text": "Fotoelektrik olayda tek fotonun enerjisi hf, metalden elektron koparmak için gereken iş fonksiyonuyla karşılaştırılır. Eşik frekansın altındaki ışığı daha şiddetli yapmak, ideal tek foton modelinde elektron koparmaya yetmez. Eşik aşılırsa en büyük kinetik enerji hf−W olur. Aynı frekansta şiddeti artırmak ise genellikle kopan elektron sayısını ve akımı artırır; en hızlı elektronun enerjisini artırmaz. Örneğin 5 eV foton ve 2 eV iş fonksiyonu için en büyük kinetik enerji 3 eV, durdurma gerilimi 3 V olur. Bu iki sayının birimleri farklıdır. Bir elektronun enerji bilançosu ile bir saniyede kopan toplam elektron sayısını ayrı düşünmek, grafiklerde frekans ve şiddet etkilerinin karıştırılmasını önler.",
      "source": "https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-fizik-t04-q2",
    "course": "Fizik",
    "topic": "Fotoelektrikte enerji ile elektron sayısı",
    "text": "Eşik frekansın üstündeki ışığın frekansı sabitken şiddeti artırıldığında, ideal fotoelektrik deneyde en büyük kinetik enerji değişmez.",
    "blank": "değişmez",
    "wrong": [
      "iki katına çıkar",
      "sıfıra iner",
      "şiddetle doğrusal artar"
    ],
    "explanation": "Her fotonun enerjisi sabittir; şiddet artışı foton sayısını, dolayısıyla elektron sayısını etkiler.",
    "source": "https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-04",
      "title": "Modern fizik ve manyetik yörünge"
    },
    "lessonTitle": "Modern fizik ve manyetik yörünge",
    "feedGroupKey": "v56-fizik-t04-a",
    "feedHidden": true
  },
  {
    "key": "v56-fizik-t04-q3",
    "course": "Fizik",
    "topic": "Fotoelektrikte enerji ile elektron sayısı",
    "text": "Fotoelektronları durdurmak için 1,8 V ters gerilim gerekiyorsa elektronların en büyük kinetik enerjisi 1,8 eV olur.",
    "blank": "1,8 eV",
    "wrong": [
      "0,9 eV",
      "3,6 eV",
      "1,8 J"
    ],
    "explanation": "Elektron için Kmax=eVdur; elektronvolt cinsinde enerji, volt cinsindeki gerilimle aynı sayısal değerdedir.",
    "source": "https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-04",
      "title": "Modern fizik ve manyetik yörünge"
    },
    "lessonTitle": "Modern fizik ve manyetik yörünge",
    "feedGroupKey": "v56-fizik-t04-a",
    "feedHidden": true
  },
  {
    "key": "v56-fizik-t04-q4",
    "course": "Fizik",
    "topic": "Manyetik kuvvetin iş yapmadığı yörünge",
    "text": "Aynı yük ve kütleli parçacıkların düzgün manyetik alana dik hızları v ve 3v ise yörünge yarıçaplarının oranı r₂/r₁=3 olur.",
    "blank": "3",
    "wrong": [
      "9",
      "1/3",
      "1"
    ],
    "explanation": "r=mv/(|q|B) bağıntısında diğer büyüklükler sabitken yarıçap hızla doğru orantılıdır.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-04",
      "title": "Modern fizik ve manyetik yörünge"
    },
    "lessonTitle": "Modern fizik ve manyetik yörünge",
    "feedGroupKey": "v56-fizik-t04-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Manyetik kuvvetin iş yapmadığı yörünge",
      "text": "Düzgün manyetik alana dik hızla giren yüklü parçacıkta manyetik kuvvet hıza diktir. Bu kuvvet sürati değil, hızın yönünü değiştirir; parçacık çembersel hareket yapar. Manyetik kuvvet merkezcil kuvvete eşitlenince r=mv/(|q|B) bulunur. Aynı kütle ve yükte hız iki katına çıkarsa yarıçap da iki katına çıkar, fakat dolanım periyodu T=2πm/(|q|B) değişmez. Hızın alana paralel bileşeni varsa helis hareketi oluşabilir; bütün hızı dik bileşenmiş gibi kullanmak yanlıştır. Ayrıca elektrik alanı yokken manyetik alanın parçacığa sürekli enerji kazandırdığı söylenemez. İş için kuvvetin yer değiştirme doğrultusundaki bileşeni gerekir; anlık manyetik kuvvette bu bileşen sıfırdır.",
      "source": "https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-fizik-t04-q5",
    "course": "Fizik",
    "topic": "Manyetik kuvvetin iş yapmadığı yörünge",
    "text": "Yalnız düzgün manyetik alan etkisinde, alana dik giren yüklü parçacığın kinetik enerjisi sabit kalır.",
    "blank": "sabit",
    "wrong": [
      "doğrusal artan",
      "doğrusal azalan",
      "periyodik sıfırlanan"
    ],
    "explanation": "Manyetik kuvvet hıza diktir; iş yapmadığından kinetik enerji değişmez.",
    "source": "https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-fizik-04",
      "title": "Modern fizik ve manyetik yörünge"
    },
    "lessonTitle": "Modern fizik ve manyetik yörünge",
    "feedGroupKey": "v56-fizik-t04-b",
    "feedHidden": true
  },
  {
    "key": "v56-kimya-t01-q1",
    "course": "Kimya",
    "topic": "Tepkime bölümünden denge yönünü bulmak",
    "text": "A(g)⇌2B(g) dengesi için Kc=8 iken [A]=0,5 M ve [B]=1 M anlık değerleri Qc=2 sonucunu verir; net yön ürünler yönüdür.",
    "blank": "ürünler",
    "wrong": [
      "girenler",
      "tepkimesizlik",
      "yalnız katalizör"
    ],
    "explanation": "Qc=[B]²/[A]=1/0,5=2<8 olduğundan ileri yönde ilerleme gerekir.",
    "source": "https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-01",
      "title": "Dengeyi nicel ve nitel yorumlamak"
    },
    "lessonTitle": "Dengeyi nicel ve nitel yorumlamak",
    "feedGroupKey": "v56-kimya-t01-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Tepkime bölümünden denge yönünü bulmak",
      "text": "Denge sabiti K, belirli sıcaklıkta dengedeki bileşimi tanımlar; tepkime bölümü Q ise karışımın o andaki bileşiminden hesaplanır. Q<K ise ürünler göreli olarak yetersizdir ve net tepkime ürün yönünde ilerler. Q>K olduğunda ters yön baskındır. Q=K, ileri ve geri tepkimelerin durduğunu değil hızlarının eşit olduğunu gösterir. Örneğin A⇌B için K=4, başlangıçta [B]/[A]=1 ise B oluşumu artar. Katı ve saf sıvılar uygun heterojen denge ifadesine derişim çarpanı olarak yazılmaz; gaz ve çözünmüş türlerin stokiyometrik katsayıları ise üs olur. Bir denklemi ters çevirmek K’yı da ters çevirir; bütün katsayıları ikiyle çarpmak yeni denge sabitini K² yapar.",
      "source": "https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-kimya-t01-q2",
    "course": "Kimya",
    "topic": "Tepkime bölümünden denge yönünü bulmak",
    "text": "A⇌B tepkimesinin belirli sıcaklıktaki denge sabiti 5 ise B⇌A tepkimesinin aynı sıcaklıktaki sabiti 1/5 olur.",
    "blank": "1/5",
    "wrong": [
      "5",
      "25",
      "−5"
    ],
    "explanation": "Denklem ters çevrildiğinde denge ifadesi de ters döner; Kters=1/K.",
    "source": "https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-01",
      "title": "Dengeyi nicel ve nitel yorumlamak"
    },
    "lessonTitle": "Dengeyi nicel ve nitel yorumlamak",
    "feedGroupKey": "v56-kimya-t01-a",
    "feedHidden": true
  },
  {
    "key": "v56-kimya-t01-q3",
    "course": "Kimya",
    "topic": "Tepkime bölümünden denge yönünü bulmak",
    "text": "A⇌B için denge sabiti 3 verildiğinde 2A⇌2B tepkimesinin aynı sıcaklıktaki denge sabiti 9 olur.",
    "blank": "9",
    "wrong": [
      "6",
      "3/2",
      "1/9"
    ],
    "explanation": "Tüm katsayılar iki katına çıkınca denge ifadesi karesine yükselir; yeni K=3².",
    "source": "https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-01",
      "title": "Dengeyi nicel ve nitel yorumlamak"
    },
    "lessonTitle": "Dengeyi nicel ve nitel yorumlamak",
    "feedGroupKey": "v56-kimya-t01-a",
    "feedHidden": true
  },
  {
    "key": "v56-kimya-t01-q4",
    "course": "Kimya",
    "topic": "Basınç ve sıcaklık aynı tür etki değildir",
    "text": "N₂(g)+3H₂(g)⇌2NH₃(g) dengesinde sıcaklık sabitken hacim azaltılırsa denge NH₃ yönüne kayar.",
    "blank": "NH₃",
    "wrong": [
      "N₂",
      "H₂",
      "değişmeme"
    ],
    "explanation": "Gaz mol katsayıları girenlerde 4, ürünlerde 2’dir; sıkıştırma daha az gaz molü bulunan tarafı destekler.",
    "source": "https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-01",
      "title": "Dengeyi nicel ve nitel yorumlamak"
    },
    "lessonTitle": "Dengeyi nicel ve nitel yorumlamak",
    "feedGroupKey": "v56-kimya-t01-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Basınç ve sıcaklık aynı tür etki değildir",
      "text": "Dengedeki gaz karışımının hacmini azaltmak bütün kısmi basınçları artırır. Mol sayısı az olan gaz tarafı genellikle desteklenir; ancak iki taraftaki toplam gaz katsayıları eşitse hacim değişimi denge yönünü değiştirmeyebilir. Sabit sıcaklıktaki bu işlem K’yı değiştirmez. Sıcaklık değişimi ise denge sabitini etkiler: ileri yön ekzotermikse ısıtmak ters yönü destekler. Katalizör ileri ve geri süreçleri hızlandırarak dengeye ulaşma süresini azaltır, denge bileşimini ve K’yı değiştirmez. Örneğin N₂+3H₂⇌2NH₃ için sıkıştırma amonyak oluşumunu destekler; aynı gerekçe H₂+I₂⇌2HI için kullanılamaz. Soruda basıncın hacim azaltılarak mı yoksa başka gaz eklenerek mi değiştirildiğini ayrıca okumak gerekir.",
      "source": "https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-kimya-t01-q5",
    "course": "Kimya",
    "topic": "Basınç ve sıcaklık aynı tür etki değildir",
    "text": "İleri yönü ekzotermik olan bir dengede sıcaklık artırılırsa ileri tepkimenin denge sabiti azalır.",
    "blank": "azalır",
    "wrong": [
      "artar",
      "aynı kalır",
      "sıfıra zorlanır"
    ],
    "explanation": "Isı ürün gibi düşünülebilir; sıcaklık artışı girenleri destekler ve ürün/giren denge oranını azaltır.",
    "source": "https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-01",
      "title": "Dengeyi nicel ve nitel yorumlamak"
    },
    "lessonTitle": "Dengeyi nicel ve nitel yorumlamak",
    "feedGroupKey": "v56-kimya-t01-b",
    "feedHidden": true
  },
  {
    "key": "v56-kimya-t02-q1",
    "course": "Kimya",
    "topic": "Tampon kapasitesi ile pH aynı değildir",
    "text": "pKa değeri 4 olan tamponda eşlenik bazın zayıf aside oranı 10 ise yaklaşık pH değeri 5 olur.",
    "blank": "5",
    "wrong": [
      "3",
      "4",
      "14"
    ],
    "explanation": "pH=pKa+log10=4+1=5; oran boyutsuzdur.",
    "source": "https://openstax.org/books/chemistry-2e/pages/14-6-buffers",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-02",
      "title": "Asit-baz sistemlerinde miktar hesabı"
    },
    "lessonTitle": "Asit-baz sistemlerinde miktar hesabı",
    "feedGroupKey": "v56-kimya-t02-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Tampon kapasitesi ile pH aynı değildir",
      "text": "Zayıf asit ile eşlenik bazını birlikte içeren tampon, eklenen küçük miktardaki asit veya bazı tüketerek pH değişimini sınırlar. Henderson–Hasselbalch yaklaşımında pH=pKa+log([baz]/[asit]) olur. Oran bire eşitse pH yaklaşık pKa’dır; bu değer çözeltinin mutlaka nötr olduğunu göstermez. İki tamponun oranı aynıysa pH’ları yakın olabilir, ancak toplam madde miktarı fazla olanın tampon kapasitesi daha yüksektir. Örneğin eşit hacimde asit ve bazın her birinden 0,1 mol bulunan sistem, her birinden 0,01 mol bulunan sisteme göre daha çok ek asit karşılayabilir. Kuvvetli asit eklendiğinde önce eşlenik bazın azalıp zayıf asidin arttığı mol hesabını yap; başlangıç oranını doğrudan yeniden kullanma.",
      "source": "https://openstax.org/books/chemistry-2e/pages/14-6-buffers",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-kimya-t02-q2",
    "course": "Kimya",
    "topic": "Tampon kapasitesi ile pH aynı değildir",
    "text": "0,20 mol zayıf asit ve 0,20 mol eşlenik baz içeren tampona 0,05 mol H⁺ eklendiğinde, tepkime sonrası baz/asit mol oranı 3/5 olur.",
    "blank": "3/5",
    "wrong": [
      "1",
      "5/3",
      "1/4"
    ],
    "explanation": "Baz 0,15 mole iner, asit 0,25 mole çıkar; oran 0,15/0,25=3/5.",
    "source": "https://openstax.org/books/chemistry-2e/pages/14-6-buffers",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-02",
      "title": "Asit-baz sistemlerinde miktar hesabı"
    },
    "lessonTitle": "Asit-baz sistemlerinde miktar hesabı",
    "feedGroupKey": "v56-kimya-t02-a",
    "feedHidden": true
  },
  {
    "key": "v56-kimya-t02-q3",
    "course": "Kimya",
    "topic": "Tampon kapasitesi ile pH aynı değildir",
    "text": "Eşit hacimde ve aynı baz/asit oranındaki iki tampondan toplam derişimi daha yüksek olanın tampon kapasitesi daha büyüktür.",
    "blank": "büyüktür",
    "wrong": [
      "küçüktür",
      "sıfırdır",
      "oran nedeniyle aynıdır"
    ],
    "explanation": "Eklenen asit veya bazı tüketebilecek daha fazla mol bulunduğundan kapasite artar; pH aynı kalabilir.",
    "source": "https://openstax.org/books/chemistry-2e/pages/14-6-buffers",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-02",
      "title": "Asit-baz sistemlerinde miktar hesabı"
    },
    "lessonTitle": "Asit-baz sistemlerinde miktar hesabı",
    "feedGroupKey": "v56-kimya-t02-a",
    "feedHidden": true
  },
  {
    "key": "v56-kimya-t02-q4",
    "course": "Kimya",
    "topic": "Titrasyonda eşdeğerlik ile nötrlük ayrımı",
    "text": "25 mL, 0,20 M tek protonlu kuvvetli asidi 0,10 M NaOH ile eşdeğerliğe getirmek için 50 mL baz gerekir.",
    "blank": "50 mL",
    "wrong": [
      "12,5 mL",
      "25 mL",
      "100 mL"
    ],
    "explanation": "Asit 5 mmol içerir; 1:1 tepkimede Vbaz=5 mmol/(0,10 mmol/mL)=50 mL.",
    "source": "https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-02",
      "title": "Asit-baz sistemlerinde miktar hesabı"
    },
    "lessonTitle": "Asit-baz sistemlerinde miktar hesabı",
    "feedGroupKey": "v56-kimya-t02-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Titrasyonda eşdeğerlik ile nötrlük ayrımı",
      "text": "Titrasyonda eşdeğerlik noktası, tepkime denklemine uygun asit ve baz miktarlarının karşılandığı noktadır. Bu tanım her zaman pH=7 anlamına gelmez. Kuvvetli asit-kuvvetli baz titrasyonunda 25 °C’de yaklaşık nötr çözelti oluşurken zayıf asit-kuvvetli baz titrasyonunda eşlenik bazın hidrolizi pH’ı yükseltebilir. Eşdeğerlik öncesinde ve sonrasında hangi türün fazla kaldığını mol hesabıyla belirlemek gerekir. Örneğin 20 mL, 0,10 M tek protonlu kuvvetli asit 2 mmol asit içerir; 0,20 M bazla eşdeğerlik 10 mL’de oluşur. İndikatörün renk değiştirdiği son nokta ile teorik eşdeğerlik aynı kavram değildir. Uygun indikatör seçimi, dik pH değişimi bölgesiyle uyumlu bir geçiş aralığı gerektirir.",
      "source": "https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-kimya-t02-q5",
    "course": "Kimya",
    "topic": "Titrasyonda eşdeğerlik ile nötrlük ayrımı",
    "text": "25 °C’de zayıf asidin kuvvetli bazla titrasyonunda eşdeğerlik çözeltisinin pH değeri genellikle 7’den büyüktür.",
    "blank": "7’den büyüktür",
    "wrong": [
      "7’ye eşittir",
      "7’den küçüktür",
      "daima 14’tür"
    ],
    "explanation": "Eşlenik bazın suyla tepkimesi OH⁻ oluşturur; eşdeğerlik yalnız stokiyometrik eşleşmedir.",
    "source": "https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-02",
      "title": "Asit-baz sistemlerinde miktar hesabı"
    },
    "lessonTitle": "Asit-baz sistemlerinde miktar hesabı",
    "feedGroupKey": "v56-kimya-t02-b",
    "feedHidden": true
  },
  {
    "key": "v56-kimya-t03-q1",
    "course": "Kimya",
    "topic": "Çözünürlük çarpımında iyon oranı",
    "text": "AB₂(s)⇌A²⁺+2B⁻ tuzunun saf sudaki molar çözünürlüğü s ise Ksp ifadesi 4s³ olur.",
    "blank": "4s³",
    "wrong": [
      "s²",
      "2s²",
      "s³"
    ],
    "explanation": "A²⁺ derişimi s, B⁻ derişimi 2s olduğundan Ksp=s(2s)²=4s³.",
    "source": "https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-03",
      "title": "Çözünürlük ve çökelme kararları"
    },
    "lessonTitle": "Çözünürlük ve çökelme kararları",
    "feedGroupKey": "v56-kimya-t03-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Çözünürlük çarpımında iyon oranı",
      "text": "Az çözünen bir tuzun molar çözünürlüğü s, çözünürlük çarpımı Ksp ile aynı büyüklük değildir. AB katısı A⁺ ve B⁻ veriyorsa Ksp=s² olabilir; AB₂ biçiminde bir tuzda ise iyon oranı değişir ve Ksp=s·(2s)²=4s³ olur. Bu nedenle sayısal Ksp değerlerini yalnız büyüklüklerine bakarak farklı stokiyometrili tuzların çözünürlüğü gibi sıralamak güvenilir değildir. Çökelme kararı için de çözeltinin o andaki iyon çarpımı Qsp, Ksp ile karşılaştırılır. Qsp>Ksp olduğunda çökelme eğilimi bulunur. İki çözelti karıştırılıyorsa önce toplam hacimden yeni iyon derişimleri hesaplanmalıdır; başlangıç şişelerindeki derişimleri doğrudan çarpmak sonucu değiştirebilir. Çöken miktar arttıkça iyon derişimleri dengeye yaklaşır.",
      "source": "https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-kimya-t03-q2",
    "course": "Kimya",
    "topic": "Çözünürlük çarpımında iyon oranı",
    "text": "AB(s)⇌A⁺+B⁻ için Ksp=9×10⁻¹⁰ verildiğinde saf sudaki molar çözünürlük 3×10⁻⁵ M olur.",
    "blank": "3×10⁻⁵ M",
    "wrong": [
      "9×10⁻⁵ M",
      "3×10⁻¹⁰ M",
      "9×10⁻¹⁰ M"
    ],
    "explanation": "1:1 tuz için Ksp=s²; s=√(9×10⁻¹⁰)=3×10⁻⁵ M.",
    "source": "https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-03",
      "title": "Çözünürlük ve çökelme kararları"
    },
    "lessonTitle": "Çözünürlük ve çökelme kararları",
    "feedGroupKey": "v56-kimya-t03-a",
    "feedHidden": true
  },
  {
    "key": "v56-kimya-t03-q3",
    "course": "Kimya",
    "topic": "Çözünürlük çarpımında iyon oranı",
    "text": "Bir iyon karışımında Qsp değeri Ksp değerinden büyükse yeni dengeye ulaşırken çökelme beklenir.",
    "blank": "çökelme",
    "wrong": [
      "yalnız buharlaşma",
      "tuzun sınırsız çözünmesi",
      "iyonlaşmanın tamamen durması"
    ],
    "explanation": "Aşırı doymuş durumdaki iyonlar katıya geçerek iyon çarpımını azaltır.",
    "source": "https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-03",
      "title": "Çözünürlük ve çökelme kararları"
    },
    "lessonTitle": "Çözünürlük ve çökelme kararları",
    "feedGroupKey": "v56-kimya-t03-a",
    "feedHidden": true
  },
  {
    "key": "v56-kimya-t03-q4",
    "course": "Kimya",
    "topic": "Ortak iyonun çözünürlüğe etkisi",
    "text": "AB tuzunda Ksp=2×10⁻¹⁰ ve dışarıdan sağlanan [B⁻]=0,020 M iken ortak iyon yaklaşımıyla [A⁺]=1×10⁻⁸ M bulunur.",
    "blank": "1×10⁻⁸ M",
    "wrong": [
      "4×10⁻¹² M",
      "1×10⁻¹⁰ M",
      "2×10⁻⁸ M"
    ],
    "explanation": "[A⁺]=Ksp/[B⁻]=(2×10⁻¹⁰)/(2×10⁻²)=10⁻⁸ M.",
    "source": "https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-03",
      "title": "Çözünürlük ve çökelme kararları"
    },
    "lessonTitle": "Çözünürlük ve çökelme kararları",
    "feedGroupKey": "v56-kimya-t03-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Ortak iyonun çözünürlüğe etkisi",
      "text": "Az çözünen bir tuza, çözünme denklemindeki iyonlardan birini sağlayan başka madde eklemek ortak iyon etkisi oluşturabilir. Sabit sıcaklıkta Ksp değişmez; ortak iyonun derişimi yükseldiği için tuzun ek çözünmesi azalır. Örneğin AB tuzu için Ksp=[A⁺][B⁻] ise B⁻ sağlayan çözeltide A⁺ denge derişimi yaklaşık Ksp/[B⁻] ile bulunabilir. Yaklaşımın geçerli olması, tuzun kendi çözünmesinin ortak iyon derişimine küçük katkı yapmasına bağlıdır. Buna karşılık bir iyonun asit-baz tepkimesiyle tüketilmesi çözünmeyi artırabilir. Dolayısıyla her eklenen maddeyi yalnız ortak iyon saymak doğru değildir; kompleks oluşumu ve pH gibi ek dengeler soruda verilmişse hesaba katılmalıdır. Miktar hesabına geçmeden etkiyi hangi türün oluşturduğunu belirle.",
      "source": "https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-kimya-t03-q5",
    "course": "Kimya",
    "topic": "Ortak iyonun çözünürlüğe etkisi",
    "text": "Sıcaklık sabit ve ek yan tepkime yokken, az çözünen tuzun ortak iyonunu eklemek molar çözünürlüğünü azaltır.",
    "blank": "azaltır",
    "wrong": [
      "artırır",
      "daima iki kat yapar",
      "Ksp ile birlikte sıfırlar"
    ],
    "explanation": "Ksp sabittir; ortak iyon artışı çözünme dengesini katı yönünde kaydırır.",
    "source": "https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-03",
      "title": "Çözünürlük ve çökelme kararları"
    },
    "lessonTitle": "Çözünürlük ve çökelme kararları",
    "feedGroupKey": "v56-kimya-t03-b",
    "feedHidden": true
  },
  {
    "key": "v56-kimya-t04-q1",
    "course": "Kimya",
    "topic": "Pil potansiyelinde katsayı tuzağı",
    "text": "Standart indirgenme potansiyelleri +0,65 V ve −0,25 V olan iki yarı hücrenin kendiliğinden pil yönündeki standart gerilimi 0,90 V olur.",
    "blank": "0,90 V",
    "wrong": [
      "0,40 V",
      "−0,90 V",
      "1,55 V"
    ],
    "explanation": "Katot daha büyük indirgenme potansiyeline sahiptir; E°=0,65−(−0,25)=0,90 V.",
    "source": "https://openstax.org/books/chemistry-2e/pages/17-3-electrode-and-cell-potentials",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-04",
      "title": "Elektrokimyada yön ve yük hesabı"
    },
    "lessonTitle": "Elektrokimyada yön ve yük hesabı",
    "feedGroupKey": "v56-kimya-t04-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Pil potansiyelinde katsayı tuzağı",
      "text": "Galvanik hücrede kendiliğinden gerçekleşen tepkime elektrik enerjisi sağlar. Katotta indirgenme, anotta yükseltgenme olur; elektronlar dış devrede anottan katoda gider. Standart indirgenme potansiyelleri kullanıldığında E°pil=E°katot−E°anot yazılır. Elektron sayılarını eşitlemek için yarı tepkimeler katsayıyla çarpılsa bile potansiyel aynı katsayıyla çarpılmaz; potansiyel madde miktarına bağlı bir toplam enerji değildir. Örneğin indirgenme potansiyelleri +0,40 V ve −0,30 V olan iki yarı hücre uygun galvanik yönde 0,70 V verir. Tuz köprüsü iyon hareketiyle yük dengesini korur; elektronların köprüden aktığı söylenmez. Standart olmayan derişimlerde ise yalnız standart potansiyellerden kesin çalışma gerilimi çıkarılamaz.",
      "source": "https://openstax.org/books/chemistry-2e/pages/17-3-electrode-and-cell-potentials",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-kimya-t04-q2",
    "course": "Kimya",
    "topic": "Pil potansiyelinde katsayı tuzağı",
    "text": "Galvanik hücrenin dış devresinde elektronlar anottan katoda doğru hareket eder.",
    "blank": "anottan katoda",
    "wrong": [
      "katottan anoda",
      "tuz köprüsünden çözeltiye",
      "katottan tuz köprüsüne"
    ],
    "explanation": "Yükseltgenme anotta elektron üretir; indirgenme katotta elektron tüketir.",
    "source": "https://openstax.org/books/chemistry-2e/pages/17-3-electrode-and-cell-potentials",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-04",
      "title": "Elektrokimyada yön ve yük hesabı"
    },
    "lessonTitle": "Elektrokimyada yön ve yük hesabı",
    "feedGroupKey": "v56-kimya-t04-a",
    "feedHidden": true
  },
  {
    "key": "v56-kimya-t04-q3",
    "course": "Kimya",
    "topic": "Pil potansiyelinde katsayı tuzağı",
    "text": "Bir indirgenme yarı tepkimesi elektron sayısını eşitlemek için üçle çarpıldığında standart elektrot potansiyeli değişmez.",
    "blank": "değişmez",
    "wrong": [
      "üç katına çıkar",
      "üçe bölünür",
      "işaret değiştirir"
    ],
    "explanation": "Potansiyel şiddet özelliğidir; tepkime miktarıyla ölçeklenen serbest enerjiden farklıdır.",
    "source": "https://openstax.org/books/chemistry-2e/pages/17-3-electrode-and-cell-potentials",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-04",
      "title": "Elektrokimyada yön ve yük hesabı"
    },
    "lessonTitle": "Elektrokimyada yön ve yük hesabı",
    "feedGroupKey": "v56-kimya-t04-a",
    "feedHidden": true
  },
  {
    "key": "v56-kimya-t04-q4",
    "course": "Kimya",
    "topic": "Elektrolizde yükten ürün miktarına",
    "text": "Cu²⁺+2e⁻→Cu yarı tepkimesinde 0,60 mol elektron geçirilirse yüzde yüz akım veriminde 0,30 mol Cu oluşur.",
    "blank": "0,30 mol",
    "wrong": [
      "0,60 mol",
      "1,20 mol",
      "0,15 mol"
    ],
    "explanation": "Bir mol bakır için iki mol elektron gerekir; 0,60/2=0,30 mol.",
    "source": "https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-04",
      "title": "Elektrokimyada yön ve yük hesabı"
    },
    "lessonTitle": "Elektrokimyada yön ve yük hesabı",
    "feedGroupKey": "v56-kimya-t04-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Elektrolizde yükten ürün miktarına",
      "text": "Elektrolizde ürün miktarı, geçen toplam yük ve yarı tepkimedeki elektron sayısıyla bulunur. Q=It bağıntısından sonra elektron molü Q/F olarak hesaplanır. Bir mol Cu²⁺ iyonunu Cu metaline dönüştürmek için iki mol elektron gerekir; aynı yük tek değerlikli iyonun iki kat molünü indirger. Örneğin 0,20 mol elektron, yüzde yüz akım veriminde 0,10 mol bakır oluşturur. Akım ile süreyi tek tek karşılaştırmak yerine çarpımlarını kullanmak gerekir. Sulu çözeltide hangi türün elektrotlarda tepkimeye girdiği ayrıca değerlendirilmelidir; çözeltideki her katyonun mutlaka metal olarak birikeceği söylenemez. Ürün hesabı verilen yarı tepkimeye dayanmalı, oluşacak ürün belirsizse yalnız iyon yükünden kesin sonuç çıkarılmamalıdır.",
      "source": "https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-kimya-t04-q5",
    "course": "Kimya",
    "topic": "Elektrolizde yükten ürün miktarına",
    "text": "Aynı iyonun elektrolizinde akım iki katına, süre üç katına çıkarılırsa yüzde yüz verimde biriken metal miktarı 6 katına çıkar.",
    "blank": "6",
    "wrong": [
      "2/3",
      "3/2",
      "5"
    ],
    "explanation": "Biriken miktar Q=It ile orantılıdır; çarpanlar 2·3=6 olarak birleşir.",
    "source": "https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-kimya-04",
      "title": "Elektrokimyada yön ve yük hesabı"
    },
    "lessonTitle": "Elektrokimyada yön ve yük hesabı",
    "feedGroupKey": "v56-kimya-t04-b",
    "feedHidden": true
  },
  {
    "key": "v56-biyoloji-t01-q1",
    "course": "Biyoloji",
    "topic": "Bağlı genlerde çaprazlama verisini okumak",
    "text": "Bir kontrol çaprazlamasında AB=320, ab=320, Ab=80 ve aB=80 yavru sayılırsa rekombinasyon oranı %20 olur.",
    "blank": "%20",
    "wrong": [
      "%10",
      "%25",
      "%40"
    ],
    "explanation": "Rekombinantlar 160, toplam 800 bireydir; 160/800=0,20.",
    "source": "https://openstax.org/books/biology-2e/pages/13-1-chromosomal-theory-and-genetic-linkage",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-01",
      "title": "Kalıtımda oran ve koşullu olasılık"
    },
    "lessonTitle": "Kalıtımda oran ve koşullu olasılık",
    "feedGroupKey": "v56-biyoloji-t01-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Bağlı genlerde çaprazlama verisini okumak",
      "text": "Bağlı genler aynı kromozom üzerinde bulunur; fakat birlikte taşınmaları hiçbir zaman ayrılamayacakları anlamına gelmez. Kontrol çaprazlamasında en sık görülen iki yavru sınıfı çoğunlukla ana-baba dizilişini, daha az görülen sınıflar rekombinantları gösterir. Örneğin AB ve ab sınıfları 360’ar, Ab ve aB sınıfları 40’ar birey içeriyorsa rekombinasyon oranı 80/800=%10 olur. Yakın genlerde bu oran yaklaşık harita uzaklığına karşılık gelir. Uzak genlerde çoklu krossing over olayları gözlenen oranı gerçek uzaklıktan düşük gösterebilir. Yüzde 50 oranı bağımsız dağılımla uyumludur; tek başına genlerin kesinlikle farklı kromozomlarda olduğunu kanıtlamaz. Önce toplam yavruyu ve ebeveyn sınıflarını belirlemek, yanlış payda seçimini önler.",
      "source": "https://openstax.org/books/biology-2e/pages/13-1-chromosomal-theory-and-genetic-linkage",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-biyoloji-t01-q2",
    "course": "Biyoloji",
    "topic": "Bağlı genlerde çaprazlama verisini okumak",
    "text": "AB/ab düzenindeki bireyde iki gen arasında rekombinasyon oranı %12 ve iki rekombinant sınıf eşit ise Ab gametinin oranı %6 olur.",
    "blank": "%6",
    "wrong": [
      "%12",
      "%44",
      "%24"
    ],
    "explanation": "Toplam rekombinant oranı %12, Ab ve aB arasında eşit bölünür.",
    "source": "https://openstax.org/books/biology-2e/pages/13-1-chromosomal-theory-and-genetic-linkage",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-01",
      "title": "Kalıtımda oran ve koşullu olasılık"
    },
    "lessonTitle": "Kalıtımda oran ve koşullu olasılık",
    "feedGroupKey": "v56-biyoloji-t01-a",
    "feedHidden": true
  },
  {
    "key": "v56-biyoloji-t01-q3",
    "course": "Biyoloji",
    "topic": "Bağlı genlerde çaprazlama verisini okumak",
    "text": "İki gen için kontrol çaprazlamasında %50 rekombinant gözlenmesi, genlerin farklı kromozomlarda olduğunu tek başına kanıtlamaz.",
    "blank": "kanıtlamaz",
    "wrong": [
      "kesin kanıtlar",
      "aynı lokusta olduklarını kanıtlar",
      "krossing over olmadığını kanıtlar"
    ],
    "explanation": "Aynı kromozomda birbirinden uzak genler de yaklaşık %50 rekombinasyon gösterebilir.",
    "source": "https://openstax.org/books/biology-2e/pages/13-1-chromosomal-theory-and-genetic-linkage",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-01",
      "title": "Kalıtımda oran ve koşullu olasılık"
    },
    "lessonTitle": "Kalıtımda oran ve koşullu olasılık",
    "feedGroupKey": "v56-biyoloji-t01-a",
    "feedHidden": true
  },
  {
    "key": "v56-biyoloji-t01-q4",
    "course": "Biyoloji",
    "topic": "Çekinik kalıtımda sağlıklı bireyi koşullamak",
    "text": "Aa×Aa anne-babanın çocuğunun sağlıklı olduğu biliniyorsa, tam baskın otozomal çekinik modelde çocuğun Aa olma olasılığı 2/3 olur.",
    "blank": "2/3",
    "wrong": [
      "1/2",
      "1/4",
      "3/4"
    ],
    "explanation": "Sağlıklı seçenekler AA, Aa, Aa’dır; bunların ikisi taşıyıcıdır.",
    "source": "https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-01",
      "title": "Kalıtımda oran ve koşullu olasılık"
    },
    "lessonTitle": "Kalıtımda oran ve koşullu olasılık",
    "feedGroupKey": "v56-biyoloji-t01-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Çekinik kalıtımda sağlıklı bireyi koşullamak",
      "text": "Tam baskınlık ve otozomal çekinik bir özellikte sağlıklı görünüm, taşıyıcı olmamayı garanti etmez. Aa×Aa çaprazlamasında yavruların dörtte biri AA, yarısı Aa, dörtte biri aa beklenir. Çocuğun sağlıklı olduğu ayrıca biliniyorsa aa olasılığı örnek uzaydan çıkarılır; sağlıklı üç olasılığın ikisi Aa olduğundan taşıyıcılık olasılığı 2/3 olur. Bu sonuç bütün sağlıklı insanlara değil, belirtilen aile ve kalıtım modeline aittir. İki ebeveynin bağımsız taşıyıcılık olasılıkları verilirse hasta çocuk olasılığı bunlarla 1/4’ün çarpımıyla hesaplanır. Her gebeliğin sonucu, modelde diğerinden bağımsızdır. Önceki çocuğun etkilenmiş olması sonraki gebeliğe bir telafi zorunluluğu getirmez; olasılık borç biriktirmez.",
      "source": "https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-biyoloji-t01-q5",
    "course": "Biyoloji",
    "topic": "Çekinik kalıtımda sağlıklı bireyi koşullamak",
    "text": "Bir çiftin her birinin taşıyıcı olma olasılığı bağımsız olarak 2/3 ise, otozomal çekinik modelde hasta çocuk olasılığı 1/9 olur.",
    "blank": "1/9",
    "wrong": [
      "4/9",
      "1/4",
      "2/9"
    ],
    "explanation": "Her iki ebeveynin taşıyıcı olması ve aa çocuk oluşması gerekir: (2/3)(2/3)(1/4)=1/9.",
    "source": "https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-01",
      "title": "Kalıtımda oran ve koşullu olasılık"
    },
    "lessonTitle": "Kalıtımda oran ve koşullu olasılık",
    "feedGroupKey": "v56-biyoloji-t01-b",
    "feedHidden": true
  },
  {
    "key": "v56-biyoloji-t02-q1",
    "course": "Biyoloji",
    "topic": "Fotosentez deneyinde plato neyi söyler?",
    "text": "Sıcaklık sabitken ışık artışına rağmen plato yapan fotosentez, CO₂ eklenince yeniden hızlanıyorsa ilk platoda sınırlayıcı etken olarak CO₂ desteklenir.",
    "blank": "CO₂",
    "wrong": [
      "ışık artışı",
      "su buharlaşması",
      "klorofilin tamamen yokluğu"
    ],
    "explanation": "CO₂ değişimi tek başına hız artışı sağladığından bu koşullarda karbon kaynağı sınırlaması vardır.",
    "source": "https://openstax.org/books/biology-2e/pages/8-3-using-light-energy-to-make-organic-molecules",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-02",
      "title": "Fotosentez ve solunumda sınırlayıcı basamaklar"
    },
    "lessonTitle": "Fotosentez ve solunumda sınırlayıcı basamaklar",
    "feedGroupKey": "v56-biyoloji-t02-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Fotosentez deneyinde plato neyi söyler?",
      "text": "Fotosentez hızı ışık, karbondioksit, sıcaklık ve hücresel kapasite gibi etkenlerin birlikte etkisine bağlıdır. Işık artırılırken hızın plato yapması, ışığın o koşulda artık tek sınırlayıcı etken olmadığını gösterir; fotosentezin durduğunu göstermez. Sıcaklık ve diğer koşullar sabit tutulup karbondioksit artırıldığında hız yeniden yükseliyorsa ilk platoda karbondioksit sınırlaması desteklenir. Calvin döngüsü doğrudan ışık soğurmaz, fakat ışığa bağlı tepkimelerin ATP ve NADPH ürünlerini kullanır. Üç CO₂’den net bir G3P oluşturulması için döngü dokuz ATP ve altı NADPH tüketir. Glikoz üretimiyle tek bir G3P’nin net kazanımını karıştırmamak gerekir. Deney grafiğini yorumlarken hangi değişkenin değiştirildiğini ve hangilerinin kontrol altında tutulduğunu açıkça ayır.",
      "source": "https://openstax.org/books/biology-2e/pages/8-3-using-light-energy-to-make-organic-molecules",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-biyoloji-t02-q2",
    "course": "Biyoloji",
    "topic": "Fotosentez deneyinde plato neyi söyler?",
    "text": "Calvin döngüsünde üç CO₂’den net bir G3P elde etmek için tüketilen ATP sayısı 9 olur.",
    "blank": "9",
    "wrong": [
      "3",
      "6",
      "18"
    ],
    "explanation": "Karbon indirgenmesinde altı, RuBP yenilenmesinde üç ATP harcanır; toplam dokuzdur.",
    "source": "https://openstax.org/books/biology-2e/pages/8-3-using-light-energy-to-make-organic-molecules",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-02",
      "title": "Fotosentez ve solunumda sınırlayıcı basamaklar"
    },
    "lessonTitle": "Fotosentez ve solunumda sınırlayıcı basamaklar",
    "feedGroupKey": "v56-biyoloji-t02-a",
    "feedHidden": true
  },
  {
    "key": "v56-biyoloji-t02-q3",
    "course": "Biyoloji",
    "topic": "Fotosentez deneyinde plato neyi söyler?",
    "text": "Calvin döngüsünün net iki G3P üretimi için gereken NADPH sayısı 12 olur.",
    "blank": "12",
    "wrong": [
      "6",
      "9",
      "18"
    ],
    "explanation": "Net bir G3P için altı NADPH tüketilir; iki G3P için bu miktar iki katına çıkar.",
    "source": "https://openstax.org/books/biology-2e/pages/8-3-using-light-energy-to-make-organic-molecules",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-02",
      "title": "Fotosentez ve solunumda sınırlayıcı basamaklar"
    },
    "lessonTitle": "Fotosentez ve solunumda sınırlayıcı basamaklar",
    "feedGroupKey": "v56-biyoloji-t02-a",
    "feedHidden": true
  },
  {
    "key": "v56-biyoloji-t02-q4",
    "course": "Biyoloji",
    "topic": "Elektron aktarımı ile ATP sentezini ayırmak",
    "text": "Mitokondrinin iç zarında protonları ATP sentazı kullanmadan geçiren ayırıcı uygulanırsa oksidatif fosforilasyondan ATP üretimi azalır.",
    "blank": "azalır",
    "wrong": [
      "artar",
      "zorunlu olarak değişmez",
      "iki katına çıkar"
    ],
    "explanation": "Proton gradyanı ATP sentaz dışından tüketilir; elektron akışı enerjiyle ATP üretimine daha az bağlanır.",
    "source": "https://openstax.org/books/biology-2e/pages/7-4-oxidative-phosphorylation",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-02",
      "title": "Fotosentez ve solunumda sınırlayıcı basamaklar"
    },
    "lessonTitle": "Fotosentez ve solunumda sınırlayıcı basamaklar",
    "feedGroupKey": "v56-biyoloji-t02-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Elektron aktarımı ile ATP sentezini ayırmak",
      "text": "Mitokondride elektron taşıma zinciri, iç zar boyunca proton gradyanı kurulmasına katkıda bulunur. ATP sentaz bu elektrokimyasal farkı ATP üretimine bağlar. Oksijen, aerobik zincirin son elektron alıcısıdır; oksijen kesildiğinde zincirin normal elektron akışı sürdürülemez. Ancak hücrenin bütün ATP üretiminin her durumda anında sıfırlandığı söylenmez; uygun koşullarda glikoliz sürer. Protonları ATP sentazdan bağımsız geçiren bir ayırıcı, elektron aktarımıyla ATP sentezinin eşleşmesini bozar. Böyle bir deneyde gradyan azalırken oksijen tüketimi sürebilir; enerjinin bir bölümü ısıya dağılır. ATP sentazın engellenmesi ile iç zarın protonlara geçirgen yapılması aynı deneysel sonuç değildir. Mekanizmayı izlemek, yalnız sonuç ezberlemekten daha güvenilir bir yorum sağlar.",
      "source": "https://openstax.org/books/biology-2e/pages/7-4-oxidative-phosphorylation",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-biyoloji-t02-q5",
    "course": "Biyoloji",
    "topic": "Elektron aktarımı ile ATP sentezini ayırmak",
    "text": "Aerobik elektron taşıma zincirinde oksijenin doğrudan görevi son elektron alıcısı olmaktır.",
    "blank": "son elektron alıcısı",
    "wrong": [
      "ATP’nin fosfat kaynağı",
      "glikozun karbon kaynağı",
      "ATP sentazın enzimi"
    ],
    "explanation": "Elektronlar sonunda oksijene aktarılır ve su oluşumu gerçekleşir; oksijen doğrudan ATP’ye fosfat vermez.",
    "source": "https://openstax.org/books/biology-2e/pages/7-4-oxidative-phosphorylation",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-02",
      "title": "Fotosentez ve solunumda sınırlayıcı basamaklar"
    },
    "lessonTitle": "Fotosentez ve solunumda sınırlayıcı basamaklar",
    "feedGroupKey": "v56-biyoloji-t02-b",
    "feedHidden": true
  },
  {
    "key": "v56-biyoloji-t03-q1",
    "course": "Biyoloji",
    "topic": "Besin zincirinde enerji bütçesi",
    "text": "Üreticilerin net üretimi 40.000 kJ ve her trofik geçiş verimi %10 kabul edilirse ikinci tüketiciye aktarılan enerji 400 kJ olur.",
    "blank": "400 kJ",
    "wrong": [
      "4000 kJ",
      "40 kJ",
      "40000 kJ"
    ],
    "explanation": "Üreticiden birinci tüketiciye 4000, oradan ikinci tüketiciye 400 kJ aktarılır.",
    "source": "https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-03",
      "title": "Ekolojik verilerde miktar ve örneklem"
    },
    "lessonTitle": "Ekolojik verilerde miktar ve örneklem",
    "feedGroupKey": "v56-biyoloji-t03-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Besin zincirinde enerji bütçesi",
      "text": "Ekosistemde enerji, üreticilerden tüketicilere aktarılırken her basamakta solunum ve atıklarla daha azı sonraki basamağa geçer. Yüzde 10 verim bazı sorularda kullanılan yaklaşık bir modeldir; bütün ekosistemler için değişmez bir doğa sabiti değildir. Örneğin üretici net üretimi 30.000 kJ ve her geçiş verimi yüzde 10 alınırsa ikinci tüketiciye 300 kJ ulaşır. Brüt üretimden üretici solunumu çıkarıldığında net birincil üretim elde edilir; tüketicilere temel oluşturan büyüklük budur. Enerji piramidi belirli alan ve zaman başına enerji akışını anlatır. Anlık biyokütle piramidi özellikle sucul sistemlerde farklı biçimde görünebilir; bu, enerji korunumu veya enerji akışındaki kayıpların ortadan kalktığı anlamına gelmez.",
      "source": "https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-biyoloji-t03-q2",
    "course": "Biyoloji",
    "topic": "Besin zincirinde enerji bütçesi",
    "text": "Bir ekosistemde brüt birincil üretim 1800 ve üretici solunumu 700 kJ/(m²·yıl) ise net birincil üretim 1100 kJ/(m²·yıl) olur.",
    "blank": "1100",
    "wrong": [
      "2500",
      "700",
      "1800"
    ],
    "explanation": "Net birincil üretim=brüt üretim−üretici solunumu; 1800−700=1100.",
    "source": "https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-03",
      "title": "Ekolojik verilerde miktar ve örneklem"
    },
    "lessonTitle": "Ekolojik verilerde miktar ve örneklem",
    "feedGroupKey": "v56-biyoloji-t03-a",
    "feedHidden": true
  },
  {
    "key": "v56-biyoloji-t03-q3",
    "course": "Biyoloji",
    "topic": "Besin zincirinde enerji bütçesi",
    "text": "İlk iki trofik geçişin verimleri sırasıyla %20 ve %5 ise üretici enerjisinin ikinci tüketiciye ulaşan toplam oranı %1 olur.",
    "blank": "%1",
    "wrong": [
      "%25",
      "%4",
      "%10"
    ],
    "explanation": "Ardışık verimler toplanmaz; 0,20·0,05=0,01 yani yüzde 1 olarak çarpılır.",
    "source": "https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-03",
      "title": "Ekolojik verilerde miktar ve örneklem"
    },
    "lessonTitle": "Ekolojik verilerde miktar ve örneklem",
    "feedGroupKey": "v56-biyoloji-t03-a",
    "feedHidden": true
  },
  {
    "key": "v56-biyoloji-t03-q4",
    "course": "Biyoloji",
    "topic": "İşaretleme-yeniden yakalamada varsayım",
    "text": "İlk yakalamada 90 birey işaretlenir; ikinci yakalamadaki 120 bireyin 30’u işaretlidir. Basit kapalı popülasyon tahmini 360 olur.",
    "blank": "360",
    "wrong": [
      "270",
      "240",
      "1080"
    ],
    "explanation": "N≈90·120/30=360; işaretlilerin karışmış olduğu varsayılır.",
    "source": "https://openstax.org/books/biology-2e/pages/45-1-population-demography",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-03",
      "title": "Ekolojik verilerde miktar ve örneklem"
    },
    "lessonTitle": "Ekolojik verilerde miktar ve örneklem",
    "feedGroupKey": "v56-biyoloji-t03-b",
    "feedHidden": false,
    "feedCard": {
      "title": "İşaretleme-yeniden yakalamada varsayım",
      "text": "Hareketli bir popülasyonu saymak için ilk örneklem işaretlenip bırakılabilir; ikinci yakalamadaki işaretli oranından toplam sayı tahmin edilir. Basit modelde N≈M·C/R kullanılır: M ilk işaretlenen, C ikinci yakalanan, R ikinci örneklemde işaretli olan birey sayısıdır. Örneğin 80 birey işaretlenip bırakıldıktan sonra yakalanan 100 bireyin 20’si işaretliyse tahmin 400 olur. Yöntem, işaretlerin kaybolmadığı, bireylerin yeterince karıştığı ve işaretin yakalanma olasılığını değiştirmediği varsayımlarına dayanır. Göç, doğum ve ölüm fazlaysa kapalı popülasyon yaklaşımı zayıflar. İşaretli bireylerin tuzaktan kaçınması R’yi düşürüp tahmini yukarı çekebilir. Tahmini sayı, belirsizlik taşımayan kesin nüfus kaydı gibi sunulmamalıdır.",
      "source": "https://openstax.org/books/biology-2e/pages/45-1-population-demography",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-biyoloji-t03-q5",
    "course": "Biyoloji",
    "topic": "İşaretleme-yeniden yakalamada varsayım",
    "text": "İşaretli bireyler ikinci yakalamada tuzaktan kaçındığı için R azalırsa, diğer sayılar sabitken basit nüfus tahmini olduğundan yüksek çıkar.",
    "blank": "yüksek",
    "wrong": [
      "düşük",
      "mutlaka sıfır",
      "işaretten bağımsız"
    ],
    "explanation": "R paydada olduğundan azalması tahmini büyütür; eşit yakalanma varsayımı bozulmuştur.",
    "source": "https://openstax.org/books/biology-2e/pages/45-1-population-demography",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-03",
      "title": "Ekolojik verilerde miktar ve örneklem"
    },
    "lessonTitle": "Ekolojik verilerde miktar ve örneklem",
    "feedGroupKey": "v56-biyoloji-t03-b",
    "feedHidden": true
  },
  {
    "key": "v56-biyoloji-t04-q1",
    "course": "Biyoloji",
    "topic": "Lac operonunda iki farklı kontrol",
    "text": "Standart lac operonu modelinde güçlü gen ifadesi, laktoz varken glikozun düşük olduğu koşulda beklenir.",
    "blank": "düşük",
    "wrong": [
      "yüksek",
      "laktozla eşit",
      "zorunlu olarak sıfırın altında"
    ],
    "explanation": "Laktoz baskıyı kaldırır; düşük glikoz cAMP–CAP aktivasyonunu destekler.",
    "source": "https://openstax.org/books/biology-2e/pages/16-2-prokaryotic-gene-regulation",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-04",
      "title": "Gen ifadesi ve DNA deneyleri"
    },
    "lessonTitle": "Gen ifadesi ve DNA deneyleri",
    "feedGroupKey": "v56-biyoloji-t04-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Lac operonunda iki farklı kontrol",
      "text": "Lac operonu, bakterinin laktozu kullanmak için gerekli genleri koşullara göre düzenlemesini sağlar. Baskılayıcı proteinin operatöre bağlanması transkripsiyonu engeller; laktozdan oluşan allolaktoz baskılayıcının etkisini kaldırabilir. Ancak baskının kalkması her koşulda en yüksek ifade demek değildir. Glikoz düşükken cAMP–CAP sistemi transkripsiyonu artırıcı etki gösterir. Bu yüzden standart modelde laktoz var ve glikoz düşük olduğunda güçlü ifade beklenir. Laktoz yokken yalnız glikozun azalması, baskılayıcı engeli kendiliğinden kaldırmaz. Soruda baskılayıcı, operatör veya CAP bölgesinde mutasyon verilmişse normal kontrol şeması ayrıca değişebilir. Bir düzenleyici proteinin bulunması ile DNA’ya bağlanabilecek durumda olması aynı durum değildir; her iki kontrolün koşullarını ayrı izle.",
      "source": "https://openstax.org/books/biology-2e/pages/16-2-prokaryotic-gene-regulation",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-biyoloji-t04-q2",
    "course": "Biyoloji",
    "topic": "Lac operonunda iki farklı kontrol",
    "text": "Laktoz bulunmayan standart bakteride glikozun azalması, lac baskılayıcısının operatörden ayrılması için tek başına yeterli değildir.",
    "blank": "yeterli değildir",
    "wrong": [
      "her zaman yeterlidir",
      "DNA’yı çoğaltır",
      "laktoz üretir"
    ],
    "explanation": "Pozitif kontrol güçlense bile allolaktoz yokluğunda baskılayıcı engeli sürer.",
    "source": "https://openstax.org/books/biology-2e/pages/16-2-prokaryotic-gene-regulation",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-04",
      "title": "Gen ifadesi ve DNA deneyleri"
    },
    "lessonTitle": "Gen ifadesi ve DNA deneyleri",
    "feedGroupKey": "v56-biyoloji-t04-a",
    "feedHidden": true
  },
  {
    "key": "v56-biyoloji-t04-q3",
    "course": "Biyoloji",
    "topic": "Lac operonunda iki farklı kontrol",
    "text": "Lac operonunda operatöre bağlanarak transkripsiyonu doğrudan engelleyen düzenleyici, baskılayıcı protein olarak adlandırılır.",
    "blank": "baskılayıcı protein",
    "wrong": [
      "DNA ligaz",
      "ribozom",
      "RNA primeri"
    ],
    "explanation": "Operatör baskılayıcının bağlanma bölgesidir; CAP ise farklı bir bölgede pozitif kontrol yapar.",
    "source": "https://openstax.org/books/biology-2e/pages/16-2-prokaryotic-gene-regulation",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-04",
      "title": "Gen ifadesi ve DNA deneyleri"
    },
    "lessonTitle": "Gen ifadesi ve DNA deneyleri",
    "feedGroupKey": "v56-biyoloji-t04-a",
    "feedHidden": true
  },
  {
    "key": "v56-biyoloji-t04-q4",
    "course": "Biyoloji",
    "topic": "Yarı korunumlu eşlenmede izotop izi",
    "text": "Ağır azotlu DNA hafif azot ortamında yarı korunumlu olarak iki kez eşlenirse melez DNA moleküllerinin oranı 1/2 olur.",
    "blank": "1/2",
    "wrong": [
      "1",
      "1/4",
      "0"
    ],
    "explanation": "İlk nesilde iki melez, ikinci nesilde iki melez ve iki hafif molekül bulunur.",
    "source": "https://openstax.org/books/biology-2e/pages/14-3-basics-of-dna-replication",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-04",
      "title": "Gen ifadesi ve DNA deneyleri"
    },
    "lessonTitle": "Gen ifadesi ve DNA deneyleri",
    "feedGroupKey": "v56-biyoloji-t04-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Yarı korunumlu eşlenmede izotop izi",
      "text": "DNA’nın yarı korunumlu eşlenmesinde her yeni çift sarmal, önceki molekülden gelen bir zincir ve yeni sentezlenen bir zincir içerir. Ağır azotla işaretli DNA taşıyan hücreler hafif azot ortamına aktarılırsa ilk eşlenmeden sonra moleküllerin hepsi melez yoğunluktadır. İkinci eşlenmede melez ve hafif moleküller eşit sayıda olur; başlangıçtaki ağır zincirler korunurken toplam molekül sayısı ikiye katlanır. Üçüncü eşlenmede melez oranı dörtte bire iner. Bu yorum, yeni ortamda bütün yeni zincirlerin hafif olduğu ve DNA’nın parçalanmadan çoğaldığı deney modeline dayanır. Yoğunluk bandının yeri, DNA miktarıyla aynı bilgi değildir; bant şiddeti ve molekül oranı birlikte değerlendirilir. Birinci nesil sonucu tek başına bütün alternatif eşlenme modellerini ayıramaz.",
      "source": "https://openstax.org/books/biology-2e/pages/14-3-basics-of-dna-replication",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-biyoloji-t04-q5",
    "course": "Biyoloji",
    "topic": "Yarı korunumlu eşlenmede izotop izi",
    "text": "Ağır azotlu DNA hafif ortamda üç kez yarı korunumlu eşlenirse tamamen hafif DNA moleküllerinin oranı 3/4 olur.",
    "blank": "3/4",
    "wrong": [
      "1/4",
      "1/2",
      "1"
    ],
    "explanation": "Üçüncü nesilde sekiz molekülün ikisi melez, altısı tamamen hafiftir; oran 6/8=3/4.",
    "source": "https://openstax.org/books/biology-2e/pages/14-3-basics-of-dna-replication",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-biyoloji-04",
      "title": "Gen ifadesi ve DNA deneyleri"
    },
    "lessonTitle": "Gen ifadesi ve DNA deneyleri",
    "feedGroupKey": "v56-biyoloji-t04-b",
    "feedHidden": true
  },
  {
    "key": "v56-astronomi-t01-q1",
    "course": "Astronomi",
    "topic": "Paralakstan uzaklığa ve belirsizliğe",
    "text": "Yıllık paralaksı 0,025 yay saniyesi olan yıldızın uzaklığı 40 parsek olur.",
    "blank": "40 parsek",
    "wrong": [
      "25 parsek",
      "4 parsek",
      "400 parsek"
    ],
    "explanation": "d=1/p=1/0,025=40 parsek; açı yay saniyesiyle verilmiştir.",
    "source": "https://openstax.org/books/astronomy-2e/pages/19-2-surveying-the-stars",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-01",
      "title": "Gökyüzü ölçümlerinde uzaklık ve açı"
    },
    "lessonTitle": "Gökyüzü ölçümlerinde uzaklık ve açı",
    "feedGroupKey": "v56-astronomi-t01-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Paralakstan uzaklığa ve belirsizliğe",
      "text": "Yıllık paralaks açısı, yakın yıldızın Dünya yörüngesinin karşı noktalarından gözlenen toplam konum farkının yarısıdır. Açı yay saniyesi cinsindeyse uzaklık parsek olarak d=1/p bağıntısıyla bulunur. Örneğin p=0,05 yay saniyesi uzaklığı 20 parsek yapar. Açıyı iki kat büyük almak uzaklığı iki kat küçük verir; bu nedenle toplam kayma ile paralaksı karıştırmamak gerekir. Küçük paralaksların ölçümünde aynı mutlak açı hatası daha büyük göreli uzaklık belirsizliği oluşturur. Bu yöntem yıldızın fiziksel olarak bir yılda yan tarafa sıçradığını göstermez; gözlem noktasının değişimine bağlı görünür kaymadır. Yıldızın öz hareketi ve paralaksı uzun süreli ölçümlerde ayrı bileşenler olarak ele alınır.",
      "source": "https://openstax.org/books/astronomy-2e/pages/19-2-surveying-the-stars",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-astronomi-t01-q2",
    "course": "Astronomi",
    "topic": "Paralakstan uzaklığa ve belirsizliğe",
    "text": "Dünya yörüngesinin karşı noktalarından ölçülen toplam paralaktik kayma 0,10 yay saniyesi ise yıldızın uzaklığı 20 parsek olur.",
    "blank": "20 parsek",
    "wrong": [
      "10 parsek",
      "5 parsek",
      "100 parsek"
    ],
    "explanation": "Paralaks toplam kaymanın yarısı, yani 0,05 yay saniyesidir; uzaklık 1/0,05=20 parsek.",
    "source": "https://openstax.org/books/astronomy-2e/pages/19-2-surveying-the-stars",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-01",
      "title": "Gökyüzü ölçümlerinde uzaklık ve açı"
    },
    "lessonTitle": "Gökyüzü ölçümlerinde uzaklık ve açı",
    "feedGroupKey": "v56-astronomi-t01-a",
    "feedHidden": true
  },
  {
    "key": "v56-astronomi-t01-q3",
    "course": "Astronomi",
    "topic": "Paralakstan uzaklığa ve belirsizliğe",
    "text": "Aynı mutlak açı belirsizliğinde paralaks küçüldükçe, uzaklık hesabının göreli belirsizliği artar.",
    "blank": "artar",
    "wrong": [
      "azalır",
      "sıfır olur",
      "hep aynı kalır"
    ],
    "explanation": "d=1/p ilişkisinde küçük hata için |Δd|/d≈|Δp|/p; payda küçülürken oran büyür.",
    "source": "https://openstax.org/books/astronomy-2e/pages/19-2-surveying-the-stars",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-01",
      "title": "Gökyüzü ölçümlerinde uzaklık ve açı"
    },
    "lessonTitle": "Gökyüzü ölçümlerinde uzaklık ve açı",
    "feedGroupKey": "v56-astronomi-t01-a",
    "feedHidden": true
  },
  {
    "key": "v56-astronomi-t01-q4",
    "course": "Astronomi",
    "topic": "Açısal çap gerçek çapı tek başına vermez",
    "text": "Küçük açı yaklaşımında aynı uzaklıktaki iki cismin gerçek çapları D ve 3D ise açısal çaplarının oranı 3 olur.",
    "blank": "3",
    "wrong": [
      "9",
      "1/3",
      "1"
    ],
    "explanation": "θ≈D/d bağıntısında uzaklık sabitken açısal çap gerçek çapla doğru orantılıdır.",
    "source": "https://openstax.org/books/astronomy-2e/pages/6-1-telescopes",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-01",
      "title": "Gökyüzü ölçümlerinde uzaklık ve açı"
    },
    "lessonTitle": "Gökyüzü ölçümlerinde uzaklık ve açı",
    "feedGroupKey": "v56-astronomi-t01-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Açısal çap gerçek çapı tek başına vermez",
      "text": "Gökyüzünde büyük görünen bir cisim, fiziksel olarak mutlaka daha büyük değildir. Açısal çap hem gerçek çapa hem uzaklığa bağlıdır. Küçük açılarda radyan cinsinden θ≈D/d ilişkisi kullanılabilir; iki kat uzağa taşınan aynı cismin açısal çapı yaklaşık yarıya iner. İki farklı cisim aynı açısal çapa sahipse gerçek çaplarının oranı uzaklıklarının oranına eşittir. Tam Güneş tutulmasında Ay ve Güneş’in görünür büyüklüklerinin yakın olması, fiziksel çaplarının yakın olduğunu göstermez. Derece, yay dakikası, yay saniyesi ve radyan birimleri birbirinin yerine doğrudan konmamalıdır. Açı birimi verilmemiş bir sayıyla fiziksel uzunluk hesaplamak güvenilir değildir. Küçük açı yaklaşımı da her büyüklükte açı için aynen uygulanamaz.",
      "source": "https://openstax.org/books/astronomy-2e/pages/6-1-telescopes",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-astronomi-t01-q5",
    "course": "Astronomi",
    "topic": "Açısal çap gerçek çapı tek başına vermez",
    "text": "Küçük açı yaklaşımında açısal çapları eşit iki cisimden ikincisi dört kat uzaktaysa ikinci cismin fiziksel çapı da birincinin 4 katıdır.",
    "blank": "4",
    "wrong": [
      "2",
      "16",
      "1/4"
    ],
    "explanation": "D≈θd olduğundan eşit θ için gerçek çaplar uzaklık oranıyla değişir.",
    "source": "https://openstax.org/books/astronomy-2e/pages/6-1-telescopes",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-01",
      "title": "Gökyüzü ölçümlerinde uzaklık ve açı"
    },
    "lessonTitle": "Gökyüzü ölçümlerinde uzaklık ve açı",
    "feedGroupKey": "v56-astronomi-t01-b",
    "feedHidden": true
  },
  {
    "key": "v56-astronomi-t02-q1",
    "course": "Astronomi",
    "topic": "Kepler oranlarında merkezi kütleyi korumak",
    "text": "Aynı yıldızın iki gezegeninde yarı büyük eksenler oranı a₂/a₁=4 ise periyotlar oranı P₂/P₁=8 olur.",
    "blank": "8",
    "wrong": [
      "2",
      "4",
      "16"
    ],
    "explanation": "P oranı a oranının 3/2 kuvvetidir; 4^(3/2)=8.",
    "source": "https://openstax.org/books/astronomy-2e/pages/3-1-the-laws-of-planetary-motion",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-02",
      "title": "Yörünge periyodu ve enerji"
    },
    "lessonTitle": "Yörünge periyodu ve enerji",
    "feedGroupKey": "v56-astronomi-t02-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Kepler oranlarında merkezi kütleyi korumak",
      "text": "Aynı merkezi yıldız çevresinde dolanan, kütleleri yıldızın yanında ihmal edilen gezegenler için P²/a³ oranı ortaktır. Yarı büyük ekseni dört katına çıkarmak periyodu sekiz katına çıkarır; periyot uzaklıkla doğrusal artmaz. Dünya yılı ve astronomik birimle P²=a³ biçimi yalnız Güneş kütlesiyle uygun karşılaştırma için doğrudan kullanılabilir. Merkezi yıldızın kütlesi farklıysa genelleştirilmiş çekim bağıntısı gerekir. Aynı yarı büyük eksende daha büyük merkezi kütle daha kısa periyot oluşturur. Eliptik yörüngede a yarı büyük eksendir; anlık yıldız-gezegen uzaklığı değildir. Gezegenin yakın geçişte hızlanması, yörüngesinin ortalama periyodunu anlık uzaklığın küpünden hesaplayabileceğimiz anlamına gelmez. Önce karşılaştırmanın aynı merkez için yapıldığını kontrol et.",
      "source": "https://openstax.org/books/astronomy-2e/pages/3-1-the-laws-of-planetary-motion",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-astronomi-t02-q2",
    "course": "Astronomi",
    "topic": "Kepler oranlarında merkezi kütleyi korumak",
    "text": "Güneş çevresinde yarı büyük ekseni 9 astronomik birim olan küçük cismin periyodu yaklaşık 27 Dünya yılı olur.",
    "blank": "27",
    "wrong": [
      "9",
      "81",
      "3"
    ],
    "explanation": "P²=a³=729; pozitif periyot P=27 yıldır.",
    "source": "https://openstax.org/books/astronomy-2e/pages/3-1-the-laws-of-planetary-motion",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-02",
      "title": "Yörünge periyodu ve enerji"
    },
    "lessonTitle": "Yörünge periyodu ve enerji",
    "feedGroupKey": "v56-astronomi-t02-a",
    "feedHidden": true
  },
  {
    "key": "v56-astronomi-t02-q3",
    "course": "Astronomi",
    "topic": "Kepler oranlarında merkezi kütleyi korumak",
    "text": "Aynı merkezi yıldız çevresinde periyodu sekiz kat büyük gezegenin yarı büyük ekseni 4 kat büyüktür.",
    "blank": "4",
    "wrong": [
      "2",
      "8",
      "16"
    ],
    "explanation": "a oranı P oranının 2/3 kuvvetidir: 8^(2/3)=4.",
    "source": "https://openstax.org/books/astronomy-2e/pages/3-1-the-laws-of-planetary-motion",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-02",
      "title": "Yörünge periyodu ve enerji"
    },
    "lessonTitle": "Yörünge periyodu ve enerji",
    "feedGroupKey": "v56-astronomi-t02-a",
    "feedHidden": true
  },
  {
    "key": "v56-astronomi-t02-q4",
    "course": "Astronomi",
    "topic": "Bağlı yörüngede toplam enerjinin işareti",
    "text": "Aynı uydunun dairesel yörünge yarıçapı r’den 2r’ye çıkarılırsa son toplam mekanik enerjisinin mutlak değeri yarıya iner.",
    "blank": "yarıya iner",
    "wrong": [
      "iki katına çıkar",
      "değişmez",
      "dörtte bire iner"
    ],
    "explanation": "|E|=GMm/(2r) olduğundan yarıçapla ters orantılıdır; enerji daha az negatif olur.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/13-4-satellite-orbits-and-energy",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-02",
      "title": "Yörünge periyodu ve enerji"
    },
    "lessonTitle": "Yörünge periyodu ve enerji",
    "feedGroupKey": "v56-astronomi-t02-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Bağlı yörüngede toplam enerjinin işareti",
      "text": "İdeal iki cisim modelinde dairesel yörüngedeki uydunun kinetik enerjisi pozitiftir; çekim potansiyel enerjisi sıfır düzeyi sonsuzda seçildiğinde negatiftir. Toplam enerji E=−GMm/(2r) olur. Negatif işaret bağlı sistemi anlatır. Daha yüksek dairesel yörüngeye çıkarılan uydunun son sürati azalabilir; buna rağmen toplam enerjisi yükselir, yani daha az negatif olur. Dolayısıyla yüksek yörüngeye ulaşmak için enerji gerekmemesi sonucu çıkarılamaz. Örneğin yarıçap iki katına çıktığında toplam enerjinin mutlak değeri yarıya iner. Kaçış sınırında ideal toplam enerji sıfıra ulaşır. Bu karşılaştırmalar aynı merkez ve uydu kütlesi içindir; atmosfer sürtünmesi, itki sırasında izlenen geçiş yörüngesi ve başka cisimlerin etkileri ayrıca değerlendirilir.",
      "source": "https://openstax.org/books/university-physics-volume-1/pages/13-4-satellite-orbits-and-energy",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-astronomi-t02-q5",
    "course": "Astronomi",
    "topic": "Bağlı yörüngede toplam enerjinin işareti",
    "text": "Potansiyel enerjinin sonsuzda sıfır seçildiği ideal iki cisim modelinde bağlı bir yörüngenin toplam mekanik enerjisi negatiftir.",
    "blank": "negatiftir",
    "wrong": [
      "pozitiftir",
      "daima sıfırdır",
      "yalnız kinetik enerjiye eşittir"
    ],
    "explanation": "Bağlı sistemi ayırıp sonsuza götürmek için enerji eklemek gerekir; E<0 olur.",
    "source": "https://openstax.org/books/university-physics-volume-1/pages/13-4-satellite-orbits-and-energy",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-02",
      "title": "Yörünge periyodu ve enerji"
    },
    "lessonTitle": "Yörünge periyodu ve enerji",
    "feedGroupKey": "v56-astronomi-t02-b",
    "feedHidden": true
  },
  {
    "key": "v56-astronomi-t03-q1",
    "course": "Astronomi",
    "topic": "Doppler kaymasında göreli dalga boyu",
    "text": "Laboratuvar dalga boyu 600 nm olan çizgi 600,2 nm’de gözlenirse, küçük hız yaklaşımında c=300.000 km/s için uzaklaşma hızı 100 km/s olur.",
    "blank": "100 km/s",
    "wrong": [
      "1000 km/s",
      "10 km/s",
      "60 km/s"
    ],
    "explanation": "Δλ/λ₀=0,2/600=1/3000; c ile çarpılınca 100 km/s bulunur.",
    "source": "https://openstax.org/books/astronomy-2e/pages/5-6-the-doppler-effect",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-03",
      "title": "Tayftan hareket ve madde bilgisi"
    },
    "lessonTitle": "Tayftan hareket ve madde bilgisi",
    "feedGroupKey": "v56-astronomi-t03-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Doppler kaymasında göreli dalga boyu",
      "text": "Bir yıldızın bilinen tayf çizgisinin gözlenen dalga boyu, laboratuvar değerinden farklıysa görüş doğrultusundaki hareket hakkında bilgi çıkarılabilir. Hız ışık hızından çok küçükken v/c≈Δλ/λ₀ yaklaşımı kullanılır. Çizgi daha uzun dalga boyuna kaymışsa uzaklaşma, daha kısaya kaymışsa yaklaşma yorumlanır. Örneğin 500 nm çizginin 500,1 nm’de görülmesi, bu basit modelde yaklaşık 60 km/s uzaklaşma hızıdır. Bu ölçüm gökyüzü düzlemindeki yan hareketi tek başına vermez. Kozmolojik veya kütleçekimsel kaymaları da her durumda klasik Doppler hızı gibi yorumlamak doğru değildir. Birden fazla çizginin aynı oransal kaymayı göstermesi tanımlamayı güçlendirir; yalnız tek çizginin mutlak farkını başka dalga boylarıyla karşılaştırmak yanıltabilir.",
      "source": "https://openstax.org/books/astronomy-2e/pages/5-6-the-doppler-effect",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-astronomi-t03-q2",
    "course": "Astronomi",
    "topic": "Doppler kaymasında göreli dalga boyu",
    "text": "Bilinen yıldız çizgilerinin tamamının daha kısa dalga boyuna kayması, klasik Doppler yorumunda yıldızın bize yaklaştığını gösterir.",
    "blank": "yaklaştığını",
    "wrong": [
      "uzaklaştığını",
      "kütlesinin sıfırlandığını",
      "hiç hareket etmediğini"
    ],
    "explanation": "Görüş doğrultusundaki yaklaşma maviye kayma oluşturur; diğer kayma etkileri bu soruda dışlanmıştır.",
    "source": "https://openstax.org/books/astronomy-2e/pages/5-6-the-doppler-effect",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-03",
      "title": "Tayftan hareket ve madde bilgisi"
    },
    "lessonTitle": "Tayftan hareket ve madde bilgisi",
    "feedGroupKey": "v56-astronomi-t03-a",
    "feedHidden": true
  },
  {
    "key": "v56-astronomi-t03-q3",
    "course": "Astronomi",
    "topic": "Doppler kaymasında göreli dalga boyu",
    "text": "Aynı oransal Doppler kaymasında 400 nm çizginin kayması 0,08 nm ise 700 nm çizginin kayması 0,14 nm olur.",
    "blank": "0,14 nm",
    "wrong": [
      "0,08 nm",
      "0,28 nm",
      "0,04 nm"
    ],
    "explanation": "Δλ/λ oranı aynıdır; 700·(0,08/400)=0,14 nm.",
    "source": "https://openstax.org/books/astronomy-2e/pages/5-6-the-doppler-effect",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-03",
      "title": "Tayftan hareket ve madde bilgisi"
    },
    "lessonTitle": "Tayftan hareket ve madde bilgisi",
    "feedGroupKey": "v56-astronomi-t03-a",
    "feedHidden": true
  },
  {
    "key": "v56-astronomi-t03-q4",
    "course": "Astronomi",
    "topic": "Soğurma çizgisi element yokluğu değildir",
    "text": "Sürekli bir ışık kaynağının önündeki daha serin seyrek gaz, belirli dalga boylarında karanlık çizgili soğurma tayfı oluşturur.",
    "blank": "soğurma",
    "wrong": [
      "yalnız sürekli",
      "yalnız radyo",
      "tamamen çizgisiz"
    ],
    "explanation": "Gaz belirli fotonları soğurduğundan arka planın sürekli tayfında karanlık çizgiler görülür.",
    "source": "https://openstax.org/books/astronomy-2e/pages/5-3-spectroscopy-in-astronomy",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-03",
      "title": "Tayftan hareket ve madde bilgisi"
    },
    "lessonTitle": "Tayftan hareket ve madde bilgisi",
    "feedGroupKey": "v56-astronomi-t03-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Soğurma çizgisi element yokluğu değildir",
      "text": "Sürekli ışık daha serin ve seyrek bir gazdan geçerken bazı dalga boyları soğurulabilir; tayfta karanlık çizgiler oluşur. Aynı atomun belirli enerji düzeyleri, soğurma ve salma çizgilerini karakteristik dalga boylarına bağlar. Bir yıldızdaki çizginin güçlü olması yalnız element miktarına bağlı değildir; sıcaklık ve iyonlaşma durumu da hangi geçişlerin görülebileceğini değiştirir. Örneğin hidrojen çizgilerinin her sıcaklıkta aynı şiddette olması beklenmez. Bu nedenle tek zayıf çizgiden elementin kesin yok olduğu sonucu çıkarılamaz. Çizgi örüntüsü, birden fazla geçiş ve fiziksel koşullar birlikte değerlendirilir. Tayf, teleskop görüntüsündeki renkli bir yüzey fotoğrafı değildir; ışığın dalga boylarına ayrılmış nicel kaydıdır ve farklı ölçümlere kaynaklık eder.",
      "source": "https://openstax.org/books/astronomy-2e/pages/5-3-spectroscopy-in-astronomy",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-astronomi-t03-q5",
    "course": "Astronomi",
    "topic": "Soğurma çizgisi element yokluğu değildir",
    "text": "Yıldız tayfında bir elementin çizgilerinin zayıflığı, sıcaklık ve iyonlaşma etkileri nedeniyle elementin yokluğunu tek başına kanıtlamaz.",
    "blank": "kanıtlamaz",
    "wrong": [
      "kesin kanıtlar",
      "bütün atomları sayar",
      "kütleyi doğrudan verir"
    ],
    "explanation": "Çizgi şiddeti bolluk dışında atomların enerji ve iyonlaşma durumuna da bağlıdır.",
    "source": "https://openstax.org/books/astronomy-2e/pages/5-3-spectroscopy-in-astronomy",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-03",
      "title": "Tayftan hareket ve madde bilgisi"
    },
    "lessonTitle": "Tayftan hareket ve madde bilgisi",
    "feedGroupKey": "v56-astronomi-t03-b",
    "feedHidden": true
  },
  {
    "key": "v56-astronomi-t04-q1",
    "course": "Astronomi",
    "topic": "H–R diyagramında sıcaklık ile yarıçapı birleştirmek",
    "text": "Yüzey sıcaklıkları aynı iki yıldızdan ikincisinin ışınım gücü 16 kat ise yarıçapı birincinin 4 katıdır.",
    "blank": "4",
    "wrong": [
      "16",
      "2",
      "8"
    ],
    "explanation": "T sabitken L∝R²; yarıçap oranı √16=4 olur.",
    "source": "https://openstax.org/books/astronomy-2e/pages/18-4-the-h-r-diagram",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-04",
      "title": "Yıldız özellikleri ve teleskop sınırları"
    },
    "lessonTitle": "Yıldız özellikleri ve teleskop sınırları",
    "feedGroupKey": "v56-astronomi-t04-a",
    "feedHidden": false,
    "feedCard": {
      "title": "H–R diyagramında sıcaklık ile yarıçapı birleştirmek",
      "text": "Hertzsprung–Russell diyagramı yıldızların ışınım gücünü yüzey sıcaklığıyla birlikte karşılaştırır. Sıcaklık ekseni çoğunlukla sağa doğru azalır; alışılmış sayı ekseni gibi okumamak gerekir. Aynı sıcaklıkta daha büyük ışınım gücü, daha büyük yüzey alanı ve yarıçap anlamına gelir. L=4πR²σT⁴ bağıntısında sıcaklık eşitse ışınım gücü oranı yarıçap oranının karesidir. Örneğin aynı sıcaklıkta 25 kat güçlü yıldızın yarıçapı beş kat büyüktür. Buna karşılık sıcaklığı iki katına çıkan aynı yarıçaplı yıldız 16 kat fazla ışır. Kırmızı bir devin mavi küçük bir yıldızdan daha güçlü ışıyabilmesi bu iki değişkenin birlikte etkisindendir. Görünür parlaklık ayrıca uzaklığa bağlı olduğundan diyagramın düşey ekseniyle doğrudan aynı değildir.",
      "source": "https://openstax.org/books/astronomy-2e/pages/18-4-the-h-r-diagram",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-astronomi-t04-q2",
    "course": "Astronomi",
    "topic": "H–R diyagramında sıcaklık ile yarıçapı birleştirmek",
    "text": "Yarıçapı değişmeden yüzey sıcaklığı Kelvin cinsinden iki katına çıkan ideal yıldızın ışınım gücü 16 katına çıkar.",
    "blank": "16",
    "wrong": [
      "2",
      "4",
      "8"
    ],
    "explanation": "L∝T⁴ olduğundan çarpan 2⁴=16’dır.",
    "source": "https://openstax.org/books/astronomy-2e/pages/18-4-the-h-r-diagram",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-04",
      "title": "Yıldız özellikleri ve teleskop sınırları"
    },
    "lessonTitle": "Yıldız özellikleri ve teleskop sınırları",
    "feedGroupKey": "v56-astronomi-t04-a",
    "feedHidden": true
  },
  {
    "key": "v56-astronomi-t04-q3",
    "course": "Astronomi",
    "topic": "H–R diyagramında sıcaklık ile yarıçapı birleştirmek",
    "text": "Yarıçapı iki katına, Kelvin sıcaklığı yarıya değişen iki yıldız karşılaştırmasında ikinci ışınım gücü ilkinin 1/4 kadarıdır.",
    "blank": "1/4",
    "wrong": [
      "1",
      "4",
      "1/16"
    ],
    "explanation": "L₂/L₁=(2)²·(1/2)⁴=4/16=1/4.",
    "source": "https://openstax.org/books/astronomy-2e/pages/18-4-the-h-r-diagram",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-04",
      "title": "Yıldız özellikleri ve teleskop sınırları"
    },
    "lessonTitle": "Yıldız özellikleri ve teleskop sınırları",
    "feedGroupKey": "v56-astronomi-t04-a",
    "feedHidden": true
  },
  {
    "key": "v56-astronomi-t04-q4",
    "course": "Astronomi",
    "topic": "Teleskopta büyütme ve ayırma gücü",
    "text": "Aynı dalga boyunda kırınımla sınırlı teleskobun açıklık çapı üç katına çıkarsa ayırt edilebilen en küçük açısal ayrım üçte bire iner.",
    "blank": "üçte bire iner",
    "wrong": [
      "üç katına çıkar",
      "dokuz katına çıkar",
      "değişmez"
    ],
    "explanation": "Kırınım sınırı λ/D ile orantılıdır; D üç kat olunca sınır açı üçte bir olur.",
    "source": "https://openstax.org/books/astronomy-2e/pages/6-1-telescopes",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-04",
      "title": "Yıldız özellikleri ve teleskop sınırları"
    },
    "lessonTitle": "Yıldız özellikleri ve teleskop sınırları",
    "feedGroupKey": "v56-astronomi-t04-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Teleskopta büyütme ve ayırma gücü",
      "text": "Bir teleskobun daha fazla büyütmesi, yakın iki kaynağı mutlaka ayıracağı anlamına gelmez. Işık toplama gücü açıklık alanıyla artar; aynı optik kayıplarda çap iki kat olursa toplanan ışık yaklaşık dört kat olur. Kırınım sınırındaki açısal çözünürlük ise yaklaşık λ/D ile değişir; aynı dalga boyunda büyük çap daha küçük açısal ayrımları seçebilir. Atmosferin bulanıklaştırması yerdeki gözlemleri ayrıca sınırlar; teorik çözünürlüğe her gece ulaşılamaz. Aynı teleskopa gereğinden güçlü mercek takmak yeni ayrıntı üretmek yerine bulanık görüntüyü büyütebilir. Görüntü kalitesini karşılaştırırken açıklık, gözlenen dalga boyu, atmosfer ve algılayıcı birlikte değerlendirilmelidir. Bir ölçütün iyileşmesi diğer bütün ölçütlerin de aynı oranda iyileştiği anlamına gelmez.",
      "source": "https://openstax.org/books/astronomy-2e/pages/6-1-telescopes",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-astronomi-t04-q5",
    "course": "Astronomi",
    "topic": "Teleskopta büyütme ve ayırma gücü",
    "text": "Optik kayıpları eşit iki teleskoptan birinin açıklık çapı diğerinin iki katıysa ışık toplama alanı 4 kat büyüktür.",
    "blank": "4",
    "wrong": [
      "2",
      "8",
      "16"
    ],
    "explanation": "Dairesel alan çapın karesiyle orantılıdır; 2²=4.",
    "source": "https://openstax.org/books/astronomy-2e/pages/6-1-telescopes",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-astronomi-04",
      "title": "Yıldız özellikleri ve teleskop sınırları"
    },
    "lessonTitle": "Yıldız özellikleri ve teleskop sınırları",
    "feedGroupKey": "v56-astronomi-t04-b",
    "feedHidden": true
  },
  {
    "key": "v56-tip-t01-q1",
    "course": "Tıp",
    "topic": "Klirens hesabında hacim ile madde miktarı",
    "text": "Bir belirteçte idrar/plazma derişim oranı 80 ve idrar akımı 1,5 mL/dakika ise klirens 120 mL/dakika olur.",
    "blank": "120 mL/dakika",
    "wrong": [
      "80 mL/dakika",
      "53,3 mL/dakika",
      "1,5 mL/dakika"
    ],
    "explanation": "C=(U/P)·V=80·1,5=120 mL/dakika; klirens idrar akımıyla aynı kavram değildir.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/25-5-physiology-of-urine-formation",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-01",
      "title": "Böbrekte süzülme ve madde dengesi"
    },
    "lessonTitle": "Böbrekte süzülme ve madde dengesi",
    "feedGroupKey": "v56-tip-t01-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Klirens hesabında hacim ile madde miktarı",
      "text": "Böbrek klirensi, bir maddenin idrarla atılma hızının plazma derişimine bölünmesiyle hesaplanan kuramsal plazma hacmidir. C=U·V/P bağıntısında U idrar derişimi, V dakikadaki idrar hacmi, P plazma derişimidir. Örneğin U/P oranı 60 ve V=2 mL/dakika ise klirens 120 mL/dakikadır. Bu sayı, dakikada 120 mL idrar üretildiğini göstermez. Serbest süzülen, geri emilmeyen ve salgılanmayan bir belirtecin klirensi glomerüler süzülmeyi yansıtır. İnülin bu amaçla kullanılan örneklerden biridir; kreatinin ölçümü de değerlendirmede kullanılır ancak tam aynı ideal koşulları sağlamaz. Bu kart eğitim amaçlı bir modeldir; tek bir sayıdan kişisel böbrek tanısı veya ilaç dozu çıkarılamaz. Birimleri eşleştirmek özellikle derişim oranlarında önemlidir.",
      "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/25-5-physiology-of-urine-formation",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-tip-t01-q2",
    "course": "Tıp",
    "topic": "Klirens hesabında hacim ile madde miktarı",
    "text": "Serbest süzülen ve tübülde geri emilmeyen ya da salgılanmayan belirtecin klirensi, glomerüler süzülme hızını yansıtır.",
    "blank": "glomerüler süzülme hızını",
    "wrong": [
      "günlük idrar hacmini",
      "kalp atım hızını",
      "plazma protein miktarını"
    ],
    "explanation": "Belirtecin idrarla çıkışı yalnız süzülen yükten gelir; klirens GFR’ye eşittir.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/25-5-physiology-of-urine-formation",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-01",
      "title": "Böbrekte süzülme ve madde dengesi"
    },
    "lessonTitle": "Böbrekte süzülme ve madde dengesi",
    "feedGroupKey": "v56-tip-t01-a",
    "feedHidden": true
  },
  {
    "key": "v56-tip-t01-q3",
    "course": "Tıp",
    "topic": "Klirens hesabında hacim ile madde miktarı",
    "text": "İdrar akımı ve plazma derişimi sabitken bir belirtecin idrar derişimi iki katına çıkarsa hesaplanan klirensi 2 katına çıkar.",
    "blank": "2",
    "wrong": [
      "1/2",
      "4",
      "1"
    ],
    "explanation": "C=UV/P bağıntısında yalnız U iki katına çıktığından C de iki katına çıkar.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/25-5-physiology-of-urine-formation",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-01",
      "title": "Böbrekte süzülme ve madde dengesi"
    },
    "lessonTitle": "Böbrekte süzülme ve madde dengesi",
    "feedGroupKey": "v56-tip-t01-a",
    "feedHidden": true
  },
  {
    "key": "v56-tip-t01-q4",
    "course": "Tıp",
    "topic": "Filtrasyon bariyeri ve geri emilim",
    "text": "Bir madde dakikada 50 mg süzülüyor, 35 mg geri emiliyor ve 5 mg tübüle salgılanıyorsa idrarla atılım hızı 20 mg/dakika olur.",
    "blank": "20 mg/dakika",
    "wrong": [
      "10 mg/dakika",
      "40 mg/dakika",
      "90 mg/dakika"
    ],
    "explanation": "Atılan=süzülen−geri emilen+salgılanan=50−35+5=20 mg/dakika.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/25-4-microscopic-anatomy-of-the-kidney",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-01",
      "title": "Böbrekte süzülme ve madde dengesi"
    },
    "lessonTitle": "Böbrekte süzülme ve madde dengesi",
    "feedGroupKey": "v56-tip-t01-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Filtrasyon bariyeri ve geri emilim",
      "text": "Glomerül filtrasyonu, kanın bütün bileşenlerini aynı oranda Bowman boşluğuna aktaran bir elek değildir. Sağlıklı bariyer kan hücrelerinin ve büyük proteinlerin geçişini büyük ölçüde sınırlar; küçük çözünmüş maddeler ve su daha kolay süzülür. Daha sonra tübüller bu ilk filtratı seçici geri emilim ve salgılamayla değiştirir. Bu yüzden idrarda bir maddenin az bulunması, glomerülden hiç süzülmediğini kanıtlamaz. Örneğin glikoz süzülüp normal koşullarda büyük ölçüde geri emilebilir. Süzülen miktar ile atılan miktar arasındaki fark, tübüler işlemleri değerlendirmek için kullanılır. Protein veya hücre geçişine ilişkin klinik değerlendirme ise tek bir eğitim şemasına indirgenemez. Karttaki hesaplar fizyoloji ilkelerini açıklayan varsayımsal örneklerdir; kişisel sağlık kararı için kullanılmamalıdır.",
      "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/25-4-microscopic-anatomy-of-the-kidney",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-tip-t01-q5",
    "course": "Tıp",
    "topic": "Filtrasyon bariyeri ve geri emilim",
    "text": "Normal glomerüler bariyerden küçük glikoz molekülleri geçebilirken alyuvarların önemli ölçüde tutulması, bariyerin seçiciliği ile açıklanır.",
    "blank": "seçiciliği",
    "wrong": [
      "bütün maddeleri eşit geçirmesi",
      "yalnız idrar hacmi",
      "alyuvarların tübülde üretilmesi"
    ],
    "explanation": "Filtrasyon bariyeri büyük yapıları ve kan hücrelerini büyük ölçüde dolaşımda tutar.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/25-4-microscopic-anatomy-of-the-kidney",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-01",
      "title": "Böbrekte süzülme ve madde dengesi"
    },
    "lessonTitle": "Böbrekte süzülme ve madde dengesi",
    "feedGroupKey": "v56-tip-t01-b",
    "feedHidden": true
  },
  {
    "key": "v56-tip-t02-q1",
    "course": "Tıp",
    "topic": "Dakika ventilasyonu ile alveoler ventilasyon",
    "text": "Soluk hacmi 600 mL, ölü boşluğu 150 mL ve sıklığı 10/dakika olan modelde alveoler ventilasyon 4500 mL/dakika olur.",
    "blank": "4500 mL/dakika",
    "wrong": [
      "6000 mL/dakika",
      "1500 mL/dakika",
      "7500 mL/dakika"
    ],
    "explanation": "(600−150)·10=4500 mL/dakika; ölü boşluk hacmi her solukta çıkarılır.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-02",
      "title": "Solunumda etkili hacim ve gaz taşıma"
    },
    "lessonTitle": "Solunumda etkili hacim ve gaz taşıma",
    "feedGroupKey": "v56-tip-t02-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Dakika ventilasyonu ile alveoler ventilasyon",
      "text": "Bir dakikada solunuma katılan toplam hacim, gaz değişimine ulaşan taze hava hacmiyle aynı değildir. Anatomik ölü boşlukta kalan hava bu farkı oluşturur. Basit modelde dakika ventilasyonu soluk hacmiyle sıklığın çarpımı, alveoler ventilasyon ise (soluk hacmi−ölü boşluk)×sıklık olarak hesaplanır. Örneğin 500 mL soluk hacmi, 150 mL ölü boşluk ve dakikada 12 soluk için alveoler hacim 4200 mL/dakikadır. Aynı toplam dakika hacmini daha sık ve yüzeysel solumayla sağlamak alveollere ulaşan taze havayı azaltabilir. Bu hesaplar sabit ölü boşluk ve düzenli solunum varsayar; gerçek gaz değişiminde kanlanma ve zar özellikleri de önemlidir. Örnek değerler eğitim amaçlıdır, kişisel solunum yeterliliğini tek başına değerlendirmez.",
      "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-tip-t02-q2",
    "course": "Tıp",
    "topic": "Dakika ventilasyonu ile alveoler ventilasyon",
    "text": "Aynı 6000 mL/dakika toplam ventilasyonda, ölü boşluk 150 mL iken 500 mL×12 düzeni 300 mL×20 düzeninden daha yüksek alveoler ventilasyon sağlar.",
    "blank": "yüksek",
    "wrong": [
      "düşük",
      "daima eşit",
      "sıfır"
    ],
    "explanation": "İlk düzen (500−150)·12=4200, ikinci düzen (300−150)·20=3000 mL/dakika sağlar.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-02",
      "title": "Solunumda etkili hacim ve gaz taşıma"
    },
    "lessonTitle": "Solunumda etkili hacim ve gaz taşıma",
    "feedGroupKey": "v56-tip-t02-a",
    "feedHidden": true
  },
  {
    "key": "v56-tip-t02-q3",
    "course": "Tıp",
    "topic": "Dakika ventilasyonu ile alveoler ventilasyon",
    "text": "Ölü boşluk 200 mL ve sıklık 15/dakika iken alveoler ventilasyonun 6000 mL/dakika olması için soluk hacmi 600 mL olmalıdır.",
    "blank": "600 mL",
    "wrong": [
      "400 mL",
      "800 mL",
      "200 mL"
    ],
    "explanation": "6000/15=400 mL alveole ulaşır; 200 mL ölü boşluk eklenince toplam soluk hacmi 600 mL olur.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-02",
      "title": "Solunumda etkili hacim ve gaz taşıma"
    },
    "lessonTitle": "Solunumda etkili hacim ve gaz taşıma",
    "feedGroupKey": "v56-tip-t02-a",
    "feedHidden": true
  },
  {
    "key": "v56-tip-t02-q4",
    "course": "Tıp",
    "topic": "Hemoglobin bağlanması ve dokuya bırakma",
    "text": "Oksijen ayrışma eğrisinin sağa kayması, aynı oksijen kısmi basıncında hemoglobinin oksijene ilgisinin azaldığını gösterir.",
    "blank": "azaldığını",
    "wrong": [
      "arttığını",
      "sınırsız olduğunu",
      "hiç değişmediğini"
    ],
    "explanation": "Daha düşük ilgi dokuda bırakmayı kolaylaştırır; aynı basınçta doygunluk daha düşüktür.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-5-transport-of-gases",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-02",
      "title": "Solunumda etkili hacim ve gaz taşıma"
    },
    "lessonTitle": "Solunumda etkili hacim ve gaz taşıma",
    "feedGroupKey": "v56-tip-t02-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Hemoglobin bağlanması ve dokuya bırakma",
      "text": "Oksijenin büyük bölümü kanda hemoglobine bağlı taşınır; çözünmüş oksijen küçük bir pay oluşturur. Hemoglobinin oksijene ilgisi ortam koşullarına bağlıdır. Karbondioksitin arttığı ve pH’ın düştüğü etkin dokularda oksijenin bırakılması kolaylaşabilir; bu ilişki Bohr etkisiyle açıklanır. Aynı oksijen kısmi basıncında sağa kayan eğri daha düşük hemoglobin doygunluğuna karşılık gelir. Bu, akciğerde her koşulda bağlanmanın tamamen durduğu anlamına gelmez. Karbondioksitin taşınmasında ise bikarbonat önemli bir yoldur; bütün CO₂’nin yalnız hemoglobine bağlandığı söylenemez. Kısmi basınç, toplam oksijen içeriği ve doygunluk farklı büyüklüklerdir. Bu ayrımlar eğitim amaçlıdır; tek bir eğri veya değerden kişisel tanı çıkarmak uygun değildir.",
      "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-5-transport-of-gases",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-tip-t02-q5",
    "course": "Tıp",
    "topic": "Hemoglobin bağlanması ve dokuya bırakma",
    "text": "Kandaki karbondioksitin önemli ve en büyük bölümü, taşınma sırasında bikarbonat biçimine dönüştürülür.",
    "blank": "bikarbonat",
    "wrong": [
      "glikoz",
      "moleküler azot",
      "oksihemoglobin"
    ],
    "explanation": "CO₂’nin büyük kısmı karbonik anhidrazla bağlantılı süreçte HCO₃⁻ olarak taşınır.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-5-transport-of-gases",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-02",
      "title": "Solunumda etkili hacim ve gaz taşıma"
    },
    "lessonTitle": "Solunumda etkili hacim ve gaz taşıma",
    "feedGroupKey": "v56-tip-t02-b",
    "feedHidden": true
  },
  {
    "key": "v56-tip-t03-q1",
    "course": "Tıp",
    "topic": "Kalp debisinde iki çarpanı birlikte izlemek",
    "text": "Atım hacmi 75 mL ve kalp hızı 80/dakika ise tek karıncığın kalp debisi 6 L/dakika olur.",
    "blank": "6 L/dakika",
    "wrong": [
      "12 L/dakika",
      "0,6 L/dakika",
      "1,07 L/dakika"
    ],
    "explanation": "75·80=6000 mL/dakika; litreye çevrilince 6 L/dakika bulunur.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-4-cardiac-physiology",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-03",
      "title": "Dolaşımda debi ve basınç ilişkileri"
    },
    "lessonTitle": "Dolaşımda debi ve basınç ilişkileri",
    "feedGroupKey": "v56-tip-t03-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Kalp debisinde iki çarpanı birlikte izlemek",
      "text": "Kalp debisi, tek karıncığın bir dakikada dolaşıma gönderdiği kan hacmidir. Atım hacmi ile kalp hızının çarpımıdır. Örneğin 70 mL atım hacmi ve dakikada 80 atım, 5600 mL/dakika debi verir. Kalp hızı artarken atım hacmi düşerse son debi yalnız hıza bakılarak belirlenemez; iki etki birlikte hesaplanmalıdır. Çok hızlı ritimlerde dolum süresinin kısalması atım hacmini etkileyebilir. Sağ ve sol kalbin uzun dönem ortalama debileri kapalı dolaşımda birbirine uyumludur; iki karıncığın debisini toplayıp sistemik debi diye vermek doğru değildir. Bu basitleştirilmiş sayısal örnekler kardiyovasküler fizyolojiyi öğretir; bireysel sağlık durumunu veya güvenli egzersiz sınırını tek başına belirlemez.",
      "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-4-cardiac-physiology",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-tip-t03-q2",
    "course": "Tıp",
    "topic": "Kalp debisinde iki çarpanı birlikte izlemek",
    "text": "Kalp hızı %25 artarken atım hacmi %20 azalırsa, çarpım modeliyle kalp debisi değişmez.",
    "blank": "değişmez",
    "wrong": [
      "%5 artar",
      "%5 azalır",
      "%45 azalır"
    ],
    "explanation": "Oranlar 1,25 ve 0,80’dir; çarpımları 1 olduğu için debi aynı kalır.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-4-cardiac-physiology",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-03",
      "title": "Dolaşımda debi ve basınç ilişkileri"
    },
    "lessonTitle": "Dolaşımda debi ve basınç ilişkileri",
    "feedGroupKey": "v56-tip-t03-a",
    "feedHidden": true
  },
  {
    "key": "v56-tip-t03-q3",
    "course": "Tıp",
    "topic": "Kalp debisinde iki çarpanı birlikte izlemek",
    "text": "Debisi 7,2 L/dakika ve hızı 120/dakika olan kalbin atım hacmi 60 mL olur.",
    "blank": "60 mL",
    "wrong": [
      "600 mL",
      "100 mL",
      "86,4 mL"
    ],
    "explanation": "7200 mL/dakika, 120 atım/dakikaya bölünür; bir atımda 60 mL elde edilir.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-4-cardiac-physiology",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-03",
      "title": "Dolaşımda debi ve basınç ilişkileri"
    },
    "lessonTitle": "Dolaşımda debi ve basınç ilişkileri",
    "feedGroupKey": "v56-tip-t03-a",
    "feedHidden": true
  },
  {
    "key": "v56-tip-t03-q4",
    "course": "Tıp",
    "topic": "Kan akımında basınç farkı ve direnç",
    "text": "İdeal laminer akış modelinde damar uzunluğu ve viskozite sabitken yarıçap yarıya düşerse direnç 16 katına çıkar.",
    "blank": "16",
    "wrong": [
      "2",
      "4",
      "8"
    ],
    "explanation": "Poiseuille ilişkisinde R∝1/r⁴; (1/(1/2))⁴=16.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/20-2-blood-flow-blood-pressure-and-resistance",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-03",
      "title": "Dolaşımda debi ve basınç ilişkileri"
    },
    "lessonTitle": "Dolaşımda debi ve basınç ilişkileri",
    "feedGroupKey": "v56-tip-t03-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Kan akımında basınç farkı ve direnç",
      "text": "Bir damar yatağından geçen akım, basınç farkıyla artıp dirençle azalır; basit model Q=ΔP/R biçimindedir. Mutlak basınç yerine giriş ve çıkış arasındaki fark kullanılmalıdır. Damar yarıçapı direnci güçlü biçimde etkiler; ideal laminer akışta direnç yarıçapın dördüncü kuvvetiyle ters orantılıdır. Bu sonuç, yaşayan damarın her durumda katı ve değişmez bir boru gibi davrandığı anlamına gelmez. Ortalama arter basıncı da sistolik ve diyastolik basıncın sıradan aritmetik ortalaması değildir; normal hızdaki yaklaşık hesapta diyastolik basınca nabız basıncının üçte biri eklenir. Çok farklı ritim ve koşullarda bu yaklaşım sınırlanır. Eğitim hesaplarında hangi varsayımın kullanıldığını belirtmek, basınç ile akımı birbirinin aynısı saymayı önler.",
      "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/20-2-blood-flow-blood-pressure-and-resistance",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-tip-t03-q5",
    "course": "Tıp",
    "topic": "Kan akımında basınç farkı ve direnç",
    "text": "Normal hız için yaklaşık formülle 120/75 mmHg basıncın ortalama arter basıncı 90 mmHg bulunur.",
    "blank": "90 mmHg",
    "wrong": [
      "97,5 mmHg",
      "45 mmHg",
      "120 mmHg"
    ],
    "explanation": "75+(120−75)/3=75+15=90 mmHg; basit iki sayı ortalaması kullanılmaz.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/20-2-blood-flow-blood-pressure-and-resistance",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-03",
      "title": "Dolaşımda debi ve basınç ilişkileri"
    },
    "lessonTitle": "Dolaşımda debi ve basınç ilişkileri",
    "feedGroupKey": "v56-tip-t03-b",
    "feedHidden": true
  },
  {
    "key": "v56-tip-t04-q1",
    "course": "Tıp",
    "topic": "Tiroid ekseninde kaynak ile yanıtı ayırmak",
    "text": "Hipofiz ve hipotalamusun sağlam olduğu primer tiroid yetersizliği modelinde, tiroid hormonu azalırken TSH yükselir.",
    "blank": "yükselir",
    "wrong": [
      "azalır",
      "zorunlu olarak sıfır olur",
      "tiroid hormonu haline dönüşür"
    ],
    "explanation": "Azalan tiroid hormonu negatif geri bildirimi azaltır; hipofizin uyarıcı TSH yanıtı artar.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-4-the-thyroid-gland",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-04",
      "title": "Hormonal geri bildirim ve asit-baz"
    },
    "lessonTitle": "Hormonal geri bildirim ve asit-baz",
    "feedGroupKey": "v56-tip-t04-a",
    "feedHidden": false,
    "feedCard": {
      "title": "Tiroid ekseninde kaynak ile yanıtı ayırmak",
      "text": "Hipotalamus ve hipofiz, tiroid bezinin hormon üretimini düzenleyen eksenin parçalarıdır. Hipofizden salınan TSH tiroidi uyarır; tiroid hormonları ise hipofiz ve hipotalamusa negatif geri bildirim yapar. Basit primer bozukluk modelinde tiroidin hormon üretimi azalırsa serbest T4 düşerken TSH yükselmesi beklenir. Ancak hipofizin kendisi yeterli TSH sağlayamıyorsa aynı karşıt yön kuralı her durumda uygulanamaz. Bu nedenle bir hormonun azlığını tek bir bezin hastalığı diye yorumlamak hatalıdır. İyot, tiroid hormonlarının yapısında yer alır fakat her hormon sorunu yalnız iyot yetersizliğine indirgenemez. Buradaki örnekler düzenleyici mekanizmayı öğretir; laboratuvar sonuçlarının kişisel tanısı için klinik değerlendirme, referans aralığı ve diğer bilgiler gerekir.",
      "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-4-the-thyroid-gland",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-tip-t04-q2",
    "course": "Tıp",
    "topic": "Tiroid ekseninde kaynak ile yanıtı ayırmak",
    "text": "Normal tiroid geri bildiriminde dolaşımdaki tiroid hormonunun artması, hipofizden TSH salınmasını baskılar.",
    "blank": "baskılar",
    "wrong": [
      "artırır",
      "her zaman iki kat yapar",
      "TSH’yi glikoza çevirir"
    ],
    "explanation": "Negatif geri bildirim, eksenin üst basamaklarındaki uyarıyı azaltır.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-4-the-thyroid-gland",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-04",
      "title": "Hormonal geri bildirim ve asit-baz"
    },
    "lessonTitle": "Hormonal geri bildirim ve asit-baz",
    "feedGroupKey": "v56-tip-t04-a",
    "feedHidden": true
  },
  {
    "key": "v56-tip-t04-q3",
    "course": "Tıp",
    "topic": "Tiroid ekseninde kaynak ile yanıtı ayırmak",
    "text": "TSH’nin temel kaynağı ön hipofiz olarak adlandırılan dokudur; tiroid bezi bu hormonun hedefidir.",
    "blank": "ön hipofiz",
    "wrong": [
      "tiroid follikülü",
      "böbrek korteksi",
      "arka hipofiz"
    ],
    "explanation": "TSH hipofiz ön lobundan salınır; tiroidi T3/T4 üretimi için uyarır.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-4-the-thyroid-gland",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-04",
      "title": "Hormonal geri bildirim ve asit-baz"
    },
    "lessonTitle": "Hormonal geri bildirim ve asit-baz",
    "feedGroupKey": "v56-tip-t04-a",
    "feedHidden": true
  },
  {
    "key": "v56-tip-t04-q4",
    "course": "Tıp",
    "topic": "Solunumun asit-baz dengesine katkısı",
    "text": "Bikarbonat ve diğer koşullar sabitken alveoler ventilasyon artışıyla CO₂’nin azalması, kan pH’ını yükseltici yönde etkiler.",
    "blank": "yükseltici",
    "wrong": [
      "düşürücü",
      "her zaman nötrleştirici",
      "etkisiz"
    ],
    "explanation": "CO₂ azalması karbonik asit sistemini H⁺ tüketimi yönüne kaydırır; pH yükselme eğilimi gösterir.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/26-4-acid-base-balance",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-04",
      "title": "Hormonal geri bildirim ve asit-baz"
    },
    "lessonTitle": "Hormonal geri bildirim ve asit-baz",
    "feedGroupKey": "v56-tip-t04-b",
    "feedHidden": false,
    "feedCard": {
      "title": "Solunumun asit-baz dengesine katkısı",
      "text": "Karbondioksit, su ve bikarbonat sistemi kandaki asit-baz düzeninin önemli parçalarındandır. CO₂ uzaklaştırılmasının artması, diğer koşullar sabitken hidrojen iyonu yükünü azaltıcı ve pH’ı yükseltici yönde etki yapar. Ventilasyon azalınca CO₂ tutulması ters yönde etkileyebilir. Kimyasal tamponlar hızlı yanıt verirken akciğer ve böbrek düzenlemesi farklı zaman ölçeklerinde katkıda bulunur. Metabolik asit yüküne karşı ventilasyon artışı bir telafi mekanizması olabilir; ancak telafi, başlangıç nedenini ortadan kaldırmakla aynı değildir. Bikarbonat değişimi ile CO₂ değişimini birlikte okumadan yalnız pH değerinden sorunun kaynağı kesinleştirilemez. Bu ders tedavi önerisi içermez; fizyolojik yön ilişkilerini açıklar. Kişisel solunum veya ilaç değişikliği yapılması sonucuna varılmamalıdır.",
      "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/26-4-acid-base-balance",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-tip-t04-q5",
    "course": "Tıp",
    "topic": "Solunumun asit-baz dengesine katkısı",
    "text": "Asit-baz düzenlemesinde böbreğin hidrojen iyonu atılımını artırıp bikarbonatı koruması, asit yüküne karşı telafi sağlar.",
    "blank": "telafi",
    "wrong": [
      "oksijen üretimi",
      "glikozun DNA’ya dönüşümü",
      "yalnız mekanik filtrasyon"
    ],
    "explanation": "Böbrekler asit atılımı ve bikarbonat düzenlemesiyle katkı sağlar; bu başlangıç nedeninin giderildiğini tek başına göstermez.",
    "source": "https://openstax.org/books/anatomy-and-physiology-2e/pages/26-4-acid-base-balance",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-tip-04",
      "title": "Hormonal geri bildirim ve asit-baz"
    },
    "lessonTitle": "Hormonal geri bildirim ve asit-baz",
    "feedGroupKey": "v56-tip-t04-b",
    "feedHidden": true
  },
  {
    "key": "v56-tarih-t01-q1",
    "course": "Tarih",
    "topic": "Belgede amaç ve hedef kitle",
    "text": "Bir vali, merkeze gönderdiği raporda vergi artışının sorunsuz karşılandığını yazar. Bu rapordan doğrudan çıkarılabilecek sonuç, yönetimin merkeze sunduğu değerlendirmenin bu yönde olduğudur.",
    "blank": "yönetimin merkeze sunduğu değerlendirmenin",
    "wrong": [
      "halkın tamamının gerçek düşüncesinin",
      "ülkedeki bütün grupların ortak kanaatinin",
      "verginin nihai ekonomik etkisinin"
    ],
    "explanation": "Yazar ve muhatap, kaynağın hangi bakış açısını doğrudan belgelediğini belirler; toplumsal kabul için bağımsız kanıt gerekir.",
    "source": "https://www.nationalarchives.gov.uk/education/students/study-resources/working-with-records/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-01",
      "title": "Belgede amaç ve hedef kitle / Bağımsız tanıklık ve doğrulama"
    },
    "lessonTitle": "Belgede amaç ve hedef kitle / Bağımsız tanıklık ve doğrulama",
    "feedGroupKey": "v56-tarih-konu-01",
    "feedHidden": false,
    "feedCard": {
      "title": "Aynı olay, farklı muhatap",
      "text": "Bir belgenin olayla çağdaş olması, içindeki bütün yargıları kendiliğinden doğru yapmaz. Önce yazarı, hazırlanma zamanı, muhatabı ve amacı belirlenir; ardından belgenin neyi doğrudan gösterdiği ayrılır. Örneğin vergi artışını savunan bir yönetici raporu, yönetimin gerekçelerini anlamak için değerlidir. Fakat halkın tamamının bu artışı desteklediğini tek başına kanıtlayamaz. Resmî belgeyi kusursuz, kişisel mektubu bütünüyle değersiz saymak da hatadır. Her kaynak farklı bir araştırma sorusunda işe yarayabilir. Tarih sorularında belgenin güvenilirliği hakkında genel etiket vermek yerine, belli bir iddiayı hangi ayrıntının desteklediğini göstermek gerekir. Kaynak eleştirisi, belgeyi çöpe atmak değil, kanıtın sınırını doğru kurmaktır.",
      "source": "https://www.nationalarchives.gov.uk/education/students/study-resources/working-with-records/",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-tarih-t01-q2",
    "course": "Tarih",
    "topic": "Belgede amaç ve hedef kitle",
    "text": "Bir savaş sırasında halka moral vermek amacıyla hazırlanan bildirinin kayıpları az göstermesi mümkündür. Araştırmacının öncelikle incelemesi gereken unsur belgenin hazırlanma amacıdır.",
    "blank": "hazırlanma amacıdır",
    "wrong": [
      "yalnız yazılı olma özelliğidir",
      "resmî üslubunun kusursuzluğudur",
      "haberin başka metinlerdeki tekrar sayısıdır"
    ],
    "explanation": "Muhatap ve amaç, hangi ayrıntıların seçilmiş veya dışarıda bırakılmış olabileceğini değerlendirmeyi sağlar.",
    "source": "https://www.nationalarchives.gov.uk/education/students/study-resources/working-with-records/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-01",
      "title": "Belgede amaç ve hedef kitle / Bağımsız tanıklık ve doğrulama"
    },
    "lessonTitle": "Belgede amaç ve hedef kitle / Bağımsız tanıklık ve doğrulama",
    "feedGroupKey": "v56-tarih-konu-01",
    "feedHidden": true
  },
  {
    "key": "v56-tarih-t01-q3",
    "course": "Tarih",
    "topic": "Belgede amaç ve hedef kitle",
    "text": "Bir tüccarın günlüğü fiyatları, bir resmî kayıt da vergi tahsilatını gösteriyorsa bu kaynakların değeri araştırma sorusuna göre değişir.",
    "blank": "araştırma sorusuna göre değişir",
    "wrong": [
      "yalnız resmî kayıt lehine sabittir",
      "belgeyi yazanın unvanıyla bütünüyle belirlenir",
      "kişisel belgeler için her zaman sıfırdır"
    ],
    "explanation": "Kaynağın işe yararlılığı, hangi iddianın araştırıldığına bağlıdır; tek bir mutlak kaynak sıralaması yoktur.",
    "source": "https://www.nationalarchives.gov.uk/education/students/study-resources/working-with-records/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-01",
      "title": "Belgede amaç ve hedef kitle / Bağımsız tanıklık ve doğrulama"
    },
    "lessonTitle": "Belgede amaç ve hedef kitle / Bağımsız tanıklık ve doğrulama",
    "feedGroupKey": "v56-tarih-konu-01",
    "feedHidden": true
  },
  {
    "key": "v56-tarih-t01-q4",
    "course": "Tarih",
    "topic": "Bağımsız tanıklık ve doğrulama",
    "text": "Üç hatıratın aynı gazete haberini kaynak göstererek bir olayı aktarması, üç bağımsız tanıklık değil ortak bir bilgi zinciri oluşturur.",
    "blank": "ortak bir bilgi zinciri",
    "wrong": [
      "üç ayrı görgü tanıklığı",
      "üç bağımsız doğrulama",
      "birbirinden habersiz kayıtlar"
    ],
    "explanation": "Aynı ilk habere dayanan aktarımlar, birbirini bağımsız biçimde doğrulamış sayılmaz.",
    "source": "https://www.archives.gov/education/research/history-in-the-raw.html",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-01",
      "title": "Belgede amaç ve hedef kitle / Bağımsız tanıklık ve doğrulama"
    },
    "lessonTitle": "Belgede amaç ve hedef kitle / Bağımsız tanıklık ve doğrulama",
    "feedGroupKey": "v56-tarih-konu-02",
    "feedHidden": false,
    "feedCard": {
      "title": "İki belge her zaman iki kanıt değildir",
      "text": "Bir iddiayı iki ayrı yerde görmek, iki bağımsız tanık bulmakla aynı şey değildir. İkinci yazar birincinin haberini aktarmışsa, aslında aynı bilgi zinciri tekrar edilmiş olabilir. Tarihçi kaynakların birbirinden habersiz oluşup oluşmadığını ve aynı ayrıntıya nasıl ulaştığını araştırır. Örneğin bir gazete haberini aynen kullanan iki hatırat, olaya üç ayrı tanıklık oluşturmaz. Buna karşılık bağımsız bir sevkiyat listesiyle kişisel bir mektubun aynı hareketi farklı yönlerden doğrulaması iddiayı güçlendirir. Kaynaklar çeliştiğinde çoğunluk oylaması yapılmaz; tarih, erişim, amaç ve içerik ayrıntıları karşılaştırılır. Uyuşmazlık da araştırmanın konusudur. Kesinlik derecesi, belge sayısından çok kanıt zincirinin niteliğiyle ilişkilidir.",
      "source": "https://www.archives.gov/education/research/history-in-the-raw.html",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-tarih-t01-q5",
    "course": "Tarih",
    "topic": "Bağımsız tanıklık ve doğrulama",
    "text": "Bir olay için iki kaynak çeliştiğinde tarihçinin uygun yaklaşımı yazarların bilgiye erişimini karşılaştırmaktır.",
    "blank": "yazarların bilgiye erişimini karşılaştırmaktır",
    "wrong": [
      "yalnız daha geç yazılanı doğru saymaktır",
      "aynı ilk kaynağı tekrarlayan metinleri bağımsız tanık saymaktır",
      "resmî olmayan kaynağı koşulsuz elemektir"
    ],
    "explanation": "Çelişki, kaynağın tarihi, konumu, amacı ve bağımsız kanıtlarla ilişkisi incelenerek ele alınır.",
    "source": "https://www.archives.gov/education/research/history-in-the-raw.html",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-01",
      "title": "Belgede amaç ve hedef kitle / Bağımsız tanıklık ve doğrulama"
    },
    "lessonTitle": "Belgede amaç ve hedef kitle / Bağımsız tanıklık ve doğrulama",
    "feedGroupKey": "v56-tarih-konu-02",
    "feedHidden": true
  },
  {
    "key": "v56-tarih-t02-q1",
    "course": "Tarih",
    "topic": "Tarihî fotoğrafı kanıt olarak okuma",
    "text": "Bir miting fotoğrafında meydanın dolu olduğu görülür. Bu görüntüden bütün ülkenin aynı görüşte olduğunu söylemek temsil sınırını aşan bir genellemedir.",
    "blank": "temsil sınırını aşan bir genellemedir",
    "wrong": [
      "fotoğrafın doğrudan gösterdiği bir olgudur",
      "bütün katılımcıların görüşünü ölçen bir sayımdır",
      "ülkenin tamamına ilişkin kesin kanıttır"
    ],
    "explanation": "Kadraj içindeki kalabalık, bütün toplumun düşüncelerini temsil ettiğini kanıtlamaz.",
    "source": "https://www.loc.gov/programs/teachers/getting-started-with-primary-sources/guides/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-02",
      "title": "Tarihî fotoğrafı kanıt olarak okuma / Gazete haberi ve tarihî temsil"
    },
    "lessonTitle": "Tarihî fotoğrafı kanıt olarak okuma / Gazete haberi ve tarihî temsil",
    "feedGroupKey": "v56-tarih-konu-03",
    "feedHidden": false,
    "feedCard": {
      "title": "Kadrajın dışını da düşün",
      "text": "Tarihî bir fotoğraf, belirli bir anda objektifin önünde bulunanları kaydeder; toplumun tamamını otomatik olarak temsil etmez. Fotoğrafçı kadrajı, çekim anını ve bazen kişilerin konumunu seçer. Bu nedenle gözlenen ayrıntıyla yorum ayrı tutulmalıdır. Meydanda kalabalık bulunması doğrudan gözlemdir; herkesin aynı düşünceyi paylaştığı iddiası ek kanıt ister. Tarih, yer, fotoğrafçının amacı ve görüntünün yayımlandığı bağlam anlamı değiştirebilir. Sonradan eklenen başlık da görüntünün kendisi değildir. Bir fabrika fotoğrafından işçi sayısını veya ülkenin bütün çalışma koşullarını çıkarmak aşırı genellemedir. Farklı belgelerle karşılaştırılan fotoğraf ise çalışma ortamı, kıyafet ve mekân gibi ayrıntılar için güçlü bir kaynak olabilir.",
      "source": "https://www.loc.gov/programs/teachers/getting-started-with-primary-sources/guides/",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-tarih-t02-q2",
    "course": "Tarih",
    "topic": "Tarihî fotoğrafı kanıt olarak okuma",
    "text": "Eski bir fotoğrafın altında sonradan eklenmiş bir olay adı bulunuyorsa bu başlık görüntüden ayrı bir kaynak bilgisi olarak değerlendirilmelidir.",
    "blank": "ayrı bir kaynak bilgisi",
    "wrong": [
      "fotoğrafın değişmez içeriği",
      "olayın görgü tanıklığıyla aynı düzeyde veri",
      "fotoğrafçının zorunlu ve çağdaş ifadesi"
    ],
    "explanation": "Başlığın kim tarafından, ne zaman ve hangi kanıtla eklendiği ayrıca araştırılır.",
    "source": "https://www.loc.gov/programs/teachers/getting-started-with-primary-sources/guides/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-02",
      "title": "Tarihî fotoğrafı kanıt olarak okuma / Gazete haberi ve tarihî temsil"
    },
    "lessonTitle": "Tarihî fotoğrafı kanıt olarak okuma / Gazete haberi ve tarihî temsil",
    "feedGroupKey": "v56-tarih-konu-03",
    "feedHidden": true
  },
  {
    "key": "v56-tarih-t02-q3",
    "course": "Tarih",
    "topic": "Tarihî fotoğrafı kanıt olarak okuma",
    "text": "Bir fabrika görüntüsüyle ücret bordrosu birlikte incelendiğinde çalışma mekânı ve ücretler farklı kanıt türleriyle araştırılabilir.",
    "blank": "farklı kanıt türleriyle",
    "wrong": [
      "aynı tür kanıtın gereksiz tekrarlarıyla",
      "yalnız görsel ayrıntılara dayanılarak",
      "ücretlerin bütün ülke için aynı olduğu varsayılarak"
    ],
    "explanation": "Görüntü mekânsal ayrıntı; bordro kayıtlı ücret bilgisi sağlar. İki kaynak aynı şeyi ölçmek zorunda değildir.",
    "source": "https://www.loc.gov/programs/teachers/getting-started-with-primary-sources/guides/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-02",
      "title": "Tarihî fotoğrafı kanıt olarak okuma / Gazete haberi ve tarihî temsil"
    },
    "lessonTitle": "Tarihî fotoğrafı kanıt olarak okuma / Gazete haberi ve tarihî temsil",
    "feedGroupKey": "v56-tarih-konu-03",
    "feedHidden": true
  },
  {
    "key": "v56-tarih-t02-q4",
    "course": "Tarih",
    "topic": "Gazete haberi ve tarihî temsil",
    "text": "Bir grev haberinde yalnız işverenin sözlerine yer verilmesi, çalışanların görüşünün bulunmadığını değil haberde temsil edilmediğini gösterir.",
    "blank": "haberde temsil edilmediğini",
    "wrong": [
      "çalışanların grevde hiçbir rol oynamadığını",
      "bütün çalışanların işvereni desteklediğini",
      "işverenin anlattığının bütünüyle doğrulandığını"
    ],
    "explanation": "Bir kaynaktaki sessizlik, araştırılan grubun veya görüşün gerçekte yokluğuyla özdeş değildir.",
    "source": "https://blogs.loc.gov/teachers/2015/10/read-all-about-it-a-new-teachers-guide-to-analyzing-newspapers/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-02",
      "title": "Tarihî fotoğrafı kanıt olarak okuma / Gazete haberi ve tarihî temsil"
    },
    "lessonTitle": "Tarihî fotoğrafı kanıt olarak okuma / Gazete haberi ve tarihî temsil",
    "feedGroupKey": "v56-tarih-konu-04",
    "feedHidden": false,
    "feedCard": {
      "title": "Manşet olayın tamamı değildir",
      "text": "Bir tarihî gazete yalnız olay haberleri değil, seçme ve sunma kararları da içerir. Manşetin büyüklüğü editörün verdiği önemi gösterir; olayın nesnel olarak en önemli gelişme olduğunu kanıtlamaz. Haber, yorum, reklam ve okuyucu mektubu farklı türlerdir. Aynı sayfadaki bu metinleri tek bir yazarın görüşü gibi okumamak gerekir. Bir olaya ilişkin iki gazete karşılaştırılırken yayın tarihleri, bilgi kaynakları, hedef okur ve kullanılan ifadeler incelenir. Haberde bir grubun sesine yer verilmemesi, o grubun bulunmadığını göstermez. Tarih sorularında dikkat edilmesi gereken ayrım, gazetede ne yazdığı ile gerçekte ne yaşandığıdır. İlki doğrudan belgelenebilir; ikincisi çoğu zaman başka kaynaklarla desteklenir.",
      "source": "https://blogs.loc.gov/teachers/2015/10/read-all-about-it-a-new-teachers-guide-to-analyzing-newspapers/",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-tarih-t02-q5",
    "course": "Tarih",
    "topic": "Gazete haberi ve tarihî temsil",
    "text": "Aynı tarihli gazetede haber ile köşe yazısını ayırmak, olaya ilişkin bilgi aktarımıyla yorumu karşılaştırmayı sağlar.",
    "blank": "bilgi aktarımıyla yorumu karşılaştırmayı",
    "wrong": [
      "bütün sayfayı tek bir kişinin doğrudan tanıklığı saymayı",
      "gazetenin içindeki tür farkını önemsizleştirmeyi",
      "yorumların dönemin düşüncesi hakkında hiç kanıt vermediğini kabul etmeyi"
    ],
    "explanation": "Metnin türü, içerdiği iddianın nasıl değerlendirilmesi gerektiğini etkiler.",
    "source": "https://blogs.loc.gov/teachers/2015/10/read-all-about-it-a-new-teachers-guide-to-analyzing-newspapers/",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-02",
      "title": "Tarihî fotoğrafı kanıt olarak okuma / Gazete haberi ve tarihî temsil"
    },
    "lessonTitle": "Tarihî fotoğrafı kanıt olarak okuma / Gazete haberi ve tarihî temsil",
    "feedGroupKey": "v56-tarih-konu-04",
    "feedHidden": true
  },
  {
    "key": "v56-tarih-t03-q1",
    "course": "Tarih",
    "topic": "Savaş sonrası ekonomik yeniden yapılanma",
    "text": "Savaş sonrası Avrupa’da fabrikaların yeniden işlemesi ve ticaretin canlanması için destek sağlanması, Marshall Planı’nın ekonomik toparlanma işlevine örnektir.",
    "blank": "ekonomik toparlanma",
    "wrong": [
      "ortak askerî komuta kurma",
      "Avrupa sınırlarını ilhakla değiştirme",
      "tek bir devlet altında birleşme"
    ],
    "explanation": "Üretim ve ticaretin yeniden kurulması ekonomik yeniden yapılanmayla ilgilidir; program bir askerî ittifak değildir.",
    "source": "https://www.archives.gov/milestone-documents/marshall-plan",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-03",
      "title": "Savaş sonrası ekonomik yeniden yapılanma / Soğuk Savaşta yardım ve güvenlik"
    },
    "lessonTitle": "Savaş sonrası ekonomik yeniden yapılanma / Soğuk Savaşta yardım ve güvenlik",
    "feedGroupKey": "v56-tarih-konu-05",
    "feedHidden": false,
    "feedCard": {
      "title": "Marshall Planı: yardımın işlevini ayır",
      "text": "İkinci Dünya Savaşı sonrasında üretim, ulaşım ve ticaret bağlantılarının yeniden kurulması Avrupa için önemli bir sorun hâline geldi. Marshall Planı bu bağlamda ekonomik toparlanmayı destekleyen bir programdı. Programı yalnız askerî ittifak veya tek seferlik yiyecek yardımı olarak tanımlamak kapsamı daraltır. Ekonomik yardımın siyasal sonuçları da olabilir; bu, ekonomik araç ile askerî örgütün aynı şey olduğu anlamına gelmez. Bir tarih sorusunda verilen fabrikanın yeniden çalışması, hammadde temini ve ticaretin canlanması gibi göstergeler programın ekonomik yönüne işaret eder. Önce metindeki araç ve amaç belirlenmeli, ardından dönem bağlamıyla ilişki kurulmalıdır. Tarih adı ezberlemek, bu işlev ayrımının yerini tutmaz.",
      "source": "https://www.archives.gov/milestone-documents/marshall-plan",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-tarih-t03-q2",
    "course": "Tarih",
    "topic": "Savaş sonrası ekonomik yeniden yapılanma",
    "text": "Marshall Planı kapsamında hammadde ve üretim desteği anlatılan bir metinde kullanılan temel araç ekonomik yardımdır.",
    "blank": "ekonomik yardımdır",
    "wrong": [
      "doğrudan toprak ilhakıdır",
      "ortak savunma komutanlığıdır",
      "zorunlu tek para düzenidir"
    ],
    "explanation": "Siyasal etkiler doğurabilen bir yardım programının temel aracı yine ekonomik destek olabilir.",
    "source": "https://www.archives.gov/milestone-documents/marshall-plan",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-03",
      "title": "Savaş sonrası ekonomik yeniden yapılanma / Soğuk Savaşta yardım ve güvenlik"
    },
    "lessonTitle": "Savaş sonrası ekonomik yeniden yapılanma / Soğuk Savaşta yardım ve güvenlik",
    "feedGroupKey": "v56-tarih-konu-05",
    "feedHidden": true
  },
  {
    "key": "v56-tarih-t03-q3",
    "course": "Tarih",
    "topic": "Savaş sonrası ekonomik yeniden yapılanma",
    "text": "Bir yardım programının hem üretimi artırması hem de ülkeler arası yakınlaşmayı güçlendirmesi, ekonomik ve siyasal etkilerin birlikte görülebileceğini gösterir.",
    "blank": "birlikte görülebileceğini",
    "wrong": [
      "birbirini zorunlu dışladıklarını",
      "aynı kavram olduklarını",
      "yalnız askerî işgalle oluşabileceklerini"
    ],
    "explanation": "Bir politikanın birden çok sonucu olabilir; araç, amaç ve sonuç birbirine karıştırılmamalıdır.",
    "source": "https://www.archives.gov/milestone-documents/marshall-plan",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-03",
      "title": "Savaş sonrası ekonomik yeniden yapılanma / Soğuk Savaşta yardım ve güvenlik"
    },
    "lessonTitle": "Savaş sonrası ekonomik yeniden yapılanma / Soğuk Savaşta yardım ve güvenlik",
    "feedGroupKey": "v56-tarih-konu-05",
    "feedHidden": true
  },
  {
    "key": "v56-tarih-t03-q4",
    "course": "Tarih",
    "topic": "Soğuk Savaşta yardım ve güvenlik",
    "text": "ABD Kongresinden Türkiye ve Yunanistan’a askerî ve ekonomik destek talep edilmesini anlatan bir belge, Truman Doktrini bağlamında değerlendirilir.",
    "blank": "Truman Doktrini",
    "wrong": [
      "Marshall Planı",
      "Montrö Sözleşmesi",
      "Balkan Antantı"
    ],
    "explanation": "Belgede belirtilen iki ülke ve yardımın güvenlik bağlamı Truman Doktrini’nin kapsamıyla örtüşür.",
    "source": "https://www.archives.gov/milestone-documents/truman-doctrine",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-03",
      "title": "Savaş sonrası ekonomik yeniden yapılanma / Soğuk Savaşta yardım ve güvenlik"
    },
    "lessonTitle": "Savaş sonrası ekonomik yeniden yapılanma / Soğuk Savaşta yardım ve güvenlik",
    "feedGroupKey": "v56-tarih-konu-06",
    "feedHidden": false,
    "feedCard": {
      "title": "Truman Doktrini ile planı karıştırma",
      "text": "Truman Doktrini ile Marshall Planı aynı savaş sonrası ortamda ortaya çıksa da kapsam ve vurgu bakımından özdeş değildir. Truman’ın Kongre konuşması, Türkiye ve Yunanistan’a askerî ve ekonomik yardım talebini güvenlik ve siyasal baskı bağlamında sundu. Marshall Planı ise daha geniş Avrupa ekonomik toparlanma programıyla ilişkilidir. İki gelişmeyi yalnız tarih sırasına bakarak ayırmak yeterli değildir; hedef bölge, yardımın türü ve açıklanan amaç birlikte okunmalıdır. Bir metinde Türkiye ve Yunanistan için yardım istenmesi Truman Doktrini’ne ilişkin güçlü bir ipucudur. Buna karşılık Avrupa üretiminin yeniden canlandırılması başka bir ağırlık merkezini gösterir. Yardımın varlığından doğrudan toprak katılması veya devlet egemenliğinin sona erdiği sonucu çıkarılamaz.",
      "source": "https://www.archives.gov/milestone-documents/truman-doctrine",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-tarih-t03-q5",
    "course": "Tarih",
    "topic": "Soğuk Savaşta yardım ve güvenlik",
    "text": "Truman Doktrini ile Marshall Planı’nı karşılaştırırken en ayırt edici yaklaşım hedef ve kapsamı incelemektir.",
    "blank": "hedef ve kapsamı incelemektir",
    "wrong": [
      "yalnız aynı devletin öncülüğünden hareketle özdeş saymaktır",
      "yakın tarihlerde ortaya çıktıkları için tek politika saymaktır",
      "iki politikayı yalnız yardım sözcüğünden hareketle ayırmaktır"
    ],
    "explanation": "Yakın tarihlerde ortaya çıkan politikalar, amaç ve uygulama alanları bakımından farklılaşabilir.",
    "source": "https://www.archives.gov/milestone-documents/truman-doctrine",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-03",
      "title": "Savaş sonrası ekonomik yeniden yapılanma / Soğuk Savaşta yardım ve güvenlik"
    },
    "lessonTitle": "Savaş sonrası ekonomik yeniden yapılanma / Soğuk Savaşta yardım ve güvenlik",
    "feedGroupKey": "v56-tarih-konu-06",
    "feedHidden": true
  },
  {
    "key": "v56-tarih-t04-q1",
    "course": "Tarih",
    "topic": "Tarihî hak belgelerinin bağlamı",
    "text": "Magna Carta’dan hareketle 1215 İngiltere’sinde bütün yetişkinlerin eşit oy hakkı bulunduğunu söylemek, bugünkü kavramı geçmişe taşıyan bir anakronizmdir.",
    "blank": "anakronizmdir",
    "wrong": [
      "bağımsız kaynak doğrulamasıdır",
      "çağdaş belgeden zorunlu çıkarımdır",
      "hak sahipliğinin eksiksiz tespitidir"
    ],
    "explanation": "Kralın yetkilerinin belirli koşullarda sınırlandırılması, çağdaş genel oy ve eşit yurttaşlıkla özdeş değildir.",
    "source": "https://www.nationalarchives.gov.uk/education/teaching-resources/magna-carta-1214-1225/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-04",
      "title": "Tarihî hak belgelerinin bağlamı / Arşivde yokluk ve temsil"
    },
    "lessonTitle": "Tarihî hak belgelerinin bağlamı / Arşivde yokluk ve temsil",
    "feedGroupKey": "v56-tarih-konu-07",
    "feedHidden": false,
    "feedCard": {
      "title": "Bugünün haklarını geçmişe taşımamak",
      "text": "Magna Carta tarihsel olarak krallık yetkisinin sınırlandırılması tartışmalarında önemlidir; fakat günümüzdeki eşit yurttaşlık ve genel oy anlayışının bütün unsurlarını doğrudan içermez. Belgenin başlangıç koşulları kral ile baronlar arasındaki güç ve yükümlülük anlaşmazlıklarıyla bağlantılıdır. Sonraki yüzyıllarda belgeye yüklenen anlamlar, ilk ortaya çıkış bağlamından daha geniş olabilir. Bu yüzden tarihçi ilk metin, daha sonraki yeniden yayımlar ve sonradan oluşan simgesel değer arasında ayrım yapar. Bir hak belgesinin ileride etkili olması, doğduğu anda herkese aynı hakları sağladığını kanıtlamaz. Sınavlarda bugünkü kavramları değişmeden geçmişe uygulamak yerine kimlerin hak sahibi sayıldığını ve kime karşı hangi sınırın konduğunu sormak gerekir.",
      "source": "https://www.nationalarchives.gov.uk/education/teaching-resources/magna-carta-1214-1225/",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-tarih-t04-q2",
    "course": "Tarih",
    "topic": "Tarihî hak belgelerinin bağlamı",
    "text": "Bir belgenin ilk kapsamı ile sonraki yüzyıllardaki simgesel anlamının farklılaşması, tarihî anlamların zamanla dönüşebileceğini gösterir.",
    "blank": "zamanla dönüşebileceğini",
    "wrong": [
      "ilk ortaya çıktıkları andan beri aynı kaldığını",
      "sonraki bütün yorumların yanlış olduğunu",
      "ilk metnin araştırılamayacağını"
    ],
    "explanation": "Belgenin ilk işlevi ile sonraki yorum ve etkileri ayrı tarihsel araştırma konularıdır.",
    "source": "https://www.nationalarchives.gov.uk/education/teaching-resources/magna-carta-1214-1225/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-04",
      "title": "Tarihî hak belgelerinin bağlamı / Arşivde yokluk ve temsil"
    },
    "lessonTitle": "Tarihî hak belgelerinin bağlamı / Arşivde yokluk ve temsil",
    "feedGroupKey": "v56-tarih-konu-07",
    "feedHidden": true
  },
  {
    "key": "v56-tarih-t04-q3",
    "course": "Tarih",
    "topic": "Tarihî hak belgelerinin bağlamı",
    "text": "Bir tarihî hak metnini değerlendirirken öncelikle hakkın kimlere tanındığını sormak kapsamı doğru belirlemeyi sağlar.",
    "blank": "kimlere tanındığını",
    "wrong": [
      "herkes için aynı sonuç doğurduğunu",
      "sonraki etkisiyle ilk kapsamının aynı olduğunu",
      "bugünkü genel oyla özdeş olduğunu"
    ],
    "explanation": "Hak sahibinin ve yükümlünün kim olduğu belirlenmeden çağdaş eşitlik anlayışı metne yüklenemez.",
    "source": "https://www.nationalarchives.gov.uk/education/teaching-resources/magna-carta-1214-1225/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-04",
      "title": "Tarihî hak belgelerinin bağlamı / Arşivde yokluk ve temsil"
    },
    "lessonTitle": "Tarihî hak belgelerinin bağlamı / Arşivde yokluk ve temsil",
    "feedGroupKey": "v56-tarih-konu-07",
    "feedHidden": true
  },
  {
    "key": "v56-tarih-t04-q4",
    "course": "Tarih",
    "topic": "Arşivde yokluk ve temsil",
    "text": "Bir kasabanın korunmuş vergi defterlerinde kadın adlarının az olması, kadınların kasabada bulunmadığını tek başına kanıtlamaz; önce kaydın kapsamı incelenmelidir.",
    "blank": "kaydın kapsamı",
    "wrong": [
      "yalnız bugünkü nüfus miktarı",
      "yalnız defterin resmî makamca tutulması",
      "yalnız defterin korunmuş olması"
    ],
    "explanation": "Kimin hangi ölçütle kayda alındığı bilinmeden nüfusun tamamı hakkında sonuç kurulamaz.",
    "source": "https://www.nationalarchives.gov.uk/help-with-your-research/start-here/what-are-archives/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-04",
      "title": "Tarihî hak belgelerinin bağlamı / Arşivde yokluk ve temsil"
    },
    "lessonTitle": "Tarihî hak belgelerinin bağlamı / Arşivde yokluk ve temsil",
    "feedGroupKey": "v56-tarih-konu-08",
    "feedHidden": false,
    "feedCard": {
      "title": "Kayıt bulunmaması yokluk kanıtı mı?",
      "text": "Arşivler geçmişte üretilen her şeyi eksiksiz koruyan depolar değildir. Bazı belgeler hiç üretilmemiş, bazıları saklanmamış veya kaybolmuş olabilir. Bir topluluğa ait az kayıt bulunması, o topluluğun tarihte etkisiz veya yok olduğunu kendiliğinden kanıtlamaz. Kurumların neyi kayıt altına aldığı da eşit dağılmaz. Tarihçi bu nedenle arşivin oluşumunu, erişilebilirliğini ve kapsadığı dönemi araştırır; farklı arşiv ve kaynak türlerini karşılaştırır. Olumsuz kanıt bazen anlamlıdır: Düzenli ve eksiksiz tutulduğu gösterilen bir listede adın bulunmaması, beklenmedik bir eksiklik olabilir. Ancak listenin kapsamı bilinmeden kesin hüküm kurulmaz. Yokluk iddiası da olumlu iddia kadar dikkatli bir kanıt değerlendirmesi gerektirir.",
      "source": "https://www.nationalarchives.gov.uk/help-with-your-research/start-here/what-are-archives/",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-tarih-t04-q5",
    "course": "Tarih",
    "topic": "Arşivde yokluk ve temsil",
    "text": "Bir olayın kayıtta bulunmamasını güçlü bir kanıt sayabilmek için o kaydın ilgili olayı düzenli biçimde kapsaması beklenir.",
    "blank": "düzenli biçimde kapsaması",
    "wrong": [
      "başka kayıtlardan hiçbir iz taşımaması",
      "yalnız resmî mühür içermesi",
      "yalnız çok eski olması"
    ],
    "explanation": "Eksiklik, ancak kayıt sisteminin normalde neyi içermesi gerektiği biliniyorsa anlamlı değerlendirilebilir.",
    "source": "https://www.nationalarchives.gov.uk/help-with-your-research/start-here/what-are-archives/",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-tarih-04",
      "title": "Tarihî hak belgelerinin bağlamı / Arşivde yokluk ve temsil"
    },
    "lessonTitle": "Tarihî hak belgelerinin bağlamı / Arşivde yokluk ve temsil",
    "feedGroupKey": "v56-tarih-konu-08",
    "feedHidden": true
  },
  {
    "key": "v56-ingilizce-t01-q1",
    "course": "İngilizce",
    "topic": "Geçmiş olayların zaman ilişkisi",
    "text": "Use the past perfect to mark the earlier event: When the editor opened the file at noon, the team had already corrected the figures.",
    "blank": "had already corrected",
    "wrong": [
      "already corrected",
      "have already corrected",
      "would already correct"
    ],
    "explanation": "Öğleyin dosyanın açılması geçmiş referans noktasıdır; düzeltme daha önce yapılmıştır. İstenen yapı had + past participle’dır.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/past-perfect",
    "language": "en",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-01",
      "title": "Geçmiş olayların zaman ilişkisi / Karma koşulda geçmiş neden şimdiki sonuç"
    },
    "lessonTitle": "Geçmiş olayların zaman ilişkisi / Karma koşulda geçmiş neden şimdiki sonuç",
    "feedGroupKey": "v56-ingilizce-konu-01",
    "feedHidden": false,
    "feedCard": {
      "title": "Önce olanı yalnız sıraya bakarak seçme",
      "text": "Past perfect, geçmişteki bir referans noktasından daha önce gerçekleşen veya o noktaya kadar sürmüş bir durumu ilişkilendirmeye yarar. Yapısı “had + past participle” biçimindedir. Bir metinde cümle sırasının olay sırasıyla aynı olması gerekmez: Anlatıcı önce sonucu, sonra bu sonucu hazırlayan önceki olayı verebilir. “The room was empty because the group had left” cümlesinde ayrılış, odanın boş görüldüğü andan öncedir. Buna karşılık geçmişte gerçekleşmiş her olay için otomatik olarak past perfect kullanılmaz. Tek bir tarihî olayın eski olması bu zamanı zorunlu kılmaz. Bağlam, referans zamanı ve olaylar arasındaki bağlantı birlikte okunmalıdır. Sorularda yalnız “before” kelimesi aramak yerine hangi eylemin önce tamamlandığı belirlenir.",
      "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/past-perfect",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-ingilizce-t01-q2",
    "course": "İngilizce",
    "topic": "Geçmiş olayların zaman ilişkisi",
    "text": "The archive was closed when I arrived. The staff had left an hour earlier. In this sequence, the staff left before I arrived.",
    "blank": "before",
    "wrong": [
      "only after",
      "at exactly the same moment as",
      "at an unknown future time after"
    ],
    "explanation": "Had left ve an hour earlier, çalışanların ayrılışını varıştan önceye yerleştirir.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/past-perfect",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-01",
      "title": "Geçmiş olayların zaman ilişkisi / Karma koşulda geçmiş neden şimdiki sonuç"
    },
    "lessonTitle": "Geçmiş olayların zaman ilişkisi / Karma koşulda geçmiş neden şimdiki sonuç",
    "feedGroupKey": "v56-ingilizce-konu-01",
    "feedHidden": true
  },
  {
    "key": "v56-ingilizce-t01-q3",
    "course": "İngilizce",
    "topic": "Geçmiş olayların zaman ilişkisi",
    "text": "Choose the negative past perfect: The researcher could not compare the samples because she had not labelled them before the power failure.",
    "blank": "had not labelled",
    "wrong": [
      "did not label",
      "has not labelled",
      "would not label"
    ],
    "explanation": "Geçmişteki elektrik kesintisinden önce etiketleme tamamlanmamıştır. Olumsuz past perfect had not + past participle yapısındadır.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/past-perfect",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-01",
      "title": "Geçmiş olayların zaman ilişkisi / Karma koşulda geçmiş neden şimdiki sonuç"
    },
    "lessonTitle": "Geçmiş olayların zaman ilişkisi / Karma koşulda geçmiş neden şimdiki sonuç",
    "feedGroupKey": "v56-ingilizce-konu-01",
    "feedHidden": true
  },
  {
    "key": "v56-ingilizce-t01-q4",
    "course": "İngilizce",
    "topic": "Karma koşulda geçmiş neden şimdiki sonuç",
    "text": "Ada did not accept the overseas post and still lives here. If she had accepted it, she would live abroad now.",
    "blank": "would live",
    "wrong": [
      "will live",
      "had lived",
      "has lived"
    ],
    "explanation": "Geçmişte gerçekleşmeyen kabulün şimdiki sonucu anlatılır: if + past perfect, would + yalın fiil.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-third-mixed",
    "language": "en",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-01",
      "title": "Geçmiş olayların zaman ilişkisi / Karma koşulda geçmiş neden şimdiki sonuç"
    },
    "lessonTitle": "Geçmiş olayların zaman ilişkisi / Karma koşulda geçmiş neden şimdiki sonuç",
    "feedGroupKey": "v56-ingilizce-konu-02",
    "feedHidden": false,
    "feedCard": {
      "title": "Geçmiş değişseydi şimdi ne olurdu?",
      "text": "Koşul cümlelerinde iki bölümün aynı zaman diliminde olması gerekmez. Geçmişte gerçekleşmemiş bir koşulun bugünkü sonucu düşünülüyorsa geçmiş-şimdi karma koşulu kurulabilir: “If she had accepted the post, she would live abroad now.” Koşul geçmişe, varsayımsal sonuç şimdiye aittir. Buna karşılık hem koşul hem sonuç geçmişte kaldıysa üçüncü koşul yapısında “would have + past participle” kullanılır. Soruda “now” ve “yesterday” gibi zaman işaretleri, iki bölümün ilişkisini çözmeye yardım eder; yalnız bir anahtar sözcük bütün soruyu çözmez. Gerçekleşmiş olayla varsayımı ayırmak gerekir. Örnek cümle, kişinin görevi kabul ettiğini değil, kabul etseydi doğabilecek durumu anlatır; bu anlam ayrımı çeldiricileri elemede belirleyicidir.",
      "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-third-mixed",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-ingilizce-t01-q5",
    "course": "İngilizce",
    "topic": "Karma koşulda geçmiş neden şimdiki sonuç",
    "text": "The team missed the deadline yesterday because it did not start early enough. If it had started earlier, it would have finished on time yesterday.",
    "blank": "would have finished",
    "wrong": [
      "would finish",
      "had finished",
      "has finished"
    ],
    "explanation": "Hem varsayılan koşul hem sonuç geçmiştedir; sonuç bölümünde would have + past participle gerekir.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-third-mixed",
    "language": "en",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-01",
      "title": "Geçmiş olayların zaman ilişkisi / Karma koşulda geçmiş neden şimdiki sonuç"
    },
    "lessonTitle": "Geçmiş olayların zaman ilişkisi / Karma koşulda geçmiş neden şimdiki sonuç",
    "feedGroupKey": "v56-ingilizce-konu-02",
    "feedHidden": true
  },
  {
    "key": "v56-ingilizce-t02-q1",
    "course": "İngilizce",
    "topic": "Şimdiki zamana ilişkin çıkarım",
    "text": "The notice says the laboratory is closed every Sunday. Today is Sunday. Choose the strong negative deduction: It can’t be open today.",
    "blank": "can’t",
    "wrong": [
      "mustn’t",
      "doesn’t have to",
      "might"
    ],
    "explanation": "Can’t burada yasak değil, verilen kanıta dayalı güçlü olumsuz çıkarım bildirir.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-deductions-about-present",
    "language": "en",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-02",
      "title": "Şimdiki zamana ilişkin çıkarım / Geçmişe ilişkin modal çıkarım"
    },
    "lessonTitle": "Şimdiki zamana ilişkin çıkarım / Geçmişe ilişkin modal çıkarım",
    "feedGroupKey": "v56-ingilizce-konu-03",
    "feedHidden": false,
    "feedCard": {
      "title": "Must her zaman zorunluluk değildir",
      "text": "Modal fiiller bağlama göre yükümlülük veya çıkarım bildirebilir. “You must submit the form” bir zorunlulukken “The office must be empty; all the lights are off” güçlü bir çıkarım sunar. “Might” ve “may” daha düşük kesinlikte olasılık anlatabilir; “can’t” ise kanıta dayalı olarak mümkün görülmeyen bir durumu ifade edebilir. Bu kullanımdaki “must” mutlak bilgi değil konuşanın güçlü kanaatidir. Kanıt zayıfsa kesinlik ifadesini abartmamak gerekir. Sorularda yalnız modal sözcüğünü Türkçeye tek karşılıkla çevirmek yerine konuşmanın işlevi belirlenir. Yasak anlamındaki “mustn’t” ile çıkarım anlamındaki “can’t” aynı değildir. Seçenekler değerlendirilirken hem verilen kanıt hem sorunun istediği kesinlik düzeyi korunmalıdır.",
      "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-deductions-about-present",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-ingilizce-t02-q2",
    "course": "İngilizce",
    "topic": "Şimdiki zamana ilişkin çıkarım",
    "text": "“The director must be in a meeting; her assistant has asked us to wait.” Here, must expresses a strong deduction rather than an instruction.",
    "blank": "a strong deduction",
    "wrong": [
      "a direct command",
      "a completed past action",
      "a lack of obligation"
    ],
    "explanation": "Cümle müdüre emir vermiyor; konuşanın mevcut duruma ilişkin güçlü çıkarımını aktarıyor.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-deductions-about-present",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-02",
      "title": "Şimdiki zamana ilişkin çıkarım / Geçmişe ilişkin modal çıkarım"
    },
    "lessonTitle": "Şimdiki zamana ilişkin çıkarım / Geçmişe ilişkin modal çıkarım",
    "feedGroupKey": "v56-ingilizce-konu-03",
    "feedHidden": true
  },
  {
    "key": "v56-ingilizce-t02-q3",
    "course": "İngilizce",
    "topic": "Şimdiki zamana ilişkin çıkarım",
    "text": "The timetable is unclear, so we are not certain. Choose the possibility rather than certainty: The final session might start at four.",
    "blank": "might",
    "wrong": [
      "must definitely",
      "cannot possibly",
      "is required to"
    ],
    "explanation": "Bağlam kesin olmadığını açıkça söyler. Might, mümkün fakat kesin olmayan bir durumu uygun biçimde sunar.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-deductions-about-present",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-02",
      "title": "Şimdiki zamana ilişkin çıkarım / Geçmişe ilişkin modal çıkarım"
    },
    "lessonTitle": "Şimdiki zamana ilişkin çıkarım / Geçmişe ilişkin modal çıkarım",
    "feedGroupKey": "v56-ingilizce-konu-03",
    "feedHidden": true
  },
  {
    "key": "v56-ingilizce-t02-q4",
    "course": "İngilizce",
    "topic": "Geçmişe ilişkin modal çıkarım",
    "text": "The security record places Leo in Ankara all evening. Choose a strong negative deduction about yesterday: He can’t have attended the meeting in İzmir.",
    "blank": "can’t have attended",
    "wrong": [
      "must have attended",
      "may have attended",
      "should have attended"
    ],
    "explanation": "Geçmişe ilişkin güçlü olumsuz çıkarım can’t have + past participle ile kurulur.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-deductions-about-past",
    "language": "en",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-02",
      "title": "Şimdiki zamana ilişkin çıkarım / Geçmişe ilişkin modal çıkarım"
    },
    "lessonTitle": "Şimdiki zamana ilişkin çıkarım / Geçmişe ilişkin modal çıkarım",
    "feedGroupKey": "v56-ingilizce-konu-04",
    "feedHidden": false,
    "feedCard": {
      "title": "Olanı tahmin et, kural koyma",
      "text": "Geçmiş bir olay hakkında çıkarım yapılırken modal fiilden sonra “have + past participle” kullanılabilir. “The file must have disappeared during the transfer” güçlü bir tahmini; “may have disappeared” olasılığı; “can’t have disappeared” ise güçlü olumsuz çıkarımı ifade edebilir. Bu yapı, geçmişte yapılması gereken bir işi anlatan “had to” ile aynı işlevde değildir. Kanıt ile çıkarımın kesinlik derecesi eşleştirilmelidir. Bir eylemin geçmişte gerçekleştiği kesin olarak biliniyorsa sırf modal kullanmak için bilgi belirsizleştirilmez. Soru çözerken zaman ifadesi, konuşanın elindeki kanıt ve seçeneklerin anlamı birlikte değerlendirilir. Modal sonrası fiilin biçimi de önemlidir; geçmiş çıkarımda yalın geçmiş yerine have ve üçüncü hâl gerekir.",
      "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-deductions-about-past",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-ingilizce-t02-q5",
    "course": "İngilizce",
    "topic": "Geçmişe ilişkin modal çıkarım",
    "text": "The office door is locked and the lights went out an hour ago. We make a strong deduction: The staff must have left already.",
    "blank": "must have left",
    "wrong": [
      "might have left",
      "can’t have left",
      "should have left"
    ],
    "explanation": "Geçmişte ayrılmış olma çıkarımı için must have + üçüncü hâl kullanılır; bu bir emir değildir.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-deductions-about-past",
    "language": "en",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-02",
      "title": "Şimdiki zamana ilişkin çıkarım / Geçmişe ilişkin modal çıkarım"
    },
    "lessonTitle": "Şimdiki zamana ilişkin çıkarım / Geçmişe ilişkin modal çıkarım",
    "feedGroupKey": "v56-ingilizce-konu-04",
    "feedHidden": true
  },
  {
    "key": "v56-ingilizce-t03-q1",
    "course": "İngilizce",
    "topic": "İlgi cümlesinde ayırt etme",
    "text": "“The researchers who checked both datasets found the error.” This statement identifies the researchers by what they did; it does not say all researchers checked both datasets.",
    "blank": "all researchers",
    "wrong": [
      "some relevant researchers",
      "the identified researchers",
      "the researchers described by the clause"
    ],
    "explanation": "Tanımlayan ilgi cümlesi belirli bir grubu ayırır; bütün araştırmacılara ilişkin genelleme yapılmaz.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/relative-clauses-defining-relative-clauses",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-03",
      "title": "İlgi cümlesinde ayırt etme / Edilgen yapıda bilgi odağı"
    },
    "lessonTitle": "İlgi cümlesinde ayırt etme / Edilgen yapıda bilgi odağı",
    "feedGroupKey": "v56-ingilizce-konu-05",
    "feedHidden": false,
    "feedCard": {
      "title": "Hangi araştırmacıdan söz ediliyor?",
      "text": "Tanımlayan ilgi cümlesi, söz edilen kişi veya nesneyi belirleyen gerekli bilgiyi verir. “The students who submitted early received feedback” ifadesinde geri bildirim alan grup, erken gönderen öğrencilerle sınırlandırılır. Bütün öğrencilerin erken gönderdiği sonucu çıkmaz. İnsanlar için “who”, nesneler için “which” kullanılabilir; bazı tanımlayan yapılarda “that” da mümkündür. İlgi zamiri nesne görevindeyse kimi yapılarda düşebilir, fakat özne görevindeyken aynı işlem yapılamaz. Virgülle ayrılan ek bilgi cümleleri farklı işlev taşır. Sorularda yalnız doğru zamiri seçmek değil, cümlenin hangi grubu kapsadığını anlamak gerekir. Örneği okurken kapsamı genişleterek “hepsi” sonucu çıkarmak, dil bilgisi doğru olsa bile anlam hatasına yol açar.",
      "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/relative-clauses-defining-relative-clauses",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-ingilizce-t03-q2",
    "course": "İngilizce",
    "topic": "İlgi cümlesinde ayırt etme",
    "text": "Choose a relative pronoun referring to a person: The analyst who prepared the report will answer the questions.",
    "blank": "who",
    "wrong": [
      "which",
      "where",
      "when"
    ],
    "explanation": "Prepared fiilinin öznesi insan olan analyst’tir; seçenekler içinde who uygun zamirdir.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/relative-clauses-defining-relative-clauses",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-03",
      "title": "İlgi cümlesinde ayırt etme / Edilgen yapıda bilgi odağı"
    },
    "lessonTitle": "İlgi cümlesinde ayırt etme / Edilgen yapıda bilgi odağı",
    "feedGroupKey": "v56-ingilizce-konu-05",
    "feedHidden": true
  },
  {
    "key": "v56-ingilizce-t03-q3",
    "course": "İngilizce",
    "topic": "İlgi cümlesinde ayırt etme",
    "text": "Compare “The document which you requested is ready” and “The document you requested is ready.” The relative pronoun can be omitted here because it is the object of requested.",
    "blank": "the object",
    "wrong": [
      "the subject",
      "the main verb",
      "the time expression"
    ],
    "explanation": "You özne, which ise requested fiilinin nesnesidir; tanımlayan bu yapıda nesne zamiri düşebilir.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/relative-clauses-defining-relative-clauses",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-03",
      "title": "İlgi cümlesinde ayırt etme / Edilgen yapıda bilgi odağı"
    },
    "lessonTitle": "İlgi cümlesinde ayırt etme / Edilgen yapıda bilgi odağı",
    "feedGroupKey": "v56-ingilizce-konu-05",
    "feedHidden": true
  },
  {
    "key": "v56-ingilizce-t03-q4",
    "course": "İngilizce",
    "topic": "Edilgen yapıda bilgi odağı",
    "text": "Keep the past simple and focus on the report: “The committee revised the report” becomes “The report was revised by the committee.”",
    "blank": "was revised",
    "wrong": [
      "is revised",
      "has been revised",
      "was revising"
    ],
    "explanation": "Tekil report özne konumuna gelir; geçmiş zaman edilgen was + revised ile kurulur.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/passives",
    "language": "en",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-03",
      "title": "İlgi cümlesinde ayırt etme / Edilgen yapıda bilgi odağı"
    },
    "lessonTitle": "İlgi cümlesinde ayırt etme / Edilgen yapıda bilgi odağı",
    "feedGroupKey": "v56-ingilizce-konu-06",
    "feedHidden": false,
    "feedCard": {
      "title": "Kim yaptı değil, ne oldu?",
      "text": "Edilgen yapı, eylemden etkilenen kişi veya nesneyi cümlenin odağına taşıyabilir. “The report was revised” ifadesi raporda yapılan değişikliği öne çıkarır; işi yapan kişi bilinmiyor, önemsiz görülüyor veya bağlamdan anlaşılıyor olabilir. Bu nedenle edilgen cümlede yapanın söylenmemesi, dünyada hiç yapan olmadığı anlamına gelmez. Yapı, uygun zamanda “be + past participle” ile kurulur; zaman bilgisi yardımcı fiilde korunur. Gerekliyse yapan “by” ile eklenebilir. Bilimsel veya resmî metinlerde süreç ve sonuçların öne çıkarılmasında kullanışlıdır, fakat her cümleyi edilgene çevirmek anlatımı kendiliğinden daha iyi yapmaz. Sorularda eylemin zamanı, etkileneni ve bilgi odağı ayrı kontrol edilmelidir.",
      "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/passives",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-ingilizce-t03-q5",
    "course": "İngilizce",
    "topic": "Edilgen yapıda bilgi odağı",
    "text": "“The samples were stored at a low temperature” does not name the person responsible; it focuses on the treatment of the samples.",
    "blank": "the treatment of the samples",
    "wrong": [
      "the person who carried out the storage",
      "a future instruction to store the samples",
      "the writer’s uncertainty about whether storage occurred"
    ],
    "explanation": "Edilgen yapı süreci ve etkilenen nesneyi öne çıkarır; yapanın yazılmaması yapanın yokluğu demek değildir.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/passives",
    "language": "en",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-03",
      "title": "İlgi cümlesinde ayırt etme / Edilgen yapıda bilgi odağı"
    },
    "lessonTitle": "İlgi cümlesinde ayırt etme / Edilgen yapıda bilgi odağı",
    "feedGroupKey": "v56-ingilizce-konu-06",
    "feedHidden": true
  },
  {
    "key": "v56-ingilizce-t04-q1",
    "course": "İngilizce",
    "topic": "Karşıtlıkta isim ve cümle yapısı",
    "text": "Choose the form that can be followed directly by this noun phrase: Despite the shortage of time, the team checked every reference.",
    "blank": "Despite",
    "wrong": [
      "Although",
      "Because",
      "Even though"
    ],
    "explanation": "Boşluktan sonra özne-yüklemli cümle değil, the shortage of time isim grubu vardır; despite doğrudan bu grubu alır.",
    "source": "https://dictionary.cambridge.org/us/grammar/british-grammar/in-spite-of-and-despite",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-04",
      "title": "Karşıtlıkta isim ve cümle yapısı / Alışkanlık ve alışmış olma"
    },
    "lessonTitle": "Karşıtlıkta isim ve cümle yapısı / Alışkanlık ve alışmış olma",
    "feedGroupKey": "v56-ingilizce-konu-07",
    "feedHidden": false,
    "feedCard": {
      "title": "Despite sonrası neden değişiyor?",
      "text": "İngilizcede karşıt beklenti ilişkisi farklı yapılarla kurulabilir. “Although” çoğunlukla bir özne ve yüklem içeren yan cümle başlatırken “despite” ardından isim, isim grubu veya -ing biçimi alır. Bu yüzden “despite the delay” ile “although the train was delayed” aynı ilişkiyi farklı dil bilgisel yapılarla anlatır. “Despite of” standart yapı değildir; “in spite of” ise ayrı ve doğru bir öbektir. “Despite the fact that” kullanıldığında cümle, fact ismine bağlı olarak gelebilir. Sorularda yalnız Türkçedeki “rağmen” karşılığından hareket etmek yeterli olmaz. Boşluktan sonraki öğenin isim mi yoksa çekimli cümle mi olduğu incelenmeli; zıtlık ilişkisi korunurken biçim de doğru kurulmalıdır.",
      "source": "https://dictionary.cambridge.org/us/grammar/british-grammar/in-spite-of-and-despite",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-ingilizce-t04-q2",
    "course": "İngilizce",
    "topic": "Karşıtlıkta isim ve cümle yapısı",
    "text": "Choose the standard contrast phrase: The team completed the catalogue despite the delay.",
    "blank": "despite",
    "wrong": [
      "despite of",
      "although",
      "even though"
    ],
    "explanation": "Ardından the delay isim grubu geldiği için despite uygundur. Despite of standart değildir; although ve even though burada çekimli bir cümle gerektirir.",
    "source": "https://dictionary.cambridge.org/us/grammar/british-grammar/in-spite-of-and-despite",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-04",
      "title": "Karşıtlıkta isim ve cümle yapısı / Alışkanlık ve alışmış olma"
    },
    "lessonTitle": "Karşıtlıkta isim ve cümle yapısı / Alışkanlık ve alışmış olma",
    "feedGroupKey": "v56-ingilizce-konu-07",
    "feedHidden": true
  },
  {
    "key": "v56-ingilizce-t04-q3",
    "course": "İngilizce",
    "topic": "Karşıtlıkta isim ve cümle yapısı",
    "text": "“Despite the limited budget, the archive remained open” expresses a result that contrasts with an expected difficulty.",
    "blank": "contrasts with",
    "wrong": [
      "is always caused by",
      "is identical in grammar to",
      "denies the existence of"
    ],
    "explanation": "Sınırlı bütçe kapanma beklentisi doğurabilir; açık kalma bu beklentiye karşıt bir sonuçtur.",
    "source": "https://dictionary.cambridge.org/us/grammar/british-grammar/in-spite-of-and-despite",
    "language": "en",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-04",
      "title": "Karşıtlıkta isim ve cümle yapısı / Alışkanlık ve alışmış olma"
    },
    "lessonTitle": "Karşıtlıkta isim ve cümle yapısı / Alışkanlık ve alışmış olma",
    "feedGroupKey": "v56-ingilizce-konu-07",
    "feedHidden": true
  },
  {
    "key": "v56-ingilizce-t04-q4",
    "course": "İngilizce",
    "topic": "Alışkanlık ve alışmış olma",
    "text": "I no longer work in the archive, but I did so regularly in the past. I used to catalogue documents there.",
    "blank": "used to catalogue",
    "wrong": [
      "am used to catalogue",
      "get used to catalogue",
      "use to catalogued"
    ],
    "explanation": "Artık sürmeyen geçmiş alışkanlık used to + yalın fiille ifade edilir.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2-grammar/different-uses-of-used-to",
    "language": "en",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-04",
      "title": "Karşıtlıkta isim ve cümle yapısı / Alışkanlık ve alışmış olma"
    },
    "lessonTitle": "Karşıtlıkta isim ve cümle yapısı / Alışkanlık ve alışmış olma",
    "feedGroupKey": "v56-ingilizce-konu-08",
    "feedHidden": false,
    "feedCard": {
      "title": "Used to aynı biçimde tek anlam taşımaz",
      "text": "“Used to + yalın fiil” geçmişteki alışkanlık veya artık değişmiş bir durumu anlatabilir. “Be used to” ise bir duruma alışkın olmayı belirtir; ardından isim veya -ing biçimi gelir. “Get used to” alışma sürecine odaklanır. Bu nedenle “I used to work at night” ile “I am used to working at night” aynı zaman ve anlamı taşımaz. Birincisi eski düzeni, ikincisi şimdiki aşinalığı anlatır. Benzer görünen “to” her yapıda mastar işareti değildir; alışkınlık yapısında edat gibi işlev görür. Sorularda yardımcı fiil, devamındaki fiil biçimi ve bağlam birlikte okunmalıdır. Kişinin bir işi yapabilmesiyle o düzene alışmış olması da aynı anlam değildir; yeterlik ile aşinalık karıştırılmamalıdır.",
      "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2-grammar/different-uses-of-used-to",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-ingilizce-t04-q5",
    "course": "İngilizce",
    "topic": "Alışkanlık ve alışmış olma",
    "text": "Night work is familiar to me now. I am used to working late.",
    "blank": "am used to working",
    "wrong": [
      "used to working",
      "am used to work",
      "get used work"
    ],
    "explanation": "Be used to yapısından sonra fiilin -ing biçimi gelir; anlam şimdiki alışkınlıktır.",
    "source": "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2-grammar/different-uses-of-used-to",
    "language": "en",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-ingilizce-04",
      "title": "Karşıtlıkta isim ve cümle yapısı / Alışkanlık ve alışmış olma"
    },
    "lessonTitle": "Karşıtlıkta isim ve cümle yapısı / Alışkanlık ve alışmış olma",
    "feedGroupKey": "v56-ingilizce-konu-08",
    "feedHidden": true
  },
  {
    "key": "v56-felsefe-t01-q1",
    "course": "Felsefe",
    "topic": "Koşullu önermede yön ve karşı örnek",
    "text": "“Bu kuruma kabul edilen herkes yabancı dil belgesi sunmuştur” kuralında dil belgesi sunmak, kabul edilmek için gerekli koşuldur.",
    "blank": "gerekli koşuldur",
    "wrong": [
      "tek başına yeterli koşuldur",
      "kabul için ilgisiz koşuldur",
      "kabulün imkânsızlık koşuludur"
    ],
    "explanation": "Kabul edilenlerin tümünde belge bulunur; ancak belgesi bulunan herkesin kabul edildiği söylenmemiştir.",
    "source": "https://plato.stanford.edu/entries/necessary-sufficient/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-01",
      "title": "Koşullu önermede yön ve karşı örnek / Geçerlilik ve öncül doğruluğu"
    },
    "lessonTitle": "Koşullu önermede yön ve karşı örnek / Geçerlilik ve öncül doğruluğu",
    "feedGroupKey": "v56-felsefe-konu-01",
    "feedHidden": false,
    "feedCard": {
      "title": "Koşulun tersini kurarken dikkat",
      "text": "“P ise Q” biçimindeki bir kural, P gerçekleştiğinde Q’nun da gerçekleşmesini gerektirir; Q’nun gerçekleşmesi ise tek başına P’yi kanıtlamaz. Bu nedenle bir belgenin uzman incelemesinden geçmesinin onay için gerekli olmasıyla onayı tek başına sağlaması aynı şey değildir. Klasik mantıkta koşullu önermeyi çürüten durum, ön bileşenin doğru, art bileşenin yanlış olmasıdır. Ön bileşenin gerçekleşmediği bir örnek, kuralı tek başına yanlışlamaz. Gerekli ve yeterli koşullar gündelik dilde zaman ve nedensellikle karışabilir; biçimsel soruda verilen ilişkiye sadık kalınmalıdır. “Yalnızca” gibi sözcüklerin koşulun yönünü etkilediği unutulmamalıdır. Karşı örnek aramak, doğru görünen bir çıkarımın mantıksal boşluğunu görünür kılar.",
      "source": "https://plato.stanford.edu/entries/necessary-sufficient/",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ]
    }
  },
  {
    "key": "v56-felsefe-t01-q2",
    "course": "Felsefe",
    "topic": "Koşullu önermede yön ve karşı örnek",
    "text": "“Bütün A’lar B’dir” iddiasını yanlışlayan örnek, A olup B olmayan bir varlıktır.",
    "blank": "A olup B olmayan",
    "wrong": [
      "B olup A olmayan",
      "hem A hem B olan",
      "ne A ne B olan"
    ],
    "explanation": "Kuralın ihlali, A koşulu gerçekleştiği hâlde B sonucunun gerçekleşmemesidir.",
    "source": "https://plato.stanford.edu/entries/necessary-sufficient/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-01",
      "title": "Koşullu önermede yön ve karşı örnek / Geçerlilik ve öncül doğruluğu"
    },
    "lessonTitle": "Koşullu önermede yön ve karşı örnek / Geçerlilik ve öncül doğruluğu",
    "feedGroupKey": "v56-felsefe-konu-01",
    "feedHidden": true
  },
  {
    "key": "v56-felsefe-t01-q3",
    "course": "Felsefe",
    "topic": "Koşullu önermede yön ve karşı örnek",
    "text": "“Proje destek aldıysa kurul onayı vardır” kuralından kurul onayı olan her projenin destek aldığı sonucu çıkmaz.",
    "blank": "çıkmaz",
    "wrong": [
      "zorunlu çıkar",
      "tanım gereği doğrudur",
      "öncülde açıkça verilmiştir"
    ],
    "explanation": "Gerekli koşulu yeterli koşul gibi kullanmak koşullunun tersini gerekçesiz kabul etmektir.",
    "source": "https://plato.stanford.edu/entries/necessary-sufficient/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-01",
      "title": "Koşullu önermede yön ve karşı örnek / Geçerlilik ve öncül doğruluğu"
    },
    "lessonTitle": "Koşullu önermede yön ve karşı örnek / Geçerlilik ve öncül doğruluğu",
    "feedGroupKey": "v56-felsefe-konu-01",
    "feedHidden": true
  },
  {
    "key": "v56-felsefe-t01-q4",
    "course": "Felsefe",
    "topic": "Geçerlilik ve öncül doğruluğu",
    "text": "Bir argümanda öncüller doğruyken sonucun yanlış olabildiği tek bir durum bulunması, çıkarımın geçersiz olduğunu gösterir.",
    "blank": "geçersiz",
    "wrong": [
      "zorunlu sağlam",
      "geçerli",
      "öncüllerden bağımsız kesin"
    ],
    "explanation": "Geçerlilik, böyle bir karşı durumun mümkün olmamasını gerektirir.",
    "source": "https://plato.stanford.edu/entries/logic-classical/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-01",
      "title": "Koşullu önermede yön ve karşı örnek / Geçerlilik ve öncül doğruluğu"
    },
    "lessonTitle": "Koşullu önermede yön ve karşı örnek / Geçerlilik ve öncül doğruluğu",
    "feedGroupKey": "v56-felsefe-konu-02",
    "feedHidden": false,
    "feedCard": {
      "title": "Doğru sonuç geçerli çıkarım demek değildir",
      "text": "Bir argümanın sonucu gerçekte doğru olabilir, fakat sonuç öncüllerden zorunlu olarak çıkmayabilir. Mantıksal geçerlilik, öncüllerin hepsinin doğru ve sonucun yanlış olduğu bir durumun bulunmamasıyla ilgilidir. Bu nedenle geçerlilik ile öncüllerin fiilen doğru olması ayrı sorulardır. Geçerli bir çıkarımın öncülleri de doğruysa sağlam bir argümandan söz edilir. Örneğin “Bütün A’lar B’dir; x B’dir; öyleyse x A’dır” biçimi, x’in A olmayan bir B olması mümkün olduğu için geçerli değildir. Sonucun tesadüfen doğru çıkması biçimsel boşluğu kapatmaz. Sınavlarda önce çıkarım şeması belirlenmeli, sonra mümkün karşı durum aranmalıdır. Kişinin otoritesi veya sonuca duyulan sempati mantıksal zorunluluk sağlamaz.",
      "source": "https://plato.stanford.edu/entries/logic-classical/",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ]
    }
  },
  {
    "key": "v56-felsefe-t01-q5",
    "course": "Felsefe",
    "topic": "Geçerlilik ve öncül doğruluğu",
    "text": "Bütün A’ların B olduğu ve x’in B olduğu biliniyorsa x’in A olduğu zorunlu değildir.",
    "blank": "zorunlu değildir",
    "wrong": [
      "mantıken zorunludur",
      "ilk öncülde açıkça verilmiştir",
      "karşı örneği imkânsızdır"
    ],
    "explanation": "B sınıfı A dışındaki üyeleri de içerebilir; sonucun doğruluğu öncüllerden garanti edilmez.",
    "source": "https://plato.stanford.edu/entries/logic-classical/",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-01",
      "title": "Koşullu önermede yön ve karşı örnek / Geçerlilik ve öncül doğruluğu"
    },
    "lessonTitle": "Koşullu önermede yön ve karşı örnek / Geçerlilik ve öncül doğruluğu",
    "feedGroupKey": "v56-felsefe-konu-02",
    "feedHidden": true
  },
  {
    "key": "v56-felsefe-t02-q1",
    "course": "Felsefe",
    "topic": "Tümevarımda destek ve kesinlik",
    "text": "Bir işletmede görülen çalışma düzeninden bütün işletmeler için değişmez bir kural çıkarmak, gözlemin kapsamını aşan bir genellemedir.",
    "blank": "kapsamını aşan bir genellemedir",
    "wrong": [
      "mantıksal zorunluluktur",
      "bütün olasılıkları tüketen kanıttır",
      "yalnız kavram çözümlemesidir"
    ],
    "explanation": "Gözlenen dar örneklem, bütün işletmelerin aynı olduğunu zorunlu kılmaz.",
    "source": "https://plato.stanford.edu/entries/induction-problem/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-02",
      "title": "Tümevarımda destek ve kesinlik / Bilgi, gerekçe ve rastlantı"
    },
    "lessonTitle": "Tümevarımda destek ve kesinlik / Bilgi, gerekçe ve rastlantı",
    "feedGroupKey": "v56-felsefe-konu-03",
    "feedHidden": false,
    "feedCard": {
      "title": "Çok örnek neden kesinlik sağlamaz?",
      "text": "Tümevarımsal bir genelleme, gözlenen örneklerden daha geniş bir iddiaya geçer. Gözlemlerin sayısı ve çeşitliliği desteği artırabilir; fakat gözlenmemiş bütün durumlar hakkında mantıksal zorunluluk üretmez. Tek bir fabrikada yapılan incelemeyi bütün sektör için yeterli saymak, örneklemin kapsamını aşar. Buna karşılık iyi seçilmiş çok sayıda bağımsız gözlem de anlamsız değildir; sonuç daha güçlü biçimde desteklenebilir. Burada “kesin değil” ile “hiç gerekçesi yok” ayrılmalıdır. Geçmişte görülen düzenin gelecekte de süreceği varsayımının nasıl temellendirileceği, tümevarım problemidir. Sınavlarda bir iddianın kesinlik derecesi ile kanıtın gücü karıştırılmamalı; örneklem, koşullar ve olası karşı örnekler birlikte değerlendirilmelidir.",
      "source": "https://plato.stanford.edu/entries/induction-problem/",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ]
    }
  },
  {
    "key": "v56-felsefe-t02-q2",
    "course": "Felsefe",
    "topic": "Tümevarımda destek ve kesinlik",
    "text": "İyi seçilmiş yeni gözlemlerin bir genellemeyi desteklemesi, sonucun mantıksal kesinlik kazandığı anlamına gelmez.",
    "blank": "mantıksal kesinlik",
    "wrong": [
      "daha fazla gözlemsel destek",
      "gözlemlerle ilişki",
      "olasılıklı destek"
    ],
    "explanation": "Tümevarımsal destek artabilir; fakat sonuç, öncüllerden zorunlu olarak çıkmak zorunda değildir.",
    "source": "https://plato.stanford.edu/entries/induction-problem/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-02",
      "title": "Tümevarımda destek ve kesinlik / Bilgi, gerekçe ve rastlantı"
    },
    "lessonTitle": "Tümevarımda destek ve kesinlik / Bilgi, gerekçe ve rastlantı",
    "feedGroupKey": "v56-felsefe-konu-03",
    "feedHidden": true
  },
  {
    "key": "v56-felsefe-t02-q3",
    "course": "Felsefe",
    "topic": "Tümevarımda destek ve kesinlik",
    "text": "Geçmişte düzenli görülen bir olayın gelecekte aynı biçimde süreceği varsayımını yalnız geçmiş düzenliliğe dayanarak gerekçelendirmek, tümevarım problemini yeniden gündeme getirir.",
    "blank": "tümevarım problemini",
    "wrong": [
      "analitik tanımı",
      "her gözlemin anlamsızlığını",
      "çelişmezlik ilkesinin yanlışlığını"
    ],
    "explanation": "Tartışma, gözlenmiş düzenlilikten gözlenmemiş duruma geçişin hangi temele dayandığı üzerinedir.",
    "source": "https://plato.stanford.edu/entries/induction-problem/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-02",
      "title": "Tümevarımda destek ve kesinlik / Bilgi, gerekçe ve rastlantı"
    },
    "lessonTitle": "Tümevarımda destek ve kesinlik / Bilgi, gerekçe ve rastlantı",
    "feedGroupKey": "v56-felsefe-konu-03",
    "feedHidden": true
  },
  {
    "key": "v56-felsefe-t02-q4",
    "course": "Felsefe",
    "topic": "Bilgi, gerekçe ve rastlantı",
    "text": "Durmuş bir saate tam gösterdiği anda bakarak saati doğru söyleyen kişinin örneği, doğru inancın rastlantıyla oluşabileceğini gösterir.",
    "blank": "rastlantıyla oluşabileceğini",
    "wrong": [
      "her zaman yanlış olduğunu",
      "gerekçeyi daima gereksiz kıldığını",
      "kişisel kanaatin gerçeği değiştirdiğini"
    ],
    "explanation": "Sonuç doğrudur; fakat doğrulukla kullanılan dayanak arasındaki bağ şans nedeniyle sorunludur.",
    "source": "https://plato.stanford.edu/entries/knowledge-analysis/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-02",
      "title": "Tümevarımda destek ve kesinlik / Bilgi, gerekçe ve rastlantı"
    },
    "lessonTitle": "Tümevarımda destek ve kesinlik / Bilgi, gerekçe ve rastlantı",
    "feedGroupKey": "v56-felsefe-konu-04",
    "feedHidden": false,
    "feedCard": {
      "title": "Doğru inanmak her zaman bilmek mi?",
      "text": "Bilgiyi yalnız doğru inançla açıklamak yetersiz görünür: Bir kişi bütünüyle rastgele tahminde bulunup doğru sonuca ulaşabilir. Geleneksel yaklaşım doğru inanca gerekçe de ekler; Gettier türü örnekler ise gerekçelendirilmiş doğru inancın bile bazı durumlarda bilgi sayılmasının tartışmalı olduğunu gösterir. Sorun, inancın doğruluğuna rastlantısal biçimde ulaşılmasıdır. Örneğin güvenilir sandığı, fakat durmuş bir saate tam doğru zamanda bakan kişinin doğru inancı şansla örtüşür. Bu düşünce deneyleri, bilginin imkânsızlığını otomatik olarak kanıtlamaz; bilgi tanımının hangi koşulları içermesi gerektiğini sorgular. Sınavlarda doğruluk, inanma ve gerekçelendirme ayrı unsurlar olarak izlenmeli; “sonuç doğru çıktı” ifadesi bütün epistemik sorunu çözmüş sayılmamalıdır.",
      "source": "https://plato.stanford.edu/entries/knowledge-analysis/",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ]
    }
  },
  {
    "key": "v56-felsefe-t02-q5",
    "course": "Felsefe",
    "topic": "Bilgi, gerekçe ve rastlantı",
    "text": "Gettier türü örnekler, gerekçelendirilmiş doğru inancın her durumda bilgi sayılıp sayılamayacağını sorgular. Tartışma, geleneksel bilgi tanımının yeterliliğine yöneliktir.",
    "blank": "geleneksel bilgi tanımının yeterliliğine",
    "wrong": [
      "her doğru inancın zorunlu olarak yanlış olduğuna",
      "bütün gerekçelerin gereksiz olduğuna",
      "gözlemden hiçbir sonuç çıkarılamayacağına"
    ],
    "explanation": "Gettier örneklerinde inanma, doğruluk ve gerekçe birlikte bulunabilse de rastlantı nedeniyle bilgi atfı tartışılır; hedef geleneksel analizin yeterliliğidir.",
    "source": "https://plato.stanford.edu/entries/knowledge-analysis/",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-02",
      "title": "Tümevarımda destek ve kesinlik / Bilgi, gerekçe ve rastlantı"
    },
    "lessonTitle": "Tümevarımda destek ve kesinlik / Bilgi, gerekçe ve rastlantı",
    "feedGroupKey": "v56-felsefe-konu-04",
    "feedHidden": true
  },
  {
    "key": "v56-felsefe-t03-q1",
    "course": "Felsefe",
    "topic": "Kişisel özdeşlikte bellek ve süreklilik",
    "text": "Birbirine çok benzeyen iki ayrı insanın bütün zevklerinin aynı olması, onların sayısal olarak tek kişi olduğunu göstermez.",
    "blank": "göstermez",
    "wrong": [
      "kesin kanıtlar",
      "mantıksal olarak zorunlu kılar",
      "iki bedeni özdeş kılar"
    ],
    "explanation": "Nitelikçe benzerlik, sayısal özdeşlikle aynı ilişki değildir.",
    "source": "https://plato.stanford.edu/entries/identity-personal/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-03",
      "title": "Kişisel özdeşlikte bellek ve süreklilik / Sonuççulukta toplam ve dağılım"
    },
    "lessonTitle": "Kişisel özdeşlikte bellek ve süreklilik / Sonuççulukta toplam ve dağılım",
    "feedGroupKey": "v56-felsefe-konu-05",
    "feedHidden": false,
    "feedCard": {
      "title": "Değişen kişi hangi anlamda aynı?",
      "text": "Kişisel özdeşlik tartışması, zaman içinde değişen bir insanın hangi anlamda aynı kişi sayıldığını sorar. Aynı özelliklere sahip olmakla sayısal olarak aynı varlık olmak farklıdır; iki ayrı kişi çok benzer olabilir. Bellek ve psikolojik süreklilik, bazı yaklaşımlarda özdeşliği açıklamak için kullanılır. Buna karşılık yalnız bir olayı hatırlamamak, bu yaklaşımların hepsinde kişinin bütünüyle değiştiği sonucunu zorunlu kılmaz; bellek ilişkileri zincir ve süreklilik açısından ele alınabilir. Bedensel sürekliliği öne çıkaran görüşler de vardır. Bunlar tartışmalı felsefi ölçütlerdir, tıbbi kimlik tespiti kuralları değildir. Sınavlarda bir düşünce deneyinin hangi özelliği koruyup hangisini değiştirdiği belirlenmeli; benzerlik ile aynı kişi olma birbirine karıştırılmamalıdır.",
      "source": "https://plato.stanford.edu/entries/identity-personal/",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT"
      ]
    }
  },
  {
    "key": "v56-felsefe-t03-q2",
    "course": "Felsefe",
    "topic": "Kişisel özdeşlikte bellek ve süreklilik",
    "text": "Bir düşünce deneyinde kişinin bedeni korunurken anı ve niyetleri bütünüyle değiştiriliyorsa tartışma özellikle bedensel ve psikolojik süreklilik ayrımını görünür kılar.",
    "blank": "bedensel ve psikolojik süreklilik",
    "wrong": [
      "özdeşlik ve özdeşsizlik yasalarının kalkması",
      "yalnız özelliklerin benzerliği",
      "bir nesnenin iki farklı adı olması"
    ],
    "explanation": "Kişisel özdeşlik ölçütleri, bedensel ve psikolojik bağlara farklı ağırlık verebilir.",
    "source": "https://plato.stanford.edu/entries/identity-personal/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-03",
      "title": "Kişisel özdeşlikte bellek ve süreklilik / Sonuççulukta toplam ve dağılım"
    },
    "lessonTitle": "Kişisel özdeşlikte bellek ve süreklilik / Sonuççulukta toplam ve dağılım",
    "feedGroupKey": "v56-felsefe-konu-05",
    "feedHidden": true
  },
  {
    "key": "v56-felsefe-t03-q3",
    "course": "Felsefe",
    "topic": "Kişisel özdeşlikte bellek ve süreklilik",
    "text": "Kişisel özdeşliği psikolojik süreklilikle açıklayan bir görüşü değerlendirmek için yalnız dış görünüşün benzerliğine bakmak yeterli değildir.",
    "blank": "yeterli değildir",
    "wrong": [
      "tanım gereği yeterlidir",
      "psikolojik bağları gereksiz kılar",
      "sayı bakımından özdeşliği kanıtlar"
    ],
    "explanation": "Görüşün temel ölçütü görünüş değil bellek, niyet ve benzeri psikolojik bağlardır.",
    "source": "https://plato.stanford.edu/entries/identity-personal/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-03",
      "title": "Kişisel özdeşlikte bellek ve süreklilik / Sonuççulukta toplam ve dağılım"
    },
    "lessonTitle": "Kişisel özdeşlikte bellek ve süreklilik / Sonuççulukta toplam ve dağılım",
    "feedGroupKey": "v56-felsefe-konu-05",
    "feedHidden": true
  },
  {
    "key": "v56-felsefe-t03-q4",
    "course": "Felsefe",
    "topic": "Sonuççulukta toplam ve dağılım",
    "text": "Bir karar modeli yalnız verilen toplam yarar puanını en yükseğe çıkarmayı amaçlıyorsa A seçeneği 90, B seçeneği 75 puan getirdiğinde model yüksek toplamlı seçeneği tercih eder.",
    "blank": "yüksek toplamlı seçeneği",
    "wrong": [
      "düşük toplamlı seçeneği",
      "iki seçeneği zorunlu eşit",
      "toplam puanı bütünüyle dışlayan seçeneği"
    ],
    "explanation": "Soru, sınırlı modelin açıkça belirtilen toplam yarar ölçütünü uygulamayı ister; diğer etik ölçütler ayrıca tartışılabilir.",
    "source": "https://plato.stanford.edu/entries/consequentialism/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-03",
      "title": "Kişisel özdeşlikte bellek ve süreklilik / Sonuççulukta toplam ve dağılım"
    },
    "lessonTitle": "Kişisel özdeşlikte bellek ve süreklilik / Sonuççulukta toplam ve dağılım",
    "feedGroupKey": "v56-felsefe-konu-06",
    "feedHidden": false,
    "feedCard": {
      "title": "Toplam fayda her soruyu çözmez",
      "text": "Sonuççu yaklaşımlar, eylemlerin ahlaki değerlendirmesinde sonuçlara merkezi bir rol verir. Fakat bütün sonuççular yalnız para kazancını veya kişinin kendi çıkarını en yüksek sayan görüşü savunmaz. Klasik faydacı değerlendirmede etkilenenlerin iyiliği hesaba katılır; hangi iyilik ölçüsünün kullanılacağı ayrıca tartışılır. Bir seçeneğin toplam yararı daha yüksek olsa bile yararın ve yükün kimlere dağıldığı ahlaki bir itiraz konusu olabilir. Bu itirazı tanımak, sonuççuluğu yanlış aktarmak değildir; farklı ahlak ölçütlerini karşılaştırmayı sağlar. Varsayımsal sayılarla kurulan sorularda modelin hangi sonuçları hesaba kattığı açık olmalıdır. Sınırlı bir tabloda en yüksek toplamı bulmak, gerçek hayattaki bütün etik belirsizliklerin çözüldüğü anlamına gelmez.",
      "source": "https://plato.stanford.edu/entries/consequentialism/",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ]
    }
  },
  {
    "key": "v56-felsefe-t03-q5",
    "course": "Felsefe",
    "topic": "Sonuççulukta toplam ve dağılım",
    "text": "Toplam yararı yüksek bir politikanın yükünün sürekli aynı azınlığa düşmesi eleştirisi, toplam ile dağılım arasındaki gerilime dikkat çeker.",
    "blank": "toplam ile dağılım",
    "wrong": [
      "niyet ile alışkanlık",
      "betimleme ile kronoloji",
      "mantıksal biçim ile doğruluk"
    ],
    "explanation": "Toplam sonucu değerlendirmek ile yarar ve yükün kişiler arasında nasıl paylaşıldığını değerlendirmek ayrı sorulardır.",
    "source": "https://plato.stanford.edu/entries/consequentialism/",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-03",
      "title": "Kişisel özdeşlikte bellek ve süreklilik / Sonuççulukta toplam ve dağılım"
    },
    "lessonTitle": "Kişisel özdeşlikte bellek ve süreklilik / Sonuççulukta toplam ve dağılım",
    "feedGroupKey": "v56-felsefe-konu-06",
    "feedHidden": true
  },
  {
    "key": "v56-felsefe-t04-q1",
    "course": "Felsefe",
    "topic": "Siyasal sözleşmede gerekçelendirme",
    "text": "Bir filozofun adil kuralları varsayımsal bir anlaşmayla gerekçelendirmesi, tarihte gerçekten imzalanmış bir belgeyi zorunlu olarak varsaymaz.",
    "blank": "zorunlu olarak varsaymaz",
    "wrong": [
      "kesin kanıtlar",
      "her bireyin fiilen imza attığını söyler",
      "belgesiz hiçbir gerekçe kurulamayacağını gösterir"
    ],
    "explanation": "Sözleşme düşüncesi normatif gerekçelendirme modeli olarak da kullanılabilir.",
    "source": "https://plato.stanford.edu/entries/contractarianism/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-04",
      "title": "Siyasal sözleşmede gerekçelendirme / Estetik yargıda beğeni ve gerekçe"
    },
    "lessonTitle": "Siyasal sözleşmede gerekçelendirme / Estetik yargıda beğeni ve gerekçe",
    "feedGroupKey": "v56-felsefe-konu-07",
    "feedHidden": false,
    "feedCard": {
      "title": "Sözleşme mutlaka tarihî imza değildir",
      "text": "Toplum sözleşmesi düşünceleri, siyasal otoritenin ve ortak kuralların hangi gerekçeyle kabul edilebileceğini araştırır. Her sözleşme kuramı, insanların tarihte bir gün toplanıp gerçekten belge imzaladığını iddia etmek zorunda değildir. Varsayımsal bir anlaşma modeli, otoritenin meşruiyetini veya iş birliği kurallarının gerekçesini açıklamak için kullanılabilir. Ayrıca bütün sözleşme yaklaşımları aynı insan doğası, çıkar veya hak anlayışını paylaşmaz. Bir soruda düzenin güvenlik, karşılıklı çıkar veya adil kabul edilebilirlik üzerinden mi savunulduğuna bakılmalıdır. Devletin fiilen güçlü olmasıyla meşru olması aynı iddia değildir. Güç, bir düzenin nasıl sürdüğünü açıklayabilir; meşruiyet ise neden haklı veya kabul edilebilir sayılması gerektiğini tartışır.",
      "source": "https://plato.stanford.edu/entries/contractarianism/",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT"
      ]
    }
  },
  {
    "key": "v56-felsefe-t04-q2",
    "course": "Felsefe",
    "topic": "Siyasal sözleşmede gerekçelendirme",
    "text": "Bir yönetimin zor kullanarak ayakta kalabildiğini söylemek ile yönetimin haklı bir yetkiye sahip olduğunu söylemek, güç ile meşruiyet ayrımına karşılık gelir.",
    "blank": "güç ile meşruiyet",
    "wrong": [
      "itaat ile aynı yerde yaşama",
      "hukuk ile takvim",
      "nedensellik ile tekrar"
    ],
    "explanation": "Fiilî etkinlik veya güç, otoritenin neden haklı kabul edilmesi gerektiğini tek başına cevaplamaz.",
    "source": "https://plato.stanford.edu/entries/contractarianism/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-04",
      "title": "Siyasal sözleşmede gerekçelendirme / Estetik yargıda beğeni ve gerekçe"
    },
    "lessonTitle": "Siyasal sözleşmede gerekçelendirme / Estetik yargıda beğeni ve gerekçe",
    "feedGroupKey": "v56-felsefe-konu-07",
    "feedHidden": true
  },
  {
    "key": "v56-felsefe-t04-q3",
    "course": "Felsefe",
    "topic": "Siyasal sözleşmede gerekçelendirme",
    "text": "İki toplum sözleşmesi görüşünü yalnız “ikisi de anlaşmadan söz ediyor” diye özdeş saymak yetersizdir; anlaşmanın gerekçesi ve varsayımları karşılaştırılmalıdır.",
    "blank": "gerekçesi ve varsayımları",
    "wrong": [
      "yalnız tarihsel imza sayısı",
      "yalnız devletlerin büyüklüğü",
      "yalnız filozofların yaşam süreleri"
    ],
    "explanation": "Ortak bir model adı, insan doğası, haklar ve otorite anlayışındaki farkları ortadan kaldırmaz.",
    "source": "https://plato.stanford.edu/entries/contractarianism/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-04",
      "title": "Siyasal sözleşmede gerekçelendirme / Estetik yargıda beğeni ve gerekçe"
    },
    "lessonTitle": "Siyasal sözleşmede gerekçelendirme / Estetik yargıda beğeni ve gerekçe",
    "feedGroupKey": "v56-felsefe-konu-07",
    "feedHidden": true
  },
  {
    "key": "v56-felsefe-t04-q4",
    "course": "Felsefe",
    "topic": "Estetik yargıda beğeni ve gerekçe",
    "text": "Bir resmin çok pahalı satılmasını tek başına estetik başarısının kesin kanıtı saymak, ekonomik değer ile estetik değerlendirmeyi özdeşleştirir.",
    "blank": "ekonomik değer ile estetik değerlendirmeyi",
    "wrong": [
      "tarihsel önem ile piyasa fiyatını",
      "biçimsel özellik ile eserin konusunu",
      "sanatçının niyeti ile yapım tekniğini"
    ],
    "explanation": "Fiyatın oluşumunda birçok etken vardır; ekonomik değer estetik niteliğin tanımı değildir.",
    "source": "https://plato.stanford.edu/entries/aesthetic-judgment/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-04",
      "title": "Siyasal sözleşmede gerekçelendirme / Estetik yargıda beğeni ve gerekçe"
    },
    "lessonTitle": "Siyasal sözleşmede gerekçelendirme / Estetik yargıda beğeni ve gerekçe",
    "feedGroupKey": "v56-felsefe-konu-08",
    "feedHidden": false,
    "feedCard": {
      "title": "Beğenmedim demek ile değerlendirmek",
      "text": "Estetik değerlendirmeler, bir eserin biçimi, ifadesi veya algılanan niteliği üzerine tartışma açabilir. Bir kişinin eserden hoşlanmaması ile eserde belirli bir biçimsel ilişkinin bulunmadığını söylemesi aynı iddia değildir. Beğeni kişisel bir deneyim içerse de eleştirel tartışmada ritim, denge, anlatım ve bütünlük gibi gerekçeler ileri sürülebilir. Bu gerekçeler herkesin zorunlu olarak aynı duyguyu yaşamasını sağlamaz. Ayrıca pahalı, eski veya ünlü olmak estetik başarının tanımı değildir. Sınavlarda değer yargısının neye dayandığı ve verilen gerekçenin yargıyla ilişkisi aranmalıdır. Bir eserin tarihsel önemi, ekonomik değeri ve estetik niteliği bağlantılı olabilir; fakat bunları tek bir ölçüye indirgemek tartışmayı daraltır.",
      "source": "https://plato.stanford.edu/entries/aesthetic-judgment/",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT"
      ]
    }
  },
  {
    "key": "v56-felsefe-t04-q5",
    "course": "Felsefe",
    "topic": "Estetik yargıda beğeni ve gerekçe",
    "text": "“Bu şiiri sevmedim” ile “Şiirin ses düzeni anlamdaki gerilimi destekliyor” ifadelerinden ikincisi gerekçeli bir estetik çözümleme iddiası içerir.",
    "blank": "gerekçeli bir estetik çözümleme",
    "wrong": [
      "yalnız kişisel hoşlanma ifadesi",
      "eserin piyasa fiyatı hesabı",
      "yazarın yaşamını doğrulama"
    ],
    "explanation": "İkinci ifade, metindeki ses ve anlam ilişkisine dayanan tartışılabilir bir değerlendirme sunar.",
    "source": "https://plato.stanford.edu/entries/aesthetic-judgment/",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-felsefe-04",
      "title": "Siyasal sözleşmede gerekçelendirme / Estetik yargıda beğeni ve gerekçe"
    },
    "lessonTitle": "Siyasal sözleşmede gerekçelendirme / Estetik yargıda beğeni ve gerekçe",
    "feedGroupKey": "v56-felsefe-konu-08",
    "feedHidden": true
  },
  {
    "key": "v56-edebiyat-t01-q1",
    "course": "Edebiyat",
    "topic": "Anlatıcının güvenilirliğini değerlendirme",
    "text": "Kendisini herkese yardım eden biri olarak tanıtan anlatıcının bütün yardım isteklerini reddettiği gösteriliyorsa okur anlatıcının öz değerlendirmesini sorgulamalıdır.",
    "blank": "öz değerlendirmesini",
    "wrong": [
      "bütün olayların kurmaca olamayacağını",
      "yazarın kişisel dürüstlüğünü",
      "metnin yayın tarihinin doğruluğunu"
    ],
    "explanation": "Söz ve davranış arasındaki çelişki, anlatıcının kendisini sunuş biçiminin güvenilirliğini tartışmaya açar.",
    "source": "https://www.open.edu/openlearn/history-the-arts/literature/approaching-prose-fiction/content-section-2.3",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-01",
      "title": "Anlatıcının güvenilirliğini değerlendirme / Serbest dolaylı anlatımda ses"
    },
    "lessonTitle": "Anlatıcının güvenilirliğini değerlendirme / Serbest dolaylı anlatımda ses",
    "feedGroupKey": "v56-edebiyat-konu-01",
    "feedHidden": false,
    "feedCard": {
      "title": "Anlatıcının sözü son söz olmayabilir",
      "text": "Kurmacada anlatıcı, metni yazan gerçek kişiyle otomatik olarak özdeş değildir. Anlatıcının kendisi hakkında söyledikleri ile metinde gösterilen davranışlar arasında tutarsızlık bulunabilir. Böyle bir durumda okur, anlatıcının iddialarını metindeki ayrıntılarla sınar. Örneğin kendini son derece cömert ilan eden bir anlatıcının her yardım isteğini küçümsemesi, söz ile eylem arasında gerilim yaratır. Güvenilmezlik, mutlaka açık bir yalan veya birinci kişi anlatımı gerektirmez; sınırlı bilgi, önyargı ve yanlış yorumlama da rol oynayabilir. Buna karşılık her sınırlı anlatıcı güvenilmez sayılmaz. Soru çözümünde dışarıdan yazara kişilik atfetmek yerine metnin verdiği kanıtlar kullanılmalı; anlatıcının yorumu olayın kesin gerçeği gibi alınmamalıdır.",
      "source": "https://www.open.edu/openlearn/history-the-arts/literature/approaching-prose-fiction/content-section-2.3",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-edebiyat-t01-q2",
    "course": "Edebiyat",
    "topic": "Anlatıcının güvenilirliğini değerlendirme",
    "text": "Bir romandaki anlatıcının önyargılı düşüncelerini doğrudan gerçek yazarın düşünceleri saymak, yazar ile anlatıcıyı özdeşleştirme hatasıdır.",
    "blank": "yazar ile anlatıcıyı özdeşleştirme",
    "wrong": [
      "olay ile zamanın yerini belirleme",
      "karakter ile mekânı ilişkilendirme",
      "bakış açısını metinden çıkarma"
    ],
    "explanation": "Kurmacanın konuşan sesi, tarihsel yazarın kendisi olmak zorunda değildir.",
    "source": "https://www.open.edu/openlearn/history-the-arts/literature/approaching-prose-fiction/content-section-2.3",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-01",
      "title": "Anlatıcının güvenilirliğini değerlendirme / Serbest dolaylı anlatımda ses"
    },
    "lessonTitle": "Anlatıcının güvenilirliğini değerlendirme / Serbest dolaylı anlatımda ses",
    "feedGroupKey": "v56-edebiyat-konu-01",
    "feedHidden": true
  },
  {
    "key": "v56-edebiyat-t01-q3",
    "course": "Edebiyat",
    "topic": "Anlatıcının güvenilirliğini değerlendirme",
    "text": "Anlatıcı yalnız gördüklerini biliyor, fakat bunları tutarlı aktarıyorsa sınırlı bilgi tek başına güvenilmezlik kanıtı değildir.",
    "blank": "güvenilmezlik kanıtı değildir",
    "wrong": [
      "kesin yalan kanıtıdır",
      "tanrısal bilgi göstergesidir",
      "yazarın sahnede olduğunun kanıtıdır"
    ],
    "explanation": "Bilginin kapsamı ile verilen bilginin güvenilirliği farklı değerlendirme boyutlarıdır.",
    "source": "https://www.open.edu/openlearn/history-the-arts/literature/approaching-prose-fiction/content-section-2.3",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-01",
      "title": "Anlatıcının güvenilirliğini değerlendirme / Serbest dolaylı anlatımda ses"
    },
    "lessonTitle": "Anlatıcının güvenilirliğini değerlendirme / Serbest dolaylı anlatımda ses",
    "feedGroupKey": "v56-edebiyat-konu-01",
    "feedHidden": true
  },
  {
    "key": "v56-edebiyat-t01-q4",
    "course": "Edebiyat",
    "topic": "Serbest dolaylı anlatımda ses",
    "text": "“Kapıya yöneldi. Ne uzun gündü bu! Daha kaç saat bekleyecekti?” bölümünde açık bir “diye düşündü” kalıbı olmadan karakterin sesi anlatıya karışır; bu serbest dolaylı anlatıma örnektir.",
    "blank": "serbest dolaylı anlatıma",
    "wrong": [
      "doğrudan tırnaklı konuşmaya",
      "yalnız dış gözlemci betimlemesine",
      "aktarma kalıbıyla kurulan dolaylı söze"
    ],
    "explanation": "Üçüncü kişi anlatımı içinde karakterin değerlendirmesi, açık aktarma çerçevesi olmadan hissedilir.",
    "source": "https://www.open.edu/openlearn/education-development/approaching-language-literature-and-childhood/content-section-3.2",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-01",
      "title": "Anlatıcının güvenilirliğini değerlendirme / Serbest dolaylı anlatımda ses"
    },
    "lessonTitle": "Anlatıcının güvenilirliğini değerlendirme / Serbest dolaylı anlatımda ses",
    "feedGroupKey": "v56-edebiyat-konu-02",
    "feedHidden": false,
    "feedCard": {
      "title": "Üçüncü kişi anlatısında karakterin sesi",
      "text": "Bir anlatıda üçüncü kişi kullanılması, bütün cümlelerin yalnız anlatıcının tarafsız sesiyle kurulacağı anlamına gelmez. Serbest dolaylı anlatımda karakterin duygu, sözcük ve değerlendirmeleri, açık bir aktarma kalıbı bulunmadan anlatı diline karışabilir. Örneğin “Kapıya baktı. Yine mi o uzun bekleyiş! Hiç gelmeyecekti demek.” gibi bir bölümde dil bilgisel kişi korunurken karakterin bakışı hissedilir. Bu teknik doğrudan konuşmanın tırnaklı aktarımıyla veya “diye düşündü” kalıbıyla yapılan açık aktarımla aynı değildir. Seslerin sınırı bazen bilinçli biçimde bulanıklaştırılır. Sınavlarda yalnız zamire bakmak yetmez; duygulu ünlemlerin, değerlendirme sözlerinin ve zaman algısının kime ait olduğu da incelenmelidir. Örnek cümleler bu ders için özgün yazılmıştır.",
      "source": "https://www.open.edu/openlearn/education-development/approaching-language-literature-and-childhood/content-section-3.2",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-edebiyat-t01-q5",
    "course": "Edebiyat",
    "topic": "Serbest dolaylı anlatımda ses",
    "text": "Serbest dolaylı anlatımı belirlerken yalnız üçüncü kişi zamirini görmek yeterli değildir; değerlendirme sözlerinin kime ait olduğu da araştırılmalıdır.",
    "blank": "kime ait olduğu",
    "wrong": [
      "kaç sözcükle kurulduğu",
      "yalnız hangi zamanda çekimlendiği",
      "metnin kaçıncı sayfasında olduğu"
    ],
    "explanation": "Tekniğin ayırt edici yönü, anlatıcı ile karakterin ses ve bakışının iç içe geçmesidir.",
    "source": "https://www.open.edu/openlearn/education-development/approaching-language-literature-and-childhood/content-section-3.2",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-01",
      "title": "Anlatıcının güvenilirliğini değerlendirme / Serbest dolaylı anlatımda ses"
    },
    "lessonTitle": "Anlatıcının güvenilirliğini değerlendirme / Serbest dolaylı anlatımda ses",
    "feedGroupKey": "v56-edebiyat-konu-02",
    "feedHidden": true
  },
  {
    "key": "v56-edebiyat-t02-q1",
    "course": "Edebiyat",
    "topic": "Dramatik ironide bilgi farkı",
    "text": "Seyirci bir mektubun sahte olduğunu bilir; karakter ise onu gerçek sayıp sevinir. Sahnedeki etkiyi kuran temel unsur bilgi farkıdır.",
    "blank": "bilgi farkıdır",
    "wrong": [
      "bütün kişilerin aynı şeyi bilmesidir",
      "yalnız olayların kronolojik sırasıdır",
      "yalnız kullanılan diyalekt farkıdır"
    ],
    "explanation": "Dramatik ironide okur veya seyirci ile karakterin bilgisi arasındaki fark sözlere ek anlam yükler.",
    "source": "https://www.poetryfoundation.org/education/glossary/irony",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-02",
      "title": "Dramatik ironide bilgi farkı / Şiirde konuşan özne ve persona"
    },
    "lessonTitle": "Dramatik ironide bilgi farkı / Şiirde konuşan özne ve persona",
    "feedGroupKey": "v56-edebiyat-konu-03",
    "feedHidden": false,
    "feedCard": {
      "title": "Seyirci bilir, karakter bilmez",
      "text": "Dramatik ironi, seyirci veya okurun bildiği önemli bir gerçeğin karakter tarafından bilinmemesiyle kurulabilir. Karakterin güvenle söylediği söz, bu bilgi farkı yüzünden başka bir anlam kazanır. Örneğin seyircinin bir mektubun sahte olduğunu önceden görmesi, mektuba dayanarak sevinen kişinin sözlerini gerilimli hâle getirir. Bu etki, yalnız söylenenin tersini kastetmekten veya olay sonunda beklenmedik bir gelişme yaşanmasından ayrılmalıdır. Bilgi dağılımı, sahnenin nasıl yorumlanacağını belirler. Sorularda “kim neyi, ne zaman biliyor?” sorusu kullanışlıdır. Karakterin her yanılgısı komik olmak zorunda değildir; dramatik ironi trajik bir sonuç beklentisini de güçlendirebilir. Etkinin kaynağı yazarın biyografisi değil, metindeki bilgi düzenidir.",
      "source": "https://www.poetryfoundation.org/education/glossary/irony",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-edebiyat-t02-q2",
    "course": "Edebiyat",
    "topic": "Dramatik ironide bilgi farkı",
    "text": "Seyircinin tehlikeyi önceden bildiği bir sahnede karakterin “Artık güvendeyiz” demesi dramatik ironi oluşturabilir.",
    "blank": "dramatik ironi",
    "wrong": [
      "geriye dönüş",
      "dolaysız alıntı",
      "yansız betimleme"
    ],
    "explanation": "Sözün görünen anlamı, seyircinin bildiği tehlike nedeniyle farklı bir etki kazanır.",
    "source": "https://www.poetryfoundation.org/education/glossary/irony",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-02",
      "title": "Dramatik ironide bilgi farkı / Şiirde konuşan özne ve persona"
    },
    "lessonTitle": "Dramatik ironide bilgi farkı / Şiirde konuşan özne ve persona",
    "feedGroupKey": "v56-edebiyat-konu-03",
    "feedHidden": true
  },
  {
    "key": "v56-edebiyat-t02-q3",
    "course": "Edebiyat",
    "topic": "Dramatik ironide bilgi farkı",
    "text": "Dramatik ironinin mutlaka güldürmesi gerektiği iddiası yanlıştır; bilgi farkı trajik gerilimi de artırabilir.",
    "blank": "trajik gerilimi",
    "wrong": [
      "yalnız komik etkiyi",
      "yalnız söz sanatlarının sayısını",
      "olayların gerçekliğini kesin olarak"
    ],
    "explanation": "İronik bilgi düzeni, komik olduğu kadar trajik veya kaygı verici bir etki de doğurabilir.",
    "source": "https://www.poetryfoundation.org/education/glossary/irony",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-02",
      "title": "Dramatik ironide bilgi farkı / Şiirde konuşan özne ve persona"
    },
    "lessonTitle": "Dramatik ironide bilgi farkı / Şiirde konuşan özne ve persona",
    "feedGroupKey": "v56-edebiyat-konu-03",
    "feedHidden": true
  },
  {
    "key": "v56-edebiyat-t02-q4",
    "course": "Edebiyat",
    "topic": "Şiirde konuşan özne ve persona",
    "text": "Bir şiirin yaşlı bir deniz feneri bekçisinin ağzından yazılması, şiirde konuşan kişinin şairle aynı olmak zorunda olmadığını gösterir.",
    "blank": "aynı olmak zorunda olmadığını",
    "wrong": [
      "mutlaka aynı meslekte olduğunu",
      "şiirin eksiksiz biyografi olduğunu",
      "anlatılan her olayın yaşandığını"
    ],
    "explanation": "Persona, şairin kendisinden farklı bir konuşma kimliği kurmasına olanak tanır.",
    "source": "https://www.poetryfoundation.org/articles/70117/teaching-the-persona-poem",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-02",
      "title": "Dramatik ironide bilgi farkı / Şiirde konuşan özne ve persona"
    },
    "lessonTitle": "Dramatik ironide bilgi farkı / Şiirde konuşan özne ve persona",
    "feedGroupKey": "v56-edebiyat-konu-04",
    "feedHidden": false,
    "feedCard": {
      "title": "Şiirdeki ben her zaman şair değildir",
      "text": "Şiirde birinci kişiyle konuşan sesin, şairin gerçek yaşamını eksiksiz anlattığını varsaymak doğru değildir. Şair kendinden farklı bir kişinin, tarihî bir karakterin veya kurmaca bir öznenin sesini kurabilir. Persona, bu tür benimsenen konuşma kimliğini anlamak için kullanılan bir kavramdır. Örneğin terk edilmiş bir istasyon görevlisinin ağzından yazılan şiirdeki “ben”, şairin mesleğini kanıtlamaz. Söyleyenin duygu ve değerleri metin içinden çözümlenir; biyografik bilgi varsa bile tek açıklama hâline getirilmez. Konuşma sesi ile muhatap da ayrılmalıdır: Şiirde seslenilen kişi, şiirin gerçek okuruyla aynı olmayabilir. Sınavlarda zamirlerden doğrudan yaşam öyküsü üretmek yerine söyleyiş, bağlam ve kurulan karakter birlikte değerlendirilir.",
      "source": "https://www.poetryfoundation.org/articles/70117/teaching-the-persona-poem",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-edebiyat-t02-q5",
    "course": "Edebiyat",
    "topic": "Şiirde konuşan özne ve persona",
    "text": "Bir şiirde “sen” diye seslenilen kurmaca kişi ile kitabı okuyan gerçek insanın aynı sayılması, metin içi muhatap ile gerçek okuru karıştırır.",
    "blank": "metin içi muhatap ile gerçek okuru",
    "wrong": [
      "konuşan özne ile nazım birimini",
      "anlatma zamanı ile olay zamanını",
      "ses ile anlam ilişkisini"
    ],
    "explanation": "Şiirin içindeki seslenme ilişkisi, gerçek okuma durumuyla özdeş olmak zorunda değildir.",
    "source": "https://www.poetryfoundation.org/articles/70117/teaching-the-persona-poem",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-02",
      "title": "Dramatik ironide bilgi farkı / Şiirde konuşan özne ve persona"
    },
    "lessonTitle": "Dramatik ironide bilgi farkı / Şiirde konuşan özne ve persona",
    "feedGroupKey": "v56-edebiyat-konu-04",
    "feedHidden": true
  },
  {
    "key": "v56-edebiyat-t03-q1",
    "course": "Edebiyat",
    "topic": "Ad aktarmasında ilişki türü",
    "text": "“Salon konuşmacıyı uzun süre alkışladı” cümlesinde yer adı oradaki insanları temsil eder; aktarımın temeli mekân-insan ilişkisidir.",
    "blank": "mekân-insan",
    "wrong": [
      "benzerlik",
      "karşıtlık",
      "abartı"
    ],
    "explanation": "Alkışlayan salonun kendisi değil içindeki kişilerdir; ilişki benzetmeye dayanmaz.",
    "source": "https://www.poetryfoundation.org/education/glossary/metonymy",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-03",
      "title": "Ad aktarmasında ilişki türü / İmge ve duyusal ayrıntı"
    },
    "lessonTitle": "Ad aktarmasında ilişki türü / İmge ve duyusal ayrıntı",
    "feedGroupKey": "v56-edebiyat-konu-05",
    "feedHidden": false,
    "feedCard": {
      "title": "Benzetme yoksa hangi bağ var?",
      "text": "Bir sözcük, benzerlik dışında bir ilişki yoluyla başka bir kavramın yerine kullanılabilir. “Yönetim bugün kararını açıkladı” denirken karar veren kişilerin kurum adıyla anılması, bu tür ilişkiye örnek olabilir. Ad aktarmasında mekân ile kurum, eser ile sanatçı, araç ile kullanıcı gibi bağlantılar önemlidir. Benzetmeye dayanan aktarmayla karıştırmamak gerekir. “Salon uzun süre alkışladı” cümlesinde alkışlayan yapı değil salondaki insanlardır. Buradaki ilişki, salonun insanlara benzemesi değildir. Anlam sorularında sözcüğün gerçek karşılığının bağlamda mümkün olup olmadığı kontrol edilir. Parça-bütün ilişkisi de yakın bir aktarım türüdür; kullanılan terminolojiye göre alt ayrımlar değişebildiği için soru hangi ilişkiyi istediğini açıkça belirtmelidir.",
      "source": "https://www.poetryfoundation.org/education/glossary/metonymy",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-edebiyat-t03-q2",
    "course": "Edebiyat",
    "topic": "Ad aktarmasında ilişki türü",
    "text": "“Bugün iki sayfa değil, iki yazar okudum” sözünde yazar adı eserlerinin yerine kullanılmışsa bu ad aktarmasıdır.",
    "blank": "ad aktarmasıdır",
    "wrong": [
      "yalnız gerçek anlamdır",
      "biçim benzerliğine dayalı teşbihtir",
      "karşıt durumları yan yana getirmedir"
    ],
    "explanation": "Sanatçı-eser bağlantısı üzerinden bir ad başka bir varlığın yerine geçmiştir.",
    "source": "https://www.poetryfoundation.org/education/glossary/metonymy",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-03",
      "title": "Ad aktarmasında ilişki türü / İmge ve duyusal ayrıntı"
    },
    "lessonTitle": "Ad aktarmasında ilişki türü / İmge ve duyusal ayrıntı",
    "feedGroupKey": "v56-edebiyat-konu-05",
    "feedHidden": true
  },
  {
    "key": "v56-edebiyat-t03-q3",
    "course": "Edebiyat",
    "topic": "Ad aktarmasında ilişki türü",
    "text": "Bir aktarımda benzeyen ile benzetilen bulunmadığı, bunun yerine kurum ve çalışanları arasında ilişki kurulduğu belirtilirse öncelikle ilişkiye dayalı aktarım düşünülmelidir.",
    "blank": "ilişkiye dayalı aktarım",
    "wrong": [
      "benzetmeye dayalı aktarım",
      "zorunlu kişileştirme",
      "duyular arası aktarma"
    ],
    "explanation": "Ad aktarması ile benzetmeye dayalı mecazı ayırmada ilişkinin türü belirleyicidir.",
    "source": "https://www.poetryfoundation.org/education/glossary/metonymy",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-03",
      "title": "Ad aktarmasında ilişki türü / İmge ve duyusal ayrıntı"
    },
    "lessonTitle": "Ad aktarmasında ilişki türü / İmge ve duyusal ayrıntı",
    "feedGroupKey": "v56-edebiyat-konu-05",
    "feedHidden": true
  },
  {
    "key": "v56-edebiyat-t03-q4",
    "course": "Edebiyat",
    "topic": "İmge ve duyusal ayrıntı",
    "text": "“Kapının aralığından keskin bir reçine kokusu sızdı” cümlesindeki duyusal imge, öncelikle koku duyusuna seslenir.",
    "blank": "koku",
    "wrong": [
      "görme",
      "tatma",
      "dokunma"
    ],
    "explanation": "Reçine kokusunun betimlenmesi, görünür bir görüntü olmasa da duyusal imge oluşturur.",
    "source": "https://www.poetryfoundation.org/articles/70212/learning-image-and-description",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-03",
      "title": "Ad aktarmasında ilişki türü / İmge ve duyusal ayrıntı"
    },
    "lessonTitle": "Ad aktarmasında ilişki türü / İmge ve duyusal ayrıntı",
    "feedGroupKey": "v56-edebiyat-konu-06",
    "feedHidden": false,
    "feedCard": {
      "title": "İmge yalnız görülen şey değildir",
      "text": "Edebî imge yalnız gözle görülen bir manzara demek değildir; ses, koku, tat ve dokunma duyularını çağrıştıran dil de imge kurabilir. Somut ayrıntı, okurun bir duygu veya durumu doğrudan adlandırılmadan hissetmesini sağlayabilir. “Koridorda ıslak yün kokusu kaldı” cümlesi bir ortamı duyusal yolla canlandırır. Bu, cümlede mutlaka benzetme sözcüğü bulunacağı anlamına gelmez. İmge ile genel bilgi aktarımı arasındaki ayrım, dilin okurda nasıl bir deneyim oluşturduğuyla ilgilidir. Öte yandan her duyusal ayrıntıya tek ve değişmez bir simgesel anlam yüklemek de doğru değildir. Sorularda hangi duyunun harekete geçirildiği, ayrıntının bağlamdaki işlevi ve tekrarların oluşturduğu ilişki birlikte değerlendirilmelidir.",
      "source": "https://www.poetryfoundation.org/articles/70212/learning-image-and-description",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-edebiyat-t03-q5",
    "course": "Edebiyat",
    "topic": "İmge ve duyusal ayrıntı",
    "text": "Bir metindeki “avuçta kalan buz serinliği” ayrıntısının imge sayılması için mutlaka “gibi” sözcüğü kullanılması gerekmez.",
    "blank": "gerekmez",
    "wrong": [
      "zorunludur",
      "tek başına yeterli ve zorunludur",
      "yalnız kafiye bulunursa mümkündür"
    ],
    "explanation": "Duyusal çağrışım benzetme kalıbı olmadan da kurulabilir; örnek dokunma duyusunu canlandırır.",
    "source": "https://www.poetryfoundation.org/articles/70212/learning-image-and-description",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-03",
      "title": "Ad aktarmasında ilişki türü / İmge ve duyusal ayrıntı"
    },
    "lessonTitle": "Ad aktarmasında ilişki türü / İmge ve duyusal ayrıntı",
    "feedGroupKey": "v56-edebiyat-konu-06",
    "feedHidden": true
  },
  {
    "key": "v56-edebiyat-t04-q1",
    "course": "Edebiyat",
    "topic": "Dize sonu ve cümle akışı",
    "text": "“Uzakta sakladığın / sesi bu akşam duydum” dizelerinde söz grubu sonraki dizeye taştığından dize ile cümle sınırı örtüşmez.",
    "blank": "örtüşmez",
    "wrong": [
      "her durumda aynıdır",
      "yalnız uyakla belirlenir",
      "nazım birimiyle zorunlu eşittir"
    ],
    "explanation": "Birinci dizede tamamlanmayan söz ve anlam yapısı sonraki dizeye taşınmıştır.",
    "source": "https://www.poetryfoundation.org/education/glossary/Enjambment",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-04",
      "title": "Dize sonu ve cümle akışı / Şiirde düşünce dönüşü"
    },
    "lessonTitle": "Dize sonu ve cümle akışı / Şiirde düşünce dönüşü",
    "feedGroupKey": "v56-edebiyat-konu-07",
    "feedHidden": false,
    "feedCard": {
      "title": "Dize biter, anlam sürer",
      "text": "Şiirde dize sınırı ile cümle sınırı aynı yerde bulunmak zorunda değildir. Bir söz grubu veya cümlenin anlam ve dil bilgisi bakımından sonraki dizeye taşması, anjambman olarak adlandırılır. Bu düzen okurun bekleyişini, vurguyu ve okuma hızını etkileyebilir. Örneğin “Pencereye bıraktığın / ışık sabaha dek sürdü” dizelerinde ilk satır tek başına tamamlanmış bir yargı değildir. Buna karşılık her dizenin sonunda tamamlanan cümleler farklı bir akış oluşturur. Dize taşması ölçü veya uyakla özdeş değildir; serbest şiirde de ölçülü şiirde de görülebilir. Sınavda yalnız satır saymak yerine yüklemin, tamlamanın ve anlam biriminin nerede tamamlandığını izlemek gerekir; dizenin görsel sınırı tek başına cümle sınırı sayılmaz.",
      "source": "https://www.poetryfoundation.org/education/glossary/Enjambment",
      "level": "Orta-zor",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-edebiyat-t04-q2",
    "course": "Edebiyat",
    "topic": "Dize sonu ve cümle akışı",
    "text": "Anjambmanı belirlemek için dizelerin yalnız uzunluğunu değil sözdizimsel devamını incelemek gerekir.",
    "blank": "sözdizimsel devamını",
    "wrong": [
      "yalnız uyak sayısını",
      "nazım biriminin adını",
      "yalnız dizelerin hece sayısını"
    ],
    "explanation": "Teknik, cümle veya söz grubunun dize sınırını aşmasıyla ilgilidir.",
    "source": "https://www.poetryfoundation.org/education/glossary/Enjambment",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-04",
      "title": "Dize sonu ve cümle akışı / Şiirde düşünce dönüşü"
    },
    "lessonTitle": "Dize sonu ve cümle akışı / Şiirde düşünce dönüşü",
    "feedGroupKey": "v56-edebiyat-konu-07",
    "feedHidden": true
  },
  {
    "key": "v56-edebiyat-t04-q3",
    "course": "Edebiyat",
    "topic": "Dize sonu ve cümle akışı",
    "text": "Bir şiirde uyak bulunmaması, dize taşmasının da bulunmadığını kanıtlamaz.",
    "blank": "kanıtlamaz",
    "wrong": [
      "kesin kanıtlar",
      "ölçülü şiiri zorunlu kılar",
      "her dizenin tek cümle olduğunu gösterir"
    ],
    "explanation": "Uyak ses ilişkisi, dize taşması ise cümle ile satır düzeni ilişkisidir; bağımsız değerlendirilir.",
    "source": "https://www.poetryfoundation.org/education/glossary/Enjambment",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-04",
      "title": "Dize sonu ve cümle akışı / Şiirde düşünce dönüşü"
    },
    "lessonTitle": "Dize sonu ve cümle akışı / Şiirde düşünce dönüşü",
    "feedGroupKey": "v56-edebiyat-konu-07",
    "feedHidden": true
  },
  {
    "key": "v56-edebiyat-t04-q4",
    "course": "Edebiyat",
    "topic": "Şiirde düşünce dönüşü",
    "text": "İlk bölümde zamanın yıkıcılığını anlatan, son bölümde hatıranın sanatla korunabileceğini savunan şiirde son bölüm düşünce dönüşü oluşturur.",
    "blank": "düşünce dönüşü",
    "wrong": [
      "yalnız ahenk tekrarı",
      "yalnız kronolojik sıralama",
      "yalnız özne değişikliği"
    ],
    "explanation": "Önceki savın başka bir açıdan yeniden kurulması veya yön değiştirmesi volta işlevi görebilir.",
    "source": "https://www.poetryfoundation.org/education/glossary/volta",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-04",
      "title": "Dize sonu ve cümle akışı / Şiirde düşünce dönüşü"
    },
    "lessonTitle": "Dize sonu ve cümle akışı / Şiirde düşünce dönüşü",
    "feedGroupKey": "v56-edebiyat-konu-08",
    "feedHidden": false,
    "feedCard": {
      "title": "Karşıtlık nerede yön değiştiriyor?",
      "text": "Bir şiir yalnız duyguların sıralanmasından oluşmayabilir; düşünce veya tutum belirli bir noktada yön değiştirebilir. Volta, özellikle sone geleneğinde düşüncenin ya da savın dönüşünü anlatır. Önce zamanın her şeyi yıprattığını söyleyen bir şiirin son bölümde sanatın hatırayı koruduğunu savunması, böyle bir dönüş kurabilir. Dönüşün belirlenmesi yalnız “ama” sözcüğünü aramak değildir; önceki ve sonraki bölümlerin işlevi karşılaştırılır. Geleneksel sone türlerinde dönüşün beklendiği yerler değişebilir, fakat her şiire tek bir mekanik sıra dayatılmaz. Sınavlarda bir bölümün önceki düşünceyi sürdürmesi, gerekçelendirmesi, tersine çevirmesi veya yeniden yorumlaması ayrılmalıdır. Dize sayısı ile düşünsel işlev birlikte okunursa yapı-anlam ilişkisi daha açık görülür.",
      "source": "https://www.poetryfoundation.org/education/glossary/volta",
      "level": "Orta",
      "exams": [
        "AYT"
      ]
    }
  },
  {
    "key": "v56-edebiyat-t04-q5",
    "course": "Edebiyat",
    "topic": "Şiirde düşünce dönüşü",
    "text": "Bir şiirde dönüş noktasını saptarken yalnız bağlaç saymak yerine bölümlerin anlam ilişkisini incelemek gerekir.",
    "blank": "bölümlerin anlam ilişkisini",
    "wrong": [
      "yalnız dizelerin hece sayısını",
      "şairin yaşam öyküsünü",
      "yalnız son sözcüklerin sesini"
    ],
    "explanation": "Volta düşünce ve tutumdaki değişimle ilgilidir; belirli bir bağlacın varlığı tek başına yeterli değildir.",
    "source": "https://www.poetryfoundation.org/education/glossary/volta",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "AYT"
    ],
    "expansionUnit": {
      "id": "v56-edebiyat-04",
      "title": "Dize sonu ve cümle akışı / Şiirde düşünce dönüşü"
    },
    "lessonTitle": "Dize sonu ve cümle akışı / Şiirde düşünce dönüşü",
    "feedGroupKey": "v56-edebiyat-konu-08",
    "feedHidden": true
  },
  {
    "key": "v56-vatandaslik-t01-q1",
    "course": "Vatandaşlık",
    "topic": "Hak sınırlamasında ölçülülük",
    "text": "Bir hak sınırlamasının kanunda yer alması, ölçülülük incelemesini gereksiz kılmaz.",
    "blank": "gereksiz kılmaz",
    "wrong": [
      "kendiliğinden ortadan kaldırır",
      "hakkın özünü koruma şartını siler",
      "bütün anayasal denetimi kapatır"
    ],
    "explanation": "Anayasa’nın 13. maddesindeki güvenceler birlikte uygulanır; kanunilik tek başına yeterli değildir.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-01",
      "title": "Hak sınırlamasında ölçülülük / Eşitlik ve farklı durumlar"
    },
    "lessonTitle": "Hak sınırlamasında ölçülülük / Eşitlik ve farklı durumlar",
    "feedGroupKey": "v56-vatandaslik-konu-01",
    "feedHidden": false,
    "feedCard": {
      "title": "Amaç ile araç arasında denge",
      "text": "Temel hakların olağan dönemde sınırlanması, yalnız idarenin uygun görmesine bırakılamaz. Anayasa’nın 13. maddesi kanunilik, ilgili anayasal sebep, hakkın özü, demokratik toplum düzeni ve ölçülülük gibi güvenceleri birlikte öngörür. Bir sınırlamanın kanunda yazılı olması, diğer güvenceleri gereksiz kılmaz. Örneğin belirli bir tehlikeyi önlemek için daha hafif bir araç yeterliyken herkesi süresiz etkileyen bir yasak getirilmesi, ölçülülük bakımından ayrıca sorgulanır. Haklar sınırsız değildir; fakat sınırlama yetkisi de sınırsız değildir. Sorularda meşru amaç ile kullanılan aracın ağırlığı ayrı incelenmelidir. Bu anlatım anayasal kavram öğretimidir; somut bir uyuşmazlığın hukuki sonucunu belirlemek için olay ve ilgili mevzuat ayrıca değerlendirilir.",
      "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
      "level": "Orta",
      "exams": [
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-vatandaslik-t01-q2",
    "course": "Vatandaşlık",
    "topic": "Hak sınırlamasında ölçülülük",
    "text": "Aynı meşru amaca daha hafif bir araçla ulaşılabildiği hâlde çok ağır bir sınırlama seçilmesi, ölçülülük yönünden sorgulanır.",
    "blank": "ölçülülük",
    "wrong": [
      "yerinden yönetim",
      "bütçenin yıllığı",
      "seçimlerin genelliği"
    ],
    "explanation": "Amaç ile araç arasındaki ilişki ve müdahalenin gerekliliği ölçülülük değerlendirmesiyle ilgilidir.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-01",
      "title": "Hak sınırlamasında ölçülülük / Eşitlik ve farklı durumlar"
    },
    "lessonTitle": "Hak sınırlamasında ölçülülük / Eşitlik ve farklı durumlar",
    "feedGroupKey": "v56-vatandaslik-konu-01",
    "feedHidden": true
  },
  {
    "key": "v56-vatandaslik-t01-q3",
    "course": "Vatandaşlık",
    "topic": "Hak sınırlamasında ölçülülük",
    "text": "Olağan dönemde temel hakların yalnız bir idari duyuruyla sınırlanabileceğini ileri sürmek, Anayasa’nın kanunilik güvencesiyle bağdaşmaz.",
    "blank": "kanunilik",
    "wrong": [
      "yerindelik",
      "idari vesayet",
      "bütçe dengesi"
    ],
    "explanation": "Anayasa’nın 13. maddesi sınırlamanın ancak kanunla ve diğer anayasal şartlarla yapılabileceğini belirtir.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-01",
      "title": "Hak sınırlamasında ölçülülük / Eşitlik ve farklı durumlar"
    },
    "lessonTitle": "Hak sınırlamasında ölçülülük / Eşitlik ve farklı durumlar",
    "feedGroupKey": "v56-vatandaslik-konu-01",
    "feedHidden": true
  },
  {
    "key": "v56-vatandaslik-t01-q4",
    "course": "Vatandaşlık",
    "topic": "Eşitlik ve farklı durumlar",
    "text": "Engelli bireylerin erişimini sağlamak için ek düzenleme yapılmasını sırf herkese aynı uygulanmadığı için eşitliğe aykırı saymak doğru değildir.",
    "blank": "doğru değildir",
    "wrong": [
      "her durumda zorunludur",
      "koruyucu tedbirleri tümüyle yasaklayan kuraldır",
      "herkesin aynı ihtiyacı olduğunu kanıtlar"
    ],
    "explanation": "Anayasa’nın 10. maddesi koruyucu tedbirlerin eşitlik ilkesine aykırı yorumlanamayacağı durumları düzenler.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-01",
      "title": "Hak sınırlamasında ölçülülük / Eşitlik ve farklı durumlar"
    },
    "lessonTitle": "Hak sınırlamasında ölçülülük / Eşitlik ve farklı durumlar",
    "feedGroupKey": "v56-vatandaslik-konu-02",
    "feedHidden": false,
    "feedCard": {
      "title": "Eşitlik her durumda aynılık değildir",
      "text": "Kanun önünde eşitlik, herkese her koşulda aynı işlemin yapılması şeklinde mekanik bir kural değildir. Anayasa’nın 10. maddesi ayrımcılığı yasaklarken kadınlar ve erkekler arasında eşitliğin yaşama geçmesini sağlayan tedbirleri ve belirli gruplara yönelik koruyucu düzenlemeleri de ele alır. Bu nedenle erişilebilirlik amacıyla engelli bireylere sağlanan düzenlemeyi, sırf herkes için aynı olmadığı gerekçesiyle ayrıcalık saymak yanlıştır. Öte yandan farklı işlem yapılması her durumda meşru da değildir; dayanak ve amaç incelenir. Sınavlarda eşitlik ile keyfî ayrıcalık arasındaki ayrım önemlidir. Devlet organlarının işlemlerinde eşitlik ilkesine uygun davranma yükümlülüğü bulunur; bir kişinin güçlü veya tanınmış olması kendiliğinden hukuki üstünlük sağlamaz.",
      "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
      "level": "Orta",
      "exams": [
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-vatandaslik-t01-q5",
    "course": "Vatandaşlık",
    "topic": "Eşitlik ve farklı durumlar",
    "text": "Aynı hukuki durumdaki kişiler arasında yalnız nüfuz veya tanışıklığa dayalı üstünlük sağlanması, kanun önünde eşitlik ilkesiyle bağdaşmaz.",
    "blank": "kanun önünde eşitlik",
    "wrong": [
      "idarenin takdir serbestisi",
      "hizmette yerellik",
      "kazanılmış hakların mutlaklığı"
    ],
    "explanation": "Eşitlik, kamu makamlarının keyfî ve dayanıksız ayrıcalık tanımasını engelleyen anayasal güvencedir.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-01",
      "title": "Hak sınırlamasında ölçülülük / Eşitlik ve farklı durumlar"
    },
    "lessonTitle": "Hak sınırlamasında ölçülülük / Eşitlik ve farklı durumlar",
    "feedGroupKey": "v56-vatandaslik-konu-02",
    "feedHidden": true
  },
  {
    "key": "v56-vatandaslik-t02-q1",
    "course": "Vatandaşlık",
    "topic": "Suçta ve cezada kanunilik",
    "text": "Bir fiil işlendikten sonra çıkarılan kanunla aynı fiilin cezası artırılmışsa bu daha ağır cezanın önceki fiile uygulanması, Anayasa’nın 38. maddesindeki güvenceye aykırıdır.",
    "blank": "aykırıdır",
    "wrong": [
      "her durumda zorunludur",
      "yalnız idarenin tercihine bırakılmıştır",
      "fiilin işlendiği tarihten bağımsızdır"
    ],
    "explanation": "Kimseye fiili işlediği sırada kanunda bulunandan daha ağır ceza verilemez.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-02",
      "title": "Suçta ve cezada kanunilik / İsnat ve mahkûmiyet ayrımı"
    },
    "lessonTitle": "Suçta ve cezada kanunilik / İsnat ve mahkûmiyet ayrımı",
    "feedGroupKey": "v56-vatandaslik-konu-03",
    "feedHidden": false,
    "feedCard": {
      "title": "Sonradan gelen ağır cezayı ayır",
      "text": "Suç ve cezaya ilişkin anayasal güvenceler, bir davranışın hangi zamanda ve hangi kanuna göre değerlendirileceği sorusunu önemser. Anayasa’nın 38. maddesine göre kişi, işlendiği sırada kanunun suç saymadığı fiilden dolayı cezalandırılamaz; fiil için o sırada öngörülenden daha ağır bir ceza da verilemez. Bu, sonradan getirilen daha ağır düzenlemeyi geçmişe yürüterek uygulamanın önünü keser. İdarenin uygun gördüğü her davranışı duyuruyla suç sayabileceği düşüncesi de kanunilikle uyuşmaz. Sorularda suç oluşturma, cezayı ağırlaştırma ve yargılama süreci ayrı değerlendirilmelidir. Hukukta daha lehe kanun gibi ayrıntılar ayrıca düzenlenir; buradaki temel ilke, belirsiz ve sonradan ağırlaştırılan cezaya karşı kişinin hukuki güvenliğidir.",
      "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
      "level": "Orta",
      "exams": [
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-vatandaslik-t02-q2",
    "course": "Vatandaşlık",
    "topic": "Suçta ve cezada kanunilik",
    "text": "Bir belediyenin yalnız duyuruyla yeni bir suç ve hapis cezası oluşturduğunu söylemesi, suçta ve cezada kanunilik ilkesiyle bağdaşmaz.",
    "blank": "suçta ve cezada kanunilik",
    "wrong": [
      "idarenin bütünlüğü",
      "mahallî müşterek ihtiyaç",
      "bütçe birliği"
    ],
    "explanation": "Suç ve ceza için kanuni dayanak gerekir; idarenin duyurusu kendi başına suç ve hapis cezası ihdas edemez.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-02",
      "title": "Suçta ve cezada kanunilik / İsnat ve mahkûmiyet ayrımı"
    },
    "lessonTitle": "Suçta ve cezada kanunilik / İsnat ve mahkûmiyet ayrımı",
    "feedGroupKey": "v56-vatandaslik-konu-03",
    "feedHidden": true
  },
  {
    "key": "v56-vatandaslik-t02-q3",
    "course": "Vatandaşlık",
    "topic": "Suçta ve cezada kanunilik",
    "text": "Bir eylem işlendiği anda kanunda suç olarak tanımlanmamışsa sonradan suç sayılması önceki eylemi geriye dönük cezalandırmaya tek başına dayanak olamaz.",
    "blank": "dayanak olamaz",
    "wrong": [
      "kesin dayanak olur",
      "yargılama gereğini kaldırır",
      "bütün eski fiilleri kendiliğinden suç yapar"
    ],
    "explanation": "Anayasa’nın 38. maddesi, işlendiği zaman kanunun suç saymadığı fiil nedeniyle cezalandırmayı yasaklar.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-02",
      "title": "Suçta ve cezada kanunilik / İsnat ve mahkûmiyet ayrımı"
    },
    "lessonTitle": "Suçta ve cezada kanunilik / İsnat ve mahkûmiyet ayrımı",
    "feedGroupKey": "v56-vatandaslik-konu-03",
    "feedHidden": true
  },
  {
    "key": "v56-vatandaslik-t02-q4",
    "course": "Vatandaşlık",
    "topic": "İsnat ve mahkûmiyet ayrımı",
    "text": "Bir kişi hakkında yalnız iddianame düzenlenmiş olmasını kesin mahkûmiyet gibi sunmak, masumiyet karinesiyle bağdaşmaz.",
    "blank": "masumiyet karinesiyle",
    "wrong": [
      "cezaların caydırıcılığıyla",
      "idarenin bütünlüğüyle",
      "vergilerin genelliğiyle"
    ],
    "explanation": "İsnat ve yargılama aşaması, suçluluğun hükmen sabit olmasıyla aynı değildir.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-02",
      "title": "Suçta ve cezada kanunilik / İsnat ve mahkûmiyet ayrımı"
    },
    "lessonTitle": "Suçta ve cezada kanunilik / İsnat ve mahkûmiyet ayrımı",
    "feedGroupKey": "v56-vatandaslik-konu-04",
    "feedHidden": false,
    "feedCard": {
      "title": "Soruşturma kesin suçluluk değildir",
      "text": "Masumiyet karinesi, bir kişi hakkında suçlama veya soruşturma bulunmasıyla suçluluğun kesinleşmesini birbirinden ayırır. Anayasa’nın 38. maddesi, suçluluğu hükmen sabit oluncaya kadar kimsenin suçlu sayılamayacağını belirtir. Bu güvence, olayların araştırılmasını veya kanunun şartlarına uygun usul işlemlerini bütünüyle yasaklayan bir kural değildir. Ancak soruşturmanın varlığını mahkûmiyet hükmü yerine geçirmek yanlıştır. Bir haber veya resmî açıklama okunurken şüpheli, sanık ve hükümlü gibi aşamaları belirten ifadeler birbirine karıştırılmamalıdır. Karine, bir kişinin hiçbir koşulda sorumlu tutulamayacağını da söylemez. Önce iddia, ardından usulüne uygun yargılama ve hüküm ayrımı yapılır; kamuoyundaki yaygın kanaat mahkeme hükmünün yerine geçmez.",
      "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
      "level": "Orta",
      "exams": [
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-vatandaslik-t02-q5",
    "course": "Vatandaşlık",
    "topic": "İsnat ve mahkûmiyet ayrımı",
    "text": "Masumiyet karinesinin bulunması, kanuna uygun soruşturma yapılmasını kendiliğinden engellemez.",
    "blank": "kendiliğinden engellemez",
    "wrong": [
      "her durumda yasaklar",
      "mahkeme kurulmasını gereksiz kılar",
      "hiçbir delilin incelenemeyeceğini gösterir"
    ],
    "explanation": "Karine suçluluk varsayımına karşı güvencedir; hukuka uygun araştırma ve yargılama faaliyetini ortadan kaldırmaz.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-02",
      "title": "Suçta ve cezada kanunilik / İsnat ve mahkûmiyet ayrımı"
    },
    "lessonTitle": "Suçta ve cezada kanunilik / İsnat ve mahkûmiyet ayrımı",
    "feedGroupKey": "v56-vatandaslik-konu-04",
    "feedHidden": true
  },
  {
    "key": "v56-vatandaslik-t03-q1",
    "course": "Vatandaşlık",
    "topic": "Vergilendirmede güç ve kanunilik",
    "text": "Vergi yükünün kişilerin ekonomik imkânları dikkate alınarak dağıtılması, mali güce göre vergilendirme ilkesiyle ilgilidir.",
    "blank": "mali güce göre vergilendirme",
    "wrong": [
      "vergi koyma yetkisinin sınırsızlığı",
      "yargı yetkisinin devri",
      "idari vesayet"
    ],
    "explanation": "Anayasa’nın 73. maddesi vergi ödeme yükümlülüğünü mali güçle ilişkilendirir.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-03",
      "title": "Vergilendirmede güç ve kanunilik / Dilekçe ve bilgi edinme"
    },
    "lessonTitle": "Vergilendirmede güç ve kanunilik / Dilekçe ve bilgi edinme",
    "feedGroupKey": "v56-vatandaslik-konu-05",
    "feedHidden": false,
    "feedCard": {
      "title": "Verginin amacı ile dayanağını ayır",
      "text": "Anayasa’nın 73. maddesi, kamu giderlerini karşılamak üzere mali güce göre vergi ödeme yükümlülüğünü düzenler. Vergi yükünün adaletli ve dengeli dağılımı maliye politikasının sosyal amacıdır. Aynı madde vergi, resim, harç ve benzeri mali yükümlülüklerin kanunla konulup değiştirilmesini veya kaldırılmasını da esas alır. Mali güce göre vergilendirme ile vergilerin kanuniliği farklı sorulara cevap verir: İlki yükün dağılımıyla, ikincisi hukuki dayanak ve yetkiyle ilgilidir. Bir idarenin gelir ihtiyacı, kendi başına yeni bir vergi yaratma yetkisi vermez. Kanunda belirlenen sınırlar içinde tanınan düzenleme yetkileri ise kanuni dayanak gereğini ortadan kaldırmaz. Sayısal oran ezberinden önce bu iki ilkeyi ayırmak gerekir.",
      "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
      "level": "Orta-zor",
      "exams": [
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-vatandaslik-t03-q2",
    "course": "Vatandaşlık",
    "topic": "Vergilendirmede güç ve kanunilik",
    "text": "Bir kamu kurumunun gelir ihtiyacını gerekçe gösterip kanuni dayanak olmadan yeni vergi oluşturması, vergilerin kanuniliği ilkesiyle bağdaşmaz.",
    "blank": "vergilerin kanuniliği",
    "wrong": [
      "idarenin takdir yetkisinin sınırsızlığı",
      "vergide yerindelik",
      "bütçe gelirlerinin yeterliliği"
    ],
    "explanation": "Gelir ihtiyacı, verginin kanunla konulması şartının yerine geçmez.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-03",
      "title": "Vergilendirmede güç ve kanunilik / Dilekçe ve bilgi edinme"
    },
    "lessonTitle": "Vergilendirmede güç ve kanunilik / Dilekçe ve bilgi edinme",
    "feedGroupKey": "v56-vatandaslik-konu-05",
    "feedHidden": true
  },
  {
    "key": "v56-vatandaslik-t03-q3",
    "course": "Vatandaşlık",
    "topic": "Vergilendirmede güç ve kanunilik",
    "text": "Verginin kimden ne ölçüde alınacağı ile hangi hukuki dayanakla konulacağı farklı sorulardır; bunlar sırasıyla mali güç ve kanunilik ilkeleriyle ilişkilidir.",
    "blank": "mali güç ve kanunilik",
    "wrong": [
      "genellik ve merkeziyetçilik",
      "yerindelik ve takdir",
      "yasama ve yargı ayrılığı"
    ],
    "explanation": "Dağılımın adaleti ile vergi koyma yetkisinin hukuki kaynağı birbirine karıştırılmamalıdır.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-03",
      "title": "Vergilendirmede güç ve kanunilik / Dilekçe ve bilgi edinme"
    },
    "lessonTitle": "Vergilendirmede güç ve kanunilik / Dilekçe ve bilgi edinme",
    "feedGroupKey": "v56-vatandaslik-konu-05",
    "feedHidden": true
  },
  {
    "key": "v56-vatandaslik-t03-q4",
    "course": "Vatandaşlık",
    "topic": "Dilekçe ve bilgi edinme",
    "text": "Bir vatandaşın belediyeden mevcut bir harcama belgesine erişim istemesi, esas olarak bilgi edinme talebidir.",
    "blank": "bilgi edinme",
    "wrong": [
      "bir idari işlemi yargısal iptal",
      "doğrudan hizmet sunma",
      "kendiliğinden yönetmelik çıkarma"
    ],
    "explanation": "Mevcut bilgi ve belgeye erişim talebi, bir sorunun giderilmesi talebinden işlev bakımından ayrılır.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-03",
      "title": "Vergilendirmede güç ve kanunilik / Dilekçe ve bilgi edinme"
    },
    "lessonTitle": "Vergilendirmede güç ve kanunilik / Dilekçe ve bilgi edinme",
    "feedGroupKey": "v56-vatandaslik-konu-06",
    "feedHidden": false,
    "feedCard": {
      "title": "Her başvuru aynı talep değildir",
      "text": "Dilekçe hakkı ile bilgi edinme hakkı yakın ilişkili olsa da aynı talebi anlatmaz. Bir kişi bir kamusal sorunun giderilmesini veya şikâyetinin incelenmesini isteyebilir; başka bir başvuruda mevcut belge ve bilgiye erişim talep edebilir. Anayasa’nın 74. maddesi dilekçe, bilgi edinme ve kamu denetçisine başvurma haklarını düzenler. Bu hakların kullanılması, her talebin mutlaka kabul edileceği veya bütün belgelerin istisnasız açıklanacağı anlamına gelmez; usul ve istisnalar ilgili mevzuatta ele alınır. Başvuru hakkı ile başvurunun haklı bulunması farklı aşamalardır. Sorularda işlemin düzeltilmesi talebi, bilgi talebi ve yargısal iptal kararı birbirinden ayrılmalıdır. Yetkili makama başvuru, kişiye doğrudan karar verme yetkisi kazandırmaz.",
      "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
      "level": "Orta",
      "exams": [
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-vatandaslik-t03-q5",
    "course": "Vatandaşlık",
    "topic": "Dilekçe ve bilgi edinme",
    "text": "Dilekçe hakkının bulunması, başvurudaki bütün taleplerin mutlaka kabul edilmesini garanti etmez.",
    "blank": "garanti etmez",
    "wrong": [
      "zorunlu kılar",
      "yargı kararını hükümsüz kılar",
      "başvurucuya karar yetkisi verir"
    ],
    "explanation": "Başvuru yapabilmek ile başvurunun esas yönünden haklı bulunması ayrı konulardır.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-03",
      "title": "Vergilendirmede güç ve kanunilik / Dilekçe ve bilgi edinme"
    },
    "lessonTitle": "Vergilendirmede güç ve kanunilik / Dilekçe ve bilgi edinme",
    "feedGroupKey": "v56-vatandaslik-konu-06",
    "feedHidden": true
  },
  {
    "key": "v56-vatandaslik-t04-q1",
    "course": "Vatandaşlık",
    "topic": "Merkezden ve yerinden yönetim",
    "text": "Bir kurumun yalnız il sınırları içinde hizmet vermesi, onun mutlaka mahallî idare olduğunu göstermez.",
    "blank": "göstermez",
    "wrong": [
      "kesin kanıtlar",
      "ayrı kamu tüzelkişiliğini zorunlu kılar",
      "merkezî idareyle bağını keser"
    ],
    "explanation": "Merkezî idarenin taşra birimleri de yerel ölçekte faaliyet gösterebilir; hukuki yapı incelenmelidir.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-04",
      "title": "Merkezden ve yerinden yönetim / İdari takdir ve yargısal denetim"
    },
    "lessonTitle": "Merkezden ve yerinden yönetim / İdari takdir ve yargısal denetim",
    "feedGroupKey": "v56-vatandaslik-konu-07",
    "feedHidden": false,
    "feedCard": {
      "title": "Yerel ihtiyaç, ayrı kamu tüzelkişiliği",
      "text": "Anayasa’nın 123. maddesi idarenin bütünlüğünü ve kuruluşunun merkezden yönetim ile yerinden yönetim esaslarına dayanmasını düzenler. Mahallî idareler ise 127. maddede il, belediye veya köy halkının mahallî müşterek ihtiyaçlarını karşılayan kamu tüzelkişileri olarak tanımlanır. Bir hizmetin belirli bir yerde görülmesi, o birimin otomatik olarak yerel yönetim olduğu anlamına gelmez; merkezî idarenin taşra birimleri de belirli yerlerde çalışır. Ayırt edici olan hukuki yapı, görev ve organların oluşumudur. Yerinden yönetim devlet bütünlüğünden kopma veya ayrı egemenlik anlamına gelmez. Sorularda valilik ile belediye aynı şehirde bulunduğu için aynı idari tür sayılmamalıdır. Coğrafi konum ile örgütlenmenin hukuki niteliği ayrı değerlendirilir.",
      "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
      "level": "Orta-zor",
      "exams": [
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-vatandaslik-t04-q2",
    "course": "Vatandaşlık",
    "topic": "Merkezden ve yerinden yönetim",
    "text": "Belediye ile aynı şehirdeki merkezî idare taşra birimini ayırırken yalnız adres değil örgütlenmenin hukuki niteliği esas alınır.",
    "blank": "örgütlenmenin hukuki niteliği",
    "wrong": [
      "hizmet binasının mülkiyeti",
      "aynı şehirde bulunma",
      "personel sayısı"
    ],
    "explanation": "Anayasa’nın merkezden ve yerinden yönetim ayrımı, fiziksel konumdan ibaret değildir.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-04",
      "title": "Merkezden ve yerinden yönetim / İdari takdir ve yargısal denetim"
    },
    "lessonTitle": "Merkezden ve yerinden yönetim / İdari takdir ve yargısal denetim",
    "feedGroupKey": "v56-vatandaslik-konu-07",
    "feedHidden": true
  },
  {
    "key": "v56-vatandaslik-t04-q3",
    "course": "Vatandaşlık",
    "topic": "Merkezden ve yerinden yönetim",
    "text": "Yerinden yönetim ilkesinden ayrı devlet egemenliği sonucu çıkarmak, idarenin bütünlüğü ilkesiyle bağdaşmaz.",
    "blank": "idarenin bütünlüğü",
    "wrong": [
      "hizmetin sürekliliği",
      "kanun önünde eşitlik",
      "bütçenin yıllığı"
    ],
    "explanation": "Yerinden yönetim, anayasal idari yapı içinde özerk hizmet örgütlenmesidir; ayrı egemenlik değildir.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-04",
      "title": "Merkezden ve yerinden yönetim / İdari takdir ve yargısal denetim"
    },
    "lessonTitle": "Merkezden ve yerinden yönetim / İdari takdir ve yargısal denetim",
    "feedGroupKey": "v56-vatandaslik-konu-07",
    "feedHidden": true
  },
  {
    "key": "v56-vatandaslik-t04-q4",
    "course": "Vatandaşlık",
    "topic": "İdari takdir ve yargısal denetim",
    "text": "Mahkemenin bir idari işlemi hukuka aykırı bulmasıyla idarenin yerine geçip en uygun politikayı seçmesi farklıdır; ikincisi yerindelik denetimi sorununu doğurur.",
    "blank": "yerindelik denetimi",
    "wrong": [
      "yetki genişliği",
      "hukukilik denetimiyle özdeşlik",
      "yerinden yönetim zorunluluğu"
    ],
    "explanation": "Anayasa’nın 125. maddesi idari yargı yetkisini hukuka uygunluk denetimiyle sınırlar.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-04",
      "title": "Merkezden ve yerinden yönetim / İdari takdir ve yargısal denetim"
    },
    "lessonTitle": "Merkezden ve yerinden yönetim / İdari takdir ve yargısal denetim",
    "feedGroupKey": "v56-vatandaslik-konu-08",
    "feedHidden": false,
    "feedCard": {
      "title": "Denetim, idarenin yerine geçmek değildir",
      "text": "İdari işlemlerin yargısal denetimi, hukuka uygunluk denetimidir. Anayasa’nın 125. maddesi yargının idari eylem ve işlemlerin hukuka uygunluğuyla sınırlı olduğunu; yerindelik denetimi biçiminde kullanılamayacağını belirtir. Bu ayrım, idarenin takdir yetkisinin sınırsız olduğu anlamına gelmez. Yetki, usul, amaç ve diğer hukuki koşullar yine denetlenebilir. Mahkemenin hukuka aykırı işlemi iptal etmesi ile idarenin yerine geçerek farklı bir hizmet politikasını doğrudan seçmesi aynı şey değildir. Sorularda daha iyi olabileceği düşünülen tercihle hukuk ihlali ayrılmalıdır. Somut işlemin yargısal yol ve istisnaları ayrıca mevzuata bağlıdır; genel kavram öğretimi bütün uyuşmazlıklar için otomatik bir dava sonucu vaat etmez.",
      "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
      "level": "Orta",
      "exams": [
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-vatandaslik-t04-q5",
    "course": "Vatandaşlık",
    "topic": "İdari takdir ve yargısal denetim",
    "text": "İdareye takdir yetkisi tanınması, yetkinin hukuk kurallarından bağımsız olduğu anlamına gelmez.",
    "blank": "hukuk kurallarından bağımsız",
    "wrong": [
      "belirli sınırlar içinde tercih alanı içerdiği",
      "idareye birden çok karar seçeneği sunabildiği",
      "hukuki ölçütlere bağlı olduğu"
    ],
    "explanation": "Takdir alanı bulunabilir; fakat yetki, amaç ve diğer hukuki sınırlar ortadan kalkmaz.",
    "source": "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-vatandaslik-04",
      "title": "Merkezden ve yerinden yönetim / İdari takdir ve yargısal denetim"
    },
    "lessonTitle": "Merkezden ve yerinden yönetim / İdari takdir ve yargısal denetim",
    "feedGroupKey": "v56-vatandaslik-konu-08",
    "feedHidden": true
  },
  {
    "key": "v56-cografya-t01-q1",
    "course": "Coğrafya",
    "topic": "Eş yükselti eğrilerinde eğim",
    "text": "Yatay uzaklığı 2.000 metre, yükselti farkı 100 metre olan bir yamacın yüzde eğimi %5 olur.",
    "blank": "%5",
    "wrong": [
      "%2",
      "%10",
      "%20"
    ],
    "explanation": "Yüzde eğim=(100/2000)×100=5; yatay uzaklık ile düşey fark aynı birimde olmalıdır.",
    "source": "https://pubs.usgs.gov/gip/TopographicMapSymbols/topomapsymbols.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-01",
      "title": "Eş yükselti eğrilerinde eğim / Yağış ve su bütçesi"
    },
    "lessonTitle": "Eş yükselti eğrilerinde eğim / Yağış ve su bütçesi",
    "feedGroupKey": "v56-cografya-konu-01",
    "feedHidden": false,
    "feedCard": {
      "title": "Aynı yükseklik farkı, farklı yamaç",
      "text": "Eş yükselti eğrileri aynı yükseltideki noktaları birleştirir. Haritadaki iki yer arasında yükselti farkı aynı olsa bile yatay uzaklık farklıysa eğim de değişir. Eğim, yükselti farkının yatay uzaklığa oranıdır; birimler eşitlenmeden yapılan işlem yanıltır. Örneğin 200 metre yükselen iki güzergâhtan yatayda daha kısa olanı daha diktir. Aynı haritada eğrilerin sıklaştığı yamaçların daha dik olması bu ilişkiye dayanır. Eğri aralığı ise harita lejandından okunmalıdır; iki farklı haritadaki çizgi sıklıkları doğrudan karşılaştırılamaz. Yükselti, eğim ve bakı farklı kavramlardır. Deniz seviyesinden yüksek olmak tek başına dik yamaç veya belirli bir bakı yönü anlamına gelmez.",
      "source": "https://pubs.usgs.gov/gip/TopographicMapSymbols/topomapsymbols.pdf",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-cografya-t01-q2",
    "course": "Coğrafya",
    "topic": "Eş yükselti eğrilerinde eğim",
    "text": "Aynı haritada aynı yükselti aralığını geçen iki yoldan yatay mesafesi daha kısa olanın eğimi daha büyüktür.",
    "blank": "daha büyüktür",
    "wrong": [
      "her durumda aynıdır",
      "daha küçüktür",
      "yükselti farkından bağımsızdır"
    ],
    "explanation": "Aynı yükselti farkı daha kısa yatay uzaklığa bölündüğünde eğim artar.",
    "source": "https://pubs.usgs.gov/gip/TopographicMapSymbols/topomapsymbols.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-01",
      "title": "Eş yükselti eğrilerinde eğim / Yağış ve su bütçesi"
    },
    "lessonTitle": "Eş yükselti eğrilerinde eğim / Yağış ve su bütçesi",
    "feedGroupKey": "v56-cografya-konu-01",
    "feedHidden": true
  },
  {
    "key": "v56-cografya-t01-q3",
    "course": "Coğrafya",
    "topic": "Eş yükselti eğrilerinde eğim",
    "text": "Eş yükselti aralıkları farklı iki haritadaki çizgi sıklığını doğrudan karşılaştırmak doğru değildir; önce ölçek ve yükselti aralığı birlikte değerlendirilmelidir.",
    "blank": "ölçek ve yükselti aralığı",
    "wrong": [
      "yalnız çizgi sayısı",
      "yalnız en yüksek nokta",
      "yalnız çizgilerin rengi"
    ],
    "explanation": "Çizgiler arasındaki gerçek düşey ve yatay uzaklık bilinmeden eğim karşılaştırılamaz.",
    "source": "https://pubs.usgs.gov/gip/TopographicMapSymbols/topomapsymbols.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-01",
      "title": "Eş yükselti eğrilerinde eğim / Yağış ve su bütçesi"
    },
    "lessonTitle": "Eş yükselti eğrilerinde eğim / Yağış ve su bütçesi",
    "feedGroupKey": "v56-cografya-konu-01",
    "feedHidden": true
  },
  {
    "key": "v56-cografya-t01-q4",
    "course": "Coğrafya",
    "topic": "Yağış ve su bütçesi",
    "text": "Bir havzada yıllık su girdisi 900 birim, toplam su çıkışı 760 birimse ve başka girdi yoksa depolama 140 birim artar.",
    "blank": "140 birim artar",
    "wrong": [
      "140 birim azalır",
      "760 birim artar",
      "900 birim azalır"
    ],
    "explanation": "Depolama değişimi girdi eksi çıktıdır: 900−760=140; pozitif fark depoda artıştır.",
    "source": "https://www.noaa.gov/education/resource-collections/freshwater/water-cycle",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-01",
      "title": "Eş yükselti eğrilerinde eğim / Yağış ve su bütçesi"
    },
    "lessonTitle": "Eş yükselti eğrilerinde eğim / Yağış ve su bütçesi",
    "feedGroupKey": "v56-cografya-konu-02",
    "feedHidden": false,
    "feedCard": {
      "title": "Yağışın tamamı akarsuya gitmez",
      "text": "Bir havzaya düşen yağışın tümü aynı anda akarsuya ulaşmaz. Suyun bir kısmı buharlaşır veya bitkilerden atmosfere döner; bir kısmı yüzeyden akar, bir kısmı toprağa sızar ve depolanır. Basitleştirilmiş bir su bütçesi, girdiler ile çıktılar arasındaki farkın depolama değişimini verdiğini gösterir. Bir havzada yağışın artması tek başına yer altı suyunun mutlaka arttığını kanıtlamaz; çekim, buharlaşma ve akış da bilinmelidir. Sorularda verilen zaman aralığı önemlidir. Kar birikmesi suyun anında akışa dönüşmesini geciktirebilir. Bu nedenle aynı yağış miktarına sahip iki havzanın akım düzeni aynı olmak zorunda değildir; zemin, bitki örtüsü ve insan kullanımı birlikte değerlendirilir.",
      "source": "https://www.noaa.gov/education/resource-collections/freshwater/water-cycle",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-cografya-t01-q5",
    "course": "Coğrafya",
    "topic": "Yağış ve su bütçesi",
    "text": "Yağış artarken yer altı suyu çekimi daha da fazla artmışsa yalnız yağışa bakılarak yer altı deposunun büyüdüğü sonucu çıkarılamaz.",
    "blank": "çıkarılamaz",
    "wrong": [
      "kesin çıkarılır",
      "çekim dikkate alınmadan kanıtlanır",
      "her havzada zorunlu kabul edilir"
    ],
    "explanation": "Depolama, bütün girdiler ve çıktılarla ilişkilidir; tek değişken yeterli değildir.",
    "source": "https://www.noaa.gov/education/resource-collections/freshwater/water-cycle",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-01",
      "title": "Eş yükselti eğrilerinde eğim / Yağış ve su bütçesi"
    },
    "lessonTitle": "Eş yükselti eğrilerinde eğim / Yağış ve su bütçesi",
    "feedGroupKey": "v56-cografya-konu-02",
    "feedHidden": true
  },
  {
    "key": "v56-cografya-t02-q1",
    "course": "Coğrafya",
    "topic": "Kentleşme ve yüzey akışı",
    "text": "Diğer koşulları aynı iki havzadan asfalt oranı daha yüksek olanda yağış sonrası akım tepesine ulaşma süresinin kısalması beklenir.",
    "blank": "kısalması",
    "wrong": [
      "uzaması",
      "her durumda değişmemesi",
      "yağış süresinden bağımsız olması"
    ],
    "explanation": "Geçirimsiz yüzey, sızmayı azaltıp suyun hızla akarsuya ulaşmasını kolaylaştırabilir.",
    "source": "https://www.usgs.gov/water-science-school/science/impervious-surfaces-and-flooding?items_per_page=6&page=1&qt-science_center_objects=0",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-02",
      "title": "Kentleşme ve yüzey akışı / Okyanus akıntısı ve ısı taşınımı"
    },
    "lessonTitle": "Kentleşme ve yüzey akışı / Okyanus akıntısı ve ısı taşınımı",
    "feedGroupKey": "v56-cografya-konu-03",
    "feedHidden": false,
    "feedCard": {
      "title": "Betonlaşma yağmuru hızlandırır",
      "text": "Geçirimsiz yüzeyler arttığında yağmur suyunun toprağa sızabileceği alan genellikle azalır. Aynı yağış altında su daha hızlı drenaj kanallarına ve akarsulara ulaşabilir; akımın tepe değeri büyüyebilir ve tepeye ulaşma süresi kısalabilir. Bu sonuç, her selin tek nedeninin kentleşme olduğu anlamına gelmez. Yağış şiddeti, toprağın önceki nemi, havza eğimi ve drenaj kapasitesi de etkilidir. Geçirgen kaplama, yağmur bahçesi ve bitkilendirme, uygun tasarlandığında suyu tutup sızmayı destekleyebilir. Bir coğrafya sorusunda iki havza karşılaştırılırken diğer koşulların eşit verilip verilmediği kontrol edilmelidir. Yalnız toplam yağışa bakmak, insanın yüzey akışı üzerindeki etkisini gözden kaçırabilir; yağışın zamana dağılımı da belirleyicidir.",
      "source": "https://www.usgs.gov/water-science-school/science/impervious-surfaces-and-flooding?items_per_page=6&page=1&qt-science_center_objects=0",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-cografya-t02-q2",
    "course": "Coğrafya",
    "topic": "Kentleşme ve yüzey akışı",
    "text": "Bir kentte geçirgen kaplama oranını artırmak için önerilen temel hidrolojik gerekçe toprağa sızmayı desteklemektir.",
    "blank": "toprağa sızmayı desteklemektir",
    "wrong": [
      "bütün yağışı buharlaştırmaktır",
      "suyu en kısa sürede kanala aktarmaktır",
      "akifer beslenmesini kesmektir"
    ],
    "explanation": "Geçirgen yüzey, uygun zemin ve tasarım koşullarında yüzey akışını geciktirip sızmayı artırabilir.",
    "source": "https://www.usgs.gov/water-science-school/science/impervious-surfaces-and-flooding?items_per_page=6&page=1&qt-science_center_objects=0",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-02",
      "title": "Kentleşme ve yüzey akışı / Okyanus akıntısı ve ısı taşınımı"
    },
    "lessonTitle": "Kentleşme ve yüzey akışı / Okyanus akıntısı ve ısı taşınımı",
    "feedGroupKey": "v56-cografya-konu-03",
    "feedHidden": true
  },
  {
    "key": "v56-cografya-t02-q3",
    "course": "Coğrafya",
    "topic": "Kentleşme ve yüzey akışı",
    "text": "Bir sel olayını yalnız kent nüfusuyla açıklamak eksiktir; yağış şiddeti ve havza özellikleri de değerlendirilmelidir.",
    "blank": "yağış şiddeti ve havza özellikleri",
    "wrong": [
      "yalnız yıllık nüfus artışı",
      "yalnız kentin yüz ölçümü",
      "yalnız kırsal göç miktarı"
    ],
    "explanation": "Risk ve akış, çok sayıda fiziksel ve beşerî etkenin birlikte etkisine bağlıdır.",
    "source": "https://www.usgs.gov/water-science-school/science/impervious-surfaces-and-flooding?items_per_page=6&page=1&qt-science_center_objects=0",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-02",
      "title": "Kentleşme ve yüzey akışı / Okyanus akıntısı ve ısı taşınımı"
    },
    "lessonTitle": "Kentleşme ve yüzey akışı / Okyanus akıntısı ve ısı taşınımı",
    "feedGroupKey": "v56-cografya-konu-03",
    "feedHidden": true
  },
  {
    "key": "v56-cografya-t02-q4",
    "course": "Coğrafya",
    "topic": "Okyanus akıntısı ve ısı taşınımı",
    "text": "Aynı enlemdeki iki kıyıdan birinin sıcak akıntıdan etkilenmesi, aralarındaki sıcaklık farkının yalnız enlemle açıklanamayacağını gösterir.",
    "blank": "yalnız enlemle açıklanamayacağını",
    "wrong": [
      "enlemin hiç etkili olmadığını",
      "akıntının yeni ısı ürettiğini",
      "iki kıyının mutlak konumunun aynı olduğunu"
    ],
    "explanation": "Akıntılar enerji taşır; enlem dışında dolaşım ve kıyı koşulları da iklimi etkiler.",
    "source": "https://oceanexplorer.noaa.gov/ocean-fact/climate/",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-02",
      "title": "Kentleşme ve yüzey akışı / Okyanus akıntısı ve ısı taşınımı"
    },
    "lessonTitle": "Kentleşme ve yüzey akışı / Okyanus akıntısı ve ısı taşınımı",
    "feedGroupKey": "v56-cografya-konu-04",
    "feedHidden": false,
    "feedCard": {
      "title": "Akıntı sıcaklığı yeniden dağıtır",
      "text": "Okyanuslar ısı depolar ve akıntılar aracılığıyla farklı enlemler arasında taşır. Sıcak bir akıntının kıyı iklimini etkilemesi, o kıyının ekvatora taşındığı anlamına gelmez; enerji taşınımı enlem etkisine eklenir. Buna karşılık denizden gelen havanın karaya ulaşma yönü, yükselti ve kıyı biçimi sonucu değiştirebilir. Aynı enlemdeki iki kıyının sıcaklığının farklı olması bu yüzden şaşırtıcı değildir. Bir iklim karşılaştırmasında yalnız akıntının adına bakmak yerine sıcaklık özelliği, yönü ve hava dolaşımı değerlendirilir. Akıntılar dünyanın enerji dengesinde dağıtıcı rol oynar; yeni enerji üretmez. Sıcak akıntı ifadesi de mutlak sıcaklıktan çok çevresindeki sulara ve taşıdığı suyun kökenine ilişkin bir nitelemedir.",
      "source": "https://oceanexplorer.noaa.gov/ocean-fact/climate/",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-cografya-t02-q5",
    "course": "Coğrafya",
    "topic": "Okyanus akıntısı ve ısı taşınımı",
    "text": "Okyanus akıntılarının kutuplara doğru ısı taşıması, mevcut enerjinin mekânsal olarak yeniden dağıtılmasıdır.",
    "blank": "yeniden dağıtılmasıdır",
    "wrong": [
      "yerel olarak yoktan oluşturulmasıdır",
      "bütün kıyılara eşit verilmesidir",
      "yalnız deniz tabanında depolanmasıdır"
    ],
    "explanation": "Akıntılar, Güneş’ten eşit olmayan biçimde alınan ısının dağıtımına katkı sağlar.",
    "source": "https://oceanexplorer.noaa.gov/ocean-fact/climate/",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-02",
      "title": "Kentleşme ve yüzey akışı / Okyanus akıntısı ve ısı taşınımı"
    },
    "lessonTitle": "Kentleşme ve yüzey akışı / Okyanus akıntısı ve ısı taşınımı",
    "feedGroupKey": "v56-cografya-konu-04",
    "feedHidden": true
  },
  {
    "key": "v56-cografya-t03-q1",
    "course": "Coğrafya",
    "topic": "İklim normali ve tekil hava olayı",
    "text": "Bir kentte tek bir haftanın uzun dönem ortalamasından soğuk geçmesi, uzun dönemli sıcaklık eğilimini tek başına çürütmez.",
    "blank": "tek başına çürütmez",
    "wrong": [
      "kesin olarak tersine çevirir",
      "otuz yıllık ölçümleri geçersiz kılar",
      "iklimin her yıl aynı olduğunu kanıtlar"
    ],
    "explanation": "Tekil hava olayları, uzun dönemli iklim dağılımı içinde görülebilir.",
    "source": "https://www.ncei.noaa.gov/products/land-based-station/us-climate-normals",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-03",
      "title": "İklim normali ve tekil hava olayı / Nüfusun yaş yapısını yorumlama"
    },
    "lessonTitle": "İklim normali ve tekil hava olayı / Nüfusun yaş yapısını yorumlama",
    "feedGroupKey": "v56-cografya-konu-05",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir gün iklimin tamamı değildir",
      "text": "Hava durumu belirli bir yer ve zamandaki atmosfer koşullarını anlatır; iklim değerlendirmesi uzun dönemli dağılımları ve ortalamaları inceler. Otuz yıllık iklim normalleri, bir günün sıcaklığını karşılaştırmak için referans sağlayabilir. Ancak normal değer her gün gerçekleşmesi gereken bir hedef değildir. Normalden soğuk bir hafta, uzun dönemli ısınma eğilimini tek başına çürütmez; sıcak bir gün de tek başına iklim değişikliğini ispatlamaz. İki dönemi karşılaştırırken aynı istasyonlar, değişken tanımları ve ölçüm koşulları önemlidir. Yağışın yıllık ortalaması aynı kalsa bile mevsimlere dağılımı değişebilir. Sınavlarda ortalama, değişkenlik ve tekil uç olay farklı bilgi türleri olarak okunmalıdır; birini diğerinin yerine kullanmak hatalı genelleme üretir.",
      "source": "https://www.ncei.noaa.gov/products/land-based-station/us-climate-normals",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-cografya-t03-q2",
    "course": "Coğrafya",
    "topic": "İklim normali ve tekil hava olayı",
    "text": "Yıllık yağış toplamı aynı kalan iki dönemde yağışın kışa yığılması, yıllık ortalama değişmeden mevsimsel dağılımın değişebileceğini gösterir.",
    "blank": "mevsimsel dağılımın",
    "wrong": [
      "yıllık toplamın zorunlu olarak",
      "coğrafi enlemin",
      "aynı yılın ay sayısının"
    ],
    "explanation": "Aynı toplam farklı aylara farklı biçimde dağılabilir; toplam ve zamanlama ayrı göstergelerdir.",
    "source": "https://www.ncei.noaa.gov/products/land-based-station/us-climate-normals",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-03",
      "title": "İklim normali ve tekil hava olayı / Nüfusun yaş yapısını yorumlama"
    },
    "lessonTitle": "İklim normali ve tekil hava olayı / Nüfusun yaş yapısını yorumlama",
    "feedGroupKey": "v56-cografya-konu-05",
    "feedHidden": true
  },
  {
    "key": "v56-cografya-t03-q3",
    "course": "Coğrafya",
    "topic": "İklim normali ve tekil hava olayı",
    "text": "İki iklim normali karşılaştırılırken bir dönemde şehir içi, diğerinde yüksek dağ istasyonu kullanılması, karşılaştırmanın ölçüm koşulları bakımından sorunlu olmasına yol açar.",
    "blank": "ölçüm koşulları",
    "wrong": [
      "yalnız dönem adları",
      "ülke büyüklüğü",
      "aynı kıtada bulunma"
    ],
    "explanation": "Konum ve ölçüm koşulu farkları iklim değişikliğiyle karıştırılmamalıdır.",
    "source": "https://www.ncei.noaa.gov/products/land-based-station/us-climate-normals",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-03",
      "title": "İklim normali ve tekil hava olayı / Nüfusun yaş yapısını yorumlama"
    },
    "lessonTitle": "İklim normali ve tekil hava olayı / Nüfusun yaş yapısını yorumlama",
    "feedGroupKey": "v56-cografya-konu-05",
    "feedHidden": true
  },
  {
    "key": "v56-cografya-t03-q4",
    "course": "Coğrafya",
    "topic": "Nüfusun yaş yapısını yorumlama",
    "text": "0–14 yaş nüfusu 18 bin, 65 yaş ve üzeri nüfusu 6 bin ve 15–64 yaş nüfusu 48 bin olan bir yerde toplam yaş bağımlılık oranı %50 olur.",
    "blank": "%50",
    "wrong": [
      "%25",
      "%33,3",
      "%75"
    ],
    "explanation": "(18+6)/48×100=50. Payda toplam nüfus değil, tanımlanan çalışma çağındaki nüfustur.",
    "source": "https://www.un.org/ohrlls/sites/www.un.org.ohrlls/files/final_mvi_report_1.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-03",
      "title": "İklim normali ve tekil hava olayı / Nüfusun yaş yapısını yorumlama"
    },
    "lessonTitle": "İklim normali ve tekil hava olayı / Nüfusun yaş yapısını yorumlama",
    "feedGroupKey": "v56-cografya-konu-06",
    "feedHidden": false,
    "feedCard": {
      "title": "Bağımlılık oranı işsizlik değildir",
      "text": "Yaşa dayalı toplam bağımlılık oranı, genellikle 0–14 ve 65 yaş ve üzeri nüfusun 15–64 yaş nüfusuna oranlanmasıyla hesaplanır. Bu, ekonomik olarak fiilen çalışanlarla çalışmayanların doğrudan sayımı değildir. On beş yaş üstündeki herkes çalışmayabilir; altmış beş yaşını aşan biri ise çalışıyor olabilir. Bu nedenle düşük yaş bağımlılık oranı tek başına yüksek gelir garantisi vermez. Eğitim, istihdam ve üretkenlik, elverişli yaş yapısının fırsata dönüşmesini etkiler. Bir tabloda yaş grupları verildiğinde pay ve paydayı doğru kurmak gerekir; bağımlı kabul edilen yaş gruplarını toplam nüfusa bölmek başka bir yüzde üretir. Oranın yorumunda kullanılan yaş sınırları ve göstergenin tanımı açıkça kontrol edilmelidir.",
      "source": "https://www.un.org/ohrlls/sites/www.un.org.ohrlls/files/final_mvi_report_1.pdf",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-cografya-t03-q5",
    "course": "Coğrafya",
    "topic": "Nüfusun yaş yapısını yorumlama",
    "text": "Yaşa dayalı bağımlılık oranının düşük olması, istihdam ve eğitim koşulları bilinmeden yüksek geliri garanti etmez.",
    "blank": "garanti etmez",
    "wrong": [
      "kesin kanıtlar",
      "işsizliği tanım gereği sıfırlar",
      "bütün çalışma çağındakilerin çalıştığını gösterir"
    ],
    "explanation": "Yaş yapısı ekonomik fırsat sunabilir; fiilî çalışma ve üretkenlik başka etkenlere de bağlıdır.",
    "source": "https://www.un.org/ohrlls/sites/www.un.org.ohrlls/files/final_mvi_report_1.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-03",
      "title": "İklim normali ve tekil hava olayı / Nüfusun yaş yapısını yorumlama"
    },
    "lessonTitle": "İklim normali ve tekil hava olayı / Nüfusun yaş yapısını yorumlama",
    "feedGroupKey": "v56-cografya-konu-06",
    "feedHidden": true
  },
  {
    "key": "v56-cografya-t04-q1",
    "course": "Coğrafya",
    "topic": "Kent nüfusunda sayı ve pay",
    "text": "Bir ülkede kent nüfusu 40 milyondan 36 milyona, toplam nüfus 80 milyondan 60 milyona düşerse kentleşme oranı %60 olur.",
    "blank": "%60",
    "wrong": [
      "%45",
      "%50",
      "%66,7"
    ],
    "explanation": "Yeni oran 36/60×100=60’tır. Kent nüfusu azalırken payı %50’den %60’a yükselmiştir.",
    "source": "https://www.worldbank.org/en/topic/urbandevelopment/publication/demographic-trends-and-urbanization",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-04",
      "title": "Kent nüfusunda sayı ve pay / Yer altı suyu ve akarsu etkileşimi"
    },
    "lessonTitle": "Kent nüfusunda sayı ve pay / Yer altı suyu ve akarsu etkileşimi",
    "feedGroupKey": "v56-cografya-konu-07",
    "feedHidden": false,
    "feedCard": {
      "title": "Oran yükselirken kent küçülebilir",
      "text": "Kentleşme oranı, kent nüfusunun toplam nüfus içindeki payıdır; kentte yaşayan kişi sayısıyla aynı gösterge değildir. Varsayımsal bir ülkede toplam nüfus daha hızlı azalırken kent nüfusu da azalabilir, fakat kentsel pay yükselebilir. Tersi durumda kent nüfusu artmasına rağmen kır nüfusu daha hızlı artıyorsa oran düşebilir. Ayrıca kentin idari sınırının genişletilmesi, fiziksel göç gerçekleşmeden istatistikte kent nüfusunu artırabilir. Ülkeler arasında karşılaştırma yapılırken kent tanımlarının aynı olmadığı unutulmamalıdır. Sorulardaki tabloyu yorumlarken önce mutlak miktar, ardından pay ve değişim hızı ayrı hesaplanır. Nüfusun mekânsal dağılımı hakkında tek bir yüzde, göçün yönünü ve büyüklüğünü her zaman tek başına belirlemez.",
      "source": "https://www.worldbank.org/en/topic/urbandevelopment/publication/demographic-trends-and-urbanization",
      "level": "Orta-zor",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-cografya-t04-q2",
    "course": "Coğrafya",
    "topic": "Kent nüfusunda sayı ve pay",
    "text": "Bir yerleşmenin idari olarak kent sınırına katılmasıyla kentsel nüfus artmışsa bu artışın tamamı göç olarak yorumlanamaz.",
    "blank": "göç olarak yorumlanamaz",
    "wrong": [
      "kesin olarak iç göçtür",
      "yalnız doğumların artışıdır",
      "zorunlu dış göç sonucudur"
    ],
    "explanation": "Sınıflandırma değişimi, kişiler yer değiştirmeden istatistikte kentsel nüfusu artırabilir.",
    "source": "https://www.worldbank.org/en/topic/urbandevelopment/publication/demographic-trends-and-urbanization",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-04",
      "title": "Kent nüfusunda sayı ve pay / Yer altı suyu ve akarsu etkileşimi"
    },
    "lessonTitle": "Kent nüfusunda sayı ve pay / Yer altı suyu ve akarsu etkileşimi",
    "feedGroupKey": "v56-cografya-konu-07",
    "feedHidden": true
  },
  {
    "key": "v56-cografya-t04-q3",
    "course": "Coğrafya",
    "topic": "Kent nüfusunda sayı ve pay",
    "text": "İki ülkenin kentleşme oranını karşılaştırmadan önce kentsel alan tanımlarını incelemek gerekir.",
    "blank": "kentsel alan tanımlarını",
    "wrong": [
      "yalnız başkent nüfuslarını",
      "yalnız kent sayısını",
      "yalnız toplam yüz ölçümünü"
    ],
    "explanation": "Ülkelerin kent sayma ölçütleri farklıysa aynı oran farklı yerleşme yapılarını temsil edebilir.",
    "source": "https://www.worldbank.org/en/topic/urbandevelopment/publication/demographic-trends-and-urbanization",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-04",
      "title": "Kent nüfusunda sayı ve pay / Yer altı suyu ve akarsu etkileşimi"
    },
    "lessonTitle": "Kent nüfusunda sayı ve pay / Yer altı suyu ve akarsu etkileşimi",
    "feedGroupKey": "v56-cografya-konu-07",
    "feedHidden": true
  },
  {
    "key": "v56-cografya-t04-q4",
    "course": "Coğrafya",
    "topic": "Yer altı suyu ve akarsu etkileşimi",
    "text": "Akarsuya su sağlayan bir akiferde yoğun kuyu çekimi yapılırsa akarsuya yer altı suyu katkısının azalması mümkündür.",
    "blank": "azalması mümkündür",
    "wrong": [
      "her koşulda aynı kalması zorunludur",
      "mutlaka artması beklenir",
      "çekim miktarından bağımsız olması gerekir"
    ],
    "explanation": "Yer altı suyu ve akarsu bağlantılıysa çekim taban akımını etkileyebilir.",
    "source": "https://www.usgs.gov/publications/understanding-and-managing-effects-groundwater-pumping-streamflow",
    "language": "tr",
    "level": "Orta",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-04",
      "title": "Kent nüfusunda sayı ve pay / Yer altı suyu ve akarsu etkileşimi"
    },
    "lessonTitle": "Kent nüfusunda sayı ve pay / Yer altı suyu ve akarsu etkileşimi",
    "feedGroupKey": "v56-cografya-konu-08",
    "feedHidden": false,
    "feedCard": {
      "title": "Kuyu çekimi yalnız kuyuyu etkilemez",
      "text": "Yer altı suyu ile yüzey suyu çoğu havzada birbirinden bütünüyle kopuk değildir. Yer altından akarsuya doğru akış, yağışsız dönemlerde akarsuyun taban akımını besleyebilir. Akarsuya bağlı bir akiferden yoğun su çekimi, bu katkıyı azaltabilir; bazı koşullarda akarsudan akifere doğru sızmayı da artırabilir. Bu nedenle kuyunun kıyıdan uzakta olması, etkisinin kesin olarak sıfır olduğu anlamına gelmez. Etkinin büyüklüğü ve ortaya çıkma süresi geçirgenlik, uzaklık, bağlantı ve çekim miktarına bağlıdır. Bir soruda neden-sonuç kurulurken akiferin akarsuyla bağlantılı olduğu koşulu önemlidir. Yağış aynı kalırken debinin azalmasını değerlendirirken insanın yer altı suyu kullanımını da hesaba katmak gerekir.",
      "source": "https://www.usgs.gov/publications/understanding-and-managing-effects-groundwater-pumping-streamflow",
      "level": "Orta",
      "exams": [
        "TYT",
        "AYT",
        "KPSS"
      ]
    }
  },
  {
    "key": "v56-cografya-t04-q5",
    "course": "Coğrafya",
    "topic": "Yer altı suyu ve akarsu etkileşimi",
    "text": "Bir kuyunun akarsu üzerindeki etkisini değerlendirirken hidrolik ilişkinin niteliğini belirlemek için akiferin bağlantısı ve geçirgenliğine bakılmalıdır.",
    "blank": "akiferin bağlantısı ve geçirgenliğine",
    "wrong": [
      "yalnız yüzeydeki akarsu uzunluğuna",
      "yalnız haritadaki kuyu-akarsu mesafesine",
      "yalnız o gün ölçülen yağış miktarına"
    ],
    "explanation": "Etkinin büyüklüğü ve gecikmesi hidrojeolojik bağlantıya, özelliklere ve çekim koşullarına bağlıdır.",
    "source": "https://www.usgs.gov/publications/understanding-and-managing-effects-groundwater-pumping-streamflow",
    "language": "tr",
    "level": "Zor",
    "exams": [
      "TYT",
      "AYT",
      "KPSS"
    ],
    "expansionUnit": {
      "id": "v56-cografya-04",
      "title": "Kent nüfusunda sayı ve pay / Yer altı suyu ve akarsu etkileşimi"
    },
    "lessonTitle": "Kent nüfusunda sayı ve pay / Yer altı suyu ve akarsu etkileşimi",
    "feedGroupKey": "v56-cografya-konu-08",
    "feedHidden": true
  },
  {
    "key": "v56-psikoloji-t01-q1",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Fark eşiğinde mutlak miktar yerine oran",
    "text": "Aynı deney koşullarında fark eşiği 200 gramlık yükte 8 gramsa Weber oranı 0,04 olarak hesaplanır.",
    "blank": "0,04",
    "wrong": [
      "0,4",
      "4",
      "25"
    ],
    "explanation": "Fark eşiği başlangıç şiddetine bölünür: 8/200=0,04.",
    "source": "https://openstax.org/books/psychology-2e/pages/5-1-sensation-versus-perception",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-01",
      "title": "Duyusal veriden algısal yoruma"
    },
    "lessonTitle": "Duyusal veriden algısal yoruma",
    "feedGroupKey": "v56-psikoloji-weber-orani",
    "feedHidden": false,
    "acceptedAnswers": [
      "0.04",
      "%4"
    ],
    "feedCard": {
      "title": "Fark eşiğinde mutlak miktar yerine oran",
      "text": "İki uyaranın farklı algılanması yalnız aradaki mutlak artışa bağlı değildir. Weber yaklaşımında fark eşiğinin başlangıç şiddetine oranı, belirli koşullarda yaklaşık sabittir. Bu nedenle hafif bir yüke eklenen küçük ağırlık fark edilirken aynı artış ağır bir yükte fark edilmeyebilir. Oran bir modeldir; bütün duyular ve şiddet aralıkları için değişmez yasa gibi kullanılmaz. Mutlak eşik ise bir uyaranı fark etme sınırını araştırır. Soruda önce aynı kişinin, aynı duyu alanının ve karşılaştırılabilir koşulların verilip verilmediğini kontrol et.",
      "source": "https://openstax.org/books/psychology-2e/pages/5-1-sensation-versus-perception",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-psikoloji-t01-q2",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Fark eşiğinde mutlak miktar yerine oran",
    "text": "Weber oranı sabit kabul edilen bir deneyde başlangıç yükü 500 gramdan 1000 grama çıktığında gerekli fark miktarı iki katına çıkar.",
    "blank": "iki katına",
    "wrong": [
      "yarısına",
      "dört katına",
      "dörtte birine"
    ],
    "explanation": "ΔI/I sabitse I iki katına çıkınca ΔI da iki katına çıkar.",
    "source": "https://openstax.org/books/psychology-2e/pages/5-1-sensation-versus-perception",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-01",
      "title": "Duyusal veriden algısal yoruma"
    },
    "lessonTitle": "Duyusal veriden algısal yoruma",
    "feedGroupKey": "v56-psikoloji-weber-orani",
    "feedHidden": true,
    "acceptedAnswers": [
      "2 katına"
    ]
  },
  {
    "key": "v56-psikoloji-t01-q3",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Fark eşiğinde mutlak miktar yerine oran",
    "text": "Bir araştırmacının aynı 2 gram artışın her başlangıç ağırlığında aynı kolaylıkta fark edileceğini savunması, fark eşiğinin göreli yapısını göz ardı eder.",
    "blank": "göreli",
    "wrong": [
      "mutlak",
      "sabit miktarlı",
      "başlangıç yoğunluğundan bağımsız"
    ],
    "explanation": "Sabit fiziksel artışın başlangıç uyaranına oranı, başlangıç büyüdükçe azalır.",
    "source": "https://openstax.org/books/psychology-2e/pages/5-1-sensation-versus-perception",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-01",
      "title": "Duyusal veriden algısal yoruma"
    },
    "lessonTitle": "Duyusal veriden algısal yoruma",
    "feedGroupKey": "v56-psikoloji-weber-orani",
    "feedHidden": true
  },
  {
    "key": "v56-psikoloji-t01-q4",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Belirsiz uyaranı bağlam içinde yorumlamak",
    "text": "Aynı belirsiz şekil sözcükler arasında harf, sayı dizisinde rakam okunuyorsa değişen etken bağlamdır.",
    "blank": "bağlamdır",
    "wrong": [
      "uyaranın fiziksel biçimidir",
      "uyaranın şiddetidir",
      "şeklin retina üzerindeki boyutudur"
    ],
    "explanation": "Fiziksel şekil sabitken çevresindeki anlam örgüsü yorumlamayı değiştirmiştir.",
    "source": "https://openstax.org/books/psychology-2e/pages/5-1-sensation-versus-perception",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-01",
      "title": "Duyusal veriden algısal yoruma"
    },
    "lessonTitle": "Duyusal veriden algısal yoruma",
    "feedGroupKey": "v56-psikoloji-algisal-beklenti",
    "feedHidden": false,
    "feedCard": {
      "title": "Belirsiz uyaranı bağlam içinde yorumlamak",
      "text": "Algı, duyusal parçaların pasif toplamı değildir; bağlam ve beklenti de yorumlamaya katılır. Harflere benzeyen belirsiz bir işaretin sözcük içinde harf, sayılar arasında rakam gibi okunması yukarıdan aşağıya işlemlemeye örnektir. Buna karşılık ani ve güçlü bir sesin dikkati çekmesinde uyaranın fiziksel özellikleri öne çıkar. Beklentinin etkili olması dış dünyada hiç uyaran olmadığı anlamına gelmez. Deneylerde uyaranı sabit tutup bağlamı değiştirmek, yorum farkını fiziksel farktan ayırmaya yardım eder.",
      "source": "https://openstax.org/books/psychology-2e/pages/5-1-sensation-versus-perception",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-psikoloji-t01-q5",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Belirsiz uyaranı bağlam içinde yorumlamak",
    "text": "Bir şeklin fiziksel özellikleri değiştirilmeden yalnız önceki bilgiyle farklı yorumlanması, yukarıdan aşağıya işlemlemeyi destekler.",
    "blank": "yukarıdan aşağıya",
    "wrong": [
      "aşağıdan yukarıya",
      "yalnız uyaran kaynaklı",
      "yalnız duyusal veriye dayalı"
    ],
    "explanation": "Önceki bilgi ve beklenti duyusal bilginin yorumlanmasına yön vermektedir.",
    "source": "https://openstax.org/books/psychology-2e/pages/5-1-sensation-versus-perception",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-01",
      "title": "Duyusal veriden algısal yoruma"
    },
    "lessonTitle": "Duyusal veriden algısal yoruma",
    "feedGroupKey": "v56-psikoloji-algisal-beklenti",
    "feedHidden": true
  },
  {
    "key": "v56-psikoloji-t02-q1",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Seyirci etkisi neden her görevde aynı değildir?",
    "text": "Seyirci önünde iyi öğrenilmiş işin kolaylaşması, yeni ve güç işin zorlaşabilmesi, sosyal kolaylaştırmanın koşula bağlı olduğunu gösterir.",
    "blank": "koşula bağlı",
    "wrong": [
      "her görevde yararlı",
      "yalnız grup kaytarmasına bağlı",
      "görev ustalığından bağımsız"
    ],
    "explanation": "Sosyal kolaylaştırmada baskın tepkinin uygunluğu, görevin öğrenilmişliğine bağlıdır.",
    "source": "https://openstax.org/books/psychology-2e/pages/12-4-conformity-compliance-and-obedience",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-02",
      "title": "Sosyal ortam ve bireysel çaba"
    },
    "lessonTitle": "Sosyal ortam ve bireysel çaba",
    "feedGroupKey": "v56-psikoloji-sosyal-kolaylastirma",
    "feedHidden": false,
    "feedCard": {
      "title": "Seyirci etkisi neden her görevde aynı değildir?",
      "text": "Başkalarının bulunması performansı her zaman yükseltmez. İyi öğrenilmiş ve basit görevlerde baskın tepkinin kolaylaşması başarıyı artırabilir; yeni veya karmaşık görevlerde aynı uyarılmışlık hatayı çoğaltabilir. Bu ayrım, seyirci karşısında başarılı olunan bir işten bütün işlere genelleme yapmayı engeller. Sosyal kolaylaştırmayı açıklarken görevin güçlüğünü ve kişinin hazırlığını birlikte değerlendir. Grup içinde sorumluluğun dağılmasıyla çabanın azalması ise farklı bir süreçtir; salt birlikte bulunma ile ortak ürün çıkarma aynı deney düzeni değildir.",
      "source": "https://openstax.org/books/psychology-2e/pages/12-4-conformity-compliance-and-obedience",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-psikoloji-t02-q2",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Seyirci etkisi neden her görevde aynı değildir?",
    "text": "Seyircinin yalnız varlığını araştıran deneyde solo ve seyircili koşullarda parça güçlüğünün aynı tutulması, görev güçlüğünün karıştırıcı etkisini azaltır.",
    "blank": "karıştırıcı",
    "wrong": [
      "bağımlı değişken",
      "aracı değişken",
      "rastgele ölçüm hatası"
    ],
    "explanation": "Parça da değişirse performans farkı seyirciyle güçlüğe ayrı ayrı bağlanamaz.",
    "source": "https://openstax.org/books/psychology-2e/pages/12-4-conformity-compliance-and-obedience",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-02",
      "title": "Sosyal ortam ve bireysel çaba"
    },
    "lessonTitle": "Sosyal ortam ve bireysel çaba",
    "feedGroupKey": "v56-psikoloji-sosyal-kolaylastirma",
    "feedHidden": true
  },
  {
    "key": "v56-psikoloji-t02-q3",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Seyirci etkisi neden her görevde aynı değildir?",
    "text": "İyi öğrenilmiş işteki seyirci avantajından yola çıkarak yeni ve karmaşık işlerde de kesin artış beklemek, koşula bağlı bir etkiyi genellemektir.",
    "blank": "genellemektir",
    "wrong": [
      "koşullarını daraltmaktır",
      "karşı örnekle çürütmektir",
      "bağımsız değişkeni sabitlemektir"
    ],
    "explanation": "Etki görev türüne göre değişebilir; tek koşuldaki bulgu bütün koşulları garanti etmez.",
    "source": "https://openstax.org/books/psychology-2e/pages/12-4-conformity-compliance-and-obedience",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-02",
      "title": "Sosyal ortam ve bireysel çaba"
    },
    "lessonTitle": "Sosyal ortam ve bireysel çaba",
    "feedGroupKey": "v56-psikoloji-sosyal-kolaylastirma",
    "feedHidden": true
  },
  {
    "key": "v56-psikoloji-t02-q4",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Ortak üründe bireysel katkının görünürlüğü",
    "text": "Kişisel katkının ölçülemediği grup görevinde bazı üyelerin solo koşula göre daha az çaba göstermesi sosyal kaytarma örneğidir.",
    "blank": "sosyal kaytarma",
    "wrong": [
      "grup kutuplaşması",
      "sosyal kolaylaştırma",
      "bilgisel uyma"
    ],
    "explanation": "Burada ortak çalışmada bireysel çabanın azalması söz konusudur.",
    "source": "https://openstax.org/books/psychology-2e/pages/12-4-conformity-compliance-and-obedience",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-02",
      "title": "Sosyal ortam ve bireysel çaba"
    },
    "lessonTitle": "Sosyal ortam ve bireysel çaba",
    "feedGroupKey": "v56-psikoloji-sosyal-kaytarma",
    "feedHidden": false,
    "feedCard": {
      "title": "Ortak üründe bireysel katkının görünürlüğü",
      "text": "Bir grubun toplam çıktısı yüksek olsa bile her üye tek başına çalıştığı kadar çaba harcamıyor olabilir. Bireysel katkının ayırt edilmediği ortak işlerde görülen çaba azalması sosyal kaytarma olarak incelenir. Bu olgu bütün grupların verimsiz olduğunu söylemez. Katkının görünür olması, görevin anlamlı bulunması ve ortak amacın benimsenmesi koşulları değiştirebilir. Toplam puanı kişi sayısına bölmek tek başına hangi üyenin ne yaptığını göstermez; bireysel ölçüm ve karşılaştırma koşulları gerekir.",
      "source": "https://openstax.org/books/psychology-2e/pages/12-4-conformity-compliance-and-obedience",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-psikoloji-t02-q5",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Ortak üründe bireysel katkının görünürlüğü",
    "text": "Bir grup projesinde her üyenin katkısını görünür kılan kayıtlar eklemek, sosyal kaytarmayı azaltmak için bireysel sorumluluğu artırır.",
    "blank": "bireysel sorumluluğu",
    "wrong": [
      "katkıların anonimleşmesini",
      "sorumluluğun dağılmasını",
      "kişisel çabanın belirsizliğini"
    ],
    "explanation": "Katkının ayırt edilebilmesi, çabanın grup çıktısı içinde anonim kalmasını azaltır.",
    "source": "https://openstax.org/books/psychology-2e/pages/12-4-conformity-compliance-and-obedience",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-02",
      "title": "Sosyal ortam ve bireysel çaba"
    },
    "lessonTitle": "Sosyal ortam ve bireysel çaba",
    "feedGroupKey": "v56-psikoloji-sosyal-kaytarma",
    "feedHidden": true
  },
  {
    "key": "v56-psikoloji-t03-q1",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Gruba uyarken amaç kabul görmek mi, doğruyu bulmak mı?",
    "text": "Cevabından emin bir öğrencinin alay edilmemek için grubun yanlış cevabını açıkça söylemesi normatif etkiyle açıklanır.",
    "blank": "normatif",
    "wrong": [
      "bilgisel",
      "azınlık",
      "kanıt temelli"
    ],
    "explanation": "Kişi doğruluk değerlendirmesini değil grubun kabulünü gözetmektedir.",
    "source": "https://openstax.org/books/psychology-2e/pages/12-4-conformity-compliance-and-obedience",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-03",
      "title": "Tutum, grup ve sosyal bilgi"
    },
    "lessonTitle": "Tutum, grup ve sosyal bilgi",
    "feedGroupKey": "v56-psikoloji-normatif-bilgisel",
    "feedHidden": false,
    "feedCard": {
      "title": "Gruba uyarken amaç kabul görmek mi, doğruyu bulmak mı?",
      "text": "Uyma davranışının ardında farklı nedenler bulunabilir. Kişi dışlanmamak için açıkça katılıyor ama özel görüşünü koruyorsa normatif etki öne çıkar. Belirsiz bir durumda grubun daha bilgili olduğunu düşünerek yargısını değiştirmesinde bilgisel etki ağır basar. Aynı görünen davranıştan tek başına hangi sürecin işlediği çıkarılamaz; gerekçe ve özel tutum da incelenir. Grup görüşünün yaygın olması doğruluğunu kanıtlamaz. Sınav senaryolarında kişinin bilmediğini mi düşündüğüne, yoksa kabul görmeyi mi istediğine bak.",
      "source": "https://openstax.org/books/psychology-2e/pages/12-4-conformity-compliance-and-obedience",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-psikoloji-t03-q2",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Gruba uyarken amaç kabul görmek mi, doğruyu bulmak mı?",
    "text": "Belirsiz bir rotada deneyimli yürüyüşçülerin işaretini doğru bilgi sayarak yön değiştirmek bilgisel etkiye örnektir.",
    "blank": "bilgisel",
    "wrong": [
      "normatif",
      "itaate dayalı",
      "klasik koşullanmaya dayalı"
    ],
    "explanation": "Başkalarının yargısı bilgi kaynağı olarak kullanılmaktadır.",
    "source": "https://openstax.org/books/psychology-2e/pages/12-4-conformity-compliance-and-obedience",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-03",
      "title": "Tutum, grup ve sosyal bilgi"
    },
    "lessonTitle": "Tutum, grup ve sosyal bilgi",
    "feedGroupKey": "v56-psikoloji-normatif-bilgisel",
    "feedHidden": true
  },
  {
    "key": "v56-psikoloji-t03-q3",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Gruba uyarken amaç kabul görmek mi, doğruyu bulmak mı?",
    "text": "Normatif ve bilgisel etkiyi ayırmak isteyen araştırmacı, yalnız açık cevabı değil kişinin gerekçesini ve özel yargısını da incelemelidir.",
    "blank": "özel yargısını",
    "wrong": [
      "algısal fark eşiğini",
      "motor tepki süresini",
      "duyusal uyum düzeyini"
    ],
    "explanation": "Aynı açık uyma, farklı güdüler ve farklı içsel kabulle ortaya çıkabilir.",
    "source": "https://openstax.org/books/psychology-2e/pages/12-4-conformity-compliance-and-obedience",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-03",
      "title": "Tutum, grup ve sosyal bilgi"
    },
    "lessonTitle": "Tutum, grup ve sosyal bilgi",
    "feedGroupKey": "v56-psikoloji-normatif-bilgisel",
    "feedHidden": true
  },
  {
    "key": "v56-psikoloji-t03-q4",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Tutum ile davranış çatışınca",
    "text": "İsrafı eleştiren kişinin gereksiz alışverişini savunmak için tutumunu esnetmesi bilişsel çelişkiyi azaltma girişimidir.",
    "blank": "bilişsel çelişkiyi",
    "wrong": [
      "grup kutuplaşmasını",
      "koşullu uyaran tepkisini",
      "duyusal uyumu"
    ],
    "explanation": "Tutum ve seçilmiş davranış arasındaki uyumsuzluk yeniden gerekçelendirilmektedir.",
    "source": "https://openstax.org/books/psychology-2e/pages/12-3-attitudes-and-persuasion",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-03",
      "title": "Tutum, grup ve sosyal bilgi"
    },
    "lessonTitle": "Tutum, grup ve sosyal bilgi",
    "feedGroupKey": "v56-psikoloji-bilissel-celiski",
    "feedHidden": false,
    "feedCard": {
      "title": "Tutum ile davranış çatışınca",
      "text": "Kişinin önem verdiği tutumuyla kendi seçtiği davranışın uyuşmaması rahatsızlık yaratabilir. Bilişsel çelişki yaklaşımı, bu tutarsızlığı azaltmak için tutumun, davranışın veya gerekçelerin değiştirilebildiğini açıklar. Her fikir değişikliği bu süreçten kaynaklanmaz; yeni kanıtla öğrenme de mümkündür. Güçlü dış baskı ya da açık ödül, davranış için dışsal gerekçe sağlayabilir. Senaryoyu değerlendirirken kişinin özgür seçimini, tutumun önemini ve hangi gerekçenin değiştiğini birlikte incelemek gerekir.",
      "source": "https://openstax.org/books/psychology-2e/pages/12-3-attitudes-and-persuasion",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-psikoloji-t03-q5",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Tutum ile davranış çatışınca",
    "text": "Birinin yeni ve güvenilir kanıt üzerine görüş değiştirmesini tek başına çelişki azaltma saymak için kanıt yetersizdir.",
    "blank": "yetersizdir",
    "wrong": [
      "yeterlidir",
      "kesindir",
      "gereksizdir"
    ],
    "explanation": "Görüş değişimi öğrenme de olabilir; önceki tutum-davranış çatışması gösterilmemiştir.",
    "source": "https://openstax.org/books/psychology-2e/pages/12-3-attitudes-and-persuasion",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-03",
      "title": "Tutum, grup ve sosyal bilgi"
    },
    "lessonTitle": "Tutum, grup ve sosyal bilgi",
    "feedGroupKey": "v56-psikoloji-bilissel-celiski",
    "feedHidden": true
  },
  {
    "key": "v56-psikoloji-t04-q1",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Yaş farkı ile kuşak farkını ayırmak",
    "text": "Aynı kişilerin beş yıl boyunca yılda bir ölçüldüğü çalışma boylamsal tasarımdır.",
    "blank": "boylamsal",
    "wrong": [
      "kesitsel",
      "bağımsız gruplu tek ölçümlü",
      "tek zamanlı karşılaştırmalı"
    ],
    "explanation": "Aynı bireylerdeki zaman içi değişim izlenmektedir.",
    "source": "https://openstax.org/books/psychology-2e/pages/2-2-approaches-to-research",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-04",
      "title": "Zaman içinde insan araştırmaları"
    },
    "lessonTitle": "Zaman içinde insan araştırmaları",
    "feedGroupKey": "v56-psikoloji-boylamsal-kesitsel",
    "feedHidden": false,
    "feedCard": {
      "title": "Yaş farkı ile kuşak farkını ayırmak",
      "text": "Kesitsel araştırma farklı yaş gruplarını aynı zamanda karşılaştırır; yaşla birlikte kuşakların farklı eğitim ve deneyimleri de karşılaştırmaya karışabilir. Boylamsal araştırma aynı kişileri zaman içinde izler; bireysel değişimi gösterirken katılımcı kaybı ve tekrar ölçüm etkileriyle karşılaşabilir. Bu tasarımların biri her koşulda üstün değildir. Araştırma sorusu, süre ve örneklem kaybı birlikte değerlendirilir. Aynı yıl ölçülen iki yaş grubunun farkı, tek bir kişinin yıllar içinde ne kadar değişeceğini doğrudan kanıtlamaz.",
      "source": "https://openstax.org/books/psychology-2e/pages/2-2-approaches-to-research",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-psikoloji-t04-q2",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Yaş farkı ile kuşak farkını ayırmak",
    "text": "Aynı yıl ölçülen genç ve yaşlı grupların eğitim geçmişleri de farklıysa, yaş etkisiyle kuşak etkisi karışabilir.",
    "blank": "kuşak etkisi",
    "wrong": [
      "sabit ölçüm hatası",
      "duyusal alışma",
      "rastgele atama"
    ],
    "explanation": "Gruplar yalnız yaş bakımından değil yetiştikleri tarihsel koşullar bakımından da ayrılır.",
    "source": "https://openstax.org/books/psychology-2e/pages/2-2-approaches-to-research",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-04",
      "title": "Zaman içinde insan araştırmaları"
    },
    "lessonTitle": "Zaman içinde insan araştırmaları",
    "feedGroupKey": "v56-psikoloji-boylamsal-kesitsel",
    "feedHidden": true
  },
  {
    "key": "v56-psikoloji-t04-q3",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Yaş farkı ile kuşak farkını ayırmak",
    "text": "Boylamsal çalışmadan düşük puanlı katılımcılar daha çok ayrılırsa kalan grubun ortalaması, gerçek bireysel gelişim olmadan da yükselebilir.",
    "blank": "yükselebilir",
    "wrong": [
      "zorunlu olarak düşer",
      "zorunlu olarak sabit kalır",
      "yalnız gerçek bireysel gelişimle artar"
    ],
    "explanation": "Seçici katılımcı kaybı grubun bileşimini değiştirip gelişim görünümü oluşturabilir.",
    "source": "https://openstax.org/books/psychology-2e/pages/2-2-approaches-to-research",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-04",
      "title": "Zaman içinde insan araştırmaları"
    },
    "lessonTitle": "Zaman içinde insan araştırmaları",
    "feedGroupKey": "v56-psikoloji-boylamsal-kesitsel",
    "feedHidden": true
  },
  {
    "key": "v56-psikoloji-t04-q4",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Gözlem yapılan ortam davranışı değiştirebilir",
    "text": "Öğrenciler araştırmacı sınıfa girdiğinde olağandan sessizleşiyorsa ölçülen davranışta gözleniyor olmanın etkisi bulunabilir.",
    "blank": "gözleniyor olmanın",
    "wrong": [
      "bağımsız örneklemenin",
      "bellekler arası aktarımın",
      "algısal değişmezliğin"
    ],
    "explanation": "Araştırma koşulunun kendisi davranışı gündelik örüntüden uzaklaştırabilir.",
    "source": "https://openstax.org/books/psychology-2e/pages/2-2-approaches-to-research",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-04",
      "title": "Zaman içinde insan araştırmaları"
    },
    "lessonTitle": "Zaman içinde insan araştırmaları",
    "feedGroupKey": "v56-psikoloji-gozlemci-etkisi",
    "feedHidden": false,
    "feedCard": {
      "title": "Gözlem yapılan ortam davranışı değiştirebilir",
      "text": "Doğal gözlem gerçek yaşam bağlamına yaklaşır; yine de kişilerin izlendiklerini bilmesi davranışlarını değiştirebilir. Kontrollü ortam ölçümü kolaylaştırırken gündelik koşulları temsil etme gücünü sınırlayabilir. İki yaklaşımın bulguları araştırma sorusuna göre birlikte değerlendirilebilir. Gözlemci etkisini azaltmak, katılımcının haklarını yok saymayı haklı çıkarmaz; etik onay ve uygun bilgilendirme gereklidir. Yalnız bir sınıf ya da tek bir gün gözlenmişse sonuçların bütün öğrencilere ve zamanlara genellenmesi ayrıca gerekçelendirilmelidir.",
      "source": "https://openstax.org/books/psychology-2e/pages/2-2-approaches-to-research",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-psikoloji-t04-q5",
    "course": "Psikoloji",
    "author": "lessogro",
    "topic": "Gözlem yapılan ortam davranışı değiştirebilir",
    "text": "Gözlemci etkisini azaltma amacı, katılımcıların etik haklarını ortadan kaldırmaz.",
    "blank": "ortadan kaldırmaz",
    "wrong": [
      "araştırmacının tercihine bırakır",
      "kendiliğinden askıya alır",
      "yalnız yazılı ankette geçerli kılar"
    ],
    "explanation": "Araştırma tasarımı mahremiyet, bilgilendirme ve etik değerlendirmeyle uyumlu olmalıdır.",
    "source": "https://openstax.org/books/psychology-2e/pages/2-2-approaches-to-research",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-psikoloji-04",
      "title": "Zaman içinde insan araştırmaları"
    },
    "lessonTitle": "Zaman içinde insan araştırmaları",
    "feedGroupKey": "v56-psikoloji-gozlemci-etkisi",
    "feedHidden": true
  },
  {
    "key": "v56-muzecilik-t01-q1",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Bağıl nemi sıcaklıktan ayrı okumamak",
    "text": "Su buharı miktarı değişmeyen kapalı bir hacimde sıcaklığın yükselmesi bağıl nemi düşürebilir.",
    "blank": "düşürebilir",
    "wrong": [
      "zorunlu olarak sabit tutar",
      "zorunlu olarak artırır",
      "anında yüzde yüze çıkarır"
    ],
    "explanation": "Doygunluk kapasitesi sıcaklıkla değişir; aynı su miktarının göreli oranı azalabilir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/humidity.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-01",
      "title": "Koleksiyon ikliminin veriye dayalı okunması"
    },
    "lessonTitle": "Koleksiyon ikliminin veriye dayalı okunması",
    "feedGroupKey": "v56-muzecilik-bagil-nem-sicaklik",
    "feedHidden": false,
    "feedCard": {
      "title": "Bağıl nemi sıcaklıktan ayrı okumamak",
      "text": "Bağıl nem, havadaki su buharının belirli sıcaklıkta doygunluğa göre durumunu ifade eder. Kapalı bir hacimde su miktarı değişmeden sıcaklık yükselirse bağıl nem düşebilir; sıcaklık düştüğünde ise artabilir. Dolayısıyla tek bir yüzdeyi sıcaklık ve süre bilgisi olmadan güvenli ilan etmek doğru değildir. Malzemenin duyarlılığı ve önceki iklimi de önem taşır. Müzede farklı raf ve duvar yakınlarında mikroiklimler oluşabileceği için tek sensörün bütün depoyu temsil ettiği varsayılmamalıdır.",
      "source": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/humidity.html",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-muzecilik-t01-q2",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Bağıl nemi sıcaklıktan ayrı okumamak",
    "text": "Depo ortasında güvenli görünen nem değerine rağmen soğuk dış duvar yakınında farklı koşullar ölçülmesi, mekân içindeki mikroiklimi ayrıca izlemek gerektiğini gösterir.",
    "blank": "mikroiklimi",
    "wrong": [
      "değişmez tek bir nem düzeyini",
      "nemden bağımsız sıcaklığı",
      "her eser için aynı güvenli aralığı"
    ],
    "explanation": "Tek bir orta nokta ölçümü duvar yakınındaki yerel koşulları açıklamaz; konuma göre değişen sıcaklık ve bağıl nem ayrıca izlenir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/humidity.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-01",
      "title": "Koleksiyon ikliminin veriye dayalı okunması"
    },
    "lessonTitle": "Koleksiyon ikliminin veriye dayalı okunması",
    "feedGroupKey": "v56-muzecilik-bagil-nem-sicaklik",
    "feedHidden": true
  },
  {
    "key": "v56-muzecilik-t01-q3",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Bağıl nemi sıcaklıktan ayrı okumamak",
    "text": "Aynı bağıl nem yüzdesinde farklı malzemelerin farklı hasar riski taşıyabilmesi, koruma kararında malzeme duyarlılığını dikkate almayı gerektirir.",
    "blank": "malzeme duyarlılığını",
    "wrong": [
      "bütün malzemelerin eşit tepki verdiğini",
      "bağıl nemin mutlak su miktarıyla aynı olduğunu",
      "her eserin tek bir evrensel aralık istediğini"
    ],
    "explanation": "İklim riski malzeme, maruz kalma süresi ve geçmiş koşullarla birlikte değerlendirilir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/humidity.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-01",
      "title": "Koleksiyon ikliminin veriye dayalı okunması"
    },
    "lessonTitle": "Koleksiyon ikliminin veriye dayalı okunması",
    "feedGroupKey": "v56-muzecilik-bagil-nem-sicaklik",
    "feedHidden": true
  },
  {
    "key": "v56-muzecilik-t01-q4",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Soğuk depodan çıkarılan nesnede yoğuşma riski",
    "text": "Soğuk depodan çıkan kapalı film paketini sıcak ve nemli odada hemen açmak yoğuşma riskini artırabilir.",
    "blank": "yoğuşma",
    "wrong": [
      "ışık kaynaklı solma",
      "kalıcı mekanik titreşim",
      "böcek etkinliğinin zorunlu artışı"
    ],
    "explanation": "Soğuk yüzey, odadaki su buharının sıvılaşmasına uygun koşul oluşturabilir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/technical-bulletins/care-plastic-negative.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-01",
      "title": "Koleksiyon ikliminin veriye dayalı okunması"
    },
    "lessonTitle": "Koleksiyon ikliminin veriye dayalı okunması",
    "feedGroupKey": "v56-muzecilik-soguk-depo-gecis",
    "feedHidden": false,
    "feedCard": {
      "title": "Soğuk depodan çıkarılan nesnede yoğuşma riski",
      "text": "Soğuk bir nesnenin sıcak ve nemli havayla hızla temas etmesi, yüzeyinde yoğuşmaya yol açabilir. Fotoğraf ve film gibi duyarlı malzemelerde koruyucu ambalajın açılma zamanı, yalnız odanın sıcaklığına bakılarak seçilmez; nesnenin de uyum sağlaması gerekir. Aklimatizasyon planı malzeme, paket ve sıcaklık farkına göre hazırlanır. Her koleksiyona uygulanacak tek bir bekleme süresi yoktur. Bu yüzden eğitim senaryolarında doğru karar bir saat ezberlemek değil, nemli hava temasını ve yüzey sıcaklığını birlikte yönetmektir.",
      "source": "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/technical-bulletins/care-plastic-negative.html",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-muzecilik-t01-q5",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Soğuk depodan çıkarılan nesnede yoğuşma riski",
    "text": "Bütün eserler için malzeme ve paket farkını gözetmeden aynı bekleme süresini zorunlu saymak doğru değildir.",
    "blank": "doğru değildir",
    "wrong": [
      "her durumda doğrudur",
      "paket geçirgenliğini kendiliğinden eşitler",
      "ısıl denge süresini değişmez kılar"
    ],
    "explanation": "Uyum süreci malzeme, ambalaj ve sıcaklık farkına göre değişir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/technical-bulletins/care-plastic-negative.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-01",
      "title": "Koleksiyon ikliminin veriye dayalı okunması"
    },
    "lessonTitle": "Koleksiyon ikliminin veriye dayalı okunması",
    "feedGroupKey": "v56-muzecilik-soguk-depo-gecis",
    "feedHidden": true
  },
  {
    "key": "v56-muzecilik-t02-q1",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Tekrarlanabilir ölçüm her zaman doğru ölçüm değildir",
    "text": "Bir nem sensörü referans yüzde 50 iken her seferinde yüzde 56 gösteriyorsa sistematik sapma vardır.",
    "blank": "sistematik sapma",
    "wrong": [
      "yalnız rastgele saçılma",
      "sıfır ölçüm belirsizliği",
      "referansla tam uyum"
    ],
    "explanation": "Tekrarlanan aynı yönlü fark, ölçümün tutarlı ama yanlış olabileceğini gösterir.",
    "source": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/humidity/video-monitoring-your-environment.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-02",
      "title": "Ölçüm ve sayısal koruma"
    },
    "lessonTitle": "Ölçüm ve sayısal koruma",
    "feedGroupKey": "v56-muzecilik-sensorde-kalibrasyon",
    "feedHidden": false,
    "feedCard": {
      "title": "Tekrarlanabilir ölçüm her zaman doğru ölçüm değildir",
      "text": "Bir sensörün her ölçümde aynı değeri göstermesi, gerçek değere yakın olduğunu kanıtlamaz. Kalibrasyon bilinen referansla sapmayı belirler; düzenli kayıt ise zaman içindeki dalgalanmayı görünür kılar. Bu iki işlev birbirinin yerine geçmez. Sensörün konumu, ölçüm aralığı ve bakım kaydı rapora eklenmelidir. Uzun süre yanlış yerde çalışan bir cihazın çok sayıdaki ölçümü, temsil sorununu çözmez. Müzecilikte veriye dayalı karar, sayı üretmek kadar bu sayıların hangi koşulda üretildiğini anlamayı da gerektirir.",
      "source": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/humidity/video-monitoring-your-environment.html",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-muzecilik-t02-q2",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Tekrarlanabilir ölçüm her zaman doğru ölçüm değildir",
    "text": "Her gün yalnız öğlen ölçüm almak, gece oluşan kısa nem sıçramalarını kaçırabilir.",
    "blank": "kaçırabilir",
    "wrong": [
      "mutlaka ortadan kaldırır",
      "gece değerlerini kendiliğinden düzeltir",
      "kesintisiz kayda eşdeğer gösterir"
    ],
    "explanation": "Örnekleme aralığı, izlenmek istenen değişimin zaman ölçeğine uygun olmalıdır.",
    "source": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/humidity/video-monitoring-your-environment.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-02",
      "title": "Ölçüm ve sayısal koruma"
    },
    "lessonTitle": "Ölçüm ve sayısal koruma",
    "feedGroupKey": "v56-muzecilik-sensorde-kalibrasyon",
    "feedHidden": true
  },
  {
    "key": "v56-muzecilik-t02-q3",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Tekrarlanabilir ölçüm her zaman doğru ölçüm değildir",
    "text": "Sensör sayısını artırıp hepsini aynı uygunsuz noktaya yerleştirmek, mekânsal temsil sorununu çözmez.",
    "blank": "mekânsal temsil",
    "wrong": [
      "yalnız zaman çözünürlüğü",
      "yalnız kayıt dosyası biçimi",
      "yalnız cihaz sayısı yetersizliği"
    ],
    "explanation": "Daha fazla aynı yer ölçümü, farklı bölümlerdeki mikroiklimler hakkında yeni bilgi sağlamaz.",
    "source": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/humidity/video-monitoring-your-environment.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-02",
      "title": "Ölçüm ve sayısal koruma"
    },
    "lessonTitle": "Ölçüm ve sayısal koruma",
    "feedGroupKey": "v56-muzecilik-sensorde-kalibrasyon",
    "feedHidden": true
  },
  {
    "key": "v56-muzecilik-t02-q4",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Dijital koleksiyonda dosyanın değiştiğini fark etmek",
    "text": "Güvenilir önceki kayıtla karşılaştırılan dosya özeti farklıysa bit düzeyinde değişiklik araştırılmalıdır.",
    "blank": "bit düzeyinde",
    "wrong": [
      "yalnız eser adlandırmasında",
      "yalnız lisans sahibinin kimliğinde",
      "yalnız katalogdaki yorumda"
    ],
    "explanation": "Checksum karşılaştırması dosyanın sayısal içeriğindeki değişimi belirlemeye yardımcı olur.",
    "source": "https://dpo.si.edu/blog/dpo-mass-digitization-smithsonian-imaging-workflow-part-2",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-02",
      "title": "Ölçüm ve sayısal koruma"
    },
    "lessonTitle": "Ölçüm ve sayısal koruma",
    "feedGroupKey": "v56-muzecilik-sayisal-butunluk",
    "feedHidden": false,
    "feedCard": {
      "title": "Dijital koleksiyonda dosyanın değiştiğini fark etmek",
      "text": "Dijital korumada dosyanın açılması tek başına bütünlüğün korunduğunu kanıtlamaz. İlk alınan güvenilir özet değeriyle sonraki hesaplamanın karşılaştırılması, bit düzeyindeki değişimleri fark etmeye yardım eder. Ancak özetin eşleşmesi içeriğin tarihsel olarak doğru tanımlandığını veya telif izninin bulunduğunu göstermez. Özgün dosya, türetilmiş görüntü ve üstveri arasındaki ilişki ayrıca tutulmalıdır. Bir düzenlemenin yeni sürümünü kaydetmek ile önceki ana dosyanın üzerine sessizce yazmak farklı koruma kararlarıdır.",
      "source": "https://dpo.si.edu/blog/dpo-mass-digitization-smithsonian-imaging-workflow-part-2",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-muzecilik-t02-q5",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Dijital koleksiyonda dosyanın değiştiğini fark etmek",
    "text": "Dosya özetinin eşleşmesi, görseli ticari kullanma izninin de bulunduğunu kanıtlamaz.",
    "blank": "kanıtlamaz",
    "wrong": [
      "zorunlu olarak kanıtlar",
      "kullanım iznini kendiliğinden devreder",
      "atıf şartını yerine getirir"
    ],
    "explanation": "Bütünlük denetimi telif veya eser sahipliği doğrulaması değildir.",
    "source": "https://dpo.si.edu/blog/dpo-mass-digitization-smithsonian-imaging-workflow-part-2",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-02",
      "title": "Ölçüm ve sayısal koruma"
    },
    "lessonTitle": "Ölçüm ve sayısal koruma",
    "feedGroupKey": "v56-muzecilik-sayisal-butunluk",
    "feedHidden": true
  },
  {
    "key": "v56-muzecilik-t03-q1",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Üç boyutlu modelin görmediği yüzeyler",
    "text": "Bir heykelin fotoğraflanmayan tabanının üç boyutlu modelde eksik olması, öncelikle veri kapsamı sınırlılığıdır.",
    "blank": "veri kapsamı",
    "wrong": [
      "özgün malzeme kaybı",
      "nesnenin fiziksel küçülmesi",
      "ölçeğin zorunlu değişmesi"
    ],
    "explanation": "Model, hiç gözlenmemiş yüzeyi kendiliğinden kanıtlayamaz.",
    "source": "https://dpo.si.edu/sites/default/files/resources/Smithsonian%20Institution%203D%20Metadata%20Model%20-%20Diagram%20v0.6.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-03",
      "title": "Belgelemenin gücü ve sınırları"
    },
    "lessonTitle": "Belgelemenin gücü ve sınırları",
    "feedGroupKey": "v56-muzecilik-fotogrametri-kor-nokta",
    "feedHidden": false,
    "feedCard": {
      "title": "Üç boyutlu modelin görmediği yüzeyler",
      "text": "Fotogrametri, farklı açılardan çekilmiş örtüşen görüntülerden üç boyutlu geometri hesaplanmasına dayanır. Fotoğraflanmayan bir yüzeyin modelde boş kalması, nesnede o bölümün bulunmadığını göstermez. Parlak, saydam veya tekdüze yüzeyler de eşleştirmeyi zorlaştırabilir. Ölçek bilgisi, çekim koşulları ve sonradan yapılan doldurma işlemleri belgelenmelidir. Görüntüden hesaplanan model ile ölçülmüş özgün yüzeyi ayırmak, sayısal kopyanın bilimsel kullanımını güçlendirir. Daha fazla poligon, tek başına daha yüksek tarihsel doğruluk anlamına gelmez.",
      "source": "https://dpo.si.edu/sites/default/files/resources/Smithsonian%20Institution%203D%20Metadata%20Model%20-%20Diagram%20v0.6.pdf",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-muzecilik-t03-q2",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Üç boyutlu modelin görmediği yüzeyler",
    "text": "Yazılımla doldurulan model boşluklarının ayrıca işaretlenmesi, ölçüm ile yorumun ayrılmasını sağlar.",
    "blank": "ölçüm ile yorumun",
    "wrong": [
      "mülkiyet ile telifin",
      "nesne adı ile envanter kodunun",
      "biçim ile fiziksel boyutun"
    ],
    "explanation": "Gözlenen yüzeyle sonradan eklenen geometri farklı kanıt düzeyindedir.",
    "source": "https://dpo.si.edu/sites/default/files/resources/Smithsonian%20Institution%203D%20Metadata%20Model%20-%20Diagram%20v0.6.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-03",
      "title": "Belgelemenin gücü ve sınırları"
    },
    "lessonTitle": "Belgelemenin gücü ve sınırları",
    "feedGroupKey": "v56-muzecilik-fotogrametri-kor-nokta",
    "feedHidden": true
  },
  {
    "key": "v56-muzecilik-t03-q3",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Üç boyutlu modelin görmediği yüzeyler",
    "text": "Ölçek çubuğu ya da eşdeğer ölçü kaydı olmayan bir modelin yalnız biçimine bakarak gerçek santimetre ölçülerini kesin çıkarmak güvenilir değildir.",
    "blank": "güvenilir değildir",
    "wrong": [
      "her zaman güvenilirdir",
      "yalnız model ayrıntısı arttıkça kesinleşir",
      "ölçü birimi seçilince kendiliğinden mümkün olur"
    ],
    "explanation": "Göreli geometri tek başına gerçek dünya uzunluk birimini belirlemez.",
    "source": "https://dpo.si.edu/sites/default/files/resources/Smithsonian%20Institution%203D%20Metadata%20Model%20-%20Diagram%20v0.6.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-03",
      "title": "Belgelemenin gücü ve sınırları"
    },
    "lessonTitle": "Belgelemenin gücü ve sınırları",
    "feedGroupKey": "v56-muzecilik-fotogrametri-kor-nokta",
    "feedHidden": true
  },
  {
    "key": "v56-muzecilik-t03-q4",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Araştırma için örnek almanın bedeli",
    "text": "Bir analiz için nesneden kalıcı malzeme uzaklaştırılması tahribatlı örnekleme olarak değerlendirilir.",
    "blank": "tahribatlı örnekleme",
    "wrong": [
      "tahribatsız yüzey gözlemi",
      "yalnız dijital belgeleme",
      "temassız görüntüleme"
    ],
    "explanation": "Örnek alma nesnenin maddi bütünlüğünde geri dönüşsüz değişim yaratabilir.",
    "source": "https://icom.museum/en/resources/standards-guidelines/code-of-ethics/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-03",
      "title": "Belgelemenin gücü ve sınırları"
    },
    "lessonTitle": "Belgelemenin gücü ve sınırları",
    "feedGroupKey": "v56-muzecilik-tahribatli-ornekleme",
    "feedHidden": false,
    "feedCard": {
      "title": "Araştırma için örnek almanın bedeli",
      "text": "Koleksiyon araştırmasında bir analiz çok bilgi verebilir; fakat örnek alma nesneden geri getirilemeyen bir parçayı uzaklaştırabilir. Bu nedenle araştırma sorusu, beklenen katkı, gerekli örnek miktarı ve daha az müdahaleli seçenekler birlikte tartılır. Örnek alınan yerin belgelenmesi, analiz sonuçlarının nesne kaydına bağlanması ve yetkili onay süreci önemlidir. Bilimsel amaç, sınırsız müdahale izni değildir. Tek küçük örnekten bütün nesnenin malzemesine genelleme yapmak da heterojen yapı nedeniyle dikkat gerektirir.",
      "source": "https://icom.museum/en/resources/standards-guidelines/code-of-ethics/",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-muzecilik-t03-q5",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Araştırma için örnek almanın bedeli",
    "text": "Çok katmanlı bir eserde yalnız sonradan eklenen onarım parçasından örnek almak, özgün malzemeyi temsil etmeyebilir.",
    "blank": "temsil etmeyebilir",
    "wrong": [
      "her durumda bütünüyle temsil eder",
      "örnek miktarından bağımsız kesin tarihler",
      "özgün ve ek malzemeyi kendiliğinden ayırır"
    ],
    "explanation": "Örneğin hangi bölümü temsil ettiği analiz sonucunun kapsamını sınırlar.",
    "source": "https://icom.museum/en/resources/standards-guidelines/code-of-ethics/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-03",
      "title": "Belgelemenin gücü ve sınırları"
    },
    "lessonTitle": "Belgelemenin gücü ve sınırları",
    "feedGroupKey": "v56-muzecilik-tahribatli-ornekleme",
    "feedHidden": true
  },
  {
    "key": "v56-muzecilik-t04-q1",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Dijital erişimde her bilgi aynı açıklıkta değildir",
    "text": "Hassas bir arkeolojik alanın ayrıntılı koordinatlarını açık katalogda sınırlamak, kültürel mirası koruma gerekçesine dayanabilir.",
    "blank": "kültürel mirası koruma",
    "wrong": [
      "fotoğraf çözünürlüğünü artırma",
      "buluntunun mülkiyetini otomatik değiştirme",
      "görseli ticari kullanıma açma"
    ],
    "explanation": "Konum verisinin açıklanması bazı durumlarda yağma riskini artırabilir.",
    "source": "https://icom.museum/en/resources/standards-guidelines/code-of-ethics/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-04",
      "title": "Sorumlu erişim ve sergi değerlendirmesi"
    },
    "lessonTitle": "Sorumlu erişim ve sergi değerlendirmesi",
    "feedGroupKey": "v56-muzecilik-hassas-koleksiyon-verisi",
    "feedHidden": false,
    "feedCard": {
      "title": "Dijital erişimde her bilgi aynı açıklıkta değildir",
      "text": "Bir müze kaydını sayısallaştırmak, bütün alanlarını herkese açmayı gerektirmez. Kültürel açıdan hassas bilgiler, özel kişi verileri veya korunmasız arkeolojik alanların ayrıntılı konumları farklı erişim kararları gerektirebilir. Erişim düzeyi ve gerekçesi kayda geçirilmeli; ilgili topluluklarla uygun iletişim kurulmalıdır. Kamuya açık görselin bulunması da yeniden kullanım izni anlamına gelmez. Katalog açıklığı, mahremiyet, kültürel sorumluluk ve telif hakları birbirinden ayrı değerlendirme başlıklarıdır.",
      "source": "https://icom.museum/en/resources/standards-guidelines/code-of-ethics/",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-muzecilik-t04-q2",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Dijital erişimde her bilgi aynı açıklıkta değildir",
    "text": "Bir nesnenin fotoğrafının çevrimiçi görünmesi, yeniden dağıtım iznini tek başına sağlamaz.",
    "blank": "sağlamaz",
    "wrong": [
      "zorunlu olarak sağlar",
      "fotoğrafın telifini herkese devreder",
      "lisans koşullarını kendiliğinden kaldırır"
    ],
    "explanation": "Erişim hakkı ile görseli yeniden kullanma hakkı ayrı konulardır.",
    "source": "https://icom.museum/en/resources/standards-guidelines/code-of-ethics/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-04",
      "title": "Sorumlu erişim ve sergi değerlendirmesi"
    },
    "lessonTitle": "Sorumlu erişim ve sergi değerlendirmesi",
    "feedGroupKey": "v56-muzecilik-hassas-koleksiyon-verisi",
    "feedHidden": true
  },
  {
    "key": "v56-muzecilik-t04-q3",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Dijital erişimde her bilgi aynı açıklıkta değildir",
    "text": "Kültürel açıdan hassas koleksiyonların erişimini belirlerken ilgili toplulukların görüşünü almak etik değerlendirmeye katkı sağlar.",
    "blank": "etik değerlendirmeye",
    "wrong": [
      "maddi bileşimin ölçülmesine",
      "nesnenin yaşının otomatik belirlenmesine",
      "lisansın kendiliğinden devredilmesine"
    ],
    "explanation": "Erişim yalnız teknik depolama değil temsil ve sorumluluk meselesidir.",
    "source": "https://icom.museum/en/resources/standards-guidelines/code-of-ethics/",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-04",
      "title": "Sorumlu erişim ve sergi değerlendirmesi"
    },
    "lessonTitle": "Sorumlu erişim ve sergi değerlendirmesi",
    "feedGroupKey": "v56-muzecilik-hassas-koleksiyon-verisi",
    "feedHidden": true
  },
  {
    "key": "v56-muzecilik-t04-q4",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Sergiyi açmadan önce küçük ölçekte değerlendirmek",
    "text": "Son biçimi henüz basılmamış sergi etiketlerinin prototipini ziyaretçilerle deneyip düzenlemek formatif değerlendirmedir.",
    "blank": "formatif",
    "wrong": [
      "yalnız sonuç odaklı",
      "yalnız muhasebesel",
      "tahribatlı"
    ],
    "explanation": "Amaç tasarım sürerken sorunları belirleyip geliştirmektir.",
    "source": "https://repository.si.edu/bitstreams/8aebb937-edd4-4f8f-90be-d1f484a1c0b5/download",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-04",
      "title": "Sorumlu erişim ve sergi değerlendirmesi"
    },
    "lessonTitle": "Sorumlu erişim ve sergi değerlendirmesi",
    "feedGroupKey": "v56-muzecilik-sergi-formatif",
    "feedHidden": false,
    "feedCard": {
      "title": "Sergiyi açmadan önce küçük ölçekte değerlendirmek",
      "text": "Sergi prototipini gerçek ziyaretçilerle değerlendirmek, üretim tamamlanmadan anlaşılmayan etiketleri veya kullanım sorunlarını fark etmeye yardım eder. Formatif değerlendirme tasarım sürerken geliştirme amacı taşır. Açılıştan sonraki sonuç değerlendirmesi ise hedeflere ne ölçüde ulaşıldığını araştırır. Ziyaretçi sayısı tek başına öğrenmeyi kanıtlamaz; gözlem, görüşme ve uygun öğrenme göstergeleri birlikte kullanılabilir. Küçük bir prototip çalışmasının sonuçları, katılımcı özellikleri ve bağlam sınırlarıyla raporlanmalıdır.",
      "source": "https://repository.si.edu/bitstreams/8aebb937-edd4-4f8f-90be-d1f484a1c0b5/download",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-muzecilik-t04-q5",
    "course": "Müzecilik",
    "author": "lessogro",
    "topic": "Sergiyi açmadan önce küçük ölçekte değerlendirmek",
    "text": "Sergiye çok kişi gelmesi, hedef kavramın öğrenildiğini tek başına göstermez.",
    "blank": "göstermez",
    "wrong": [
      "zorunlu olarak gösterir",
      "öğrenme ölçümünü gereksiz kılar",
      "bütün ziyaretçilerin ön bilgisini eşitler"
    ],
    "explanation": "Katılım ve öğrenme farklı göstergelerle incelenir.",
    "source": "https://repository.si.edu/bitstreams/8aebb937-edd4-4f8f-90be-d1f484a1c0b5/download",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzecilik-04",
      "title": "Sorumlu erişim ve sergi değerlendirmesi"
    },
    "lessonTitle": "Sorumlu erişim ve sergi değerlendirmesi",
    "feedGroupKey": "v56-muzecilik-sergi-formatif",
    "feedHidden": true
  },
  {
    "key": "v56-sanat-t01-q1",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Denge için iki tarafın aynı olması gerekmez",
    "text": "Bir resimde büyük soluk alanın küçük koyu alanla dengelenmesi, dengenin yalnız yüzölçümüne indirgenemeyeceğini gösterir.",
    "blank": "yüzölçümüne",
    "wrong": [
      "görsel ağırlığa",
      "konumsal ilişkilere",
      "ton karşıtlığına"
    ],
    "explanation": "Karşıtlık ve konum da algılanan görsel ağırlığı etkiler.",
    "source": "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/education/learning-resources/teaching-packets/pdfs/early-modernism-tp.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-01",
      "title": "Kompozisyonda görsel ilişkiler"
    },
    "lessonTitle": "Kompozisyonda görsel ilişkiler",
    "feedGroupKey": "v56-sanat-asimetrik-denge",
    "feedHidden": false,
    "feedCard": {
      "title": "Denge için iki tarafın aynı olması gerekmez",
      "text": "Görsel denge, resmin iki yarısına eşit sayıda nesne yerleştirmek değildir. Küçük ama güçlü karşıtlık taşıyan bir alan, daha büyük ve soluk bir alanla dengelenebilir. Asimetrik düzende biçimler aynı olmaz; yine de bütünün ağırlığı dağıtılabilir. Konum, renk, yön ve boşluk ilişkileri birlikte değerlendirilir. Bu nedenle yalnız yüzölçümü ölçerek kompozisyon hakkında kesin hüküm vermek eksik kalır. Analizde önce öğeleri betimlemek, ardından hangi ilişkilerin vurgu veya hareket oluşturduğunu kanıtla açıklamak gerekir.",
      "source": "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/education/learning-resources/teaching-packets/pdfs/early-modernism-tp.pdf",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-sanat-t01-q2",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Denge için iki tarafın aynı olması gerekmez",
    "text": "İki tarafta farklı biçimler bulunduğu halde bütün dengeli görünüyorsa asimetrik denge söz konusu olabilir.",
    "blank": "asimetrik",
    "wrong": [
      "aynalanmış simetrik",
      "zorunlu dairesel",
      "yalnız merkezî"
    ],
    "explanation": "Asimetrik dengede iki tarafın aynı şekilleri taşıması gerekmez.",
    "source": "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/education/learning-resources/teaching-packets/pdfs/early-modernism-tp.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-01",
      "title": "Kompozisyonda görsel ilişkiler"
    },
    "lessonTitle": "Kompozisyonda görsel ilişkiler",
    "feedGroupKey": "v56-sanat-asimetrik-denge",
    "feedHidden": true
  },
  {
    "key": "v56-sanat-t01-q3",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Denge için iki tarafın aynı olması gerekmez",
    "text": "Yalnız nesnelerin sayısını eşitleyen bir çözümün renk ve konum etkilerini yok sayması, görsel ağırlığı eksik değerlendirmesidir.",
    "blank": "görsel ağırlığı",
    "wrong": [
      "nesnelerin yalnız sayısal eşitliğini",
      "yalnız yüzeydeki fiziksel simetriyi",
      "yalnız merkezden geometrik uzaklığı"
    ],
    "explanation": "Görsel denge nicelik kadar ilişkiler ve karşıtlıklarla kurulur.",
    "source": "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/education/learning-resources/teaching-packets/pdfs/early-modernism-tp.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-01",
      "title": "Kompozisyonda görsel ilişkiler"
    },
    "lessonTitle": "Kompozisyonda görsel ilişkiler",
    "feedGroupKey": "v56-sanat-asimetrik-denge",
    "feedHidden": true
  },
  {
    "key": "v56-sanat-t01-q4",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Eserin boyutu ile izleyicinin konumu",
    "text": "Bir heykelin ekranda büyük görünmesi, gerçek boyutunun büyük olduğunu tek başına kanıtlamaz.",
    "blank": "kanıtlamaz",
    "wrong": [
      "kesin olarak kanıtlar",
      "ölçeği değişmez kılar",
      "görüntüyü gerçek boyutla özdeşleştirir"
    ],
    "explanation": "Ekran görüntüsünün büyüklüğü fiziksel eser boyutundan bağımsız ayarlanabilir.",
    "source": "https://smarthistory.org/visual-analysis/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-01",
      "title": "Kompozisyonda görsel ilişkiler"
    },
    "lessonTitle": "Kompozisyonda görsel ilişkiler",
    "feedGroupKey": "v56-sanat-olcek-ve-izleyici",
    "feedHidden": false,
    "feedCard": {
      "title": "Eserin boyutu ile izleyicinin konumu",
      "text": "Aynı biçim küçük bir modelde ve insanı aşan ölçekte farklı bedensel ilişkiler kurar. Ölçek değerlendirmesi yalnız santimetre bilgisini değil izleyicinin esere göre konumunu da içerir. Fotoğrafta insan, kapı veya bilinen nesne bulunması boyut için ipucu sağlayabilir; fakat perspektif bu karşılaştırmayı etkiler. Eserin dijital görüntüsünü büyütmek, gerçek sergileme deneyimini bütünüyle yeniden üretmez. Analizde fiziksel boyut, görüntüde kaplanan alan ve sanatçının kurduğu mekânsal ilişkiyi ayrı tutmak gerekir.",
      "source": "https://smarthistory.org/visual-analysis/",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-sanat-t01-q5",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Eserin boyutu ile izleyicinin konumu",
    "text": "İnsan boyunu aşan bir yapıtın izleyiciyle kurduğu bedensel ilişkiyi tartışmak, ölçek analizine girer.",
    "blank": "ölçek",
    "wrong": [
      "yalnız yüzey dokusu",
      "yalnız renk doygunluğu",
      "yalnız çizgi yönü"
    ],
    "explanation": "Ölçek, boyutun izleyici ve çevreyle karşılaştırmalı okunmasını içerir.",
    "source": "https://smarthistory.org/visual-analysis/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-01",
      "title": "Kompozisyonda görsel ilişkiler"
    },
    "lessonTitle": "Kompozisyonda görsel ilişkiler",
    "feedGroupKey": "v56-sanat-olcek-ve-izleyici",
    "feedHidden": true
  },
  {
    "key": "v56-sanat-t02-q1",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Bakış doğrultusunda kısalan biçimler",
    "text": "İzleyiciye doğru uzanan el ve kolun resimde kısalmış görünmesi rakurs etkisine örnektir.",
    "blank": "rakurs",
    "wrong": [
      "düzlemsel simetri",
      "yüzey tekrarı",
      "renk doygunluğu"
    ],
    "explanation": "Bakış doğrultusundaki uzanım iki boyutlu yüzeyde kısalmış görünür.",
    "source": "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/education/learning-resources/teaching-packets/pdfs/european-renaissance-art-tp2.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-02",
      "title": "Resimde derinlik ve renk algısı"
    },
    "lessonTitle": "Resimde derinlik ve renk algısı",
    "feedGroupKey": "v56-sanat-rakurs",
    "feedHidden": false,
    "feedCard": {
      "title": "Bakış doğrultusunda kısalan biçimler",
      "text": "İzleyiciye doğru uzanan bir kolun yüzey üzerindeki görüntüsü, gerçek kol uzunluğuna göre kısa görünebilir. Rakurs, biçimin bakış doğrultusuna göre kısalarak temsil edilmesidir. Bu etki sanatçının anatomiyi bilmediğini kendiliğinden göstermez; mekânsal ilişkinin bilinçli sonucu olabilir. Tek bir uzvun resimdeki uzunluğundan gerçek beden oranı çıkarılmadan önce bakış açısı değerlendirilmelidir. Perspektifin amacı her parçayı alışılmış görünüşüyle göstermek değil, belirli bir bakış noktasından tutarlı uzamsal ilişki kurmak olabilir.",
      "source": "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/education/learning-resources/teaching-packets/pdfs/european-renaissance-art-tp2.pdf",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-sanat-t02-q2",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Bakış doğrultusunda kısalan biçimler",
    "text": "Aynı kolun yandan ve uçtan görünüşte farklı uzunlukta çizilmesi, gerçek kolun değiştiğini göstermez.",
    "blank": "göstermez",
    "wrong": [
      "zorunlu olarak gösterir",
      "her bakışta aynı izdüşümü gerektirir",
      "perspektif etkisini ortadan kaldırır"
    ],
    "explanation": "Projeksiyon bakış açısına bağlı değişir; nesnenin fiziksel uzunluğu aynı kalabilir.",
    "source": "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/education/learning-resources/teaching-packets/pdfs/european-renaissance-art-tp2.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-02",
      "title": "Resimde derinlik ve renk algısı"
    },
    "lessonTitle": "Resimde derinlik ve renk algısı",
    "feedGroupKey": "v56-sanat-rakurs",
    "feedHidden": true
  },
  {
    "key": "v56-sanat-t02-q3",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Bakış doğrultusunda kısalan biçimler",
    "text": "Bir figürün oranını eleştirirken bakış açısını yok saymak, perspektif etkisiyle anatomik hatayı karıştırabilir.",
    "blank": "perspektif etkisiyle",
    "wrong": [
      "yalnız figürün fiziksel kısalığıyla",
      "yalnız kullanılan pigmentle",
      "yalnız eserin yüzey dokusuyla"
    ],
    "explanation": "Yüzeyde ölçülen kısalık, derinlik yönündeki uzanımın sonucu olabilir.",
    "source": "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/education/learning-resources/teaching-packets/pdfs/european-renaissance-art-tp2.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-02",
      "title": "Resimde derinlik ve renk algısı"
    },
    "lessonTitle": "Resimde derinlik ve renk algısı",
    "feedGroupKey": "v56-sanat-rakurs",
    "feedHidden": true
  },
  {
    "key": "v56-sanat-t02-q4",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Aynı renk farklı çevrede farklı okunabilir",
    "text": "Aynı gri parçanın farklı zeminlerde farklı açık görünmesi, renk algısının bağlamdan etkilendiğini gösterir.",
    "blank": "bağlamdan",
    "wrong": [
      "yalnız pigmentin kimyasal değişiminden",
      "yalnız gri parçanın fiziksel boyundan",
      "yalnız grinin ışık yaymasından"
    ],
    "explanation": "Çevreleyen tonlar aynı fiziksel rengin görünüşünü değiştirebilir.",
    "source": "https://www.nga.gov/educational-resources/elements-art/elements-art-color",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-02",
      "title": "Resimde derinlik ve renk algısı"
    },
    "lessonTitle": "Resimde derinlik ve renk algısı",
    "feedGroupKey": "v56-sanat-renkte-baglam",
    "feedHidden": false,
    "feedCard": {
      "title": "Aynı renk farklı çevrede farklı okunabilir",
      "text": "Bir rengin algılanması çevresindeki tonlar ve ışık ilişkilerinden etkilenir. Aynı gri örnek, açık ve koyu zemin üzerinde farklı parlaklıkta görünebilir. Bu durum pigmentlerin kimyasal olarak değiştiğini göstermez; görsel bağlamın etkisidir. Eserler incelenirken aydınlatma ve komşu renkler hesaba katılır. Ekrandaki renk de cihaz ve görüntüleme koşullarına bağlıdır. Bu yüzden fotoğrafa bakarak kesin boya reçetesi vermek yerine gözlenen renk ilişkilerini, karşılaştırma koşullarıyla açıklamak daha güvenilirdir.",
      "source": "https://www.nga.gov/educational-resources/elements-art/elements-art-color",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-sanat-t02-q5",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Aynı renk farklı çevrede farklı okunabilir",
    "text": "Ekran fotoğrafındaki renkten özgün pigmentin kesin kimyasal bileşimini çıkarmak güvenilir değildir.",
    "blank": "güvenilir değildir",
    "wrong": [
      "her zaman güvenilirdir",
      "ekran rengiyle maddeyi özdeşleştirir ve kesinleştirir",
      "aydınlatma farkları bilinmeden de kesindir"
    ],
    "explanation": "Görüntüleme koşulları ve benzer renk verebilen farklı malzemeler sonucu sınırlar.",
    "source": "https://www.nga.gov/educational-resources/elements-art/elements-art-color",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-02",
      "title": "Resimde derinlik ve renk algısı"
    },
    "lessonTitle": "Resimde derinlik ve renk algısı",
    "feedGroupKey": "v56-sanat-renkte-baglam",
    "feedHidden": true
  },
  {
    "key": "v56-sanat-t03-q1",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Kayıp alanı tamamlama ile özgün boyayı örtmek",
    "text": "Kayıp boya alanıyla sınırlı renk tamamlama, sağlam özgün tabakayı genişçe örtmekle aynı işlem değildir.",
    "blank": "aynı işlem değildir",
    "wrong": [
      "tamamen aynı işlemdir",
      "özgün yüzeye müdahaleyi zorunlu artırır",
      "her koşulda yeniden boyamayla özdeştir"
    ],
    "explanation": "Inpainting kayıp alanın görsel bütünleştirilmesiyle sınırlıdır; overpainting özgün alanı örtebilir.",
    "source": "https://www.getty.edu/vow/AATFullDisplay?find=&logic=AND&note=clay&subjectid=300053723",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-03",
      "title": "Yapıtın maddi geçmişini okumak"
    },
    "lessonTitle": "Yapıtın maddi geçmişini okumak",
    "feedGroupKey": "v56-sanat-inpainting-siniri",
    "feedHidden": false,
    "feedCard": {
      "title": "Kayıp alanı tamamlama ile özgün boyayı örtmek",
      "text": "Koruma bağlamında kayıp boya alanlarının sınırlı biçimde tamamlanması ile sağlam özgün tabakanın yeniden boyanması aynı işlem değildir. Müdahalenin kapsamı ve kullanılan malzemeler belgelenmelidir. Görsel bütünlük sağlanması, sanatçının bütün ayrıntılarının kesin bilindiği anlamına gelmez. Koruma uzmanları eserin maddi durumu, geçmiş müdahaleler ve yeniden işlem yapılabilmesi gibi konuları birlikte değerlendirir. İzleyici açısından önemli olan, görünen yüzeyin hangi bölümünün özgün, hangisinin sonraki müdahale olduğunu araştırılabilir tutmaktır.",
      "source": "https://www.getty.edu/vow/AATFullDisplay?find=&logic=AND&note=clay&subjectid=300053723",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-sanat-t03-q2",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Kayıp alanı tamamlama ile özgün boyayı örtmek",
    "text": "Bir resimde sonraki renk tamamlamalarını belgelemek, yüzeyin müdahale geçmişini okunabilir kılar.",
    "blank": "müdahale geçmişini",
    "wrong": [
      "kesin özgünlük tarihini",
      "değişmez piyasa değerini",
      "sanatçının bütün niyetini"
    ],
    "explanation": "Belgeleme özgün yüzeyle sonraki eklemelerin ayrılmasına yardım eder.",
    "source": "https://www.getty.edu/vow/AATFullDisplay?find=&logic=AND&note=clay&subjectid=300053723",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-03",
      "title": "Yapıtın maddi geçmişini okumak"
    },
    "lessonTitle": "Yapıtın maddi geçmişini okumak",
    "feedGroupKey": "v56-sanat-inpainting-siniri",
    "feedHidden": true
  },
  {
    "key": "v56-sanat-t03-q3",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Kayıp alanı tamamlama ile özgün boyayı örtmek",
    "text": "Bir resmin bugünkü yüzeyindeki bütün renkleri belgesiz biçimde sanatçının ilk katmanına bağlamak, sonraki müdahaleleri gözden kaçırma riski taşır.",
    "blank": "sonraki müdahaleleri",
    "wrong": [
      "ilk katmanın varlığını",
      "yüzeyde renk bulunmasını",
      "eserin maddi taşıyıcısını"
    ],
    "explanation": "Bugünkü görünüm; özgün boya, eski tamamlama ve başka müdahaleler içerebilir. Yüzey görünüşü tek başına bütün renklerin ilk katmana ait olduğunu kanıtlamaz.",
    "source": "https://www.getty.edu/vow/AATFullDisplay?find=&logic=AND&note=clay&subjectid=300053723",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-03",
      "title": "Yapıtın maddi geçmişini okumak"
    },
    "lessonTitle": "Yapıtın maddi geçmişini okumak",
    "feedGroupKey": "v56-sanat-inpainting-siniri",
    "feedHidden": true
  },
  {
    "key": "v56-sanat-t03-q4",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Bir eserin bugünkü görünüşü tarihinin tamamı değildir",
    "text": "Temizlik öncesi ve sonrası fotoğrafların farklı görünmesi, tek başına yeni bir sanatçıya atıf yapılmasını gerektirmez.",
    "blank": "gerektirmez",
    "wrong": [
      "zorunlu olarak gerektirir",
      "sanatçı kimliğini tek başına değiştirir",
      "yapım tarihini kesinleştirir"
    ],
    "explanation": "Görünüş farkı koruma müdahalesinin sonucu da olabilir.",
    "source": "https://www.getty.edu/publications/categories-description-works-art/categories/object-architecture-group/15/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-03",
      "title": "Yapıtın maddi geçmişini okumak"
    },
    "lessonTitle": "Yapıtın maddi geçmişini okumak",
    "feedGroupKey": "v56-sanat-koruma-kaydi",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir eserin bugünkü görünüşü tarihinin tamamı değildir",
      "text": "Vernik temizliği, taşıyıcı onarımı veya eski bir eklemenin kaldırılması yapıtın görünüşünü değiştirebilir. İşlem öncesi, sırası ve sonrası kayıtları bu değişimin nedenlerini açıklar. Sanat tarihçisi yalnız güncel fotoğrafı kullanırsa önceki müdahaleleri özgün kompozisyon sanabilir. Buna karşılık eski fotoğraf da tek başına tarafsız renk ölçümü değildir. Malzeme incelemesi, yazılı rapor ve farklı tarihli görüntüler birbirini tamamlar. İncelenen nesnenin hangi hâline ilişkin yorum yapıldığı açıkça belirtilmelidir.",
      "source": "https://www.getty.edu/publications/categories-description-works-art/categories/object-architecture-group/15/",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-sanat-t03-q5",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Bir eserin bugünkü görünüşü tarihinin tamamı değildir",
    "text": "Bir resmin eski tamamlamasının özgün sanılmasını önlemek için koruma raporları sanat tarihi yorumuna katkı sağlar.",
    "blank": "koruma raporları",
    "wrong": [
      "yalnız eserin güncel satış kaydı",
      "yalnız çerçevenin süsleme üslubu",
      "yalnız fotoğrafın keskinliği"
    ],
    "explanation": "Raporda yüzeyin hangi alanlarının ne zaman değiştirildiği bulunabilir.",
    "source": "https://www.getty.edu/publications/categories-description-works-art/categories/object-architecture-group/15/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-03",
      "title": "Yapıtın maddi geçmişini okumak"
    },
    "lessonTitle": "Yapıtın maddi geçmişini okumak",
    "feedGroupKey": "v56-sanat-koruma-kaydi",
    "feedHidden": true
  },
  {
    "key": "v56-sanat-t04-q1",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Kısa pozlama hareketi nasıl kaydeder?",
    "text": "Diğer koşullar uygunken 1/1000 saniye, 1/125 saniyeye göre daha kısa pozlama süresidir.",
    "blank": "daha kısa",
    "wrong": [
      "daha uzun",
      "aynı",
      "diyafram değeriyle özdeş"
    ],
    "explanation": "Payı aynı kesirde payda büyüdükçe süre küçülür.",
    "source": "https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/understanding-maximum-aperture",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-04",
      "title": "Fotoğrafta hareket ve netlik"
    },
    "lessonTitle": "Fotoğrafta hareket ve netlik",
    "feedGroupKey": "v56-sanat-pozlama-hareket",
    "feedHidden": false,
    "feedCard": {
      "title": "Kısa pozlama hareketi nasıl kaydeder?",
      "text": "Fotoğraf bir zaman aralığında toplanan ışığı kaydeder. Aynı hareket, uzun pozlamada iz bırakabilirken daha kısa pozlamada daha az hareket bulanıklığı gösterebilir. Bu sonuç, aydınlatma, diyafram ve duyarlılık gibi diğer değişkenlerden ayrı düşünülmez. Kamera sarsıntısı ile konunun hareketi de farklı bulanıklık nedenleridir. Hareketi dondurmak sanatsal olarak her zaman daha iyi değildir; izler hareket duygusu yaratmak için bilinçli seçilebilir. Soruda önce hangi değişkenin sabit tutulduğu ve hangi görsel sonucun istendiği belirlenmelidir.",
      "source": "https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/understanding-maximum-aperture",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-sanat-t04-q2",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Kısa pozlama hareketi nasıl kaydeder?",
    "text": "Aynı hızdaki konu 1/30 saniyede iz bırakıp 1/500 saniyede daha az bulanık görünüyorsa değişen temel etken pozlama süresidir.",
    "blank": "pozlama süresidir",
    "wrong": [
      "renk sıcaklığıdır",
      "baskının fiziksel boyutudur",
      "kadrajın en-boy oranıdır"
    ],
    "explanation": "Sensör hareketi daha kısa zaman aralığında kaydetmiştir.",
    "source": "https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/understanding-maximum-aperture",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-04",
      "title": "Fotoğrafta hareket ve netlik"
    },
    "lessonTitle": "Fotoğrafta hareket ve netlik",
    "feedGroupKey": "v56-sanat-pozlama-hareket",
    "feedHidden": true
  },
  {
    "key": "v56-sanat-t04-q3",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Kısa pozlama hareketi nasıl kaydeder?",
    "text": "Bir fotoğraftaki hareket izinin bilinçli anlatım seçimi olabileceği, teknik netliği tek estetik ölçüt saymayı sınırlar.",
    "blank": "tek estetik ölçüt",
    "wrong": [
      "anlatımın olası bir aracı",
      "teknik bir özellik",
      "gözlenebilir bir nitelik"
    ],
    "explanation": "Teknik özelliklerin değeri, amaçlanan görsel anlatımla birlikte tartışılır.",
    "source": "https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/understanding-maximum-aperture",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-04",
      "title": "Fotoğrafta hareket ve netlik"
    },
    "lessonTitle": "Fotoğrafta hareket ve netlik",
    "feedGroupKey": "v56-sanat-pozlama-hareket",
    "feedHidden": true
  },
  {
    "key": "v56-sanat-t04-q4",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Netlik alanı ile odak uzaklığı ayrı değişkenlerdir",
    "text": "Diğer koşullar aynıyken f/8, f/2 değerine göre daha kısık diyaframdır.",
    "blank": "daha kısık",
    "wrong": [
      "daha açık",
      "aynı açıklıkta",
      "enstantaneyle aynı kavramdaki"
    ],
    "explanation": "F sayısı büyüdükçe göreli açıklık küçülür.",
    "source": "https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/how-to-use-aperture-and-nd-filters-to-control-the-depth-of-field-in-movies",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-04",
      "title": "Fotoğrafta hareket ve netlik"
    },
    "lessonTitle": "Fotoğrafta hareket ve netlik",
    "feedGroupKey": "v56-sanat-alan-derinligi",
    "feedHidden": false,
    "feedCard": {
      "title": "Netlik alanı ile odak uzaklığı ayrı değişkenlerdir",
      "text": "Alan derinliği, seçilen odak düzleminin önünde ve arkasında kabul edilebilir netlikte görülen uzaklık aralığıdır. Diğer koşullar aynıyken daha kısık diyafram bu aralığı genellikle artırır; fakat ışık miktarını da azaltır. Açıklık değeri olan f sayısı büyüdüğünde fiziksel açıklık küçülür. Tek değişkenli karşılaştırmalarda odak uzaklığı, konu mesafesi ve kadraj koşulları belirtilmelidir. Arka planı flu bırakmak, konuyu vurgulayan kompozisyon tercihi olabilir; bütün fotoğraf türleri için zorunlu bir hedef değildir.",
      "source": "https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/how-to-use-aperture-and-nd-filters-to-control-the-depth-of-field-in-movies",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-sanat-t04-q5",
    "course": "Sanat",
    "author": "lessogro",
    "topic": "Netlik alanı ile odak uzaklığı ayrı değişkenlerdir",
    "text": "Aynı lens, odak mesafesi ve konu uzaklığında diyaframı kısmak, kabul edilebilir netlik aralığını genellikle artırır.",
    "blank": "artırır",
    "wrong": [
      "genellikle azaltır",
      "her koşulda değiştirmez",
      "yalnız konu hızına eşitler"
    ],
    "explanation": "Alan derinliği diğer koşullar sabitken daha kısık açıklıkla genellikle artar.",
    "source": "https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/how-to-use-aperture-and-nd-filters-to-control-the-depth-of-field-in-movies",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-sanat-04",
      "title": "Fotoğrafta hareket ve netlik"
    },
    "lessonTitle": "Fotoğrafta hareket ve netlik",
    "feedGroupKey": "v56-sanat-alan-derinligi",
    "feedHidden": true
  },
  {
    "key": "v56-muzik-t01-q1",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Geçici merkez ile ana ton değişimini ayırmak",
    "text": "Do majörde Re-Fa diyez-La akorunun Sol majöre yönelmesi, dominantın dominantı işlevi gösterebilir.",
    "blank": "dominantın dominantı",
    "wrong": [
      "tonik",
      "alt çeken",
      "ilgili minör tonik"
    ],
    "explanation": "Re majör, Sol akorunu geçici hedef yapar; V/V işlevindedir.",
    "source": "https://musictheory.pugetsound.edu/mt21c/Tonicization.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-01",
      "title": "Tonal beklenti ve kromatik renk"
    },
    "lessonTitle": "Tonal beklenti ve kromatik renk",
    "feedGroupKey": "v56-muzik-ikincil-dominant",
    "feedHidden": false,
    "feedCard": {
      "title": "Geçici merkez ile ana ton değişimini ayırmak",
      "text": "Tonal bir parçada ana tonun dışındaki bir akor, kendi dominantıyla hazırlanarak kısa süre merkez gibi duyurulabilir. Do majörde Re majörün Sol majöre yönelmesi buna örnektir: Re akoru ana tona göre ikinci derecede bulunsa da işlevi dominantın dominantı olabilir. Tek bir kromatik ses kalıcı modülasyonu kanıtlamaz. Yöneldiği akor, devamındaki kadans ve tonal kararlılık birlikte incelenir. Akorun kökünü saymakla müzik içindeki yönelme işlevini açıklamak aynı analiz değildir.",
      "source": "https://musictheory.pugetsound.edu/mt21c/Tonicization.html",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-muzik-t01-q2",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Geçici merkez ile ana ton değişimini ayırmak",
    "text": "Tek bir ikincil dominantın duyulması, ana tonun kalıcı olarak değiştiğini zorunlu kılmaz.",
    "blank": "zorunlu kılmaz",
    "wrong": [
      "kesin olarak kanıtlar",
      "tonikleşme ile modülasyonu özdeş kılar",
      "uzun dönemli tonal merkezi zorunlu değiştirir"
    ],
    "explanation": "Kısa tonikleştirme ile daha yerleşik modülasyon farklı kapsamlardır.",
    "source": "https://musictheory.pugetsound.edu/mt21c/Tonicization.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-01",
      "title": "Tonal beklenti ve kromatik renk"
    },
    "lessonTitle": "Tonal beklenti ve kromatik renk",
    "feedGroupKey": "v56-muzik-ikincil-dominant",
    "feedHidden": true
  },
  {
    "key": "v56-muzik-t01-q3",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Geçici merkez ile ana ton değişimini ayırmak",
    "text": "Bir akorun ikincil dominant olup olmadığını değerlendirirken yalnız kök derecesi değil sonraki yönelmesi de incelenir.",
    "blank": "sonraki yönelmesi",
    "wrong": [
      "yalnız gürlük düzeyi",
      "yalnız ölçü sayısı",
      "yalnız nota sürelerinin oranı"
    ],
    "explanation": "Kromatik akorun işlevini hedef akor ve ilerleyiş açıklar.",
    "source": "https://musictheory.pugetsound.edu/mt21c/Tonicization.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-01",
      "title": "Tonal beklenti ve kromatik renk"
    },
    "lessonTitle": "Tonal beklenti ve kromatik renk",
    "feedGroupKey": "v56-muzik-ikincil-dominant",
    "feedHidden": true
  },
  {
    "key": "v56-muzik-t01-q4",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Paralel minörden ödünç alınan akor",
    "text": "Do majör pasajda kullanılan Fa-La bemol-Do, paralel minörden ödünç alınmış iv akoru olarak yorumlanabilir.",
    "blank": "iv",
    "wrong": [
      "V/V",
      "I",
      "V"
    ],
    "explanation": "Fa minör, paralel Do minörün dördüncü derece akorudur.",
    "source": "https://musictheory.pugetsound.edu/mt21c/ModeMixtureSection.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-01",
      "title": "Tonal beklenti ve kromatik renk"
    },
    "lessonTitle": "Tonal beklenti ve kromatik renk",
    "feedGroupKey": "v56-muzik-mod-karisimi",
    "feedHidden": false,
    "feedCard": {
      "title": "Paralel minörden ödünç alınan akor",
      "text": "Majör bir pasaj, aynı tonik üzerine kurulu minör diziden bir akor ödünç alabilir. Do majörde Fa-La bemol-Do akorunun kullanılması, paralel Do minörün dördüncü derece akoruyla ilişkilendirilebilir. Bu, ilgili minör olan La minöre geçmekle aynı değildir. Ödünç akorun varlığı bütün parçanın minör olduğu anlamına da gelmez. Tonik ortaklığı, değişen derece ve akorun çevresindeki bağlam birlikte okunmalıdır. Kromatik sesleri tek başına hata saymak, armonik renk olanaklarını gözden kaçırır.",
      "source": "https://musictheory.pugetsound.edu/mt21c/ModeMixtureSection.html",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-muzik-t01-q5",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Paralel minörden ödünç alınan akor",
    "text": "Do majörün paralel minörü Do minör, ilgili minörü ise La minördür.",
    "blank": "La minördür",
    "wrong": [
      "Re minördür",
      "Sol minördür",
      "Fa minördür"
    ],
    "explanation": "Paralel ilişki aynı toniği; ilgili ilişki aynı donanımı paylaşır.",
    "source": "https://musictheory.pugetsound.edu/mt21c/ModeMixtureSection.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-01",
      "title": "Tonal beklenti ve kromatik renk"
    },
    "lessonTitle": "Tonal beklenti ve kromatik renk",
    "feedGroupKey": "v56-muzik-mod-karisimi",
    "feedHidden": true
  },
  {
    "key": "v56-muzik-t02-q1",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Aynı fikrin nota sürelerini büyütmek",
    "text": "Çeyrek-sekizlik-sekizlik motifinin bütün süreleri ikiyle çarpıldığında yarım-çeyrek-çeyrek elde edilir.",
    "blank": "yarım-çeyrek-çeyrek",
    "wrong": [
      "çeyrek-çeyrek-yarım",
      "sekizlik-onaltılık-onaltılık",
      "birlik-yarım-yarım"
    ],
    "explanation": "Her nota kendi süresinin iki katına çıkar; sıralama korunur.",
    "source": "https://musictheory.pugetsound.edu/mt21c/MelodicAlteration.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-02",
      "title": "Melodik fikri dönüştürmek"
    },
    "lessonTitle": "Melodik fikri dönüştürmek",
    "feedGroupKey": "v56-muzik-ritmik-buyutme",
    "feedHidden": false,
    "feedCard": {
      "title": "Aynı fikrin nota sürelerini büyütmek",
      "text": "Bir motifin bütün nota sürelerini aynı katsayıyla uzatmak ritmik büyütmedir. Çeyrek-sekizlik-sekizlik düzeni iki kat süreyle yarım-çeyrek-çeyrek olur; sürelerin kendi aralarındaki oran korunur. Bu işlem, tempo işaretini zorunlu olarak değiştirmez. Aynı motif farklı zaman ölçeğinde duyulabilir. Yalnız bir notayı uzatmak ise aynı düzenli büyütme değildir; ritmik oranı da değiştirir. Analizde toplam süreyi, oranları ve tempo vuruşunun neyi temsil ettiğini ayrı ayrı kontrol etmek gerekir.",
      "source": "https://musictheory.pugetsound.edu/mt21c/MelodicAlteration.html",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-muzik-t02-q2",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Aynı fikrin nota sürelerini büyütmek",
    "text": "Bir motifin süreleri aynı katsayıyla uzatıldığında notalar arasındaki süre oranları korunur.",
    "blank": "korunur",
    "wrong": [
      "zorunlu olarak tersine döner",
      "zorunlu olarak eşitlenir",
      "ölçü sayısıyla özdeşleşir"
    ],
    "explanation": "Eş oranlı ölçekleme, göreli süre ilişkisini değiştirmez.",
    "source": "https://musictheory.pugetsound.edu/mt21c/MelodicAlteration.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-02",
      "title": "Melodik fikri dönüştürmek"
    },
    "lessonTitle": "Melodik fikri dönüştürmek",
    "feedGroupKey": "v56-muzik-ritmik-buyutme",
    "feedHidden": true
  },
  {
    "key": "v56-muzik-t02-q3",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Aynı fikrin nota sürelerini büyütmek",
    "text": "Tempo sabitken her notanın süresini iki katına çıkaran düzenleme, motifin toplam süresini de iki katına çıkarır.",
    "blank": "iki katına",
    "wrong": [
      "yarısına",
      "dörtte birine",
      "dört katına"
    ],
    "explanation": "Toplam, aynı katsayıyla çarpılan terimlerin toplamıdır.",
    "source": "https://musictheory.pugetsound.edu/mt21c/MelodicAlteration.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-02",
      "title": "Melodik fikri dönüştürmek"
    },
    "lessonTitle": "Melodik fikri dönüştürmek",
    "feedGroupKey": "v56-muzik-ritmik-buyutme",
    "feedHidden": true,
    "acceptedAnswers": [
      "2 katına"
    ]
  },
  {
    "key": "v56-muzik-t02-q4",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Yönü çevirmek ile notaları sondan okumak",
    "text": "Yukarı ikili ardından aşağı üçlü giden motifin yönlerini aynalamak, aşağı ikili ardından yukarı üçlü hareket verir.",
    "blank": "aşağı ikili ardından yukarı üçlü",
    "wrong": [
      "yukarı ikili ardından aşağı üçlü",
      "aşağı üçlü ardından yukarı ikili",
      "yukarı üçlü ardından aşağı ikili"
    ],
    "explanation": "Terslemede her aralığın yönü çevrilir; olay sırası korunur.",
    "source": "https://musictheory.pugetsound.edu/mt21c/MelodicAlteration.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-02",
      "title": "Melodik fikri dönüştürmek"
    },
    "lessonTitle": "Melodik fikri dönüştürmek",
    "feedGroupKey": "v56-muzik-melodik-tersleme",
    "feedHidden": false,
    "feedCard": {
      "title": "Yönü çevirmek ile notaları sondan okumak",
      "text": "Melodik terslemede yukarı yönelen aralıklar aşağı, aşağı yönelenler yukarı çevrilir. Geriye çalma ise nota sırasını sondan başa alır; iki işlem aynı değildir. Tonal terslemede dizinin sesleri korunurken aralık niteliği uyarlanabilir; gerçek terslemede aralık niteliği de aynalanır. Bu nedenle yalnız ilk ve son notayı karşılaştırarak dönüşümün türü belirlenmez. Motifin aralık yönlerini ve sırasını ayrı çizelgeler halinde incelemek, benzer duyulan dönüşümleri ayırmayı kolaylaştırır.",
      "source": "https://musictheory.pugetsound.edu/mt21c/MelodicAlteration.html",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-muzik-t02-q5",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Yönü çevirmek ile notaları sondan okumak",
    "text": "Bir motifte yalnız nota sırasını sondan başa çevirmek geriye çalma işlemidir.",
    "blank": "geriye çalma",
    "wrong": [
      "ritmik büyütme",
      "aralık yönlerini aynalama",
      "aynı aralıklarla başka perdeye taşıma"
    ],
    "explanation": "Bu dönüşüm aralık yönlerini tek tek aynalamakla aynı işlem değildir.",
    "source": "https://musictheory.pugetsound.edu/mt21c/MelodicAlteration.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-02",
      "title": "Melodik fikri dönüştürmek"
    },
    "lessonTitle": "Melodik fikri dönüştürmek",
    "feedGroupKey": "v56-muzik-melodik-tersleme",
    "feedHidden": true
  },
  {
    "key": "v56-muzik-t03-q1",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "A-B-A dönüşü nasıl okunur?",
    "text": "Başlangıç, karşıt bölüm ve başlangıç malzemesinin dönüşünden oluşan temel üç bölmeli düzen A-B-A olarak gösterilir.",
    "blank": "A-B-A",
    "wrong": [
      "A-A-A",
      "A-B-C",
      "A-B"
    ],
    "explanation": "Üç bölmeli yapıda ilk bölüm karşıt orta bölümden sonra geri gelir.",
    "source": "https://musictheory.pugetsound.edu/mt21c/TernaryForm.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-03",
      "title": "Biçim ve armonik gerilim"
    },
    "lessonTitle": "Biçim ve armonik gerilim",
    "feedGroupKey": "v56-muzik-uclu-bicim",
    "feedHidden": false,
    "feedCard": {
      "title": "A-B-A dönüşü nasıl okunur?",
      "text": "Üç bölmeli biçimde ilk düşüncenin ardından karşıt bir bölüm gelir ve ilk malzeme geri döner. Bu dönüş A-B-A olarak özetlenebilir; her notanın birebir aynı olması gerekmez. Bölüm sayısı ile tekrar işaretlerinin sayısı da aynı değildir. Biçim analizinde tema, tonal kapanış ve bölümün bağımsızlığı birlikte incelenir. İki bölmeli yuvarlanmış biçimde ilk malzemenin geri dönmesi de mümkündür; yalnız geri dönüşü görmek yeterli olmaz. Bölümlerin kapsamı ve kapanışı yorumu belirler.",
      "source": "https://musictheory.pugetsound.edu/mt21c/TernaryForm.html",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-muzik-t03-q2",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "A-B-A dönüşü nasıl okunur?",
    "text": "Bir temanın geri dönmesi tek başına üç bölmeli biçimi kesin kanıtlamaz; bölüm yapısı da incelenir.",
    "blank": "bölüm yapısı",
    "wrong": [
      "yalnız çalgıların ses rengi",
      "yalnız eserin başlangıç temposu",
      "yalnız ilk temanın ses genişliği"
    ],
    "explanation": "Yuvarlanmış ikili biçimde de başlangıç malzemesinin dönüşü bulunabilir.",
    "source": "https://musictheory.pugetsound.edu/mt21c/TernaryForm.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-03",
      "title": "Biçim ve armonik gerilim"
    },
    "lessonTitle": "Biçim ve armonik gerilim",
    "feedGroupKey": "v56-muzik-uclu-bicim",
    "feedHidden": true
  },
  {
    "key": "v56-muzik-t03-q3",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "A-B-A dönüşü nasıl okunur?",
    "text": "İlk bölümün küçük süslemelerle geri gelmesi, bütün ilişkiler korunuyorsa aynı biçimsel işleve engel değildir.",
    "blank": "engel değildir",
    "wrong": [
      "kesin engeldir",
      "bütün malzemeyi tanınmaz kılar",
      "yapıyı zorunlu olarak dört bölmeli yapar"
    ],
    "explanation": "Biçimsel dönüş, her sesin değişmeden kopyalanması şartına indirgenmez.",
    "source": "https://musictheory.pugetsound.edu/mt21c/TernaryForm.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-03",
      "title": "Biçim ve armonik gerilim"
    },
    "lessonTitle": "Biçim ve armonik gerilim",
    "feedGroupKey": "v56-muzik-uclu-bicim",
    "feedHidden": true
  },
  {
    "key": "v56-muzik-t03-q4",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Hazırlık, gecikme ve çözülme",
    "text": "Hazırlanan sesin akor değişiminde tutulup ardından aşağı basamakla çözülmesi askıda ses örüntüsüne uygundur.",
    "blank": "askıda ses",
    "wrong": [
      "geçiş sesi",
      "komşu ses",
      "kaçış sesi"
    ],
    "explanation": "Hazırlık, gecikmiş uyumsuzluk ve çözülme birlikte değerlendirilir.",
    "source": "https://musictheory.pugetsound.edu/mt21c/Suspension.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-03",
      "title": "Biçim ve armonik gerilim"
    },
    "lessonTitle": "Biçim ve armonik gerilim",
    "feedGroupKey": "v56-muzik-askida-ses",
    "feedHidden": false,
    "feedCard": {
      "title": "Hazırlık, gecikme ve çözülme",
      "text": "Askıda ses, önceki armoniden hazırlanan bir sesin akor değişiminde tutulmasıyla yeni armoni üzerinde geçici uyumsuzluk oluşturabilir. Ardından çoğunlukla basamakla aşağı çözülür. Dört-üç gibi adlandırmalar, basla oluşan aralığın çözülmesini anlatır. Her uyumsuz ses askıda ses değildir; önceki hazırlık ve çözülme süreci aranır. Sesi yalnız tek anda duyup etiketlemek yerine önceki ve sonraki hareketi izlemek, armoni analizinde bağlamın neden gerekli olduğunu gösterir.",
      "source": "https://musictheory.pugetsound.edu/mt21c/Suspension.html",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-muzik-t03-q5",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Hazırlık, gecikme ve çözülme",
    "text": "Dört-üç askıda sesinde rakamlar, ilgili sesin basla oluşturduğu aralığın değişimini belirtir.",
    "blank": "aralığın değişimini",
    "wrong": [
      "tempo değişimini",
      "ölçüdeki vuruş sayısını",
      "notanın ses yüksekliği adını"
    ],
    "explanation": "Numaralar basla oluşan aralık ve onun çözülmesiyle ilişkilidir.",
    "source": "https://musictheory.pugetsound.edu/mt21c/Suspension.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-03",
      "title": "Biçim ve armonik gerilim"
    },
    "lessonTitle": "Biçim ve armonik gerilim",
    "feedGroupKey": "v56-muzik-askida-ses",
    "feedHidden": true
  },
  {
    "key": "v56-muzik-t04-q1",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Bir üslup kuralını evrensel yasaya çevirmemek",
    "text": "Do-Sol aralığından iki ses de yukarı giderek Re-La aralığına geçiyorsa paralel tam beşli oluşur.",
    "blank": "paralel tam beşli",
    "wrong": [
      "ters hareket",
      "paralel üçlü",
      "eğik hareket"
    ],
    "explanation": "Her iki anda tam beşli vardır ve sesler aynı yönde ilerlemiştir.",
    "source": "https://musictheory.pugetsound.edu/mt21c/ObjectionableParallels.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-04",
      "title": "Çokseslilikte çizgilerin bağımsızlığı"
    },
    "lessonTitle": "Çokseslilikte çizgilerin bağımsızlığı",
    "feedGroupKey": "v56-muzik-paralel-besli",
    "feedHidden": false,
    "feedCard": {
      "title": "Bir üslup kuralını evrensel yasaya çevirmemek",
      "text": "Klasik armoninin belirli çok ses yazımı çalışmalarında paralel tam beşli ve oktavlardan kaçınılır; amaç ses çizgilerinin bağımsızlığını desteklemektir. İki sesin aynı yönde hareket etmesi tek başına yasak paralel beşli oluşturmaz; her iki anda oluşan aralık incelenmelidir. Üçlü aralıkların paralel ilerlemesi farklıdır. Bu kurallar belirli üslup ve alıştırma bağlamlarına aittir; bütün müzik geleneklerinin değişmez yasası gibi sunulmamalıdır. Analiz, hem aralık hesabını hem kullanılan yazım dilini içerir.",
      "source": "https://musictheory.pugetsound.edu/mt21c/ObjectionableParallels.html",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-muzik-t04-q2",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Bir üslup kuralını evrensel yasaya çevirmemek",
    "text": "İki ses aynı yönde ilerlerken her anda üçlü aralık taşıyorsa bunu otomatik paralel beşli saymak yanlıştır.",
    "blank": "yanlıştır",
    "wrong": [
      "zorunludur",
      "her tonal örnekte doğrudur",
      "üçlü ile beşliyi özdeşleştirir ve doğrudur"
    ],
    "explanation": "Hareket yönü kadar oluşan aralıkların niteliği de belirleyicidir.",
    "source": "https://musictheory.pugetsound.edu/mt21c/ObjectionableParallels.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-04",
      "title": "Çokseslilikte çizgilerin bağımsızlığı"
    },
    "lessonTitle": "Çokseslilikte çizgilerin bağımsızlığı",
    "feedGroupKey": "v56-muzik-paralel-besli",
    "feedHidden": true
  },
  {
    "key": "v56-muzik-t04-q3",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Bir üslup kuralını evrensel yasaya çevirmemek",
    "text": "Belirli klasik yazımda paralel oktavdan kaçınmayı bütün müzikler için zorunlu saymak, üslup bağlamını göz ardı eder.",
    "blank": "üslup bağlamını",
    "wrong": [
      "yalnız nota yazı sistemini",
      "yalnız çalgıların akordunu",
      "yalnız ölçü işaretini"
    ],
    "explanation": "Yazım kuralları tarihsel ve üslupsal amaçları içinde değerlendirilir.",
    "source": "https://musictheory.pugetsound.edu/mt21c/ObjectionableParallels.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-04",
      "title": "Çokseslilikte çizgilerin bağımsızlığı"
    },
    "lessonTitle": "Çokseslilikte çizgilerin bağımsızlığı",
    "feedGroupKey": "v56-muzik-paralel-besli",
    "feedHidden": true
  },
  {
    "key": "v56-muzik-t04-q4",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Bölümün görevi yalnız temasının adı değildir",
    "text": "Bir bölümün temel görevi iki kararlı bölüm arasında yönelme hazırlamaksa geçiş işlevi öne çıkar.",
    "blank": "geçiş",
    "wrong": [
      "yeniden serim",
      "tam kapanış",
      "ana tema sunumu"
    ],
    "explanation": "Yapısal işlev, malzemenin bütün içindeki görevini açıklar.",
    "source": "https://musictheory.pugetsound.edu/mt21c/FourStructuralFunctions.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-04",
      "title": "Çokseslilikte çizgilerin bağımsızlığı"
    },
    "lessonTitle": "Çokseslilikte çizgilerin bağımsızlığı",
    "feedGroupKey": "v56-muzik-yapisal-islev",
    "feedHidden": false,
    "feedCard": {
      "title": "Bölümün görevi yalnız temasının adı değildir",
      "text": "Bir bölüm yeni bir düşünce sunabilir, başka bölüme geçişi hazırlayabilir, önceki malzemeyi geliştirebilir veya kapanış işlevi görebilir. Bu yapısal roller, yalnız A ve B harfleriyle bölüm saymaktan farklı bir okuma sağlar. Aynı motif farklı bağlamlarda farklı görev üstlenebilir. Kararlılık, kadans, tekrar ve dönüşüm süreçleri birlikte dinlenir. Geçişte kullanılan birkaç ölçünün kendi başına bağımsız ana tema olduğunu varsaymak, malzemenin ne olduğuyla yapıda ne yaptığı arasındaki ayrımı kaybettirir.",
      "source": "https://musictheory.pugetsound.edu/mt21c/FourStructuralFunctions.html",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-muzik-t04-q5",
    "course": "Müzik",
    "author": "lessogro",
    "topic": "Bölümün görevi yalnız temasının adı değildir",
    "text": "Aynı motifin hem ana sunumda hem geçişte kullanılması, melodik kimlik korunurken yapısal işlevin değişebileceğini gösterir.",
    "blank": "yapısal işlevin",
    "wrong": [
      "motifi tanıtan aralık dizisinin",
      "motifin göreli ritmik oranlarının",
      "melodik kimliğin zorunlu olarak"
    ],
    "explanation": "Bir malzemenin tanınabilir kalması, her bağlamda aynı yapısal işi üstlendiği anlamına gelmez. Sunum ve geçiş farklı işlevlerdir.",
    "source": "https://musictheory.pugetsound.edu/mt21c/FourStructuralFunctions.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-muzik-04",
      "title": "Çokseslilikte çizgilerin bağımsızlığı"
    },
    "lessonTitle": "Çokseslilikte çizgilerin bağımsızlığı",
    "feedGroupKey": "v56-muzik-yapisal-islev",
    "feedHidden": true
  },
  {
    "key": "v56-mimari-t01-q1",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Hava sızdırmazlığı ile buhar direnci aynı değildir",
    "text": "Bir membran buhar difüzyonuna dirençli olsa da ekleri açıksa hava sızdırmazlığı sağladığı kesin değildir.",
    "blank": "kesin değildir",
    "wrong": [
      "her durumda kesindir",
      "yalnız düşük sıcaklıkta belirsizdir",
      "yalnız yüksek nemde belirsizdir"
    ],
    "explanation": "Buhar direnci ile hava bariyerinin sürekliliği ayrı özelliklerdir.",
    "source": "https://bsesc.energy.gov/energy-basics/building-enclosure-air-barriers-vs-vapor-barriers-continuous-sealed-wrb-walls",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-01",
      "title": "Yapı kabuğunda hava ve nem"
    },
    "lessonTitle": "Yapı kabuğunda hava ve nem",
    "feedGroupKey": "v56-mimari-hava-buhar-ayrimi",
    "feedHidden": false,
    "feedCard": {
      "title": "Hava sızdırmazlığı ile buhar direnci aynı değildir",
      "text": "Hava bariyeri, basınç farkıyla çatlaklardan ilerleyen hava akımını sınırlar. Buhar geciktirici ise malzeme içinden su buharı difüzyonunu azaltır. Aynı katman iki görevi üstlenebilir; fakat birindeki başarısı diğerini kanıtlamaz. Ek yerlerinin sürekliliği hava kontrolünde belirleyicidir. Çok buhar dirençli bir malzemenin yanlış yerde kullanılması kuruma yolunu da daraltabilir. Katman sırası iklim, iç koşullar ve tüm kesitin davranışıyla değerlendirilir; tek bir duvar tarifini bütün iklimlere taşımak doğru değildir.",
      "source": "https://bsesc.energy.gov/energy-basics/building-enclosure-air-barriers-vs-vapor-barriers-continuous-sealed-wrb-walls",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-mimari-t01-q2",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Hava sızdırmazlığı ile buhar direnci aynı değildir",
    "text": "Çatlaklardan basınç farkıyla taşınan nemi sınırlamada öncelikle hava bariyerinin sürekliliği incelenir.",
    "blank": "hava bariyerinin sürekliliği",
    "wrong": [
      "yalnız malzemenin buhar difüzyon direnci",
      "yalnız yalıtımın ısıl iletkenliği",
      "yalnız kaplamanın su emme katsayısı"
    ],
    "explanation": "Hava akımının kesilmesi süreklilik ve birleşim ayrıntılarına bağlıdır.",
    "source": "https://bsesc.energy.gov/energy-basics/building-enclosure-air-barriers-vs-vapor-barriers-continuous-sealed-wrb-walls",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-01",
      "title": "Yapı kabuğunda hava ve nem"
    },
    "lessonTitle": "Yapı kabuğunda hava ve nem",
    "feedGroupKey": "v56-mimari-hava-buhar-ayrimi",
    "feedHidden": true
  },
  {
    "key": "v56-mimari-t01-q3",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Hava sızdırmazlığı ile buhar direnci aynı değildir",
    "text": "Aynı kesitte hem hava akımı hem buhar difüzyonu değerlendiriliyorsa iki farklı taşıma mekanizması ele alınır.",
    "blank": "iki farklı taşıma mekanizması",
    "wrong": [
      "tek bir difüzyon mekanizması",
      "aynı hava akımının iki farklı adı",
      "yalnız ısı iletiminin iki türü"
    ],
    "explanation": "Hava ile nem taşınımı ve malzeme içinden difüzyon birbirine indirgenmez.",
    "source": "https://bsesc.energy.gov/energy-basics/building-enclosure-air-barriers-vs-vapor-barriers-continuous-sealed-wrb-walls",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-01",
      "title": "Yapı kabuğunda hava ve nem"
    },
    "lessonTitle": "Yapı kabuğunda hava ve nem",
    "feedGroupKey": "v56-mimari-hava-buhar-ayrimi",
    "feedHidden": true
  },
  {
    "key": "v56-mimari-t01-q4",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Yoğuşmayı yalnız oda sıcaklığıyla açıklamamak",
    "text": "Çiy noktası 12 °C olan hava 9 °C yüzeye temas ediyorsa yüzeyde yoğuşma riski vardır.",
    "blank": "yoğuşma riski vardır",
    "wrong": [
      "yoğuşma ancak yüzey 12 °C üstüne çıkınca başlar",
      "yoğuşma yalnız odanın tamamında bağıl nem %100 ise başlar",
      "yoğuşma için yüzeyin mutlaka 0 °C altına düşmesi gerekir"
    ],
    "explanation": "9 °C, verilen 12 °C çiy noktasının altındadır.",
    "source": "https://www.energy.gov/eere/buildings/articles/building-america-best-practices-series-volume-12-energy-renovations",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-01",
      "title": "Yapı kabuğunda hava ve nem"
    },
    "lessonTitle": "Yapı kabuğunda hava ve nem",
    "feedGroupKey": "v56-mimari-yuzey-yogusmasi",
    "feedHidden": false,
    "feedCard": {
      "title": "Yoğuşmayı yalnız oda sıcaklığıyla açıklamamak",
      "text": "Havadaki su buharı miktarı ile yüzey sıcaklığı birlikte önemlidir. Bir yüzeyin sıcaklığı çevresindeki havanın çiy noktasının altına düştüğünde yoğuşma riski oluşur. Aynı odada soğuk bir köşe ıslanırken daha sıcak duvar kuru kalabilir. Bu gözlem bütün odanın aynı sıcaklıkta olduğu varsayımıyla açıklanamaz. Nem kaynağı, hava hareketi ve yüzey sıcaklıkları birlikte araştırılır. Verilen çiy noktasıyla yüzey sıcaklığını karşılaştırmak, yalnız termostat değerine bakmaktan daha anlamlıdır.",
      "source": "https://www.energy.gov/eere/buildings/articles/building-america-best-practices-series-volume-12-energy-renovations",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-mimari-t01-q5",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Yoğuşmayı yalnız oda sıcaklığıyla açıklamamak",
    "text": "Aynı odada yalnız soğuk köşede damlacık görülmesi, yerel yüzey sıcaklığının da incelenmesini gerektirir.",
    "blank": "yerel yüzey sıcaklığının",
    "wrong": [
      "yalnız odanın ortalama hava sıcaklığının",
      "yalnız duvarın toplam kalınlığının",
      "yalnız camın ışık geçirgenliğinin"
    ],
    "explanation": "Oda hava sıcaklığı bütün yüzeylerin sıcaklığına eşit olmak zorunda değildir.",
    "source": "https://www.energy.gov/eere/buildings/articles/building-america-best-practices-series-volume-12-energy-renovations",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-01",
      "title": "Yapı kabuğunda hava ve nem"
    },
    "lessonTitle": "Yapı kabuğunda hava ve nem",
    "feedGroupKey": "v56-mimari-yuzey-yogusmasi",
    "feedHidden": true
  },
  {
    "key": "v56-mimari-t02-q1",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Binanın yapımı ile kullanımı farklı emisyon kaynaklarıdır",
    "text": "Çimento üretiminden kaynaklanan emisyon, bina değerlendirmesinde gömülü karbon kapsamındadır.",
    "blank": "gömülü karbon",
    "wrong": [
      "işletmede enerjiye bağlı karbon",
      "yalnız kullanım sonu bertaraf karbonu",
      "binanın kullanımdaki doğrudan yakıt karbonu"
    ],
    "explanation": "Malzemenin üretim aşaması gömülü etkiye dahildir.",
    "source": "https://www.energy.gov/sites/default/files/2024-02/bto-abc-embodied-carbon-reduction-022824.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-02",
      "title": "Yaşam döngüsüyle çevresel karşılaştırma"
    },
    "lessonTitle": "Yaşam döngüsüyle çevresel karşılaştırma",
    "feedGroupKey": "v56-mimari-gomulu-isletme",
    "feedHidden": false,
    "feedCard": {
      "title": "Binanın yapımı ile kullanımı farklı emisyon kaynaklarıdır",
      "text": "Malzemenin üretilmesi, taşınması, kurulması ve ömrü boyunca yenilenmesi gömülü karbon değerlendirmesine girer. Kullanım sırasında ısıtma, soğutma ve elektrikten kaynaklanan emisyonlar işletme tarafındadır. Enerji verimli bir bina için gömülü emisyonların da kendiliğinden düşük olduğu söylenemez. Hesapta yaşam süresi, enerji sistemi ve hangi aşamaların dahil edildiği belirtilmelidir. İki projenin yalnız bir yıllık elektrik tüketimini karşılaştırmak, bütün yaşam döngüsündeki toplam etkiyi belirlemeye yetmez.",
      "source": "https://www.energy.gov/sites/default/files/2024-02/bto-abc-embodied-carbon-reduction-022824.pdf",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-mimari-t02-q2",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Binanın yapımı ile kullanımı farklı emisyon kaynaklarıdır",
    "text": "Binanın kullanımı sırasında ısıtma enerjisinin yol açtığı emisyon işletme karbonu kapsamında değerlendirilir.",
    "blank": "işletme karbonu",
    "wrong": [
      "malzeme üretim karbonu",
      "yapım aşaması karbonu",
      "kullanım sonu karbonu"
    ],
    "explanation": "Enerji tüketiminin kullanım aşaması işletme etkisidir.",
    "source": "https://www.energy.gov/sites/default/files/2024-02/bto-abc-embodied-carbon-reduction-022824.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-02",
      "title": "Yaşam döngüsüyle çevresel karşılaştırma"
    },
    "lessonTitle": "Yaşam döngüsüyle çevresel karşılaştırma",
    "feedGroupKey": "v56-mimari-gomulu-isletme",
    "feedHidden": true
  },
  {
    "key": "v56-mimari-t02-q3",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Binanın yapımı ile kullanımı farklı emisyon kaynaklarıdır",
    "text": "Bir projede yapım 80, kullanım 120; diğerinde yapım 110, kullanım 70 birimse bu iki aşamanın toplamı ikinci projede daha düşüktür.",
    "blank": "ikinci projede",
    "wrong": [
      "ilk projede",
      "ikisinde de eşit",
      "aynı birimler verilse de hesaplanamaz"
    ],
    "explanation": "Aynı sınır ve birimde toplamlar 200 ve 180 olur; bu karşılaştırma diğer aşamaları kapsadığı iddiasını taşımaz.",
    "source": "https://www.energy.gov/sites/default/files/2024-02/bto-abc-embodied-carbon-reduction-022824.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-02",
      "title": "Yaşam döngüsüyle çevresel karşılaştırma"
    },
    "lessonTitle": "Yaşam döngüsüyle çevresel karşılaştırma",
    "feedGroupKey": "v56-mimari-gomulu-isletme",
    "feedHidden": true
  },
  {
    "key": "v56-mimari-t02-q4",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Eşdeğer hizmeti karşılaştırmak",
    "text": "Aynı alanı 20 yıl koruma hedefinde A kaplaması 10 yılda yenileniyorsa ilk uygulama dahil iki uygulama gerekir.",
    "blank": "iki uygulama",
    "wrong": [
      "bir uygulama",
      "üç uygulama",
      "dört uygulama"
    ],
    "explanation": "İlk kaplama ilk on yılı, onuncu yıldaki yenileme ikinci on yılı kapsar.",
    "source": "https://nvlpubs.nist.gov/nistpubs/TechnicalNotes/NIST.TN.2032.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-02",
      "title": "Yaşam döngüsüyle çevresel karşılaştırma"
    },
    "lessonTitle": "Yaşam döngüsüyle çevresel karşılaştırma",
    "feedGroupKey": "v56-mimari-islevsel-birim",
    "feedHidden": false,
    "feedCard": {
      "title": "Eşdeğer hizmeti karşılaştırmak",
      "text": "Yaşam döngüsü karşılaştırmasında iki seçenek aynı işlevi ne kadar süreyle sağlıyor sorusu sorulur. Bir kilogram malzemenin etkisi düşük diye aynı alanı örten ve aynı ömrü sağlayan sistemin etkisi de düşük sayılamaz. Kaplama kalınlığı, yenileme sayısı ve kullanım süresi sonucu değiştirebilir. İşlevsel birim, örneğin belirli süre boyunca belirli alanın kaplanması gibi eşdeğer hizmeti tarif eder. Böylece ürün miktarıyla hizmet miktarı karıştırılmaz; sistem sınırları da karşılaştırılabilir tutulur.",
      "source": "https://nvlpubs.nist.gov/nistpubs/TechnicalNotes/NIST.TN.2032.pdf",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-mimari-t02-q5",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Eşdeğer hizmeti karşılaştırmak",
    "text": "Farklı kalınlıkta ürünleri yalnız kilogram başına etkiyle sıralamak, sağlanan eşdeğer hizmeti gözden kaçırabilir.",
    "blank": "eşdeğer hizmeti",
    "wrong": [
      "yalnız taşınan ürün kütlesini",
      "yalnız ilk uygulamanın emisyonunu",
      "yalnız ilk tedarik miktarını"
    ],
    "explanation": "Hizmet alanı, performans ve süre eşitlenmeden ürün yoğunluğu yeterli ölçüt değildir.",
    "source": "https://nvlpubs.nist.gov/nistpubs/TechnicalNotes/NIST.TN.2032.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-02",
      "title": "Yaşam döngüsüyle çevresel karşılaştırma"
    },
    "lessonTitle": "Yaşam döngüsüyle çevresel karşılaştırma",
    "feedGroupKey": "v56-mimari-islevsel-birim",
    "feedHidden": true
  },
  {
    "key": "v56-mimari-t03-q1",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Oda içindeki yankılanma, komşuya geçen ses değildir",
    "text": "Kaynak sustuktan sonra sesin oda içinde uzun sürmesi çınlama süresi ile ilişkilidir.",
    "blank": "çınlama süresi",
    "wrong": [
      "yapı elemanının ses geçiş kaybı",
      "açık havadaki geometrik yayılım kaybı",
      "tek yansımanın gecikme süresi"
    ],
    "explanation": "Oda içindeki yansımaların sönümü çınlama davranışını belirler.",
    "source": "https://www.gsa.gov/governmentwide-initiatives/federal-highperformance-buildings/highperformance-building-clearinghouse/health/indoor-environmental-quality",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-03",
      "title": "Mekanda ses ve ışık konforu"
    },
    "lessonTitle": "Mekanda ses ve ışık konforu",
    "feedGroupKey": "v56-mimari-cinlama-yalitim",
    "feedHidden": false,
    "feedCard": {
      "title": "Oda içindeki yankılanma, komşuya geçen ses değildir",
      "text": "Çınlama, kaynak sustuktan sonra ses enerjisinin oda içinde sürmesidir. Yutucu yüzeyler bu süreyi azaltabilir. Ses yalıtımı ise sesin bölmelerden başka mekana geçişini sınırlar. Duvara yutucu kaplama eklemek, bölmenin tüm ses geçiş yollarını çözdüğü anlamına gelmez. Kapı aralığı ve yan iletim gibi yollar ayrı incelenir. Bir sınıfta konuşmanın anlaşılabilirliği için oda akustiği, bitişik sınıftan gelen ses için ayırıcı sistem değerlendirilir; aynı kelimeyle iki farklı sorunu gizlememek gerekir.",
      "source": "https://www.gsa.gov/governmentwide-initiatives/federal-highperformance-buildings/highperformance-building-clearinghouse/health/indoor-environmental-quality",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-mimari-t03-q2",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Oda içindeki yankılanma, komşuya geçen ses değildir",
    "text": "Tavana yutucu eklemek oda çınlamasını azaltabilir; komşu odaya ses geçişini tek başına çözdüğünü kanıtlamaz.",
    "blank": "kanıtlamaz",
    "wrong": [
      "yutucu kalınlığı yeterliyse kesin kanıtlar",
      "orta frekanslarda her zaman kanıtlar",
      "kaynak sesi değişmediyse kesin kanıtlar"
    ],
    "explanation": "Yutuculuk ve mekanlar arası ses yalıtımı farklı performanslardır.",
    "source": "https://www.gsa.gov/governmentwide-initiatives/federal-highperformance-buildings/highperformance-building-clearinghouse/health/indoor-environmental-quality",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-03",
      "title": "Mekanda ses ve ışık konforu"
    },
    "lessonTitle": "Mekanda ses ve ışık konforu",
    "feedGroupKey": "v56-mimari-cinlama-yalitim",
    "feedHidden": true
  },
  {
    "key": "v56-mimari-t03-q3",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Oda içindeki yankılanma, komşuya geçen ses değildir",
    "text": "Kapısı açık iki oda arasında duvar malzemesini güçlendirmek, açık kapıdaki iletim yolunu ortadan kaldırmaz.",
    "blank": "ortadan kaldırmaz",
    "wrong": [
      "duvarın kütlesi artınca ortadan kaldırır",
      "düşük frekanslar için kesin kaldırır",
      "duvar yutucuysa mutlaka ortadan kaldırır"
    ],
    "explanation": "Ses kontrolünde en zayıf geçiş yolları ve sistemin bütünü dikkate alınır.",
    "source": "https://www.gsa.gov/governmentwide-initiatives/federal-highperformance-buildings/highperformance-building-clearinghouse/health/indoor-environmental-quality",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-03",
      "title": "Mekanda ses ve ışık konforu"
    },
    "lessonTitle": "Mekanda ses ve ışık konforu",
    "feedGroupKey": "v56-mimari-cinlama-yalitim",
    "feedHidden": true
  },
  {
    "key": "v56-mimari-t03-q4",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Daha çok ışık her zaman daha iyi görme değildir",
    "text": "Çalışma yüzeyi yeterince aydınlıkken görüşteki çok parlak pencere rahatsızlık oluşturuyorsa kamaşma kontrolü incelenmelidir.",
    "blank": "kamaşma kontrolü",
    "wrong": [
      "yalnız yatay aydınlık düzeyini artırma",
      "yalnız lambaların renk sıcaklığını değiştirme",
      "yalnız ortalama aydınlığı iki katına çıkarma"
    ],
    "explanation": "Aydınlığın varlığı dağılım ve parlaklık farklarının uygun olduğunu garanti etmez.",
    "source": "https://www.energy.gov/articles/energy-101-daylighting",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-03",
      "title": "Mekanda ses ve ışık konforu"
    },
    "lessonTitle": "Mekanda ses ve ışık konforu",
    "feedGroupKey": "v56-mimari-gunisigi-kamasma",
    "feedHidden": false,
    "feedCard": {
      "title": "Daha çok ışık her zaman daha iyi görme değildir",
      "text": "Gün ışığı tasarımında yalnız pencere alanı değil, ışığın dağılımı ve doğrudan güneşin görüş alanına gelişi değerlendirilir. Parlak pencereyle ekran arasındaki büyük aydınlık farkı kamaşma yaratabilir. Gölgeleme ve kontrollü ışık dağılımı, çalışma yüzeyini aydınlatırken görsel konforu korumayı hedefler. Her cephede aynı pencereyi büyütmek yön, iklim ve kullanım farklarını yok sayar. Aydınlık miktarıyla kamaşma kontrolünün ayrı hedefler olduğunu bilmek, bir tasarımın artılarını ve eksilerini birlikte okumayı sağlar.",
      "source": "https://www.energy.gov/articles/energy-101-daylighting",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-mimari-t03-q5",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Daha çok ışık her zaman daha iyi görme değildir",
    "text": "Cam özellikleri, yalıtım ve oda ölçüleri aynı olan doğu ve kuzey cephelerinde pencereyi aynı oranda büyütmek, yön ve güneş koşullarındaki farkları göz ardı edebilir.",
    "blank": "yön ve güneş koşullarındaki",
    "wrong": [
      "camın ısı geçirgenliği değerindeki",
      "camın görünür ışık geçirgenliği değerindeki",
      "duvarın ısıl direncindeki"
    ],
    "explanation": "Gün ışığı tasarımı cephe yönü ve kullanım bağlamına göre değerlendirilir.",
    "source": "https://www.energy.gov/articles/energy-101-daylighting",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-03",
      "title": "Mekanda ses ve ışık konforu"
    },
    "lessonTitle": "Mekanda ses ve ışık konforu",
    "feedGroupKey": "v56-mimari-gunisigi-kamasma",
    "feedHidden": true
  },
  {
    "key": "v56-mimari-t04-q1",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Taşıyıcı güvenliği ile eşya riskini ayırmak",
    "text": "Taşıyıcı hasarı bulunmayan bir odada sabitlenmemiş yüksek dolap devrilmesi yapısal olmayan tehlikedir.",
    "blank": "yapısal olmayan",
    "wrong": [
      "taşıyıcı sistem kaynaklı yapısal",
      "zemin taşıma gücü kaynaklı jeoteknik",
      "zemin sıvılaşmasına bağlı"
    ],
    "explanation": "Eşya ve donatı kaynaklı tehlikeler taşıyıcı sistemden ayrı değerlendirilir.",
    "source": "https://www.afad.gov.tr/kurumlar/afad.gov.tr/3495/xfiles/sozluk.pdf",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-04",
      "title": "Mekansal riskleri birlikte okumak"
    },
    "lessonTitle": "Mekansal riskleri birlikte okumak",
    "feedGroupKey": "v56-mimari-yapisal-olmayan",
    "feedHidden": false,
    "feedCard": {
      "title": "Taşıyıcı güvenliği ile eşya riskini ayırmak",
      "text": "Kolon ve kirişlerin hasar görmesi taşıyıcı sistemle ilgilidir. Buna karşılık dolap devrilmesi, asılı donatı düşmesi veya cam kırılması yapısal olmayan tehlikelerdendir. Taşıyıcının yeterli olması bu ikinci grubun kendiliğinden güvenli olduğu anlamına gelmez. Risk envanterinde hangi elemanın nasıl zarar verebileceği ve hangi dolaşım alanını etkilediği kaydedilir. Sabitlemenin ayrıntıları uzmanlık gerektirebilir; taşıyıcıya veya tesisata zarar veren gelişigüzel müdahale güvenlik önlemi sayılamaz. Bu kart bir uygulama projesi değil, risk türlerini ayırma alıştırmasıdır.",
      "source": "https://www.afad.gov.tr/kurumlar/afad.gov.tr/3495/xfiles/sozluk.pdf",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-mimari-t04-q2",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Taşıyıcı güvenliği ile eşya riskini ayırmak",
    "text": "Bir kolonun taşıma kapasitesindeki yetersizlik ile rafın devrilmesini aynı risk türü saymak doğru değildir.",
    "blank": "doğru değildir",
    "wrong": [
      "aynı depremde oluştukları için doğrudur",
      "aynı odada bulundukları için doğrudur",
      "ikisi de yaralanma doğuruyorsa doğrudur"
    ],
    "explanation": "İlki yapısal kapasite, ikincisi yapısal olmayan eleman davranışıyla ilgilidir.",
    "source": "https://www.afad.gov.tr/kurumlar/afad.gov.tr/3495/xfiles/sozluk.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-04",
      "title": "Mekansal riskleri birlikte okumak"
    },
    "lessonTitle": "Mekansal riskleri birlikte okumak",
    "feedGroupKey": "v56-mimari-yapisal-olmayan",
    "feedHidden": true
  },
  {
    "key": "v56-mimari-t04-q3",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Taşıyıcı güvenliği ile eşya riskini ayırmak",
    "text": "Taşıyıcı sistemin güvenli bulunması, bütün iç donatının da güvenli olduğunu göstermez.",
    "blank": "göstermez",
    "wrong": [
      "bina az katlıysa kesin gösterir",
      "deprem yükü hesaplandıysa gösterir",
      "taşıyıcı hasar yoksa kesin gösterir"
    ],
    "explanation": "İki risk grubunun değerlendirmesi birbirinin yerine geçmez.",
    "source": "https://www.afad.gov.tr/kurumlar/afad.gov.tr/3495/xfiles/sozluk.pdf",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-04",
      "title": "Mekansal riskleri birlikte okumak"
    },
    "lessonTitle": "Mekansal riskleri birlikte okumak",
    "feedGroupKey": "v56-mimari-yapisal-olmayan",
    "feedHidden": true
  },
  {
    "key": "v56-mimari-t04-q4",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Yerleşimde yalnız tehlikeyi değil etkilediği yolu da görmek",
    "text": "Devrildiğinde tek çıkış kapısını kapatacak dolap için değerlendirme yalnız eşyanın kendisini değil tahliye yolunu da kapsamalıdır.",
    "blank": "tahliye yolunu",
    "wrong": [
      "yalnız dolabın düşey taşıma kapasitesini",
      "yalnız odadaki toplam eşya ağırlığını",
      "yalnız yapının taşıyıcı güvenliğini"
    ],
    "explanation": "Eşyanın konumu tehlikenin dolaşım ve çıkış üzerindeki etkisini değiştirir.",
    "source": "https://www.afad.gov.tr/kurumlar/afad.gov.tr/3478/xfiles/yapisalolmayanriskler.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-04",
      "title": "Mekansal riskleri birlikte okumak"
    },
    "lessonTitle": "Mekansal riskleri birlikte okumak",
    "feedGroupKey": "v56-mimari-tahliye-yolu",
    "feedHidden": false,
    "feedCard": {
      "title": "Yerleşimde yalnız tehlikeyi değil etkilediği yolu da görmek",
      "text": "Aynı eşyanın tehlikesi bulunduğu konuma göre farklı sonuçlar yaratabilir. Dolaşım yoluna devrilebilen bir dolap hem doğrudan yaralanmaya hem çıkışın engellenmesine yol açabilir. Yerleşim incelemesinde olası hareket, düşme alanı ve kaçış yoluyla ilişki birlikte düşünülür. Yalnız oda ortasındaki boş alanı ölçmek, kapı önündeki engeli görünmez kılmamalıdır. Risk azaltma; uygun konumlandırma, doğru sabitleme ve yolun açık tutulmasını birlikte ele alır. Burada belirli bir yönetmelik ölçüsü veya kişiye özel güvenlik onayı verilmez.",
      "source": "https://www.afad.gov.tr/kurumlar/afad.gov.tr/3478/xfiles/yapisalolmayanriskler.pdf",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-mimari-t04-q5",
    "course": "Mimari",
    "author": "lessogro",
    "topic": "Yerleşimde yalnız tehlikeyi değil etkilediği yolu da görmek",
    "text": "Oda ortası boş olsa da kapı önünün kapanabilmesi, yalnız toplam boş alanın güvenli tahliyeyi kanıtlamadığını gösterir.",
    "blank": "kanıtlamadığını",
    "wrong": [
      "mobilya hafifse kanıtladığını",
      "taşıyıcı hasarsızsa kanıtladığını",
      "oda alanı büyükse kanıtladığını"
    ],
    "explanation": "Boş alanın miktarı yanında sürekliliği ve çıkışa bağlantısı da gerekir.",
    "source": "https://www.afad.gov.tr/kurumlar/afad.gov.tr/3478/xfiles/yapisalolmayanriskler.pdf",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-mimari-04",
      "title": "Mekansal riskleri birlikte okumak"
    },
    "lessonTitle": "Mekansal riskleri birlikte okumak",
    "feedGroupKey": "v56-mimari-tahliye-yolu",
    "feedHidden": true
  },
  {
    "key": "v56-teknoloji-t01-q1",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "İkili arama hangi ön koşula dayanır?",
    "text": "Sıralı 1024 öğelik aralığı her adımda yarıya indirmek, boyutu bire düşürmek için 10 yarılama gerektirir.",
    "blank": "10",
    "wrong": [
      "9",
      "11",
      "1023"
    ],
    "explanation": "1024=2 üzeri 10; soru karşılaştırma uygulamasından bağımsız olarak aralık yarılama sayısını soruyor.",
    "source": "https://cs50.harvard.edu/x/shorts/binary_search/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-01",
      "title": "Algoritmalarda büyüme oranı"
    },
    "lessonTitle": "Algoritmalarda büyüme oranı",
    "feedGroupKey": "v56-teknoloji-ikili-arama",
    "feedHidden": false,
    "feedCard": {
      "title": "İkili arama hangi ön koşula dayanır?",
      "text": "İkili arama, sıralı bir aralıkta orta değere bakıp aranan değerin bulunamayacağı yarıyı eler. Bu eleme için sıralılık ön koşuldur. Her adımda yaklaşık yarıya inen aralık, eleman sayısı büyüdüğünde karşılaştırma sayısının logaritmik artmasını sağlar. Bir milyon öğe, bir milyon karşılaştırma anlamına gelmez. Ancak veriyi önce sıralamanın maliyeti ayrı düşünülmelidir. Sırasız tek bir listede aramayı hızlandırmak adına ortadaki öğeye bakıp yarısını atmak, doğru sonucu koruyan bir yöntem değildir.",
      "source": "https://cs50.harvard.edu/x/shorts/binary_search/",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-teknoloji-t01-q2",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "İkili arama hangi ön koşula dayanır?",
    "text": "İkili aramada orta değerden küçük olan hedef için üst yarıyı elemenin dayanağı listenin sıralı olmasıdır.",
    "blank": "sıralı olmasıdır",
    "wrong": [
      "öğe sayısının ikinin kuvveti olmasıdır",
      "bütün değerlerin birbirinden farklı olmasıdır",
      "öğelerin kesintisiz bellekte tutulmasıdır"
    ],
    "explanation": "Sıralı olmayan listede elenen yarıda hedef bulunabilir.",
    "source": "https://cs50.harvard.edu/x/shorts/binary_search/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-01",
      "title": "Algoritmalarda büyüme oranı"
    },
    "lessonTitle": "Algoritmalarda büyüme oranı",
    "feedGroupKey": "v56-teknoloji-ikili-arama",
    "feedHidden": true
  },
  {
    "key": "v56-teknoloji-t01-q3",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "İkili arama hangi ön koşula dayanır?",
    "text": "Eleman sayısı 2 üzeri 12 iken 2 üzeri 13 olduğunda aralığı bire düşürmek için yarılama sayısı bir artar.",
    "blank": "bir artar",
    "wrong": [
      "iki katına çıkar",
      "on iki artar",
      "değişmez"
    ],
    "explanation": "Logaritmik büyümede öğe sayısının iki katı bir ek yarılama demektir.",
    "source": "https://cs50.harvard.edu/x/shorts/binary_search/",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-01",
      "title": "Algoritmalarda büyüme oranı"
    },
    "lessonTitle": "Algoritmalarda büyüme oranı",
    "feedGroupKey": "v56-teknoloji-ikili-arama",
    "feedHidden": true
  },
  {
    "key": "v56-teknoloji-t01-q4",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Kodun iki döngü içermesi tek başına yeterli bilgi değildir",
    "text": "Dış döngü n, her dış adımda iç döngü n kez çalışıyorsa gövde toplam n² kez yürütülür.",
    "blank": "n²",
    "wrong": [
      "2n",
      "n(n−1)/2",
      "n·log₂n"
    ],
    "explanation": "Her n dış adım için n iç adım bulunduğundan çarpım alınır.",
    "source": "https://cs50.harvard.edu/x/2025/notes/3/",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-01",
      "title": "Algoritmalarda büyüme oranı"
    },
    "lessonTitle": "Algoritmalarda büyüme oranı",
    "feedGroupKey": "v56-teknoloji-ic-ice-dongu",
    "feedHidden": false,
    "acceptedAnswers": [
      "n^2",
      "n*n"
    ],
    "feedCard": {
      "title": "Kodun iki döngü içermesi tek başına yeterli bilgi değildir",
      "text": "Her biri n kez çalışan iç içe iki döngü, gövdeyi n çarpı n kez yürütür. Ardışık iki n döngüsü ise toplam 2n yürütmedir. Bu ayrım büyük-O analizinde karesel ve doğrusal büyümeyi ayırır. Sabit katsayılar asimptotik sınıfı değiştirmese de gerçek çalışma süresinde etkili olabilir. Döngünün sınırı, erken çıkış ve yapılan işlem incelenmeden yalnız girinti sayarak karmaşıklık belirlenmez. Analiz, algoritmanın neden o kadar işlem yaptığını açıklamalıdır.",
      "source": "https://cs50.harvard.edu/x/2025/notes/3/",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-teknoloji-t01-q5",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Kodun iki döngü içermesi tek başına yeterli bilgi değildir",
    "text": "Ardışık iki döngünün her biri n kez çalışıyorsa toplam 2n yürütme doğrusal büyüme sınıfındadır.",
    "blank": "doğrusal",
    "wrong": [
      "sabit",
      "karesel",
      "logaritmik"
    ],
    "explanation": "2n ile n aynı büyük-O sınıfındadır; iç içe olma durumu yoktur.",
    "source": "https://cs50.harvard.edu/x/2025/notes/3/",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-01",
      "title": "Algoritmalarda büyüme oranı"
    },
    "lessonTitle": "Algoritmalarda büyüme oranı",
    "feedGroupKey": "v56-teknoloji-ic-ice-dongu",
    "feedHidden": true
  },
  {
    "key": "v56-teknoloji-t02-q1",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Ya da sözcüğünün iki farklı mantığı",
    "text": "İki Boole girdinin ikisi de doğruysa XOR sonucu yanlıştır.",
    "blank": "yanlıştır",
    "wrong": [
      "doğrudur",
      "girdi sırasına göre değişir",
      "iki eşit girdide tanımsızdır"
    ],
    "explanation": "XOR yalnız tek doğru girdi bulunduğunda doğru olur.",
    "source": "https://docs.python.org/3/library/operator.html",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-02",
      "title": "Mantık ve metnin bilgisayardaki temsili"
    },
    "lessonTitle": "Mantık ve metnin bilgisayardaki temsili",
    "feedGroupKey": "v56-teknoloji-xor-veya",
    "feedHidden": false,
    "feedCard": {
      "title": "Ya da sözcüğünün iki farklı mantığı",
      "text": "Mantıksal VEYA, girdilerden en az biri doğruysa doğrudur; ikisinin doğru olması da yeterlidir. Özel veya, yani XOR, iki doğruluk değerinden yalnız biri doğruysa doğrudur. Bu nedenle iki koşulun aynı anda gerçekleşebildiği bir kuralda bu işlemler aynı sonucu vermez. Gündelik ya da sözcüğünün belirsizliğini gidermek için tüm durumlar yazılır. Bit işlemleriyle doğruluk değerleri üzerinden kurulan modelin de karıştırılmaması gerekir; bu kart yalnız iki Boole girdiyi değerlendirir.",
      "source": "https://docs.python.org/3/library/operator.html",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-teknoloji-t02-q2",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Ya da sözcüğünün iki farklı mantığı",
    "text": "İki girdi de doğruyken kapsayıcı VEYA doğru, XOR yanlış sonuç verir.",
    "blank": "XOR",
    "wrong": [
      "VEYA",
      "VE",
      "XNOR"
    ],
    "explanation": "İki işlem bu satırda ayrılır: kapsayıcı VEYA her iki doğrunun birlikte bulunmasına izin verir.",
    "source": "https://docs.python.org/3/library/operator.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-02",
      "title": "Mantık ve metnin bilgisayardaki temsili"
    },
    "lessonTitle": "Mantık ve metnin bilgisayardaki temsili",
    "feedGroupKey": "v56-teknoloji-xor-veya",
    "feedHidden": true
  },
  {
    "key": "v56-teknoloji-t02-q3",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Ya da sözcüğünün iki farklı mantığı",
    "text": "A ve B ikilisinde yalnız biri doğru olduğunda çalışan alarm kuralı, iki Boole girdi için XOR ile modellenebilir.",
    "blank": "XOR",
    "wrong": [
      "VE",
      "kapsayıcı VEYA",
      "XNOR"
    ],
    "explanation": "Kural 01 ve 10 durumlarını kabul eder, 00 ile 11 durumlarını etmez.",
    "source": "https://docs.python.org/3/library/operator.html",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-02",
      "title": "Mantık ve metnin bilgisayardaki temsili"
    },
    "lessonTitle": "Mantık ve metnin bilgisayardaki temsili",
    "feedGroupKey": "v56-teknoloji-xor-veya",
    "feedHidden": true
  },
  {
    "key": "v56-teknoloji-t02-q4",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Karakter sayısı dosya boyutu değildir",
    "text": "UTF-8 ile kodlanmış bir metinde bütün karakterlerin bir bayt tuttuğunu varsaymak yanlıştır.",
    "blank": "yanlıştır",
    "wrong": [
      "ASCII karakterleri için geçerli olduğundan bütün metinlerde doğrudur",
      "UTF-8 değişken uzunluklu olsa da doğrudur",
      "dosya sıkıştırılmadığında her zaman doğrudur"
    ],
    "explanation": "UTF-8 değişken uzunlukludur; ASCII dışındaki kod noktaları birden fazla bayt kullanabilir.",
    "source": "https://www.unicode.org/faq/utf_bom.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-02",
      "title": "Mantık ve metnin bilgisayardaki temsili"
    },
    "lessonTitle": "Mantık ve metnin bilgisayardaki temsili",
    "feedGroupKey": "v56-teknoloji-unicode-utf8",
    "feedHidden": false,
    "feedCard": {
      "title": "Karakter sayısı dosya boyutu değildir",
      "text": "Unicode kod noktalarıyla UTF-8 kodlamasının baytları aynı ölçü değildir. UTF-8, ilgili kod noktasını bir ile dört bayt arasında kodlayabilir; ASCII aralığı tek bayttır. Bu nedenle ekranda aynı sayıda işaret içeren metinler aynı bayt uzunluğunda olmayabilir. Ayrıca görünen bir işaret, birleşen karakterler yüzünden birden fazla kod noktasından oluşabilir. Metni bayt sınırından gelişigüzel kesmek bir UTF-8 dizisini ortadan bölebilir. Uzunluk denetlenirken amaç depolama mı, kod noktası mı, görünen işaret mi açıkça seçilir.",
      "source": "https://www.unicode.org/faq/utf_bom.html",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-teknoloji-t02-q5",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Karakter sayısı dosya boyutu değildir",
    "text": "Çok baytlı bir UTF-8 dizisini ortasından kesmek, son parçanın geçerli kodlama olmamasına yol açabilir.",
    "blank": "geçerli kodlama olmamasına",
    "wrong": [
      "başlangıç baytı olmadan aynı kod noktasının çözülebilmesine",
      "kesilen dizinin aynı karakteri eksiksiz korumasına",
      "kalan her devam baytının bağımsız ASCII karakter sayılmasına"
    ],
    "explanation": "Bayt sınırı her zaman kod noktası sınırı değildir.",
    "source": "https://www.unicode.org/faq/utf_bom.html",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-02",
      "title": "Mantık ve metnin bilgisayardaki temsili"
    },
    "lessonTitle": "Mantık ve metnin bilgisayardaki temsili",
    "feedGroupKey": "v56-teknoloji-unicode-utf8",
    "feedHidden": true
  },
  {
    "key": "v56-teknoloji-t03-q1",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Aynı istek tekrarlanınca ne sabit kalır?",
    "text": "Aynı kaynağı silen DELETE isteği ikinci kez farklı yanıt kodu verse de hedeflenen son durum aynıysa idempotent semantik korunabilir.",
    "blank": "korunabilir",
    "wrong": [
      "farklı durum kodu döndüyse korunamaz",
      "ikinci yanıt 404 ise doğrudan bozulur",
      "ikinci yanıt ilkinden farklıysa korunamaz"
    ],
    "explanation": "İdempotentlik yanıtların birebir eşitliği değil, hedeflenen etkiyle ilgilidir.",
    "source": "https://developer.mozilla.org/en-US/docs/Glossary/Idempotent",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-03",
      "title": "Ağda işlem ve teslim garantileri"
    },
    "lessonTitle": "Ağda işlem ve teslim garantileri",
    "feedGroupKey": "v56-teknoloji-http-idempotent",
    "feedHidden": false,
    "feedCard": {
      "title": "Aynı istek tekrarlanınca ne sabit kalır?",
      "text": "HTTP anlamında idempotent bir yöntemin aynı isteğini yinelemek, hedeflenen sunucu etkisi bakımından bir kez uygulamakla aynı sonucu taşır. Yanıt kodunun veya teknik günlüğün her tekrarda aynı olması gerekmez. PUT ve DELETE bu semantik sınıftadır; POST için genel bir tekrar güvenliği garantisi yoktur. Ödeme gibi işlemlerde uygulamanın ayrıca tekilleştirme tasarımı gerekebilir. Yöntem adıyla gerçek sunucu uygulamasının davranışı da denetlenmelidir; etiketteki özellik yanlış yazılmış bir işlemi kendiliğinden güvenli yapmaz.",
      "source": "https://developer.mozilla.org/en-US/docs/Glossary/Idempotent",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-teknoloji-t03-q2",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Aynı istek tekrarlanınca ne sabit kalır?",
    "text": "Aynı POST isteğini ağ hatası sonrası yinelemenin genel olarak etkisiz tekrar olduğunu varsaymak güvenli değildir.",
    "blank": "güvenli değildir",
    "wrong": [
      "ilk istek zaman aşımına uğradıysa güvenlidir",
      "aynı URL kullanılıyorsa güvenlidir",
      "JSON gövdesi değişmediyse güvenlidir"
    ],
    "explanation": "POST semantiği kendiliğinden idempotentlik garantilemez; işlem bazında tekilleştirme gerekebilir.",
    "source": "https://developer.mozilla.org/en-US/docs/Glossary/Idempotent",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-03",
      "title": "Ağda işlem ve teslim garantileri"
    },
    "lessonTitle": "Ağda işlem ve teslim garantileri",
    "feedGroupKey": "v56-teknoloji-http-idempotent",
    "feedHidden": true
  },
  {
    "key": "v56-teknoloji-t03-q3",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Aynı istek tekrarlanınca ne sabit kalır?",
    "text": "Bir isteğin idempotent olması, sunucunun her tekrarda aynı durum kodunu döndürmesini zorunlu kılmaz.",
    "blank": "zorunlu kılmaz",
    "wrong": [
      "yalnız istemci aynıysa zorunlu kılar",
      "başarılı ilk yanıttan sonra zorunlu kılar",
      "aynı kaynak hedefleniyorsa zorunlu kılar"
    ],
    "explanation": "Kaynak ilk istekte silinip ikincide bulunamadığında kodlar farklı olabilir.",
    "source": "https://developer.mozilla.org/en-US/docs/Glossary/Idempotent",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-03",
      "title": "Ağda işlem ve teslim garantileri"
    },
    "lessonTitle": "Ağda işlem ve teslim garantileri",
    "feedGroupKey": "v56-teknoloji-http-idempotent",
    "feedHidden": true
  },
  {
    "key": "v56-teknoloji-t03-q4",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Taşıma protokolünün sağlamadığı garantiyi varsaymamak",
    "text": "UDP tek başına paketlerin gönderildikleri sırada teslimini garanti etmez.",
    "blank": "garanti etmez",
    "wrong": [
      "kayıp yoksa her zaman garanti eder",
      "aynı bağlantı noktası kullanılıyorsa garanti eder",
      "datagramlar aynı boydaysa garanti eder"
    ],
    "explanation": "Teslim ve sıralama güvencesi UDP hizmetinin parçası değildir.",
    "source": "https://developer.mozilla.org/en-US/docs/Glossary/UDP",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-03",
      "title": "Ağda işlem ve teslim garantileri"
    },
    "lessonTitle": "Ağda işlem ve teslim garantileri",
    "feedGroupKey": "v56-teknoloji-tcp-udp",
    "feedHidden": false,
    "feedCard": {
      "title": "Taşıma protokolünün sağlamadığı garantiyi varsaymamak",
      "text": "TCP, uygulamaya sıralı ve güvenilir bayt akışı sunmayı hedefler; UDP kendi başına teslim ve sıralama garantisi vermez. Bu ayrım UDP kullanan her uygulamanın güvenilmez sonuç ürettiği anlamına gelmez: üst katman gerektiğinde yeniden iletim ve sıra kontrolü tasarlayabilir. QUIC buna örnektir. Gecikme ve verim de ağ, kayıp ve uygulama tasarımına bağlıdır; UDP her koşulda daha hızlıdır gibi mutlak yargılar doğru değildir. Protokolün garantisi ile uygulamanın toplam davranışı ayrı incelenir.",
      "source": "https://developer.mozilla.org/en-US/docs/Glossary/UDP",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-teknoloji-t03-q5",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Taşıma protokolünün sağlamadığı garantiyi varsaymamak",
    "text": "UDP üstünde çalışan bir uygulamanın sıra ve kayıp denetimi eklemesi mümkündür.",
    "blank": "mümkündür",
    "wrong": [
      "yalnız TCP’ye geçilirse mümkündür",
      "yalnız şifreleme kaldırılırsa mümkündür",
      "yalnız bütün datagramlar aynı boydaysa mümkündür"
    ],
    "explanation": "Üst katman gerekli güvenilirlik mekanizmalarını kendisi uygulayabilir; QUIC bir örnektir.",
    "source": "https://developer.mozilla.org/en-US/docs/Glossary/UDP",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-03",
      "title": "Ağda işlem ve teslim garantileri"
    },
    "lessonTitle": "Ağda işlem ve teslim garantileri",
    "feedGroupKey": "v56-teknoloji-tcp-udp",
    "feedHidden": true
  },
  {
    "key": "v56-teknoloji-t04-q1",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Şifreli bağlantı içerik doğruluğu belgesi değildir",
    "text": "Geçerli HTTPS bağlantısı, sitenin bütün içerik iddialarının doğru olduğunu kanıtlamaz.",
    "blank": "kanıtlamaz",
    "wrong": [
      "yalnız sertifika güncelken kanıtlar",
      "yalnız sertifika otoritesi tanınıyorsa kanıtlar",
      "yalnız güçlü şifreleme kullanılıyorsa kanıtlar"
    ],
    "explanation": "TLS iletişim güvenliği ve alan adı kimliğiyle ilgilidir; yayın doğruluğu ayrı konudur.",
    "source": "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security",
    "language": "tr",
    "level": "Orta",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-04",
      "title": "Güven sınırları ve veri işlemleri"
    },
    "lessonTitle": "Güven sınırları ve veri işlemleri",
    "feedGroupKey": "v56-teknoloji-tls-kimlik",
    "feedHidden": false,
    "feedCard": {
      "title": "Şifreli bağlantı içerik doğruluğu belgesi değildir",
      "text": "TLS, istemciyle sunucu arasındaki iletimin gizliliğini ve bütünlüğünü korumaya, sertifikayla sunucunun alan adı kimliğini doğrulamaya yardım eder. Bu, sitenin her iddiasının doğru veya her işletmesinin güvenilir olduğunu kanıtlamaz. Bir saldırgan da kendi alan adı için geçerli sertifika alabilir. Bu nedenle doğru alan adına gidildiği, hizmetin kimliği ve yapılan işlem ayrıca değerlendirilir. Tarayıcıdaki bağlantı güvencesini içerik onayı gibi okumak farklı güven katmanlarını birbirine karıştırır.",
      "source": "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security",
      "level": "Orta",
      "exams": []
    }
  },
  {
    "key": "v56-teknoloji-t04-q2",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Şifreli bağlantı içerik doğruluğu belgesi değildir",
    "text": "Benzer yazılmış yanlış bir alan adına güvenli bağlantı kurulması, kullanıcının doğru kuruma gittiğini tek başına göstermez.",
    "blank": "göstermez",
    "wrong": [
      "sertifika geçerliyse kesin gösterir",
      "tarayıcı kilit simgesi gösteriyorsa gösterir",
      "TLS sürümü güncelse kesin gösterir"
    ],
    "explanation": "Sertifika bağlı olunan alan adına ait olabilir; alan adının amaçlanan hizmetle eşleşmesi ayrıca kontrol edilir.",
    "source": "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-04",
      "title": "Güven sınırları ve veri işlemleri"
    },
    "lessonTitle": "Güven sınırları ve veri işlemleri",
    "feedGroupKey": "v56-teknoloji-tls-kimlik",
    "feedHidden": true
  },
  {
    "key": "v56-teknoloji-t04-q3",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Şifreli bağlantı içerik doğruluğu belgesi değildir",
    "text": "İletişimde gizlilik ve bütünlük ile yayımlanan bilginin doğruluğu farklı güven hedefleridir.",
    "blank": "farklı güven hedefleridir",
    "wrong": [
      "aynı güvenlik garantisinin eş anlamlarıdır",
      "sertifika zinciri geçerliyse eşdeğer hedeflerdir",
      "yalnız şifreleme zayıfsa farklı hedeflerdir"
    ],
    "explanation": "Şifreli taşıma, içeriğin doğruluğunu inceleyen bir mekanizma değildir.",
    "source": "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security",
    "language": "tr",
    "level": "Zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-04",
      "title": "Güven sınırları ve veri işlemleri"
    },
    "lessonTitle": "Güven sınırları ve veri işlemleri",
    "feedGroupKey": "v56-teknoloji-tls-kimlik",
    "feedHidden": true
  },
  {
    "key": "v56-teknoloji-t04-q4",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Kullanıcı girdisini komutla birleştirmemek",
    "text": "Kullanıcı değerini sorgu komutuna metin olarak eklemek yerine parametre olarak bağlamak veri ve komut ayrımını korumaya yardım eder.",
    "blank": "veri ve komut ayrımını",
    "wrong": [
      "verinin gizli anahtarla şifrelenmesini",
      "aynı sorgunun ikinci kez çalışmamasını",
      "kullanıcının tabloya yazma yetkisinin denetlenmesini"
    ],
    "explanation": "Parametreli sorgu, girdinin sorgu yapısı olarak yorumlanmasını önlemeye yönelik temel yöntemdir.",
    "source": "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Input_validation",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-04",
      "title": "Güven sınırları ve veri işlemleri"
    },
    "lessonTitle": "Güven sınırları ve veri işlemleri",
    "feedGroupKey": "v56-teknoloji-parametreli-sorgu",
    "feedHidden": false,
    "feedCard": {
      "title": "Kullanıcı girdisini komutla birleştirmemek",
      "text": "Veritabanı sorgusunu kullanıcı metnini komut dizgesine ekleyerek kurmak, veriyle komut arasındaki sınırı bozabilir. Parametreli sorguda sorgu yapısı ayrı tutulur; kullanıcının değeri veri olarak bağlanır. Girdinin biçimini denetlemek yararlı olsa da tek başına bütün sorgu güvenliğini sağlamaz. Aynı şekilde yalnız arayüzde kontrol yapmak sunucuya gelen farklı isteği engellemez. Parametreleme, uygun yetki sınırı ve sunucu doğrulaması birbirini tamamlar. Buradaki amaç saldırı yöntemi öğretmek değil, güvenli tasarımın neden veri-komut ayrımına dayandığını açıklamaktır.",
      "source": "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Input_validation",
      "level": "Orta-zor",
      "exams": []
    }
  },
  {
    "key": "v56-teknoloji-t04-q5",
    "course": "Teknoloji",
    "author": "lessogro",
    "topic": "Kullanıcı girdisini komutla birleştirmemek",
    "text": "Yalnız tarayıcıda girdi kontrolü yapmak, doğrudan sunucuya gönderilen farklı isteği güvenilir biçimde engellemez.",
    "blank": "engellemez",
    "wrong": [
      "yalnız JavaScript açıksa engeller",
      "TLS üzerinden gelen isteklerde engeller",
      "aynı alan adı kullanılıyorsa engeller"
    ],
    "explanation": "Güvenlik denetimi istemci arayüzüne bırakılmaz; sunucuda da uygulanır.",
    "source": "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Input_validation",
    "language": "tr",
    "level": "Orta-zor",
    "exams": [],
    "expansionUnit": {
      "id": "v56-teknoloji-04",
      "title": "Güven sınırları ve veri işlemleri"
    },
    "lessonTitle": "Güven sınırları ve veri işlemleri",
    "feedGroupKey": "v56-teknoloji-parametreli-sorgu",
    "feedHidden": true
  }
];
    const keys = new Set(baseFacts.map(f => f.key));
    for (const f of additions) if (!keys.has(f.key)) { baseFacts.push(f); keys.add(f.key); }
    window.StudyContentV56 = Object.freeze({version:56,cardCount:144,questionCount:360,testCount:72,keys:Object.freeze(additions.map(f=>f.key))});
})();
