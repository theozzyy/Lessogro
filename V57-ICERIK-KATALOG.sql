-- V57 içerik veri aktarımı. Şema, fonksiyon, RLS veya kullanıcı kaydı değişmez.
-- Mevcut v45 cevap kataloğu + v53 içerik/başarı kuralı kurulmuş olmalıdır.
-- Kurulum durumu KESFET-V57-KILAVUZU.md dosyasında kayıtlıdır; bu dosya güvenle tekrar çalıştırılabilir.
-- BEGIN/COMMIT arasında tüm kayıtlar eklenir; çakışmada işlem geri alınır.
begin;
do $preflight$ begin
 perform pg_advisory_xact_lock(hashtextextended('lessogro:content:v57',0));
 if to_regclass('lessogro_private.account_questions') is null or to_regclass('lessogro_private.account_lessons') is null or to_regclass('public.lessogro_test_catalog') is null or to_regclass('lessogro_private.account_migrations') is null then raise exception 'V57_EXISTING_CATALOG_REQUIRED';end if;
 if not exists(select 1 from lessogro_private.account_migrations where version='v45') or not exists(select 1 from lessogro_private.account_migrations where version='v53-content') or not exists(select 1 from lessogro_private.account_migrations where version='v56-content') then raise exception 'V57_V45_V53_V56_CONTENT_REQUIRED';end if;
end $preflight$;

