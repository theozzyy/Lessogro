-- V56 içerik veri aktarımı. Şema, fonksiyon, RLS veya kullanıcı kaydı değişmez.
-- Mevcut v45 cevap kataloğu + v53 içerik/başarı kuralı kurulmuş olmalıdır.
-- Canlıda çalıştırılmadı. Yeni uygulamayı kullanıma açmadan önce proje sahibi çalıştırır.
-- BEGIN/COMMIT arasında tüm kayıtlar eklenir; çakışmada işlem geri alınır.
begin;
do $preflight$ begin
 perform pg_advisory_xact_lock(hashtextextended('lessogro:content:v56',0));
 if to_regclass('lessogro_private.account_questions') is null or to_regclass('lessogro_private.account_lessons') is null or to_regclass('public.lessogro_test_catalog') is null or to_regclass('lessogro_private.account_migrations') is null then raise exception 'V56_EXISTING_CATALOG_REQUIRED';end if;
 if not exists(select 1 from lessogro_private.account_migrations where version='v45') or not exists(select 1 from lessogro_private.account_migrations where version='v53-content') then raise exception 'V56_V45_V53_CONTENT_REQUIRED';end if;
end $preflight$;

do $catalog$
declare qdata jsonb:=$v56_questions$[
  {
    "question_key": "v56-matematik-t01-q1",
    "note_id": 269267945,
    "course": "Matematik",
    "topic": "Bileşkede tanım kümesini izlemek",
    "accepted_answers": [
      "10"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t01-q2",
    "note_id": 218935088,
    "course": "Matematik",
    "topic": "Bileşkede tanım kümesini izlemek",
    "accepted_answers": [
      "x≥7"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t01-q3",
    "note_id": 235712707,
    "course": "Matematik",
    "topic": "Bileşkede tanım kümesini izlemek",
    "accepted_answers": [
      "−4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t01-q4",
    "note_id": 319600802,
    "course": "Matematik",
    "topic": "Ters fonksiyonda aralıkları değiştirmek",
    "accepted_answers": [
      "7"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t01-q5",
    "note_id": 336378421,
    "course": "Matematik",
    "topic": "Ters fonksiyonda aralıkları değiştirmek",
    "accepted_answers": [
      "7"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t02-q1",
    "note_id": 2667366018,
    "course": "Matematik",
    "topic": "Logaritmada argüman koşullarını korumak",
    "accepted_answers": [
      "x>5"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t02-q2",
    "note_id": 2650588399,
    "course": "Matematik",
    "topic": "Logaritmada argüman koşullarını korumak",
    "accepted_answers": [
      "5"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t02-q3",
    "note_id": 2633810780,
    "course": "Matematik",
    "topic": "Logaritmada argüman koşullarını korumak",
    "accepted_answers": [
      "4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t02-q4",
    "note_id": 2617033161,
    "course": "Matematik",
    "topic": "Logaritmanın çarpım ve kuvvet ilişkisi",
    "accepted_answers": [
      "1"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t02-q5",
    "note_id": 2600255542,
    "course": "Matematik",
    "topic": "Logaritmanın çarpım ve kuvvet ilişkisi",
    "accepted_answers": [
      "3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t03-q1",
    "note_id": 1390163987,
    "course": "Matematik",
    "topic": "Açı toplamında bileşenleri birlikte kullanmak",
    "accepted_answers": [
      "120/169"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t03-q2",
    "note_id": 1406941606,
    "course": "Matematik",
    "topic": "Açı toplamında bileşenleri birlikte kullanmak",
    "accepted_answers": [
      "7/25"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t03-q3",
    "note_id": 1423719225,
    "course": "Matematik",
    "topic": "Açı toplamında bileşenleri birlikte kullanmak",
    "accepted_answers": [
      "√2/2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t03-q4",
    "note_id": 1440496844,
    "course": "Matematik",
    "topic": "Sinüs teoreminde karşılıklı eşleşme",
    "accepted_answers": [
      "18"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t03-q5",
    "note_id": 1457274463,
    "course": "Matematik",
    "topic": "Sinüs teoreminde karşılıklı eşleşme",
    "accepted_answers": [
      "10"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t04-q1",
    "note_id": 3788262060,
    "course": "Matematik",
    "topic": "Sayma problemlerinde yasak durumu çıkarmak",
    "accepted_answers": [
      "480"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t04-q2",
    "note_id": 3838594917,
    "course": "Matematik",
    "topic": "Sayma problemlerinde yasak durumu çıkarmak",
    "accepted_answers": [
      "34"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t04-q3",
    "note_id": 3821817298,
    "course": "Matematik",
    "topic": "Sayma problemlerinde yasak durumu çıkarmak",
    "accepted_answers": [
      "60"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t04-q4",
    "note_id": 3737929203,
    "course": "Matematik",
    "topic": "Binomda terim ile katsayıyı ayırmak",
    "accepted_answers": [
      "80"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-matematik-t04-q5",
    "note_id": 3721151584,
    "course": "Matematik",
    "topic": "Binomda terim ile katsayıyı ayırmak",
    "accepted_answers": [
      "128"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t01-q1",
    "note_id": 1008938877,
    "course": "Fizik",
    "topic": "Dengede kuvvet toplamı ve moment",
    "accepted_answers": [
      "40 N"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t01-q2",
    "note_id": 958606020,
    "course": "Fizik",
    "topic": "Dengede kuvvet toplamı ve moment",
    "accepted_answers": [
      "20 N·m"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t01-q3",
    "note_id": 975383639,
    "course": "Fizik",
    "topic": "Dengede kuvvet toplamı ve moment",
    "accepted_answers": [
      "60 N"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t01-q4",
    "note_id": 925050782,
    "course": "Fizik",
    "topic": "Kaldırma kuvvetinden batma oranına",
    "accepted_answers": [
      "%75"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t01-q5",
    "note_id": 941828401,
    "course": "Fizik",
    "topic": "Kaldırma kuvvetinden batma oranına",
    "accepted_answers": [
      "12 N"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t02-q1",
    "note_id": 2864930262,
    "course": "Fizik",
    "topic": "Isıl dengede enerji paylaşımı",
    "accepted_answers": [
      "35 °C"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t02-q2",
    "note_id": 2848152643,
    "course": "Fizik",
    "topic": "Isıl dengede enerji paylaşımı",
    "accepted_answers": [
      "6000 J"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t02-q3",
    "note_id": 2831375024,
    "course": "Fizik",
    "topic": "Isıl dengede enerji paylaşımı",
    "accepted_answers": [
      "70 °C"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t02-q4",
    "note_id": 2948818357,
    "course": "Fizik",
    "topic": "İdeal gazda sıcaklığı Kelvin ile okumak",
    "accepted_answers": [
      "1,5"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t02-q5",
    "note_id": 2932040738,
    "course": "Fizik",
    "topic": "İdeal gazda sıcaklığı Kelvin ile okumak",
    "accepted_answers": [
      "3/2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t03-q1",
    "note_id": 2129834919,
    "course": "Fizik",
    "topic": "Duran dalgada düğüm sayısından frekansa",
    "accepted_answers": [
      "60 Hz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t03-q2",
    "note_id": 2146612538,
    "course": "Fizik",
    "topic": "Duran dalgada düğüm sayısından frekansa",
    "accepted_answers": [
      "4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t03-q3",
    "note_id": 2163390157,
    "course": "Fizik",
    "topic": "Duran dalgada düğüm sayısından frekansa",
    "accepted_answers": [
      "3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t03-q4",
    "note_id": 2045946824,
    "course": "Fizik",
    "topic": "Doppler hesabında kaynak ile gözlemciyi ayırmak",
    "accepted_answers": [
      "660 Hz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t03-q5",
    "note_id": 2062724443,
    "course": "Fizik",
    "topic": "Doppler hesabında kaynak ile gözlemciyi ayırmak",
    "accepted_answers": [
      "500 Hz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t04-q1",
    "note_id": 1079042952,
    "course": "Fizik",
    "topic": "Fotoelektrikte enerji ile elektron sayısı",
    "accepted_answers": [
      "3,5 eV"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t04-q2",
    "note_id": 1129375809,
    "course": "Fizik",
    "topic": "Fotoelektrikte enerji ile elektron sayısı",
    "accepted_answers": [
      "değişmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t04-q3",
    "note_id": 1112598190,
    "course": "Fizik",
    "topic": "Fotoelektrikte enerji ile elektron sayısı",
    "accepted_answers": [
      "1,8 eV"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t04-q4",
    "note_id": 1162931047,
    "course": "Fizik",
    "topic": "Manyetik kuvvetin iş yapmadığı yörünge",
    "accepted_answers": [
      "3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-fizik-t04-q5",
    "note_id": 1146153428,
    "course": "Fizik",
    "topic": "Manyetik kuvvetin iş yapmadığı yörünge",
    "accepted_answers": [
      "sabit"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t01-q1",
    "note_id": 2566323997,
    "course": "Kimya",
    "topic": "Tepkime bölümünden denge yönünü bulmak",
    "accepted_answers": [
      "ürünler"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t01-q2",
    "note_id": 2515991140,
    "course": "Kimya",
    "topic": "Tepkime bölümünden denge yönünü bulmak",
    "accepted_answers": [
      "1/5"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t01-q3",
    "note_id": 2532768759,
    "course": "Kimya",
    "topic": "Tepkime bölümünden denge yönünü bulmak",
    "accepted_answers": [
      "9"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t01-q4",
    "note_id": 2482435902,
    "course": "Kimya",
    "topic": "Basınç ve sıcaklık aynı tür etki değildir",
    "accepted_answers": [
      "NH₃"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t01-q5",
    "note_id": 2499213521,
    "course": "Kimya",
    "topic": "Basınç ve sıcaklık aynı tür etki değildir",
    "accepted_answers": [
      "azalır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t02-q1",
    "note_id": 2274883318,
    "course": "Kimya",
    "topic": "Tampon kapasitesi ile pH aynı değildir",
    "accepted_answers": [
      "5"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t02-q2",
    "note_id": 2258105699,
    "course": "Kimya",
    "topic": "Tampon kapasitesi ile pH aynı değildir",
    "accepted_answers": [
      "3/5"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t02-q3",
    "note_id": 2241328080,
    "course": "Kimya",
    "topic": "Tampon kapasitesi ile pH aynı değildir",
    "accepted_answers": [
      "büyüktür"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t02-q4",
    "note_id": 2358771413,
    "course": "Kimya",
    "topic": "Titrasyonda eşdeğerlik ile nötrlük ayrımı",
    "accepted_answers": [
      "50 mL"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t02-q5",
    "note_id": 2341993794,
    "course": "Kimya",
    "topic": "Titrasyonda eşdeğerlik ile nötrlük ayrımı",
    "accepted_answers": [
      "7’den büyüktür"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t03-q1",
    "note_id": 3899500359,
    "course": "Kimya",
    "topic": "Çözünürlük çarpımında iyon oranı",
    "accepted_answers": [
      "4s³"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t03-q2",
    "note_id": 3916277978,
    "course": "Kimya",
    "topic": "Çözünürlük çarpımında iyon oranı",
    "accepted_answers": [
      "3×10⁻⁵ M"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t03-q3",
    "note_id": 3933055597,
    "course": "Kimya",
    "topic": "Çözünürlük çarpımında iyon oranı",
    "accepted_answers": [
      "çökelme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t03-q4",
    "note_id": 3815612264,
    "course": "Kimya",
    "topic": "Ortak iyonun çözünürlüğe etkisi",
    "accepted_answers": [
      "1×10⁻⁸ M"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t03-q5",
    "note_id": 3832389883,
    "course": "Kimya",
    "topic": "Ortak iyonun çözünürlüğe etkisi",
    "accepted_answers": [
      "azaltır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t04-q1",
    "note_id": 488996008,
    "course": "Kimya",
    "topic": "Pil potansiyelinde katsayı tuzağı",
    "accepted_answers": [
      "0,90 V"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t04-q2",
    "note_id": 539328865,
    "course": "Kimya",
    "topic": "Pil potansiyelinde katsayı tuzağı",
    "accepted_answers": [
      "anottan katoda"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t04-q3",
    "note_id": 522551246,
    "course": "Kimya",
    "topic": "Pil potansiyelinde katsayı tuzağı",
    "accepted_answers": [
      "değişmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t04-q4",
    "note_id": 572884103,
    "course": "Kimya",
    "topic": "Elektrolizde yükten ürün miktarına",
    "accepted_answers": [
      "0,30 mol"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-kimya-t04-q5",
    "note_id": 556106484,
    "course": "Kimya",
    "topic": "Elektrolizde yükten ürün miktarına",
    "accepted_answers": [
      "6"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t01-q1",
    "note_id": 2182396527,
    "course": "Biyoloji",
    "topic": "Bağlı genlerde çaprazlama verisini okumak",
    "accepted_answers": [
      "%20"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t01-q2",
    "note_id": 2199174146,
    "course": "Biyoloji",
    "topic": "Bağlı genlerde çaprazlama verisini okumak",
    "accepted_answers": [
      "%6"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t01-q3",
    "note_id": 2215951765,
    "course": "Biyoloji",
    "topic": "Bağlı genlerde çaprazlama verisini okumak",
    "accepted_answers": [
      "kanıtlamaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t01-q4",
    "note_id": 2098508432,
    "course": "Biyoloji",
    "topic": "Çekinik kalıtımda sağlıklı bireyi koşullamak",
    "accepted_answers": [
      "2/3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t01-q5",
    "note_id": 2115286051,
    "course": "Biyoloji",
    "topic": "Çekinik kalıtımda sağlıklı bireyi koşullamak",
    "accepted_answers": [
      "1/9"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t02-q1",
    "note_id": 1920673004,
    "course": "Biyoloji",
    "topic": "Fotosentez deneyinde plato neyi söyler?",
    "accepted_answers": [
      "CO₂"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t02-q2",
    "note_id": 1971005861,
    "course": "Biyoloji",
    "topic": "Fotosentez deneyinde plato neyi söyler?",
    "accepted_answers": [
      "9"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t02-q3",
    "note_id": 1954228242,
    "course": "Biyoloji",
    "topic": "Fotosentez deneyinde plato neyi söyler?",
    "accepted_answers": [
      "12"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t02-q4",
    "note_id": 1870340147,
    "course": "Biyoloji",
    "topic": "Elektron aktarımı ile ATP sentezini ayırmak",
    "accepted_answers": [
      "azalır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t02-q5",
    "note_id": 1853562528,
    "course": "Biyoloji",
    "topic": "Elektron aktarımı ile ATP sentezini ayırmak",
    "accepted_answers": [
      "son elektron alıcısı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t03-q1",
    "note_id": 1550459717,
    "course": "Biyoloji",
    "topic": "Besin zincirinde enerji bütçesi",
    "accepted_answers": [
      "400 kJ"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t03-q2",
    "note_id": 1500126860,
    "course": "Biyoloji",
    "topic": "Besin zincirinde enerji bütçesi",
    "accepted_answers": [
      "1100"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t03-q3",
    "note_id": 1516904479,
    "course": "Biyoloji",
    "topic": "Besin zincirinde enerji bütçesi",
    "accepted_answers": [
      "%1"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t03-q4",
    "note_id": 1466571622,
    "course": "Biyoloji",
    "topic": "İşaretleme-yeniden yakalamada varsayım",
    "accepted_answers": [
      "360"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t03-q5",
    "note_id": 1483349241,
    "course": "Biyoloji",
    "topic": "İşaretleme-yeniden yakalamada varsayım",
    "accepted_answers": [
      "yüksek"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t04-q1",
    "note_id": 799776962,
    "course": "Biyoloji",
    "topic": "Lac operonunda iki farklı kontrol",
    "accepted_answers": [
      "düşük"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t04-q2",
    "note_id": 782999343,
    "course": "Biyoloji",
    "topic": "Lac operonunda iki farklı kontrol",
    "accepted_answers": [
      "yeterli değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t04-q3",
    "note_id": 766221724,
    "course": "Biyoloji",
    "topic": "Lac operonunda iki farklı kontrol",
    "accepted_answers": [
      "baskılayıcı protein"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t04-q4",
    "note_id": 749444105,
    "course": "Biyoloji",
    "topic": "Yarı korunumlu eşlenmede izotop izi",
    "accepted_answers": [
      "1/2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-biyoloji-t04-q5",
    "note_id": 732666486,
    "course": "Biyoloji",
    "topic": "Yarı korunumlu eşlenmede izotop izi",
    "accepted_answers": [
      "3/4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t01-q1",
    "note_id": 1232082268,
    "course": "Astronomi",
    "topic": "Paralakstan uzaklığa ve belirsizliğe",
    "accepted_answers": [
      "40 parsek"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t01-q2",
    "note_id": 1282415125,
    "course": "Astronomi",
    "topic": "Paralakstan uzaklığa ve belirsizliğe",
    "accepted_answers": [
      "20 parsek"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t01-q3",
    "note_id": 1265637506,
    "course": "Astronomi",
    "topic": "Paralakstan uzaklığa ve belirsizliğe",
    "accepted_answers": [
      "artar"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t01-q4",
    "note_id": 1181749411,
    "course": "Astronomi",
    "topic": "Açısal çap gerçek çapı tek başına vermez",
    "accepted_answers": [
      "3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t01-q5",
    "note_id": 1164971792,
    "course": "Astronomi",
    "topic": "Açısal çap gerçek çapı tek başına vermez",
    "accepted_answers": [
      "4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t02-q1",
    "note_id": 3641237855,
    "course": "Astronomi",
    "topic": "Kepler oranlarında merkezi kütleyi korumak",
    "accepted_answers": [
      "8"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t02-q2",
    "note_id": 3658015474,
    "course": "Astronomi",
    "topic": "Kepler oranlarında merkezi kütleyi korumak",
    "accepted_answers": [
      "27"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t02-q3",
    "note_id": 3674793093,
    "course": "Astronomi",
    "topic": "Kepler oranlarında merkezi kütleyi korumak",
    "accepted_answers": [
      "4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t02-q4",
    "note_id": 3557349760,
    "course": "Astronomi",
    "topic": "Bağlı yörüngede toplam enerjinin işareti",
    "accepted_answers": [
      "yarıya iner"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t02-q5",
    "note_id": 3574127379,
    "course": "Astronomi",
    "topic": "Bağlı yörüngede toplam enerjinin işareti",
    "accepted_answers": [
      "negatiftir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t03-q1",
    "note_id": 2553504622,
    "course": "Astronomi",
    "topic": "Doppler kaymasında göreli dalga boyu",
    "accepted_answers": [
      "100 km/s"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t03-q2",
    "note_id": 2536727003,
    "course": "Astronomi",
    "topic": "Doppler kaymasında göreli dalga boyu",
    "accepted_answers": [
      "yaklaştığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t03-q3",
    "note_id": 2519949384,
    "course": "Astronomi",
    "topic": "Doppler kaymasında göreli dalga boyu",
    "accepted_answers": [
      "0,14 nm"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t03-q4",
    "note_id": 2637392717,
    "course": "Astronomi",
    "topic": "Soğurma çizgisi element yokluğu değildir",
    "accepted_answers": [
      "soğurma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t03-q5",
    "note_id": 2620615098,
    "course": "Astronomi",
    "topic": "Soğurma çizgisi element yokluğu değildir",
    "accepted_answers": [
      "kanıtlamaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t04-q1",
    "note_id": 848987609,
    "course": "Astronomi",
    "topic": "H–R diyagramında sıcaklık ile yarıçapı birleştirmek",
    "accepted_answers": [
      "4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t04-q2",
    "note_id": 798654752,
    "course": "Astronomi",
    "topic": "H–R diyagramında sıcaklık ile yarıçapı birleştirmek",
    "accepted_answers": [
      "16"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t04-q3",
    "note_id": 815432371,
    "course": "Astronomi",
    "topic": "H–R diyagramında sıcaklık ile yarıçapı birleştirmek",
    "accepted_answers": [
      "1/4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t04-q4",
    "note_id": 899320466,
    "course": "Astronomi",
    "topic": "Teleskopta büyütme ve ayırma gücü",
    "accepted_answers": [
      "üçte bire iner"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-astronomi-t04-q5",
    "note_id": 916098085,
    "course": "Astronomi",
    "topic": "Teleskopta büyütme ve ayırma gücü",
    "accepted_answers": [
      "4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t01-q1",
    "note_id": 3345193949,
    "course": "Tıp",
    "topic": "Klirens hesabında hacim ile madde miktarı",
    "accepted_answers": [
      "120 mL/dakika"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t01-q2",
    "note_id": 3294861092,
    "course": "Tıp",
    "topic": "Klirens hesabında hacim ile madde miktarı",
    "accepted_answers": [
      "glomerüler süzülme hızını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t01-q3",
    "note_id": 3311638711,
    "course": "Tıp",
    "topic": "Klirens hesabında hacim ile madde miktarı",
    "accepted_answers": [
      "2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t01-q4",
    "note_id": 3261305854,
    "course": "Tıp",
    "topic": "Filtrasyon bariyeri ve geri emilim",
    "accepted_answers": [
      "20 mg/dakika"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t01-q5",
    "note_id": 3278083473,
    "course": "Tıp",
    "topic": "Filtrasyon bariyeri ve geri emilim",
    "accepted_answers": [
      "seçiciliği"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t02-q1",
    "note_id": 3053753270,
    "course": "Tıp",
    "topic": "Dakika ventilasyonu ile alveoler ventilasyon",
    "accepted_answers": [
      "4500 mL/dakika"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t02-q2",
    "note_id": 3036975651,
    "course": "Tıp",
    "topic": "Dakika ventilasyonu ile alveoler ventilasyon",
    "accepted_answers": [
      "yüksek"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t02-q3",
    "note_id": 3020198032,
    "course": "Tıp",
    "topic": "Dakika ventilasyonu ile alveoler ventilasyon",
    "accepted_answers": [
      "600 mL"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t02-q4",
    "note_id": 3137641365,
    "course": "Tıp",
    "topic": "Hemoglobin bağlanması ve dokuya bırakma",
    "accepted_answers": [
      "azaldığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t02-q5",
    "note_id": 3120863746,
    "course": "Tıp",
    "topic": "Hemoglobin bağlanması ve dokuya bırakma",
    "accepted_answers": [
      "bikarbonat"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t03-q1",
    "note_id": 383403015,
    "course": "Tıp",
    "topic": "Kalp debisinde iki çarpanı birlikte izlemek",
    "accepted_answers": [
      "6 L/dakika"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t03-q2",
    "note_id": 400180634,
    "course": "Tıp",
    "topic": "Kalp debisinde iki çarpanı birlikte izlemek",
    "accepted_answers": [
      "değişmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t03-q3",
    "note_id": 416958253,
    "course": "Tıp",
    "topic": "Kalp debisinde iki çarpanı birlikte izlemek",
    "accepted_answers": [
      "60 mL"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t03-q4",
    "note_id": 299514920,
    "course": "Tıp",
    "topic": "Kan akımında basınç farkı ve direnç",
    "accepted_answers": [
      "16"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t03-q5",
    "note_id": 316292539,
    "course": "Tıp",
    "topic": "Kan akımında basınç farkı ve direnç",
    "accepted_answers": [
      "90 mmHg"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t04-q1",
    "note_id": 1309442664,
    "course": "Tıp",
    "topic": "Tiroid ekseninde kaynak ile yanıtı ayırmak",
    "accepted_answers": [
      "yükselir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t04-q2",
    "note_id": 1359775521,
    "course": "Tıp",
    "topic": "Tiroid ekseninde kaynak ile yanıtı ayırmak",
    "accepted_answers": [
      "baskılar"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t04-q3",
    "note_id": 1342997902,
    "course": "Tıp",
    "topic": "Tiroid ekseninde kaynak ile yanıtı ayırmak",
    "accepted_answers": [
      "ön hipofiz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t04-q4",
    "note_id": 1393330759,
    "course": "Tıp",
    "topic": "Solunumun asit-baz dengesine katkısı",
    "accepted_answers": [
      "yükseltici"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tip-t04-q5",
    "note_id": 1376553140,
    "course": "Tıp",
    "topic": "Solunumun asit-baz dengesine katkısı",
    "accepted_answers": [
      "telafi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t01-q1",
    "note_id": 2737346720,
    "course": "Tarih",
    "topic": "Belgede amaç ve hedef kitle",
    "accepted_answers": [
      "yönetimin merkeze sunduğu değerlendirmenin"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t01-q2",
    "note_id": 2787679577,
    "course": "Tarih",
    "topic": "Belgede amaç ve hedef kitle",
    "accepted_answers": [
      "hazırlanma amacıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t01-q3",
    "note_id": 2770901958,
    "course": "Tarih",
    "topic": "Belgede amaç ve hedef kitle",
    "accepted_answers": [
      "araştırma sorusuna göre değişir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t01-q4",
    "note_id": 2821234815,
    "course": "Tarih",
    "topic": "Bağımsız tanıklık ve doğrulama",
    "accepted_answers": [
      "ortak bir bilgi zinciri"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t01-q5",
    "note_id": 2804457196,
    "course": "Tarih",
    "topic": "Bağımsız tanıklık ve doğrulama",
    "accepted_answers": [
      "yazarların bilgiye erişimini karşılaştırmaktır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t02-q1",
    "note_id": 139952867,
    "course": "Tarih",
    "topic": "Tarihî fotoğrafı kanıt olarak okuma",
    "accepted_answers": [
      "temsil sınırını aşan bir genellemedir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t02-q2",
    "note_id": 156730486,
    "course": "Tarih",
    "topic": "Tarihî fotoğrafı kanıt olarak okuma",
    "accepted_answers": [
      "ayrı bir kaynak bilgisi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t02-q3",
    "note_id": 173508105,
    "course": "Tarih",
    "topic": "Tarihî fotoğrafı kanıt olarak okuma",
    "accepted_answers": [
      "farklı kanıt türleriyle"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t02-q4",
    "note_id": 190285724,
    "course": "Tarih",
    "topic": "Gazete haberi ve tarihî temsil",
    "accepted_answers": [
      "haberde temsil edilmediğini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t02-q5",
    "note_id": 207063343,
    "course": "Tarih",
    "topic": "Gazete haberi ve tarihî temsil",
    "accepted_answers": [
      "bilgi aktarımıyla yorumu karşılaştırmayı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t03-q1",
    "note_id": 2405519122,
    "course": "Tarih",
    "topic": "Savaş sonrası ekonomik yeniden yapılanma",
    "accepted_answers": [
      "ekonomik toparlanma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t03-q2",
    "note_id": 2388741503,
    "course": "Tarih",
    "topic": "Savaş sonrası ekonomik yeniden yapılanma",
    "accepted_answers": [
      "ekonomik yardımdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t03-q3",
    "note_id": 2371963884,
    "course": "Tarih",
    "topic": "Savaş sonrası ekonomik yeniden yapılanma",
    "accepted_answers": [
      "birlikte görülebileceğini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t03-q4",
    "note_id": 2355186265,
    "course": "Tarih",
    "topic": "Soğuk Savaşta yardım ve güvenlik",
    "accepted_answers": [
      "Truman Doktrini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t03-q5",
    "note_id": 2338408646,
    "course": "Tarih",
    "topic": "Soğuk Savaşta yardım ve güvenlik",
    "accepted_answers": [
      "hedef ve kapsamı incelemektir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t04-q1",
    "note_id": 2167837653,
    "course": "Tarih",
    "topic": "Tarihî hak belgelerinin bağlamı",
    "accepted_answers": [
      "anakronizmdir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t04-q2",
    "note_id": 2117504796,
    "course": "Tarih",
    "topic": "Tarihî hak belgelerinin bağlamı",
    "accepted_answers": [
      "zamanla dönüşebileceğini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t04-q3",
    "note_id": 2134282415,
    "course": "Tarih",
    "topic": "Tarihî hak belgelerinin bağlamı",
    "accepted_answers": [
      "kimlere tanındığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t04-q4",
    "note_id": 2083949558,
    "course": "Tarih",
    "topic": "Arşivde yokluk ve temsil",
    "accepted_answers": [
      "kaydın kapsamı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-tarih-t04-q5",
    "note_id": 2100727177,
    "course": "Tarih",
    "topic": "Arşivde yokluk ve temsil",
    "accepted_answers": [
      "düzenli biçimde kapsaması"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t01-q1",
    "note_id": 3264008496,
    "course": "İngilizce",
    "topic": "Geçmiş olayların zaman ilişkisi",
    "accepted_answers": [
      "had already corrected"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t01-q2",
    "note_id": 3314341353,
    "course": "İngilizce",
    "topic": "Geçmiş olayların zaman ilişkisi",
    "accepted_answers": [
      "before"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t01-q3",
    "note_id": 3297563734,
    "course": "İngilizce",
    "topic": "Geçmiş olayların zaman ilişkisi",
    "accepted_answers": [
      "had not labelled"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t01-q4",
    "note_id": 3347896591,
    "course": "İngilizce",
    "topic": "Karma koşulda geçmiş neden şimdiki sonuç",
    "accepted_answers": [
      "would live"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t01-q5",
    "note_id": 3331118972,
    "course": "İngilizce",
    "topic": "Karma koşulda geçmiş neden şimdiki sonuç",
    "accepted_answers": [
      "would have finished"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t02-q1",
    "note_id": 1867259187,
    "course": "İngilizce",
    "topic": "Şimdiki zamana ilişkin çıkarım",
    "accepted_answers": [
      "can’t"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t02-q2",
    "note_id": 1884036806,
    "course": "İngilizce",
    "topic": "Şimdiki zamana ilişkin çıkarım",
    "accepted_answers": [
      "a strong deduction"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t02-q3",
    "note_id": 1900814425,
    "course": "İngilizce",
    "topic": "Şimdiki zamana ilişkin çıkarım",
    "accepted_answers": [
      "might"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t02-q4",
    "note_id": 1917592044,
    "course": "İngilizce",
    "topic": "Geçmişe ilişkin modal çıkarım",
    "accepted_answers": [
      "can’t have attended"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t02-q5",
    "note_id": 1934369663,
    "course": "İngilizce",
    "topic": "Geçmişe ilişkin modal çıkarım",
    "accepted_answers": [
      "must have left"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t03-q1",
    "note_id": 2932180898,
    "course": "İngilizce",
    "topic": "İlgi cümlesinde ayırt etme",
    "accepted_answers": [
      "all researchers"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t03-q2",
    "note_id": 2915403279,
    "course": "İngilizce",
    "topic": "İlgi cümlesinde ayırt etme",
    "accepted_answers": [
      "who"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t03-q3",
    "note_id": 2898625660,
    "course": "İngilizce",
    "topic": "İlgi cümlesinde ayırt etme",
    "accepted_answers": [
      "the object"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t03-q4",
    "note_id": 2881848041,
    "course": "İngilizce",
    "topic": "Edilgen yapıda bilgi odağı",
    "accepted_answers": [
      "was revised"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t03-q5",
    "note_id": 2865070422,
    "course": "İngilizce",
    "topic": "Edilgen yapıda bilgi odağı",
    "accepted_answers": [
      "the treatment of the samples"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t04-q1",
    "note_id": 1535431589,
    "course": "İngilizce",
    "topic": "Karşıtlıkta isim ve cümle yapısı",
    "accepted_answers": [
      "Despite"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t04-q2",
    "note_id": 1485098732,
    "course": "İngilizce",
    "topic": "Karşıtlıkta isim ve cümle yapısı",
    "accepted_answers": [
      "despite"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t04-q3",
    "note_id": 1501876351,
    "course": "İngilizce",
    "topic": "Karşıtlıkta isim ve cümle yapısı",
    "accepted_answers": [
      "contrasts with"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t04-q4",
    "note_id": 1451543494,
    "course": "İngilizce",
    "topic": "Alışkanlık ve alışmış olma",
    "accepted_answers": [
      "used to catalogue"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-ingilizce-t04-q5",
    "note_id": 1468321113,
    "course": "İngilizce",
    "topic": "Alışkanlık ve alışmış olma",
    "accepted_answers": [
      "am used to working"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t01-q1",
    "note_id": 239331940,
    "course": "Felsefe",
    "topic": "Koşullu önermede yön ve karşı örnek",
    "accepted_answers": [
      "gerekli koşuldur"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t01-q2",
    "note_id": 289664797,
    "course": "Felsefe",
    "topic": "Koşullu önermede yön ve karşı örnek",
    "accepted_answers": [
      "A olup B olmayan"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t01-q3",
    "note_id": 272887178,
    "course": "Felsefe",
    "topic": "Koşullu önermede yön ve karşı örnek",
    "accepted_answers": [
      "çıkmaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t01-q4",
    "note_id": 188999083,
    "course": "Felsefe",
    "topic": "Geçerlilik ve öncül doğruluğu",
    "accepted_answers": [
      "geçersiz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t01-q5",
    "note_id": 172221464,
    "course": "Felsefe",
    "topic": "Geçerlilik ve öncül doğruluğu",
    "accepted_answers": [
      "zorunlu değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t02-q1",
    "note_id": 3137549927,
    "course": "Felsefe",
    "topic": "Tümevarımda destek ve kesinlik",
    "accepted_answers": [
      "kapsamını aşan bir genellemedir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t02-q2",
    "note_id": 3154327546,
    "course": "Felsefe",
    "topic": "Tümevarımda destek ve kesinlik",
    "accepted_answers": [
      "mantıksal kesinlik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t02-q3",
    "note_id": 3171105165,
    "course": "Felsefe",
    "topic": "Tümevarımda destek ve kesinlik",
    "accepted_answers": [
      "tümevarım problemini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t02-q4",
    "note_id": 3053661832,
    "course": "Felsefe",
    "topic": "Bilgi, gerekçe ve rastlantı",
    "accepted_answers": [
      "rastlantıyla oluşabileceğini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t02-q5",
    "note_id": 3070439451,
    "course": "Felsefe",
    "topic": "Bilgi, gerekçe ve rastlantı",
    "accepted_answers": [
      "geleneksel bilgi tanımının yeterliliğine"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t03-q1",
    "note_id": 3872645270,
    "course": "Felsefe",
    "topic": "Kişisel özdeşlikte bellek ve süreklilik",
    "accepted_answers": [
      "göstermez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t03-q2",
    "note_id": 3855867651,
    "course": "Felsefe",
    "topic": "Kişisel özdeşlikte bellek ve süreklilik",
    "accepted_answers": [
      "bedensel ve psikolojik süreklilik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t03-q3",
    "note_id": 3839090032,
    "course": "Felsefe",
    "topic": "Kişisel özdeşlikte bellek ve süreklilik",
    "accepted_answers": [
      "yeterli değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t03-q4",
    "note_id": 3956533365,
    "course": "Felsefe",
    "topic": "Sonuççulukta toplam ve dağılım",
    "accepted_answers": [
      "yüksek toplamlı seçeneği"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t03-q5",
    "note_id": 3939755746,
    "course": "Felsefe",
    "topic": "Sonuççulukta toplam ve dağılım",
    "accepted_answers": [
      "toplam ile dağılım"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t04-q1",
    "note_id": 562699713,
    "course": "Felsefe",
    "topic": "Siyasal sözleşmede gerekçelendirme",
    "accepted_answers": [
      "zorunlu olarak varsaymaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t04-q2",
    "note_id": 512366856,
    "course": "Felsefe",
    "topic": "Siyasal sözleşmede gerekçelendirme",
    "accepted_answers": [
      "güç ile meşruiyet"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t04-q3",
    "note_id": 529144475,
    "course": "Felsefe",
    "topic": "Siyasal sözleşmede gerekçelendirme",
    "accepted_answers": [
      "gerekçesi ve varsayımları"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t04-q4",
    "note_id": 613032570,
    "course": "Felsefe",
    "topic": "Estetik yargıda beğeni ve gerekçe",
    "accepted_answers": [
      "ekonomik değer ile estetik değerlendirmeyi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-felsefe-t04-q5",
    "note_id": 629810189,
    "course": "Felsefe",
    "topic": "Estetik yargıda beğeni ve gerekçe",
    "accepted_answers": [
      "gerekçeli bir estetik çözümleme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t01-q1",
    "note_id": 1392888391,
    "course": "Edebiyat",
    "topic": "Anlatıcının güvenilirliğini değerlendirme",
    "accepted_answers": [
      "öz değerlendirmesini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t01-q2",
    "note_id": 1409666010,
    "course": "Edebiyat",
    "topic": "Anlatıcının güvenilirliğini değerlendirme",
    "accepted_answers": [
      "yazar ile anlatıcıyı özdeşleştirme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t01-q3",
    "note_id": 1426443629,
    "course": "Edebiyat",
    "topic": "Anlatıcının güvenilirliğini değerlendirme",
    "accepted_answers": [
      "güvenilmezlik kanıtı değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t01-q4",
    "note_id": 1309000296,
    "course": "Edebiyat",
    "topic": "Serbest dolaylı anlatımda ses",
    "accepted_answers": [
      "serbest dolaylı anlatıma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t01-q5",
    "note_id": 1325777915,
    "course": "Edebiyat",
    "topic": "Serbest dolaylı anlatımda ses",
    "accepted_answers": [
      "kime ait olduğu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t02-q1",
    "note_id": 2789637700,
    "course": "Edebiyat",
    "topic": "Dramatik ironide bilgi farkı",
    "accepted_answers": [
      "bilgi farkıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t02-q2",
    "note_id": 2839970557,
    "course": "Edebiyat",
    "topic": "Dramatik ironide bilgi farkı",
    "accepted_answers": [
      "dramatik ironi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t02-q3",
    "note_id": 2823192938,
    "course": "Edebiyat",
    "topic": "Dramatik ironide bilgi farkı",
    "accepted_answers": [
      "trajik gerilimi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t02-q4",
    "note_id": 2739304843,
    "course": "Edebiyat",
    "topic": "Şiirde konuşan özne ve persona",
    "accepted_answers": [
      "aynı olmak zorunda olmadığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t02-q5",
    "note_id": 2722527224,
    "course": "Edebiyat",
    "topic": "Şiirde konuşan özne ve persona",
    "accepted_answers": [
      "metin içi muhatap ile gerçek okuru"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t03-q1",
    "note_id": 59712029,
    "course": "Edebiyat",
    "topic": "Ad aktarmasında ilişki türü",
    "accepted_answers": [
      "mekân-insan"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t03-q2",
    "note_id": 9379172,
    "course": "Edebiyat",
    "topic": "Ad aktarmasında ilişki türü",
    "accepted_answers": [
      "ad aktarmasıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t03-q3",
    "note_id": 26156791,
    "course": "Edebiyat",
    "topic": "Ad aktarmasında ilişki türü",
    "accepted_answers": [
      "ilişkiye dayalı aktarım"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t03-q4",
    "note_id": 4270791230,
    "course": "Edebiyat",
    "topic": "İmge ve duyusal ayrıntı",
    "accepted_answers": [
      "koku"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t03-q5",
    "note_id": 4287568849,
    "course": "Edebiyat",
    "topic": "İmge ve duyusal ayrıntı",
    "accepted_answers": [
      "gerekmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t04-q1",
    "note_id": 3598773690,
    "course": "Edebiyat",
    "topic": "Dize sonu ve cümle akışı",
    "accepted_answers": [
      "örtüşmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t04-q2",
    "note_id": 3581996071,
    "course": "Edebiyat",
    "topic": "Dize sonu ve cümle akışı",
    "accepted_answers": [
      "sözdizimsel devamını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t04-q3",
    "note_id": 3565218452,
    "course": "Edebiyat",
    "topic": "Dize sonu ve cümle akışı",
    "accepted_answers": [
      "kanıtlamaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t04-q4",
    "note_id": 3548440833,
    "course": "Edebiyat",
    "topic": "Şiirde düşünce dönüşü",
    "accepted_answers": [
      "düşünce dönüşü"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-edebiyat-t04-q5",
    "note_id": 3531663214,
    "course": "Edebiyat",
    "topic": "Şiirde düşünce dönüşü",
    "accepted_answers": [
      "bölümlerin anlam ilişkisini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t01-q1",
    "note_id": 177175934,
    "course": "Vatandaşlık",
    "topic": "Hak sınırlamasında ölçülülük",
    "accepted_answers": [
      "gereksiz kılmaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t01-q2",
    "note_id": 160398315,
    "course": "Vatandaşlık",
    "topic": "Hak sınırlamasında ölçülülük",
    "accepted_answers": [
      "ölçülülük"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t01-q3",
    "note_id": 143620696,
    "course": "Vatandaşlık",
    "topic": "Hak sınırlamasında ölçülülük",
    "accepted_answers": [
      "kanunilik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t01-q4",
    "note_id": 261064029,
    "course": "Vatandaşlık",
    "topic": "Eşitlik ve farklı durumlar",
    "accepted_answers": [
      "doğru değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t01-q5",
    "note_id": 244286410,
    "course": "Vatandaşlık",
    "topic": "Eşitlik ve farklı durumlar",
    "accepted_answers": [
      "kanun önünde eşitlik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t02-q1",
    "note_id": 1621439749,
    "course": "Vatandaşlık",
    "topic": "Suçta ve cezada kanunilik",
    "accepted_answers": [
      "aykırıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t02-q2",
    "note_id": 1571106892,
    "course": "Vatandaşlık",
    "topic": "Suçta ve cezada kanunilik",
    "accepted_answers": [
      "suçta ve cezada kanunilik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t02-q3",
    "note_id": 1587884511,
    "course": "Vatandaşlık",
    "topic": "Suçta ve cezada kanunilik",
    "accepted_answers": [
      "dayanak olamaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t02-q4",
    "note_id": 1537551654,
    "course": "Vatandaşlık",
    "topic": "İsnat ve mahkûmiyet ayrımı",
    "accepted_answers": [
      "masumiyet karinesiyle"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t02-q5",
    "note_id": 1554329273,
    "course": "Vatandaşlık",
    "topic": "İsnat ve mahkûmiyet ayrımı",
    "accepted_answers": [
      "kendiliğinden engellemez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t03-q1",
    "note_id": 1991653036,
    "course": "Vatandaşlık",
    "topic": "Vergilendirmede güç ve kanunilik",
    "accepted_answers": [
      "mali güce göre vergilendirme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t03-q2",
    "note_id": 2041985893,
    "course": "Vatandaşlık",
    "topic": "Vergilendirmede güç ve kanunilik",
    "accepted_answers": [
      "vergilerin kanuniliği"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t03-q3",
    "note_id": 2025208274,
    "course": "Vatandaşlık",
    "topic": "Vergilendirmede güç ve kanunilik",
    "accepted_answers": [
      "mali güç ve kanunilik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t03-q4",
    "note_id": 1941320179,
    "course": "Vatandaşlık",
    "topic": "Dilekçe ve bilgi edinme",
    "accepted_answers": [
      "bilgi edinme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t03-q5",
    "note_id": 1924542560,
    "course": "Vatandaşlık",
    "topic": "Dilekçe ve bilgi edinme",
    "accepted_answers": [
      "garanti etmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t04-q1",
    "note_id": 3888522259,
    "course": "Vatandaşlık",
    "topic": "Merkezden ve yerinden yönetim",
    "accepted_answers": [
      "göstermez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t04-q2",
    "note_id": 3905299878,
    "course": "Vatandaşlık",
    "topic": "Merkezden ve yerinden yönetim",
    "accepted_answers": [
      "örgütlenmenin hukuki niteliği"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t04-q3",
    "note_id": 3922077497,
    "course": "Vatandaşlık",
    "topic": "Merkezden ve yerinden yönetim",
    "accepted_answers": [
      "idarenin bütünlüğü"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t04-q4",
    "note_id": 3938855116,
    "course": "Vatandaşlık",
    "topic": "İdari takdir ve yargısal denetim",
    "accepted_answers": [
      "yerindelik denetimi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-vatandaslik-t04-q5",
    "note_id": 3955632735,
    "course": "Vatandaşlık",
    "topic": "İdari takdir ve yargısal denetim",
    "accepted_answers": [
      "hukuk kurallarından bağımsız"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t01-q1",
    "note_id": 2182831978,
    "course": "Coğrafya",
    "topic": "Eş yükselti eğrilerinde eğim",
    "accepted_answers": [
      "%5"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t01-q2",
    "note_id": 2166054359,
    "course": "Coğrafya",
    "topic": "Eş yükselti eğrilerinde eğim",
    "accepted_answers": [
      "daha büyüktür"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t01-q3",
    "note_id": 2149276740,
    "course": "Coğrafya",
    "topic": "Eş yükselti eğrilerinde eğim",
    "accepted_answers": [
      "ölçek ve yükselti aralığı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t01-q4",
    "note_id": 2132499121,
    "course": "Coğrafya",
    "topic": "Yağış ve su bütçesi",
    "accepted_answers": [
      "140 birim artar"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t01-q5",
    "note_id": 2115721502,
    "course": "Coğrafya",
    "topic": "Yağış ve su bütçesi",
    "accepted_answers": [
      "çıkarılamaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t02-q1",
    "note_id": 1484783441,
    "course": "Coğrafya",
    "topic": "Kentleşme ve yüzey akışı",
    "accepted_answers": [
      "kısalması"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t02-q2",
    "note_id": 1434450584,
    "course": "Coğrafya",
    "topic": "Kentleşme ve yüzey akışı",
    "accepted_answers": [
      "toprağa sızmayı desteklemektir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t02-q3",
    "note_id": 1451228203,
    "course": "Coğrafya",
    "topic": "Kentleşme ve yüzey akışı",
    "accepted_answers": [
      "yağış şiddeti ve havza özellikleri"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t02-q4",
    "note_id": 1535116298,
    "course": "Coğrafya",
    "topic": "Okyanus akıntısı ve ısı taşınımı",
    "accepted_answers": [
      "yalnız enlemle açıklanamayacağını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t02-q5",
    "note_id": 1551893917,
    "course": "Coğrafya",
    "topic": "Okyanus akıntısı ve ısı taşınımı",
    "accepted_answers": [
      "yeniden dağıtılmasıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t03-q1",
    "note_id": 4209486232,
    "course": "Coğrafya",
    "topic": "İklim normali ve tekil hava olayı",
    "accepted_answers": [
      "tek başına çürütmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t03-q2",
    "note_id": 4259819089,
    "course": "Coğrafya",
    "topic": "İklim normali ve tekil hava olayı",
    "accepted_answers": [
      "mevsimsel dağılımın"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t03-q3",
    "note_id": 4243041470,
    "course": "Coğrafya",
    "topic": "İklim normali ve tekil hava olayı",
    "accepted_answers": [
      "ölçüm koşulları"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t03-q4",
    "note_id": 4293374327,
    "course": "Coğrafya",
    "topic": "Nüfusun yaş yapısını yorumlama",
    "accepted_answers": [
      "%50"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t03-q5",
    "note_id": 4276596708,
    "course": "Coğrafya",
    "topic": "Nüfusun yaş yapısını yorumlama",
    "accepted_answers": [
      "garanti etmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t04-q1",
    "note_id": 965310903,
    "course": "Coğrafya",
    "topic": "Kent nüfusunda sayı ve pay",
    "accepted_answers": [
      "%60"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t04-q2",
    "note_id": 982088522,
    "course": "Coğrafya",
    "topic": "Kent nüfusunda sayı ve pay",
    "accepted_answers": [
      "göç olarak yorumlanamaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t04-q3",
    "note_id": 998866141,
    "course": "Coğrafya",
    "topic": "Kent nüfusunda sayı ve pay",
    "accepted_answers": [
      "kentsel alan tanımlarını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t04-q4",
    "note_id": 881422808,
    "course": "Coğrafya",
    "topic": "Yer altı suyu ve akarsu etkileşimi",
    "accepted_answers": [
      "azalması mümkündür"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-cografya-t04-q5",
    "note_id": 898200427,
    "course": "Coğrafya",
    "topic": "Yer altı suyu ve akarsu etkileşimi",
    "accepted_answers": [
      "akiferin bağlantısı ve geçirgenliğine"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t01-q1",
    "note_id": 2294797752,
    "course": "Psikoloji",
    "topic": "Fark eşiğinde mutlak miktar yerine oran",
    "accepted_answers": [
      "0,04",
      "0.04",
      "%4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t01-q2",
    "note_id": 2345130609,
    "course": "Psikoloji",
    "topic": "Fark eşiğinde mutlak miktar yerine oran",
    "accepted_answers": [
      "iki katına",
      "2 katına"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t01-q3",
    "note_id": 2328352990,
    "course": "Psikoloji",
    "topic": "Fark eşiğinde mutlak miktar yerine oran",
    "accepted_answers": [
      "göreli"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t01-q4",
    "note_id": 2378685847,
    "course": "Psikoloji",
    "topic": "Belirsiz uyaranı bağlam içinde yorumlamak",
    "accepted_answers": [
      "bağlamdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t01-q5",
    "note_id": 2361908228,
    "course": "Psikoloji",
    "topic": "Belirsiz uyaranı bağlam içinde yorumlamak",
    "accepted_answers": [
      "yukarıdan aşağıya"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t02-q1",
    "note_id": 3050703387,
    "course": "Psikoloji",
    "topic": "Seyirci etkisi neden her görevde aynı değildir?",
    "accepted_answers": [
      "koşula bağlı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t02-q2",
    "note_id": 3067481006,
    "course": "Psikoloji",
    "topic": "Seyirci etkisi neden her görevde aynı değildir?",
    "accepted_answers": [
      "karıştırıcı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t02-q3",
    "note_id": 3084258625,
    "course": "Psikoloji",
    "topic": "Seyirci etkisi neden her görevde aynı değildir?",
    "accepted_answers": [
      "genellemektir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t02-q4",
    "note_id": 3101036244,
    "course": "Psikoloji",
    "topic": "Ortak üründe bireysel katkının görünürlüğü",
    "accepted_answers": [
      "sosyal kaytarma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t02-q5",
    "note_id": 3117813863,
    "course": "Psikoloji",
    "topic": "Ortak üründe bireysel katkının görünürlüğü",
    "accepted_answers": [
      "bireysel sorumluluğu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t03-q1",
    "note_id": 521897354,
    "course": "Psikoloji",
    "topic": "Gruba uyarken amaç kabul görmek mi, doğruyu bulmak mı?",
    "accepted_answers": [
      "normatif"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t03-q2",
    "note_id": 505119735,
    "course": "Psikoloji",
    "topic": "Gruba uyarken amaç kabul görmek mi, doğruyu bulmak mı?",
    "accepted_answers": [
      "bilgisel"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t03-q3",
    "note_id": 488342116,
    "course": "Psikoloji",
    "topic": "Gruba uyarken amaç kabul görmek mi, doğruyu bulmak mı?",
    "accepted_answers": [
      "özel yargısını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t03-q4",
    "note_id": 471564497,
    "course": "Psikoloji",
    "topic": "Tutum ile davranış çatışınca",
    "accepted_answers": [
      "bilişsel çelişkiyi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t03-q5",
    "note_id": 454786878,
    "course": "Psikoloji",
    "topic": "Tutum ile davranış çatışınca",
    "accepted_answers": [
      "yetersizdir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t04-q1",
    "note_id": 2224693677,
    "course": "Psikoloji",
    "topic": "Yaş farkı ile kuşak farkını ayırmak",
    "accepted_answers": [
      "boylamsal"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t04-q2",
    "note_id": 2174360820,
    "course": "Psikoloji",
    "topic": "Yaş farkı ile kuşak farkını ayırmak",
    "accepted_answers": [
      "kuşak etkisi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t04-q3",
    "note_id": 2191138439,
    "course": "Psikoloji",
    "topic": "Yaş farkı ile kuşak farkını ayırmak",
    "accepted_answers": [
      "yükselebilir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t04-q4",
    "note_id": 2140805582,
    "course": "Psikoloji",
    "topic": "Gözlem yapılan ortam davranışı değiştirebilir",
    "accepted_answers": [
      "gözleniyor olmanın"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-psikoloji-t04-q5",
    "note_id": 2157583201,
    "course": "Psikoloji",
    "topic": "Gözlem yapılan ortam davranışı değiştirebilir",
    "accepted_answers": [
      "ortadan kaldırmaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t01-q1",
    "note_id": 3556324145,
    "course": "Müzecilik",
    "topic": "Bağıl nemi sıcaklıktan ayrı okumamak",
    "accepted_answers": [
      "düşürebilir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t01-q2",
    "note_id": 3505991288,
    "course": "Müzecilik",
    "topic": "Bağıl nemi sıcaklıktan ayrı okumamak",
    "accepted_answers": [
      "mikroiklimi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t01-q3",
    "note_id": 3522768907,
    "course": "Müzecilik",
    "topic": "Bağıl nemi sıcaklıktan ayrı okumamak",
    "accepted_answers": [
      "malzeme duyarlılığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t01-q4",
    "note_id": 3606657002,
    "course": "Müzecilik",
    "topic": "Soğuk depodan çıkarılan nesnede yoğuşma riski",
    "accepted_answers": [
      "yoğuşma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t01-q5",
    "note_id": 3623434621,
    "course": "Müzecilik",
    "topic": "Soğuk depodan çıkarılan nesnede yoğuşma riski",
    "accepted_answers": [
      "doğru değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t02-q1",
    "note_id": 2106837450,
    "course": "Müzecilik",
    "topic": "Tekrarlanabilir ölçüm her zaman doğru ölçüm değildir",
    "accepted_answers": [
      "sistematik sapma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t02-q2",
    "note_id": 2090059831,
    "course": "Müzecilik",
    "topic": "Tekrarlanabilir ölçüm her zaman doğru ölçüm değildir",
    "accepted_answers": [
      "kaçırabilir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t02-q3",
    "note_id": 2073282212,
    "course": "Müzecilik",
    "topic": "Tekrarlanabilir ölçüm her zaman doğru ölçüm değildir",
    "accepted_answers": [
      "mekânsal temsil"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t02-q4",
    "note_id": 2056504593,
    "course": "Müzecilik",
    "topic": "Dijital koleksiyonda dosyanın değiştiğini fark etmek",
    "accepted_answers": [
      "bit düzeyinde"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t02-q5",
    "note_id": 2039726974,
    "course": "Müzecilik",
    "topic": "Dijital koleksiyonda dosyanın değiştiğini fark etmek",
    "accepted_answers": [
      "kanıtlamaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t03-q1",
    "note_id": 382252891,
    "course": "Müzecilik",
    "topic": "Üç boyutlu modelin görmediği yüzeyler",
    "accepted_answers": [
      "veri kapsamı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t03-q2",
    "note_id": 399030510,
    "course": "Müzecilik",
    "topic": "Üç boyutlu modelin görmediği yüzeyler",
    "accepted_answers": [
      "ölçüm ile yorumun"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t03-q3",
    "note_id": 415808129,
    "course": "Müzecilik",
    "topic": "Üç boyutlu modelin görmediği yüzeyler",
    "accepted_answers": [
      "güvenilir değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t03-q4",
    "note_id": 432585748,
    "course": "Müzecilik",
    "topic": "Araştırma için örnek almanın bedeli",
    "accepted_answers": [
      "tahribatlı örnekleme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t03-q5",
    "note_id": 449363367,
    "course": "Müzecilik",
    "topic": "Araştırma için örnek almanın bedeli",
    "accepted_answers": [
      "temsil etmeyebilir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t04-q1",
    "note_id": 3232956372,
    "course": "Müzecilik",
    "topic": "Dijital erişimde her bilgi aynı açıklıkta değildir",
    "accepted_answers": [
      "kültürel mirası koruma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t04-q2",
    "note_id": 3283289229,
    "course": "Müzecilik",
    "topic": "Dijital erişimde her bilgi aynı açıklıkta değildir",
    "accepted_answers": [
      "sağlamaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t04-q3",
    "note_id": 3266511610,
    "course": "Müzecilik",
    "topic": "Dijital erişimde her bilgi aynı açıklıkta değildir",
    "accepted_answers": [
      "etik değerlendirmeye"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t04-q4",
    "note_id": 3182623515,
    "course": "Müzecilik",
    "topic": "Sergiyi açmadan önce küçük ölçekte değerlendirmek",
    "accepted_answers": [
      "formatif"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzecilik-t04-q5",
    "note_id": 3165845896,
    "course": "Müzecilik",
    "topic": "Sergiyi açmadan önce küçük ölçekte değerlendirmek",
    "accepted_answers": [
      "göstermez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t01-q1",
    "note_id": 2243036839,
    "course": "Sanat",
    "topic": "Denge için iki tarafın aynı olması gerekmez",
    "accepted_answers": [
      "yüzölçümüne"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t01-q2",
    "note_id": 2259814458,
    "course": "Sanat",
    "topic": "Denge için iki tarafın aynı olması gerekmez",
    "accepted_answers": [
      "asimetrik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t01-q3",
    "note_id": 2276592077,
    "course": "Sanat",
    "topic": "Denge için iki tarafın aynı olması gerekmez",
    "accepted_answers": [
      "görsel ağırlığı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t01-q4",
    "note_id": 2159148744,
    "course": "Sanat",
    "topic": "Eserin boyutu ile izleyicinin konumu",
    "accepted_answers": [
      "kanıtlamaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t01-q5",
    "note_id": 2175926363,
    "course": "Sanat",
    "topic": "Eserin boyutu ile izleyicinin konumu",
    "accepted_answers": [
      "ölçek"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t02-q1",
    "note_id": 3639786148,
    "course": "Sanat",
    "topic": "Bakış doğrultusunda kısalan biçimler",
    "accepted_answers": [
      "rakurs"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t02-q2",
    "note_id": 3690119005,
    "course": "Sanat",
    "topic": "Bakış doğrultusunda kısalan biçimler",
    "accepted_answers": [
      "göstermez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t02-q3",
    "note_id": 3673341386,
    "course": "Sanat",
    "topic": "Bakış doğrultusunda kısalan biçimler",
    "accepted_answers": [
      "perspektif etkisiyle"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t02-q4",
    "note_id": 3589453291,
    "course": "Sanat",
    "topic": "Aynı renk farklı çevrede farklı okunabilir",
    "accepted_answers": [
      "bağlamdan"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t02-q5",
    "note_id": 3572675672,
    "course": "Sanat",
    "topic": "Aynı renk farklı çevrede farklı okunabilir",
    "accepted_answers": [
      "güvenilir değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t03-q1",
    "note_id": 1122140797,
    "course": "Sanat",
    "topic": "Kayıp alanı tamamlama ile özgün boyayı örtmek",
    "accepted_answers": [
      "aynı işlem değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t03-q2",
    "note_id": 1071807940,
    "course": "Sanat",
    "topic": "Kayıp alanı tamamlama ile özgün boyayı örtmek",
    "accepted_answers": [
      "müdahale geçmişini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t03-q3",
    "note_id": 1088585559,
    "course": "Sanat",
    "topic": "Kayıp alanı tamamlama ile özgün boyayı örtmek",
    "accepted_answers": [
      "sonraki müdahaleleri"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t03-q4",
    "note_id": 1038252702,
    "course": "Sanat",
    "topic": "Bir eserin bugünkü görünüşü tarihinin tamamı değildir",
    "accepted_answers": [
      "gerektirmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t03-q5",
    "note_id": 1055030321,
    "course": "Sanat",
    "topic": "Bir eserin bugünkü görünüşü tarihinin tamamı değildir",
    "accepted_answers": [
      "koruma raporları"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t04-q1",
    "note_id": 366235162,
    "course": "Sanat",
    "topic": "Kısa pozlama hareketi nasıl kaydeder?",
    "accepted_answers": [
      "daha kısa"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t04-q2",
    "note_id": 349457543,
    "course": "Sanat",
    "topic": "Kısa pozlama hareketi nasıl kaydeder?",
    "accepted_answers": [
      "pozlama süresidir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t04-q3",
    "note_id": 332679924,
    "course": "Sanat",
    "topic": "Kısa pozlama hareketi nasıl kaydeder?",
    "accepted_answers": [
      "tek estetik ölçüt"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t04-q4",
    "note_id": 315902305,
    "course": "Sanat",
    "topic": "Netlik alanı ile odak uzaklığı ayrı değişkenlerdir",
    "accepted_answers": [
      "daha kısık"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-sanat-t04-q5",
    "note_id": 299124686,
    "course": "Sanat",
    "topic": "Netlik alanı ile odak uzaklığı ayrı değişkenlerdir",
    "accepted_answers": [
      "artırır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t01-q1",
    "note_id": 345296074,
    "course": "Müzik",
    "topic": "Geçici merkez ile ana ton değişimini ayırmak",
    "accepted_answers": [
      "dominantın dominantı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t01-q2",
    "note_id": 328518455,
    "course": "Müzik",
    "topic": "Geçici merkez ile ana ton değişimini ayırmak",
    "accepted_answers": [
      "zorunlu kılmaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t01-q3",
    "note_id": 311740836,
    "course": "Müzik",
    "topic": "Geçici merkez ile ana ton değişimini ayırmak",
    "accepted_answers": [
      "sonraki yönelmesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t01-q4",
    "note_id": 294963217,
    "course": "Müzik",
    "topic": "Paralel minörden ödünç alınan akor",
    "accepted_answers": [
      "iv"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t01-q5",
    "note_id": 278185598,
    "course": "Müzik",
    "topic": "Paralel minörden ödünç alınan akor",
    "accepted_answers": [
      "La minördür"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t02-q1",
    "note_id": 1794782769,
    "course": "Müzik",
    "topic": "Aynı fikrin nota sürelerini büyütmek",
    "accepted_answers": [
      "yarım-çeyrek-çeyrek"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t02-q2",
    "note_id": 1744449912,
    "course": "Müzik",
    "topic": "Aynı fikrin nota sürelerini büyütmek",
    "accepted_answers": [
      "korunur"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t02-q3",
    "note_id": 1761227531,
    "course": "Müzik",
    "topic": "Aynı fikrin nota sürelerini büyütmek",
    "accepted_answers": [
      "iki katına",
      "2 katına"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t02-q4",
    "note_id": 1845115626,
    "course": "Müzik",
    "topic": "Yönü çevirmek ile notaları sondan okumak",
    "accepted_answers": [
      "aşağı ikili ardından yukarı üçlü"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t02-q5",
    "note_id": 1861893245,
    "course": "Müzik",
    "topic": "Yönü çevirmek ile notaları sondan okumak",
    "accepted_answers": [
      "geriye çalma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t03-q1",
    "note_id": 2159773176,
    "course": "Müzik",
    "topic": "A-B-A dönüşü nasıl okunur?",
    "accepted_answers": [
      "A-B-A"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t03-q2",
    "note_id": 2210106033,
    "course": "Müzik",
    "topic": "A-B-A dönüşü nasıl okunur?",
    "accepted_answers": [
      "bölüm yapısı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t03-q3",
    "note_id": 2193328414,
    "course": "Müzik",
    "topic": "A-B-A dönüşü nasıl okunur?",
    "accepted_answers": [
      "engel değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t03-q4",
    "note_id": 2243661271,
    "course": "Müzik",
    "topic": "Hazırlık, gecikme ve çözülme",
    "accepted_answers": [
      "askıda ses"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t03-q5",
    "note_id": 2226883652,
    "course": "Müzik",
    "topic": "Hazırlık, gecikme ve çözülme",
    "accepted_answers": [
      "aralığın değişimini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t04-q1",
    "note_id": 1275310231,
    "course": "Müzik",
    "topic": "Bir üslup kuralını evrensel yasaya çevirmemek",
    "accepted_answers": [
      "paralel tam beşli"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t04-q2",
    "note_id": 1292087850,
    "course": "Müzik",
    "topic": "Bir üslup kuralını evrensel yasaya çevirmemek",
    "accepted_answers": [
      "yanlıştır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t04-q3",
    "note_id": 1308865469,
    "course": "Müzik",
    "topic": "Bir üslup kuralını evrensel yasaya çevirmemek",
    "accepted_answers": [
      "üslup bağlamını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t04-q4",
    "note_id": 1191422136,
    "course": "Müzik",
    "topic": "Bölümün görevi yalnız temasının adı değildir",
    "accepted_answers": [
      "geçiş"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-muzik-t04-q5",
    "note_id": 1208199755,
    "course": "Müzik",
    "topic": "Bölümün görevi yalnız temasının adı değildir",
    "accepted_answers": [
      "yapısal işlevin"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t01-q1",
    "note_id": 3851054599,
    "course": "Mimari",
    "topic": "Hava sızdırmazlığı ile buhar direnci aynı değildir",
    "accepted_answers": [
      "kesin değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t01-q2",
    "note_id": 3867832218,
    "course": "Mimari",
    "topic": "Hava sızdırmazlığı ile buhar direnci aynı değildir",
    "accepted_answers": [
      "hava bariyerinin sürekliliği"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t01-q3",
    "note_id": 3884609837,
    "course": "Mimari",
    "topic": "Hava sızdırmazlığı ile buhar direnci aynı değildir",
    "accepted_answers": [
      "iki farklı taşıma mekanizması"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t01-q4",
    "note_id": 3767166504,
    "course": "Mimari",
    "topic": "Yoğuşmayı yalnız oda sıcaklığıyla açıklamamak",
    "accepted_answers": [
      "yoğuşma riski vardır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t01-q5",
    "note_id": 3783944123,
    "course": "Mimari",
    "topic": "Yoğuşmayı yalnız oda sıcaklığıyla açıklamamak",
    "accepted_answers": [
      "yerel yüzey sıcaklığının"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t02-q1",
    "note_id": 952836612,
    "course": "Mimari",
    "topic": "Binanın yapımı ile kullanımı farklı emisyon kaynaklarıdır",
    "accepted_answers": [
      "gömülü karbon"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t02-q2",
    "note_id": 1003169469,
    "course": "Mimari",
    "topic": "Binanın yapımı ile kullanımı farklı emisyon kaynaklarıdır",
    "accepted_answers": [
      "işletme karbonu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t02-q3",
    "note_id": 986391850,
    "course": "Mimari",
    "topic": "Binanın yapımı ile kullanımı farklı emisyon kaynaklarıdır",
    "accepted_answers": [
      "ikinci projede"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t02-q4",
    "note_id": 902503755,
    "course": "Mimari",
    "topic": "Eşdeğer hizmeti karşılaştırmak",
    "accepted_answers": [
      "iki uygulama"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t02-q5",
    "note_id": 885726136,
    "course": "Mimari",
    "topic": "Eşdeğer hizmeti karşılaştırmak",
    "accepted_answers": [
      "eşdeğer hizmeti"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t03-q1",
    "note_id": 2517878237,
    "course": "Mimari",
    "topic": "Oda içindeki yankılanma, komşuya geçen ses değildir",
    "accepted_answers": [
      "çınlama süresi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t03-q2",
    "note_id": 2467545380,
    "course": "Mimari",
    "topic": "Oda içindeki yankılanma, komşuya geçen ses değildir",
    "accepted_answers": [
      "kanıtlamaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t03-q3",
    "note_id": 2484322999,
    "course": "Mimari",
    "topic": "Oda içindeki yankılanma, komşuya geçen ses değildir",
    "accepted_answers": [
      "ortadan kaldırmaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t03-q4",
    "note_id": 2433990142,
    "course": "Mimari",
    "topic": "Daha çok ışık her zaman daha iyi görme değildir",
    "accepted_answers": [
      "kamaşma kontrolü"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t03-q5",
    "note_id": 2450767761,
    "course": "Mimari",
    "topic": "Daha çok ışık her zaman daha iyi görme değildir",
    "accepted_answers": [
      "yön ve güneş koşullarındaki"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t04-q1",
    "note_id": 1803549306,
    "course": "Mimari",
    "topic": "Taşıyıcı güvenliği ile eşya riskini ayırmak",
    "accepted_answers": [
      "yapısal olmayan"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t04-q2",
    "note_id": 1786771687,
    "course": "Mimari",
    "topic": "Taşıyıcı güvenliği ile eşya riskini ayırmak",
    "accepted_answers": [
      "doğru değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t04-q3",
    "note_id": 1769994068,
    "course": "Mimari",
    "topic": "Taşıyıcı güvenliği ile eşya riskini ayırmak",
    "accepted_answers": [
      "göstermez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t04-q4",
    "note_id": 1753216449,
    "course": "Mimari",
    "topic": "Yerleşimde yalnız tehlikeyi değil etkilediği yolu da görmek",
    "accepted_answers": [
      "tahliye yolunu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-mimari-t04-q5",
    "note_id": 1736438830,
    "course": "Mimari",
    "topic": "Yerleşimde yalnız tehlikeyi değil etkilediği yolu da görmek",
    "accepted_answers": [
      "kanıtlamadığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t01-q1",
    "note_id": 4037981319,
    "course": "Teknoloji",
    "topic": "İkili arama hangi ön koşula dayanır?",
    "accepted_answers": [
      "10"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t01-q2",
    "note_id": 4054758938,
    "course": "Teknoloji",
    "topic": "İkili arama hangi ön koşula dayanır?",
    "accepted_answers": [
      "sıralı olmasıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t01-q3",
    "note_id": 4071536557,
    "course": "Teknoloji",
    "topic": "İkili arama hangi ön koşula dayanır?",
    "accepted_answers": [
      "bir artar"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t01-q4",
    "note_id": 3954093224,
    "course": "Teknoloji",
    "topic": "Kodun iki döngü içermesi tek başına yeterli bilgi değildir",
    "accepted_answers": [
      "n²",
      "n^2",
      "n*n"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t01-q5",
    "note_id": 3970870843,
    "course": "Teknoloji",
    "topic": "Kodun iki döngü içermesi tek başına yeterli bilgi değildir",
    "accepted_answers": [
      "doğrusal"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t02-q1",
    "note_id": 1139763332,
    "course": "Teknoloji",
    "topic": "Ya da sözcüğünün iki farklı mantığı",
    "accepted_answers": [
      "yanlıştır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t02-q2",
    "note_id": 1190096189,
    "course": "Teknoloji",
    "topic": "Ya da sözcüğünün iki farklı mantığı",
    "accepted_answers": [
      "XOR"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t02-q3",
    "note_id": 1173318570,
    "course": "Teknoloji",
    "topic": "Ya da sözcüğünün iki farklı mantığı",
    "accepted_answers": [
      "XOR"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t02-q4",
    "note_id": 1089430475,
    "course": "Teknoloji",
    "topic": "Karakter sayısı dosya boyutu değildir",
    "accepted_answers": [
      "yanlıştır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t02-q5",
    "note_id": 1072652856,
    "course": "Teknoloji",
    "topic": "Karakter sayısı dosya boyutu değildir",
    "accepted_answers": [
      "geçerli kodlama olmamasına"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t03-q1",
    "note_id": 2704804957,
    "course": "Teknoloji",
    "topic": "Aynı istek tekrarlanınca ne sabit kalır?",
    "accepted_answers": [
      "korunabilir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t03-q2",
    "note_id": 2654472100,
    "course": "Teknoloji",
    "topic": "Aynı istek tekrarlanınca ne sabit kalır?",
    "accepted_answers": [
      "güvenli değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t03-q3",
    "note_id": 2671249719,
    "course": "Teknoloji",
    "topic": "Aynı istek tekrarlanınca ne sabit kalır?",
    "accepted_answers": [
      "zorunlu kılmaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t03-q4",
    "note_id": 2620916862,
    "course": "Teknoloji",
    "topic": "Taşıma protokolünün sağlamadığı garantiyi varsaymamak",
    "accepted_answers": [
      "garanti etmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t03-q5",
    "note_id": 2637694481,
    "course": "Teknoloji",
    "topic": "Taşıma protokolünün sağlamadığı garantiyi varsaymamak",
    "accepted_answers": [
      "mümkündür"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t04-q1",
    "note_id": 1990476026,
    "course": "Teknoloji",
    "topic": "Şifreli bağlantı içerik doğruluğu belgesi değildir",
    "accepted_answers": [
      "kanıtlamaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t04-q2",
    "note_id": 1973698407,
    "course": "Teknoloji",
    "topic": "Şifreli bağlantı içerik doğruluğu belgesi değildir",
    "accepted_answers": [
      "göstermez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t04-q3",
    "note_id": 1956920788,
    "course": "Teknoloji",
    "topic": "Şifreli bağlantı içerik doğruluğu belgesi değildir",
    "accepted_answers": [
      "farklı güven hedefleridir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t04-q4",
    "note_id": 1940143169,
    "course": "Teknoloji",
    "topic": "Kullanıcı girdisini komutla birleştirmemek",
    "accepted_answers": [
      "veri ve komut ayrımını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v56-teknoloji-t04-q5",
    "note_id": 1923365550,
    "course": "Teknoloji",
    "topic": "Kullanıcı girdisini komutla birleştirmemek",
    "accepted_answers": [
      "engellemez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  }
]$v56_questions$::jsonb;
 ldata jsonb:=$v56_lessons$[
  {
    "lesson_id": "tarih-v56-tarih-01-v56-tarih-t01-q1",
    "test_id": "lesson:tarih-v56-tarih-01-v56-tarih-t01-q1",
    "course": "Tarih",
    "unit_id": "tarih-v56-tarih-01",
    "unit_title": "Belgede amaç ve hedef kitle / Bağımsız tanıklık ve doğrulama",
    "title": "Belgede amaç ve hedef kitle / Bağımsız tanıklık ve doğrulama",
    "ordinal": 12,
    "fact_keys": [
      "v56-tarih-t01-q1",
      "v56-tarih-t01-q2",
      "v56-tarih-t01-q3",
      "v56-tarih-t01-q4",
      "v56-tarih-t01-q5"
    ]
  },
  {
    "lesson_id": "tarih-v56-tarih-02-v56-tarih-t02-q1",
    "test_id": "lesson:tarih-v56-tarih-02-v56-tarih-t02-q1",
    "course": "Tarih",
    "unit_id": "tarih-v56-tarih-02",
    "unit_title": "Tarihî fotoğrafı kanıt olarak okuma / Gazete haberi ve tarihî temsil",
    "title": "Tarihî fotoğrafı kanıt olarak okuma / Gazete haberi ve tarihî temsil",
    "ordinal": 13,
    "fact_keys": [
      "v56-tarih-t02-q1",
      "v56-tarih-t02-q2",
      "v56-tarih-t02-q3",
      "v56-tarih-t02-q4",
      "v56-tarih-t02-q5"
    ]
  },
  {
    "lesson_id": "tarih-v56-tarih-03-v56-tarih-t03-q1",
    "test_id": "lesson:tarih-v56-tarih-03-v56-tarih-t03-q1",
    "course": "Tarih",
    "unit_id": "tarih-v56-tarih-03",
    "unit_title": "Savaş sonrası ekonomik yeniden yapılanma / Soğuk Savaşta yardım ve güvenlik",
    "title": "Savaş sonrası ekonomik yeniden yapılanma / Soğuk Savaşta yardım ve güvenlik",
    "ordinal": 14,
    "fact_keys": [
      "v56-tarih-t03-q1",
      "v56-tarih-t03-q2",
      "v56-tarih-t03-q3",
      "v56-tarih-t03-q4",
      "v56-tarih-t03-q5"
    ]
  },
  {
    "lesson_id": "tarih-v56-tarih-04-v56-tarih-t04-q1",
    "test_id": "lesson:tarih-v56-tarih-04-v56-tarih-t04-q1",
    "course": "Tarih",
    "unit_id": "tarih-v56-tarih-04",
    "unit_title": "Tarihî hak belgelerinin bağlamı / Arşivde yokluk ve temsil",
    "title": "Tarihî hak belgelerinin bağlamı / Arşivde yokluk ve temsil",
    "ordinal": 15,
    "fact_keys": [
      "v56-tarih-t04-q1",
      "v56-tarih-t04-q2",
      "v56-tarih-t04-q3",
      "v56-tarih-t04-q4",
      "v56-tarih-t04-q5"
    ]
  },
  {
    "lesson_id": "cografya-v56-cografya-01-v56-cografya-t01-q1",
    "test_id": "lesson:cografya-v56-cografya-01-v56-cografya-t01-q1",
    "course": "Coğrafya",
    "unit_id": "cografya-v56-cografya-01",
    "unit_title": "Eş yükselti eğrilerinde eğim / Yağış ve su bütçesi",
    "title": "Eş yükselti eğrilerinde eğim / Yağış ve su bütçesi",
    "ordinal": 12,
    "fact_keys": [
      "v56-cografya-t01-q1",
      "v56-cografya-t01-q2",
      "v56-cografya-t01-q3",
      "v56-cografya-t01-q4",
      "v56-cografya-t01-q5"
    ]
  },
  {
    "lesson_id": "cografya-v56-cografya-02-v56-cografya-t02-q1",
    "test_id": "lesson:cografya-v56-cografya-02-v56-cografya-t02-q1",
    "course": "Coğrafya",
    "unit_id": "cografya-v56-cografya-02",
    "unit_title": "Kentleşme ve yüzey akışı / Okyanus akıntısı ve ısı taşınımı",
    "title": "Kentleşme ve yüzey akışı / Okyanus akıntısı ve ısı taşınımı",
    "ordinal": 13,
    "fact_keys": [
      "v56-cografya-t02-q1",
      "v56-cografya-t02-q2",
      "v56-cografya-t02-q3",
      "v56-cografya-t02-q4",
      "v56-cografya-t02-q5"
    ]
  },
  {
    "lesson_id": "cografya-v56-cografya-03-v56-cografya-t03-q1",
    "test_id": "lesson:cografya-v56-cografya-03-v56-cografya-t03-q1",
    "course": "Coğrafya",
    "unit_id": "cografya-v56-cografya-03",
    "unit_title": "İklim normali ve tekil hava olayı / Nüfusun yaş yapısını yorumlama",
    "title": "İklim normali ve tekil hava olayı / Nüfusun yaş yapısını yorumlama",
    "ordinal": 14,
    "fact_keys": [
      "v56-cografya-t03-q1",
      "v56-cografya-t03-q2",
      "v56-cografya-t03-q3",
      "v56-cografya-t03-q4",
      "v56-cografya-t03-q5"
    ]
  },
  {
    "lesson_id": "cografya-v56-cografya-04-v56-cografya-t04-q1",
    "test_id": "lesson:cografya-v56-cografya-04-v56-cografya-t04-q1",
    "course": "Coğrafya",
    "unit_id": "cografya-v56-cografya-04",
    "unit_title": "Kent nüfusunda sayı ve pay / Yer altı suyu ve akarsu etkileşimi",
    "title": "Kent nüfusunda sayı ve pay / Yer altı suyu ve akarsu etkileşimi",
    "ordinal": 15,
    "fact_keys": [
      "v56-cografya-t04-q1",
      "v56-cografya-t04-q2",
      "v56-cografya-t04-q3",
      "v56-cografya-t04-q4",
      "v56-cografya-t04-q5"
    ]
  },
  {
    "lesson_id": "vatandaslik-v56-vatandaslik-01-v56-vatandaslik-t01-q1",
    "test_id": "lesson:vatandaslik-v56-vatandaslik-01-v56-vatandaslik-t01-q1",
    "course": "Vatandaşlık",
    "unit_id": "vatandaslik-v56-vatandaslik-01",
    "unit_title": "Hak sınırlamasında ölçülülük / Eşitlik ve farklı durumlar",
    "title": "Hak sınırlamasında ölçülülük / Eşitlik ve farklı durumlar",
    "ordinal": 10,
    "fact_keys": [
      "v56-vatandaslik-t01-q1",
      "v56-vatandaslik-t01-q2",
      "v56-vatandaslik-t01-q3",
      "v56-vatandaslik-t01-q4",
      "v56-vatandaslik-t01-q5"
    ]
  },
  {
    "lesson_id": "vatandaslik-v56-vatandaslik-02-v56-vatandaslik-t02-q1",
    "test_id": "lesson:vatandaslik-v56-vatandaslik-02-v56-vatandaslik-t02-q1",
    "course": "Vatandaşlık",
    "unit_id": "vatandaslik-v56-vatandaslik-02",
    "unit_title": "Suçta ve cezada kanunilik / İsnat ve mahkûmiyet ayrımı",
    "title": "Suçta ve cezada kanunilik / İsnat ve mahkûmiyet ayrımı",
    "ordinal": 11,
    "fact_keys": [
      "v56-vatandaslik-t02-q1",
      "v56-vatandaslik-t02-q2",
      "v56-vatandaslik-t02-q3",
      "v56-vatandaslik-t02-q4",
      "v56-vatandaslik-t02-q5"
    ]
  },
  {
    "lesson_id": "vatandaslik-v56-vatandaslik-03-v56-vatandaslik-t03-q1",
    "test_id": "lesson:vatandaslik-v56-vatandaslik-03-v56-vatandaslik-t03-q1",
    "course": "Vatandaşlık",
    "unit_id": "vatandaslik-v56-vatandaslik-03",
    "unit_title": "Vergilendirmede güç ve kanunilik / Dilekçe ve bilgi edinme",
    "title": "Vergilendirmede güç ve kanunilik / Dilekçe ve bilgi edinme",
    "ordinal": 12,
    "fact_keys": [
      "v56-vatandaslik-t03-q1",
      "v56-vatandaslik-t03-q2",
      "v56-vatandaslik-t03-q3",
      "v56-vatandaslik-t03-q4",
      "v56-vatandaslik-t03-q5"
    ]
  },
  {
    "lesson_id": "vatandaslik-v56-vatandaslik-04-v56-vatandaslik-t04-q1",
    "test_id": "lesson:vatandaslik-v56-vatandaslik-04-v56-vatandaslik-t04-q1",
    "course": "Vatandaşlık",
    "unit_id": "vatandaslik-v56-vatandaslik-04",
    "unit_title": "Merkezden ve yerinden yönetim / İdari takdir ve yargısal denetim",
    "title": "Merkezden ve yerinden yönetim / İdari takdir ve yargısal denetim",
    "ordinal": 13,
    "fact_keys": [
      "v56-vatandaslik-t04-q1",
      "v56-vatandaslik-t04-q2",
      "v56-vatandaslik-t04-q3",
      "v56-vatandaslik-t04-q4",
      "v56-vatandaslik-t04-q5"
    ]
  },
  {
    "lesson_id": "muzecilik-v56-muzecilik-01-v56-muzecilik-t01-q1",
    "test_id": "lesson:muzecilik-v56-muzecilik-01-v56-muzecilik-t01-q1",
    "course": "Müzecilik",
    "unit_id": "muzecilik-v56-muzecilik-01",
    "unit_title": "Koleksiyon ikliminin veriye dayalı okunması",
    "title": "Koleksiyon ikliminin veriye dayalı okunması",
    "ordinal": 10,
    "fact_keys": [
      "v56-muzecilik-t01-q1",
      "v56-muzecilik-t01-q2",
      "v56-muzecilik-t01-q3",
      "v56-muzecilik-t01-q4",
      "v56-muzecilik-t01-q5"
    ]
  },
  {
    "lesson_id": "muzecilik-v56-muzecilik-02-v56-muzecilik-t02-q1",
    "test_id": "lesson:muzecilik-v56-muzecilik-02-v56-muzecilik-t02-q1",
    "course": "Müzecilik",
    "unit_id": "muzecilik-v56-muzecilik-02",
    "unit_title": "Ölçüm ve sayısal koruma",
    "title": "Ölçüm ve sayısal koruma",
    "ordinal": 11,
    "fact_keys": [
      "v56-muzecilik-t02-q1",
      "v56-muzecilik-t02-q2",
      "v56-muzecilik-t02-q3",
      "v56-muzecilik-t02-q4",
      "v56-muzecilik-t02-q5"
    ]
  },
  {
    "lesson_id": "muzecilik-v56-muzecilik-03-v56-muzecilik-t03-q1",
    "test_id": "lesson:muzecilik-v56-muzecilik-03-v56-muzecilik-t03-q1",
    "course": "Müzecilik",
    "unit_id": "muzecilik-v56-muzecilik-03",
    "unit_title": "Belgelemenin gücü ve sınırları",
    "title": "Belgelemenin gücü ve sınırları",
    "ordinal": 12,
    "fact_keys": [
      "v56-muzecilik-t03-q1",
      "v56-muzecilik-t03-q2",
      "v56-muzecilik-t03-q3",
      "v56-muzecilik-t03-q4",
      "v56-muzecilik-t03-q5"
    ]
  },
  {
    "lesson_id": "muzecilik-v56-muzecilik-04-v56-muzecilik-t04-q1",
    "test_id": "lesson:muzecilik-v56-muzecilik-04-v56-muzecilik-t04-q1",
    "course": "Müzecilik",
    "unit_id": "muzecilik-v56-muzecilik-04",
    "unit_title": "Sorumlu erişim ve sergi değerlendirmesi",
    "title": "Sorumlu erişim ve sergi değerlendirmesi",
    "ordinal": 13,
    "fact_keys": [
      "v56-muzecilik-t04-q1",
      "v56-muzecilik-t04-q2",
      "v56-muzecilik-t04-q3",
      "v56-muzecilik-t04-q4",
      "v56-muzecilik-t04-q5"
    ]
  },
  {
    "lesson_id": "edebiyat-v56-edebiyat-01-v56-edebiyat-t01-q1",
    "test_id": "lesson:edebiyat-v56-edebiyat-01-v56-edebiyat-t01-q1",
    "course": "Edebiyat",
    "unit_id": "edebiyat-v56-edebiyat-01",
    "unit_title": "Anlatıcının güvenilirliğini değerlendirme / Serbest dolaylı anlatımda ses",
    "title": "Anlatıcının güvenilirliğini değerlendirme / Serbest dolaylı anlatımda ses",
    "ordinal": 11,
    "fact_keys": [
      "v56-edebiyat-t01-q1",
      "v56-edebiyat-t01-q2",
      "v56-edebiyat-t01-q3",
      "v56-edebiyat-t01-q4",
      "v56-edebiyat-t01-q5"
    ]
  },
  {
    "lesson_id": "edebiyat-v56-edebiyat-02-v56-edebiyat-t02-q1",
    "test_id": "lesson:edebiyat-v56-edebiyat-02-v56-edebiyat-t02-q1",
    "course": "Edebiyat",
    "unit_id": "edebiyat-v56-edebiyat-02",
    "unit_title": "Dramatik ironide bilgi farkı / Şiirde konuşan özne ve persona",
    "title": "Dramatik ironide bilgi farkı / Şiirde konuşan özne ve persona",
    "ordinal": 12,
    "fact_keys": [
      "v56-edebiyat-t02-q1",
      "v56-edebiyat-t02-q2",
      "v56-edebiyat-t02-q3",
      "v56-edebiyat-t02-q4",
      "v56-edebiyat-t02-q5"
    ]
  },
  {
    "lesson_id": "edebiyat-v56-edebiyat-03-v56-edebiyat-t03-q1",
    "test_id": "lesson:edebiyat-v56-edebiyat-03-v56-edebiyat-t03-q1",
    "course": "Edebiyat",
    "unit_id": "edebiyat-v56-edebiyat-03",
    "unit_title": "Ad aktarmasında ilişki türü / İmge ve duyusal ayrıntı",
    "title": "Ad aktarmasında ilişki türü / İmge ve duyusal ayrıntı",
    "ordinal": 13,
    "fact_keys": [
      "v56-edebiyat-t03-q1",
      "v56-edebiyat-t03-q2",
      "v56-edebiyat-t03-q3",
      "v56-edebiyat-t03-q4",
      "v56-edebiyat-t03-q5"
    ]
  },
  {
    "lesson_id": "edebiyat-v56-edebiyat-04-v56-edebiyat-t04-q1",
    "test_id": "lesson:edebiyat-v56-edebiyat-04-v56-edebiyat-t04-q1",
    "course": "Edebiyat",
    "unit_id": "edebiyat-v56-edebiyat-04",
    "unit_title": "Dize sonu ve cümle akışı / Şiirde düşünce dönüşü",
    "title": "Dize sonu ve cümle akışı / Şiirde düşünce dönüşü",
    "ordinal": 14,
    "fact_keys": [
      "v56-edebiyat-t04-q1",
      "v56-edebiyat-t04-q2",
      "v56-edebiyat-t04-q3",
      "v56-edebiyat-t04-q4",
      "v56-edebiyat-t04-q5"
    ]
  },
  {
    "lesson_id": "psikoloji-v56-psikoloji-01-v56-psikoloji-t01-q1",
    "test_id": "lesson:psikoloji-v56-psikoloji-01-v56-psikoloji-t01-q1",
    "course": "Psikoloji",
    "unit_id": "psikoloji-v56-psikoloji-01",
    "unit_title": "Duyusal veriden algısal yoruma",
    "title": "Duyusal veriden algısal yoruma",
    "ordinal": 10,
    "fact_keys": [
      "v56-psikoloji-t01-q1",
      "v56-psikoloji-t01-q2",
      "v56-psikoloji-t01-q3",
      "v56-psikoloji-t01-q4",
      "v56-psikoloji-t01-q5"
    ]
  },
  {
    "lesson_id": "psikoloji-v56-psikoloji-02-v56-psikoloji-t02-q1",
    "test_id": "lesson:psikoloji-v56-psikoloji-02-v56-psikoloji-t02-q1",
    "course": "Psikoloji",
    "unit_id": "psikoloji-v56-psikoloji-02",
    "unit_title": "Sosyal ortam ve bireysel çaba",
    "title": "Sosyal ortam ve bireysel çaba",
    "ordinal": 11,
    "fact_keys": [
      "v56-psikoloji-t02-q1",
      "v56-psikoloji-t02-q2",
      "v56-psikoloji-t02-q3",
      "v56-psikoloji-t02-q4",
      "v56-psikoloji-t02-q5"
    ]
  },
  {
    "lesson_id": "psikoloji-v56-psikoloji-03-v56-psikoloji-t03-q1",
    "test_id": "lesson:psikoloji-v56-psikoloji-03-v56-psikoloji-t03-q1",
    "course": "Psikoloji",
    "unit_id": "psikoloji-v56-psikoloji-03",
    "unit_title": "Tutum, grup ve sosyal bilgi",
    "title": "Tutum, grup ve sosyal bilgi",
    "ordinal": 12,
    "fact_keys": [
      "v56-psikoloji-t03-q1",
      "v56-psikoloji-t03-q2",
      "v56-psikoloji-t03-q3",
      "v56-psikoloji-t03-q4",
      "v56-psikoloji-t03-q5"
    ]
  },
  {
    "lesson_id": "psikoloji-v56-psikoloji-04-v56-psikoloji-t04-q1",
    "test_id": "lesson:psikoloji-v56-psikoloji-04-v56-psikoloji-t04-q1",
    "course": "Psikoloji",
    "unit_id": "psikoloji-v56-psikoloji-04",
    "unit_title": "Zaman içinde insan araştırmaları",
    "title": "Zaman içinde insan araştırmaları",
    "ordinal": 13,
    "fact_keys": [
      "v56-psikoloji-t04-q1",
      "v56-psikoloji-t04-q2",
      "v56-psikoloji-t04-q3",
      "v56-psikoloji-t04-q4",
      "v56-psikoloji-t04-q5"
    ]
  },
  {
    "lesson_id": "astronomi-v56-astronomi-01-v56-astronomi-t01-q1",
    "test_id": "lesson:astronomi-v56-astronomi-01-v56-astronomi-t01-q1",
    "course": "Astronomi",
    "unit_id": "astronomi-v56-astronomi-01",
    "unit_title": "Gökyüzü ölçümlerinde uzaklık ve açı",
    "title": "Gökyüzü ölçümlerinde uzaklık ve açı",
    "ordinal": 10,
    "fact_keys": [
      "v56-astronomi-t01-q1",
      "v56-astronomi-t01-q2",
      "v56-astronomi-t01-q3",
      "v56-astronomi-t01-q4",
      "v56-astronomi-t01-q5"
    ]
  },
  {
    "lesson_id": "astronomi-v56-astronomi-02-v56-astronomi-t02-q1",
    "test_id": "lesson:astronomi-v56-astronomi-02-v56-astronomi-t02-q1",
    "course": "Astronomi",
    "unit_id": "astronomi-v56-astronomi-02",
    "unit_title": "Yörünge periyodu ve enerji",
    "title": "Yörünge periyodu ve enerji",
    "ordinal": 11,
    "fact_keys": [
      "v56-astronomi-t02-q1",
      "v56-astronomi-t02-q2",
      "v56-astronomi-t02-q3",
      "v56-astronomi-t02-q4",
      "v56-astronomi-t02-q5"
    ]
  },
  {
    "lesson_id": "astronomi-v56-astronomi-03-v56-astronomi-t03-q1",
    "test_id": "lesson:astronomi-v56-astronomi-03-v56-astronomi-t03-q1",
    "course": "Astronomi",
    "unit_id": "astronomi-v56-astronomi-03",
    "unit_title": "Tayftan hareket ve madde bilgisi",
    "title": "Tayftan hareket ve madde bilgisi",
    "ordinal": 12,
    "fact_keys": [
      "v56-astronomi-t03-q1",
      "v56-astronomi-t03-q2",
      "v56-astronomi-t03-q3",
      "v56-astronomi-t03-q4",
      "v56-astronomi-t03-q5"
    ]
  },
  {
    "lesson_id": "astronomi-v56-astronomi-04-v56-astronomi-t04-q1",
    "test_id": "lesson:astronomi-v56-astronomi-04-v56-astronomi-t04-q1",
    "course": "Astronomi",
    "unit_id": "astronomi-v56-astronomi-04",
    "unit_title": "Yıldız özellikleri ve teleskop sınırları",
    "title": "Yıldız özellikleri ve teleskop sınırları",
    "ordinal": 13,
    "fact_keys": [
      "v56-astronomi-t04-q1",
      "v56-astronomi-t04-q2",
      "v56-astronomi-t04-q3",
      "v56-astronomi-t04-q4",
      "v56-astronomi-t04-q5"
    ]
  },
  {
    "lesson_id": "biyoloji-v56-biyoloji-01-v56-biyoloji-t01-q1",
    "test_id": "lesson:biyoloji-v56-biyoloji-01-v56-biyoloji-t01-q1",
    "course": "Biyoloji",
    "unit_id": "biyoloji-v56-biyoloji-01",
    "unit_title": "Kalıtımda oran ve koşullu olasılık",
    "title": "Kalıtımda oran ve koşullu olasılık",
    "ordinal": 10,
    "fact_keys": [
      "v56-biyoloji-t01-q1",
      "v56-biyoloji-t01-q2",
      "v56-biyoloji-t01-q3",
      "v56-biyoloji-t01-q4",
      "v56-biyoloji-t01-q5"
    ]
  },
  {
    "lesson_id": "biyoloji-v56-biyoloji-02-v56-biyoloji-t02-q1",
    "test_id": "lesson:biyoloji-v56-biyoloji-02-v56-biyoloji-t02-q1",
    "course": "Biyoloji",
    "unit_id": "biyoloji-v56-biyoloji-02",
    "unit_title": "Fotosentez ve solunumda sınırlayıcı basamaklar",
    "title": "Fotosentez ve solunumda sınırlayıcı basamaklar",
    "ordinal": 11,
    "fact_keys": [
      "v56-biyoloji-t02-q1",
      "v56-biyoloji-t02-q2",
      "v56-biyoloji-t02-q3",
      "v56-biyoloji-t02-q4",
      "v56-biyoloji-t02-q5"
    ]
  },
  {
    "lesson_id": "biyoloji-v56-biyoloji-03-v56-biyoloji-t03-q1",
    "test_id": "lesson:biyoloji-v56-biyoloji-03-v56-biyoloji-t03-q1",
    "course": "Biyoloji",
    "unit_id": "biyoloji-v56-biyoloji-03",
    "unit_title": "Ekolojik verilerde miktar ve örneklem",
    "title": "Ekolojik verilerde miktar ve örneklem",
    "ordinal": 12,
    "fact_keys": [
      "v56-biyoloji-t03-q1",
      "v56-biyoloji-t03-q2",
      "v56-biyoloji-t03-q3",
      "v56-biyoloji-t03-q4",
      "v56-biyoloji-t03-q5"
    ]
  },
  {
    "lesson_id": "biyoloji-v56-biyoloji-04-v56-biyoloji-t04-q1",
    "test_id": "lesson:biyoloji-v56-biyoloji-04-v56-biyoloji-t04-q1",
    "course": "Biyoloji",
    "unit_id": "biyoloji-v56-biyoloji-04",
    "unit_title": "Gen ifadesi ve DNA deneyleri",
    "title": "Gen ifadesi ve DNA deneyleri",
    "ordinal": 13,
    "fact_keys": [
      "v56-biyoloji-t04-q1",
      "v56-biyoloji-t04-q2",
      "v56-biyoloji-t04-q3",
      "v56-biyoloji-t04-q4",
      "v56-biyoloji-t04-q5"
    ]
  },
  {
    "lesson_id": "sanat-v56-sanat-01-v56-sanat-t01-q1",
    "test_id": "lesson:sanat-v56-sanat-01-v56-sanat-t01-q1",
    "course": "Sanat",
    "unit_id": "sanat-v56-sanat-01",
    "unit_title": "Kompozisyonda görsel ilişkiler",
    "title": "Kompozisyonda görsel ilişkiler",
    "ordinal": 11,
    "fact_keys": [
      "v56-sanat-t01-q1",
      "v56-sanat-t01-q2",
      "v56-sanat-t01-q3",
      "v56-sanat-t01-q4",
      "v56-sanat-t01-q5"
    ]
  },
  {
    "lesson_id": "sanat-v56-sanat-02-v56-sanat-t02-q1",
    "test_id": "lesson:sanat-v56-sanat-02-v56-sanat-t02-q1",
    "course": "Sanat",
    "unit_id": "sanat-v56-sanat-02",
    "unit_title": "Resimde derinlik ve renk algısı",
    "title": "Resimde derinlik ve renk algısı",
    "ordinal": 12,
    "fact_keys": [
      "v56-sanat-t02-q1",
      "v56-sanat-t02-q2",
      "v56-sanat-t02-q3",
      "v56-sanat-t02-q4",
      "v56-sanat-t02-q5"
    ]
  },
  {
    "lesson_id": "sanat-v56-sanat-03-v56-sanat-t03-q1",
    "test_id": "lesson:sanat-v56-sanat-03-v56-sanat-t03-q1",
    "course": "Sanat",
    "unit_id": "sanat-v56-sanat-03",
    "unit_title": "Yapıtın maddi geçmişini okumak",
    "title": "Yapıtın maddi geçmişini okumak",
    "ordinal": 13,
    "fact_keys": [
      "v56-sanat-t03-q1",
      "v56-sanat-t03-q2",
      "v56-sanat-t03-q3",
      "v56-sanat-t03-q4",
      "v56-sanat-t03-q5"
    ]
  },
  {
    "lesson_id": "sanat-v56-sanat-04-v56-sanat-t04-q1",
    "test_id": "lesson:sanat-v56-sanat-04-v56-sanat-t04-q1",
    "course": "Sanat",
    "unit_id": "sanat-v56-sanat-04",
    "unit_title": "Fotoğrafta hareket ve netlik",
    "title": "Fotoğrafta hareket ve netlik",
    "ordinal": 14,
    "fact_keys": [
      "v56-sanat-t04-q1",
      "v56-sanat-t04-q2",
      "v56-sanat-t04-q3",
      "v56-sanat-t04-q4",
      "v56-sanat-t04-q5"
    ]
  },
  {
    "lesson_id": "felsefe-v56-felsefe-01-v56-felsefe-t01-q1",
    "test_id": "lesson:felsefe-v56-felsefe-01-v56-felsefe-t01-q1",
    "course": "Felsefe",
    "unit_id": "felsefe-v56-felsefe-01",
    "unit_title": "Koşullu önermede yön ve karşı örnek / Geçerlilik ve öncül doğruluğu",
    "title": "Koşullu önermede yön ve karşı örnek / Geçerlilik ve öncül doğruluğu",
    "ordinal": 11,
    "fact_keys": [
      "v56-felsefe-t01-q1",
      "v56-felsefe-t01-q2",
      "v56-felsefe-t01-q3",
      "v56-felsefe-t01-q4",
      "v56-felsefe-t01-q5"
    ]
  },
  {
    "lesson_id": "felsefe-v56-felsefe-02-v56-felsefe-t02-q1",
    "test_id": "lesson:felsefe-v56-felsefe-02-v56-felsefe-t02-q1",
    "course": "Felsefe",
    "unit_id": "felsefe-v56-felsefe-02",
    "unit_title": "Tümevarımda destek ve kesinlik / Bilgi, gerekçe ve rastlantı",
    "title": "Tümevarımda destek ve kesinlik / Bilgi, gerekçe ve rastlantı",
    "ordinal": 12,
    "fact_keys": [
      "v56-felsefe-t02-q1",
      "v56-felsefe-t02-q2",
      "v56-felsefe-t02-q3",
      "v56-felsefe-t02-q4",
      "v56-felsefe-t02-q5"
    ]
  },
  {
    "lesson_id": "felsefe-v56-felsefe-03-v56-felsefe-t03-q1",
    "test_id": "lesson:felsefe-v56-felsefe-03-v56-felsefe-t03-q1",
    "course": "Felsefe",
    "unit_id": "felsefe-v56-felsefe-03",
    "unit_title": "Kişisel özdeşlikte bellek ve süreklilik / Sonuççulukta toplam ve dağılım",
    "title": "Kişisel özdeşlikte bellek ve süreklilik / Sonuççulukta toplam ve dağılım",
    "ordinal": 13,
    "fact_keys": [
      "v56-felsefe-t03-q1",
      "v56-felsefe-t03-q2",
      "v56-felsefe-t03-q3",
      "v56-felsefe-t03-q4",
      "v56-felsefe-t03-q5"
    ]
  },
  {
    "lesson_id": "felsefe-v56-felsefe-04-v56-felsefe-t04-q1",
    "test_id": "lesson:felsefe-v56-felsefe-04-v56-felsefe-t04-q1",
    "course": "Felsefe",
    "unit_id": "felsefe-v56-felsefe-04",
    "unit_title": "Siyasal sözleşmede gerekçelendirme / Estetik yargıda beğeni ve gerekçe",
    "title": "Siyasal sözleşmede gerekçelendirme / Estetik yargıda beğeni ve gerekçe",
    "ordinal": 14,
    "fact_keys": [
      "v56-felsefe-t04-q1",
      "v56-felsefe-t04-q2",
      "v56-felsefe-t04-q3",
      "v56-felsefe-t04-q4",
      "v56-felsefe-t04-q5"
    ]
  },
  {
    "lesson_id": "fizik-v56-fizik-01-v56-fizik-t01-q1",
    "test_id": "lesson:fizik-v56-fizik-01-v56-fizik-t01-q1",
    "course": "Fizik",
    "unit_id": "fizik-v56-fizik-01",
    "unit_title": "Denge ve sıvı içinde kuvvet yorumu",
    "title": "Denge ve sıvı içinde kuvvet yorumu",
    "ordinal": 11,
    "fact_keys": [
      "v56-fizik-t01-q1",
      "v56-fizik-t01-q2",
      "v56-fizik-t01-q3",
      "v56-fizik-t01-q4",
      "v56-fizik-t01-q5"
    ]
  },
  {
    "lesson_id": "fizik-v56-fizik-02-v56-fizik-t02-q1",
    "test_id": "lesson:fizik-v56-fizik-02-v56-fizik-t02-q1",
    "course": "Fizik",
    "unit_id": "fizik-v56-fizik-02",
    "unit_title": "Isıl denge ve gaz durumları",
    "title": "Isıl denge ve gaz durumları",
    "ordinal": 12,
    "fact_keys": [
      "v56-fizik-t02-q1",
      "v56-fizik-t02-q2",
      "v56-fizik-t02-q3",
      "v56-fizik-t02-q4",
      "v56-fizik-t02-q5"
    ]
  },
  {
    "lesson_id": "fizik-v56-fizik-03-v56-fizik-t03-q1",
    "test_id": "lesson:fizik-v56-fizik-03-v56-fizik-t03-q1",
    "course": "Fizik",
    "unit_id": "fizik-v56-fizik-03",
    "unit_title": "Dalgalarda sınır koşulu ve gözlenen frekans",
    "title": "Dalgalarda sınır koşulu ve gözlenen frekans",
    "ordinal": 13,
    "fact_keys": [
      "v56-fizik-t03-q1",
      "v56-fizik-t03-q2",
      "v56-fizik-t03-q3",
      "v56-fizik-t03-q4",
      "v56-fizik-t03-q5"
    ]
  },
  {
    "lesson_id": "fizik-v56-fizik-04-v56-fizik-t04-q1",
    "test_id": "lesson:fizik-v56-fizik-04-v56-fizik-t04-q1",
    "course": "Fizik",
    "unit_id": "fizik-v56-fizik-04",
    "unit_title": "Modern fizik ve manyetik yörünge",
    "title": "Modern fizik ve manyetik yörünge",
    "ordinal": 14,
    "fact_keys": [
      "v56-fizik-t04-q1",
      "v56-fizik-t04-q2",
      "v56-fizik-t04-q3",
      "v56-fizik-t04-q4",
      "v56-fizik-t04-q5"
    ]
  },
  {
    "lesson_id": "kimya-v56-kimya-01-v56-kimya-t01-q1",
    "test_id": "lesson:kimya-v56-kimya-01-v56-kimya-t01-q1",
    "course": "Kimya",
    "unit_id": "kimya-v56-kimya-01",
    "unit_title": "Dengeyi nicel ve nitel yorumlamak",
    "title": "Dengeyi nicel ve nitel yorumlamak",
    "ordinal": 10,
    "fact_keys": [
      "v56-kimya-t01-q1",
      "v56-kimya-t01-q2",
      "v56-kimya-t01-q3",
      "v56-kimya-t01-q4",
      "v56-kimya-t01-q5"
    ]
  },
  {
    "lesson_id": "kimya-v56-kimya-02-v56-kimya-t02-q1",
    "test_id": "lesson:kimya-v56-kimya-02-v56-kimya-t02-q1",
    "course": "Kimya",
    "unit_id": "kimya-v56-kimya-02",
    "unit_title": "Asit-baz sistemlerinde miktar hesabı",
    "title": "Asit-baz sistemlerinde miktar hesabı",
    "ordinal": 11,
    "fact_keys": [
      "v56-kimya-t02-q1",
      "v56-kimya-t02-q2",
      "v56-kimya-t02-q3",
      "v56-kimya-t02-q4",
      "v56-kimya-t02-q5"
    ]
  },
  {
    "lesson_id": "kimya-v56-kimya-03-v56-kimya-t03-q1",
    "test_id": "lesson:kimya-v56-kimya-03-v56-kimya-t03-q1",
    "course": "Kimya",
    "unit_id": "kimya-v56-kimya-03",
    "unit_title": "Çözünürlük ve çökelme kararları",
    "title": "Çözünürlük ve çökelme kararları",
    "ordinal": 12,
    "fact_keys": [
      "v56-kimya-t03-q1",
      "v56-kimya-t03-q2",
      "v56-kimya-t03-q3",
      "v56-kimya-t03-q4",
      "v56-kimya-t03-q5"
    ]
  },
  {
    "lesson_id": "kimya-v56-kimya-04-v56-kimya-t04-q1",
    "test_id": "lesson:kimya-v56-kimya-04-v56-kimya-t04-q1",
    "course": "Kimya",
    "unit_id": "kimya-v56-kimya-04",
    "unit_title": "Elektrokimyada yön ve yük hesabı",
    "title": "Elektrokimyada yön ve yük hesabı",
    "ordinal": 13,
    "fact_keys": [
      "v56-kimya-t04-q1",
      "v56-kimya-t04-q2",
      "v56-kimya-t04-q3",
      "v56-kimya-t04-q4",
      "v56-kimya-t04-q5"
    ]
  },
  {
    "lesson_id": "matematik-v56-matematik-01-v56-matematik-t01-q1",
    "test_id": "lesson:matematik-v56-matematik-01-v56-matematik-t01-q1",
    "course": "Matematik",
    "unit_id": "matematik-v56-matematik-01",
    "unit_title": "Fonksiyonlarda işlem sırası ve ters görüntü",
    "title": "Fonksiyonlarda işlem sırası ve ters görüntü",
    "ordinal": 11,
    "fact_keys": [
      "v56-matematik-t01-q1",
      "v56-matematik-t01-q2",
      "v56-matematik-t01-q3",
      "v56-matematik-t01-q4",
      "v56-matematik-t01-q5"
    ]
  },
  {
    "lesson_id": "matematik-v56-matematik-02-v56-matematik-t02-q1",
    "test_id": "lesson:matematik-v56-matematik-02-v56-matematik-t02-q1",
    "course": "Matematik",
    "unit_id": "matematik-v56-matematik-02",
    "unit_title": "Logaritmada kısıt ve denklem çözümü",
    "title": "Logaritmada kısıt ve denklem çözümü",
    "ordinal": 12,
    "fact_keys": [
      "v56-matematik-t02-q1",
      "v56-matematik-t02-q2",
      "v56-matematik-t02-q3",
      "v56-matematik-t02-q4",
      "v56-matematik-t02-q5"
    ]
  },
  {
    "lesson_id": "matematik-v56-matematik-03-v56-matematik-t03-q1",
    "test_id": "lesson:matematik-v56-matematik-03-v56-matematik-t03-q1",
    "course": "Matematik",
    "unit_id": "matematik-v56-matematik-03",
    "unit_title": "Trigonometrik bağıntı ve üçgen yorumu",
    "title": "Trigonometrik bağıntı ve üçgen yorumu",
    "ordinal": 13,
    "fact_keys": [
      "v56-matematik-t03-q1",
      "v56-matematik-t03-q2",
      "v56-matematik-t03-q3",
      "v56-matematik-t03-q4",
      "v56-matematik-t03-q5"
    ]
  },
  {
    "lesson_id": "matematik-v56-matematik-04-v56-matematik-t04-q1",
    "test_id": "lesson:matematik-v56-matematik-04-v56-matematik-t04-q1",
    "course": "Matematik",
    "unit_id": "matematik-v56-matematik-04",
    "unit_title": "Saymada kısıt ve binom katsayıları",
    "title": "Saymada kısıt ve binom katsayıları",
    "ordinal": 14,
    "fact_keys": [
      "v56-matematik-t04-q1",
      "v56-matematik-t04-q2",
      "v56-matematik-t04-q3",
      "v56-matematik-t04-q4",
      "v56-matematik-t04-q5"
    ]
  },
  {
    "lesson_id": "tip-v56-tip-01-v56-tip-t01-q1",
    "test_id": "lesson:tip-v56-tip-01-v56-tip-t01-q1",
    "course": "Tıp",
    "unit_id": "tip-v56-tip-01",
    "unit_title": "Böbrekte süzülme ve madde dengesi",
    "title": "Böbrekte süzülme ve madde dengesi",
    "ordinal": 9,
    "fact_keys": [
      "v56-tip-t01-q1",
      "v56-tip-t01-q2",
      "v56-tip-t01-q3",
      "v56-tip-t01-q4",
      "v56-tip-t01-q5"
    ]
  },
  {
    "lesson_id": "tip-v56-tip-02-v56-tip-t02-q1",
    "test_id": "lesson:tip-v56-tip-02-v56-tip-t02-q1",
    "course": "Tıp",
    "unit_id": "tip-v56-tip-02",
    "unit_title": "Solunumda etkili hacim ve gaz taşıma",
    "title": "Solunumda etkili hacim ve gaz taşıma",
    "ordinal": 10,
    "fact_keys": [
      "v56-tip-t02-q1",
      "v56-tip-t02-q2",
      "v56-tip-t02-q3",
      "v56-tip-t02-q4",
      "v56-tip-t02-q5"
    ]
  },
  {
    "lesson_id": "tip-v56-tip-03-v56-tip-t03-q1",
    "test_id": "lesson:tip-v56-tip-03-v56-tip-t03-q1",
    "course": "Tıp",
    "unit_id": "tip-v56-tip-03",
    "unit_title": "Dolaşımda debi ve basınç ilişkileri",
    "title": "Dolaşımda debi ve basınç ilişkileri",
    "ordinal": 11,
    "fact_keys": [
      "v56-tip-t03-q1",
      "v56-tip-t03-q2",
      "v56-tip-t03-q3",
      "v56-tip-t03-q4",
      "v56-tip-t03-q5"
    ]
  },
  {
    "lesson_id": "tip-v56-tip-04-v56-tip-t04-q1",
    "test_id": "lesson:tip-v56-tip-04-v56-tip-t04-q1",
    "course": "Tıp",
    "unit_id": "tip-v56-tip-04",
    "unit_title": "Hormonal geri bildirim ve asit-baz",
    "title": "Hormonal geri bildirim ve asit-baz",
    "ordinal": 12,
    "fact_keys": [
      "v56-tip-t04-q1",
      "v56-tip-t04-q2",
      "v56-tip-t04-q3",
      "v56-tip-t04-q4",
      "v56-tip-t04-q5"
    ]
  },
  {
    "lesson_id": "muzik-v56-muzik-01-v56-muzik-t01-q1",
    "test_id": "lesson:muzik-v56-muzik-01-v56-muzik-t01-q1",
    "course": "Müzik",
    "unit_id": "muzik-v56-muzik-01",
    "unit_title": "Tonal beklenti ve kromatik renk",
    "title": "Tonal beklenti ve kromatik renk",
    "ordinal": 10,
    "fact_keys": [
      "v56-muzik-t01-q1",
      "v56-muzik-t01-q2",
      "v56-muzik-t01-q3",
      "v56-muzik-t01-q4",
      "v56-muzik-t01-q5"
    ]
  },
  {
    "lesson_id": "muzik-v56-muzik-02-v56-muzik-t02-q1",
    "test_id": "lesson:muzik-v56-muzik-02-v56-muzik-t02-q1",
    "course": "Müzik",
    "unit_id": "muzik-v56-muzik-02",
    "unit_title": "Melodik fikri dönüştürmek",
    "title": "Melodik fikri dönüştürmek",
    "ordinal": 11,
    "fact_keys": [
      "v56-muzik-t02-q1",
      "v56-muzik-t02-q2",
      "v56-muzik-t02-q3",
      "v56-muzik-t02-q4",
      "v56-muzik-t02-q5"
    ]
  },
  {
    "lesson_id": "muzik-v56-muzik-03-v56-muzik-t03-q1",
    "test_id": "lesson:muzik-v56-muzik-03-v56-muzik-t03-q1",
    "course": "Müzik",
    "unit_id": "muzik-v56-muzik-03",
    "unit_title": "Biçim ve armonik gerilim",
    "title": "Biçim ve armonik gerilim",
    "ordinal": 12,
    "fact_keys": [
      "v56-muzik-t03-q1",
      "v56-muzik-t03-q2",
      "v56-muzik-t03-q3",
      "v56-muzik-t03-q4",
      "v56-muzik-t03-q5"
    ]
  },
  {
    "lesson_id": "muzik-v56-muzik-04-v56-muzik-t04-q1",
    "test_id": "lesson:muzik-v56-muzik-04-v56-muzik-t04-q1",
    "course": "Müzik",
    "unit_id": "muzik-v56-muzik-04",
    "unit_title": "Çokseslilikte çizgilerin bağımsızlığı",
    "title": "Çokseslilikte çizgilerin bağımsızlığı",
    "ordinal": 13,
    "fact_keys": [
      "v56-muzik-t04-q1",
      "v56-muzik-t04-q2",
      "v56-muzik-t04-q3",
      "v56-muzik-t04-q4",
      "v56-muzik-t04-q5"
    ]
  },
  {
    "lesson_id": "mimari-v56-mimari-01-v56-mimari-t01-q1",
    "test_id": "lesson:mimari-v56-mimari-01-v56-mimari-t01-q1",
    "course": "Mimari",
    "unit_id": "mimari-v56-mimari-01",
    "unit_title": "Yapı kabuğunda hava ve nem",
    "title": "Yapı kabuğunda hava ve nem",
    "ordinal": 10,
    "fact_keys": [
      "v56-mimari-t01-q1",
      "v56-mimari-t01-q2",
      "v56-mimari-t01-q3",
      "v56-mimari-t01-q4",
      "v56-mimari-t01-q5"
    ]
  },
  {
    "lesson_id": "mimari-v56-mimari-02-v56-mimari-t02-q1",
    "test_id": "lesson:mimari-v56-mimari-02-v56-mimari-t02-q1",
    "course": "Mimari",
    "unit_id": "mimari-v56-mimari-02",
    "unit_title": "Yaşam döngüsüyle çevresel karşılaştırma",
    "title": "Yaşam döngüsüyle çevresel karşılaştırma",
    "ordinal": 11,
    "fact_keys": [
      "v56-mimari-t02-q1",
      "v56-mimari-t02-q2",
      "v56-mimari-t02-q3",
      "v56-mimari-t02-q4",
      "v56-mimari-t02-q5"
    ]
  },
  {
    "lesson_id": "mimari-v56-mimari-03-v56-mimari-t03-q1",
    "test_id": "lesson:mimari-v56-mimari-03-v56-mimari-t03-q1",
    "course": "Mimari",
    "unit_id": "mimari-v56-mimari-03",
    "unit_title": "Mekanda ses ve ışık konforu",
    "title": "Mekanda ses ve ışık konforu",
    "ordinal": 12,
    "fact_keys": [
      "v56-mimari-t03-q1",
      "v56-mimari-t03-q2",
      "v56-mimari-t03-q3",
      "v56-mimari-t03-q4",
      "v56-mimari-t03-q5"
    ]
  },
  {
    "lesson_id": "mimari-v56-mimari-04-v56-mimari-t04-q1",
    "test_id": "lesson:mimari-v56-mimari-04-v56-mimari-t04-q1",
    "course": "Mimari",
    "unit_id": "mimari-v56-mimari-04",
    "unit_title": "Mekansal riskleri birlikte okumak",
    "title": "Mekansal riskleri birlikte okumak",
    "ordinal": 13,
    "fact_keys": [
      "v56-mimari-t04-q1",
      "v56-mimari-t04-q2",
      "v56-mimari-t04-q3",
      "v56-mimari-t04-q4",
      "v56-mimari-t04-q5"
    ]
  },
  {
    "lesson_id": "teknoloji-v56-teknoloji-01-v56-teknoloji-t01-q1",
    "test_id": "lesson:teknoloji-v56-teknoloji-01-v56-teknoloji-t01-q1",
    "course": "Teknoloji",
    "unit_id": "teknoloji-v56-teknoloji-01",
    "unit_title": "Algoritmalarda büyüme oranı",
    "title": "Algoritmalarda büyüme oranı",
    "ordinal": 10,
    "fact_keys": [
      "v56-teknoloji-t01-q1",
      "v56-teknoloji-t01-q2",
      "v56-teknoloji-t01-q3",
      "v56-teknoloji-t01-q4",
      "v56-teknoloji-t01-q5"
    ]
  },
  {
    "lesson_id": "teknoloji-v56-teknoloji-02-v56-teknoloji-t02-q1",
    "test_id": "lesson:teknoloji-v56-teknoloji-02-v56-teknoloji-t02-q1",
    "course": "Teknoloji",
    "unit_id": "teknoloji-v56-teknoloji-02",
    "unit_title": "Mantık ve metnin bilgisayardaki temsili",
    "title": "Mantık ve metnin bilgisayardaki temsili",
    "ordinal": 11,
    "fact_keys": [
      "v56-teknoloji-t02-q1",
      "v56-teknoloji-t02-q2",
      "v56-teknoloji-t02-q3",
      "v56-teknoloji-t02-q4",
      "v56-teknoloji-t02-q5"
    ]
  },
  {
    "lesson_id": "teknoloji-v56-teknoloji-03-v56-teknoloji-t03-q1",
    "test_id": "lesson:teknoloji-v56-teknoloji-03-v56-teknoloji-t03-q1",
    "course": "Teknoloji",
    "unit_id": "teknoloji-v56-teknoloji-03",
    "unit_title": "Ağda işlem ve teslim garantileri",
    "title": "Ağda işlem ve teslim garantileri",
    "ordinal": 12,
    "fact_keys": [
      "v56-teknoloji-t03-q1",
      "v56-teknoloji-t03-q2",
      "v56-teknoloji-t03-q3",
      "v56-teknoloji-t03-q4",
      "v56-teknoloji-t03-q5"
    ]
  },
  {
    "lesson_id": "teknoloji-v56-teknoloji-04-v56-teknoloji-t04-q1",
    "test_id": "lesson:teknoloji-v56-teknoloji-04-v56-teknoloji-t04-q1",
    "course": "Teknoloji",
    "unit_id": "teknoloji-v56-teknoloji-04",
    "unit_title": "Güven sınırları ve veri işlemleri",
    "title": "Güven sınırları ve veri işlemleri",
    "ordinal": 13,
    "fact_keys": [
      "v56-teknoloji-t04-q1",
      "v56-teknoloji-t04-q2",
      "v56-teknoloji-t04-q3",
      "v56-teknoloji-t04-q4",
      "v56-teknoloji-t04-q5"
    ]
  },
  {
    "lesson_id": "english-v56-ingilizce-01-l1",
    "test_id": "lesson:english-v56-ingilizce-01-l1",
    "course": "İngilizce",
    "unit_id": "english-v56-ingilizce-01",
    "unit_title": "Geçmiş olayların zaman ilişkisi / Karma koşulda geçmiş neden şimdiki sonuç",
    "title": "Geçmiş olayların zaman ilişkisi / Karma koşulda geçmiş neden şimdiki sonuç",
    "ordinal": 27,
    "fact_keys": [
      "v56-ingilizce-t01-q1",
      "v56-ingilizce-t01-q2",
      "v56-ingilizce-t01-q3",
      "v56-ingilizce-t01-q4",
      "v56-ingilizce-t01-q5"
    ]
  },
  {
    "lesson_id": "english-v56-ingilizce-02-l1",
    "test_id": "lesson:english-v56-ingilizce-02-l1",
    "course": "İngilizce",
    "unit_id": "english-v56-ingilizce-02",
    "unit_title": "Şimdiki zamana ilişkin çıkarım / Geçmişe ilişkin modal çıkarım",
    "title": "Şimdiki zamana ilişkin çıkarım / Geçmişe ilişkin modal çıkarım",
    "ordinal": 28,
    "fact_keys": [
      "v56-ingilizce-t02-q1",
      "v56-ingilizce-t02-q2",
      "v56-ingilizce-t02-q3",
      "v56-ingilizce-t02-q4",
      "v56-ingilizce-t02-q5"
    ]
  },
  {
    "lesson_id": "english-v56-ingilizce-03-l1",
    "test_id": "lesson:english-v56-ingilizce-03-l1",
    "course": "İngilizce",
    "unit_id": "english-v56-ingilizce-03",
    "unit_title": "İlgi cümlesinde ayırt etme / Edilgen yapıda bilgi odağı",
    "title": "İlgi cümlesinde ayırt etme / Edilgen yapıda bilgi odağı",
    "ordinal": 29,
    "fact_keys": [
      "v56-ingilizce-t03-q1",
      "v56-ingilizce-t03-q2",
      "v56-ingilizce-t03-q3",
      "v56-ingilizce-t03-q4",
      "v56-ingilizce-t03-q5"
    ]
  },
  {
    "lesson_id": "english-v56-ingilizce-04-l1",
    "test_id": "lesson:english-v56-ingilizce-04-l1",
    "course": "İngilizce",
    "unit_id": "english-v56-ingilizce-04",
    "unit_title": "Karşıtlıkta isim ve cümle yapısı / Alışkanlık ve alışmış olma",
    "title": "Karşıtlıkta isim ve cümle yapısı / Alışkanlık ve alışmış olma",
    "ordinal": 30,
    "fact_keys": [
      "v56-ingilizce-t04-q1",
      "v56-ingilizce-t04-q2",
      "v56-ingilizce-t04-q3",
      "v56-ingilizce-t04-q4",
      "v56-ingilizce-t04-q5"
    ]
  }
]$v56_lessons$::jsonb;
 tdata jsonb:=$v56_tests$[
  {
    "test_id": "quick:v56-matematik-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-matematik-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-fizik-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-kimya-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-biyoloji-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-astronomi-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tip-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-tarih-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-ingilizce-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-felsefe-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-edebiyat-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-vatandaslik-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-cografya-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-psikoloji-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzecilik-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-sanat-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-muzik-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-mimari-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v56-teknoloji-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "lesson:tarih-v56-tarih-01-v56-tarih-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tarih-v56-tarih-02-v56-tarih-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tarih-v56-tarih-03-v56-tarih-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tarih-v56-tarih-04-v56-tarih-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:cografya-v56-cografya-01-v56-cografya-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:cografya-v56-cografya-02-v56-cografya-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:cografya-v56-cografya-03-v56-cografya-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:cografya-v56-cografya-04-v56-cografya-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:vatandaslik-v56-vatandaslik-01-v56-vatandaslik-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:vatandaslik-v56-vatandaslik-02-v56-vatandaslik-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:vatandaslik-v56-vatandaslik-03-v56-vatandaslik-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:vatandaslik-v56-vatandaslik-04-v56-vatandaslik-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzecilik-v56-muzecilik-01-v56-muzecilik-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzecilik-v56-muzecilik-02-v56-muzecilik-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzecilik-v56-muzecilik-03-v56-muzecilik-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzecilik-v56-muzecilik-04-v56-muzecilik-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:edebiyat-v56-edebiyat-01-v56-edebiyat-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:edebiyat-v56-edebiyat-02-v56-edebiyat-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:edebiyat-v56-edebiyat-03-v56-edebiyat-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:edebiyat-v56-edebiyat-04-v56-edebiyat-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:psikoloji-v56-psikoloji-01-v56-psikoloji-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:psikoloji-v56-psikoloji-02-v56-psikoloji-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:psikoloji-v56-psikoloji-03-v56-psikoloji-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:psikoloji-v56-psikoloji-04-v56-psikoloji-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:astronomi-v56-astronomi-01-v56-astronomi-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:astronomi-v56-astronomi-02-v56-astronomi-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:astronomi-v56-astronomi-03-v56-astronomi-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:astronomi-v56-astronomi-04-v56-astronomi-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:biyoloji-v56-biyoloji-01-v56-biyoloji-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:biyoloji-v56-biyoloji-02-v56-biyoloji-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:biyoloji-v56-biyoloji-03-v56-biyoloji-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:biyoloji-v56-biyoloji-04-v56-biyoloji-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:sanat-v56-sanat-01-v56-sanat-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:sanat-v56-sanat-02-v56-sanat-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:sanat-v56-sanat-03-v56-sanat-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:sanat-v56-sanat-04-v56-sanat-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:felsefe-v56-felsefe-01-v56-felsefe-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:felsefe-v56-felsefe-02-v56-felsefe-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:felsefe-v56-felsefe-03-v56-felsefe-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:felsefe-v56-felsefe-04-v56-felsefe-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:fizik-v56-fizik-01-v56-fizik-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:fizik-v56-fizik-02-v56-fizik-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:fizik-v56-fizik-03-v56-fizik-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:fizik-v56-fizik-04-v56-fizik-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:kimya-v56-kimya-01-v56-kimya-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:kimya-v56-kimya-02-v56-kimya-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:kimya-v56-kimya-03-v56-kimya-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:kimya-v56-kimya-04-v56-kimya-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:matematik-v56-matematik-01-v56-matematik-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:matematik-v56-matematik-02-v56-matematik-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:matematik-v56-matematik-03-v56-matematik-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:matematik-v56-matematik-04-v56-matematik-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tip-v56-tip-01-v56-tip-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tip-v56-tip-02-v56-tip-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tip-v56-tip-03-v56-tip-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tip-v56-tip-04-v56-tip-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzik-v56-muzik-01-v56-muzik-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzik-v56-muzik-02-v56-muzik-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzik-v56-muzik-03-v56-muzik-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzik-v56-muzik-04-v56-muzik-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:mimari-v56-mimari-01-v56-mimari-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:mimari-v56-mimari-02-v56-mimari-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:mimari-v56-mimari-03-v56-mimari-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:mimari-v56-mimari-04-v56-mimari-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:teknoloji-v56-teknoloji-01-v56-teknoloji-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:teknoloji-v56-teknoloji-02-v56-teknoloji-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:teknoloji-v56-teknoloji-03-v56-teknoloji-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:teknoloji-v56-teknoloji-04-v56-teknoloji-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v56-ingilizce-01-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v56-ingilizce-02-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v56-ingilizce-03-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v56-ingilizce-04-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  }
]$v56_tests$::jsonb;
begin
 if exists(select 1 from jsonb_to_recordset(qdata) as x(question_key text,note_id bigint,course text,topic text,accepted_answers jsonb,answer_language text,answer_policy jsonb) join lessogro_private.account_questions q using(question_key) where q.note_id is distinct from x.note_id or q.course is distinct from x.course or q.topic is distinct from x.topic or q.accepted_answers is distinct from x.accepted_answers or q.answer_language is distinct from x.answer_language or q.answer_policy is distinct from x.answer_policy) then raise exception 'V56_QUESTION_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(ldata) as x(lesson_id text,test_id text,course text,unit_id text,unit_title text,title text,ordinal integer,fact_keys jsonb) join lessogro_private.account_lessons l using(lesson_id) where l.test_id is distinct from x.test_id or l.course is distinct from x.course or l.unit_id is distinct from x.unit_id or l.unit_title is distinct from x.unit_title or l.title is distinct from x.title or l.ordinal is distinct from x.ordinal or l.fact_keys is distinct from x.fact_keys) then raise exception 'V56_LESSON_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(tdata) as x(test_id text,kind text,max_points integer,total integer) join public.lessogro_test_catalog t using(test_id) where t.kind is distinct from x.kind or t.max_points is distinct from x.max_points or t.total is distinct from x.total) then raise exception 'V56_TEST_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(qdata) as x(question_key text,note_id bigint) join lessogro_private.account_questions q using(note_id) where q.question_key<>x.question_key) then raise exception 'V56_NOTE_ID_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(ldata) as x(lesson_id text,course text,ordinal integer) join lessogro_private.account_lessons l using(course,ordinal) where l.lesson_id<>x.lesson_id) then raise exception 'V56_LESSON_ORDER_CONFLICT';end if;
 insert into public.lessogro_test_catalog(test_id,kind,max_points,total) select x.test_id,x.kind,x.max_points,x.total from jsonb_to_recordset(tdata) as x(test_id text,kind text,max_points integer,total integer) on conflict(test_id) do nothing;
 insert into lessogro_private.account_questions(question_key,note_id,course,topic,accepted_answers,answer_language,answer_policy) select x.question_key,x.note_id,x.course,x.topic,x.accepted_answers,x.answer_language,x.answer_policy from jsonb_to_recordset(qdata) as x(question_key text,note_id bigint,course text,topic text,accepted_answers jsonb,answer_language text,answer_policy jsonb) on conflict(question_key) do nothing;
 insert into lessogro_private.account_lessons(lesson_id,test_id,course,unit_id,unit_title,title,ordinal,fact_keys) select x.lesson_id,x.test_id,x.course,x.unit_id,x.unit_title,x.title,x.ordinal,x.fact_keys from jsonb_to_recordset(ldata) as x(lesson_id text,test_id text,course text,unit_id text,unit_title text,title text,ordinal integer,fact_keys jsonb) on conflict(lesson_id) do nothing;
end $catalog$;
insert into lessogro_private.account_migrations(version) values('v56-content') on conflict(version) do nothing;
commit;
