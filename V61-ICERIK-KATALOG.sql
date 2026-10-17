-- V61 içerik veri aktarımı. Şema, fonksiyon, RLS veya kullanıcı kaydı değişmez.
-- Mevcut v45 cevap kataloğu + v53 içerik/başarı kuralı kurulmuş olmalıdır.
-- Bu sürümde üretim veritabanına UYGULANMADI. V61 raporundaki durum kaydı esas alınır.
-- BEGIN/COMMIT arasında tüm kayıtlar eklenir; çakışmada işlem geri alınır.
begin;
do $preflight$ begin
 perform pg_advisory_xact_lock(hashtextextended('lessogro:content:v61',0));
 if to_regclass('lessogro_private.account_questions') is null or to_regclass('lessogro_private.account_lessons') is null or to_regclass('public.lessogro_test_catalog') is null or to_regclass('lessogro_private.account_migrations') is null then raise exception 'V61_EXISTING_CATALOG_REQUIRED';end if;
 if not exists(select 1 from lessogro_private.account_migrations where version='v45') or not exists(select 1 from lessogro_private.account_migrations where version='v53-content') or not exists(select 1 from lessogro_private.account_migrations where version='v56-content') or not exists(select 1 from lessogro_private.account_migrations where version='v57-content') then raise exception 'V61_V45_V53_V56_V57_CONTENT_REQUIRED';end if;
end $preflight$;