do $catalog$
declare qdata jsonb:=$v57_questions$[
  {
    "question_key": "v57-matematik-t01-q1",
    "note_id": 2159039408,
    "course": "Matematik",
    "topic": "Uzun bölme yapmadan kalanı bulmak",
    "accepted_answers": [
      "17"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t01-q2",
    "note_id": 2209372265,
    "course": "Matematik",
    "topic": "Uzun bölme yapmadan kalanı bulmak",
    "accepted_answers": [
      "18"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t01-q3",
    "note_id": 2192594646,
    "course": "Matematik",
    "topic": "Uzun bölme yapmadan kalanı bulmak",
    "accepted_answers": [
      "a=−2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t01-q4",
    "note_id": 2242927503,
    "course": "Matematik",
    "topic": "Bir kök, hangi çarpanı haber verir?",
    "accepted_answers": [
      "x−3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t01-q5",
    "note_id": 2226149884,
    "course": "Matematik",
    "topic": "Bir kök, hangi çarpanı haber verir?",
    "accepted_answers": [
      "−1 ve 3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t02-q1",
    "note_id": 762290099,
    "course": "Matematik",
    "topic": "Kökleri çözmeden toplamlarını okumak",
    "accepted_answers": [
      "9/2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t02-q2",
    "note_id": 779067718,
    "course": "Matematik",
    "topic": "Kökleri çözmeden toplamlarını okumak",
    "accepted_answers": [
      "22"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t02-q3",
    "note_id": 795845337,
    "course": "Matematik",
    "topic": "Kökleri çözmeden toplamlarını okumak",
    "accepted_answers": [
      "−5/2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t02-q4",
    "note_id": 812622956,
    "course": "Matematik",
    "topic": "Kökler kaydırılınca denklem nasıl değişir?",
    "accepted_answers": [
      "P(x−3)"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t02-q5",
    "note_id": 829400575,
    "course": "Matematik",
    "topic": "Kökler kaydırılınca denklem nasıl değişir?",
    "accepted_answers": [
      "x²−10x+16=0"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t03-q1",
    "note_id": 1827211810,
    "course": "Matematik",
    "topic": "Tümevarımda ilk basamak niçin gerekir?",
    "accepted_answers": [
      "1=1"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t03-q2",
    "note_id": 1810434191,
    "course": "Matematik",
    "topic": "Tümevarımda ilk basamak niçin gerekir?",
    "accepted_answers": [
      "2k+1"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t03-q3",
    "note_id": 1793656572,
    "course": "Matematik",
    "topic": "Tümevarımda ilk basamak niçin gerekir?",
    "accepted_answers": [
      "başlangıç durumu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t03-q4",
    "note_id": 1776878953,
    "course": "Matematik",
    "topic": "Tek karşı örnek neden yeterlidir?",
    "accepted_answers": [
      "4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t03-q5",
    "note_id": 1760101334,
    "course": "Matematik",
    "topic": "Tek karşı örnek neden yeterlidir?",
    "accepted_answers": [
      "a=3, b=4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t04-q1",
    "note_id": 430462501,
    "course": "Matematik",
    "topic": "Diklik bilgisini bileşenlerden çıkarmak",
    "accepted_answers": [
      "2 olur"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t04-q2",
    "note_id": 380129644,
    "course": "Matematik",
    "topic": "Diklik bilgisini bileşenlerden çıkarmak",
    "accepted_answers": [
      "k=4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t04-q3",
    "note_id": 396907263,
    "course": "Matematik",
    "topic": "Diklik bilgisini bileşenlerden çıkarmak",
    "accepted_answers": [
      "120°"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t04-q4",
    "note_id": 346574406,
    "course": "Matematik",
    "topic": "Bir vektörün tek yöndeki payını bulmak",
    "accepted_answers": [
      "(6,0)"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-matematik-t04-q5",
    "note_id": 363352025,
    "course": "Matematik",
    "topic": "Bir vektörün tek yöndeki payını bulmak",
    "accepted_answers": [
      "(3,3)"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t01-q1",
    "note_id": 3951793044,
    "course": "Fizik",
    "topic": "Yükler arasındaki uzaklık iki katına çıkarsa",
    "accepted_answers": [
      "dokuzda bire"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t01-q2",
    "note_id": 4002125901,
    "course": "Fizik",
    "topic": "Yükler arasındaki uzaklık iki katına çıkarsa",
    "accepted_answers": [
      "3/2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t01-q3",
    "note_id": 3985348282,
    "course": "Fizik",
    "topic": "Yükler arasındaki uzaklık iki katına çıkarsa",
    "accepted_answers": [
      "doğuya 7 N"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t01-q4",
    "note_id": 3901460187,
    "course": "Fizik",
    "topic": "Sıfır alan, sıfır potansiyel demek midir?",
    "accepted_answers": [
      "potansiyel pozitiftir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t01-q5",
    "note_id": 3884682568,
    "course": "Fizik",
    "topic": "Sıfır alan, sıfır potansiyel demek midir?",
    "accepted_answers": [
      "potansiyel sıfır ve elektrik alan sıfırdan farklıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t02-q1",
    "note_id": 3714111575,
    "course": "Fizik",
    "topic": "Sürat sabitken ivme nasıl oluşur?",
    "accepted_answers": [
      "18 m/s²"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t02-q2",
    "note_id": 3730889194,
    "course": "Fizik",
    "topic": "Sürat sabitken ivme nasıl oluşur?",
    "accepted_answers": [
      "dört katına"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t02-q3",
    "note_id": 3747666813,
    "course": "Fizik",
    "topic": "Sürat sabitken ivme nasıl oluşur?",
    "accepted_answers": [
      "sıfırdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t02-q4",
    "note_id": 3630223480,
    "course": "Fizik",
    "topic": "Merkezcil kuvvet yeni bir kuvvet türü değildir",
    "accepted_answers": [
      "ip gerilmesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t02-q5",
    "note_id": 3647001099,
    "course": "Fizik",
    "topic": "Merkezcil kuvvet yeni bir kuvvet türü değildir",
    "accepted_answers": [
      "24 N"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t03-q1",
    "note_id": 3248562374,
    "course": "Fizik",
    "topic": "Salınımın uç noktasında cisim neden geri döner?",
    "accepted_answers": [
      "sıfır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t03-q2",
    "note_id": 3231784755,
    "course": "Fizik",
    "topic": "Salınımın uç noktasında cisim neden geri döner?",
    "accepted_answers": [
      "iki katına"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t03-q3",
    "note_id": 3215007136,
    "course": "Fizik",
    "topic": "Salınımın uç noktasında cisim neden geri döner?",
    "accepted_answers": [
      "dört katına"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t03-q4",
    "note_id": 3332450469,
    "course": "Fizik",
    "topic": "Küçük tekrarlar büyük salınım üretebilir",
    "accepted_answers": [
      "doğal frekansa yakınken"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t03-q5",
    "note_id": 3315672850,
    "course": "Fizik",
    "topic": "Küçük tekrarlar büyük salınım üretebilir",
    "accepted_answers": [
      "yedi hertz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t04-q1",
    "note_id": 4233584113,
    "course": "Fizik",
    "topic": "Isı makinesi bütün ısıyı işe çevirebilir mi?",
    "accepted_answers": [
      "yüzde 50"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t04-q2",
    "note_id": 4183251256,
    "course": "Fizik",
    "topic": "Isı makinesi bütün ısıyı işe çevirebilir mi?",
    "accepted_answers": [
      "360 J"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t04-q3",
    "note_id": 4200028875,
    "course": "Fizik",
    "topic": "Isı makinesi bütün ısıyı işe çevirebilir mi?",
    "accepted_answers": [
      "yüzde 25"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t04-q4",
    "note_id": 4283916970,
    "course": "Fizik",
    "topic": "Enerji korunurken kullanılabilirlik azalabilir",
    "accepted_answers": [
      "+2 J/K"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-fizik-t04-q5",
    "note_id": 5727293,
    "course": "Fizik",
    "topic": "Enerji korunurken kullanılabilirlik azalabilir",
    "accepted_answers": [
      "+0,2 J/K"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t01-q1",
    "note_id": 2558249524,
    "course": "Kimya",
    "topic": "Tepkime basamakları değişince toplam enerji",
    "accepted_answers": [
      "−23 kJ"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t01-q2",
    "note_id": 2608582381,
    "course": "Kimya",
    "topic": "Tepkime basamakları değişince toplam enerji",
    "accepted_answers": [
      "+160 kJ"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t01-q3",
    "note_id": 2591804762,
    "course": "Kimya",
    "topic": "Tepkime basamakları değişince toplam enerji",
    "accepted_answers": [
      "−45 kJ"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t01-q4",
    "note_id": 2507916667,
    "course": "Kimya",
    "topic": "Bağ kırmak mı enerji verir, bağ kurmak mı?",
    "accepted_answers": [
      "kırılan bağlar eksi oluşan bağlar"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t01-q5",
    "note_id": 2491139048,
    "course": "Kimya",
    "topic": "Bağ kırmak mı enerji verir, bağ kurmak mı?",
    "accepted_answers": [
      "ΔH=−170 kJ"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t02-q1",
    "note_id": 2108287735,
    "course": "Kimya",
    "topic": "Aynı miktar çözünen, aynı donma noktası mı?",
    "accepted_answers": [
      "çözücünün kilogramına"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t02-q2",
    "note_id": 2125065354,
    "course": "Kimya",
    "topic": "Aynı miktar çözünen, aynı donma noktası mı?",
    "accepted_answers": [
      "0,6 °C"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t02-q3",
    "note_id": 2141842973,
    "course": "Kimya",
    "topic": "Aynı miktar çözünen, aynı donma noktası mı?",
    "accepted_answers": [
      "eşit olur"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t02-q4",
    "note_id": 2024399640,
    "course": "Kimya",
    "topic": "Zardan su geçişini basınçla dengelemek",
    "accepted_answers": [
      "iki katına çıkarır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t02-q5",
    "note_id": 2041177259,
    "course": "Kimya",
    "topic": "Zardan su geçişini basınçla dengelemek",
    "accepted_answers": [
      "3/2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t03-q1",
    "note_id": 1684315238,
    "course": "Kimya",
    "topic": "Elektronlar aynı enerjili orbitallere nasıl yerleşir?",
    "accepted_answers": [
      "altı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t03-q2",
    "note_id": 1667537619,
    "course": "Kimya",
    "topic": "Elektronlar aynı enerjili orbitallere nasıl yerleşir?",
    "accepted_answers": [
      "üç"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t03-q3",
    "note_id": 1650760000,
    "course": "Kimya",
    "topic": "Elektronlar aynı enerjili orbitallere nasıl yerleşir?",
    "accepted_answers": [
      "iki"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t03-q4",
    "note_id": 1768203333,
    "course": "Kimya",
    "topic": "Bir periyotta enerji her adımda artar mı?",
    "accepted_answers": [
      "gaz hâlindeki"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t03-q5",
    "note_id": 1751425714,
    "course": "Kimya",
    "topic": "Bir periyotta enerji her adımda artar mı?",
    "accepted_answers": [
      "iki"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t04-q1",
    "note_id": 2627760273,
    "course": "Kimya",
    "topic": "Aynı karbonil, iki farklı organik sınıf",
    "accepted_answers": [
      "R−CHO"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t04-q2",
    "note_id": 2577427416,
    "course": "Kimya",
    "topic": "Aynı karbonil, iki farklı organik sınıf",
    "accepted_answers": [
      "keton"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t04-q3",
    "note_id": 2594205035,
    "course": "Kimya",
    "topic": "Aynı karbonil, iki farklı organik sınıf",
    "accepted_answers": [
      "ester"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t04-q4",
    "note_id": 2678093130,
    "course": "Kimya",
    "topic": "Ester bağı suyla açıldığında",
    "accepted_answers": [
      "etanol"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-kimya-t04-q5",
    "note_id": 2694870749,
    "course": "Kimya",
    "topic": "Ester bağı suyla açıldığında",
    "accepted_answers": [
      "karboksilat tuzu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t01-q1",
    "note_id": 2057574760,
    "course": "Biyoloji",
    "topic": "Çekinik fenotipten alel sıklığına geçmek",
    "accepted_answers": [
      "0,3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t01-q2",
    "note_id": 2107907617,
    "course": "Biyoloji",
    "topic": "Çekinik fenotipten alel sıklığına geçmek",
    "accepted_answers": [
      "0,32"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t01-q3",
    "note_id": 2091129998,
    "course": "Biyoloji",
    "topic": "Çekinik fenotipten alel sıklığına geçmek",
    "accepted_answers": [
      "0,36"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t01-q4",
    "note_id": 2141462855,
    "course": "Biyoloji",
    "topic": "Uyum avantajı olmadan alel sıklığı değişebilir",
    "accepted_answers": [
      "kurucu etkisi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t01-q5",
    "note_id": 2124685236,
    "course": "Biyoloji",
    "topic": "Uyum avantajı olmadan alel sıklığı değişebilir",
    "accepted_answers": [
      "uyum üstünlüğünü kanıtlamaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t02-q1",
    "note_id": 3972548235,
    "course": "Biyoloji",
    "topic": "Yangın sonrası başlangıç gerçekten sıfır mı?",
    "accepted_answers": [
      "birincil süksesyon"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t02-q2",
    "note_id": 3989325854,
    "course": "Biyoloji",
    "topic": "Yangın sonrası başlangıç gerçekten sıfır mı?",
    "accepted_answers": [
      "ikincil süksesyon"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t02-q3",
    "note_id": 4006103473,
    "course": "Biyoloji",
    "topic": "Yangın sonrası başlangıç gerçekten sıfır mı?",
    "accepted_answers": [
      "toprağın varlığı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t02-q4",
    "note_id": 4022881092,
    "course": "Biyoloji",
    "topic": "Birlikte yaşayan türler aynı kaynağı nasıl paylaşır?",
    "accepted_answers": [
      "zamansal kaynak paylaşımı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t02-q5",
    "note_id": 4039658711,
    "course": "Biyoloji",
    "topic": "Birlikte yaşayan türler aynı kaynağı nasıl paylaşır?",
    "accepted_answers": [
      "rekabet"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t03-q1",
    "note_id": 3378997114,
    "course": "Biyoloji",
    "topic": "Hücre döngüsü neden kontrol noktalarında durur?",
    "accepted_answers": [
      "G2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t03-q2",
    "note_id": 3362219495,
    "course": "Biyoloji",
    "topic": "Hücre döngüsü neden kontrol noktalarında durur?",
    "accepted_answers": [
      "M kontrol noktasıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t03-q3",
    "note_id": 3345441876,
    "course": "Biyoloji",
    "topic": "Hücre döngüsü neden kontrol noktalarında durur?",
    "accepted_answers": [
      "onarıma zaman"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t03-q4",
    "note_id": 3328664257,
    "course": "Biyoloji",
    "topic": "Programlı hücre ölümü gelişime nasıl katkı sağlar?",
    "accepted_answers": [
      "apoptoz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t03-q5",
    "note_id": 3311886638,
    "course": "Biyoloji",
    "topic": "Programlı hücre ölümü gelişime nasıl katkı sağlar?",
    "accepted_answers": [
      "apoptoz olduğu kesinleşmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t04-q1",
    "note_id": 4093326045,
    "course": "Biyoloji",
    "topic": "Sıcak ortamda karbonu yoğunlaştırmak",
    "accepted_answers": [
      "dört karbonlu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t04-q2",
    "note_id": 4042993188,
    "course": "Biyoloji",
    "topic": "Sıcak ortamda karbonu yoğunlaştırmak",
    "accepted_answers": [
      "fotorespirasyonu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t04-q3",
    "note_id": 4059770807,
    "course": "Biyoloji",
    "topic": "Sıcak ortamda karbonu yoğunlaştırmak",
    "accepted_answers": [
      "her sıcaklık ve ışık koşulunda üstün olduğu söylenemez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t04-q4",
    "note_id": 4009437950,
    "course": "Biyoloji",
    "topic": "Gece alınan karbon gündüz nasıl kullanılır?",
    "accepted_answers": [
      "gece"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-biyoloji-t04-q5",
    "note_id": 4026215569,
    "course": "Biyoloji",
    "topic": "Gece alınan karbon gündüz nasıl kullanılır?",
    "accepted_answers": [
      "hücresel, CAM için zamansal"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t01-q1",
    "note_id": 2985701801,
    "course": "Astronomi",
    "topic": "Yıldız günü neden daha kısadır?",
    "accepted_answers": [
      "23 saat 56 dakika"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t01-q2",
    "note_id": 2935368944,
    "course": "Astronomi",
    "topic": "Yıldız günü neden daha kısadır?",
    "accepted_answers": [
      "dört dakika"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t01-q3",
    "note_id": 2952146563,
    "course": "Astronomi",
    "topic": "Yıldız günü neden daha kısadır?",
    "accepted_answers": [
      "iki saat"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t01-q4",
    "note_id": 3036034658,
    "course": "Astronomi",
    "topic": "Bir gezegenin gökyüzündeki döngüsü yörünge yılı değildir",
    "accepted_answers": [
      "sinodik dönem"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t01-q5",
    "note_id": 3052812277,
    "course": "Astronomi",
    "topic": "Bir gezegenin gökyüzündeki döngüsü yörünge yılı değildir",
    "accepted_answers": [
      "1,5 birim"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t02-q1",
    "note_id": 1088832578,
    "course": "Astronomi",
    "topic": "Bir yıldızın ritmi uzaklığını nasıl söyler?",
    "accepted_answers": [
      "periyodudur"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t02-q2",
    "note_id": 1072054959,
    "course": "Astronomi",
    "topic": "Bir yıldızın ritmi uzaklığını nasıl söyler?",
    "accepted_answers": [
      "sekiz gündür"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t02-q3",
    "note_id": 1055277340,
    "course": "Astronomi",
    "topic": "Bir yıldızın ritmi uzaklığını nasıl söyler?",
    "accepted_answers": [
      "iki kat fazla"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t02-q4",
    "note_id": 1038499721,
    "course": "Astronomi",
    "topic": "Bir patlama nasıl uzaklık göstergesi olur?",
    "accepted_answers": [
      "standartlaştırma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t02-q5",
    "note_id": 1021722102,
    "course": "Astronomi",
    "topic": "Bir patlama nasıl uzaklık göstergesi olur?",
    "accepted_answers": [
      "sınıflandırma belirsizliğini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t03-q1",
    "note_id": 4106597843,
    "course": "Astronomi",
    "topic": "Gökyüzündeki yaylar neyin görüntüsüdür?",
    "accepted_answers": [
      "kütleçekimidir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t03-q2",
    "note_id": 4123375462,
    "course": "Astronomi",
    "topic": "Gökyüzündeki yaylar neyin görüntüsüdür?",
    "accepted_answers": [
      "birdir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t03-q3",
    "note_id": 4140153081,
    "course": "Astronomi",
    "topic": "Gökyüzündeki yaylar neyin görüntüsüdür?",
    "accepted_answers": [
      "görünmeyen kütle katkısını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t03-q4",
    "note_id": 4156930700,
    "course": "Astronomi",
    "topic": "Görünmeyen bir gezegen kısa bir parlama yaratabilir",
    "accepted_answers": [
      "zorunlu değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t03-q5",
    "note_id": 4173708319,
    "course": "Astronomi",
    "topic": "Görünmeyen bir gezegen kısa bir parlama yaratabilir",
    "accepted_answers": [
      "göreli hareket ve geometri"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t04-q1",
    "note_id": 2209728620,
    "course": "Astronomi",
    "topic": "Daha fazla yakıt neden daha kısa ömür getirebilir?",
    "accepted_answers": [
      "enerji üretim hızıyla"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t04-q2",
    "note_id": 2260061477,
    "course": "Astronomi",
    "topic": "Daha fazla yakıt neden daha kısa ömür getirebilir?",
    "accepted_answers": [
      "beşte biri"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t04-q3",
    "note_id": 2243283858,
    "course": "Astronomi",
    "topic": "Daha fazla yakıt neden daha kısa ömür getirebilir?",
    "accepted_answers": [
      "yakıt tüketiminin kütleden daha hızlı artmasıyla"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t04-q4",
    "note_id": 2159395763,
    "course": "Astronomi",
    "topic": "Bir kümenin yaşını yıldızların ayrıldığı yer söyler",
    "accepted_answers": [
      "ana koldan ayrılma noktası"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-astronomi-t04-q5",
    "note_id": 2142618144,
    "course": "Astronomi",
    "topic": "Bir kümenin yaşını yıldızların ayrıldığı yer söyler",
    "accepted_answers": [
      "daha yaşlıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t01-q1",
    "note_id": 1463043336,
    "course": "Tıp",
    "topic": "Otonom sistemin iki kolu her organda aynı mı davranır?",
    "accepted_answers": [
      "sempatik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t01-q2",
    "note_id": 1513376193,
    "course": "Tıp",
    "topic": "Otonom sistemin iki kolu her organda aynı mı davranır?",
    "accepted_answers": [
      "reseptörün türü"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t01-q3",
    "note_id": 1496598574,
    "course": "Tıp",
    "topic": "Otonom sistemin iki kolu her organda aynı mı davranır?",
    "accepted_answers": [
      "istisnasız kabul edilemez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t01-q4",
    "note_id": 1546931431,
    "course": "Tıp",
    "topic": "Nöronun her uyarıya hemen yeniden yanıt vermemesi",
    "accepted_answers": [
      "mutlak refrakter dönemdir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t01-q5",
    "note_id": 1530153812,
    "course": "Tıp",
    "topic": "Nöronun her uyarıya hemen yeniden yanıt vermemesi",
    "accepted_answers": [
      "impuls sıklığı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t02-q1",
    "note_id": 1018304427,
    "course": "Tıp",
    "topic": "Daha güçlü kasılma daha çok birim çağırabilir",
    "accepted_answers": [
      "motor birim"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t02-q2",
    "note_id": 1035082046,
    "course": "Tıp",
    "topic": "Daha güçlü kasılma daha çok birim çağırabilir",
    "accepted_answers": [
      "katılım"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t02-q3",
    "note_id": 1051859665,
    "course": "Tıp",
    "topic": "Daha güçlü kasılma daha çok birim çağırabilir",
    "accepted_answers": [
      "daha ince kuvvet kontrolüne"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t02-q4",
    "note_id": 1068637284,
    "course": "Tıp",
    "topic": "Sinirden kasa mesaj hangi molekülle geçer?",
    "accepted_answers": [
      "asetilkolindir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t02-q5",
    "note_id": 1085414903,
    "course": "Tıp",
    "topic": "Sinirden kasa mesaj hangi molekülle geçer?",
    "accepted_answers": [
      "kas zarında depolarizasyonun başlatılması"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t03-q1",
    "note_id": 637033626,
    "course": "Tıp",
    "topic": "Enflamasyon yalnız mikrop öldürmek değildir",
    "accepted_answers": [
      "damar genişlemesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t03-q2",
    "note_id": 620256007,
    "course": "Tıp",
    "topic": "Enflamasyon yalnız mikrop öldürmek değildir",
    "accepted_answers": [
      "damar geçirgenliğinin artması"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t03-q3",
    "note_id": 603478388,
    "course": "Tıp",
    "topic": "Enflamasyon yalnız mikrop öldürmek değildir",
    "accepted_answers": [
      "tek başına enfeksiyonu kanıtlamadığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t03-q4",
    "note_id": 586700769,
    "course": "Tıp",
    "topic": "Mikrobun işaretlenmesi yutulmasını kolaylaştırabilir",
    "accepted_answers": [
      "opsonizasyon"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t03-q5",
    "note_id": 569923150,
    "course": "Tıp",
    "topic": "Mikrobun işaretlenmesi yutulmasını kolaylaştırabilir",
    "accepted_answers": [
      "başarılı hücre içi öldürme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t04-q1",
    "note_id": 1392939261,
    "course": "Tıp",
    "topic": "Rastgele atama ile körleme aynı sorunu çözmez",
    "accepted_answers": [
      "randomizasyon"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t04-q2",
    "note_id": 1342606404,
    "course": "Tıp",
    "topic": "Rastgele atama ile körleme aynı sorunu çözmez",
    "accepted_answers": [
      "körleme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t04-q3",
    "note_id": 1359384023,
    "course": "Tıp",
    "topic": "Rastgele atama ile körleme aynı sorunu çözmez",
    "accepted_answers": [
      "kusursuz denge garantisi vermediği"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t04-q4",
    "note_id": 1309051166,
    "course": "Tıp",
    "topic": "Yüzde elli azalma kaç kişiyi etkiler?",
    "accepted_answers": [
      "dört yüzde puanıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tip-t04-q5",
    "note_id": 1325828785,
    "course": "Tıp",
    "topic": "Yüzde elli azalma kaç kişiyi etkiler?",
    "accepted_answers": [
      "0,5, mutlak risk azalması iki yüzde puanıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t01-q1",
    "note_id": 1500573306,
    "course": "Teknoloji",
    "topic": "Son eklenen neden önce geri alınır?",
    "accepted_answers": [
      "yığın"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t01-q2",
    "note_id": 1483795687,
    "course": "Teknoloji",
    "topic": "Son eklenen neden önce geri alınır?",
    "accepted_answers": [
      "N olur"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t01-q3",
    "note_id": 1467018068,
    "course": "Teknoloji",
    "topic": "Son eklenen neden önce geri alınır?",
    "accepted_answers": [
      "C sonucunu verir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t01-q4",
    "note_id": 1450240449,
    "course": "Teknoloji",
    "topic": "Yazıcı işleri neden sırayla ele alır?",
    "accepted_answers": [
      "FIFO"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t01-q5",
    "note_id": 1433462830,
    "course": "Teknoloji",
    "topic": "Yazıcı işleri neden sırayla ele alır?",
    "accepted_answers": [
      "L sonucunu verir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t02-q1",
    "note_id": 2908483297,
    "course": "Teknoloji",
    "topic": "Kendini çağıran işlem nerede durur?",
    "accepted_answers": [
      "temel durum"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t02-q2",
    "note_id": 2858150440,
    "course": "Teknoloji",
    "topic": "Kendini çağıran işlem nerede durur?",
    "accepted_answers": [
      "14"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t02-q3",
    "note_id": 2874928059,
    "course": "Teknoloji",
    "topic": "Kendini çağıran işlem nerede durur?",
    "accepted_answers": [
      "temel duruma yaklaşmaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t02-q4",
    "note_id": 2958816154,
    "course": "Teknoloji",
    "topic": "Ağda en az adımlı yolu katman katman aramak",
    "accepted_answers": [
      "en az kenar sayısına"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t02-q5",
    "note_id": 2975593773,
    "course": "Teknoloji",
    "topic": "Ağda en az adımlı yolu katman katman aramak",
    "accepted_answers": [
      "en kısa süreli yol değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t03-q1",
    "note_id": 179150952,
    "course": "Teknoloji",
    "topic": "Önbellekte bulunmak güncel olmak değildir",
    "accepted_answers": [
      "saniyedir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t03-q2",
    "note_id": 229483809,
    "course": "Teknoloji",
    "topic": "Önbellekte bulunmak güncel olmak değildir",
    "accepted_answers": [
      "120 saniyedir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t03-q3",
    "note_id": 212706190,
    "course": "Teknoloji",
    "topic": "Önbellekte bulunmak güncel olmak değildir",
    "accepted_answers": [
      "yeniden doğrulanması"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t03-q4",
    "note_id": 263039047,
    "course": "Teknoloji",
    "topic": "Alan adı kaydının kopyası ne kadar tutulur?",
    "accepted_answers": [
      "beş dakikalık"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t03-q5",
    "note_id": 246261428,
    "course": "Teknoloji",
    "topic": "Alan adı kaydının kopyası ne kadar tutulur?",
    "accepted_answers": [
      "kendiliğinden geriye dönük kısalmaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t04-q1",
    "note_id": 3548078599,
    "course": "Teknoloji",
    "topic": "Bilinmeyen değer neden sıfır değildir?",
    "accepted_answers": [
      "sıfırla aynı değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t04-q2",
    "note_id": 3564856218,
    "course": "Teknoloji",
    "topic": "Bilinmeyen değer neden sıfır değildir?",
    "accepted_answers": [
      "IS NULL"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t04-q3",
    "note_id": 3581633837,
    "course": "Teknoloji",
    "topic": "Bilinmeyen değer neden sıfır değildir?",
    "accepted_answers": [
      "eşit olduğunu kanıtlamaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t04-q4",
    "note_id": 3464190504,
    "course": "Teknoloji",
    "topic": "İndeks aramayı hızlandırırken başka neye mal olur?",
    "accepted_answers": [
      "ek depolama"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-teknoloji-t04-q5",
    "note_id": 3480968123,
    "course": "Teknoloji",
    "topic": "İndeks aramayı hızlandırırken başka neye mal olur?",
    "accepted_answers": [
      "maliyet açısından uygun olabilir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t01-q1",
    "note_id": 745114404,
    "course": "Mimari",
    "topic": "Çatı sağlamken bağlantı neden kritik olabilir?",
    "accepted_answers": [
      "yük yolu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t01-q2",
    "note_id": 795447261,
    "course": "Mimari",
    "topic": "Çatı sağlamken bağlantı neden kritik olabilir?",
    "accepted_answers": [
      "yük aktarım sürekliliğini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t01-q3",
    "note_id": 778669642,
    "course": "Mimari",
    "topic": "Çatı sağlamken bağlantı neden kritik olabilir?",
    "accepted_answers": [
      "aktardığı kuvvetlerin yeni yolu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t01-q4",
    "note_id": 694781547,
    "course": "Mimari",
    "topic": "Bir çerçeveye çapraz eklemek neyi değiştirir?",
    "accepted_answers": [
      "üçgenleme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t01-q5",
    "note_id": 678003928,
    "course": "Mimari",
    "topic": "Bir çerçeveye çapraz eklemek neyi değiştirir?",
    "accepted_answers": [
      "kararlılık ile taşıma kapasitesinin ayrı değerlendirilmesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t02-q1",
    "note_id": 3643332391,
    "course": "Mimari",
    "topic": "Eğilen kirişin her lifi aynı biçimde mi uzar?",
    "accepted_answers": [
      "nötr eksendir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t02-q2",
    "note_id": 3660110010,
    "course": "Mimari",
    "topic": "Eğilen kirişin her lifi aynı biçimde mi uzar?",
    "accepted_answers": [
      "iki katına çıkar"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t02-q3",
    "note_id": 3676887629,
    "course": "Mimari",
    "topic": "Eğilen kirişin her lifi aynı biçimde mi uzar?",
    "accepted_answers": [
      "zorunlu kılmaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t02-q4",
    "note_id": 3559444296,
    "course": "Mimari",
    "topic": "Kesitte malzemenin yeri neden miktarı kadar önemlidir?",
    "accepted_answers": [
      "EI"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t02-q5",
    "note_id": 3576221915,
    "course": "Mimari",
    "topic": "Kesitte malzemenin yeri neden miktarı kadar önemlidir?",
    "accepted_answers": [
      "yirmi yedi katına"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t03-q1",
    "note_id": 83460438,
    "course": "Mimari",
    "topic": "Ahşap her yönde aynı miktarda küçülmez",
    "accepted_answers": [
      "anizotropi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t03-q2",
    "note_id": 66682819,
    "course": "Mimari",
    "topic": "Ahşap her yönde aynı miktarda küçülmez",
    "accepted_answers": [
      "daha büyüktür"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t03-q3",
    "note_id": 49905200,
    "course": "Mimari",
    "topic": "Ahşap her yönde aynı miktarda küçülmez",
    "accepted_answers": [
      "yıllık halkaların kesite göre yönünün"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t03-q4",
    "note_id": 167348533,
    "course": "Mimari",
    "topic": "Betonun güçlenmesi yalnız kuruması değildir",
    "accepted_answers": [
      "hidratasyon"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t03-q5",
    "note_id": 150570914,
    "course": "Mimari",
    "topic": "Betonun güçlenmesi yalnız kuruması değildir",
    "accepted_answers": [
      "hidratasyonu sınırlayabilir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t04-q1",
    "note_id": 1026905473,
    "course": "Mimari",
    "topic": "Bir duvarın boşluğu neden bütünlüğü etkiler?",
    "accepted_answers": [
      "kompartımanlama"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t04-q2",
    "note_id": 976572616,
    "course": "Mimari",
    "topic": "Bir duvarın boşluğu neden bütünlüğü etkiler?",
    "accepted_answers": [
      "kapılar ve tesisat geçişleri"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t04-q3",
    "note_id": 993350235,
    "course": "Mimari",
    "topic": "Bir duvarın boşluğu neden bütünlüğü etkiler?",
    "accepted_answers": [
      "yeni bir geçiş yolu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t04-q4",
    "note_id": 1077238330,
    "course": "Mimari",
    "topic": "Dumanın hareketi neden yalnız yukarı yönlü değildir?",
    "accepted_answers": [
      "kaldırma etkisi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-mimari-t04-q5",
    "note_id": 1094015949,
    "course": "Mimari",
    "topic": "Dumanın hareketi neden yalnız yukarı yönlü değildir?",
    "accepted_answers": [
      "sınır koşulları değişmiştir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t01-q1",
    "note_id": 3986083043,
    "course": "Müzik",
    "topic": "Yakın iki ses neden dalgalanarak duyulur?",
    "accepted_answers": [
      "4 Hz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t01-q2",
    "note_id": 4002860662,
    "course": "Müzik",
    "topic": "Yakın iki ses neden dalgalanarak duyulur?",
    "accepted_answers": [
      "2 Hz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t01-q3",
    "note_id": 4019638281,
    "course": "Müzik",
    "topic": "Yakın iki ses neden dalgalanarak duyulur?",
    "accepted_answers": [
      "yüksek veya düşük olabilir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t01-q4",
    "note_id": 4036415900,
    "course": "Müzik",
    "topic": "Eşit aralıklı klavyede frekanslar eşit miktarda artmaz",
    "accepted_answers": [
      "2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t01-q5",
    "note_id": 4053193519,
    "course": "Müzik",
    "topic": "Eşit aralıklı klavyede frekanslar eşit miktarda artmaz",
    "accepted_answers": [
      "√2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t02-q1",
    "note_id": 2288509600,
    "course": "Müzik",
    "topic": "Minör duyuluşun altıncı derecesini değiştirmek",
    "accepted_answers": [
      "altıncı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t02-q2",
    "note_id": 2338842457,
    "course": "Müzik",
    "topic": "Minör duyuluşun altıncı derecesini değiştirmek",
    "accepted_answers": [
      "si bemol yerine si"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t02-q3",
    "note_id": 2322064838,
    "course": "Müzik",
    "topic": "Minör duyuluşun altıncı derecesini değiştirmek",
    "accepted_answers": [
      "fa diyez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t02-q4",
    "note_id": 2372397695,
    "course": "Müzik",
    "topic": "Majör duyuluşta yedinci dereceyi alçaltmak",
    "accepted_answers": [
      "yedinci"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t02-q5",
    "note_id": 2355620076,
    "course": "Müzik",
    "topic": "Majör duyuluşta yedinci dereceyi alçaltmak",
    "accepted_answers": [
      "si bemole"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t03-q1",
    "note_id": 717651769,
    "course": "Müzik",
    "topic": "Minörde güçlü yeden sesi nereden gelir?",
    "accepted_answers": [
      "yedinci"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t03-q2",
    "note_id": 667318912,
    "course": "Müzik",
    "topic": "Minörde güçlü yeden sesi nereden gelir?",
    "accepted_answers": [
      "artmış ikili"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t03-q3",
    "note_id": 684096531,
    "course": "Müzik",
    "topic": "Minörde güçlü yeden sesi nereden gelir?",
    "accepted_answers": [
      "re diyeze"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t03-q4",
    "note_id": 767984626,
    "course": "Müzik",
    "topic": "Melodik minörün çıkışı ile inişi her bağlamda aynı mı?",
    "accepted_answers": [
      "altıncı ve yedinci"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t03-q5",
    "note_id": 784762245,
    "course": "Müzik",
    "topic": "Melodik minörün çıkışı ile inişi her bağlamda aynı mı?",
    "accepted_answers": [
      "si bemol ve do doğal"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t04-q1",
    "note_id": 316313422,
    "course": "Müzik",
    "topic": "Eşlikte tekrarlanan desenin görevi",
    "accepted_answers": [
      "ostinato"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t04-q2",
    "note_id": 299535803,
    "course": "Müzik",
    "topic": "Eşlikte tekrarlanan desenin görevi",
    "accepted_answers": [
      "sekiz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t04-q3",
    "note_id": 282758184,
    "course": "Müzik",
    "topic": "Eşlikte tekrarlanan desenin görevi",
    "accepted_answers": [
      "ostinatonun varlığıyla çelişmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t04-q4",
    "note_id": 400201517,
    "course": "Müzik",
    "topic": "Armoni değişirken tek ses yerinde kalabilir",
    "accepted_answers": [
      "pedal sesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzik-t04-q5",
    "note_id": 383423898,
    "course": "Müzik",
    "topic": "Armoni değişirken tek ses yerinde kalabilir",
    "accepted_answers": [
      "pedal"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t01-q1",
    "note_id": 1194367361,
    "course": "Tarih",
    "topic": "İltizamda tahsil sorumluluğu",
    "accepted_answers": [
      "mültezim"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t01-q2",
    "note_id": 1144034504,
    "course": "Tarih",
    "topic": "İltizamda tahsil sorumluluğu",
    "accepted_answers": [
      "vergi tahsil hakkının"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t01-q3",
    "note_id": 1160812123,
    "course": "Tarih",
    "topic": "İltizamda tahsil sorumluluğu",
    "accepted_answers": [
      "mali teşvik yapısını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t01-q4",
    "note_id": 1244700218,
    "course": "Tarih",
    "topic": "Malikânede süre ve peşin ödeme",
    "accepted_answers": [
      "muaccele"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t01-q5",
    "note_id": 1261477837,
    "course": "Tarih",
    "topic": "Malikânede süre ve peşin ödeme",
    "accepted_answers": [
      "vergilerin sonsuza kadar peşinen satın alınması"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t02-q1",
    "note_id": 1933992602,
    "course": "Tarih",
    "topic": "Baltalimanı ticaret düzenlemesi",
    "accepted_answers": [
      "İngiltere"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t02-q2",
    "note_id": 1917214983,
    "course": "Tarih",
    "topic": "Baltalimanı ticaret düzenlemesi",
    "accepted_answers": [
      "yed-i vâhid tekellerinin kaldırılması"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t02-q3",
    "note_id": 1900437364,
    "course": "Tarih",
    "topic": "Baltalimanı ticaret düzenlemesi",
    "accepted_answers": [
      "ekonomik düzenlemeleri"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t02-q4",
    "note_id": 1883659745,
    "course": "Tarih",
    "topic": "Düyun-u Umumiye ve gelir tahsisi",
    "accepted_answers": [
      "Muharrem Kararnamesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t02-q5",
    "note_id": 1866882126,
    "course": "Tarih",
    "topic": "Düyun-u Umumiye ve gelir tahsisi",
    "accepted_answers": [
      "bu gelirleri serbestçe kullanabilme alanını daraltmıştır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t03-q1",
    "note_id": 2315263403,
    "course": "Tarih",
    "topic": "Wilson İlkelerinde açık diplomasi",
    "accepted_answers": [
      "açık diplomasi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t03-q2",
    "note_id": 2332041022,
    "course": "Tarih",
    "topic": "Wilson İlkelerinde açık diplomasi",
    "accepted_answers": [
      "hedefin her yerde gerçekleştiğini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t03-q3",
    "note_id": 2348818641,
    "course": "Tarih",
    "topic": "Wilson İlkelerinde açık diplomasi",
    "accepted_answers": [
      "savaş sonrası barış düzeni tasarısı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t03-q4",
    "note_id": 2365596260,
    "course": "Tarih",
    "topic": "Milletler Cemiyeti ve ABD üyeliği",
    "accepted_answers": [
      "üye olmadı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t03-q5",
    "note_id": 2382373879,
    "course": "Tarih",
    "topic": "Milletler Cemiyeti ve ABD üyeliği",
    "accepted_answers": [
      "iç hukukta gerekli onayın"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t04-q1",
    "note_id": 912576292,
    "course": "Tarih",
    "topic": "1926 Medeni Kanunu ve aile hukuku",
    "accepted_answers": [
      "kişi ve aile hukukuna"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t04-q2",
    "note_id": 962909149,
    "course": "Tarih",
    "topic": "1926 Medeni Kanunu ve aile hukuku",
    "accepted_answers": [
      "medeni haklar ile siyasi haklar"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t04-q3",
    "note_id": 946131530,
    "course": "Tarih",
    "topic": "1926 Medeni Kanunu ve aile hukuku",
    "accepted_answers": [
      "sonraki hukuki değişiklikleri"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t04-q4",
    "note_id": 862243435,
    "course": "Tarih",
    "topic": "Kadınların milletvekili seçimlerine katılması",
    "accepted_answers": [
      "1934"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-tarih-t04-q5",
    "note_id": 845465816,
    "course": "Tarih",
    "topic": "Kadınların milletvekili seçimlerine katılması",
    "accepted_answers": [
      "hak tanınması ile hakkın seçimde kullanılmasının"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t01-q1",
    "note_id": 112401269,
    "course": "Coğrafya",
    "topic": "Sıcaklık terselmesinde düşey profil",
    "accepted_answers": [
      "sıcaklık terselmesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t01-q2",
    "note_id": 62068412,
    "course": "Coğrafya",
    "topic": "Sıcaklık terselmesinde düşey profil",
    "accepted_answers": [
      "üstteki havadan daha soğuk"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t01-q3",
    "note_id": 78846031,
    "course": "Coğrafya",
    "topic": "Sıcaklık terselmesinde düşey profil",
    "accepted_answers": [
      "dikey karışmanın sınırlanması"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t01-q4",
    "note_id": 28513174,
    "course": "Coğrafya",
    "topic": "Kentsel ısı adasında yüzey özellikleri",
    "accepted_answers": [
      "kentsel ısı adasını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t01-q5",
    "note_id": 45290793,
    "course": "Coğrafya",
    "topic": "Kentsel ısı adasında yüzey özellikleri",
    "accepted_answers": [
      "yüzey sıcaklığı ile hava sıcaklığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t02-q1",
    "note_id": 3004681454,
    "course": "Coğrafya",
    "topic": "El Niño ve alize zayıflaması",
    "accepted_answers": [
      "yüzey suyu sıcaklığı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t02-q2",
    "note_id": 2987903835,
    "course": "Coğrafya",
    "topic": "El Niño ve alize zayıflaması",
    "accepted_answers": [
      "alizelerin zayıflaması"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t02-q3",
    "note_id": 2971126216,
    "course": "Coğrafya",
    "topic": "El Niño ve alize zayıflaması",
    "accepted_answers": [
      "olayın özelliklerine göre değişebileceğini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t02-q4",
    "note_id": 3088569549,
    "course": "Coğrafya",
    "topic": "Kıyısal yükselim ve besin taşınması",
    "accepted_answers": [
      "yükselim"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t02-q5",
    "note_id": 3071791930,
    "course": "Coğrafya",
    "topic": "Kıyısal yükselim ve besin taşınması",
    "accepted_answers": [
      "besin maddelerinin ışıklı tabakaya ulaşmasıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t03-q1",
    "note_id": 4092414687,
    "course": "Coğrafya",
    "topic": "Toprak profilinde horizonlar",
    "accepted_answers": [
      "horizon"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t03-q2",
    "note_id": 4109192306,
    "course": "Coğrafya",
    "topic": "Toprak profilinde horizonlar",
    "accepted_answers": [
      "O horizonu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t03-q3",
    "note_id": 4125969925,
    "course": "Coğrafya",
    "topic": "Toprak profilinde horizonlar",
    "accepted_answers": [
      "her toprakta aynı olmak zorunda olmadığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t03-q4",
    "note_id": 4008526592,
    "course": "Coğrafya",
    "topic": "Toprak dokusunda tane oranları",
    "accepted_answers": [
      "kum, mil ve kil oranları"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t03-q5",
    "note_id": 4025304211,
    "course": "Coğrafya",
    "topic": "Toprak dokusunda tane oranları",
    "accepted_answers": [
      "yapı değişimidir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t04-q1",
    "note_id": 681910336,
    "course": "Coğrafya",
    "topic": "Uzaktan algılamada mekânsal çözünürlük",
    "accepted_answers": [
      "mekânsal çözünürlük"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t04-q2",
    "note_id": 732243193,
    "course": "Coğrafya",
    "topic": "Uzaktan algılamada mekânsal çözünürlük",
    "accepted_answers": [
      "yeni arazi ayrıntısını üretmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t04-q3",
    "note_id": 715465574,
    "course": "Coğrafya",
    "topic": "Uzaktan algılamada mekânsal çözünürlük",
    "accepted_answers": [
      "birden fazla yüzeyin katkısını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t04-q4",
    "note_id": 765798431,
    "course": "Coğrafya",
    "topic": "Coğrafi veride raster ve vektör",
    "accepted_answers": [
      "raster"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-cografya-t04-q5",
    "note_id": 749020812,
    "course": "Coğrafya",
    "topic": "Coğrafi veride raster ve vektör",
    "accepted_answers": [
      "veri doğruluğunu kendiliğinden garanti ettiği"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t01-q1",
    "note_id": 3407988715,
    "course": "Vatandaşlık",
    "topic": "Yazılı sorunun muhatabı ve işlevi",
    "accepted_answers": [
      "Cumhurbaşkanı yardımcıları ve bakanlardır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t01-q2",
    "note_id": 3424766334,
    "course": "Vatandaşlık",
    "topic": "Yazılı sorunun muhatabı ve işlevi",
    "accepted_answers": [
      "bilgi edinme yolu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t01-q3",
    "note_id": 3441543953,
    "course": "Vatandaşlık",
    "topic": "Yazılı sorunun muhatabı ve işlevi",
    "accepted_answers": [
      "yazılı soru"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t01-q4",
    "note_id": 3458321572,
    "course": "Vatandaşlık",
    "topic": "Genel görüşmenin konusu ve sonucu",
    "accepted_answers": [
      "genel görüşme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t01-q5",
    "note_id": 3475099191,
    "course": "Vatandaşlık",
    "topic": "Genel görüşmenin konusu ve sonucu",
    "accepted_answers": [
      "yeni bir kanunun yürürlüğe girdiği"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t02-q1",
    "note_id": 3811150920,
    "course": "Vatandaşlık",
    "topic": "Meclis araştırmasında bilgi toplama",
    "accepted_answers": [
      "Meclis araştırmasıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t02-q2",
    "note_id": 3861483777,
    "course": "Vatandaşlık",
    "topic": "Meclis araştırmasında bilgi toplama",
    "accepted_answers": [
      "bilgi edinme işlevini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t02-q3",
    "note_id": 3844706158,
    "course": "Vatandaşlık",
    "topic": "Meclis araştırmasında bilgi toplama",
    "accepted_answers": [
      "doğrudan mahkûm olması"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t02-q4",
    "note_id": 3895039015,
    "course": "Vatandaşlık",
    "topic": "Meclis soruşturmasında cezai sorumluluk",
    "accepted_answers": [
      "Meclis soruşturması"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t02-q5",
    "note_id": 3878261396,
    "course": "Vatandaşlık",
    "topic": "Meclis soruşturmasında cezai sorumluluk",
    "accepted_answers": [
      "Anayasa Mahkemesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t03-q1",
    "note_id": 2287092673,
    "course": "Vatandaşlık",
    "topic": "Sayıştayın dış denetim görevi",
    "accepted_answers": [
      "Sayıştaydır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t03-q2",
    "note_id": 2236759816,
    "course": "Vatandaşlık",
    "topic": "Sayıştayın dış denetim görevi",
    "accepted_answers": [
      "dış denetim"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t03-q3",
    "note_id": 2253537435,
    "course": "Vatandaşlık",
    "topic": "Sayıştayın dış denetim görevi",
    "accepted_answers": [
      "bütçesini bizzat harcama yetkisine"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t03-q4",
    "note_id": 2337425530,
    "course": "Vatandaşlık",
    "topic": "Kesin hesapta gerçekleşen bütçe",
    "accepted_answers": [
      "kesin hesaptır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t03-q5",
    "note_id": 2354203149,
    "course": "Vatandaşlık",
    "topic": "Kesin hesapta gerçekleşen bütçe",
    "accepted_answers": [
      "harcama yetkisi ile gerçekleşmenin"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t04-q1",
    "note_id": 1302070934,
    "course": "Vatandaşlık",
    "topic": "Kamu Denetçiliğinde tavsiye kararı",
    "accepted_answers": [
      "Kamu Denetçiliği Kurumudur"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t04-q2",
    "note_id": 1285293315,
    "course": "Vatandaşlık",
    "topic": "Kamu Denetçiliğinde tavsiye kararı",
    "accepted_answers": [
      "mahkemenin verdiği iptal kararıyla"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t04-q3",
    "note_id": 1268515696,
    "course": "Vatandaşlık",
    "topic": "Kamu Denetçiliğinde tavsiye kararı",
    "accepted_answers": [
      "uygulama sonucunun ayrıca takip edildiğini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t04-q4",
    "note_id": 1385959029,
    "course": "Vatandaşlık",
    "topic": "Kişisel veride aydınlatma ve açık rıza",
    "accepted_answers": [
      "aydınlatma yükümlülüğü"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-vatandaslik-t04-q5",
    "note_id": 1369181410,
    "course": "Vatandaşlık",
    "topic": "Kişisel veride aydınlatma ve açık rıza",
    "accepted_answers": [
      "ayrı ayrı yerine getirilmelidir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t01-q1",
    "note_id": 572519664,
    "course": "Müzecilik",
    "topic": "Gözenekli seramikte tuz kristalleşmesi",
    "accepted_answers": [
      "kristalleşmesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t01-q2",
    "note_id": 622852521,
    "course": "Müzecilik",
    "topic": "Gözenekli seramikte tuz kristalleşmesi",
    "accepted_answers": [
      "gözeneklerinin içinde tuz bulunmadığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t01-q3",
    "note_id": 606074902,
    "course": "Müzecilik",
    "topic": "Gözenekli seramikte tuz kristalleşmesi",
    "accepted_answers": [
      "özgün yüzeyi koruyan ve nedeni dikkate alan işlem seçmek"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t01-q4",
    "note_id": 656407759,
    "course": "Müzecilik",
    "topic": "Demirde aktif korozyon belirtileri",
    "accepted_answers": [
      "aktif korozyon"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t01-q5",
    "note_id": 639630140,
    "course": "Müzecilik",
    "topic": "Demirde aktif korozyon belirtileri",
    "accepted_answers": [
      "korozyon hızlarının kesinlikle aynı olduğunu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t02-q1",
    "note_id": 3470737651,
    "course": "Müzecilik",
    "topic": "Asetat filmde sirke sendromu",
    "accepted_answers": [
      "asetik asit"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t02-q2",
    "note_id": 3487515270,
    "course": "Müzecilik",
    "topic": "Asetat filmde sirke sendromu",
    "accepted_answers": [
      "kimyasal bozulmasını kendiliğinden durdurmaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t02-q3",
    "note_id": 3504292889,
    "course": "Müzecilik",
    "topic": "Asetat filmde sirke sendromu",
    "accepted_answers": [
      "taşıyıcı malzemenin durumu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t02-q4",
    "note_id": 3521070508,
    "course": "Müzecilik",
    "topic": "Selüloz nitratın malzeme riski",
    "accepted_answers": [
      "yüksek yanıcılığıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t02-q5",
    "note_id": 3537848127,
    "course": "Müzecilik",
    "topic": "Selüloz nitratın malzeme riski",
    "accepted_answers": [
      "kesinlikle selüloz nitrat olduğunu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t03-q1",
    "note_id": 199115362,
    "course": "Müzecilik",
    "topic": "Röntgen görüntüsünde üst üste binen yapı",
    "accepted_answers": [
      "ışını soğurma özelliği ve kalınlığı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t03-q2",
    "note_id": 182337743,
    "course": "Müzecilik",
    "topic": "Röntgen görüntüsünde üst üste binen yapı",
    "accepted_answers": [
      "üst üste binebilir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t03-q3",
    "note_id": 165560124,
    "course": "Müzecilik",
    "topic": "Röntgen görüntüsünde üst üste binen yapı",
    "accepted_answers": [
      "taşıyıcı yapıyı da kaydedebildiğini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t03-q4",
    "note_id": 148782505,
    "course": "Müzecilik",
    "topic": "Kızılötesinde hazırlık çizgisi",
    "accepted_answers": [
      "kızılötesi reflektografi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t03-q5",
    "note_id": 132004886,
    "course": "Müzecilik",
    "topic": "Kızılötesinde hazırlık çizgisi",
    "accepted_answers": [
      "hiç hazırlık çizimi yapmadığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t04-q1",
    "note_id": 3097333349,
    "course": "Müzecilik",
    "topic": "Sergi metninde anlaşılır dil",
    "accepted_answers": [
      "anlaşılabilirliğini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t04-q2",
    "note_id": 3047000492,
    "course": "Müzecilik",
    "topic": "Sergi metninde anlaşılır dil",
    "accepted_answers": [
      "anlaşılır olduğunu garanti etmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t04-q3",
    "note_id": 3063778111,
    "course": "Müzecilik",
    "topic": "Sergi metninde anlaşılır dil",
    "accepted_answers": [
      "metin ile nesne arasında bağ kurmasını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t04-q4",
    "note_id": 3013445254,
    "course": "Müzecilik",
    "topic": "Vitrinde görüş çizgisi ve yansıma",
    "accepted_answers": [
      "yerleşimin fiziksel erişimi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-muzecilik-t04-q5",
    "note_id": 3030222873,
    "course": "Müzecilik",
    "topic": "Vitrinde görüş çizgisi ve yansıma",
    "accepted_answers": [
      "sorunu mutlaka çözmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t01-q1",
    "note_id": 2622133008,
    "course": "Edebiyat",
    "topic": "Hece ölçüsünde sayı eşitliği",
    "accepted_answers": [
      "hece sayısıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t01-q2",
    "note_id": 2672465865,
    "course": "Edebiyat",
    "topic": "Hece ölçüsünde sayı eşitliği",
    "accepted_answers": [
      "sekizdir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t01-q3",
    "note_id": 2655688246,
    "course": "Edebiyat",
    "topic": "Hece ölçüsünde sayı eşitliği",
    "accepted_answers": [
      "aynı hece sayısına sahip olduklarını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t01-q4",
    "note_id": 2706021103,
    "course": "Edebiyat",
    "topic": "Aruzda açık ve kapalı hece düzeni",
    "accepted_answers": [
      "açık ve kapalı hecelerin"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t01-q5",
    "note_id": 2689243484,
    "course": "Edebiyat",
    "topic": "Aruzda açık ve kapalı hece düzeni",
    "accepted_answers": [
      "aynı kalıpta olduklarını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t02-q1",
    "note_id": 3372815763,
    "course": "Edebiyat",
    "topic": "Mesnevide beyitler arası uyak düzeni",
    "accepted_answers": [
      "aa bb cc"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t02-q2",
    "note_id": 3389593382,
    "course": "Edebiyat",
    "topic": "Mesnevide beyitler arası uyak düzeni",
    "accepted_answers": [
      "uzun olay anlatımını kolaylaştıran"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t02-q3",
    "note_id": 3406371001,
    "course": "Edebiyat",
    "topic": "Mesnevide beyitler arası uyak düzeni",
    "accepted_answers": [
      "uyak ilişkisi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t02-q4",
    "note_id": 3423148620,
    "course": "Edebiyat",
    "topic": "Koşmanın dörtlük ve hece yapısı",
    "accepted_answers": [
      "dörtlüktür"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t02-q5",
    "note_id": 3439926239,
    "course": "Edebiyat",
    "topic": "Koşmanın dörtlük ve hece yapısı",
    "accepted_answers": [
      "nazım biçimi ile nazım türünün"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t03-q1",
    "note_id": 355050498,
    "course": "Edebiyat",
    "topic": "Redifte görev ve anlam eşitliği",
    "accepted_answers": [
      "redif"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t03-q2",
    "note_id": 338272879,
    "course": "Edebiyat",
    "topic": "Redifte görev ve anlam eşitliği",
    "accepted_answers": [
      "redif oldukları söylenemez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t03-q3",
    "note_id": 321495260,
    "course": "Edebiyat",
    "topic": "Redifte görev ve anlam eşitliği",
    "accepted_answers": [
      "redifi uyak seslerine katmamak"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t03-q4",
    "note_id": 304717641,
    "course": "Edebiyat",
    "topic": "Uyakta ses benzerliğinin kapsamı",
    "accepted_answers": [
      "tam uyak"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t03-q5",
    "note_id": 287940022,
    "course": "Edebiyat",
    "topic": "Uyakta ses benzerliğinin kapsamı",
    "accepted_answers": [
      "uyak düzeni ve uyak türü"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t04-q1",
    "note_id": 1105733253,
    "course": "Edebiyat",
    "topic": "Telmihte ortak kültürel gönderme",
    "accepted_answers": [
      "telmih"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t04-q2",
    "note_id": 1055400396,
    "course": "Edebiyat",
    "topic": "Telmihte ortak kültürel gönderme",
    "accepted_answers": [
      "kültürel anlatının çağrışımından"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t04-q3",
    "note_id": 1072178015,
    "course": "Edebiyat",
    "topic": "Telmihte ortak kültürel gönderme",
    "accepted_answers": [
      "telmih yapıldığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t04-q4",
    "note_id": 1021845158,
    "course": "Edebiyat",
    "topic": "Tevriyede yakın ve uzak anlam",
    "accepted_answers": [
      "uzak anlamı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-edebiyat-t04-q5",
    "note_id": 1038622777,
    "course": "Edebiyat",
    "topic": "Tevriyede yakın ve uzak anlam",
    "accepted_answers": [
      "tek başına tevriye için yeterli değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t01-q1",
    "note_id": 8469645,
    "course": "Psikoloji",
    "topic": "Şekil ve zemin ayrımı",
    "accepted_answers": [
      "şekil ve zemin ayrımıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t01-q2",
    "note_id": 4253104084,
    "course": "Psikoloji",
    "topic": "Şekil ve zemin ayrımı",
    "accepted_answers": [
      "algısal örgütlenmenin"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t01-q3",
    "note_id": 4269881703,
    "course": "Psikoloji",
    "topic": "Şekil ve zemin ayrımı",
    "accepted_answers": [
      "şekil-zemin örgütlenmesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t01-q4",
    "note_id": 4219548846,
    "course": "Psikoloji",
    "topic": "Algısal tamamlamada kapanma",
    "accepted_answers": [
      "kapanma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t01-q5",
    "note_id": 4236326465,
    "course": "Psikoloji",
    "topic": "Algısal tamamlamada kapanma",
    "accepted_answers": [
      "boşlukların fiziksel olarak doldurulduğunu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t02-q1",
    "note_id": 663816486,
    "course": "Psikoloji",
    "topic": "REM uykusunda etkinlik örüntüsü",
    "accepted_answers": [
      "REM"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t02-q2",
    "note_id": 647038867,
    "course": "Psikoloji",
    "topic": "REM uykusunda etkinlik örüntüsü",
    "accepted_answers": [
      "hiç REM uykusu yaşamadığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t02-q3",
    "note_id": 630261248,
    "course": "Psikoloji",
    "topic": "REM uykusunda etkinlik örüntüsü",
    "accepted_answers": [
      "uyku evresini kesin belirlemenin"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t02-q4",
    "note_id": 747704581,
    "course": "Psikoloji",
    "topic": "NREM evrelerinde derin uyku",
    "accepted_answers": [
      "üçüncü evredir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t02-q5",
    "note_id": 730926962,
    "course": "Psikoloji",
    "topic": "NREM evrelerinde derin uyku",
    "accepted_answers": [
      "tek ve değişmez derinlik düzeyi olmadığı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t03-q1",
    "note_id": 1129365687,
    "course": "Psikoloji",
    "topic": "Temel yükleme hatasında durumun payı",
    "accepted_answers": [
      "temel yükleme hatası"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t03-q2",
    "note_id": 1146143306,
    "course": "Psikoloji",
    "topic": "Temel yükleme hatasında durumun payı",
    "accepted_answers": [
      "durumsal etkiyi küçümseyen"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t03-q3",
    "note_id": 1162920925,
    "course": "Psikoloji",
    "topic": "Temel yükleme hatasında durumun payı",
    "accepted_answers": [
      "kişiliğin hiçbir etkisi olmadığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t03-q4",
    "note_id": 1045477592,
    "course": "Psikoloji",
    "topic": "Kendine hizmet eden yüklemede başarı",
    "accepted_answers": [
      "kendine hizmet eden yükleme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t03-q5",
    "note_id": 1062255211,
    "course": "Psikoloji",
    "topic": "Kendine hizmet eden yüklemede başarı",
    "accepted_answers": [
      "her dışsal açıklamanın kendine hizmet eden yanlılık sayılamayacağını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t04-q1",
    "note_id": 78573720,
    "course": "Psikoloji",
    "topic": "Grup düşünmesinde eleştirinin bastırılması",
    "accepted_answers": [
      "grup düşünmesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t04-q2",
    "note_id": 128906577,
    "course": "Psikoloji",
    "topic": "Grup düşünmesinde eleştirinin bastırılması",
    "accepted_answers": [
      "bağımsız olarak aynı sonuca ulaştığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t04-q3",
    "note_id": 112128958,
    "course": "Psikoloji",
    "topic": "Grup düşünmesinde eleştirinin bastırılması",
    "accepted_answers": [
      "eleştirel değerlendirmeye alan açan"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t04-q4",
    "note_id": 162461815,
    "course": "Psikoloji",
    "topic": "Grup kutuplaşmasında başlangıç yönü",
    "accepted_answers": [
      "grup kutuplaşmasına"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-psikoloji-t04-q5",
    "note_id": 145684196,
    "course": "Psikoloji",
    "topic": "Grup kutuplaşmasında başlangıç yönü",
    "accepted_answers": [
      "tartışma öncesi ve sonrası eğilimleri"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t01-q1",
    "note_id": 4005968670,
    "course": "Sanat",
    "topic": "Aquatintte ton oluşturan yüzey",
    "accepted_answers": [
      "ton alanları"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t01-q2",
    "note_id": 3989191051,
    "course": "Sanat",
    "topic": "Aquatintte ton oluşturan yüzey",
    "accepted_answers": [
      "gerçekten suluboyayla yapıldığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t01-q3",
    "note_id": 3972413432,
    "course": "Sanat",
    "topic": "Aquatintte ton oluşturan yüzey",
    "accepted_answers": [
      "aynı eserde birleşebildiğini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t01-q4",
    "note_id": 4089856765,
    "course": "Sanat",
    "topic": "Mezzotintte koyudan açığa çalışma",
    "accepted_answers": [
      "daha açık alan"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t01-q5",
    "note_id": 4073079146,
    "course": "Sanat",
    "topic": "Mezzotintte koyudan açığa çalışma",
    "accepted_answers": [
      "mürekkep tutma kapasitesini azaltmakla"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t02-q1",
    "note_id": 1155265189,
    "course": "Sanat",
    "topic": "Siyanotipte ışığa duyarlı yüzey",
    "accepted_answers": [
      "Siyanotip"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t02-q2",
    "note_id": 1104932332,
    "course": "Sanat",
    "topic": "Siyanotipte ışığa duyarlı yüzey",
    "accepted_answers": [
      "ışığın engellenmesiyle"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t02-q3",
    "note_id": 1121709951,
    "course": "Sanat",
    "topic": "Siyanotipte ışığa duyarlı yüzey",
    "accepted_answers": [
      "süreç adı ile görüntü oluşturma yöntemi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t02-q4",
    "note_id": 1071377094,
    "course": "Sanat",
    "topic": "Fotogramda kamerasız görüntü",
    "accepted_answers": [
      "fotogram"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t02-q5",
    "note_id": 1088154713,
    "course": "Sanat",
    "topic": "Fotogramda kamerasız görüntü",
    "accepted_answers": [
      "ışık geçirgenliğinin"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t03-q1",
    "note_id": 1737655628,
    "course": "Sanat",
    "topic": "Batikte balmumuyla boyaya direnç",
    "accepted_answers": [
      "boyaya karşı direnç"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t03-q2",
    "note_id": 1787988485,
    "course": "Sanat",
    "topic": "Batikte balmumuyla boyaya direnç",
    "accepted_answers": [
      "farklı renkte kalmasını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t03-q3",
    "note_id": 1771210866,
    "course": "Sanat",
    "topic": "Batikte balmumuyla boyaya direnç",
    "accepted_answers": [
      "kültürel bağlam"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t03-q4",
    "note_id": 1687322771,
    "course": "Sanat",
    "topic": "Tapestride atkıyla kurulan desen",
    "accepted_answers": [
      "atkı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t03-q5",
    "note_id": 1670545152,
    "course": "Sanat",
    "topic": "Tapestride atkıyla kurulan desen",
    "accepted_answers": [
      "kesintili atkı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t04-q1",
    "note_id": 1487092787,
    "course": "Sanat",
    "topic": "Grisaille resimde tek renk tonları",
    "accepted_answers": [
      "grisaille"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t04-q2",
    "note_id": 1503870406,
    "course": "Sanat",
    "topic": "Grisaille resimde tek renk tonları",
    "accepted_answers": [
      "açık ve koyu değer ilişkileriyle"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t04-q3",
    "note_id": 1520648025,
    "course": "Sanat",
    "topic": "Grisaille resimde tek renk tonları",
    "accepted_answers": [
      "mutlaka fotoğraf olduğu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t04-q4",
    "note_id": 1537425644,
    "course": "Sanat",
    "topic": "Seramik sgraffitoda alt rengin açılması",
    "accepted_answers": [
      "alt bünyeyi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-sanat-t04-q5",
    "note_id": 1554203263,
    "course": "Sanat",
    "topic": "Seramik sgraffitoda alt rengin açılması",
    "accepted_answers": [
      "üretim bezemesiyle sonradan oluşmuş hasar"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t01-q1",
    "note_id": 9045101,
    "course": "Felsefe",
    "topic": "Aristoteles’te dört neden",
    "accepted_answers": [
      "maddi neden"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t01-q2",
    "note_id": 4253679540,
    "course": "Felsefe",
    "topic": "Aristoteles’te dört neden",
    "accepted_answers": [
      "ereksel neden"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t01-q3",
    "note_id": 4270457159,
    "course": "Felsefe",
    "topic": "Aristoteles’te dört neden",
    "accepted_answers": [
      "fail neden ve maddi neden"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t01-q4",
    "note_id": 4220124302,
    "course": "Felsefe",
    "topic": "Aristoteles’te olanak ve edim",
    "accepted_answers": [
      "olanak ve edim"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t01-q5",
    "note_id": 4236901921,
    "course": "Felsefe",
    "topic": "Aristoteles’te olanak ve edim",
    "accepted_answers": [
      "mutlaka filizleneceğini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t02-q1",
    "note_id": 3024104326,
    "course": "Felsefe",
    "topic": "Epiktetos’ta denetim ayrımı",
    "accepted_answers": [
      "kendi yargı ve seçimleri"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t02-q2",
    "note_id": 3007326707,
    "course": "Felsefe",
    "topic": "Epiktetos’ta denetim ayrımı",
    "accepted_answers": [
      "aynı denetim düzeyinde olmadığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t02-q3",
    "note_id": 2990549088,
    "course": "Felsefe",
    "topic": "Epiktetos’ta denetim ayrımı",
    "accepted_answers": [
      "nasıl davranacağını önemsemediği"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t02-q4",
    "note_id": 3107992421,
    "course": "Felsefe",
    "topic": "Epikür’de haz ve ölçülü seçim",
    "accepted_answers": [
      "sonuçları tartan seçimin"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t02-q5",
    "note_id": 3091214802,
    "course": "Felsefe",
    "topic": "Epikür’de haz ve ölçülü seçim",
    "accepted_answers": [
      "anlık hazzı tek ölçüt saymadığını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t03-q1",
    "note_id": 3489653527,
    "course": "Felsefe",
    "topic": "Analitik ve sentetik yargı ayrımı",
    "accepted_answers": [
      "analitik yargı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t03-q2",
    "note_id": 3506431146,
    "course": "Felsefe",
    "topic": "Analitik ve sentetik yargı ayrımı",
    "accepted_answers": [
      "kavramını açımladığı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t03-q3",
    "note_id": 3523208765,
    "course": "Felsefe",
    "topic": "Analitik ve sentetik yargı ayrımı",
    "accepted_answers": [
      "sentetik yargı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t03-q4",
    "note_id": 3405765432,
    "course": "Felsefe",
    "topic": "A priori ve a posteriori gerekçelendirme",
    "accepted_answers": [
      "a posteriori"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t03-q5",
    "note_id": 3422543051,
    "course": "Felsefe",
    "topic": "A priori ve a posteriori gerekçelendirme",
    "accepted_answers": [
      "yargının gerekçesinin deneyime dayanıp dayanmadığıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t04-q1",
    "note_id": 79149176,
    "course": "Felsefe",
    "topic": "Wittgenstein’da dil oyunları",
    "accepted_answers": [
      "kullanım içindeki işlevine"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t04-q2",
    "note_id": 129482033,
    "course": "Felsefe",
    "topic": "Wittgenstein’da dil oyunları",
    "accepted_answers": [
      "bağlamın önemini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t04-q3",
    "note_id": 112704414,
    "course": "Felsefe",
    "topic": "Wittgenstein’da dil oyunları",
    "accepted_answers": [
      "yalnız eğlence amacı taşıdığı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t04-q4",
    "note_id": 163037271,
    "course": "Felsefe",
    "topic": "Hermeneutikte parça ve bütün ilişkisi",
    "accepted_answers": [
      "hermeneutik döngü"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-felsefe-t04-q5",
    "note_id": 146259652,
    "course": "Felsefe",
    "topic": "Hermeneutikte parça ve bütün ilişkisi",
    "accepted_answers": [
      "yorumun gözden geçirilebilir olduğunu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t01-q1",
    "note_id": 1672468365,
    "course": "İngilizce",
    "topic": "Dolaylı anlatımda zaman geriye kaydırma",
    "accepted_answers": [
      "was"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t01-q2",
    "note_id": 1622135508,
    "course": "İngilizce",
    "topic": "Dolaylı anlatımda zaman geriye kaydırma",
    "accepted_answers": [
      "had"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t01-q3",
    "note_id": 1638913127,
    "course": "İngilizce",
    "topic": "Dolaylı anlatımda zaman geriye kaydırma",
    "accepted_answers": [
      "would"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t01-q4",
    "note_id": 1588580270,
    "course": "İngilizce",
    "topic": "Dolaylı sorularda sözcük sırası",
    "accepted_answers": [
      "the studio was"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t01-q5",
    "note_id": 1605357889,
    "course": "İngilizce",
    "topic": "Dolaylı sorularda sözcük sırası",
    "accepted_answers": [
      "whether I had locked"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t02-q1",
    "note_id": 2327815206,
    "course": "İngilizce",
    "topic": "Wish ile şimdiki duruma aykırı dilek",
    "accepted_answers": [
      "knew"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t02-q2",
    "note_id": 2311037587,
    "course": "İngilizce",
    "topic": "Wish ile şimdiki duruma aykırı dilek",
    "accepted_answers": [
      "could"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t02-q3",
    "note_id": 2294259968,
    "course": "İngilizce",
    "topic": "Wish ile şimdiki duruma aykırı dilek",
    "accepted_answers": [
      "were"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t02-q4",
    "note_id": 2411703301,
    "course": "İngilizce",
    "topic": "Wish ile geçmiş seçime pişmanlık",
    "accepted_answers": [
      "had checked"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t02-q5",
    "note_id": 2394925682,
    "course": "İngilizce",
    "topic": "Wish ile geçmiş seçime pişmanlık",
    "accepted_answers": [
      "had not deleted"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t03-q1",
    "note_id": 2793364407,
    "course": "İngilizce",
    "topic": "Stop sonrasında eylem ve amaç ayrımı",
    "accepted_answers": [
      "talking"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t03-q2",
    "note_id": 2810142026,
    "course": "İngilizce",
    "topic": "Stop sonrasında eylem ve amaç ayrımı",
    "accepted_answers": [
      "to drink"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t03-q3",
    "note_id": 2826919645,
    "course": "İngilizce",
    "topic": "Stop sonrasında eylem ve amaç ayrımı",
    "accepted_answers": [
      "the purpose of stopping"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t03-q4",
    "note_id": 2709476312,
    "course": "İngilizce",
    "topic": "Regret sonrasında pişmanlık ve bildirim",
    "accepted_answers": [
      "sharing"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t03-q5",
    "note_id": 2726253931,
    "course": "İngilizce",
    "topic": "Regret sonrasında pişmanlık ve bildirim",
    "accepted_answers": [
      "to inform"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t04-q1",
    "note_id": 1742572440,
    "course": "İngilizce",
    "topic": "So ve such ile derece ve sonuç",
    "accepted_answers": [
      "so"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t04-q2",
    "note_id": 1792905297,
    "course": "İngilizce",
    "topic": "So ve such ile derece ve sonuç",
    "accepted_answers": [
      "such"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t04-q3",
    "note_id": 1776127678,
    "course": "İngilizce",
    "topic": "So ve such ile derece ve sonuç",
    "accepted_answers": [
      "so"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t04-q4",
    "note_id": 1826460535,
    "course": "İngilizce",
    "topic": "Enough yerleşimi ve too ile aşırılık",
    "accepted_answers": [
      "enough"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v57-ingilizce-t04-q5",
    "note_id": 1809682916,
    "course": "İngilizce",
    "topic": "Enough yerleşimi ve too ile aşırılık",
    "accepted_answers": [
      "not wide enough"
    ],
    "answer_language": "en",
    "answer_policy": {}
  }
]$v57_questions$::jsonb;
 ldata jsonb:=$v57_lessons$[
  {
    "lesson_id": "tarih-v57-tarih-01-v57-tarih-t01-q1",
    "test_id": "lesson:tarih-v57-tarih-01-v57-tarih-t01-q1",
    "course": "Tarih",
    "unit_id": "tarih-v57-tarih-01",
    "unit_title": "İltizamda tahsil sorumluluğu / Malikânede süre ve peşin ödeme",
    "title": "İltizamda tahsil sorumluluğu / Malikânede süre ve peşin ödeme",
    "ordinal": 16,
    "fact_keys": [
      "v57-tarih-t01-q1",
      "v57-tarih-t01-q2",
      "v57-tarih-t01-q3",
      "v57-tarih-t01-q4",
      "v57-tarih-t01-q5"
    ]
  },
  {
    "lesson_id": "tarih-v57-tarih-02-v57-tarih-t02-q1",
    "test_id": "lesson:tarih-v57-tarih-02-v57-tarih-t02-q1",
    "course": "Tarih",
    "unit_id": "tarih-v57-tarih-02",
    "unit_title": "Baltalimanı ticaret düzenlemesi / Düyun-u Umumiye ve gelir tahsisi",
    "title": "Baltalimanı ticaret düzenlemesi / Düyun-u Umumiye ve gelir tahsisi",
    "ordinal": 17,
    "fact_keys": [
      "v57-tarih-t02-q1",
      "v57-tarih-t02-q2",
      "v57-tarih-t02-q3",
      "v57-tarih-t02-q4",
      "v57-tarih-t02-q5"
    ]
  },
  {
    "lesson_id": "tarih-v57-tarih-03-v57-tarih-t03-q1",
    "test_id": "lesson:tarih-v57-tarih-03-v57-tarih-t03-q1",
    "course": "Tarih",
    "unit_id": "tarih-v57-tarih-03",
    "unit_title": "Wilson İlkelerinde açık diplomasi / Milletler Cemiyeti ve ABD üyeliği",
    "title": "Wilson İlkelerinde açık diplomasi / Milletler Cemiyeti ve ABD üyeliği",
    "ordinal": 18,
    "fact_keys": [
      "v57-tarih-t03-q1",
      "v57-tarih-t03-q2",
      "v57-tarih-t03-q3",
      "v57-tarih-t03-q4",
      "v57-tarih-t03-q5"
    ]
  },
  {
    "lesson_id": "tarih-v57-tarih-04-v57-tarih-t04-q1",
    "test_id": "lesson:tarih-v57-tarih-04-v57-tarih-t04-q1",
    "course": "Tarih",
    "unit_id": "tarih-v57-tarih-04",
    "unit_title": "1926 Medeni Kanunu ve aile hukuku / Kadınların milletvekili seçimlerine katılması",
    "title": "1926 Medeni Kanunu ve aile hukuku / Kadınların milletvekili seçimlerine katılması",
    "ordinal": 19,
    "fact_keys": [
      "v57-tarih-t04-q1",
      "v57-tarih-t04-q2",
      "v57-tarih-t04-q3",
      "v57-tarih-t04-q4",
      "v57-tarih-t04-q5"
    ]
  },
  {
    "lesson_id": "cografya-v57-cografya-01-v57-cografya-t01-q1",
    "test_id": "lesson:cografya-v57-cografya-01-v57-cografya-t01-q1",
    "course": "Coğrafya",
    "unit_id": "cografya-v57-cografya-01",
    "unit_title": "Sıcaklık terselmesinde düşey profil / Kentsel ısı adasında yüzey özellikleri",
    "title": "Sıcaklık terselmesinde düşey profil / Kentsel ısı adasında yüzey özellikleri",
    "ordinal": 16,
    "fact_keys": [
      "v57-cografya-t01-q1",
      "v57-cografya-t01-q2",
      "v57-cografya-t01-q3",
      "v57-cografya-t01-q4",
      "v57-cografya-t01-q5"
    ]
  },
  {
    "lesson_id": "cografya-v57-cografya-02-v57-cografya-t02-q1",
    "test_id": "lesson:cografya-v57-cografya-02-v57-cografya-t02-q1",
    "course": "Coğrafya",
    "unit_id": "cografya-v57-cografya-02",
    "unit_title": "El Niño ve alize zayıflaması / Kıyısal yükselim ve besin taşınması",
    "title": "El Niño ve alize zayıflaması / Kıyısal yükselim ve besin taşınması",
    "ordinal": 17,
    "fact_keys": [
      "v57-cografya-t02-q1",
      "v57-cografya-t02-q2",
      "v57-cografya-t02-q3",
      "v57-cografya-t02-q4",
      "v57-cografya-t02-q5"
    ]
  },
  {
    "lesson_id": "cografya-v57-cografya-03-v57-cografya-t03-q1",
    "test_id": "lesson:cografya-v57-cografya-03-v57-cografya-t03-q1",
    "course": "Coğrafya",
    "unit_id": "cografya-v57-cografya-03",
    "unit_title": "Toprak profilinde horizonlar / Toprak dokusunda tane oranları",
    "title": "Toprak profilinde horizonlar / Toprak dokusunda tane oranları",
    "ordinal": 18,
    "fact_keys": [
      "v57-cografya-t03-q1",
      "v57-cografya-t03-q2",
      "v57-cografya-t03-q3",
      "v57-cografya-t03-q4",
      "v57-cografya-t03-q5"
    ]
  },
  {
    "lesson_id": "cografya-v57-cografya-04-v57-cografya-t04-q1",
    "test_id": "lesson:cografya-v57-cografya-04-v57-cografya-t04-q1",
    "course": "Coğrafya",
    "unit_id": "cografya-v57-cografya-04",
    "unit_title": "Uzaktan algılamada mekânsal çözünürlük / Coğrafi veride raster ve vektör",
    "title": "Uzaktan algılamada mekânsal çözünürlük / Coğrafi veride raster ve vektör",
    "ordinal": 19,
    "fact_keys": [
      "v57-cografya-t04-q1",
      "v57-cografya-t04-q2",
      "v57-cografya-t04-q3",
      "v57-cografya-t04-q4",
      "v57-cografya-t04-q5"
    ]
  },
  {
    "lesson_id": "vatandaslik-v57-vatandaslik-01-v57-vatandaslik-t01-q1",
    "test_id": "lesson:vatandaslik-v57-vatandaslik-01-v57-vatandaslik-t01-q1",
    "course": "Vatandaşlık",
    "unit_id": "vatandaslik-v57-vatandaslik-01",
    "unit_title": "Yazılı sorunun muhatabı ve işlevi / Genel görüşmenin konusu ve sonucu",
    "title": "Yazılı sorunun muhatabı ve işlevi / Genel görüşmenin konusu ve sonucu",
    "ordinal": 14,
    "fact_keys": [
      "v57-vatandaslik-t01-q1",
      "v57-vatandaslik-t01-q2",
      "v57-vatandaslik-t01-q3",
      "v57-vatandaslik-t01-q4",
      "v57-vatandaslik-t01-q5"
    ]
  },
  {
    "lesson_id": "vatandaslik-v57-vatandaslik-02-v57-vatandaslik-t02-q1",
    "test_id": "lesson:vatandaslik-v57-vatandaslik-02-v57-vatandaslik-t02-q1",
    "course": "Vatandaşlık",
    "unit_id": "vatandaslik-v57-vatandaslik-02",
    "unit_title": "Meclis araştırmasında bilgi toplama / Meclis soruşturmasında cezai sorumluluk",
    "title": "Meclis araştırmasında bilgi toplama / Meclis soruşturmasında cezai sorumluluk",
    "ordinal": 15,
    "fact_keys": [
      "v57-vatandaslik-t02-q1",
      "v57-vatandaslik-t02-q2",
      "v57-vatandaslik-t02-q3",
      "v57-vatandaslik-t02-q4",
      "v57-vatandaslik-t02-q5"
    ]
  },
  {
    "lesson_id": "vatandaslik-v57-vatandaslik-03-v57-vatandaslik-t03-q1",
    "test_id": "lesson:vatandaslik-v57-vatandaslik-03-v57-vatandaslik-t03-q1",
    "course": "Vatandaşlık",
    "unit_id": "vatandaslik-v57-vatandaslik-03",
    "unit_title": "Sayıştayın dış denetim görevi / Kesin hesapta gerçekleşen bütçe",
    "title": "Sayıştayın dış denetim görevi / Kesin hesapta gerçekleşen bütçe",
    "ordinal": 16,
    "fact_keys": [
      "v57-vatandaslik-t03-q1",
      "v57-vatandaslik-t03-q2",
      "v57-vatandaslik-t03-q3",
      "v57-vatandaslik-t03-q4",
      "v57-vatandaslik-t03-q5"
    ]
  },
  {
    "lesson_id": "vatandaslik-v57-vatandaslik-04-v57-vatandaslik-t04-q1",
    "test_id": "lesson:vatandaslik-v57-vatandaslik-04-v57-vatandaslik-t04-q1",
    "course": "Vatandaşlık",
    "unit_id": "vatandaslik-v57-vatandaslik-04",
    "unit_title": "Kamu Denetçiliğinde tavsiye kararı / Kişisel veride aydınlatma ve açık rıza",
    "title": "Kamu Denetçiliğinde tavsiye kararı / Kişisel veride aydınlatma ve açık rıza",
    "ordinal": 17,
    "fact_keys": [
      "v57-vatandaslik-t04-q1",
      "v57-vatandaslik-t04-q2",
      "v57-vatandaslik-t04-q3",
      "v57-vatandaslik-t04-q4",
      "v57-vatandaslik-t04-q5"
    ]
  },
  {
    "lesson_id": "muzecilik-v57-muzecilik-01-v57-muzecilik-t01-q1",
    "test_id": "lesson:muzecilik-v57-muzecilik-01-v57-muzecilik-t01-q1",
    "course": "Müzecilik",
    "unit_id": "muzecilik-v57-muzecilik-01",
    "unit_title": "Gözenekli seramikte tuz kristalleşmesi / Demirde aktif korozyon belirtileri",
    "title": "Gözenekli seramikte tuz kristalleşmesi / Demirde aktif korozyon belirtileri",
    "ordinal": 14,
    "fact_keys": [
      "v57-muzecilik-t01-q1",
      "v57-muzecilik-t01-q2",
      "v57-muzecilik-t01-q3",
      "v57-muzecilik-t01-q4",
      "v57-muzecilik-t01-q5"
    ]
  },
  {
    "lesson_id": "muzecilik-v57-muzecilik-02-v57-muzecilik-t02-q1",
    "test_id": "lesson:muzecilik-v57-muzecilik-02-v57-muzecilik-t02-q1",
    "course": "Müzecilik",
    "unit_id": "muzecilik-v57-muzecilik-02",
    "unit_title": "Asetat filmde sirke sendromu / Selüloz nitratın malzeme riski",
    "title": "Asetat filmde sirke sendromu / Selüloz nitratın malzeme riski",
    "ordinal": 15,
    "fact_keys": [
      "v57-muzecilik-t02-q1",
      "v57-muzecilik-t02-q2",
      "v57-muzecilik-t02-q3",
      "v57-muzecilik-t02-q4",
      "v57-muzecilik-t02-q5"
    ]
  },
  {
    "lesson_id": "muzecilik-v57-muzecilik-03-v57-muzecilik-t03-q1",
    "test_id": "lesson:muzecilik-v57-muzecilik-03-v57-muzecilik-t03-q1",
    "course": "Müzecilik",
    "unit_id": "muzecilik-v57-muzecilik-03",
    "unit_title": "Röntgen görüntüsünde üst üste binen yapı / Kızılötesinde hazırlık çizgisi",
    "title": "Röntgen görüntüsünde üst üste binen yapı / Kızılötesinde hazırlık çizgisi",
    "ordinal": 16,
    "fact_keys": [
      "v57-muzecilik-t03-q1",
      "v57-muzecilik-t03-q2",
      "v57-muzecilik-t03-q3",
      "v57-muzecilik-t03-q4",
      "v57-muzecilik-t03-q5"
    ]
  },
  {
    "lesson_id": "muzecilik-v57-muzecilik-04-v57-muzecilik-t04-q1",
    "test_id": "lesson:muzecilik-v57-muzecilik-04-v57-muzecilik-t04-q1",
    "course": "Müzecilik",
    "unit_id": "muzecilik-v57-muzecilik-04",
    "unit_title": "Sergi metninde anlaşılır dil / Vitrinde görüş çizgisi ve yansıma",
    "title": "Sergi metninde anlaşılır dil / Vitrinde görüş çizgisi ve yansıma",
    "ordinal": 17,
    "fact_keys": [
      "v57-muzecilik-t04-q1",
      "v57-muzecilik-t04-q2",
      "v57-muzecilik-t04-q3",
      "v57-muzecilik-t04-q4",
      "v57-muzecilik-t04-q5"
    ]
  },
  {
    "lesson_id": "edebiyat-v57-edebiyat-01-v57-edebiyat-t01-q1",
    "test_id": "lesson:edebiyat-v57-edebiyat-01-v57-edebiyat-t01-q1",
    "course": "Edebiyat",
    "unit_id": "edebiyat-v57-edebiyat-01",
    "unit_title": "Hece ölçüsünde sayı eşitliği / Aruzda açık ve kapalı hece düzeni",
    "title": "Hece ölçüsünde sayı eşitliği / Aruzda açık ve kapalı hece düzeni",
    "ordinal": 15,
    "fact_keys": [
      "v57-edebiyat-t01-q1",
      "v57-edebiyat-t01-q2",
      "v57-edebiyat-t01-q3",
      "v57-edebiyat-t01-q4",
      "v57-edebiyat-t01-q5"
    ]
  },
  {
    "lesson_id": "edebiyat-v57-edebiyat-02-v57-edebiyat-t02-q1",
    "test_id": "lesson:edebiyat-v57-edebiyat-02-v57-edebiyat-t02-q1",
    "course": "Edebiyat",
    "unit_id": "edebiyat-v57-edebiyat-02",
    "unit_title": "Mesnevide beyitler arası uyak düzeni / Koşmanın dörtlük ve hece yapısı",
    "title": "Mesnevide beyitler arası uyak düzeni / Koşmanın dörtlük ve hece yapısı",
    "ordinal": 16,
    "fact_keys": [
      "v57-edebiyat-t02-q1",
      "v57-edebiyat-t02-q2",
      "v57-edebiyat-t02-q3",
      "v57-edebiyat-t02-q4",
      "v57-edebiyat-t02-q5"
    ]
  },
  {
    "lesson_id": "edebiyat-v57-edebiyat-03-v57-edebiyat-t03-q1",
    "test_id": "lesson:edebiyat-v57-edebiyat-03-v57-edebiyat-t03-q1",
    "course": "Edebiyat",
    "unit_id": "edebiyat-v57-edebiyat-03",
    "unit_title": "Redifte görev ve anlam eşitliği / Uyakta ses benzerliğinin kapsamı",
    "title": "Redifte görev ve anlam eşitliği / Uyakta ses benzerliğinin kapsamı",
    "ordinal": 17,
    "fact_keys": [
      "v57-edebiyat-t03-q1",
      "v57-edebiyat-t03-q2",
      "v57-edebiyat-t03-q3",
      "v57-edebiyat-t03-q4",
      "v57-edebiyat-t03-q5"
    ]
  },
  {
    "lesson_id": "edebiyat-v57-edebiyat-04-v57-edebiyat-t04-q1",
    "test_id": "lesson:edebiyat-v57-edebiyat-04-v57-edebiyat-t04-q1",
    "course": "Edebiyat",
    "unit_id": "edebiyat-v57-edebiyat-04",
    "unit_title": "Telmihte ortak kültürel gönderme / Tevriyede yakın ve uzak anlam",
    "title": "Telmihte ortak kültürel gönderme / Tevriyede yakın ve uzak anlam",
    "ordinal": 18,
    "fact_keys": [
      "v57-edebiyat-t04-q1",
      "v57-edebiyat-t04-q2",
      "v57-edebiyat-t04-q3",
      "v57-edebiyat-t04-q4",
      "v57-edebiyat-t04-q5"
    ]
  },
  {
    "lesson_id": "psikoloji-v57-psikoloji-01-v57-psikoloji-t01-q1",
    "test_id": "lesson:psikoloji-v57-psikoloji-01-v57-psikoloji-t01-q1",
    "course": "Psikoloji",
    "unit_id": "psikoloji-v57-psikoloji-01",
    "unit_title": "Şekil ve zemin ayrımı / Algısal tamamlamada kapanma",
    "title": "Şekil ve zemin ayrımı / Algısal tamamlamada kapanma",
    "ordinal": 14,
    "fact_keys": [
      "v57-psikoloji-t01-q1",
      "v57-psikoloji-t01-q2",
      "v57-psikoloji-t01-q3",
      "v57-psikoloji-t01-q4",
      "v57-psikoloji-t01-q5"
    ]
  },
  {
    "lesson_id": "psikoloji-v57-psikoloji-02-v57-psikoloji-t02-q1",
    "test_id": "lesson:psikoloji-v57-psikoloji-02-v57-psikoloji-t02-q1",
    "course": "Psikoloji",
    "unit_id": "psikoloji-v57-psikoloji-02",
    "unit_title": "REM uykusunda etkinlik örüntüsü / NREM evrelerinde derin uyku",
    "title": "REM uykusunda etkinlik örüntüsü / NREM evrelerinde derin uyku",
    "ordinal": 15,
    "fact_keys": [
      "v57-psikoloji-t02-q1",
      "v57-psikoloji-t02-q2",
      "v57-psikoloji-t02-q3",
      "v57-psikoloji-t02-q4",
      "v57-psikoloji-t02-q5"
    ]
  },
  {
    "lesson_id": "psikoloji-v57-psikoloji-03-v57-psikoloji-t03-q1",
    "test_id": "lesson:psikoloji-v57-psikoloji-03-v57-psikoloji-t03-q1",
    "course": "Psikoloji",
    "unit_id": "psikoloji-v57-psikoloji-03",
    "unit_title": "Temel yükleme hatasında durumun payı / Kendine hizmet eden yüklemede başarı",
    "title": "Temel yükleme hatasında durumun payı / Kendine hizmet eden yüklemede başarı",
    "ordinal": 16,
    "fact_keys": [
      "v57-psikoloji-t03-q1",
      "v57-psikoloji-t03-q2",
      "v57-psikoloji-t03-q3",
      "v57-psikoloji-t03-q4",
      "v57-psikoloji-t03-q5"
    ]
  },
  {
    "lesson_id": "psikoloji-v57-psikoloji-04-v57-psikoloji-t04-q1",
    "test_id": "lesson:psikoloji-v57-psikoloji-04-v57-psikoloji-t04-q1",
    "course": "Psikoloji",
    "unit_id": "psikoloji-v57-psikoloji-04",
    "unit_title": "Grup düşünmesinde eleştirinin bastırılması / Grup kutuplaşmasında başlangıç yönü",
    "title": "Grup düşünmesinde eleştirinin bastırılması / Grup kutuplaşmasında başlangıç yönü",
    "ordinal": 17,
    "fact_keys": [
      "v57-psikoloji-t04-q1",
      "v57-psikoloji-t04-q2",
      "v57-psikoloji-t04-q3",
      "v57-psikoloji-t04-q4",
      "v57-psikoloji-t04-q5"
    ]
  },
  {
    "lesson_id": "astronomi-v57-astronomi-01-v57-astronomi-t01-q1",
    "test_id": "lesson:astronomi-v57-astronomi-01-v57-astronomi-t01-q1",
    "course": "Astronomi",
    "unit_id": "astronomi-v57-astronomi-01",
    "unit_title": "Gökyüzünde iki farklı zaman ölçüsü",
    "title": "Gökyüzünde iki farklı zaman ölçüsü",
    "ordinal": 14,
    "fact_keys": [
      "v57-astronomi-t01-q1",
      "v57-astronomi-t01-q2",
      "v57-astronomi-t01-q3",
      "v57-astronomi-t01-q4",
      "v57-astronomi-t01-q5"
    ]
  },
  {
    "lesson_id": "astronomi-v57-astronomi-02-v57-astronomi-t02-q1",
    "test_id": "lesson:astronomi-v57-astronomi-02-v57-astronomi-t02-q1",
    "course": "Astronomi",
    "unit_id": "astronomi-v57-astronomi-02",
    "unit_title": "Uzaklık merdiveninde değişen ışık",
    "title": "Uzaklık merdiveninde değişen ışık",
    "ordinal": 15,
    "fact_keys": [
      "v57-astronomi-t02-q1",
      "v57-astronomi-t02-q2",
      "v57-astronomi-t02-q3",
      "v57-astronomi-t02-q4",
      "v57-astronomi-t02-q5"
    ]
  },
  {
    "lesson_id": "astronomi-v57-astronomi-03-v57-astronomi-t03-q1",
    "test_id": "lesson:astronomi-v57-astronomi-03-v57-astronomi-t03-q1",
    "course": "Astronomi",
    "unit_id": "astronomi-v57-astronomi-03",
    "unit_title": "Kütleçekiminin ışık üzerindeki izi",
    "title": "Kütleçekiminin ışık üzerindeki izi",
    "ordinal": 16,
    "fact_keys": [
      "v57-astronomi-t03-q1",
      "v57-astronomi-t03-q2",
      "v57-astronomi-t03-q3",
      "v57-astronomi-t03-q4",
      "v57-astronomi-t03-q5"
    ]
  },
  {
    "lesson_id": "astronomi-v57-astronomi-04-v57-astronomi-t04-q1",
    "test_id": "lesson:astronomi-v57-astronomi-04-v57-astronomi-t04-q1",
    "course": "Astronomi",
    "unit_id": "astronomi-v57-astronomi-04",
    "unit_title": "Yıldız ömrü ve kümelerin saati",
    "title": "Yıldız ömrü ve kümelerin saati",
    "ordinal": 17,
    "fact_keys": [
      "v57-astronomi-t04-q1",
      "v57-astronomi-t04-q2",
      "v57-astronomi-t04-q3",
      "v57-astronomi-t04-q4",
      "v57-astronomi-t04-q5"
    ]
  },
  {
    "lesson_id": "biyoloji-v57-biyoloji-01-v57-biyoloji-t01-q1",
    "test_id": "lesson:biyoloji-v57-biyoloji-01-v57-biyoloji-t01-q1",
    "course": "Biyoloji",
    "unit_id": "biyoloji-v57-biyoloji-01",
    "unit_title": "Popülasyon genetiğinde model ve rastlantı",
    "title": "Popülasyon genetiğinde model ve rastlantı",
    "ordinal": 14,
    "fact_keys": [
      "v57-biyoloji-t01-q1",
      "v57-biyoloji-t01-q2",
      "v57-biyoloji-t01-q3",
      "v57-biyoloji-t01-q4",
      "v57-biyoloji-t01-q5"
    ]
  },
  {
    "lesson_id": "biyoloji-v57-biyoloji-02-v57-biyoloji-t02-q1",
    "test_id": "lesson:biyoloji-v57-biyoloji-02-v57-biyoloji-t02-q1",
    "course": "Biyoloji",
    "unit_id": "biyoloji-v57-biyoloji-02",
    "unit_title": "Topluluklarda yeniden kuruluş ve kaynak paylaşımı",
    "title": "Topluluklarda yeniden kuruluş ve kaynak paylaşımı",
    "ordinal": 15,
    "fact_keys": [
      "v57-biyoloji-t02-q1",
      "v57-biyoloji-t02-q2",
      "v57-biyoloji-t02-q3",
      "v57-biyoloji-t02-q4",
      "v57-biyoloji-t02-q5"
    ]
  },
  {
    "lesson_id": "biyoloji-v57-biyoloji-03-v57-biyoloji-t03-q1",
    "test_id": "lesson:biyoloji-v57-biyoloji-03-v57-biyoloji-t03-q1",
    "course": "Biyoloji",
    "unit_id": "biyoloji-v57-biyoloji-03",
    "unit_title": "Hücre çoğalmasında denetim ve düzenli ölüm",
    "title": "Hücre çoğalmasında denetim ve düzenli ölüm",
    "ordinal": 16,
    "fact_keys": [
      "v57-biyoloji-t03-q1",
      "v57-biyoloji-t03-q2",
      "v57-biyoloji-t03-q3",
      "v57-biyoloji-t03-q4",
      "v57-biyoloji-t03-q5"
    ]
  },
  {
    "lesson_id": "biyoloji-v57-biyoloji-04-v57-biyoloji-t04-q1",
    "test_id": "lesson:biyoloji-v57-biyoloji-04-v57-biyoloji-t04-q1",
    "course": "Biyoloji",
    "unit_id": "biyoloji-v57-biyoloji-04",
    "unit_title": "Karbon bağlamada çevreye uyum yolları",
    "title": "Karbon bağlamada çevreye uyum yolları",
    "ordinal": 17,
    "fact_keys": [
      "v57-biyoloji-t04-q1",
      "v57-biyoloji-t04-q2",
      "v57-biyoloji-t04-q3",
      "v57-biyoloji-t04-q4",
      "v57-biyoloji-t04-q5"
    ]
  },
  {
    "lesson_id": "sanat-v57-sanat-01-v57-sanat-t01-q1",
    "test_id": "lesson:sanat-v57-sanat-01-v57-sanat-t01-q1",
    "course": "Sanat",
    "unit_id": "sanat-v57-sanat-01",
    "unit_title": "Aquatintte ton oluşturan yüzey / Mezzotintte koyudan açığa çalışma",
    "title": "Aquatintte ton oluşturan yüzey / Mezzotintte koyudan açığa çalışma",
    "ordinal": 15,
    "fact_keys": [
      "v57-sanat-t01-q1",
      "v57-sanat-t01-q2",
      "v57-sanat-t01-q3",
      "v57-sanat-t01-q4",
      "v57-sanat-t01-q5"
    ]
  },
  {
    "lesson_id": "sanat-v57-sanat-02-v57-sanat-t02-q1",
    "test_id": "lesson:sanat-v57-sanat-02-v57-sanat-t02-q1",
    "course": "Sanat",
    "unit_id": "sanat-v57-sanat-02",
    "unit_title": "Siyanotipte ışığa duyarlı yüzey / Fotogramda kamerasız görüntü",
    "title": "Siyanotipte ışığa duyarlı yüzey / Fotogramda kamerasız görüntü",
    "ordinal": 16,
    "fact_keys": [
      "v57-sanat-t02-q1",
      "v57-sanat-t02-q2",
      "v57-sanat-t02-q3",
      "v57-sanat-t02-q4",
      "v57-sanat-t02-q5"
    ]
  },
  {
    "lesson_id": "sanat-v57-sanat-03-v57-sanat-t03-q1",
    "test_id": "lesson:sanat-v57-sanat-03-v57-sanat-t03-q1",
    "course": "Sanat",
    "unit_id": "sanat-v57-sanat-03",
    "unit_title": "Batikte balmumuyla boyaya direnç / Tapestride atkıyla kurulan desen",
    "title": "Batikte balmumuyla boyaya direnç / Tapestride atkıyla kurulan desen",
    "ordinal": 17,
    "fact_keys": [
      "v57-sanat-t03-q1",
      "v57-sanat-t03-q2",
      "v57-sanat-t03-q3",
      "v57-sanat-t03-q4",
      "v57-sanat-t03-q5"
    ]
  },
  {
    "lesson_id": "sanat-v57-sanat-04-v57-sanat-t04-q1",
    "test_id": "lesson:sanat-v57-sanat-04-v57-sanat-t04-q1",
    "course": "Sanat",
    "unit_id": "sanat-v57-sanat-04",
    "unit_title": "Grisaille resimde tek renk tonları / Seramik sgraffitoda alt rengin açılması",
    "title": "Grisaille resimde tek renk tonları / Seramik sgraffitoda alt rengin açılması",
    "ordinal": 18,
    "fact_keys": [
      "v57-sanat-t04-q1",
      "v57-sanat-t04-q2",
      "v57-sanat-t04-q3",
      "v57-sanat-t04-q4",
      "v57-sanat-t04-q5"
    ]
  },
  {
    "lesson_id": "felsefe-v57-felsefe-01-v57-felsefe-t01-q1",
    "test_id": "lesson:felsefe-v57-felsefe-01-v57-felsefe-t01-q1",
    "course": "Felsefe",
    "unit_id": "felsefe-v57-felsefe-01",
    "unit_title": "Aristoteles’te dört neden / Aristoteles’te olanak ve edim",
    "title": "Aristoteles’te dört neden / Aristoteles’te olanak ve edim",
    "ordinal": 15,
    "fact_keys": [
      "v57-felsefe-t01-q1",
      "v57-felsefe-t01-q2",
      "v57-felsefe-t01-q3",
      "v57-felsefe-t01-q4",
      "v57-felsefe-t01-q5"
    ]
  },
  {
    "lesson_id": "felsefe-v57-felsefe-02-v57-felsefe-t02-q1",
    "test_id": "lesson:felsefe-v57-felsefe-02-v57-felsefe-t02-q1",
    "course": "Felsefe",
    "unit_id": "felsefe-v57-felsefe-02",
    "unit_title": "Epiktetos’ta denetim ayrımı / Epikür’de haz ve ölçülü seçim",
    "title": "Epiktetos’ta denetim ayrımı / Epikür’de haz ve ölçülü seçim",
    "ordinal": 16,
    "fact_keys": [
      "v57-felsefe-t02-q1",
      "v57-felsefe-t02-q2",
      "v57-felsefe-t02-q3",
      "v57-felsefe-t02-q4",
      "v57-felsefe-t02-q5"
    ]
  },
  {
    "lesson_id": "felsefe-v57-felsefe-03-v57-felsefe-t03-q1",
    "test_id": "lesson:felsefe-v57-felsefe-03-v57-felsefe-t03-q1",
    "course": "Felsefe",
    "unit_id": "felsefe-v57-felsefe-03",
    "unit_title": "Analitik ve sentetik yargı ayrımı / A priori ve a posteriori gerekçelendirme",
    "title": "Analitik ve sentetik yargı ayrımı / A priori ve a posteriori gerekçelendirme",
    "ordinal": 17,
    "fact_keys": [
      "v57-felsefe-t03-q1",
      "v57-felsefe-t03-q2",
      "v57-felsefe-t03-q3",
      "v57-felsefe-t03-q4",
      "v57-felsefe-t03-q5"
    ]
  },
  {
    "lesson_id": "felsefe-v57-felsefe-04-v57-felsefe-t04-q1",
    "test_id": "lesson:felsefe-v57-felsefe-04-v57-felsefe-t04-q1",
    "course": "Felsefe",
    "unit_id": "felsefe-v57-felsefe-04",
    "unit_title": "Wittgenstein’da dil oyunları / Hermeneutikte parça ve bütün ilişkisi",
    "title": "Wittgenstein’da dil oyunları / Hermeneutikte parça ve bütün ilişkisi",
    "ordinal": 18,
    "fact_keys": [
      "v57-felsefe-t04-q1",
      "v57-felsefe-t04-q2",
      "v57-felsefe-t04-q3",
      "v57-felsefe-t04-q4",
      "v57-felsefe-t04-q5"
    ]
  },
  {
    "lesson_id": "fizik-v57-fizik-01-v57-fizik-t01-q1",
    "test_id": "lesson:fizik-v57-fizik-01-v57-fizik-t01-q1",
    "course": "Fizik",
    "unit_id": "fizik-v57-fizik-01",
    "unit_title": "Elektrostatikte kuvvet ve potansiyel",
    "title": "Elektrostatikte kuvvet ve potansiyel",
    "ordinal": 15,
    "fact_keys": [
      "v57-fizik-t01-q1",
      "v57-fizik-t01-q2",
      "v57-fizik-t01-q3",
      "v57-fizik-t01-q4",
      "v57-fizik-t01-q5"
    ]
  },
  {
    "lesson_id": "fizik-v57-fizik-02-v57-fizik-t02-q1",
    "test_id": "lesson:fizik-v57-fizik-02-v57-fizik-t02-q1",
    "course": "Fizik",
    "unit_id": "fizik-v57-fizik-02",
    "unit_title": "Çembersel harekette yön ve gerekli kuvvet",
    "title": "Çembersel harekette yön ve gerekli kuvvet",
    "ordinal": 16,
    "fact_keys": [
      "v57-fizik-t02-q1",
      "v57-fizik-t02-q2",
      "v57-fizik-t02-q3",
      "v57-fizik-t02-q4",
      "v57-fizik-t02-q5"
    ]
  },
  {
    "lesson_id": "fizik-v57-fizik-03-v57-fizik-t03-q1",
    "test_id": "lesson:fizik-v57-fizik-03-v57-fizik-t03-q1",
    "course": "Fizik",
    "unit_id": "fizik-v57-fizik-03",
    "unit_title": "Salınımda konum, enerji ve dış etki",
    "title": "Salınımda konum, enerji ve dış etki",
    "ordinal": 17,
    "fact_keys": [
      "v57-fizik-t03-q1",
      "v57-fizik-t03-q2",
      "v57-fizik-t03-q3",
      "v57-fizik-t03-q4",
      "v57-fizik-t03-q5"
    ]
  },
  {
    "lesson_id": "fizik-v57-fizik-04-v57-fizik-t04-q1",
    "test_id": "lesson:fizik-v57-fizik-04-v57-fizik-t04-q1",
    "course": "Fizik",
    "unit_id": "fizik-v57-fizik-04",
    "unit_title": "Isı makinesinin sınırı ve entropi",
    "title": "Isı makinesinin sınırı ve entropi",
    "ordinal": 18,
    "fact_keys": [
      "v57-fizik-t04-q1",
      "v57-fizik-t04-q2",
      "v57-fizik-t04-q3",
      "v57-fizik-t04-q4",
      "v57-fizik-t04-q5"
    ]
  },
  {
    "lesson_id": "kimya-v57-kimya-01-v57-kimya-t01-q1",
    "test_id": "lesson:kimya-v57-kimya-01-v57-kimya-t01-q1",
    "course": "Kimya",
    "unit_id": "kimya-v57-kimya-01",
    "unit_title": "Tepkime enerjisini farklı yollardan hesaplamak",
    "title": "Tepkime enerjisini farklı yollardan hesaplamak",
    "ordinal": 14,
    "fact_keys": [
      "v57-kimya-t01-q1",
      "v57-kimya-t01-q2",
      "v57-kimya-t01-q3",
      "v57-kimya-t01-q4",
      "v57-kimya-t01-q5"
    ]
  },
  {
    "lesson_id": "kimya-v57-kimya-02-v57-kimya-t02-q1",
    "test_id": "lesson:kimya-v57-kimya-02-v57-kimya-t02-q1",
    "course": "Kimya",
    "unit_id": "kimya-v57-kimya-02",
    "unit_title": "Çözeltide tanecik sayısının etkisi",
    "title": "Çözeltide tanecik sayısının etkisi",
    "ordinal": 15,
    "fact_keys": [
      "v57-kimya-t02-q1",
      "v57-kimya-t02-q2",
      "v57-kimya-t02-q3",
      "v57-kimya-t02-q4",
      "v57-kimya-t02-q5"
    ]
  },
  {
    "lesson_id": "kimya-v57-kimya-03-v57-kimya-t03-q1",
    "test_id": "lesson:kimya-v57-kimya-03-v57-kimya-t03-q1",
    "course": "Kimya",
    "unit_id": "kimya-v57-kimya-03",
    "unit_title": "Elektron yerleşimi ve iyonlaşma enerjisi",
    "title": "Elektron yerleşimi ve iyonlaşma enerjisi",
    "ordinal": 16,
    "fact_keys": [
      "v57-kimya-t03-q1",
      "v57-kimya-t03-q2",
      "v57-kimya-t03-q3",
      "v57-kimya-t03-q4",
      "v57-kimya-t03-q5"
    ]
  },
  {
    "lesson_id": "kimya-v57-kimya-04-v57-kimya-t04-q1",
    "test_id": "lesson:kimya-v57-kimya-04-v57-kimya-t04-q1",
    "course": "Kimya",
    "unit_id": "kimya-v57-kimya-04",
    "unit_title": "Karbonil gruplarını ve ester tepkimesini ayırmak",
    "title": "Karbonil gruplarını ve ester tepkimesini ayırmak",
    "ordinal": 17,
    "fact_keys": [
      "v57-kimya-t04-q1",
      "v57-kimya-t04-q2",
      "v57-kimya-t04-q3",
      "v57-kimya-t04-q4",
      "v57-kimya-t04-q5"
    ]
  },
  {
    "lesson_id": "matematik-v57-matematik-01-v57-matematik-t01-q1",
    "test_id": "lesson:matematik-v57-matematik-01-v57-matematik-t01-q1",
    "course": "Matematik",
    "unit_id": "matematik-v57-matematik-01",
    "unit_title": "Polinomda kalan ile çarpanın bağlantısı",
    "title": "Polinomda kalan ile çarpanın bağlantısı",
    "ordinal": 15,
    "fact_keys": [
      "v57-matematik-t01-q1",
      "v57-matematik-t01-q2",
      "v57-matematik-t01-q3",
      "v57-matematik-t01-q4",
      "v57-matematik-t01-q5"
    ]
  },
  {
    "lesson_id": "matematik-v57-matematik-02-v57-matematik-t02-q1",
    "test_id": "lesson:matematik-v57-matematik-02-v57-matematik-t02-q1",
    "course": "Matematik",
    "unit_id": "matematik-v57-matematik-02",
    "unit_title": "Köklerden katsayılara ve yeni denkleme",
    "title": "Köklerden katsayılara ve yeni denkleme",
    "ordinal": 16,
    "fact_keys": [
      "v57-matematik-t02-q1",
      "v57-matematik-t02-q2",
      "v57-matematik-t02-q3",
      "v57-matematik-t02-q4",
      "v57-matematik-t02-q5"
    ]
  },
  {
    "lesson_id": "matematik-v57-matematik-03-v57-matematik-t03-q1",
    "test_id": "lesson:matematik-v57-matematik-03-v57-matematik-t03-q1",
    "course": "Matematik",
    "unit_id": "matematik-v57-matematik-03",
    "unit_title": "Kanıtın başlangıcı ve iddiayı çürüten örnek",
    "title": "Kanıtın başlangıcı ve iddiayı çürüten örnek",
    "ordinal": 17,
    "fact_keys": [
      "v57-matematik-t03-q1",
      "v57-matematik-t03-q2",
      "v57-matematik-t03-q3",
      "v57-matematik-t03-q4",
      "v57-matematik-t03-q5"
    ]
  },
  {
    "lesson_id": "matematik-v57-matematik-04-v57-matematik-t04-q1",
    "test_id": "lesson:matematik-v57-matematik-04-v57-matematik-t04-q1",
    "course": "Matematik",
    "unit_id": "matematik-v57-matematik-04",
    "unit_title": "Vektörde skaler çarpım ve izdüşüm",
    "title": "Vektörde skaler çarpım ve izdüşüm",
    "ordinal": 18,
    "fact_keys": [
      "v57-matematik-t04-q1",
      "v57-matematik-t04-q2",
      "v57-matematik-t04-q3",
      "v57-matematik-t04-q4",
      "v57-matematik-t04-q5"
    ]
  },
  {
    "lesson_id": "tip-v57-tip-01-v57-tip-t01-q1",
    "test_id": "lesson:tip-v57-tip-01-v57-tip-t01-q1",
    "course": "Tıp",
    "unit_id": "tip-v57-tip-01",
    "unit_title": "Sinirsel denetimde yön ve elektriksel eşik",
    "title": "Sinirsel denetimde yön ve elektriksel eşik",
    "ordinal": 13,
    "fact_keys": [
      "v57-tip-t01-q1",
      "v57-tip-t01-q2",
      "v57-tip-t01-q3",
      "v57-tip-t01-q4",
      "v57-tip-t01-q5"
    ]
  },
  {
    "lesson_id": "tip-v57-tip-02-v57-tip-t02-q1",
    "test_id": "lesson:tip-v57-tip-02-v57-tip-t02-q1",
    "course": "Tıp",
    "unit_id": "tip-v57-tip-02",
    "unit_title": "Kas kuvvetinde birliklerin devreye girmesi",
    "title": "Kas kuvvetinde birliklerin devreye girmesi",
    "ordinal": 14,
    "fact_keys": [
      "v57-tip-t02-q1",
      "v57-tip-t02-q2",
      "v57-tip-t02-q3",
      "v57-tip-t02-q4",
      "v57-tip-t02-q5"
    ]
  },
  {
    "lesson_id": "tip-v57-tip-03-v57-tip-t03-q1",
    "test_id": "lesson:tip-v57-tip-03-v57-tip-t03-q1",
    "course": "Tıp",
    "unit_id": "tip-v57-tip-03",
    "unit_title": "Doğuştan savunmada yerel yanıt ve işaretleme",
    "title": "Doğuştan savunmada yerel yanıt ve işaretleme",
    "ordinal": 15,
    "fact_keys": [
      "v57-tip-t03-q1",
      "v57-tip-t03-q2",
      "v57-tip-t03-q3",
      "v57-tip-t03-q4",
      "v57-tip-t03-q5"
    ]
  },
  {
    "lesson_id": "tip-v57-tip-04-v57-tip-t04-q1",
    "test_id": "lesson:tip-v57-tip-04-v57-tip-t04-q1",
    "course": "Tıp",
    "unit_id": "tip-v57-tip-04",
    "unit_title": "Klinik araştırmada karşılaştırmayı doğru okumak",
    "title": "Klinik araştırmada karşılaştırmayı doğru okumak",
    "ordinal": 16,
    "fact_keys": [
      "v57-tip-t04-q1",
      "v57-tip-t04-q2",
      "v57-tip-t04-q3",
      "v57-tip-t04-q4",
      "v57-tip-t04-q5"
    ]
  },
  {
    "lesson_id": "muzik-v57-muzik-01-v57-muzik-t01-q1",
    "test_id": "lesson:muzik-v57-muzik-01-v57-muzik-t01-q1",
    "course": "Müzik",
    "unit_id": "muzik-v57-muzik-01",
    "unit_title": "Akortta vuru ve perde oranları",
    "title": "Akortta vuru ve perde oranları",
    "ordinal": 14,
    "fact_keys": [
      "v57-muzik-t01-q1",
      "v57-muzik-t01-q2",
      "v57-muzik-t01-q3",
      "v57-muzik-t01-q4",
      "v57-muzik-t01-q5"
    ]
  },
  {
    "lesson_id": "muzik-v57-muzik-02-v57-muzik-t02-q1",
    "test_id": "lesson:muzik-v57-muzik-02-v57-muzik-t02-q1",
    "course": "Müzik",
    "unit_id": "muzik-v57-muzik-02",
    "unit_title": "Doryen ve miksolidyen renkleri",
    "title": "Doryen ve miksolidyen renkleri",
    "ordinal": 15,
    "fact_keys": [
      "v57-muzik-t02-q1",
      "v57-muzik-t02-q2",
      "v57-muzik-t02-q3",
      "v57-muzik-t02-q4",
      "v57-muzik-t02-q5"
    ]
  },
  {
    "lesson_id": "muzik-v57-muzik-03-v57-muzik-t03-q1",
    "test_id": "lesson:muzik-v57-muzik-03-v57-muzik-t03-q1",
    "course": "Müzik",
    "unit_id": "muzik-v57-muzik-03",
    "unit_title": "Minör dizide armonik ve melodik değişimler",
    "title": "Minör dizide armonik ve melodik değişimler",
    "ordinal": 16,
    "fact_keys": [
      "v57-muzik-t03-q1",
      "v57-muzik-t03-q2",
      "v57-muzik-t03-q3",
      "v57-muzik-t03-q4",
      "v57-muzik-t03-q5"
    ]
  },
  {
    "lesson_id": "muzik-v57-muzik-04-v57-muzik-t04-q1",
    "test_id": "lesson:muzik-v57-muzik-04-v57-muzik-t04-q1",
    "course": "Müzik",
    "unit_id": "muzik-v57-muzik-04",
    "unit_title": "Süreklilik yaratan tekrar ve pedal sesi",
    "title": "Süreklilik yaratan tekrar ve pedal sesi",
    "ordinal": 17,
    "fact_keys": [
      "v57-muzik-t04-q1",
      "v57-muzik-t04-q2",
      "v57-muzik-t04-q3",
      "v57-muzik-t04-q4",
      "v57-muzik-t04-q5"
    ]
  },
  {
    "lesson_id": "mimari-v57-mimari-01-v57-mimari-t01-q1",
    "test_id": "lesson:mimari-v57-mimari-01-v57-mimari-t01-q1",
    "course": "Mimari",
    "unit_id": "mimari-v57-mimari-01",
    "unit_title": "Yükün zemine yolculuğu ve geometrik kararlılık",
    "title": "Yükün zemine yolculuğu ve geometrik kararlılık",
    "ordinal": 14,
    "fact_keys": [
      "v57-mimari-t01-q1",
      "v57-mimari-t01-q2",
      "v57-mimari-t01-q3",
      "v57-mimari-t01-q4",
      "v57-mimari-t01-q5"
    ]
  },
  {
    "lesson_id": "mimari-v57-mimari-02-v57-mimari-t02-q1",
    "test_id": "lesson:mimari-v57-mimari-02-v57-mimari-t02-q1",
    "course": "Mimari",
    "unit_id": "mimari-v57-mimari-02",
    "unit_title": "Kirişte eğilme ve kesit geometrisi",
    "title": "Kirişte eğilme ve kesit geometrisi",
    "ordinal": 15,
    "fact_keys": [
      "v57-mimari-t02-q1",
      "v57-mimari-t02-q2",
      "v57-mimari-t02-q3",
      "v57-mimari-t02-q4",
      "v57-mimari-t02-q5"
    ]
  },
  {
    "lesson_id": "mimari-v57-mimari-03-v57-mimari-t03-q1",
    "test_id": "lesson:mimari-v57-mimari-03-v57-mimari-t03-q1",
    "course": "Mimari",
    "unit_id": "mimari-v57-mimari-03",
    "unit_title": "Ahşapta nem, betonda hidratasyon",
    "title": "Ahşapta nem, betonda hidratasyon",
    "ordinal": 16,
    "fact_keys": [
      "v57-mimari-t03-q1",
      "v57-mimari-t03-q2",
      "v57-mimari-t03-q3",
      "v57-mimari-t03-q4",
      "v57-mimari-t03-q5"
    ]
  },
  {
    "lesson_id": "mimari-v57-mimari-04-v57-mimari-t04-q1",
    "test_id": "lesson:mimari-v57-mimari-04-v57-mimari-t04-q1",
    "course": "Mimari",
    "unit_id": "mimari-v57-mimari-04",
    "unit_title": "Yangında mekânlar arası yayılmayı anlamak",
    "title": "Yangında mekânlar arası yayılmayı anlamak",
    "ordinal": 17,
    "fact_keys": [
      "v57-mimari-t04-q1",
      "v57-mimari-t04-q2",
      "v57-mimari-t04-q3",
      "v57-mimari-t04-q4",
      "v57-mimari-t04-q5"
    ]
  },
  {
    "lesson_id": "teknoloji-v57-teknoloji-01-v57-teknoloji-t01-q1",
    "test_id": "lesson:teknoloji-v57-teknoloji-01-v57-teknoloji-t01-q1",
    "course": "Teknoloji",
    "unit_id": "teknoloji-v57-teknoloji-01",
    "unit_title": "Verinin işlenme sırasını seçmek",
    "title": "Verinin işlenme sırasını seçmek",
    "ordinal": 14,
    "fact_keys": [
      "v57-teknoloji-t01-q1",
      "v57-teknoloji-t01-q2",
      "v57-teknoloji-t01-q3",
      "v57-teknoloji-t01-q4",
      "v57-teknoloji-t01-q5"
    ]
  },
  {
    "lesson_id": "teknoloji-v57-teknoloji-02-v57-teknoloji-t02-q1",
    "test_id": "lesson:teknoloji-v57-teknoloji-02-v57-teknoloji-t02-q1",
    "course": "Teknoloji",
    "unit_id": "teknoloji-v57-teknoloji-02",
    "unit_title": "Özyineleme ve ağda katmanlı arama",
    "title": "Özyineleme ve ağda katmanlı arama",
    "ordinal": 15,
    "fact_keys": [
      "v57-teknoloji-t02-q1",
      "v57-teknoloji-t02-q2",
      "v57-teknoloji-t02-q3",
      "v57-teknoloji-t02-q4",
      "v57-teknoloji-t02-q5"
    ]
  },
  {
    "lesson_id": "teknoloji-v57-teknoloji-03-v57-teknoloji-t03-q1",
    "test_id": "lesson:teknoloji-v57-teknoloji-03-v57-teknoloji-t03-q1",
    "course": "Teknoloji",
    "unit_id": "teknoloji-v57-teknoloji-03",
    "unit_title": "Önbellekte kopyanın ömrünü okumak",
    "title": "Önbellekte kopyanın ömrünü okumak",
    "ordinal": 16,
    "fact_keys": [
      "v57-teknoloji-t03-q1",
      "v57-teknoloji-t03-q2",
      "v57-teknoloji-t03-q3",
      "v57-teknoloji-t03-q4",
      "v57-teknoloji-t03-q5"
    ]
  },
  {
    "lesson_id": "teknoloji-v57-teknoloji-04-v57-teknoloji-t04-q1",
    "test_id": "lesson:teknoloji-v57-teknoloji-04-v57-teknoloji-t04-q1",
    "course": "Teknoloji",
    "unit_id": "teknoloji-v57-teknoloji-04",
    "unit_title": "Veritabanında bilinmeyen değer ve arama maliyeti",
    "title": "Veritabanında bilinmeyen değer ve arama maliyeti",
    "ordinal": 17,
    "fact_keys": [
      "v57-teknoloji-t04-q1",
      "v57-teknoloji-t04-q2",
      "v57-teknoloji-t04-q3",
      "v57-teknoloji-t04-q4",
      "v57-teknoloji-t04-q5"
    ]
  },
  {
    "lesson_id": "english-v57-ingilizce-01-l1",
    "test_id": "lesson:english-v57-ingilizce-01-l1",
    "course": "İngilizce",
    "unit_id": "english-v57-ingilizce-01",
    "unit_title": "Dolaylı anlatımda zaman geriye kaydırma / Dolaylı sorularda sözcük sırası",
    "title": "Dolaylı anlatımda zaman geriye kaydırma / Dolaylı sorularda sözcük sırası",
    "ordinal": 31,
    "fact_keys": [
      "v57-ingilizce-t01-q1",
      "v57-ingilizce-t01-q2",
      "v57-ingilizce-t01-q3",
      "v57-ingilizce-t01-q4",
      "v57-ingilizce-t01-q5"
    ]
  },
  {
    "lesson_id": "english-v57-ingilizce-02-l1",
    "test_id": "lesson:english-v57-ingilizce-02-l1",
    "course": "İngilizce",
    "unit_id": "english-v57-ingilizce-02",
    "unit_title": "Wish ile şimdiki duruma aykırı dilek / Wish ile geçmiş seçime pişmanlık",
    "title": "Wish ile şimdiki duruma aykırı dilek / Wish ile geçmiş seçime pişmanlık",
    "ordinal": 32,
    "fact_keys": [
      "v57-ingilizce-t02-q1",
      "v57-ingilizce-t02-q2",
      "v57-ingilizce-t02-q3",
      "v57-ingilizce-t02-q4",
      "v57-ingilizce-t02-q5"
    ]
  },
  {
    "lesson_id": "english-v57-ingilizce-03-l1",
    "test_id": "lesson:english-v57-ingilizce-03-l1",
    "course": "İngilizce",
    "unit_id": "english-v57-ingilizce-03",
    "unit_title": "Stop sonrasında eylem ve amaç ayrımı / Regret sonrasında pişmanlık ve bildirim",
    "title": "Stop sonrasında eylem ve amaç ayrımı / Regret sonrasında pişmanlık ve bildirim",
    "ordinal": 33,
    "fact_keys": [
      "v57-ingilizce-t03-q1",
      "v57-ingilizce-t03-q2",
      "v57-ingilizce-t03-q3",
      "v57-ingilizce-t03-q4",
      "v57-ingilizce-t03-q5"
    ]
  },
  {
    "lesson_id": "english-v57-ingilizce-04-l1",
    "test_id": "lesson:english-v57-ingilizce-04-l1",
    "course": "İngilizce",
    "unit_id": "english-v57-ingilizce-04",
    "unit_title": "So ve such ile derece ve sonuç / Enough yerleşimi ve too ile aşırılık",
    "title": "So ve such ile derece ve sonuç / Enough yerleşimi ve too ile aşırılık",
    "ordinal": 34,
    "fact_keys": [
      "v57-ingilizce-t04-q1",
      "v57-ingilizce-t04-q2",
      "v57-ingilizce-t04-q3",
      "v57-ingilizce-t04-q4",
      "v57-ingilizce-t04-q5"
    ]
  }
]$v57_lessons$::jsonb;
 tdata jsonb:=$v57_tests$[
  {
    "test_id": "quick:v57-matematik-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-matematik-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-fizik-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-kimya-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-biyoloji-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-astronomi-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tip-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-teknoloji-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-mimari-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzik-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-tarih-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-cografya-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-vatandaslik-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-muzecilik-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-edebiyat-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-psikoloji-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-sanat-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-felsefe-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v57-ingilizce-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "lesson:tarih-v57-tarih-01-v57-tarih-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tarih-v57-tarih-02-v57-tarih-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tarih-v57-tarih-03-v57-tarih-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tarih-v57-tarih-04-v57-tarih-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:cografya-v57-cografya-01-v57-cografya-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:cografya-v57-cografya-02-v57-cografya-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:cografya-v57-cografya-03-v57-cografya-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:cografya-v57-cografya-04-v57-cografya-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:vatandaslik-v57-vatandaslik-01-v57-vatandaslik-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:vatandaslik-v57-vatandaslik-02-v57-vatandaslik-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:vatandaslik-v57-vatandaslik-03-v57-vatandaslik-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:vatandaslik-v57-vatandaslik-04-v57-vatandaslik-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzecilik-v57-muzecilik-01-v57-muzecilik-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzecilik-v57-muzecilik-02-v57-muzecilik-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzecilik-v57-muzecilik-03-v57-muzecilik-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzecilik-v57-muzecilik-04-v57-muzecilik-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:edebiyat-v57-edebiyat-01-v57-edebiyat-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:edebiyat-v57-edebiyat-02-v57-edebiyat-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:edebiyat-v57-edebiyat-03-v57-edebiyat-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:edebiyat-v57-edebiyat-04-v57-edebiyat-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:psikoloji-v57-psikoloji-01-v57-psikoloji-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:psikoloji-v57-psikoloji-02-v57-psikoloji-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:psikoloji-v57-psikoloji-03-v57-psikoloji-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:psikoloji-v57-psikoloji-04-v57-psikoloji-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:astronomi-v57-astronomi-01-v57-astronomi-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:astronomi-v57-astronomi-02-v57-astronomi-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:astronomi-v57-astronomi-03-v57-astronomi-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:astronomi-v57-astronomi-04-v57-astronomi-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:biyoloji-v57-biyoloji-01-v57-biyoloji-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:biyoloji-v57-biyoloji-02-v57-biyoloji-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:biyoloji-v57-biyoloji-03-v57-biyoloji-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:biyoloji-v57-biyoloji-04-v57-biyoloji-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:sanat-v57-sanat-01-v57-sanat-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:sanat-v57-sanat-02-v57-sanat-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:sanat-v57-sanat-03-v57-sanat-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:sanat-v57-sanat-04-v57-sanat-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:felsefe-v57-felsefe-01-v57-felsefe-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:felsefe-v57-felsefe-02-v57-felsefe-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:felsefe-v57-felsefe-03-v57-felsefe-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:felsefe-v57-felsefe-04-v57-felsefe-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:fizik-v57-fizik-01-v57-fizik-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:fizik-v57-fizik-02-v57-fizik-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:fizik-v57-fizik-03-v57-fizik-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:fizik-v57-fizik-04-v57-fizik-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:kimya-v57-kimya-01-v57-kimya-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:kimya-v57-kimya-02-v57-kimya-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:kimya-v57-kimya-03-v57-kimya-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:kimya-v57-kimya-04-v57-kimya-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:matematik-v57-matematik-01-v57-matematik-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:matematik-v57-matematik-02-v57-matematik-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:matematik-v57-matematik-03-v57-matematik-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:matematik-v57-matematik-04-v57-matematik-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tip-v57-tip-01-v57-tip-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tip-v57-tip-02-v57-tip-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tip-v57-tip-03-v57-tip-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tip-v57-tip-04-v57-tip-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzik-v57-muzik-01-v57-muzik-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzik-v57-muzik-02-v57-muzik-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzik-v57-muzik-03-v57-muzik-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzik-v57-muzik-04-v57-muzik-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:mimari-v57-mimari-01-v57-mimari-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:mimari-v57-mimari-02-v57-mimari-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:mimari-v57-mimari-03-v57-mimari-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:mimari-v57-mimari-04-v57-mimari-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:teknoloji-v57-teknoloji-01-v57-teknoloji-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:teknoloji-v57-teknoloji-02-v57-teknoloji-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:teknoloji-v57-teknoloji-03-v57-teknoloji-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:teknoloji-v57-teknoloji-04-v57-teknoloji-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v57-ingilizce-01-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v57-ingilizce-02-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v57-ingilizce-03-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v57-ingilizce-04-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  }
]$v57_tests$::jsonb;
begin
 if exists(select 1 from jsonb_to_recordset(qdata) as x(question_key text,note_id bigint,course text,topic text,accepted_answers jsonb,answer_language text,answer_policy jsonb) join lessogro_private.account_questions q using(question_key) where q.note_id is distinct from x.note_id or q.course is distinct from x.course or q.topic is distinct from x.topic or q.accepted_answers is distinct from x.accepted_answers or q.answer_language is distinct from x.answer_language or q.answer_policy is distinct from x.answer_policy) then raise exception 'V57_QUESTION_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(ldata) as x(lesson_id text,test_id text,course text,unit_id text,unit_title text,title text,ordinal integer,fact_keys jsonb) join lessogro_private.account_lessons l using(lesson_id) where l.test_id is distinct from x.test_id or l.course is distinct from x.course or l.unit_id is distinct from x.unit_id or l.unit_title is distinct from x.unit_title or l.title is distinct from x.title or l.ordinal is distinct from x.ordinal or l.fact_keys is distinct from x.fact_keys) then raise exception 'V57_LESSON_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(tdata) as x(test_id text,kind text,max_points integer,total integer) join public.lessogro_test_catalog t using(test_id) where t.kind is distinct from x.kind or t.max_points is distinct from x.max_points or t.total is distinct from x.total) then raise exception 'V57_TEST_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(qdata) as x(question_key text,note_id bigint) join lessogro_private.account_questions q using(note_id) where q.question_key<>x.question_key) then raise exception 'V57_NOTE_ID_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(ldata) as x(lesson_id text,course text,ordinal integer) join lessogro_private.account_lessons l using(course,ordinal) where l.lesson_id<>x.lesson_id) then raise exception 'V57_LESSON_ORDER_CONFLICT';end if;
 insert into public.lessogro_test_catalog(test_id,kind,max_points,total) select x.test_id,x.kind,x.max_points,x.total from jsonb_to_recordset(tdata) as x(test_id text,kind text,max_points integer,total integer) on conflict(test_id) do nothing;
 insert into lessogro_private.account_questions(question_key,note_id,course,topic,accepted_answers,answer_language,answer_policy) select x.question_key,x.note_id,x.course,x.topic,x.accepted_answers,x.answer_language,x.answer_policy from jsonb_to_recordset(qdata) as x(question_key text,note_id bigint,course text,topic text,accepted_answers jsonb,answer_language text,answer_policy jsonb) on conflict(question_key) do nothing;
 insert into lessogro_private.account_lessons(lesson_id,test_id,course,unit_id,unit_title,title,ordinal,fact_keys) select x.lesson_id,x.test_id,x.course,x.unit_id,x.unit_title,x.title,x.ordinal,x.fact_keys from jsonb_to_recordset(ldata) as x(lesson_id text,test_id text,course text,unit_id text,unit_title text,title text,ordinal integer,fact_keys jsonb) on conflict(lesson_id) do nothing;
end $catalog$;
insert into lessogro_private.account_migrations(version) values('v57-content') on conflict(version) do nothing;
commit;