do $catalog$
declare qdata jsonb:=$v61_questions$[
  {
    "question_key": "v61-mimari-t01-q1",
    "note_id": 774012321,
    "course": "Mimari",
    "topic": "Alanların sınırını önce tanımlamak",
    "accepted_answers": [
      "75"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t01-q2",
    "note_id": 723679464,
    "course": "Mimari",
    "topic": "Alanların sınırını önce tanımlamak",
    "accepted_answers": [
      "20"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t01-q3",
    "note_id": 740457083,
    "course": "Mimari",
    "topic": "Alanların sınırını önce tanımlamak",
    "accepted_answers": [
      "azalabilir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t01-q4",
    "note_id": 824345178,
    "course": "Mimari",
    "topic": "Ölçekle birlikte alan karesel değişir",
    "accepted_answers": [
      "üç",
      "3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t01-q5",
    "note_id": 841122797,
    "course": "Mimari",
    "topic": "Ölçekle birlikte alan karesel değişir",
    "accepted_answers": [
      "2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t02-q1",
    "note_id": 3661069626,
    "course": "Mimari",
    "topic": "Basınçla çalışan biçimi okumak",
    "accepted_answers": [
      "basınç"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t02-q2",
    "note_id": 3644292007,
    "course": "Mimari",
    "topic": "Basınçla çalışan biçimi okumak",
    "accepted_answers": [
      "sınır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t02-q3",
    "note_id": 3627514388,
    "course": "Mimari",
    "topic": "Basınçla çalışan biçimi okumak",
    "accepted_answers": [
      "açılma ve dönme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t02-q4",
    "note_id": 3610736769,
    "course": "Mimari",
    "topic": "Mesnette yalnız düşey kuvvet yoktur",
    "accepted_answers": [
      "itki"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t02-q5",
    "note_id": 3593959150,
    "course": "Mimari",
    "topic": "Mesnette yalnız düşey kuvvet yoktur",
    "accepted_answers": [
      "sınırlamaya"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t03-q1",
    "note_id": 4254620747,
    "course": "Mimari",
    "topic": "Toplam yükselmeyi eş adımlara bölmek",
    "accepted_answers": [
      "17,5"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t03-q2",
    "note_id": 4271398366,
    "course": "Mimari",
    "topic": "Toplam yükselmeyi eş adımlara bölmek",
    "accepted_answers": [
      "15"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t03-q3",
    "note_id": 4288175985,
    "course": "Mimari",
    "topic": "Toplam yükselmeyi eş adımlara bölmek",
    "accepted_answers": [
      "azalır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t03-q4",
    "note_id": 9986308,
    "course": "Mimari",
    "topic": "Verilmiş tasarım bağıntısını koşuluyla kullanmak",
    "accepted_answers": [
      "29"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t03-q5",
    "note_id": 26763927,
    "course": "Mimari",
    "topic": "Verilmiş tasarım bağıntısını koşuluyla kullanmak",
    "accepted_answers": [
      "420"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t04-q1",
    "note_id": 2851933636,
    "course": "Mimari",
    "topic": "Gölge uzunluğu açıyla değişir",
    "accepted_answers": [
      "iki",
      "2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t04-q2",
    "note_id": 2902266493,
    "course": "Mimari",
    "topic": "Gölge uzunluğu açıyla değişir",
    "accepted_answers": [
      "kısalır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t04-q3",
    "note_id": 2885488874,
    "course": "Mimari",
    "topic": "Gölge uzunluğu açıyla değişir",
    "accepted_answers": [
      "zamansal"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t04-q4",
    "note_id": 2801600779,
    "course": "Mimari",
    "topic": "Yükseklik ve azimut ayrı yön bilgileri",
    "accepted_answers": [
      "azimut"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-mimari-t04-q5",
    "note_id": 2784823160,
    "course": "Mimari",
    "topic": "Yükseklik ve azimut ayrı yön bilgileri",
    "accepted_answers": [
      "dağınık"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t01-q1",
    "note_id": 2805702610,
    "course": "İngilizce",
    "topic": "Olumsuz zarf başa geldiğinde",
    "accepted_answers": [
      "had"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t01-q2",
    "note_id": 2788924991,
    "course": "İngilizce",
    "topic": "Olumsuz zarf başa geldiğinde",
    "accepted_answers": [
      "do"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t01-q3",
    "note_id": 2772147372,
    "course": "İngilizce",
    "topic": "Olumsuz zarf başa geldiğinde",
    "accepted_answers": [
      "did"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t01-q4",
    "note_id": 2755369753,
    "course": "İngilizce",
    "topic": "Only ile koşulun kapsamını okumak",
    "accepted_answers": [
      "did"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t01-q5",
    "note_id": 2738592134,
    "course": "İngilizce",
    "topic": "Only ile koşulun kapsamını okumak",
    "accepted_answers": [
      "was"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t02-q1",
    "note_id": 1608249081,
    "course": "İngilizce",
    "topic": "Kısaltmada eylemi yapanı kaybetmemek",
    "accepted_answers": [
      "Searching"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t02-q2",
    "note_id": 1557916224,
    "course": "İngilizce",
    "topic": "Kısaltmada eylemi yapanı kaybetmemek",
    "accepted_answers": [
      "Stored"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t02-q3",
    "note_id": 1574693843,
    "course": "İngilizce",
    "topic": "Kısaltmada eylemi yapanı kaybetmemek",
    "accepted_answers": [
      "özne"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t02-q4",
    "note_id": 1658581938,
    "course": "İngilizce",
    "topic": "Önce tamamlanan eylemi belirtmek",
    "accepted_answers": [
      "Having completed"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t02-q5",
    "note_id": 1675359557,
    "course": "İngilizce",
    "topic": "Önce tamamlanan eylemi belirtmek",
    "accepted_answers": [
      "Having been revised"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t03-q1",
    "note_id": 3137530208,
    "course": "İngilizce",
    "topic": "Vurgulanan parçayı yapıdan okumak",
    "accepted_answers": [
      "who"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t03-q2",
    "note_id": 3187863065,
    "course": "İngilizce",
    "topic": "Vurgulanan parçayı yapıdan okumak",
    "accepted_answers": [
      "that"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t03-q3",
    "note_id": 3171085446,
    "course": "İngilizce",
    "topic": "Vurgulanan parçayı yapıdan okumak",
    "accepted_answers": [
      "eylemi yapan kişi"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t03-q4",
    "note_id": 3221418303,
    "course": "İngilizce",
    "topic": "What bölümünün dışında kalan odak",
    "accepted_answers": [
      "is"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t03-q5",
    "note_id": 3204640684,
    "course": "İngilizce",
    "topic": "What bölümünün dışında kalan odak",
    "accepted_answers": [
      "duvar resminin ölçeği"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t04-q1",
    "note_id": 4188322175,
    "course": "İngilizce",
    "topic": "Yardımcı fiil önceki eylemi temsil edebilir",
    "accepted_answers": [
      "has"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t04-q2",
    "note_id": 4205099794,
    "course": "İngilizce",
    "topic": "Yardımcı fiil önceki eylemi temsil edebilir",
    "accepted_answers": [
      "did"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t04-q3",
    "note_id": 4221877413,
    "course": "İngilizce",
    "topic": "Yardımcı fiil önceki eylemi temsil edebilir",
    "accepted_answers": [
      "too"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t04-q4",
    "note_id": 4104434080,
    "course": "İngilizce",
    "topic": "One ve ones için isim türünü izlemek",
    "accepted_answers": [
      "ones"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-ingilizce-t04-q5",
    "note_id": 4121211699,
    "course": "İngilizce",
    "topic": "One ve ones için isim türünü izlemek",
    "accepted_answers": [
      "so"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t01-q1",
    "note_id": 1096449552,
    "course": "Vatandaşlık",
    "topic": "Teklif ile kabul farklı çoğunluk ister",
    "accepted_answers": [
      "200"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t01-q2",
    "note_id": 1146782409,
    "course": "Vatandaşlık",
    "topic": "Teklif ile kabul farklı çoğunluk ister",
    "accepted_answers": [
      "360"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t01-q3",
    "note_id": 1130004790,
    "course": "Vatandaşlık",
    "topic": "Teklif ile kabul farklı çoğunluk ister",
    "accepted_answers": [
      "10"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t01-q4",
    "note_id": 1180337647,
    "course": "Vatandaşlık",
    "topic": "Halkoylamasında kabul oyunun etkisi",
    "accepted_answers": [
      "halkoyuna"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t01-q5",
    "note_id": 1163560028,
    "course": "Vatandaşlık",
    "topic": "Halkoylamasında kabul oyunun etkisi",
    "accepted_answers": [
      "üçte iki"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t02-q1",
    "note_id": 1847132307,
    "course": "Vatandaşlık",
    "topic": "Yayımlama süresi ile geri gönderme",
    "accepted_answers": [
      "15"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t02-q2",
    "note_id": 1863909926,
    "course": "Vatandaşlık",
    "topic": "Yayımlama süresi ile geri gönderme",
    "accepted_answers": [
      "bütçe"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t02-q3",
    "note_id": 1880687545,
    "course": "Vatandaşlık",
    "topic": "Yayımlama süresi ile geri gönderme",
    "accepted_answers": [
      "bir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t02-q4",
    "note_id": 1897465164,
    "course": "Vatandaşlık",
    "topic": "Aynen kabul ile değiştirerek kabul",
    "accepted_answers": [
      "301"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t02-q5",
    "note_id": 1914242783,
    "course": "Vatandaşlık",
    "topic": "Aynen kabul ile değiştirerek kabul",
    "accepted_answers": [
      "geri gönderme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t03-q1",
    "note_id": 3124334338,
    "course": "Vatandaşlık",
    "topic": "İptal kararı yeni kanun koymak değildir",
    "accepted_answers": [
      "kesin"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t03-q2",
    "note_id": 3107556719,
    "course": "Vatandaşlık",
    "topic": "İptal kararı yeni kanun koymak değildir",
    "accepted_answers": [
      "yasaktır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t03-q3",
    "note_id": 3090779100,
    "course": "Vatandaşlık",
    "topic": "İptal kararı yeni kanun koymak değildir",
    "accepted_answers": [
      "bağlayıcılık"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t03-q4",
    "note_id": 3074001481,
    "course": "Vatandaşlık",
    "topic": "Yürürlüğün ertelenmesi ve geçmişe etki",
    "accepted_answers": [
      "1"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t03-q5",
    "note_id": 3057223862,
    "course": "Vatandaşlık",
    "topic": "Yürürlüğün ertelenmesi ve geçmişe etki",
    "accepted_answers": [
      "bir yıllık"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t04-q1",
    "note_id": 3875017093,
    "course": "Vatandaşlık",
    "topic": "Bir sınırlama için tek koşul yetmez",
    "accepted_answers": [
      "kanun"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t04-q2",
    "note_id": 3824684236,
    "course": "Vatandaşlık",
    "topic": "Bir sınırlama için tek koşul yetmez",
    "accepted_answers": [
      "elverişlilik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t04-q3",
    "note_id": 3841461855,
    "course": "Vatandaşlık",
    "topic": "Bir sınırlama için tek koşul yetmez",
    "accepted_answers": [
      "özüne"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t04-q4",
    "note_id": 3791128998,
    "course": "Vatandaşlık",
    "topic": "Hakların özü ile düzenleme ayrımı",
    "accepted_answers": [
      "gereklilik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-vatandaslik-t04-q5",
    "note_id": 3807906617,
    "course": "Vatandaşlık",
    "topic": "Hakların özü ile düzenleme ayrımı",
    "accepted_answers": [
      "dar anlamda orantılılık"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t01-q1",
    "note_id": 3658516791,
    "course": "Müzecilik",
    "topic": "Açılma açısını nesneye uydurmak",
    "accepted_answers": [
      "beşiği"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t01-q2",
    "note_id": 3675294410,
    "course": "Müzecilik",
    "topic": "Açılma açısını nesneye uydurmak",
    "accepted_answers": [
      "mekanik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t01-q3",
    "note_id": 3692072029,
    "course": "Müzecilik",
    "topic": "Açılma açısını nesneye uydurmak",
    "accepted_answers": [
      "gerilme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t01-q4",
    "note_id": 3574628696,
    "course": "Müzecilik",
    "topic": "Temas malzemesini riske göre seçmek",
    "accepted_answers": [
      "riske"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t01-q5",
    "note_id": 3591406315,
    "course": "Müzecilik",
    "topic": "Temas malzemesini riske göre seçmek",
    "accepted_answers": [
      "aşınma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t02-q1",
    "note_id": 4066901876,
    "course": "Müzecilik",
    "topic": "Sık küçük kayıp ile seyrek büyük kayıp",
    "accepted_answers": [
      "2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t02-q2",
    "note_id": 4117234733,
    "course": "Müzecilik",
    "topic": "Sık küçük kayıp ile seyrek büyük kayıp",
    "accepted_answers": [
      "ilk"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t02-q3",
    "note_id": 4100457114,
    "course": "Müzecilik",
    "topic": "Sık küçük kayıp ile seyrek büyük kayıp",
    "accepted_answers": [
      "belirsizlik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t02-q4",
    "note_id": 4016569019,
    "course": "Müzecilik",
    "topic": "Önle, engelle, belirle ve yanıt ver",
    "accepted_answers": [
      "tespit"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t02-q5",
    "note_id": 3999791400,
    "course": "Müzecilik",
    "topic": "Önle, engelle, belirle ve yanıt ver",
    "accepted_answers": [
      "yanıt"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t03-q1",
    "note_id": 2537620749,
    "course": "Müzecilik",
    "topic": "Erişim kopyası ana dosyanın yerine geçmez",
    "accepted_answers": [
      "erişim"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t03-q2",
    "note_id": 2487287892,
    "course": "Müzecilik",
    "topic": "Erişim kopyası ana dosyanın yerine geçmez",
    "accepted_answers": [
      "sayısallaştırma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t03-q3",
    "note_id": 2504065511,
    "course": "Müzecilik",
    "topic": "Erişim kopyası ana dosyanın yerine geçmez",
    "accepted_answers": [
      "farklı baytlar"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t03-q4",
    "note_id": 2453732654,
    "course": "Müzecilik",
    "topic": "Kimlik, sağlama ve değişiklik kaydı",
    "accepted_answers": [
      "bayt"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t03-q5",
    "note_id": 2470510273,
    "course": "Müzecilik",
    "topic": "Kimlik, sağlama ve değişiklik kaydı",
    "accepted_answers": [
      "işlem geçmişi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t04-q1",
    "note_id": 581070570,
    "course": "Müzecilik",
    "topic": "Ziyaret süresi tek başına başarı değildir",
    "accepted_answers": [
      "kullanım güçlüğü"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t04-q2",
    "note_id": 564292951,
    "course": "Müzecilik",
    "topic": "Ziyaret süresi tek başına başarı değildir",
    "accepted_answers": [
      "çoklu kanıt"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t04-q3",
    "note_id": 547515332,
    "course": "Müzecilik",
    "topic": "Ziyaret süresi tek başına başarı değildir",
    "accepted_answers": [
      "yorum"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t04-q4",
    "note_id": 530737713,
    "course": "Müzecilik",
    "topic": "Erişim yollarını birlikte tasarlamak",
    "accepted_answers": [
      "altyazı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzecilik-t04-q5",
    "note_id": 513960094,
    "course": "Müzecilik",
    "topic": "Erişim yollarını birlikte tasarlamak",
    "accepted_answers": [
      "gerçek kullanım"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t01-q1",
    "note_id": 994142284,
    "course": "Coğrafya",
    "topic": "Kesit ve hız birlikte debiyi verir",
    "accepted_answers": [
      "30"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t01-q2",
    "note_id": 1044475141,
    "course": "Coğrafya",
    "topic": "Kesit ve hız birlikte debiyi verir",
    "accepted_answers": [
      "3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t01-q3",
    "note_id": 1027697522,
    "course": "Coğrafya",
    "topic": "Kesit ve hız birlikte debiyi verir",
    "accepted_answers": [
      "m³/s"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t01-q4",
    "note_id": 943809427,
    "course": "Coğrafya",
    "topic": "Yüz yıllık taşkın takvim değildir",
    "accepted_answers": [
      "2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t01-q5",
    "note_id": 927031808,
    "course": "Coğrafya",
    "topic": "Yüz yıllık taşkın takvim değildir",
    "accepted_answers": [
      "0,81"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t02-q1",
    "note_id": 3191120719,
    "course": "Coğrafya",
    "topic": "Dalga varış farkı uzaklığı taşır",
    "accepted_answers": [
      "60"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t02-q2",
    "note_id": 3207898338,
    "course": "Coğrafya",
    "topic": "Dalga varış farkı uzaklığı taşır",
    "accepted_answers": [
      "aday çember"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t02-q3",
    "note_id": 3224675957,
    "course": "Coğrafya",
    "topic": "Dalga varış farkı uzaklığı taşır",
    "accepted_answers": [
      "13"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t02-q4",
    "note_id": 3107232624,
    "course": "Coğrafya",
    "topic": "Sınır türü tehlikeyi tek başına tamamlamaz",
    "accepted_answers": [
      "transform"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t02-q5",
    "note_id": 3124010243,
    "course": "Coğrafya",
    "topic": "Sınır türü tehlikeyi tek başına tamamlamaz",
    "accepted_answers": [
      "şiddet"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t03-q1",
    "note_id": 3262455326,
    "course": "Coğrafya",
    "topic": "Gelen ışınımın hepsi soğurulmaz",
    "accepted_answers": [
      "400"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t03-q2",
    "note_id": 3245677707,
    "course": "Coğrafya",
    "topic": "Gelen ışınımın hepsi soğurulmaz",
    "accepted_answers": [
      "artırır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t03-q3",
    "note_id": 3228900088,
    "course": "Coğrafya",
    "topic": "Gelen ışınımın hepsi soğurulmaz",
    "accepted_answers": [
      "azalır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t03-q4",
    "note_id": 3346343421,
    "course": "Coğrafya",
    "topic": "Kısa ve uzun dalga akıları ayırmak",
    "accepted_answers": [
      "uzun"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t03-q5",
    "note_id": 3329565802,
    "course": "Coğrafya",
    "topic": "Kısa ve uzun dalga akıları ayırmak",
    "accepted_answers": [
      "enerji taşınımı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t04-q1",
    "note_id": 1557938313,
    "course": "Coğrafya",
    "topic": "Milimetre yağışı hacme dönüştürmek",
    "accepted_answers": [
      "20000"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t04-q2",
    "note_id": 1507605456,
    "course": "Coğrafya",
    "topic": "Milimetre yağışı hacme dönüştürmek",
    "accepted_answers": [
      "30000"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t04-q3",
    "note_id": 1524383075,
    "course": "Coğrafya",
    "topic": "Milimetre yağışı hacme dönüştürmek",
    "accepted_answers": [
      "yirmi",
      "20"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t04-q4",
    "note_id": 1608271170,
    "course": "Coğrafya",
    "topic": "Depo değişimini bütçeden çıkarmak",
    "accepted_answers": [
      "50"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-cografya-t04-q5",
    "note_id": 1625048789,
    "course": "Coğrafya",
    "topic": "Depo değişimini bütçeden çıkarmak",
    "accepted_answers": [
      "yeraltı suyu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t01-q1",
    "note_id": 2531052318,
    "course": "Tarih",
    "topic": "Kural yazmak uygulamayı kanıtlamak değildir",
    "accepted_answers": [
      "öngörülen"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t01-q2",
    "note_id": 2514274699,
    "course": "Tarih",
    "topic": "Kural yazmak uygulamayı kanıtlamak değildir",
    "accepted_answers": [
      "çapraz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t01-q3",
    "note_id": 2497497080,
    "course": "Tarih",
    "topic": "Kural yazmak uygulamayı kanıtlamak değildir",
    "accepted_answers": [
      "normatif"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t01-q4",
    "note_id": 2614940413,
    "course": "Tarih",
    "topic": "Kayıt üretiminin sessiz bıraktıkları",
    "accepted_answers": [
      "kapsam"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t01-q5",
    "note_id": 2598162794,
    "course": "Tarih",
    "topic": "Kayıt üretiminin sessiz bıraktıkları",
    "accepted_answers": [
      "eşleştirilmesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t02-q1",
    "note_id": 3975316133,
    "course": "Tarih",
    "topic": "Aynı bölge, değişen uluslararası düzen",
    "accepted_answers": [
      "Montrö"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t02-q2",
    "note_id": 3924983276,
    "course": "Tarih",
    "topic": "Aynı bölge, değişen uluslararası düzen",
    "accepted_answers": [
      "silahlandırılması"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t02-q3",
    "note_id": 3941760895,
    "course": "Tarih",
    "topic": "Aynı bölge, değişen uluslararası düzen",
    "accepted_answers": [
      "gemi türü"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t02-q4",
    "note_id": 3891428038,
    "course": "Tarih",
    "topic": "Diplomatik değişimi savaşa eşitlememek",
    "accepted_answers": [
      "önce"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t02-q5",
    "note_id": 3908205657,
    "course": "Tarih",
    "topic": "Diplomatik değişimi savaşa eşitlememek",
    "accepted_answers": [
      "konu kapsamının"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t03-q1",
    "note_id": 262739276,
    "course": "Tarih",
    "topic": "Dil ile hukukî kategori aynı değildir",
    "accepted_answers": [
      "dinî"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t03-q2",
    "note_id": 313072133,
    "course": "Tarih",
    "topic": "Dil ile hukukî kategori aynı değildir",
    "accepted_answers": [
      "Müslüman"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t03-q3",
    "note_id": 296294514,
    "course": "Tarih",
    "topic": "Dil ile hukukî kategori aynı değildir",
    "accepted_answers": [
      "hukukî ölçütü"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t03-q4",
    "note_id": 212406419,
    "course": "Tarih",
    "topic": "Zorunlu yer değiştirme ile gönüllü göç",
    "accepted_answers": [
      "zorunlu-gönüllü"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t03-q5",
    "note_id": 195628800,
    "course": "Tarih",
    "topic": "Zorunlu yer değiştirme ile gönüllü göç",
    "accepted_answers": [
      "temsil"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t04-q1",
    "note_id": 12176435,
    "course": "Tarih",
    "topic": "Belge türü ile yönetim dönüşümü",
    "accepted_answers": [
      "parlamento"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t04-q2",
    "note_id": 28954054,
    "course": "Tarih",
    "topic": "Belge türü ile yönetim dönüşümü",
    "accepted_answers": [
      "anakronizm"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t04-q3",
    "note_id": 45731673,
    "course": "Tarih",
    "topic": "Belge türü ile yönetim dönüşümü",
    "accepted_answers": [
      "hukukî-kurumsal"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t04-q4",
    "note_id": 62509292,
    "course": "Tarih",
    "topic": "Meşrutiyetin kesintileri ve yeniden açılış",
    "accepted_answers": [
      "İkinci"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tarih-t04-q5",
    "note_id": 79286911,
    "course": "Tarih",
    "topic": "Meşrutiyetin kesintileri ve yeniden açılış",
    "accepted_answers": [
      "uygulama"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t01-q1",
    "note_id": 302496939,
    "course": "Kimya",
    "topic": "Toplam basıncı bileşenlere ayırmak",
    "accepted_answers": [
      "6"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t01-q2",
    "note_id": 319274558,
    "course": "Kimya",
    "topic": "Toplam basıncı bileşenlere ayırmak",
    "accepted_answers": [
      "0,8"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t01-q3",
    "note_id": 336052177,
    "course": "Kimya",
    "topic": "Toplam basıncı bileşenlere ayırmak",
    "accepted_answers": [
      "değişmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t01-q4",
    "note_id": 352829796,
    "course": "Kimya",
    "topic": "Suyun üzerinde toplanan gaz",
    "accepted_answers": [
      "736"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t01-q5",
    "note_id": 369607415,
    "course": "Kimya",
    "topic": "Suyun üzerinde toplanan gaz",
    "accepted_answers": [
      "5/3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t02-q1",
    "note_id": 747235848,
    "course": "Kimya",
    "topic": "Denge derişimini başlangıç derişiminden ayırmak",
    "accepted_answers": [
      "10⁻³"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t02-q2",
    "note_id": 797568705,
    "course": "Kimya",
    "topic": "Denge derişimini başlangıç derişiminden ayırmak",
    "accepted_answers": [
      "1"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t02-q3",
    "note_id": 780791086,
    "course": "Kimya",
    "topic": "Denge derişimini başlangıç derişiminden ayırmak",
    "accepted_answers": [
      "birinci asit"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t02-q4",
    "note_id": 831123943,
    "course": "Kimya",
    "topic": "Seyreltme oranı ile pH değişimi",
    "accepted_answers": [
      "1"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t02-q5",
    "note_id": 814346324,
    "course": "Kimya",
    "topic": "Seyreltme oranı ile pH değişimi",
    "accepted_answers": [
      "geçerli değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t03-q1",
    "note_id": 3476568193,
    "course": "Kimya",
    "topic": "Çarpışan her tanecik tepkime vermez",
    "accepted_answers": [
      "sabit"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t03-q2",
    "note_id": 3426235336,
    "course": "Kimya",
    "topic": "Çarpışan her tanecik tepkime vermez",
    "accepted_answers": [
      "etkin"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t03-q3",
    "note_id": 3443012955,
    "course": "Kimya",
    "topic": "Çarpışan her tanecik tepkime vermez",
    "accepted_answers": [
      "dört",
      "4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t03-q4",
    "note_id": 3526901050,
    "course": "Kimya",
    "topic": "Katalizör hız ile dengeyi farklı etkiler",
    "accepted_answers": [
      "değişmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t03-q5",
    "note_id": 3543678669,
    "course": "Kimya",
    "topic": "Katalizör hız ile dengeyi farklı etkiler",
    "accepted_answers": [
      "değiştirmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t04-q1",
    "note_id": 2533123158,
    "course": "Kimya",
    "topic": "Bağlantı değişimi mi, uzayda yerleşim mi?",
    "accepted_answers": [
      "yapı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t04-q2",
    "note_id": 2516345539,
    "course": "Kimya",
    "topic": "Bağlantı değişimi mi, uzayda yerleşim mi?",
    "accepted_answers": [
      "mümkün değildir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t04-q3",
    "note_id": 2499567920,
    "course": "Kimya",
    "topic": "Bağlantı değişimi mi, uzayda yerleşim mi?",
    "accepted_answers": [
      "aynıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t04-q4",
    "note_id": 2617011253,
    "course": "Kimya",
    "topic": "Ayna görüntüsünün çakışmaması",
    "accepted_answers": [
      "kiral"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-kimya-t04-q5",
    "note_id": 2600233634,
    "course": "Kimya",
    "topic": "Ayna görüntüsünün çakışmaması",
    "accepted_answers": [
      "enantiyomer"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t01-q1",
    "note_id": 3322229021,
    "course": "Biyoloji",
    "topic": "Üçlü kodda çerçevenin başlangıcı",
    "accepted_answers": [
      "29"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t01-q2",
    "note_id": 3271896164,
    "course": "Biyoloji",
    "topic": "Üçlü kodda çerçevenin başlangıcı",
    "accepted_answers": [
      "5′→3′"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t01-q3",
    "note_id": 3288673783,
    "course": "Biyoloji",
    "topic": "Üçlü kodda çerçevenin başlangıcı",
    "accepted_answers": [
      "eş anlamlılık"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t01-q4",
    "note_id": 3238340926,
    "course": "Biyoloji",
    "topic": "Mutasyonun etkisi değişimin yerine bağlıdır",
    "accepted_answers": [
      "okuma çerçevesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t01-q5",
    "note_id": 3255118545,
    "course": "Biyoloji",
    "topic": "Mutasyonun etkisi değişimin yerine bağlıdır",
    "accepted_answers": [
      "sessiz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t02-q1",
    "note_id": 3030788342,
    "course": "Biyoloji",
    "topic": "Suyun yönünü tek bir derişimle belirlememek",
    "accepted_answers": [
      "A’dan B’ye"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t02-q2",
    "note_id": 3014010723,
    "course": "Biyoloji",
    "topic": "Suyun yönünü tek bir derişimle belirlememek",
    "accepted_answers": [
      "−0,3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t02-q3",
    "note_id": 2997233104,
    "course": "Biyoloji",
    "topic": "Suyun yönünü tek bir derişimle belirlememek",
    "accepted_answers": [
      "negatif"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t02-q4",
    "note_id": 3114676437,
    "course": "Biyoloji",
    "topic": "Stoma açıklığında karbon ve su maliyeti",
    "accepted_answers": [
      "CO₂"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t02-q5",
    "note_id": 3097898818,
    "course": "Biyoloji",
    "topic": "Stoma açıklığında karbon ve su maliyeti",
    "accepted_answers": [
      "artar"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t03-q1",
    "note_id": 360438087,
    "course": "Biyoloji",
    "topic": "Taşıma kapasitesi büyümeyi nasıl sınırlar?",
    "accepted_answers": [
      "0"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t03-q2",
    "note_id": 377215706,
    "course": "Biyoloji",
    "topic": "Taşıma kapasitesi büyümeyi nasıl sınırlar?",
    "accepted_answers": [
      "1/2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t03-q3",
    "note_id": 393993325,
    "course": "Biyoloji",
    "topic": "Taşıma kapasitesi büyümeyi nasıl sınırlar?",
    "accepted_answers": [
      "32"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t03-q4",
    "note_id": 276549992,
    "course": "Biyoloji",
    "topic": "Yoğunluk ve dış koşulların ayrı etkileri",
    "accepted_answers": [
      "yoğunluğa"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t03-q5",
    "note_id": 293327611,
    "course": "Biyoloji",
    "topic": "Yoğunluk ve dış koşulların ayrı etkileri",
    "accepted_answers": [
      "negatif"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t04-q1",
    "note_id": 1244901032,
    "course": "Biyoloji",
    "topic": "Antijen tanımadan klonal genişlemeye",
    "accepted_answers": [
      "plazma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t04-q2",
    "note_id": 1295233889,
    "course": "Biyoloji",
    "topic": "Antijen tanımadan klonal genişlemeye",
    "accepted_answers": [
      "klonal genişleme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t04-q3",
    "note_id": 1278456270,
    "course": "Biyoloji",
    "topic": "Antijen tanımadan klonal genişlemeye",
    "accepted_answers": [
      "sitotoksik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t04-q4",
    "note_id": 1328789127,
    "course": "Biyoloji",
    "topic": "İkinci karşılaşmada değişen yanıt",
    "accepted_answers": [
      "bellek"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-biyoloji-t04-q5",
    "note_id": 1312011508,
    "course": "Biyoloji",
    "topic": "İkinci karşılaşmada değişen yanıt",
    "accepted_answers": [
      "çapraz tanıma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t01-q1",
    "note_id": 1961388527,
    "course": "Tıp",
    "topic": "Elektriksel işaret kasılmanın kendisi değildir",
    "accepted_answers": [
      "QRS"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t01-q2",
    "note_id": 1978166146,
    "course": "Tıp",
    "topic": "Elektriksel işaret kasılmanın kendisi değildir",
    "accepted_answers": [
      "atriyumların"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t01-q3",
    "note_id": 1994943765,
    "course": "Tıp",
    "topic": "Elektriksel işaret kasılmanın kendisi değildir",
    "accepted_answers": [
      "mekanik işlev"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t01-q4",
    "note_id": 1877500432,
    "course": "Tıp",
    "topic": "Basınç farkı kapakların durumunu değiştirir",
    "accepted_answers": [
      "değişmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t01-q5",
    "note_id": 1894278051,
    "course": "Tıp",
    "topic": "Basınç farkı kapakların durumunu değiştirir",
    "accepted_answers": [
      "aşmalıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t02-q1",
    "note_id": 1699665004,
    "course": "Tıp",
    "topic": "Yüksek glukoz ile insülin yanıtı",
    "accepted_answers": [
      "beta"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t02-q2",
    "note_id": 1749997861,
    "course": "Tıp",
    "topic": "Yüksek glukoz ile insülin yanıtı",
    "accepted_answers": [
      "direnci"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t02-q3",
    "note_id": 1733220242,
    "course": "Tıp",
    "topic": "Yüksek glukoz ile insülin yanıtı",
    "accepted_answers": [
      "GLUT4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t02-q4",
    "note_id": 1649332147,
    "course": "Tıp",
    "topic": "Açlıkta karşı düzenleyici yanıt",
    "accepted_answers": [
      "glukagon"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t02-q5",
    "note_id": 1632554528,
    "course": "Tıp",
    "topic": "Açlıkta karşı düzenleyici yanıt",
    "accepted_answers": [
      "glukoz-6-fosfataz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t03-q1",
    "note_id": 1329451717,
    "course": "Tıp",
    "topic": "Aynı kokleada farklı frekansların yeri",
    "accepted_answers": [
      "tabanına"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t03-q2",
    "note_id": 1279118860,
    "course": "Tıp",
    "topic": "Aynı kokleada farklı frekansların yeri",
    "accepted_answers": [
      "frekans"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t03-q3",
    "note_id": 1295896479,
    "course": "Tıp",
    "topic": "Aynı kokleada farklı frekansların yeri",
    "accepted_answers": [
      "mekanik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t03-q4",
    "note_id": 1245563622,
    "course": "Tıp",
    "topic": "Işık algısında beklenmeyen elektriksel yön",
    "accepted_answers": [
      "hiperpolarize"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t03-q5",
    "note_id": 1262341241,
    "course": "Tıp",
    "topic": "Işık algısında beklenmeyen elektriksel yön",
    "accepted_answers": [
      "çubuk"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t04-q1",
    "note_id": 578768962,
    "course": "Tıp",
    "topic": "Su geri emilimi ile filtrasyon aynı süreç değildir",
    "accepted_answers": [
      "akuaporin-2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t04-q2",
    "note_id": 561991343,
    "course": "Tıp",
    "topic": "Su geri emilimi ile filtrasyon aynı süreç değildir",
    "accepted_answers": [
      "artırabilir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t04-q3",
    "note_id": 545213724,
    "course": "Tıp",
    "topic": "Su geri emilimi ile filtrasyon aynı süreç değildir",
    "accepted_answers": [
      "artması"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t04-q4",
    "note_id": 528436105,
    "course": "Tıp",
    "topic": "Düşük perfüzyona karşı çok basamaklı yanıt",
    "accepted_answers": [
      "renin"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-tip-t04-q5",
    "note_id": 511658486,
    "course": "Tıp",
    "topic": "Düşük perfüzyona karşı çok basamaklı yanıt",
    "accepted_answers": [
      "sodyum"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t01-q1",
    "note_id": 3015466386,
    "course": "Astronomi",
    "topic": "Daha küçük kadir neden daha parlaktır?",
    "accepted_answers": [
      "100"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t01-q2",
    "note_id": 2998688767,
    "course": "Astronomi",
    "topic": "Daha küçük kadir neden daha parlaktır?",
    "accepted_answers": [
      "5"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t01-q3",
    "note_id": 2981911148,
    "course": "Astronomi",
    "topic": "Daha küçük kadir neden daha parlaktır?",
    "accepted_answers": [
      "0,158"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t01-q4",
    "note_id": 2965133529,
    "course": "Astronomi",
    "topic": "On parseklik ortak karşılaştırma",
    "accepted_answers": [
      "7"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t01-q5",
    "note_id": 2948355910,
    "course": "Astronomi",
    "topic": "On parseklik ortak karşılaştırma",
    "accepted_answers": [
      "1000"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t02-q1",
    "note_id": 1776436153,
    "course": "Astronomi",
    "topic": "Kaçış koşulunda toplam enerji",
    "accepted_answers": [
      "etki etmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t02-q2",
    "note_id": 1726103296,
    "course": "Astronomi",
    "topic": "Kaçış koşulunda toplam enerji",
    "accepted_answers": [
      "2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t02-q3",
    "note_id": 1742880915,
    "course": "Astronomi",
    "topic": "Kaçış koşulunda toplam enerji",
    "accepted_answers": [
      "1/√2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t02-q4",
    "note_id": 1826769010,
    "course": "Astronomi",
    "topic": "Kütle ve yarıçapı birlikte ölçeklemek",
    "accepted_answers": [
      "3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t02-q5",
    "note_id": 1843546629,
    "course": "Astronomi",
    "topic": "Kütle ve yarıçapı birlikte ölçeklemek",
    "accepted_answers": [
      "√2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t03-q1",
    "note_id": 3347293984,
    "course": "Astronomi",
    "topic": "Kırmızıya kaymada dalga boyu oranı",
    "accepted_answers": [
      "0,5"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t03-q2",
    "note_id": 3397626841,
    "course": "Astronomi",
    "topic": "Kırmızıya kaymada dalga boyu oranı",
    "accepted_answers": [
      "3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t03-q3",
    "note_id": 3380849222,
    "course": "Astronomi",
    "topic": "Kırmızıya kaymada dalga boyu oranı",
    "accepted_answers": [
      "1/3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t03-q4",
    "note_id": 3431182079,
    "course": "Astronomi",
    "topic": "Hubble bağıntısının kullanım sınırı",
    "accepted_answers": [
      "20"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t03-q5",
    "note_id": 3414404460,
    "course": "Astronomi",
    "topic": "Hubble bağıntısının kullanım sınırı",
    "accepted_answers": [
      "özel"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t04-q1",
    "note_id": 103118655,
    "course": "Astronomi",
    "topic": "Gök kutbunun yüksekliğini yerden okumak",
    "accepted_answers": [
      "kırk",
      "40"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t04-q2",
    "note_id": 119896274,
    "course": "Astronomi",
    "topic": "Gök kutbunun yüksekliğini yerden okumak",
    "accepted_answers": [
      "zenit"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t04-q3",
    "note_id": 136673893,
    "course": "Astronomi",
    "topic": "Gök kutbunun yüksekliğini yerden okumak",
    "accepted_answers": [
      "deklinasyon"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t04-q4",
    "note_id": 19230560,
    "course": "Astronomi",
    "topic": "Üst geçişte zenite uzaklık",
    "accepted_answers": [
      "70"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-astronomi-t04-q5",
    "note_id": 36008179,
    "course": "Astronomi",
    "topic": "Üst geçişte zenite uzaklık",
    "accepted_answers": [
      "yıldız batmaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t01-q1",
    "note_id": 2297988804,
    "course": "Müzik",
    "topic": "En alttaki ses her zaman kök değildir",
    "accepted_answers": [
      "birinci"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t01-q2",
    "note_id": 2348321661,
    "course": "Müzik",
    "topic": "En alttaki ses her zaman kök değildir",
    "accepted_answers": [
      "akorun beşlisi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t01-q3",
    "note_id": 2331544042,
    "course": "Müzik",
    "topic": "En alttaki ses her zaman kök değildir",
    "accepted_answers": [
      "değiştirmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t01-q4",
    "note_id": 2247655947,
    "course": "Müzik",
    "topic": "Rakamlar basa göre aralığı anlatır",
    "accepted_answers": [
      "6/4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t01-q5",
    "note_id": 2230878328,
    "course": "Müzik",
    "topic": "Rakamlar basa göre aralığı anlatır",
    "accepted_answers": [
      "4/2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t02-q1",
    "note_id": 901239495,
    "course": "Müzik",
    "topic": "Donanım bir dizinin ortak değiştiricilerini taşır",
    "accepted_answers": [
      "1"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t02-q2",
    "note_id": 918017114,
    "course": "Müzik",
    "topic": "Donanım bir dizinin ortak değiştiricilerini taşır",
    "accepted_answers": [
      "re"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t02-q3",
    "note_id": 934794733,
    "course": "Müzik",
    "topic": "Donanım bir dizinin ortak değiştiricilerini taşır",
    "accepted_answers": [
      "fa"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t02-q4",
    "note_id": 817351400,
    "course": "Müzik",
    "topic": "İlgili minörü merkezden bulmak",
    "accepted_answers": [
      "mi minör"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t02-q5",
    "note_id": 834129019,
    "course": "Müzik",
    "topic": "İlgili minörü merkezden bulmak",
    "accepted_answers": [
      "0"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t03-q1",
    "note_id": 3571589750,
    "course": "Müzik",
    "topic": "Aynı süreyi farklı sayıda bölmek",
    "accepted_answers": [
      "1/6"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t03-q2",
    "note_id": 3554812131,
    "course": "Müzik",
    "topic": "Aynı süreyi farklı sayıda bölmek",
    "accepted_answers": [
      "1/3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t03-q3",
    "note_id": 3538034512,
    "course": "Müzik",
    "topic": "Aynı süreyi farklı sayıda bölmek",
    "accepted_answers": [
      "gelmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t03-q4",
    "note_id": 3655477845,
    "course": "Müzik",
    "topic": "İkiye karşı üçte ortak bölümü kurmak",
    "accepted_answers": [
      "6"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t03-q5",
    "note_id": 3638700226,
    "course": "Müzik",
    "topic": "İkiye karşı üçte ortak bölümü kurmak",
    "accepted_answers": [
      "çakışmaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t04-q1",
    "note_id": 220067489,
    "course": "Müzik",
    "topic": "Aynı tuş, farklı yazım",
    "accepted_answers": [
      "tonal işlevin"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t04-q2",
    "note_id": 169734632,
    "course": "Müzik",
    "topic": "Aynı tuş, farklı yazım",
    "accepted_answers": [
      "artmış dörtlü"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t04-q3",
    "note_id": 186512251,
    "course": "Müzik",
    "topic": "Aynı tuş, farklı yazım",
    "accepted_answers": [
      "eksilmiş beşli"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t04-q4",
    "note_id": 270400346,
    "course": "Müzik",
    "topic": "Aralık sayısı harflerden başlar",
    "accepted_answers": [
      "3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-muzik-t04-q5",
    "note_id": 287177965,
    "course": "Müzik",
    "topic": "Aralık sayısı harflerden başlar",
    "accepted_answers": [
      "harfleri"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t01-q1",
    "note_id": 2463186161,
    "course": "Sanat",
    "topic": "Negatif kalıp ve pozitif döküm",
    "accepted_answers": [
      "negatif"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t01-q2",
    "note_id": 2412853304,
    "course": "Sanat",
    "topic": "Negatif kalıp ve pozitif döküm",
    "accepted_answers": [
      "pozitif"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t01-q3",
    "note_id": 2429630923,
    "course": "Sanat",
    "topic": "Negatif kalıp ve pozitif döküm",
    "accepted_answers": [
      "parçalama"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t01-q4",
    "note_id": 2513519018,
    "course": "Sanat",
    "topic": "Mumun yerine metal geçmesi",
    "accepted_answers": [
      "uzaklaştırılması"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t01-q5",
    "note_id": 2530296637,
    "course": "Sanat",
    "topic": "Mumun yerine metal geçmesi",
    "accepted_answers": [
      "gaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t02-q1",
    "note_id": 1055276170,
    "course": "Sanat",
    "topic": "Kurutma ile pişirim aynı dönüşüm değildir",
    "accepted_answers": [
      "kurutma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t02-q2",
    "note_id": 1038498551,
    "course": "Sanat",
    "topic": "Kurutma ile pişirim aynı dönüşüm değildir",
    "accepted_answers": [
      "çatlama"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t02-q3",
    "note_id": 1021720932,
    "course": "Sanat",
    "topic": "Kurutma ile pişirim aynı dönüşüm değildir",
    "accepted_answers": [
      "farklı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t02-q4",
    "note_id": 1004943313,
    "course": "Sanat",
    "topic": "Sırın yüzey ve bünye ilişkisi",
    "accepted_answers": [
      "camsı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t02-q5",
    "note_id": 988165694,
    "course": "Sanat",
    "topic": "Sırın yüzey ve bünye ilişkisi",
    "accepted_answers": [
      "çatlaklarına"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t03-q1",
    "note_id": 3584082203,
    "course": "Sanat",
    "topic": "Ekrandaki ışık ile baskıdaki boya",
    "accepted_answers": [
      "toplamsal"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t03-q2",
    "note_id": 3600859822,
    "course": "Sanat",
    "topic": "Ekrandaki ışık ile baskıdaki boya",
    "accepted_answers": [
      "siyah"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t03-q3",
    "note_id": 3617637441,
    "course": "Sanat",
    "topic": "Ekrandaki ışık ile baskıdaki boya",
    "accepted_answers": [
      "profil"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t03-q4",
    "note_id": 3634415060,
    "course": "Sanat",
    "topic": "Gam dışı rengin dönüşümü",
    "accepted_answers": [
      "gamı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t03-q5",
    "note_id": 3651192679,
    "course": "Sanat",
    "topic": "Gam dışı rengin dönüşümü",
    "accepted_answers": [
      "eşlemesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t04-q1",
    "note_id": 2181395092,
    "course": "Sanat",
    "topic": "Histogram nerede ne olduğunu söylemez",
    "accepted_answers": [
      "konumunu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t04-q2",
    "note_id": 2231727949,
    "course": "Sanat",
    "topic": "Histogram nerede ne olduğunu söylemez",
    "accepted_answers": [
      "aynı kalır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t04-q3",
    "note_id": 2214950330,
    "course": "Sanat",
    "topic": "Histogram nerede ne olduğunu söylemez",
    "accepted_answers": [
      "kaydedilen ayrıntı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t04-q4",
    "note_id": 2131062235,
    "course": "Sanat",
    "topic": "Uçta yığılan değer ve ayrıntı kaybı",
    "accepted_answers": [
      "kırpılma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-sanat-t04-q5",
    "note_id": 2114284616,
    "course": "Sanat",
    "topic": "Uçta yığılan değer ve ayrıntı kaybı",
    "accepted_answers": [
      "yeniden kurmaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t01-q1",
    "note_id": 1140883410,
    "course": "Felsefe",
    "topic": "Hepsi değil ile hiçbiri aynı değildir",
    "accepted_answers": [
      "savunmamasıdır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t01-q2",
    "note_id": 1124105791,
    "course": "Felsefe",
    "topic": "Hepsi değil ile hiçbiri aynı değildir",
    "accepted_answers": [
      "eksik durumdadır"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t01-q3",
    "note_id": 1107328172,
    "course": "Felsefe",
    "topic": "Hepsi değil ile hiçbiri aynı değildir",
    "accepted_answers": [
      "2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t01-q4",
    "note_id": 1090550553,
    "course": "Felsefe",
    "topic": "Her biri için bir nesne mi, herkes için tek nesne mi?",
    "accepted_answers": [
      "garanti etmez"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t01-q5",
    "note_id": 1073772934,
    "course": "Felsefe",
    "topic": "Her biri için bir nesne mi, herkes için tek nesne mi?",
    "accepted_answers": [
      "∀x∃y Rxy"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t02-q1",
    "note_id": 4238397177,
    "course": "Felsefe",
    "topic": "Bir ilişkinin özelliklerini ayırmak",
    "accepted_answers": [
      "simetrik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t02-q2",
    "note_id": 4188064320,
    "course": "Felsefe",
    "topic": "Bir ilişkinin özelliklerini ayırmak",
    "accepted_answers": [
      "geçişlilik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t02-q3",
    "note_id": 4204841939,
    "course": "Felsefe",
    "topic": "Bir ilişkinin özelliklerini ayırmak",
    "accepted_answers": [
      "yansıma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t02-q4",
    "note_id": 4288730034,
    "course": "Felsefe",
    "topic": "Evrensel iddiayı tek örnekle sınamak",
    "accepted_answers": [
      "geçişli"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t02-q5",
    "note_id": 10540357,
    "course": "Felsefe",
    "topic": "Evrensel iddiayı tek örnekle sınamak",
    "accepted_answers": [
      "simetrik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t03-q1",
    "note_id": 1472711008,
    "course": "Felsefe",
    "topic": "Gözlenebilir sonuçla risk almak",
    "accepted_answers": [
      "sınanma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t03-q2",
    "note_id": 1523043865,
    "course": "Felsefe",
    "topic": "Gözlenebilir sonuçla risk almak",
    "accepted_answers": [
      "yanlışlanabilirlik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t03-q3",
    "note_id": 1506266246,
    "course": "Felsefe",
    "topic": "Gözlenebilir sonuçla risk almak",
    "accepted_answers": [
      "yardımcı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t03-q4",
    "note_id": 1556599103,
    "course": "Felsefe",
    "topic": "Tek başarısız ölçüm bütün modeli bitirir mi?",
    "accepted_answers": [
      "ad hoc"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t03-q5",
    "note_id": 1539821484,
    "course": "Felsefe",
    "topic": "Tek başarısız ölçüm bütün modeli bitirir mi?",
    "accepted_answers": [
      "bağımsız"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t04-q1",
    "note_id": 2523502975,
    "course": "Felsefe",
    "topic": "Engel bulunmaması ile yapabilme gücü",
    "accepted_answers": [
      "negatif"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t04-q2",
    "note_id": 2540280594,
    "course": "Felsefe",
    "topic": "Engel bulunmaması ile yapabilme gücü",
    "accepted_answers": [
      "pozitif"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t04-q3",
    "note_id": 2557058213,
    "course": "Felsefe",
    "topic": "Engel bulunmaması ile yapabilme gücü",
    "accepted_answers": [
      "olanak"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t04-q4",
    "note_id": 2439614880,
    "course": "Felsefe",
    "topic": "Özgürlük çatışmasını kavramla çözmek",
    "accepted_answers": [
      "gerçekleştirebilme olanağı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-felsefe-t04-q5",
    "note_id": 2456392499,
    "course": "Felsefe",
    "topic": "Özgürlük çatışmasını kavramla çözmek",
    "accepted_answers": [
      "anlam"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t01-q1",
    "note_id": 3433898785,
    "course": "Edebiyat",
    "topic": "Bağlaç yalnız ekleme yapmaz",
    "accepted_answers": [
      "sınırlama"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t01-q2",
    "note_id": 3383565928,
    "course": "Edebiyat",
    "topic": "Bağlaç yalnız ekleme yapmaz",
    "accepted_answers": [
      "Bu yüzden"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t01-q3",
    "note_id": 3400343547,
    "course": "Edebiyat",
    "topic": "Bağlaç yalnız ekleme yapmaz",
    "accepted_answers": [
      "art gönderim"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t01-q4",
    "note_id": 3484231642,
    "course": "Edebiyat",
    "topic": "Gönderim zincirini takip etmek",
    "accepted_answers": [
      "gönderim"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t01-q5",
    "note_id": 3501009261,
    "course": "Edebiyat",
    "topic": "Gönderim zincirini takip etmek",
    "accepted_answers": [
      "gönderim karşılığı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t02-q1",
    "note_id": 2025988794,
    "course": "Edebiyat",
    "topic": "Yargıyı metin içi kanıtla desteklemek",
    "accepted_answers": [
      "gerekçeli"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t02-q2",
    "note_id": 2009211175,
    "course": "Edebiyat",
    "topic": "Yargıyı metin içi kanıtla desteklemek",
    "accepted_answers": [
      "ölçüt"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t02-q3",
    "note_id": 1992433556,
    "course": "Edebiyat",
    "topic": "Yargıyı metin içi kanıtla desteklemek",
    "accepted_answers": [
      "güvenilirlik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t02-q4",
    "note_id": 1975655937,
    "course": "Edebiyat",
    "topic": "Değerlendirme ile tanıtımı ayırmak",
    "accepted_answers": [
      "tanıtma"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t02-q5",
    "note_id": 1958878318,
    "course": "Edebiyat",
    "topic": "Değerlendirme ile tanıtımı ayırmak",
    "accepted_answers": [
      "ölçüt-amaç uyumu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t03-q1",
    "note_id": 2619539915,
    "course": "Edebiyat",
    "topic": "Eğilimleri tek sözcükle etiketlememek",
    "accepted_answers": [
      "natüralist"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t03-q2",
    "note_id": 2636317534,
    "course": "Edebiyat",
    "topic": "Eğilimleri tek sözcükle etiketlememek",
    "accepted_answers": [
      "anlatım özellikleri"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t03-q3",
    "note_id": 2653095153,
    "course": "Edebiyat",
    "topic": "Eğilimleri tek sözcükle etiketlememek",
    "accepted_answers": [
      "aşırı genelleme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t03-q4",
    "note_id": 2669872772,
    "course": "Edebiyat",
    "topic": "Çevrenin açıklayıcı rolünü incelemek",
    "accepted_answers": [
      "ampirik sınama"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t03-q5",
    "note_id": 2686650391,
    "course": "Edebiyat",
    "topic": "Çevrenin açıklayıcı rolünü incelemek",
    "accepted_answers": [
      "birlikte bulunabilmesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t04-q1",
    "note_id": 1216852804,
    "course": "Edebiyat",
    "topic": "Söylenmeyen bölümün bağlamdan tamamlanması",
    "accepted_answers": [
      "eksilti"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t04-q2",
    "note_id": 1267185661,
    "course": "Edebiyat",
    "topic": "Söylenmeyen bölümün bağlamdan tamamlanması",
    "accepted_answers": [
      "eksilti"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t04-q3",
    "note_id": 1250408042,
    "course": "Edebiyat",
    "topic": "Söylenmeyen bölümün bağlamdan tamamlanması",
    "accepted_answers": [
      "anlam belirsizliği"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t04-q4",
    "note_id": 1166519947,
    "course": "Edebiyat",
    "topic": "Karşıtlık ve bir arada duran zıtlık",
    "accepted_answers": [
      "oksimoron"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-edebiyat-t04-q5",
    "note_id": 1149742328,
    "course": "Edebiyat",
    "topic": "Karşıtlık ve bir arada duran zıtlık",
    "accepted_answers": [
      "tezat"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t01-q1",
    "note_id": 2227193223,
    "course": "Matematik",
    "topic": "Merkezi denklemden ayırmak",
    "accepted_answers": [
      "6"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t01-q2",
    "note_id": 2243970842,
    "course": "Matematik",
    "topic": "Merkezi denklemden ayırmak",
    "accepted_answers": [
      "−12"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t01-q3",
    "note_id": 2260748461,
    "course": "Matematik",
    "topic": "Merkezi denklemden ayırmak",
    "accepted_answers": [
      "5"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t01-q4",
    "note_id": 2143305128,
    "course": "Matematik",
    "topic": "Doğru çembere ne zaman teğettir?",
    "accepted_answers": [
      "−22"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t01-q5",
    "note_id": 2160082747,
    "course": "Matematik",
    "topic": "Doğru çembere ne zaman teğettir?",
    "accepted_answers": [
      "20"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t02-q1",
    "note_id": 3623942532,
    "course": "Matematik",
    "topic": "Limit ile noktadaki değeri ayırmak",
    "accepted_answers": [
      "dört",
      "4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t02-q2",
    "note_id": 3674275389,
    "course": "Matematik",
    "topic": "Limit ile noktadaki değeri ayırmak",
    "accepted_answers": [
      "2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t02-q3",
    "note_id": 3657497770,
    "course": "Matematik",
    "topic": "Limit ile noktadaki değeri ayırmak",
    "accepted_answers": [
      "2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t02-q4",
    "note_id": 3573609675,
    "course": "Matematik",
    "topic": "Birleşme noktasında türev eşleştirmek",
    "accepted_answers": [
      "−4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t02-q5",
    "note_id": 3556832056,
    "course": "Matematik",
    "topic": "Birleşme noktasında türev eşleştirmek",
    "accepted_answers": [
      "3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t03-q1",
    "note_id": 894016861,
    "course": "Matematik",
    "topic": "İntegralde birbirini götüren bölgeler",
    "accepted_answers": [
      "5/2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t03-q2",
    "note_id": 843684004,
    "course": "Matematik",
    "topic": "İntegralde birbirini götüren bölgeler",
    "accepted_answers": [
      "0"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t03-q3",
    "note_id": 860461623,
    "course": "Matematik",
    "topic": "İntegralde birbirini götüren bölgeler",
    "accepted_answers": [
      "8"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t03-q4",
    "note_id": 810128766,
    "course": "Matematik",
    "topic": "İki eğri arasında üstte olanı seçmek",
    "accepted_answers": [
      "4/3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t03-q5",
    "note_id": 826906385,
    "course": "Matematik",
    "topic": "İki eğri arasında üstte olanı seçmek",
    "accepted_answers": [
      "−14"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t04-q1",
    "note_id": 179687930,
    "course": "Matematik",
    "topic": "Olasılıkla ağırlıklandırılmış kazanç",
    "accepted_answers": [
      "3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t04-q2",
    "note_id": 162910311,
    "course": "Matematik",
    "topic": "Olasılıkla ağırlıklandırılmış kazanç",
    "accepted_answers": [
      "20"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t04-q3",
    "note_id": 146132692,
    "course": "Matematik",
    "topic": "Olasılıkla ağırlıklandırılmış kazanç",
    "accepted_answers": [
      "bir",
      "1"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t04-q4",
    "note_id": 129355073,
    "course": "Matematik",
    "topic": "Doğrusal dönüşümde saçılma",
    "accepted_answers": [
      "36"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-matematik-t04-q5",
    "note_id": 112577454,
    "course": "Matematik",
    "topic": "Doğrusal dönüşümde saçılma",
    "accepted_answers": [
      "5"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t01-q1",
    "note_id": 147178075,
    "course": "Fizik",
    "topic": "Pil bağlıyken ve ayrıyken farklı sabitler",
    "accepted_answers": [
      "200"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t01-q2",
    "note_id": 163955694,
    "course": "Fizik",
    "topic": "Pil bağlıyken ve ayrıyken farklı sabitler",
    "accepted_answers": [
      "1/3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t01-q3",
    "note_id": 180733313,
    "course": "Fizik",
    "topic": "Pil bağlıyken ve ayrıyken farklı sabitler",
    "accepted_answers": [
      "2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t01-q4",
    "note_id": 197510932,
    "course": "Fizik",
    "topic": "Bağlantı türü enerji paylaşımını belirler",
    "accepted_answers": [
      "2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t01-q5",
    "note_id": 214288551,
    "course": "Fizik",
    "topic": "Bağlantı türü enerji paylaşımını belirler",
    "accepted_answers": [
      "1/2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t02-q1",
    "note_id": 3686239736,
    "course": "Fizik",
    "topic": "Alan değil, akı değişimi belirleyicidir",
    "accepted_answers": [
      "20"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t02-q2",
    "note_id": 3736572593,
    "course": "Fizik",
    "topic": "Alan değil, akı değişimi belirleyicidir",
    "accepted_answers": [
      "0,01"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t02-q3",
    "note_id": 3719794974,
    "course": "Fizik",
    "topic": "Alan değil, akı değişimi belirleyicidir",
    "accepted_answers": [
      "0"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t02-q4",
    "note_id": 3770127831,
    "course": "Fizik",
    "topic": "Lenz yönü değişime karşı koyar",
    "accepted_answers": [
      "içine"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t02-q5",
    "note_id": 3753350212,
    "course": "Fizik",
    "topic": "Lenz yönü değişime karşı koyar",
    "accepted_answers": [
      "1"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t03-q1",
    "note_id": 3321249329,
    "course": "Fizik",
    "topic": "Aktivite ile çekirdek sayısını ayırmak",
    "accepted_answers": [
      "40"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t03-q2",
    "note_id": 3270916472,
    "course": "Fizik",
    "topic": "Aktivite ile çekirdek sayısını ayırmak",
    "accepted_answers": [
      "6"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t03-q3",
    "note_id": 3287694091,
    "course": "Fizik",
    "topic": "Aktivite ile çekirdek sayısını ayırmak",
    "accepted_answers": [
      "3"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t03-q4",
    "note_id": 3371582186,
    "course": "Fizik",
    "topic": "Üstel süreçte aralıkları birlikte okumak",
    "accepted_answers": [
      "2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t03-q5",
    "note_id": 3388359805,
    "course": "Fizik",
    "topic": "Üstel süreçte aralıkları birlikte okumak",
    "accepted_answers": [
      "1/2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t04-q1",
    "note_id": 2336227590,
    "course": "Fizik",
    "topic": "Öteleme ile dönme enerjisini toplamak",
    "accepted_answers": [
      "3/4"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t04-q2",
    "note_id": 2319449971,
    "course": "Fizik",
    "topic": "Öteleme ile dönme enerjisini toplamak",
    "accepted_answers": [
      "1/2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t04-q3",
    "note_id": 2302672352,
    "course": "Fizik",
    "topic": "Öteleme ile dönme enerjisini toplamak",
    "accepted_answers": [
      "on",
      "10"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t04-q4",
    "note_id": 2420115685,
    "course": "Fizik",
    "topic": "Statik sürtünme ve yuvarlanma koşulu",
    "accepted_answers": [
      "0"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-fizik-t04-q5",
    "note_id": 2403338066,
    "course": "Fizik",
    "topic": "Statik sürtünme ve yuvarlanma koşulu",
    "accepted_answers": [
      "silindir"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t01-q1",
    "note_id": 3841048517,
    "course": "Teknoloji",
    "topic": "Önek uzunluğu adres alanını böler",
    "accepted_answers": [
      "64"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t01-q2",
    "note_id": 3790715660,
    "course": "Teknoloji",
    "topic": "Önek uzunluğu adres alanını böler",
    "accepted_answers": [
      "30"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t01-q3",
    "note_id": 3807493279,
    "course": "Teknoloji",
    "topic": "Önek uzunluğu adres alanını böler",
    "accepted_answers": [
      "2"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t01-q4",
    "note_id": 3757160422,
    "course": "Teknoloji",
    "topic": "Ağ eşleşmesini bitlerle denetlemek",
    "accepted_answers": [
      "128"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t01-q5",
    "note_id": 3773938041,
    "course": "Teknoloji",
    "topic": "Ağ eşleşmesini bitlerle denetlemek",
    "accepted_answers": [
      "127"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t02-q1",
    "note_id": 2438361406,
    "course": "Teknoloji",
    "topic": "Açık anahtarın bilinmesi neden sorun değildir?",
    "accepted_answers": [
      "özel"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t02-q2",
    "note_id": 2421583787,
    "course": "Teknoloji",
    "topic": "Açık anahtarın bilinmesi neden sorun değildir?",
    "accepted_answers": [
      "bütünlüğü"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t02-q3",
    "note_id": 2404806168,
    "course": "Teknoloji",
    "topic": "Açık anahtarın bilinmesi neden sorun değildir?",
    "accepted_answers": [
      "kanıt değerlendirmesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t02-q4",
    "note_id": 2522249501,
    "course": "Teknoloji",
    "topic": "Bir anahtarın kime ait olduğunu bağlamak",
    "accepted_answers": [
      "ad eşleşmesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t02-q5",
    "note_id": 2505471882,
    "course": "Teknoloji",
    "topic": "Bir anahtarın kime ait olduğunu bağlamak",
    "accepted_answers": [
      "kök anahtarın güvenli dağıtımı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t03-q1",
    "note_id": 178018031,
    "course": "Teknoloji",
    "topic": "Doğruluk yüksekken model işe yaramayabilir",
    "accepted_answers": [
      "98"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t03-q2",
    "note_id": 194795650,
    "course": "Teknoloji",
    "topic": "Doğruluk yüksekken model işe yaramayabilir",
    "accepted_answers": [
      "0,75"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t03-q3",
    "note_id": 211573269,
    "course": "Teknoloji",
    "topic": "Doğruluk yüksekken model işe yaramayabilir",
    "accepted_answers": [
      "0,6"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t03-q4",
    "note_id": 94129936,
    "course": "Teknoloji",
    "topic": "Test kümesi karar sürecine karışırsa",
    "accepted_answers": [
      "hasta kimliği"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t03-q5",
    "note_id": 110907555,
    "course": "Teknoloji",
    "topic": "Test kümesi karar sürecine karışırsa",
    "accepted_answers": [
      "sızıntı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t04-q1",
    "note_id": 1062480976,
    "course": "Teknoloji",
    "topic": "Oku-değiştir-yaz dizisi bölünebilir",
    "accepted_answers": [
      "kayıp"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t04-q2",
    "note_id": 1112813833,
    "course": "Teknoloji",
    "topic": "Oku-değiştir-yaz dizisi bölünebilir",
    "accepted_answers": [
      "oku-değiştir-yaz"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t04-q3",
    "note_id": 1096036214,
    "course": "Teknoloji",
    "topic": "Oku-değiştir-yaz dizisi bölünebilir",
    "accepted_answers": [
      "yarış"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t04-q4",
    "note_id": 1146369071,
    "course": "Teknoloji",
    "topic": "İzolasyon seviyesi hangi görünümü sağlar?",
    "accepted_answers": [
      "yeniden deneme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-teknoloji-t04-q5",
    "note_id": 1129591452,
    "course": "Teknoloji",
    "topic": "İzolasyon seviyesi hangi görünümü sağlar?",
    "accepted_answers": [
      "idempotentlik"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t01-q1",
    "note_id": 275163550,
    "course": "Psikoloji",
    "topic": "Eski ve yeni bilginin girişim yönü",
    "accepted_answers": [
      "proaktif"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t01-q2",
    "note_id": 258385931,
    "course": "Psikoloji",
    "topic": "Eski ve yeni bilginin girişim yönü",
    "accepted_answers": [
      "retroaktif"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t01-q3",
    "note_id": 241608312,
    "course": "Psikoloji",
    "topic": "Eski ve yeni bilginin girişim yönü",
    "accepted_answers": [
      "girişim"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t01-q4",
    "note_id": 359051645,
    "course": "Psikoloji",
    "topic": "İçerik hatırlanırken kaynak karışabilir",
    "accepted_answers": [
      "kaynak"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t01-q5",
    "note_id": 342274026,
    "course": "Psikoloji",
    "topic": "İçerik hatırlanırken kaynak karışabilir",
    "accepted_answers": [
      "yeniden yapılandırıcı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t02-q1",
    "note_id": 1719427365,
    "course": "Psikoloji",
    "topic": "Herkes aynı uçta toplanınca",
    "accepted_answers": [
      "tavan"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t02-q2",
    "note_id": 1669094508,
    "course": "Psikoloji",
    "topic": "Herkes aynı uçta toplanınca",
    "accepted_answers": [
      "taban"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t02-q3",
    "note_id": 1685872127,
    "course": "Psikoloji",
    "topic": "Herkes aynı uçta toplanınca",
    "accepted_answers": [
      "ranj"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t02-q4",
    "note_id": 1635539270,
    "course": "Psikoloji",
    "topic": "Tutarlılık ile doğru yapıyı ölçmek",
    "accepted_answers": [
      "test-tekrar test"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t02-q5",
    "note_id": 1652316889,
    "course": "Psikoloji",
    "topic": "Tutarlılık ile doğru yapıyı ölçmek",
    "accepted_answers": [
      "yapı geçerliği"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t03-q1",
    "note_id": 2301817804,
    "course": "Psikoloji",
    "topic": "Üçüncü değişken görünen bağı kurabilir",
    "accepted_answers": [
      "karıştırıcı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t03-q2",
    "note_id": 2352150661,
    "course": "Psikoloji",
    "topic": "Üçüncü değişken görünen bağı kurabilir",
    "accepted_answers": [
      "yönlülük"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t03-q3",
    "note_id": 2335373042,
    "course": "Psikoloji",
    "topic": "Üçüncü değişken görünen bağı kurabilir",
    "accepted_answers": [
      "beklenti"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t03-q4",
    "note_id": 2251484947,
    "course": "Psikoloji",
    "topic": "Etki yolu ile karışmayı ayırmak",
    "accepted_answers": [
      "aracı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t03-q5",
    "note_id": 2234707328,
    "course": "Psikoloji",
    "topic": "Etki yolu ile karışmayı ayırmak",
    "accepted_answers": [
      "doğrudan"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t04-q1",
    "note_id": 2051254963,
    "course": "Psikoloji",
    "topic": "Benzer uyarana aynı yanıt vermek",
    "accepted_answers": [
      "genellemesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t04-q2",
    "note_id": 2068032582,
    "course": "Psikoloji",
    "topic": "Benzer uyarana aynı yanıt vermek",
    "accepted_answers": [
      "ayırt etme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t04-q3",
    "note_id": 2084810201,
    "course": "Psikoloji",
    "topic": "Benzer uyarana aynı yanıt vermek",
    "accepted_answers": [
      "sönme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t04-q4",
    "note_id": 2101587820,
    "course": "Psikoloji",
    "topic": "Öğrenmenin başka bağlama taşınması",
    "accepted_answers": [
      "olumlu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v61-psikoloji-t04-q5",
    "note_id": 2118365439,
    "course": "Psikoloji",
    "topic": "Öğrenmenin başka bağlama taşınması",
    "accepted_answers": [
      "transferini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  }
]$v61_questions$::jsonb;
 ldata jsonb:=$v61_lessons$[
  {
    "lesson_id": "tarih-v61-tarih-01-v61-tarih-t01-q1",
    "test_id": "lesson:tarih-v61-tarih-01-v61-tarih-t01-q1",
    "course": "Tarih",
    "unit_id": "tarih-v61-tarih-01",
    "unit_title": "Tarihsel kayıtta norm ile uygulama",
    "title": "Tarihsel kayıtta norm ile uygulama",
    "ordinal": 20,
    "fact_keys": [
      "v61-tarih-t01-q1",
      "v61-tarih-t01-q2",
      "v61-tarih-t01-q3",
      "v61-tarih-t01-q4",
      "v61-tarih-t01-q5"
    ]
  },
  {
    "lesson_id": "tarih-v61-tarih-02-v61-tarih-t02-q1",
    "test_id": "lesson:tarih-v61-tarih-02-v61-tarih-t02-q1",
    "course": "Tarih",
    "unit_id": "tarih-v61-tarih-02",
    "unit_title": "Lozan’dan Montrö’ye Boğazlar rejimi",
    "title": "Lozan’dan Montrö’ye Boğazlar rejimi",
    "ordinal": 21,
    "fact_keys": [
      "v61-tarih-t02-q1",
      "v61-tarih-t02-q2",
      "v61-tarih-t02-q3",
      "v61-tarih-t02-q4",
      "v61-tarih-t02-q5"
    ]
  },
  {
    "lesson_id": "tarih-v61-tarih-03-v61-tarih-t03-q1",
    "test_id": "lesson:tarih-v61-tarih-03-v61-tarih-t03-q1",
    "course": "Tarih",
    "unit_id": "tarih-v61-tarih-03",
    "unit_title": "Mübadelede ölçüt, istisna ve göç türü",
    "title": "Mübadelede ölçüt, istisna ve göç türü",
    "ordinal": 22,
    "fact_keys": [
      "v61-tarih-t03-q1",
      "v61-tarih-t03-q2",
      "v61-tarih-t03-q3",
      "v61-tarih-t03-q4",
      "v61-tarih-t03-q5"
    ]
  },
  {
    "lesson_id": "tarih-v61-tarih-04-v61-tarih-t04-q1",
    "test_id": "lesson:tarih-v61-tarih-04-v61-tarih-t04-q1",
    "course": "Tarih",
    "unit_id": "tarih-v61-tarih-04",
    "unit_title": "Osmanlı anayasal belgelerinde sıra ve kurum",
    "title": "Osmanlı anayasal belgelerinde sıra ve kurum",
    "ordinal": 23,
    "fact_keys": [
      "v61-tarih-t04-q1",
      "v61-tarih-t04-q2",
      "v61-tarih-t04-q3",
      "v61-tarih-t04-q4",
      "v61-tarih-t04-q5"
    ]
  },
  {
    "lesson_id": "cografya-v61-cografya-01-v61-cografya-t01-q1",
    "test_id": "lesson:cografya-v61-cografya-01-v61-cografya-t01-q1",
    "course": "Coğrafya",
    "unit_id": "cografya-v61-cografya-01",
    "unit_title": "Akarsu debisi ve taşkın olasılığı",
    "title": "Akarsu debisi ve taşkın olasılığı",
    "ordinal": 20,
    "fact_keys": [
      "v61-cografya-t01-q1",
      "v61-cografya-t01-q2",
      "v61-cografya-t01-q3",
      "v61-cografya-t01-q4",
      "v61-cografya-t01-q5"
    ]
  },
  {
    "lesson_id": "cografya-v61-cografya-02-v61-cografya-t02-q1",
    "test_id": "lesson:cografya-v61-cografya-02-v61-cografya-t02-q1",
    "course": "Coğrafya",
    "unit_id": "cografya-v61-cografya-02",
    "unit_title": "Sismik varış ve levha sınırı yorumu",
    "title": "Sismik varış ve levha sınırı yorumu",
    "ordinal": 21,
    "fact_keys": [
      "v61-cografya-t02-q1",
      "v61-cografya-t02-q2",
      "v61-cografya-t02-q3",
      "v61-cografya-t02-q4",
      "v61-cografya-t02-q5"
    ]
  },
  {
    "lesson_id": "cografya-v61-cografya-03-v61-cografya-t03-q1",
    "test_id": "lesson:cografya-v61-cografya-03-v61-cografya-t03-q1",
    "course": "Coğrafya",
    "unit_id": "cografya-v61-cografya-03",
    "unit_title": "Albedo ve yüzey enerji dengesi",
    "title": "Albedo ve yüzey enerji dengesi",
    "ordinal": 22,
    "fact_keys": [
      "v61-cografya-t03-q1",
      "v61-cografya-t03-q2",
      "v61-cografya-t03-q3",
      "v61-cografya-t03-q4",
      "v61-cografya-t03-q5"
    ]
  },
  {
    "lesson_id": "cografya-v61-cografya-04-v61-cografya-t04-q1",
    "test_id": "lesson:cografya-v61-cografya-04-v61-cografya-t04-q1",
    "course": "Coğrafya",
    "unit_id": "cografya-v61-cografya-04",
    "unit_title": "Yağış dönüşümü ve havza su bilançosu",
    "title": "Yağış dönüşümü ve havza su bilançosu",
    "ordinal": 23,
    "fact_keys": [
      "v61-cografya-t04-q1",
      "v61-cografya-t04-q2",
      "v61-cografya-t04-q3",
      "v61-cografya-t04-q4",
      "v61-cografya-t04-q5"
    ]
  },
  {
    "lesson_id": "vatandaslik-v61-vatandaslik-01-v61-vatandaslik-t01-q1",
    "test_id": "lesson:vatandaslik-v61-vatandaslik-01-v61-vatandaslik-t01-q1",
    "course": "Vatandaşlık",
    "unit_id": "vatandaslik-v61-vatandaslik-01",
    "unit_title": "Anayasa değişikliğinde teklif ve kabul eşikleri",
    "title": "Anayasa değişikliğinde teklif ve kabul eşikleri",
    "ordinal": 18,
    "fact_keys": [
      "v61-vatandaslik-t01-q1",
      "v61-vatandaslik-t01-q2",
      "v61-vatandaslik-t01-q3",
      "v61-vatandaslik-t01-q4",
      "v61-vatandaslik-t01-q5"
    ]
  },
  {
    "lesson_id": "vatandaslik-v61-vatandaslik-02-v61-vatandaslik-t02-q1",
    "test_id": "lesson:vatandaslik-v61-vatandaslik-02-v61-vatandaslik-t02-q1",
    "course": "Vatandaşlık",
    "unit_id": "vatandaslik-v61-vatandaslik-02",
    "unit_title": "Kanunun yayımlanması ve yeniden görüşülmesi",
    "title": "Kanunun yayımlanması ve yeniden görüşülmesi",
    "ordinal": 19,
    "fact_keys": [
      "v61-vatandaslik-t02-q1",
      "v61-vatandaslik-t02-q2",
      "v61-vatandaslik-t02-q3",
      "v61-vatandaslik-t02-q4",
      "v61-vatandaslik-t02-q5"
    ]
  },
  {
    "lesson_id": "vatandaslik-v61-vatandaslik-03-v61-vatandaslik-t03-q1",
    "test_id": "lesson:vatandaslik-v61-vatandaslik-03-v61-vatandaslik-t03-q1",
    "course": "Vatandaşlık",
    "unit_id": "vatandaslik-v61-vatandaslik-03",
    "unit_title": "Anayasa yargısında iptal kararı ve zaman",
    "title": "Anayasa yargısında iptal kararı ve zaman",
    "ordinal": 20,
    "fact_keys": [
      "v61-vatandaslik-t03-q1",
      "v61-vatandaslik-t03-q2",
      "v61-vatandaslik-t03-q3",
      "v61-vatandaslik-t03-q4",
      "v61-vatandaslik-t03-q5"
    ]
  },
  {
    "lesson_id": "vatandaslik-v61-vatandaslik-04-v61-vatandaslik-t04-q1",
    "test_id": "lesson:vatandaslik-v61-vatandaslik-04-v61-vatandaslik-t04-q1",
    "course": "Vatandaşlık",
    "unit_id": "vatandaslik-v61-vatandaslik-04",
    "unit_title": "Temel hakta kanunilik, öze dokunmama ve güvence",
    "title": "Temel hakta kanunilik, öze dokunmama ve güvence",
    "ordinal": 21,
    "fact_keys": [
      "v61-vatandaslik-t04-q1",
      "v61-vatandaslik-t04-q2",
      "v61-vatandaslik-t04-q3",
      "v61-vatandaslik-t04-q4",
      "v61-vatandaslik-t04-q5"
    ]
  },
  {
    "lesson_id": "muzecilik-v61-muzecilik-01-v61-muzecilik-t01-q1",
    "test_id": "lesson:muzecilik-v61-muzecilik-01-v61-muzecilik-t01-q1",
    "course": "Müzecilik",
    "unit_id": "muzecilik-v61-muzecilik-01",
    "unit_title": "Kırılgan kitap ve kâğıtta güvenli destek",
    "title": "Kırılgan kitap ve kâğıtta güvenli destek",
    "ordinal": 18,
    "fact_keys": [
      "v61-muzecilik-t01-q1",
      "v61-muzecilik-t01-q2",
      "v61-muzecilik-t01-q3",
      "v61-muzecilik-t01-q4",
      "v61-muzecilik-t01-q5"
    ]
  },
  {
    "lesson_id": "muzecilik-v61-muzecilik-02-v61-muzecilik-t02-q1",
    "test_id": "lesson:muzecilik-v61-muzecilik-02-v61-muzecilik-t02-q1",
    "course": "Müzecilik",
    "unit_id": "muzecilik-v61-muzecilik-02",
    "unit_title": "Koleksiyon riskinde olasılık, etki ve öncelik",
    "title": "Koleksiyon riskinde olasılık, etki ve öncelik",
    "ordinal": 19,
    "fact_keys": [
      "v61-muzecilik-t02-q1",
      "v61-muzecilik-t02-q2",
      "v61-muzecilik-t02-q3",
      "v61-muzecilik-t02-q4",
      "v61-muzecilik-t02-q5"
    ]
  },
  {
    "lesson_id": "muzecilik-v61-muzecilik-03-v61-muzecilik-t03-q1",
    "test_id": "lesson:muzecilik-v61-muzecilik-03-v61-muzecilik-t03-q1",
    "course": "Müzecilik",
    "unit_id": "muzecilik-v61-muzecilik-03",
    "unit_title": "Dijital nesnede türev, ana dosya ve sürüm izi",
    "title": "Dijital nesnede türev, ana dosya ve sürüm izi",
    "ordinal": 20,
    "fact_keys": [
      "v61-muzecilik-t03-q1",
      "v61-muzecilik-t03-q2",
      "v61-muzecilik-t03-q3",
      "v61-muzecilik-t03-q4",
      "v61-muzecilik-t03-q5"
    ]
  },
  {
    "lesson_id": "muzecilik-v61-muzecilik-04-v61-muzecilik-t04-q1",
    "test_id": "lesson:muzecilik-v61-muzecilik-04-v61-muzecilik-t04-q1",
    "course": "Müzecilik",
    "unit_id": "muzecilik-v61-muzecilik-04",
    "unit_title": "Sergi değerlendirmesinde gözlem ve erişim",
    "title": "Sergi değerlendirmesinde gözlem ve erişim",
    "ordinal": 21,
    "fact_keys": [
      "v61-muzecilik-t04-q1",
      "v61-muzecilik-t04-q2",
      "v61-muzecilik-t04-q3",
      "v61-muzecilik-t04-q4",
      "v61-muzecilik-t04-q5"
    ]
  },
  {
    "lesson_id": "edebiyat-v61-edebiyat-01-v61-edebiyat-t01-q1",
    "test_id": "lesson:edebiyat-v61-edebiyat-01-v61-edebiyat-t01-q1",
    "course": "Edebiyat",
    "unit_id": "edebiyat-v61-edebiyat-01",
    "unit_title": "Paragrafta bağdaşıklık ve düşünce akışı",
    "title": "Paragrafta bağdaşıklık ve düşünce akışı",
    "ordinal": 19,
    "fact_keys": [
      "v61-edebiyat-t01-q1",
      "v61-edebiyat-t01-q2",
      "v61-edebiyat-t01-q3",
      "v61-edebiyat-t01-q4",
      "v61-edebiyat-t01-q5"
    ]
  },
  {
    "lesson_id": "edebiyat-v61-edebiyat-02-v61-edebiyat-t02-q1",
    "test_id": "lesson:edebiyat-v61-edebiyat-02-v61-edebiyat-t02-q1",
    "course": "Edebiyat",
    "unit_id": "edebiyat-v61-edebiyat-02",
    "unit_title": "Edebî eleştiride ölçüt ve gerekçe",
    "title": "Edebî eleştiride ölçüt ve gerekçe",
    "ordinal": 20,
    "fact_keys": [
      "v61-edebiyat-t02-q1",
      "v61-edebiyat-t02-q2",
      "v61-edebiyat-t02-q3",
      "v61-edebiyat-t02-q4",
      "v61-edebiyat-t02-q5"
    ]
  },
  {
    "lesson_id": "edebiyat-v61-edebiyat-03-v61-edebiyat-t03-q1",
    "test_id": "lesson:edebiyat-v61-edebiyat-03-v61-edebiyat-t03-q1",
    "course": "Edebiyat",
    "unit_id": "edebiyat-v61-edebiyat-03",
    "unit_title": "Romantizm, realizm ve natüralizmde gerekçe",
    "title": "Romantizm, realizm ve natüralizmde gerekçe",
    "ordinal": 21,
    "fact_keys": [
      "v61-edebiyat-t03-q1",
      "v61-edebiyat-t03-q2",
      "v61-edebiyat-t03-q3",
      "v61-edebiyat-t03-q4",
      "v61-edebiyat-t03-q5"
    ]
  },
  {
    "lesson_id": "edebiyat-v61-edebiyat-04-v61-edebiyat-t04-q1",
    "test_id": "lesson:edebiyat-v61-edebiyat-04-v61-edebiyat-t04-q1",
    "course": "Edebiyat",
    "unit_id": "edebiyat-v61-edebiyat-04",
    "unit_title": "Eksilti, karşıt anlam ve özgün kısa örnekler",
    "title": "Eksilti, karşıt anlam ve özgün kısa örnekler",
    "ordinal": 22,
    "fact_keys": [
      "v61-edebiyat-t04-q1",
      "v61-edebiyat-t04-q2",
      "v61-edebiyat-t04-q3",
      "v61-edebiyat-t04-q4",
      "v61-edebiyat-t04-q5"
    ]
  },
  {
    "lesson_id": "psikoloji-v61-psikoloji-01-v61-psikoloji-t01-q1",
    "test_id": "lesson:psikoloji-v61-psikoloji-01-v61-psikoloji-t01-q1",
    "course": "Psikoloji",
    "unit_id": "psikoloji-v61-psikoloji-01",
    "unit_title": "Bellekte girişim ve kaynak izleme",
    "title": "Bellekte girişim ve kaynak izleme",
    "ordinal": 18,
    "fact_keys": [
      "v61-psikoloji-t01-q1",
      "v61-psikoloji-t01-q2",
      "v61-psikoloji-t01-q3",
      "v61-psikoloji-t01-q4",
      "v61-psikoloji-t01-q5"
    ]
  },
  {
    "lesson_id": "psikoloji-v61-psikoloji-02-v61-psikoloji-t02-q1",
    "test_id": "lesson:psikoloji-v61-psikoloji-02-v61-psikoloji-t02-q1",
    "course": "Psikoloji",
    "unit_id": "psikoloji-v61-psikoloji-02",
    "unit_title": "Ölçmede yapı, taban-tavan etkisi ve güvenirlik",
    "title": "Ölçmede yapı, taban-tavan etkisi ve güvenirlik",
    "ordinal": 19,
    "fact_keys": [
      "v61-psikoloji-t02-q1",
      "v61-psikoloji-t02-q2",
      "v61-psikoloji-t02-q3",
      "v61-psikoloji-t02-q4",
      "v61-psikoloji-t02-q5"
    ]
  },
  {
    "lesson_id": "psikoloji-v61-psikoloji-03-v61-psikoloji-t03-q1",
    "test_id": "lesson:psikoloji-v61-psikoloji-03-v61-psikoloji-t03-q1",
    "course": "Psikoloji",
    "unit_id": "psikoloji-v61-psikoloji-03",
    "unit_title": "Karıştırıcı değişken ve aracılık ayrımı",
    "title": "Karıştırıcı değişken ve aracılık ayrımı",
    "ordinal": 20,
    "fact_keys": [
      "v61-psikoloji-t03-q1",
      "v61-psikoloji-t03-q2",
      "v61-psikoloji-t03-q3",
      "v61-psikoloji-t03-q4",
      "v61-psikoloji-t03-q5"
    ]
  },
  {
    "lesson_id": "psikoloji-v61-psikoloji-04-v61-psikoloji-t04-q1",
    "test_id": "lesson:psikoloji-v61-psikoloji-04-v61-psikoloji-t04-q1",
    "course": "Psikoloji",
    "unit_id": "psikoloji-v61-psikoloji-04",
    "unit_title": "Öğrenmede ayırt etme, genelleme ve transfer",
    "title": "Öğrenmede ayırt etme, genelleme ve transfer",
    "ordinal": 21,
    "fact_keys": [
      "v61-psikoloji-t04-q1",
      "v61-psikoloji-t04-q2",
      "v61-psikoloji-t04-q3",
      "v61-psikoloji-t04-q4",
      "v61-psikoloji-t04-q5"
    ]
  },
  {
    "lesson_id": "astronomi-v61-astronomi-01-v61-astronomi-t01-q1",
    "test_id": "lesson:astronomi-v61-astronomi-01-v61-astronomi-t01-q1",
    "course": "Astronomi",
    "unit_id": "astronomi-v61-astronomi-01",
    "unit_title": "Kadir ölçeği ve uzaklık modülü",
    "title": "Kadir ölçeği ve uzaklık modülü",
    "ordinal": 18,
    "fact_keys": [
      "v61-astronomi-t01-q1",
      "v61-astronomi-t01-q2",
      "v61-astronomi-t01-q3",
      "v61-astronomi-t01-q4",
      "v61-astronomi-t01-q5"
    ]
  },
  {
    "lesson_id": "astronomi-v61-astronomi-02-v61-astronomi-t02-q1",
    "test_id": "lesson:astronomi-v61-astronomi-02-v61-astronomi-t02-q1",
    "course": "Astronomi",
    "unit_id": "astronomi-v61-astronomi-02",
    "unit_title": "Kaçış hızı ve gezegen ölçekleri",
    "title": "Kaçış hızı ve gezegen ölçekleri",
    "ordinal": 19,
    "fact_keys": [
      "v61-astronomi-t02-q1",
      "v61-astronomi-t02-q2",
      "v61-astronomi-t02-q3",
      "v61-astronomi-t02-q4",
      "v61-astronomi-t02-q5"
    ]
  },
  {
    "lesson_id": "astronomi-v61-astronomi-03-v61-astronomi-t03-q1",
    "test_id": "lesson:astronomi-v61-astronomi-03-v61-astronomi-t03-q1",
    "course": "Astronomi",
    "unit_id": "astronomi-v61-astronomi-03",
    "unit_title": "Kozmolojik ölçek faktörü ve yakın evren yaklaşımı",
    "title": "Kozmolojik ölçek faktörü ve yakın evren yaklaşımı",
    "ordinal": 20,
    "fact_keys": [
      "v61-astronomi-t03-q1",
      "v61-astronomi-t03-q2",
      "v61-astronomi-t03-q3",
      "v61-astronomi-t03-q4",
      "v61-astronomi-t03-q5"
    ]
  },
  {
    "lesson_id": "astronomi-v61-astronomi-04-v61-astronomi-t04-q1",
    "test_id": "lesson:astronomi-v61-astronomi-04-v61-astronomi-t04-q1",
    "course": "Astronomi",
    "unit_id": "astronomi-v61-astronomi-04",
    "unit_title": "Enlem, gök kutbu ve meridyen yüksekliği",
    "title": "Enlem, gök kutbu ve meridyen yüksekliği",
    "ordinal": 21,
    "fact_keys": [
      "v61-astronomi-t04-q1",
      "v61-astronomi-t04-q2",
      "v61-astronomi-t04-q3",
      "v61-astronomi-t04-q4",
      "v61-astronomi-t04-q5"
    ]
  },
  {
    "lesson_id": "biyoloji-v61-biyoloji-01-v61-biyoloji-t01-q1",
    "test_id": "lesson:biyoloji-v61-biyoloji-01-v61-biyoloji-t01-q1",
    "course": "Biyoloji",
    "unit_id": "biyoloji-v61-biyoloji-01",
    "unit_title": "Genetik kod, okuma çerçevesi ve mutasyon",
    "title": "Genetik kod, okuma çerçevesi ve mutasyon",
    "ordinal": 18,
    "fact_keys": [
      "v61-biyoloji-t01-q1",
      "v61-biyoloji-t01-q2",
      "v61-biyoloji-t01-q3",
      "v61-biyoloji-t01-q4",
      "v61-biyoloji-t01-q5"
    ]
  },
  {
    "lesson_id": "biyoloji-v61-biyoloji-02-v61-biyoloji-t02-q1",
    "test_id": "lesson:biyoloji-v61-biyoloji-02-v61-biyoloji-t02-q1",
    "course": "Biyoloji",
    "unit_id": "biyoloji-v61-biyoloji-02",
    "unit_title": "Bitkide su potansiyeli ve stomaların dengesi",
    "title": "Bitkide su potansiyeli ve stomaların dengesi",
    "ordinal": 19,
    "fact_keys": [
      "v61-biyoloji-t02-q1",
      "v61-biyoloji-t02-q2",
      "v61-biyoloji-t02-q3",
      "v61-biyoloji-t02-q4",
      "v61-biyoloji-t02-q5"
    ]
  },
  {
    "lesson_id": "biyoloji-v61-biyoloji-03-v61-biyoloji-t03-q1",
    "test_id": "lesson:biyoloji-v61-biyoloji-03-v61-biyoloji-t03-q1",
    "course": "Biyoloji",
    "unit_id": "biyoloji-v61-biyoloji-03",
    "unit_title": "Popülasyonda yoğunluğa bağlı büyüme",
    "title": "Popülasyonda yoğunluğa bağlı büyüme",
    "ordinal": 20,
    "fact_keys": [
      "v61-biyoloji-t03-q1",
      "v61-biyoloji-t03-q2",
      "v61-biyoloji-t03-q3",
      "v61-biyoloji-t03-q4",
      "v61-biyoloji-t03-q5"
    ]
  },
  {
    "lesson_id": "biyoloji-v61-biyoloji-04-v61-biyoloji-t04-q1",
    "test_id": "lesson:biyoloji-v61-biyoloji-04-v61-biyoloji-t04-q1",
    "course": "Biyoloji",
    "unit_id": "biyoloji-v61-biyoloji-04",
    "unit_title": "Özgül bağışıklıkta sunum, klon ve bellek",
    "title": "Özgül bağışıklıkta sunum, klon ve bellek",
    "ordinal": 21,
    "fact_keys": [
      "v61-biyoloji-t04-q1",
      "v61-biyoloji-t04-q2",
      "v61-biyoloji-t04-q3",
      "v61-biyoloji-t04-q4",
      "v61-biyoloji-t04-q5"
    ]
  },
  {
    "lesson_id": "sanat-v61-sanat-01-v61-sanat-t01-q1",
    "test_id": "lesson:sanat-v61-sanat-01-v61-sanat-t01-q1",
    "course": "Sanat",
    "unit_id": "sanat-v61-sanat-01",
    "unit_title": "Heykelde kalıp, döküm ve kayıp mum",
    "title": "Heykelde kalıp, döküm ve kayıp mum",
    "ordinal": 19,
    "fact_keys": [
      "v61-sanat-t01-q1",
      "v61-sanat-t01-q2",
      "v61-sanat-t01-q3",
      "v61-sanat-t01-q4",
      "v61-sanat-t01-q5"
    ]
  },
  {
    "lesson_id": "sanat-v61-sanat-02-v61-sanat-t02-q1",
    "test_id": "lesson:sanat-v61-sanat-02-v61-sanat-t02-q1",
    "course": "Sanat",
    "unit_id": "sanat-v61-sanat-02",
    "unit_title": "Seramikte kuruma, pişirim ve sır tabakası",
    "title": "Seramikte kuruma, pişirim ve sır tabakası",
    "ordinal": 20,
    "fact_keys": [
      "v61-sanat-t02-q1",
      "v61-sanat-t02-q2",
      "v61-sanat-t02-q3",
      "v61-sanat-t02-q4",
      "v61-sanat-t02-q5"
    ]
  },
  {
    "lesson_id": "sanat-v61-sanat-03-v61-sanat-t03-q1",
    "test_id": "lesson:sanat-v61-sanat-03-v61-sanat-t03-q1",
    "course": "Sanat",
    "unit_id": "sanat-v61-sanat-03",
    "unit_title": "Işık karışımı, baskı ve renk gamı",
    "title": "Işık karışımı, baskı ve renk gamı",
    "ordinal": 21,
    "fact_keys": [
      "v61-sanat-t03-q1",
      "v61-sanat-t03-q2",
      "v61-sanat-t03-q3",
      "v61-sanat-t03-q4",
      "v61-sanat-t03-q5"
    ]
  },
  {
    "lesson_id": "sanat-v61-sanat-04-v61-sanat-t04-q1",
    "test_id": "lesson:sanat-v61-sanat-04-v61-sanat-t04-q1",
    "course": "Sanat",
    "unit_id": "sanat-v61-sanat-04",
    "unit_title": "Fotoğrafta histogram ve kırpılan ton bilgisi",
    "title": "Fotoğrafta histogram ve kırpılan ton bilgisi",
    "ordinal": 22,
    "fact_keys": [
      "v61-sanat-t04-q1",
      "v61-sanat-t04-q2",
      "v61-sanat-t04-q3",
      "v61-sanat-t04-q4",
      "v61-sanat-t04-q5"
    ]
  },
  {
    "lesson_id": "felsefe-v61-felsefe-01-v61-felsefe-t01-q1",
    "test_id": "lesson:felsefe-v61-felsefe-01-v61-felsefe-t01-q1",
    "course": "Felsefe",
    "unit_id": "felsefe-v61-felsefe-01",
    "unit_title": "Niceleyicide kapsam ve değilleme",
    "title": "Niceleyicide kapsam ve değilleme",
    "ordinal": 19,
    "fact_keys": [
      "v61-felsefe-t01-q1",
      "v61-felsefe-t01-q2",
      "v61-felsefe-t01-q3",
      "v61-felsefe-t01-q4",
      "v61-felsefe-t01-q5"
    ]
  },
  {
    "lesson_id": "felsefe-v61-felsefe-02-v61-felsefe-t02-q1",
    "test_id": "lesson:felsefe-v61-felsefe-02-v61-felsefe-t02-q1",
    "course": "Felsefe",
    "unit_id": "felsefe-v61-felsefe-02",
    "unit_title": "Bağıntıda geçişlilik ve karşı örnek",
    "title": "Bağıntıda geçişlilik ve karşı örnek",
    "ordinal": 20,
    "fact_keys": [
      "v61-felsefe-t02-q1",
      "v61-felsefe-t02-q2",
      "v61-felsefe-t02-q3",
      "v61-felsefe-t02-q4",
      "v61-felsefe-t02-q5"
    ]
  },
  {
    "lesson_id": "felsefe-v61-felsefe-03-v61-felsefe-t03-q1",
    "test_id": "lesson:felsefe-v61-felsefe-03-v61-felsefe-t03-q1",
    "course": "Felsefe",
    "unit_id": "felsefe-v61-felsefe-03",
    "unit_title": "Bilimsel iddiada sınanabilirlik ve yardımcı varsayım",
    "title": "Bilimsel iddiada sınanabilirlik ve yardımcı varsayım",
    "ordinal": 21,
    "fact_keys": [
      "v61-felsefe-t03-q1",
      "v61-felsefe-t03-q2",
      "v61-felsefe-t03-q3",
      "v61-felsefe-t03-q4",
      "v61-felsefe-t03-q5"
    ]
  },
  {
    "lesson_id": "felsefe-v61-felsefe-04-v61-felsefe-t04-q1",
    "test_id": "lesson:felsefe-v61-felsefe-04-v61-felsefe-t04-q1",
    "course": "Felsefe",
    "unit_id": "felsefe-v61-felsefe-04",
    "unit_title": "Özgürlükte müdahale ve olanak ayrımı",
    "title": "Özgürlükte müdahale ve olanak ayrımı",
    "ordinal": 22,
    "fact_keys": [
      "v61-felsefe-t04-q1",
      "v61-felsefe-t04-q2",
      "v61-felsefe-t04-q3",
      "v61-felsefe-t04-q4",
      "v61-felsefe-t04-q5"
    ]
  },
  {
    "lesson_id": "fizik-v61-fizik-01-v61-fizik-t01-q1",
    "test_id": "lesson:fizik-v61-fizik-01-v61-fizik-t01-q1",
    "course": "Fizik",
    "unit_id": "fizik-v61-fizik-01",
    "unit_title": "Kondansatörde yük, enerji ve dielektrik",
    "title": "Kondansatörde yük, enerji ve dielektrik",
    "ordinal": 19,
    "fact_keys": [
      "v61-fizik-t01-q1",
      "v61-fizik-t01-q2",
      "v61-fizik-t01-q3",
      "v61-fizik-t01-q4",
      "v61-fizik-t01-q5"
    ]
  },
  {
    "lesson_id": "fizik-v61-fizik-02-v61-fizik-t02-q1",
    "test_id": "lesson:fizik-v61-fizik-02-v61-fizik-t02-q1",
    "course": "Fizik",
    "unit_id": "fizik-v61-fizik-02",
    "unit_title": "Manyetik akı değişimi ve indüksiyon",
    "title": "Manyetik akı değişimi ve indüksiyon",
    "ordinal": 20,
    "fact_keys": [
      "v61-fizik-t02-q1",
      "v61-fizik-t02-q2",
      "v61-fizik-t02-q3",
      "v61-fizik-t02-q4",
      "v61-fizik-t02-q5"
    ]
  },
  {
    "lesson_id": "fizik-v61-fizik-03-v61-fizik-t03-q1",
    "test_id": "lesson:fizik-v61-fizik-03-v61-fizik-t03-q1",
    "course": "Fizik",
    "unit_id": "fizik-v61-fizik-03",
    "unit_title": "Radyoaktif bozunmada sayı, hız ve kalan oran",
    "title": "Radyoaktif bozunmada sayı, hız ve kalan oran",
    "ordinal": 21,
    "fact_keys": [
      "v61-fizik-t03-q1",
      "v61-fizik-t03-q2",
      "v61-fizik-t03-q3",
      "v61-fizik-t03-q4",
      "v61-fizik-t03-q5"
    ]
  },
  {
    "lesson_id": "fizik-v61-fizik-04-v61-fizik-t04-q1",
    "test_id": "lesson:fizik-v61-fizik-04-v61-fizik-t04-q1",
    "course": "Fizik",
    "unit_id": "fizik-v61-fizik-04",
    "unit_title": "Kaymadan yuvarlanmada enerji ve eylemsizlik momenti",
    "title": "Kaymadan yuvarlanmada enerji ve eylemsizlik momenti",
    "ordinal": 22,
    "fact_keys": [
      "v61-fizik-t04-q1",
      "v61-fizik-t04-q2",
      "v61-fizik-t04-q3",
      "v61-fizik-t04-q4",
      "v61-fizik-t04-q5"
    ]
  },
  {
    "lesson_id": "kimya-v61-kimya-01-v61-kimya-t01-q1",
    "test_id": "lesson:kimya-v61-kimya-01-v61-kimya-t01-q1",
    "course": "Kimya",
    "unit_id": "kimya-v61-kimya-01",
    "unit_title": "İdeal gaz karışımında mol kesri ve kısmi basınç",
    "title": "İdeal gaz karışımında mol kesri ve kısmi basınç",
    "ordinal": 18,
    "fact_keys": [
      "v61-kimya-t01-q1",
      "v61-kimya-t01-q2",
      "v61-kimya-t01-q3",
      "v61-kimya-t01-q4",
      "v61-kimya-t01-q5"
    ]
  },
  {
    "lesson_id": "kimya-v61-kimya-02-v61-kimya-t02-q1",
    "test_id": "lesson:kimya-v61-kimya-02-v61-kimya-t02-q1",
    "course": "Kimya",
    "unit_id": "kimya-v61-kimya-02",
    "unit_title": "Zayıf asitte iyonlaşma ve seyreltme",
    "title": "Zayıf asitte iyonlaşma ve seyreltme",
    "ordinal": 19,
    "fact_keys": [
      "v61-kimya-t02-q1",
      "v61-kimya-t02-q2",
      "v61-kimya-t02-q3",
      "v61-kimya-t02-q4",
      "v61-kimya-t02-q5"
    ]
  },
  {
    "lesson_id": "kimya-v61-kimya-03-v61-kimya-t03-q1",
    "test_id": "lesson:kimya-v61-kimya-03-v61-kimya-t03-q1",
    "course": "Kimya",
    "unit_id": "kimya-v61-kimya-03",
    "unit_title": "Tepkime hızında sıcaklık ve katalizör",
    "title": "Tepkime hızında sıcaklık ve katalizör",
    "ordinal": 20,
    "fact_keys": [
      "v61-kimya-t03-q1",
      "v61-kimya-t03-q2",
      "v61-kimya-t03-q3",
      "v61-kimya-t03-q4",
      "v61-kimya-t03-q5"
    ]
  },
  {
    "lesson_id": "kimya-v61-kimya-04-v61-kimya-t04-q1",
    "test_id": "lesson:kimya-v61-kimya-04-v61-kimya-t04-q1",
    "course": "Kimya",
    "unit_id": "kimya-v61-kimya-04",
    "unit_title": "Yapı izomerliği ile uzaysal izomerliği ayırmak",
    "title": "Yapı izomerliği ile uzaysal izomerliği ayırmak",
    "ordinal": 21,
    "fact_keys": [
      "v61-kimya-t04-q1",
      "v61-kimya-t04-q2",
      "v61-kimya-t04-q3",
      "v61-kimya-t04-q4",
      "v61-kimya-t04-q5"
    ]
  },
  {
    "lesson_id": "matematik-v61-matematik-01-v61-matematik-t01-q1",
    "test_id": "lesson:matematik-v61-matematik-01-v61-matematik-t01-q1",
    "course": "Matematik",
    "unit_id": "matematik-v61-matematik-01",
    "unit_title": "Çemberde analitik uzaklık ve kuvvet",
    "title": "Çemberde analitik uzaklık ve kuvvet",
    "ordinal": 19,
    "fact_keys": [
      "v61-matematik-t01-q1",
      "v61-matematik-t01-q2",
      "v61-matematik-t01-q3",
      "v61-matematik-t01-q4",
      "v61-matematik-t01-q5"
    ]
  },
  {
    "lesson_id": "matematik-v61-matematik-02-v61-matematik-t02-q1",
    "test_id": "lesson:matematik-v61-matematik-02-v61-matematik-t02-q1",
    "course": "Matematik",
    "unit_id": "matematik-v61-matematik-02",
    "unit_title": "Parçalı fonksiyonda limit ve süreklilik",
    "title": "Parçalı fonksiyonda limit ve süreklilik",
    "ordinal": 20,
    "fact_keys": [
      "v61-matematik-t02-q1",
      "v61-matematik-t02-q2",
      "v61-matematik-t02-q3",
      "v61-matematik-t02-q4",
      "v61-matematik-t02-q5"
    ]
  },
  {
    "lesson_id": "matematik-v61-matematik-03-v61-matematik-t03-q1",
    "test_id": "lesson:matematik-v61-matematik-03-v61-matematik-t03-q1",
    "course": "Matematik",
    "unit_id": "matematik-v61-matematik-03",
    "unit_title": "İşaretli integral ve sınırlı bölgelerin alanı",
    "title": "İşaretli integral ve sınırlı bölgelerin alanı",
    "ordinal": 21,
    "fact_keys": [
      "v61-matematik-t03-q1",
      "v61-matematik-t03-q2",
      "v61-matematik-t03-q3",
      "v61-matematik-t03-q4",
      "v61-matematik-t03-q5"
    ]
  },
  {
    "lesson_id": "matematik-v61-matematik-04-v61-matematik-t04-q1",
    "test_id": "lesson:matematik-v61-matematik-04-v61-matematik-t04-q1",
    "course": "Matematik",
    "unit_id": "matematik-v61-matematik-04",
    "unit_title": "Rastgele değişkende beklenen değer ve varyans",
    "title": "Rastgele değişkende beklenen değer ve varyans",
    "ordinal": 22,
    "fact_keys": [
      "v61-matematik-t04-q1",
      "v61-matematik-t04-q2",
      "v61-matematik-t04-q3",
      "v61-matematik-t04-q4",
      "v61-matematik-t04-q5"
    ]
  },
  {
    "lesson_id": "tip-v61-tip-01-v61-tip-t01-q1",
    "test_id": "lesson:tip-v61-tip-01-v61-tip-t01-q1",
    "course": "Tıp",
    "unit_id": "tip-v61-tip-01",
    "unit_title": "Kalp döngüsünde elektrik, basınç ve kapaklar",
    "title": "Kalp döngüsünde elektrik, basınç ve kapaklar",
    "ordinal": 17,
    "fact_keys": [
      "v61-tip-t01-q1",
      "v61-tip-t01-q2",
      "v61-tip-t01-q3",
      "v61-tip-t01-q4",
      "v61-tip-t01-q5"
    ]
  },
  {
    "lesson_id": "tip-v61-tip-02-v61-tip-t02-q1",
    "test_id": "lesson:tip-v61-tip-02-v61-tip-t02-q1",
    "course": "Tıp",
    "unit_id": "tip-v61-tip-02",
    "unit_title": "Glukoz homeostazında hormon ve hedef doku",
    "title": "Glukoz homeostazında hormon ve hedef doku",
    "ordinal": 18,
    "fact_keys": [
      "v61-tip-t02-q1",
      "v61-tip-t02-q2",
      "v61-tip-t02-q3",
      "v61-tip-t02-q4",
      "v61-tip-t02-q5"
    ]
  },
  {
    "lesson_id": "tip-v61-tip-03-v61-tip-t03-q1",
    "test_id": "lesson:tip-v61-tip-03-v61-tip-t03-q1",
    "course": "Tıp",
    "unit_id": "tip-v61-tip-03",
    "unit_title": "İşitmede yer kodu ve retinada ışık dönüşümü",
    "title": "İşitmede yer kodu ve retinada ışık dönüşümü",
    "ordinal": 19,
    "fact_keys": [
      "v61-tip-t03-q1",
      "v61-tip-t03-q2",
      "v61-tip-t03-q3",
      "v61-tip-t03-q4",
      "v61-tip-t03-q5"
    ]
  },
  {
    "lesson_id": "tip-v61-tip-04-v61-tip-t04-q1",
    "test_id": "lesson:tip-v61-tip-04-v61-tip-t04-q1",
    "course": "Tıp",
    "unit_id": "tip-v61-tip-04",
    "unit_title": "Böbrekte su dengesi ve renin yanıtı",
    "title": "Böbrekte su dengesi ve renin yanıtı",
    "ordinal": 20,
    "fact_keys": [
      "v61-tip-t04-q1",
      "v61-tip-t04-q2",
      "v61-tip-t04-q3",
      "v61-tip-t04-q4",
      "v61-tip-t04-q5"
    ]
  },
  {
    "lesson_id": "muzik-v61-muzik-01-v61-muzik-t01-q1",
    "test_id": "lesson:muzik-v61-muzik-01-v61-muzik-t01-q1",
    "course": "Müzik",
    "unit_id": "muzik-v61-muzik-01",
    "unit_title": "Akorun kökü, bası ve çevrim işaretleri",
    "title": "Akorun kökü, bası ve çevrim işaretleri",
    "ordinal": 18,
    "fact_keys": [
      "v61-muzik-t01-q1",
      "v61-muzik-t01-q2",
      "v61-muzik-t01-q3",
      "v61-muzik-t01-q4",
      "v61-muzik-t01-q5"
    ]
  },
  {
    "lesson_id": "muzik-v61-muzik-02-v61-muzik-t02-q1",
    "test_id": "lesson:muzik-v61-muzik-02-v61-muzik-t02-q1",
    "course": "Müzik",
    "unit_id": "muzik-v61-muzik-02",
    "unit_title": "Donanımda beşliler ve ilgili minör",
    "title": "Donanımda beşliler ve ilgili minör",
    "ordinal": 19,
    "fact_keys": [
      "v61-muzik-t02-q1",
      "v61-muzik-t02-q2",
      "v61-muzik-t02-q3",
      "v61-muzik-t02-q4",
      "v61-muzik-t02-q5"
    ]
  },
  {
    "lesson_id": "muzik-v61-muzik-03-v61-muzik-t03-q1",
    "test_id": "lesson:muzik-v61-muzik-03-v61-muzik-t03-q1",
    "course": "Müzik",
    "unit_id": "muzik-v61-muzik-03",
    "unit_title": "Üçleme ve çoklu ritimde ortak zaman",
    "title": "Üçleme ve çoklu ritimde ortak zaman",
    "ordinal": 20,
    "fact_keys": [
      "v61-muzik-t03-q1",
      "v61-muzik-t03-q2",
      "v61-muzik-t03-q3",
      "v61-muzik-t03-q4",
      "v61-muzik-t03-q5"
    ]
  },
  {
    "lesson_id": "muzik-v61-muzik-04-v61-muzik-t04-q1",
    "test_id": "lesson:muzik-v61-muzik-04-v61-muzik-t04-q1",
    "course": "Müzik",
    "unit_id": "muzik-v61-muzik-04",
    "unit_title": "Enharmonik ses ile işlevsel aralık",
    "title": "Enharmonik ses ile işlevsel aralık",
    "ordinal": 21,
    "fact_keys": [
      "v61-muzik-t04-q1",
      "v61-muzik-t04-q2",
      "v61-muzik-t04-q3",
      "v61-muzik-t04-q4",
      "v61-muzik-t04-q5"
    ]
  },
  {
    "lesson_id": "mimari-v61-mimari-01-v61-mimari-t01-q1",
    "test_id": "lesson:mimari-v61-mimari-01-v61-mimari-t01-q1",
    "course": "Mimari",
    "unit_id": "mimari-v61-mimari-01",
    "unit_title": "Planda net alan, dolaşım ve alan oranı",
    "title": "Planda net alan, dolaşım ve alan oranı",
    "ordinal": 18,
    "fact_keys": [
      "v61-mimari-t01-q1",
      "v61-mimari-t01-q2",
      "v61-mimari-t01-q3",
      "v61-mimari-t01-q4",
      "v61-mimari-t01-q5"
    ]
  },
  {
    "lesson_id": "mimari-v61-mimari-02-v61-mimari-t02-q1",
    "test_id": "lesson:mimari-v61-mimari-02-v61-mimari-t02-q1",
    "course": "Mimari",
    "unit_id": "mimari-v61-mimari-02",
    "unit_title": "Kemerin yük yolu ve yanal itki",
    "title": "Kemerin yük yolu ve yanal itki",
    "ordinal": 19,
    "fact_keys": [
      "v61-mimari-t02-q1",
      "v61-mimari-t02-q2",
      "v61-mimari-t02-q3",
      "v61-mimari-t02-q4",
      "v61-mimari-t02-q5"
    ]
  },
  {
    "lesson_id": "mimari-v61-mimari-03-v61-mimari-t03-q1",
    "test_id": "lesson:mimari-v61-mimari-03-v61-mimari-t03-q1",
    "course": "Mimari",
    "unit_id": "mimari-v61-mimari-03",
    "unit_title": "Merdivende kot, rıht ve basamak hesabı",
    "title": "Merdivende kot, rıht ve basamak hesabı",
    "ordinal": 20,
    "fact_keys": [
      "v61-mimari-t03-q1",
      "v61-mimari-t03-q2",
      "v61-mimari-t03-q3",
      "v61-mimari-t03-q4",
      "v61-mimari-t03-q5"
    ]
  },
  {
    "lesson_id": "mimari-v61-mimari-04-v61-mimari-t04-q1",
    "test_id": "lesson:mimari-v61-mimari-04-v61-mimari-t04-q1",
    "course": "Mimari",
    "unit_id": "mimari-v61-mimari-04",
    "unit_title": "Gölge geometrisi ve yönlenme",
    "title": "Gölge geometrisi ve yönlenme",
    "ordinal": 21,
    "fact_keys": [
      "v61-mimari-t04-q1",
      "v61-mimari-t04-q2",
      "v61-mimari-t04-q3",
      "v61-mimari-t04-q4",
      "v61-mimari-t04-q5"
    ]
  },
  {
    "lesson_id": "teknoloji-v61-teknoloji-01-v61-teknoloji-t01-q1",
    "test_id": "lesson:teknoloji-v61-teknoloji-01-v61-teknoloji-t01-q1",
    "course": "Teknoloji",
    "unit_id": "teknoloji-v61-teknoloji-01",
    "unit_title": "IPv4 alt ağında adres ve önek",
    "title": "IPv4 alt ağında adres ve önek",
    "ordinal": 18,
    "fact_keys": [
      "v61-teknoloji-t01-q1",
      "v61-teknoloji-t01-q2",
      "v61-teknoloji-t01-q3",
      "v61-teknoloji-t01-q4",
      "v61-teknoloji-t01-q5"
    ]
  },
  {
    "lesson_id": "teknoloji-v61-teknoloji-02-v61-teknoloji-t02-q1",
    "test_id": "lesson:teknoloji-v61-teknoloji-02-v61-teknoloji-t02-q1",
    "course": "Teknoloji",
    "unit_id": "teknoloji-v61-teknoloji-02",
    "unit_title": "Açık anahtar, imza ve sertifika zinciri",
    "title": "Açık anahtar, imza ve sertifika zinciri",
    "ordinal": 19,
    "fact_keys": [
      "v61-teknoloji-t02-q1",
      "v61-teknoloji-t02-q2",
      "v61-teknoloji-t02-q3",
      "v61-teknoloji-t02-q4",
      "v61-teknoloji-t02-q5"
    ]
  },
  {
    "lesson_id": "teknoloji-v61-teknoloji-03-v61-teknoloji-t03-q1",
    "test_id": "lesson:teknoloji-v61-teknoloji-03-v61-teknoloji-t03-q1",
    "course": "Teknoloji",
    "unit_id": "teknoloji-v61-teknoloji-03",
    "unit_title": "Sınıflandırmada dengesiz veri ve veri sızıntısı",
    "title": "Sınıflandırmada dengesiz veri ve veri sızıntısı",
    "ordinal": 20,
    "fact_keys": [
      "v61-teknoloji-t03-q1",
      "v61-teknoloji-t03-q2",
      "v61-teknoloji-t03-q3",
      "v61-teknoloji-t03-q4",
      "v61-teknoloji-t03-q5"
    ]
  },
  {
    "lesson_id": "teknoloji-v61-teknoloji-04-v61-teknoloji-t04-q1",
    "test_id": "lesson:teknoloji-v61-teknoloji-04-v61-teknoloji-t04-q1",
    "course": "Teknoloji",
    "unit_id": "teknoloji-v61-teknoloji-04",
    "unit_title": "Eşzamanlılıkta atomiklik ve yarış koşulu",
    "title": "Eşzamanlılıkta atomiklik ve yarış koşulu",
    "ordinal": 21,
    "fact_keys": [
      "v61-teknoloji-t04-q1",
      "v61-teknoloji-t04-q2",
      "v61-teknoloji-t04-q3",
      "v61-teknoloji-t04-q4",
      "v61-teknoloji-t04-q5"
    ]
  },
  {
    "lesson_id": "english-v61-ingilizce-01-l1",
    "test_id": "lesson:english-v61-ingilizce-01-l1",
    "course": "İngilizce",
    "unit_id": "english-v61-ingilizce-01",
    "unit_title": "B2/C1 · Olumsuz başlangıçta devrik yapı",
    "title": "B2/C1 · Olumsuz başlangıçta devrik yapı",
    "ordinal": 35,
    "fact_keys": [
      "v61-ingilizce-t01-q1",
      "v61-ingilizce-t01-q2",
      "v61-ingilizce-t01-q3",
      "v61-ingilizce-t01-q4",
      "v61-ingilizce-t01-q5"
    ]
  },
  {
    "lesson_id": "english-v61-ingilizce-02-l1",
    "test_id": "lesson:english-v61-ingilizce-02-l1",
    "course": "İngilizce",
    "unit_id": "english-v61-ingilizce-02",
    "unit_title": "B2/C1 · Ortak özne ve participle clause",
    "title": "B2/C1 · Ortak özne ve participle clause",
    "ordinal": 36,
    "fact_keys": [
      "v61-ingilizce-t02-q1",
      "v61-ingilizce-t02-q2",
      "v61-ingilizce-t02-q3",
      "v61-ingilizce-t02-q4",
      "v61-ingilizce-t02-q5"
    ]
  },
  {
    "lesson_id": "english-v61-ingilizce-03-l1",
    "test_id": "lesson:english-v61-ingilizce-03-l1",
    "course": "İngilizce",
    "unit_id": "english-v61-ingilizce-03",
    "unit_title": "B2/C1 · Vurguda it-cleft ve what-clause",
    "title": "B2/C1 · Vurguda it-cleft ve what-clause",
    "ordinal": 37,
    "fact_keys": [
      "v61-ingilizce-t03-q1",
      "v61-ingilizce-t03-q2",
      "v61-ingilizce-t03-q3",
      "v61-ingilizce-t03-q4",
      "v61-ingilizce-t03-q5"
    ]
  },
  {
    "lesson_id": "english-v61-ingilizce-04-l1",
    "test_id": "lesson:english-v61-ingilizce-04-l1",
    "course": "İngilizce",
    "unit_id": "english-v61-ingilizce-04",
    "unit_title": "B2/C1 · Tekrarı önleyen yardımcı ve yerine koyma",
    "title": "B2/C1 · Tekrarı önleyen yardımcı ve yerine koyma",
    "ordinal": 38,
    "fact_keys": [
      "v61-ingilizce-t04-q1",
      "v61-ingilizce-t04-q2",
      "v61-ingilizce-t04-q3",
      "v61-ingilizce-t04-q4",
      "v61-ingilizce-t04-q5"
    ]
  }
]$v61_lessons$::jsonb;
 tdata jsonb:=$v61_tests$[
  {
    "test_id": "quick:v61-mimari-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-mimari-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-ingilizce-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-vatandaslik-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzecilik-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-cografya-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tarih-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-kimya-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-biyoloji-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-tip-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-astronomi-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-muzik-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-sanat-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-felsefe-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-edebiyat-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-matematik-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-fizik-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-teknoloji-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t01-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t01-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t01-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t01-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t01-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t02-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t02-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t02-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t02-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t02-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t03-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t03-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t03-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t03-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t03-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t04-q1",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t04-q2",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t04-q3",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t04-q4",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "quick:v61-psikoloji-t04-q5",
    "kind": "quick",
    "max_points": 10,
    "total": 1
  },
  {
    "test_id": "lesson:tarih-v61-tarih-01-v61-tarih-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tarih-v61-tarih-02-v61-tarih-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tarih-v61-tarih-03-v61-tarih-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tarih-v61-tarih-04-v61-tarih-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:cografya-v61-cografya-01-v61-cografya-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:cografya-v61-cografya-02-v61-cografya-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:cografya-v61-cografya-03-v61-cografya-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:cografya-v61-cografya-04-v61-cografya-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:vatandaslik-v61-vatandaslik-01-v61-vatandaslik-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:vatandaslik-v61-vatandaslik-02-v61-vatandaslik-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:vatandaslik-v61-vatandaslik-03-v61-vatandaslik-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:vatandaslik-v61-vatandaslik-04-v61-vatandaslik-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzecilik-v61-muzecilik-01-v61-muzecilik-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzecilik-v61-muzecilik-02-v61-muzecilik-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzecilik-v61-muzecilik-03-v61-muzecilik-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzecilik-v61-muzecilik-04-v61-muzecilik-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:edebiyat-v61-edebiyat-01-v61-edebiyat-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:edebiyat-v61-edebiyat-02-v61-edebiyat-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:edebiyat-v61-edebiyat-03-v61-edebiyat-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:edebiyat-v61-edebiyat-04-v61-edebiyat-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:psikoloji-v61-psikoloji-01-v61-psikoloji-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:psikoloji-v61-psikoloji-02-v61-psikoloji-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:psikoloji-v61-psikoloji-03-v61-psikoloji-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:psikoloji-v61-psikoloji-04-v61-psikoloji-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:astronomi-v61-astronomi-01-v61-astronomi-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:astronomi-v61-astronomi-02-v61-astronomi-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:astronomi-v61-astronomi-03-v61-astronomi-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:astronomi-v61-astronomi-04-v61-astronomi-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:biyoloji-v61-biyoloji-01-v61-biyoloji-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:biyoloji-v61-biyoloji-02-v61-biyoloji-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:biyoloji-v61-biyoloji-03-v61-biyoloji-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:biyoloji-v61-biyoloji-04-v61-biyoloji-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:sanat-v61-sanat-01-v61-sanat-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:sanat-v61-sanat-02-v61-sanat-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:sanat-v61-sanat-03-v61-sanat-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:sanat-v61-sanat-04-v61-sanat-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:felsefe-v61-felsefe-01-v61-felsefe-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:felsefe-v61-felsefe-02-v61-felsefe-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:felsefe-v61-felsefe-03-v61-felsefe-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:felsefe-v61-felsefe-04-v61-felsefe-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:fizik-v61-fizik-01-v61-fizik-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:fizik-v61-fizik-02-v61-fizik-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:fizik-v61-fizik-03-v61-fizik-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:fizik-v61-fizik-04-v61-fizik-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:kimya-v61-kimya-01-v61-kimya-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:kimya-v61-kimya-02-v61-kimya-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:kimya-v61-kimya-03-v61-kimya-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:kimya-v61-kimya-04-v61-kimya-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:matematik-v61-matematik-01-v61-matematik-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:matematik-v61-matematik-02-v61-matematik-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:matematik-v61-matematik-03-v61-matematik-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:matematik-v61-matematik-04-v61-matematik-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tip-v61-tip-01-v61-tip-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tip-v61-tip-02-v61-tip-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tip-v61-tip-03-v61-tip-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tip-v61-tip-04-v61-tip-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzik-v61-muzik-01-v61-muzik-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzik-v61-muzik-02-v61-muzik-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzik-v61-muzik-03-v61-muzik-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:muzik-v61-muzik-04-v61-muzik-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:mimari-v61-mimari-01-v61-mimari-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:mimari-v61-mimari-02-v61-mimari-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:mimari-v61-mimari-03-v61-mimari-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:mimari-v61-mimari-04-v61-mimari-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:teknoloji-v61-teknoloji-01-v61-teknoloji-t01-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:teknoloji-v61-teknoloji-02-v61-teknoloji-t02-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:teknoloji-v61-teknoloji-03-v61-teknoloji-t03-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:teknoloji-v61-teknoloji-04-v61-teknoloji-t04-q1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v61-ingilizce-01-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v61-ingilizce-02-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v61-ingilizce-03-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v61-ingilizce-04-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  }
]$v61_tests$::jsonb;
begin
 if exists(select 1 from jsonb_to_recordset(qdata) as x(question_key text,note_id bigint,course text,topic text,accepted_answers jsonb,answer_language text,answer_policy jsonb) join lessogro_private.account_questions q using(question_key) where q.note_id is distinct from x.note_id or q.course is distinct from x.course or q.topic is distinct from x.topic or q.accepted_answers is distinct from x.accepted_answers or q.answer_language is distinct from x.answer_language or q.answer_policy is distinct from x.answer_policy) then raise exception 'V61_QUESTION_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(ldata) as x(lesson_id text,test_id text,course text,unit_id text,unit_title text,title text,ordinal integer,fact_keys jsonb) join lessogro_private.account_lessons l using(lesson_id) where l.test_id is distinct from x.test_id or l.course is distinct from x.course or l.unit_id is distinct from x.unit_id or l.unit_title is distinct from x.unit_title or l.title is distinct from x.title or l.ordinal is distinct from x.ordinal or l.fact_keys is distinct from x.fact_keys) then raise exception 'V61_LESSON_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(tdata) as x(test_id text,kind text,max_points integer,total integer) join public.lessogro_test_catalog t using(test_id) where t.kind is distinct from x.kind or t.max_points is distinct from x.max_points or t.total is distinct from x.total) then raise exception 'V61_TEST_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(qdata) as x(question_key text,note_id bigint) join lessogro_private.account_questions q using(note_id) where q.question_key<>x.question_key) then raise exception 'V61_NOTE_ID_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(ldata) as x(lesson_id text,course text,ordinal integer) join lessogro_private.account_lessons l using(course,ordinal) where l.lesson_id<>x.lesson_id) then raise exception 'V61_LESSON_ORDER_CONFLICT';end if;
 insert into public.lessogro_test_catalog(test_id,kind,max_points,total) select x.test_id,x.kind,x.max_points,x.total from jsonb_to_recordset(tdata) as x(test_id text,kind text,max_points integer,total integer) on conflict(test_id) do nothing;
 insert into lessogro_private.account_questions(question_key,note_id,course,topic,accepted_answers,answer_language,answer_policy) select x.question_key,x.note_id,x.course,x.topic,x.accepted_answers,x.answer_language,x.answer_policy from jsonb_to_recordset(qdata) as x(question_key text,note_id bigint,course text,topic text,accepted_answers jsonb,answer_language text,answer_policy jsonb) on conflict(question_key) do nothing;
 insert into lessogro_private.account_lessons(lesson_id,test_id,course,unit_id,unit_title,title,ordinal,fact_keys) select x.lesson_id,x.test_id,x.course,x.unit_id,x.unit_title,x.title,x.ordinal,x.fact_keys from jsonb_to_recordset(ldata) as x(lesson_id text,test_id text,course text,unit_id text,unit_title text,title text,ordinal integer,fact_keys jsonb) on conflict(lesson_id) do nothing;
end $catalog$;
insert into lessogro_private.account_migrations(version) values('v61-content') on conflict(version) do nothing;
commit;
