-- V63: yalnız katalog INSERT; hesap/ilerleme, şema ve RLS değişmez.
-- V61 uygulamada var, sunucuda yoksa aynı işlemde eklenir; mevcut eş kayıtta no-op.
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

do $preflight$ begin
 perform pg_advisory_xact_lock(hashtextextended('lessogro:content:v63',0));
 if to_regclass('lessogro_private.account_questions') is null or to_regclass('lessogro_private.account_lessons') is null or to_regclass('public.lessogro_test_catalog') is null or to_regclass('lessogro_private.account_migrations') is null then raise exception 'V63_EXISTING_CATALOG_REQUIRED';end if;
 if not exists(select 1 from lessogro_private.account_migrations where version='v45') or not exists(select 1 from lessogro_private.account_migrations where version='v53-content') or not exists(select 1 from lessogro_private.account_migrations where version='v56-content') or not exists(select 1 from lessogro_private.account_migrations where version='v57-content') then raise exception 'V63_V45_V53_V56_V57_CONTENT_REQUIRED';end if;
end $preflight$;

do $catalog$
declare qdata jsonb:=$v63_questions$[{"question_key":"v63-fizik-hidrostatik-karsilastirma-q1","note_id":3364308838,"course":"Fizik","topic":"Kap genişlese de basıncı derinlik belirler","accepted_answers":["20000"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-hidrostatik-karsilastirma-q2","note_id":3347531219,"course":"Fizik","topic":"Kap genişlese de basıncı derinlik belirler","accepted_answers":["3"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-hidrostatik-karsilastirma-q3","note_id":3330753600,"course":"Fizik","topic":"Kap genişlese de basıncı derinlik belirler","accepted_answers":["125"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-hidrostatik-karsilastirma-q4","note_id":3448196933,"course":"Fizik","topic":"Mutlak basınç ile sıvı basıncı aynı değildir","accepted_answers":["2"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-hidrostatik-karsilastirma-q5","note_id":3431419314,"course":"Fizik","topic":"Mutlak basınç ile sıvı basıncı aynı değildir","accepted_answers":["değişmez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-joule-guc-q1","note_id":328928535,"course":"Fizik","topic":"Gerilim sabitken büyük direnç daha az güç çeker","accepted_answers":["24"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-joule-guc-q2","note_id":345706154,"course":"Fizik","topic":"Gerilim sabitken büyük direnç daha az güç çeker","accepted_answers":["yarıya iner"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-joule-guc-q3","note_id":362483773,"course":"Fizik","topic":"Gerilim sabitken büyük direnç daha az güç çeker","accepted_answers":["0,5"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-joule-guc-q4","note_id":245040440,"course":"Fizik","topic":"Kilovatsaat bir güç birimi değildir","accepted_answers":["üç katına çıkar"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-joule-guc-q5","note_id":261818059,"course":"Fizik","topic":"Kilovatsaat bir güç birimi değildir","accepted_answers":["eşittir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-hava-sutunu-q1","note_id":1581252985,"course":"Fizik","topic":"Açık uçta yer değiştirme karını oluşur","accepted_answers":["200"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-hava-sutunu-q2","note_id":1530920128,"course":"Fizik","topic":"Açık uçta yer değiştirme karını oluşur","accepted_answers":["100"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-hava-sutunu-q3","note_id":1547697747,"course":"Fizik","topic":"Açık uçta yer değiştirme karını oluşur","accepted_answers":["300"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-hava-sutunu-q4","note_id":1631585842,"course":"Fizik","topic":"Her boru bütün harmonikleri vermez","accepted_answers":["yarıya iner"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-hava-sutunu-q5","note_id":1648363461,"course":"Fizik","topic":"Her boru bütün harmonikleri vermez","accepted_answers":["düğüm"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-atis-bagimsizligi-q1","note_id":301304951,"course":"Fizik","topic":"Yatay hız düşme süresini belirlemez","accepted_answers":["3"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-atis-bagimsizligi-q2","note_id":318082570,"course":"Fizik","topic":"Yatay hız düşme süresini belirlemez","accepted_answers":["24"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-atis-bagimsizligi-q3","note_id":334860189,"course":"Fizik","topic":"Yatay hız düşme süresini belirlemez","accepted_answers":["aşağıya"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-atis-bagimsizligi-q4","note_id":217416856,"course":"Fizik","topic":"Tepe noktasında hızın tamamı sıfır olmaz","accepted_answers":["eşittir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-fizik-atis-bagimsizligi-q5","note_id":234194475,"course":"Fizik","topic":"Tepe noktasında hızın tamamı sıfır olmaz","accepted_answers":["12"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-sinirlayici-reaktif-q1","note_id":38979067,"course":"Kimya","topic":"En az mol her zaman sınırlayıcı değildir","accepted_answers":["H₂"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-sinirlayici-reaktif-q2","note_id":55756686,"course":"Kimya","topic":"En az mol her zaman sınırlayıcı değildir","accepted_answers":["2"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-sinirlayici-reaktif-q3","note_id":72534305,"course":"Kimya","topic":"En az mol her zaman sınırlayıcı değildir","accepted_answers":["72"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-sinirlayici-reaktif-q4","note_id":89311924,"course":"Kimya","topic":"Yüzde verim neyin yüzdesidir?","accepted_answers":["1"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-sinirlayici-reaktif-q5","note_id":106089543,"course":"Kimya","topic":"Yüzde verim neyin yüzdesidir?","accepted_answers":["ıslak veya saf olmayan"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-denge-etki-q1","note_id":4105247211,"course":"Kimya","topic":"Q anlık oranı, K denge koşulunu anlatır","accepted_answers":["denge sabiti"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-denge-etki-q2","note_id":4122024830,"course":"Kimya","topic":"Q anlık oranı, K denge koşulunu anlatır","accepted_answers":["4"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-denge-etki-q3","note_id":4138802449,"course":"Kimya","topic":"Q anlık oranı, K denge koşulunu anlatır","accepted_answers":["değiştirmez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-denge-etki-q4","note_id":4155580068,"course":"Kimya","topic":"Üsleri atlamak denge yorumunu bozar","accepted_answers":["ürünler"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-denge-etki-q5","note_id":4172357687,"course":"Kimya","topic":"Üsleri atlamak denge yorumunu bozar","accepted_answers":["değişmez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-elektron-iyon-q1","note_id":2616201482,"course":"Kimya","topic":"Elektron sayısı ile proton sayısını ayrı izle","accepted_answers":["10"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-elektron-iyon-q2","note_id":2599423863,"course":"Kimya","topic":"Elektron sayısı ile proton sayısını ayrı izle","accepted_answers":["10"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-elektron-iyon-q3","note_id":2582646244,"course":"Kimya","topic":"Elektron sayısı ile proton sayısını ayrı izle","accepted_answers":["zıt"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-elektron-iyon-q4","note_id":2565868625,"course":"Kimya","topic":"Orbital doldurmak yalnız sayı yazmak değildir","accepted_answers":["bir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-elektron-iyon-q5","note_id":2549091006,"course":"Kimya","topic":"Orbital doldurmak yalnız sayı yazmak değildir","accepted_answers":["değişmez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-cozunurluk-yorum-q1","note_id":149136937,"course":"Kimya","topic":"Doymuş çözelti çözünenle dengededir","accepted_answers":["15"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-cozunurluk-yorum-q2","note_id":98804080,"course":"Kimya","topic":"Doymuş çözelti çözünenle dengededir","accepted_answers":["15"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-cozunurluk-yorum-q3","note_id":115581699,"course":"Kimya","topic":"Doymuş çözelti çözünenle dengededir","accepted_answers":["iki katına çıkar"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-cozunurluk-yorum-q4","note_id":199469794,"course":"Kimya","topic":"Gaz çözünürlüğünün basınç koşulu önemlidir","accepted_answers":["seyreltik"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-kimya-cozunurluk-yorum-q5","note_id":216247413,"course":"Kimya","topic":"Gaz çözünürlüğünün basınç koşulu önemlidir","accepted_answers":["maddeye ait veri"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-trig-donusum-q1","note_id":2137558850,"course":"Matematik","topic":"Genlik ile yukarı öteleme farklıdır","accepted_answers":["3"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-trig-donusum-q2","note_id":2120781231,"course":"Matematik","topic":"Genlik ile yukarı öteleme farklıdır","accepted_answers":["π/2"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-trig-donusum-q3","note_id":2104003612,"course":"Matematik","topic":"Genlik ile yukarı öteleme farklıdır","accepted_answers":["3"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-trig-donusum-q4","note_id":2087225993,"course":"Matematik","topic":"İçerideki katsayı yatay ölçeği değiştirir","accepted_answers":["sağa π/3"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-trig-donusum-q5","note_id":2070448374,"course":"Matematik","topic":"İçerideki katsayı yatay ölçeği değiştirir","accepted_answers":["3"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-matris-boyut-q1","note_id":4206868560,"course":"Matematik","topic":"Çarpımın iç boyutları eşleşir","accepted_answers":["2×4"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-matris-boyut-q2","note_id":4257201417,"course":"Matematik","topic":"Çarpımın iç boyutları eşleşir","accepted_answers":["tanımsızdır"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-matris-boyut-q3","note_id":4240423798,"course":"Matematik","topic":"Çarpımın iç boyutları eşleşir","accepted_answers":["5"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-matris-boyut-q4","note_id":4290756655,"course":"Matematik","topic":"İşlem sırası sonucu değiştirebilir","accepted_answers":["tanımsızdır"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-matris-boyut-q5","note_id":4273979036,"course":"Matematik","topic":"İşlem sırası sonucu değiştirebilir","accepted_answers":["A"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-aritmetik-terimler-q1","note_id":2026779663,"course":"Matematik","topic":"Terim sayısı ile adım sayısı bir eksik farklıdır","accepted_answers":["4"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-aritmetik-terimler-q2","note_id":2043557282,"course":"Matematik","topic":"Terim sayısı ile adım sayısı bir eksik farklıdır","accepted_answers":["6"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-aritmetik-terimler-q3","note_id":2060334901,"course":"Matematik","topic":"Terim sayısı ile adım sayısı bir eksik farklıdır","accepted_answers":["4"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-aritmetik-terimler-q4","note_id":1942891568,"course":"Matematik","topic":"Sabit fark ile sabit oran aynı model değildir","accepted_answers":["aritmetik"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-aritmetik-terimler-q5","note_id":1959669187,"course":"Matematik","topic":"Sabit fark ile sabit oran aynı model değildir","accepted_answers":["15"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-binom-katsayi-q1","note_id":441298822,"course":"Matematik","topic":"Terimin kuvvetleri toplamı sabittir","accepted_answers":["24"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-binom-katsayi-q2","note_id":424521203,"course":"Matematik","topic":"Terimin kuvvetleri toplamı sabittir","accepted_answers":["−1"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-binom-katsayi-q3","note_id":407743584,"course":"Matematik","topic":"Terimin kuvvetleri toplamı sabittir","accepted_answers":["1"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-binom-katsayi-q4","note_id":525186917,"course":"Matematik","topic":"Katsayı toplamı için değişkene bir verilir","accepted_answers":["15"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-matematik-binom-katsayi-q5","note_id":508409298,"course":"Matematik","topic":"Katsayı toplamı için değişkene bir verilir","accepted_answers":["32"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-baglanti-haritasi-q1","note_id":2884922622,"course":"Biyoloji","topic":"Aynı kromozom bağımsız dağılımı sınırlar","accepted_answers":["12"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-baglanti-haritasi-q2","note_id":2868145003,"course":"Biyoloji","topic":"Aynı kromozom bağımsız dağılımı sınırlar","accepted_answers":["daha yüksek"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-baglanti-haritasi-q3","note_id":2851367384,"course":"Biyoloji","topic":"Aynı kromozom bağımsız dağılımı sınırlar","accepted_answers":["ebeveyn tipleri"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-baglanti-haritasi-q4","note_id":2968810717,"course":"Biyoloji","topic":"Harita uzaklığı gözlenen oranla tahmin edilir","accepted_answers":["garantilemez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-baglanti-haritasi-q5","note_id":2952033098,"course":"Biyoloji","topic":"Harita uzaklığı gözlenen oranla tahmin edilir","accepted_answers":["eksik tahminine"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-hw-alel-q1","note_id":3557679054,"course":"Biyoloji","topic":"Genotipleri sayarak alel sıklığını bul","accepted_answers":["0,4"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-hw-alel-q2","note_id":3540901435,"course":"Biyoloji","topic":"Genotipleri sayarak alel sıklığını bul","accepted_answers":["0,3"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-hw-alel-q3","note_id":3524123816,"course":"Biyoloji","topic":"Genotipleri sayarak alel sıklığını bul","accepted_answers":["80"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-hw-alel-q4","note_id":3641567149,"course":"Biyoloji","topic":"Dengeye uyum, bütün süreçlerin yokluğunu kanıtlamaz","accepted_answers":["tek başına belirlemediğini"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-hw-alel-q5","note_id":3624789530,"course":"Biyoloji","topic":"Dengeye uyum, bütün süreçlerin yokluğunu kanıtlamaz","accepted_answers":["kanıtlamaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-hucre-kontrol-q1","note_id":2017654525,"course":"Biyoloji","topic":"Büyüme sinyali ile kontrol freni farklıdır","accepted_answers":["işlev kazanımı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-hucre-kontrol-q2","note_id":1967321668,"course":"Biyoloji","topic":"Büyüme sinyali ile kontrol freni farklıdır","accepted_answers":["onarım için zaman"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-hucre-kontrol-q3","note_id":1984099287,"course":"Biyoloji","topic":"Büyüme sinyali ile kontrol freni farklıdır","accepted_answers":["denetimini"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-hucre-kontrol-q4","note_id":1933766430,"course":"Biyoloji","topic":"Kontrol noktası bir onarım fırsatıdır","accepted_answers":["yanlıştır"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-hucre-kontrol-q5","note_id":1950544049,"course":"Biyoloji","topic":"Kontrol noktası bir onarım fırsatıdır","accepted_answers":["koruyucu"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-cicek-cift-dollenme-q1","note_id":3856797925,"course":"Biyoloji","topic":"Tohum ile meyvenin kökeni farklıdır","accepted_answers":["2n"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-cicek-cift-dollenme-q2","note_id":3806465068,"course":"Biyoloji","topic":"Tohum ile meyvenin kökeni farklıdır","accepted_answers":["3n"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-cicek-cift-dollenme-q3","note_id":3823242687,"course":"Biyoloji","topic":"Tohum ile meyvenin kökeni farklıdır","accepted_answers":["tohum taslağı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-cicek-cift-dollenme-q4","note_id":3772909830,"course":"Biyoloji","topic":"İki birleşme iki farklı doku oluşturur","accepted_answers":["tozlaşma"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-biyoloji-cicek-cift-dollenme-q5","note_id":3789687449,"course":"Biyoloji","topic":"İki birleşme iki farklı doku oluşturur","accepted_answers":["3n"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-gecis-derinligi-q1","note_id":52941000,"course":"Astronomi","topic":"Gözlenen düşüşü üçüncü kaynağın ışığı seyreltebilir","accepted_answers":["2"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-gecis-derinligi-q2","note_id":103273857,"course":"Astronomi","topic":"Gözlenen düşüşü üçüncü kaynağın ışığı seyreltebilir","accepted_answers":["7"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-gecis-derinligi-q3","note_id":86496238,"course":"Astronomi","topic":"Gözlenen düşüşü üçüncü kaynağın ışığı seyreltebilir","accepted_answers":["seyrelme"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-gecis-derinligi-q4","note_id":136829095,"course":"Astronomi","topic":"Tek sinyalden doğrulamaya çoklu kanıt","accepted_answers":["alternatif açıklama denetimi"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-gecis-derinligi-q5","note_id":120051476,"course":"Astronomi","topic":"Tek sinyalden doğrulamaya çoklu kanıt","accepted_answers":["kaynak karışımı varsayımına"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-radyo-cozunurluk-q1","note_id":3350186803,"course":"Astronomi","topic":"Büyük ayrım daha küçük açıyı ayırır","accepted_answers":["yarıya iner"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-radyo-cozunurluk-q2","note_id":3366964422,"course":"Astronomi","topic":"Büyük ayrım daha küçük açıyı ayırır","accepted_answers":["üç katına çıkar"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-radyo-cozunurluk-q3","note_id":3383742041,"course":"Astronomi","topic":"Büyük ayrım daha küçük açıyı ayırır","accepted_answers":["toplama alanını"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-radyo-cozunurluk-q4","note_id":3400519660,"course":"Astronomi","topic":"Radyo görüntüsü duyulan ses değildir","accepted_answers":["elektromanyetik"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-radyo-cozunurluk-q5","note_id":3417297279,"course":"Astronomi","topic":"Radyo görüntüsü duyulan ses değildir","accepted_answers":["görselleştirme seçimi"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-orneklem-yanliligi-q1","note_id":132066065,"course":"Astronomi","topic":"Gökyüzünün en parlakları tipik yıldız değildir","accepted_answers":["eksik temsil eder"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-orneklem-yanliligi-q2","note_id":81733208,"course":"Astronomi","topic":"Gökyüzünün en parlakları tipik yıldız değildir","accepted_answers":["hacim"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-orneklem-yanliligi-q3","note_id":98510827,"course":"Astronomi","topic":"Gökyüzünün en parlakları tipik yıldız değildir","accepted_answers":["uzaklık"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-orneklem-yanliligi-q4","note_id":182398922,"course":"Astronomi","topic":"Cüce ve dev adları görünür parlaklık sırası değildir","accepted_answers":["yetersizdir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-orneklem-yanliligi-q5","note_id":199176541,"course":"Astronomi","topic":"Cüce ve dev adları görünür parlaklık sırası değildir","accepted_answers":["seçilim yanlılığı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-ters-kare-aki-q1","note_id":1777483357,"course":"Astronomi","topic":"Aynı ışık daha büyük küreye yayılır","accepted_answers":["dörtte biri"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-ters-kare-aki-q2","note_id":1727150500,"course":"Astronomi","topic":"Aynı ışık daha büyük küreye yayılır","accepted_answers":["üç kat"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-ters-kare-aki-q3","note_id":1743928119,"course":"Astronomi","topic":"Aynı ışık daha büyük küreye yayılır","accepted_answers":["2F"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-ters-kare-aki-q4","note_id":1693595262,"course":"Astronomi","topic":"İki yıldızın akıları toplanır, kadirleri değil","accepted_answers":["değişmez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-astronomi-ters-kare-aki-q5","note_id":1710372881,"course":"Astronomi","topic":"İki yıldızın akıları toplanır, kadirleri değil","accepted_answers":["W ve W/m²"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-soluk-hacimleri-q1","note_id":2111286165,"course":"Tıp","topic":"Sık soluk her zaman daha çok gaz değişimi değildir","accepted_answers":["eşittir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-soluk-hacimleri-q2","note_id":2060953308,"course":"Tıp","topic":"Sık soluk her zaman daha çok gaz değişimi değildir","accepted_answers":["1200"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-soluk-hacimleri-q3","note_id":2077730927,"course":"Tıp","topic":"Sık soluk her zaman daha çok gaz değişimi değildir","accepted_answers":["azaltabilir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-soluk-hacimleri-q4","note_id":2027398070,"course":"Tıp","topic":"Basınç farkı akciğere hava sokar","accepted_answers":["içeriye"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-soluk-hacimleri-q5","note_id":2044175689,"course":"Tıp","topic":"Basınç farkı akciğere hava sokar","accepted_answers":["elastik geri dönüşü"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-asit-baz-fizyoloji-q1","note_id":3846011529,"course":"Tıp","topic":"Tampon pH değişimini azaltır, asidi yok etmez","accepted_answers":["düşürme"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-asit-baz-fizyoloji-q2","note_id":3795678672,"course":"Tıp","topic":"Tampon pH değişimini azaltır, asidi yok etmez","accepted_answers":["sınırlamaktır"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-asit-baz-fizyoloji-q3","note_id":3812456291,"course":"Tıp","topic":"Tampon pH değişimini azaltır, asidi yok etmez","accepted_answers":["yükselebilir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-asit-baz-fizyoloji-q4","note_id":3896344386,"course":"Tıp","topic":"Akciğer ve böbrek farklı zamanlarda yanıt verir","accepted_answers":["böbrek"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-asit-baz-fizyoloji-q5","note_id":3913122005,"course":"Tıp","topic":"Akciğer ve böbrek farklı zamanlarda yanıt verir","accepted_answers":["tek başına kanıtlamaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-aksiyon-esik-q1","note_id":2735241065,"course":"Tıp","topic":"Daha güçlü uyaran daha büyük tek impuls değildir","accepted_answers":["sıklığı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-aksiyon-esik-q2","note_id":2684908208,"course":"Tıp","topic":"Daha güçlü uyaran daha büyük tek impuls değildir","accepted_answers":["başlatamaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-aksiyon-esik-q3","note_id":2701685827,"course":"Tıp","topic":"Daha güçlü uyaran daha büyük tek impuls değildir","accepted_answers":["Na⁺"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-aksiyon-esik-q4","note_id":2785573922,"course":"Tıp","topic":"Refrakter dönem iletim düzenini sınırlar","accepted_answers":["negatif"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-aksiyon-esik-q5","note_id":2802351541,"course":"Tıp","topic":"Refrakter dönem iletim düzenini sınırlar","accepted_answers":["yanlıştır"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-yutma-yolu-q1","note_id":3971467454,"course":"Tıp","topic":"Çiğneme yüzeyi artırır, bağları enzim keser","accepted_answers":["yüzey alanını"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-yutma-yolu-q2","note_id":3954689835,"course":"Tıp","topic":"Çiğneme yüzeyi artırır, bağları enzim keser","accepted_answers":["nişasta"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-yutma-yolu-q3","note_id":3937912216,"course":"Tıp","topic":"Çiğneme yüzeyi artırır, bağları enzim keser","accepted_answers":["peristaltizm"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-yutma-yolu-q4","note_id":4055355549,"course":"Tıp","topic":"Özofagus yalnız yer çekimine dayanmaz","accepted_answers":["yanlıştır"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tip-yutma-yolu-q5","note_id":4038577930,"course":"Tıp","topic":"Özofagus yalnız yer çekimine dayanmaz","accepted_answers":["mekanik"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-erdem-karakter-q1","note_id":1901456040,"course":"Felsefe","topic":"Tek doğru eylem ile yerleşik erdem farklıdır","accepted_answers":["erdem"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-erdem-karakter-q2","note_id":1951788897,"course":"Felsefe","topic":"Tek doğru eylem ile yerleşik erdem farklıdır","accepted_answers":["gözü karalık"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-erdem-karakter-q3","note_id":1935011278,"course":"Felsefe","topic":"Tek doğru eylem ile yerleşik erdem farklıdır","accepted_answers":["hatalıdır"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-erdem-karakter-q4","note_id":1985344135,"course":"Felsefe","topic":"Pratik bilgelik mekanik bir orta bulmak değildir","accepted_answers":["pratik"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-erdem-karakter-q5","note_id":1968566516,"course":"Felsefe","topic":"Pratik bilgelik mekanik bir orta bulmak değildir","accepted_answers":["tek başına kanıtlamaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-odev-sinir-q1","note_id":1130252725,"course":"Felsefe","topic":"İyi sonuç her aracı meşrulaştırır mı?","accepted_answers":["ahlaki sınırlarını"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-odev-sinir-q2","note_id":1079919868,"course":"Felsefe","topic":"İyi sonuç her aracı meşrulaştırır mı?","accepted_answers":["yalnızca araç olarak"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-odev-sinir-q3","note_id":1096697487,"course":"Felsefe","topic":"İyi sonuç her aracı meşrulaştırır mı?","accepted_answers":["yanlıştır"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-odev-sinir-q4","note_id":1046364630,"course":"Felsefe","topic":"Kişiyi yalnız araç olarak kullanmak","accepted_answers":["zorunlu kılmaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-odev-sinir-q5","note_id":1063142249,"course":"Felsefe","topic":"Kişiyi yalnız araç olarak kullanmak","accepted_answers":["yükümlülük"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-tumevarim-gerekce-q1","note_id":1222550916,"course":"Felsefe","topic":"Çok gözlem mantıksal zorunluluk değildir","accepted_answers":["mantıksal"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-tumevarim-gerekce-q2","note_id":1272883773,"course":"Felsefe","topic":"Çok gözlem mantıksal zorunluluk değildir","accepted_answers":["döngüsellik"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-tumevarim-gerekce-q3","note_id":1256106154,"course":"Felsefe","topic":"Çok gözlem mantıksal zorunluluk değildir","accepted_answers":["gözlenmemiş durumlara"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-tumevarim-gerekce-q4","note_id":1172218059,"course":"Felsefe","topic":"Yöntemi kendi başarısıyla savunmanın sınırı","accepted_answers":["imkânsız"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-tumevarim-gerekce-q5","note_id":1155440440,"course":"Felsefe","topic":"Yöntemi kendi başarısıyla savunmanın sınırı","accepted_answers":["gerektirmez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-bilgi-sans-q1","note_id":1517464666,"course":"Felsefe","topic":"Doğru çıkmak bilmekle aynı olmayabilir","accepted_answers":["bilgi"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-bilgi-sans-q2","note_id":1500687047,"course":"Felsefe","topic":"Doğru çıkmak bilmekle aynı olmayabilir","accepted_answers":["garantilemez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-bilgi-sans-q3","note_id":1483909428,"course":"Felsefe","topic":"Doğru çıkmak bilmekle aynı olmayabilir","accepted_answers":["yeterli"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-bilgi-sans-q4","note_id":1467131809,"course":"Felsefe","topic":"Gerekçeyi sonuca bakarak üretme","accepted_answers":["otomatik doğrulamadığını gösterir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-felsefe-bilgi-sans-q5","note_id":1450354190,"course":"Felsefe","topic":"Gerekçeyi sonuca bakarak üretme","accepted_answers":["doğruluk"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-gestalt-uygulama-q1","note_id":3004766555,"course":"Psikoloji","topic":"Yakınlık ile benzerlik ayrı ipuçlarıdır","accepted_answers":["yakınlık"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-gestalt-uygulama-q2","note_id":3021544174,"course":"Psikoloji","topic":"Yakınlık ile benzerlik ayrı ipuçlarıdır","accepted_answers":["benzerlik"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-gestalt-uygulama-q3","note_id":3038321793,"course":"Psikoloji","topic":"Yakınlık ile benzerlik ayrı ipuçlarıdır","accepted_answers":["kapanma"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-gestalt-uygulama-q4","note_id":3055099412,"course":"Psikoloji","topic":"Eksik çizgiyi zihinde tamamlama","accepted_answers":["algısal örgütleme"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-gestalt-uygulama-q5","note_id":3071877031,"course":"Psikoloji","topic":"Eksik çizgiyi zihinde tamamlama","accepted_answers":["bağlamdan"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-uyku-evre-q1","note_id":2110784364,"course":"Psikoloji","topic":"Uyku tek tip bir hareketsizlik değildir","accepted_answers":["NREM 2"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-uyku-evre-q2","note_id":2161117221,"course":"Psikoloji","topic":"Uyku tek tip bir hareketsizlik değildir","accepted_answers":["NREM 3"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-uyku-evre-q3","note_id":2144339602,"course":"Psikoloji","topic":"Uyku tek tip bir hareketsizlik değildir","accepted_answers":["aşırı genellemedir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-uyku-evre-q4","note_id":2060451507,"course":"Psikoloji","topic":"Kayıt bulgusu ile gündelik yargıyı ayır","accepted_answers":["döngüsel"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-uyku-evre-q5","note_id":2043673888,"course":"Psikoloji","topic":"Kayıt bulgusu ile gündelik yargıyı ayır","accepted_answers":["yetersizdir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-atfetme-durum-q1","note_id":1357965063,"course":"Psikoloji","topic":"Davranışın nedeni yalnız kişilik olmayabilir","accepted_answers":["temel atfetme"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-atfetme-durum-q2","note_id":1374742682,"course":"Psikoloji","topic":"Davranışın nedeni yalnız kişilik olmayabilir","accepted_answers":["bağlamın eşitsiz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-atfetme-durum-q3","note_id":1391520301,"course":"Psikoloji","topic":"Davranışın nedeni yalnız kişilik olmayabilir","accepted_answers":["durumsal"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-atfetme-durum-q4","note_id":1274076968,"course":"Psikoloji","topic":"Kendimizle başkası için farklı açıklama","accepted_answers":["savunmaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-atfetme-durum-q5","note_id":1290854587,"course":"Psikoloji","topic":"Kendimizle başkası için farklı açıklama","accepted_answers":["ek durum bilgisi"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-sinyal-karar-q1","note_id":3416972189,"course":"Psikoloji","topic":"Yanlış alarm algının tek ölçüsü değildir","accepted_answers":["yanlış alarm"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-sinyal-karar-q2","note_id":3366639332,"course":"Psikoloji","topic":"Yanlış alarm algının tek ölçüsü değildir","accepted_answers":["kaçırma"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-sinyal-karar-q3","note_id":3383416951,"course":"Psikoloji","topic":"Yanlış alarm algının tek ölçüsü değildir","accepted_answers":["ölçütü"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-sinyal-karar-q4","note_id":3333084094,"course":"Psikoloji","topic":"Tedbirli karar ile iyi ayırt etme farklıdır","accepted_answers":["doğru ret"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-psikoloji-sinyal-karar-q5","note_id":3349861713,"course":"Psikoloji","topic":"Tedbirli karar ile iyi ayırt etme farklıdır","accepted_answers":["kanıtlamaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-izlenim-modernlik-q1","note_id":935848706,"course":"Sanat","topic":"Gündelik yaşam da resmin konusu olabilir","accepted_answers":["karşı örnek"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-izlenim-modernlik-q2","note_id":919071087,"course":"Sanat","topic":"Gündelik yaşam da resmin konusu olabilir","accepted_answers":["indirgemecidir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-izlenim-modernlik-q3","note_id":902293468,"course":"Sanat","topic":"Gündelik yaşam da resmin konusu olabilir","accepted_answers":["göstermez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-izlenim-modernlik-q4","note_id":885515849,"course":"Sanat","topic":"Grup adı tek tip teknik demek değildir","accepted_answers":["çeşitliliği"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-izlenim-modernlik-q5","note_id":868738230,"course":"Sanat","topic":"Grup adı tek tip teknik demek değildir","accepted_answers":["yaşamla"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-portre-yorum-q1","note_id":139124173,"course":"Sanat","topic":"Portre yalnız görünüşün kopyası değildir","accepted_answers":["temsil tercihlerini"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-portre-yorum-q2","note_id":88791316,"course":"Sanat","topic":"Portre yalnız görünüşün kopyası değildir","accepted_answers":["sunulan statüsü"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-portre-yorum-q3","note_id":105568935,"course":"Sanat","topic":"Portre yalnız görünüşün kopyası değildir","accepted_answers":["seçimlerini"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-portre-yorum-q4","note_id":55236078,"course":"Sanat","topic":"Otoportrede ressam aynı zamanda öznedir","accepted_answers":["gerekçesizdir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-portre-yorum-q5","note_id":72013697,"course":"Sanat","topic":"Otoportrede ressam aynı zamanda öznedir","accepted_answers":["sınırlar"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-boya-baglayici-q1","note_id":643747717,"course":"Sanat","topic":"Rengi veren madde ile onu tutan madde farklıdır","accepted_answers":["pigment ve bağlayıcı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-boya-baglayici-q2","note_id":593414860,"course":"Sanat","topic":"Rengi veren madde ile onu tutan madde farklıdır","accepted_answers":["göstermez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-boya-baglayici-q3","note_id":610192479,"course":"Sanat","topic":"Rengi veren madde ile onu tutan madde farklıdır","accepted_answers":["taşıyıcı yüzey"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-boya-baglayici-q4","note_id":559859622,"course":"Sanat","topic":"Destek yüzeyi teknikle aynı şey değildir","accepted_answers":["mümkün değildir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-boya-baglayici-q5","note_id":576637241,"course":"Sanat","topic":"Destek yüzeyi teknikle aynı şey değildir","accepted_answers":["değiştirebilir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-baski-matris-q1","note_id":347619807,"course":"Sanat","topic":"Mürekkebin kaldığı yer tekniği açıklar","accepted_answers":["yüksek kalan"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-baski-matris-q2","note_id":364397426,"course":"Sanat","topic":"Mürekkebin kaldığı yer tekniği açıklar","accepted_answers":["kazınmış çizgiler"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-baski-matris-q3","note_id":381175045,"course":"Sanat","topic":"Mürekkebin kaldığı yer tekniği açıklar","accepted_answers":["ters"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-baski-matris-q4","note_id":263731712,"course":"Sanat","topic":"Baskı yönü kalıptan tersine dönebilir","accepted_answers":["yetkisiz kopya"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-sanat-baski-matris-q5","note_id":280509331,"course":"Sanat","topic":"Baskı yönü kalıptan tersine dönebilir","accepted_answers":["kalıpta nerede kaldığı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-nem-malzeme-q1","note_id":990428540,"course":"Müzecilik","topic":"Nem bütün malzemeleri aynı etkilemez","accepted_answers":["mekanik gerilme"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-nem-malzeme-q2","note_id":1040761397,"course":"Müzecilik","topic":"Nem bütün malzemeleri aynı etkilemez","accepted_answers":["uç değerleri"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-nem-malzeme-q3","note_id":1023983778,"course":"Müzecilik","topic":"Nem bütün malzemeleri aynı etkilemez","accepted_answers":["uygun değildir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-nem-malzeme-q4","note_id":940095683,"course":"Müzecilik","topic":"Ortalama kadar dalgalanma da önemlidir","accepted_answers":["fiziksel"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-nem-malzeme-q5","note_id":923318064,"course":"Müzecilik","topic":"Ortalama kadar dalgalanma da önemlidir","accepted_answers":["durum incelemesi"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-zararli-izleme-q1","note_id":3505113296,"course":"Müzecilik","topic":"Tuzak bir ilaçlama sayacı değildir","accepted_answers":["örüntüyü"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-zararli-izleme-q2","note_id":3555446153,"course":"Müzecilik","topic":"Tuzak bir ilaçlama sayacı değildir","accepted_answers":["tek başına kanıtlamaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-zararli-izleme-q3","note_id":3538668534,"course":"Müzecilik","topic":"Tuzak bir ilaçlama sayacı değildir","accepted_answers":["önleyici"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-zararli-izleme-q4","note_id":3589001391,"course":"Müzecilik","topic":"Yeni girişler mevcut koleksiyonu etkileyebilir","accepted_answers":["girişini"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-zararli-izleme-q5","note_id":3572223772,"course":"Müzecilik","topic":"Yeni girişler mevcut koleksiyonu etkileyebilir","accepted_answers":["gerekçesizdir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-mense-etik-q1","note_id":3990394636,"course":"Müzecilik","topic":"Satış belgesi köken zincirinin tamamı değildir","accepted_answers":["kanıtlamaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-mense-etik-q2","note_id":4040727493,"course":"Müzecilik","topic":"Satış belgesi köken zincirinin tamamı değildir","accepted_answers":["uygunsuzdur"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-mense-etik-q3","note_id":4023949874,"course":"Müzecilik","topic":"Satış belgesi köken zincirinin tamamı değildir","accepted_answers":["ayrı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-mense-etik-q4","note_id":3940061779,"course":"Müzecilik","topic":"Belirsizliği görünür kaydetmek","accepted_answers":["izlenebilirlik"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-mense-etik-q5","note_id":3923284160,"course":"Müzecilik","topic":"Belirsizliği görünür kaydetmek","accepted_answers":["ek araştırma"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-nesne-kayit-q1","note_id":3493494756,"course":"Müzecilik","topic":"Gözlenen malzeme ile atfedilen işlev","accepted_answers":["uygun değildir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-nesne-kayit-q2","note_id":3543827613,"course":"Müzecilik","topic":"Gözlenen malzeme ile atfedilen işlev","accepted_answers":["kurum envanter numarası"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-nesne-kayit-q3","note_id":3527049994,"course":"Müzecilik","topic":"Gözlenen malzeme ile atfedilen işlev","accepted_answers":["kanıt ve yorum"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-nesne-kayit-q4","note_id":3443161899,"course":"Müzecilik","topic":"Nesnenin benzersiz kaydı önemlidir","accepted_answers":["korunur"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzecilik-nesne-kayit-q5","note_id":3426384280,"course":"Müzecilik","topic":"Nesnenin benzersiz kaydı önemlidir","accepted_answers":["yanlış kesinlik"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-db-tutarlilik-q1","note_id":482721900,"course":"Teknoloji","topic":"Birincil anahtar satırı tanımlar","accepted_answers":["birincil anahtar"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-db-tutarlilik-q2","note_id":533054757,"course":"Teknoloji","topic":"Birincil anahtar satırı tanımlar","accepted_answers":["yabancı anahtar"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-db-tutarlilik-q3","note_id":516277138,"course":"Teknoloji","topic":"Birincil anahtar satırı tanımlar","accepted_answers":["kararlı kullanıcı kimliği"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-db-tutarlilik-q4","note_id":432389043,"course":"Teknoloji","topic":"Yabancı anahtar ilişkinin varlığını denetler","accepted_answers":["kanıtlamaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-db-tutarlilik-q5","note_id":415611424,"course":"Teknoloji","topic":"Yabancı anahtar ilişkinin varlığını denetler","accepted_answers":["veri tabanında"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-http-dogrulama-q1","note_id":995370305,"course":"Teknoloji","topic":"no-cache ile no-store aynı talimat değildir","accepted_answers":["no-cache"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-http-dogrulama-q2","note_id":945037448,"course":"Teknoloji","topic":"no-cache ile no-store aynı talimat değildir","accepted_answers":["no-store"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-http-dogrulama-q3","note_id":961815067,"course":"Teknoloji","topic":"no-cache ile no-store aynı talimat değildir","accepted_answers":["304"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-http-dogrulama-q4","note_id":1045703162,"course":"Teknoloji","topic":"304 yanıtı yeni gövde taşımayabilir","accepted_answers":["ETag"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-http-dogrulama-q5","note_id":1062480781,"course":"Teknoloji","topic":"304 yanıtı yeni gövde taşımayabilir","accepted_answers":["veri sızıntısı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-algoritma-olcek-q1","note_id":4258627041,"course":"Teknoloji","topic":"İkili arama sıralı veri ister","accepted_answers":["sıralı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-algoritma-olcek-q2","note_id":4208294184,"course":"Teknoloji","topic":"İkili arama sıralı veri ister","accepted_answers":["gerekçesizdir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-algoritma-olcek-q3","note_id":4225071803,"course":"Teknoloji","topic":"İkili arama sıralı veri ister","accepted_answers":["iki kat"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-algoritma-olcek-q4","note_id":13992602,"course":"Teknoloji","topic":"Büyük O kesin saniye vermez","accepted_answers":["9"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-algoritma-olcek-q5","note_id":30770221,"course":"Teknoloji","topic":"Büyük O kesin saniye vermez","accepted_answers":["çıkarılamaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-unicode-bayt-q1","note_id":3676751010,"course":"Teknoloji","topic":"Bir karakter her zaman bir bayt değildir","accepted_answers":["20"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-unicode-bayt-q2","note_id":3659973391,"course":"Teknoloji","topic":"Bir karakter her zaman bir bayt değildir","accepted_answers":["zorunlu değildir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-unicode-bayt-q3","note_id":3643195772,"course":"Teknoloji","topic":"Bir karakter her zaman bir bayt değildir","accepted_answers":["Unicode normalleştirme"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-unicode-bayt-q4","note_id":3626418153,"course":"Teknoloji","topic":"Görsel eşlik ile bayt eşliği farklıdır","accepted_answers":["mümkündür"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-teknoloji-unicode-bayt-q5","note_id":3609640534,"course":"Teknoloji","topic":"Görsel eşlik ile bayt eşliği farklıdır","accepted_answers":["bozuk karakterler"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-ingilizce-mixed-conditions-q1","note_id":1480914369,"course":"İngilizce","topic":"Geçmiş koşul bugünkü sonucu etkileyebilir","accepted_answers":["would"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-mixed-conditions-q2","note_id":1430581512,"course":"İngilizce","topic":"Geçmiş koşul bugünkü sonucu etkileyebilir","accepted_answers":["be"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-mixed-conditions-q3","note_id":1447359131,"course":"İngilizce","topic":"Geçmiş koşul bugünkü sonucu etkileyebilir","accepted_answers":["have"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-mixed-conditions-q4","note_id":1531247226,"course":"İngilizce","topic":"Bugünkü özellik geçmiş kararı açıklayabilir","accepted_answers":["geçmişe"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-mixed-conditions-q5","note_id":1548024845,"course":"İngilizce","topic":"Bugünkü özellik geçmiş kararı açıklayabilir","accepted_answers":["geçmişteki karşıt durumu"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-past-deduction-q1","note_id":1629894079,"course":"İngilizce","topic":"must have bir geçmiş zorunluluk değildir","accepted_answers":["have"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-past-deduction-q2","note_id":1646671698,"course":"İngilizce","topic":"must have bir geçmiş zorunluluk değildir","accepted_answers":["been"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-past-deduction-q3","note_id":1663449317,"course":"İngilizce","topic":"must have bir geçmiş zorunluluk değildir","accepted_answers":["might"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-past-deduction-q4","note_id":1546005984,"course":"İngilizce","topic":"Olasılık ve olanaksızlık farklı yardımcı ister","accepted_answers":["zorunluluk"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-past-deduction-q5","note_id":1562783603,"course":"İngilizce","topic":"Olasılık ve olanaksızlık farklı yardımcı ister","accepted_answers":["eleştiri"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-reporting-passive-q1","note_id":1342984719,"course":"İngilizce","topic":"It is believed ile özne odaklı yapı","accepted_answers":["to"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-reporting-passive-q2","note_id":1359762338,"course":"İngilizce","topic":"It is believed ile özne odaklı yapı","accepted_answers":["have"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-reporting-passive-q3","note_id":1376539957,"course":"İngilizce","topic":"It is believed ile özne odaklı yapı","accepted_answers":["is"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-reporting-passive-q4","note_id":1259096624,"course":"İngilizce","topic":"Daha önceki olaya perfect infinitive","accepted_answers":["önce"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-reporting-passive-q5","note_id":1275874243,"course":"İngilizce","topic":"Daha önceki olaya perfect infinitive","accepted_answers":["garanti vermez"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-quantifier-nuance-q1","note_id":3450044454,"course":"İngilizce","topic":"Few ile a few aynı değerlendirmeyi taşımaz","accepted_answers":["little"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-quantifier-nuance-q2","note_id":3433266835,"course":"İngilizce","topic":"Few ile a few aynı değerlendirmeyi taşımaz","accepted_answers":["a few"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-quantifier-nuance-q3","note_id":3416489216,"course":"İngilizce","topic":"Few ile a few aynı değerlendirmeyi taşımaz","accepted_answers":["much"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-quantifier-nuance-q4","note_id":3533932549,"course":"İngilizce","topic":"Many ve much ismin sayılabilirliğine bağlıdır","accepted_answers":["pieces"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-ingilizce-quantifier-nuance-q5","note_id":3517154930,"course":"İngilizce","topic":"Many ve much ismin sayılabilirliğine bağlıdır","accepted_answers":["azlığını"],"answer_language":"en","answer_policy":{}},{"question_key":"v63-cografya-buzul-kanit-q1","note_id":1063397581,"course":"Coğrafya","topic":"Geniş tabanlı vadi geçmişteki buzu anlatabilir","accepted_answers":["buzul"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-buzul-kanit-q2","note_id":1013064724,"course":"Coğrafya","topic":"Geniş tabanlı vadi geçmişteki buzu anlatabilir","accepted_answers":["kanıtlamaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-buzul-kanit-q3","note_id":1029842343,"course":"Coğrafya","topic":"Geniş tabanlı vadi geçmişteki buzu anlatabilir","accepted_answers":["biriktirme"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-buzul-kanit-q4","note_id":979509486,"course":"Coğrafya","topic":"Moren buzulun taşıdığı malzemenin izidir","accepted_answers":["asılı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-buzul-kanit-q5","note_id":996287105,"course":"Coğrafya","topic":"Moren buzulun taşıdığı malzemenin izidir","accepted_answers":["buzul etkinliği"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-adiyabatik-bulut-q1","note_id":636943013,"course":"Coğrafya","topic":"Hava yükselirken çevre basıncı azalır","accepted_answers":["soğur"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-adiyabatik-bulut-q2","note_id":586610156,"course":"Coğrafya","topic":"Hava yükselirken çevre basıncı azalır","accepted_answers":["damlacık ve buz kristallerinden"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-adiyabatik-bulut-q3","note_id":603387775,"course":"Coğrafya","topic":"Hava yükselirken çevre basıncı azalır","accepted_answers":["5"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-adiyabatik-bulut-q4","note_id":553054918,"course":"Coğrafya","topic":"Yoğunlaşma çekirdeği küçük ama etkilidir","accepted_answers":["yoğunlaşma çekirdeği"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-adiyabatik-bulut-q5","note_id":569832537,"course":"Coğrafya","topic":"Yoğunlaşma çekirdeği küçük ama etkilidir","accepted_answers":["garantilemez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-derin-okyanus-q1","note_id":2777290542,"course":"Coğrafya","topic":"Sıcaklık ve tuzluluk birlikte değerlendirilir","accepted_answers":["daha yüksek"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-derin-okyanus-q2","note_id":2760512923,"course":"Coğrafya","topic":"Sıcaklık ve tuzluluk birlikte değerlendirilir","accepted_answers":["artırabilir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-derin-okyanus-q3","note_id":2743735304,"course":"Coğrafya","topic":"Sıcaklık ve tuzluluk birlikte değerlendirilir","accepted_answers":["zorlaştırabilir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-derin-okyanus-q4","note_id":2861178637,"course":"Coğrafya","topic":"Deniz buzu oluşurken çevre suyu değişir","accepted_answers":["tuzluluk"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-derin-okyanus-q5","note_id":2844401018,"course":"Coğrafya","topic":"Deniz buzu oluşurken çevre suyu değişir","accepted_answers":["farklı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-nufus-bilanco-q1","note_id":3175609437,"course":"Coğrafya","topic":"Doğal artış toplam değişim değildir","accepted_answers":["−2000"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-nufus-bilanco-q2","note_id":3125276580,"course":"Coğrafya","topic":"Doğal artış toplam değişim değildir","accepted_answers":["15"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-nufus-bilanco-q3","note_id":3142054199,"course":"Coğrafya","topic":"Doğal artış toplam değişim değildir","accepted_answers":["yarıya iner"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-nufus-bilanco-q4","note_id":3091721342,"course":"Coğrafya","topic":"Payda değişince oran da değişir","accepted_answers":["net dış göç"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-cografya-nufus-bilanco-q5","note_id":3108498961,"course":"Coğrafya","topic":"Payda değişince oran da değişir","accepted_answers":["birim hatasıdır"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-agirlik-yazit-q1","note_id":2529858446,"course":"Tarih","topic":"Üç deben etiketi ölçümle karşılaştırılabilir","accepted_answers":["8,2"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-agirlik-yazit-q2","note_id":2513080827,"course":"Tarih","topic":"Üç deben etiketi ölçümle karşılaştırılabilir","accepted_answers":["farklı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-agirlik-yazit-q3","note_id":2496303208,"course":"Tarih","topic":"Üç deben etiketi ölçümle karşılaştırılabilir","accepted_answers":["yetersiz gerekçelidir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-agirlik-yazit-q4","note_id":2613746541,"course":"Tarih","topic":"Ticaretin maddi araçları tarih kaynağıdır","accepted_answers":["para"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-agirlik-yazit-q5","note_id":2596968922,"course":"Tarih","topic":"Ticaretin maddi araçları tarih kaynağıdır","accepted_answers":["aşırı genellemedir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-misir-temsil-q1","note_id":2622276362,"course":"Tarih","topic":"Hükümdar simgesi biyografiyi birebir kopyalamaz","accepted_answers":["kategori hatasıdır"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-misir-temsil-q2","note_id":2605498743,"course":"Tarih","topic":"Hükümdar simgesi biyografiyi birebir kopyalamaz","accepted_answers":["bağlama"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-misir-temsil-q3","note_id":2588721124,"course":"Tarih","topic":"Hükümdar simgesi biyografiyi birebir kopyalamaz","accepted_answers":["doğrudan değildir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-misir-temsil-q4","note_id":2571943505,"course":"Tarih","topic":"Farklı heykeller tek kişiyi farklı bağlamda sunar","accepted_answers":["temsil"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-misir-temsil-q5","note_id":2555165886,"course":"Tarih","topic":"Farklı heykeller tek kişiyi farklı bağlamda sunar","accepted_answers":["mümkün değildir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-arkeolojik-baglam-q1","note_id":3330815453,"course":"Tarih","topic":"Mühür kimlik, yetki veya simge taşıyabilir","accepted_answers":["kanıtlamaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-arkeolojik-baglam-q2","note_id":3280482596,"course":"Tarih","topic":"Mühür kimlik, yetki veya simge taşıyabilir","accepted_answers":["bağlamsal kanıt"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-arkeolojik-baglam-q3","note_id":3297260215,"course":"Tarih","topic":"Mühür kimlik, yetki veya simge taşıyabilir","accepted_answers":["bağlam"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-arkeolojik-baglam-q4","note_id":3246927358,"course":"Tarih","topic":"Silah biçimi bir savaşın kaydı değildir","accepted_answers":["bağlam"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-arkeolojik-baglam-q5","note_id":3263704977,"course":"Tarih","topic":"Silah biçimi bir savaşın kaydı değildir","accepted_answers":["tipolojik"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-demiryolu-kaynak-q1","note_id":3929365795,"course":"Tarih","topic":"Üçüncü sınıf vagon bir sosyal tarih kapısıdır","accepted_answers":["mümkün değildir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-demiryolu-kaynak-q2","note_id":3946143414,"course":"Tarih","topic":"Üçüncü sınıf vagon bir sosyal tarih kapısıdır","accepted_answers":["seçimlerini"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-demiryolu-kaynak-q3","note_id":3962921033,"course":"Tarih","topic":"Üçüncü sınıf vagon bir sosyal tarih kapısıdır","accepted_answers":["çağdaş görgü kaydı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-demiryolu-kaynak-q4","note_id":3979698652,"course":"Tarih","topic":"Tarih resmi geçmişi sonradan kurabilir","accepted_answers":["üretim zamanı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-tarih-demiryolu-kaynak-q5","note_id":3996476271,"course":"Tarih","topic":"Tarih resmi geçmişi sonradan kurabilir","accepted_answers":["bilet ve yolcu kayıtları"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-secim-guvence-q1","note_id":1911159978,"course":"Vatandaşlık","topic":"Gizlilik tercihi, açıklık denetimi korur","accepted_answers":["gizli oy"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-secim-guvence-q2","note_id":1894382359,"course":"Vatandaşlık","topic":"Gizlilik tercihi, açıklık denetimi korur","accepted_answers":["açık sayım ve döküm"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-secim-guvence-q3","note_id":1877604740,"course":"Vatandaşlık","topic":"Gizlilik tercihi, açıklık denetimi korur","accepted_answers":["çelişmez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-secim-guvence-q4","note_id":1860827121,"course":"Vatandaşlık","topic":"Genel oy ile eşit oy aynı soruyu yanıtlamaz","accepted_answers":["eşit"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-secim-guvence-q5","note_id":1844049502,"course":"Vatandaşlık","topic":"Genel oy ile eşit oy aynı soruyu yanıtlamaz","accepted_answers":["serbest"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-idare-butunluk-q1","note_id":3837654739,"course":"Vatandaşlık","topic":"Bütünlük tek tüzel kişilik demek değildir","accepted_answers":["idari vesayet"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-idare-butunluk-q2","note_id":3854432358,"course":"Vatandaşlık","topic":"Bütünlük tek tüzel kişilik demek değildir","accepted_answers":["gerektirmez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-idare-butunluk-q3","note_id":3871209977,"course":"Vatandaşlık","topic":"Bütünlük tek tüzel kişilik demek değildir","accepted_answers":["hatalıdır"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-idare-butunluk-q4","note_id":3887987596,"course":"Vatandaşlık","topic":"Vesayet genel bir emir yetkisi değildir","accepted_answers":["hukuki düzenlemeyi"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-idare-butunluk-q5","note_id":3904765215,"course":"Vatandaşlık","topic":"Vesayet genel bir emir yetkisi değildir","accepted_answers":["bağdaşır"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-sosyal-devlet-q1","note_id":2725011233,"course":"Vatandaşlık","topic":"Aynı işlem her zaman aynı olanak değildir","accepted_answers":["sosyal adalet"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-sosyal-devlet-q2","note_id":2674678376,"course":"Vatandaşlık","topic":"Aynı işlem her zaman aynı olanak değildir","accepted_answers":["ortadan kaldırmaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-sosyal-devlet-q3","note_id":2691455995,"course":"Vatandaşlık","topic":"Aynı işlem her zaman aynı olanak değildir","accepted_answers":["erişim"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-sosyal-devlet-q4","note_id":2775344090,"course":"Vatandaşlık","topic":"Hak ile lütuf dili farklıdır","accepted_answers":["yetersizdir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-sosyal-devlet-q5","note_id":2792121709,"course":"Vatandaşlık","topic":"Hak ile lütuf dili farklıdır","accepted_answers":["mümkün değildir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-yargi-bagimsizlik-q1","note_id":1740423386,"course":"Vatandaşlık","topic":"Bağımsızlık keyfî karar yetkisi değildir","accepted_answers":["göstermez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-yargi-bagimsizlik-q2","note_id":1723645767,"course":"Vatandaşlık","topic":"Bağımsızlık keyfî karar yetkisi değildir","accepted_answers":["izin vermez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-yargi-bagimsizlik-q3","note_id":1706868148,"course":"Vatandaşlık","topic":"Bağımsızlık keyfî karar yetkisi değildir","accepted_answers":["bağımsızlık bakımından"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-yargi-bagimsizlik-q4","note_id":1690090529,"course":"Vatandaşlık","topic":"Yetkinin kaynağı ile kişisel güç farklıdır","accepted_answers":["sınırsız keyfîlik"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-vatandaslik-yargi-bagimsizlik-q5","note_id":1673312910,"course":"Vatandaşlık","topic":"Yetkinin kaynağı ile kişisel güç farklıdır","accepted_answers":["gidermez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-odak-anlatici-q1","note_id":1952694217,"course":"Edebiyat","topic":"Kim anlatıyor, kim algılıyor?","accepted_answers":["odak"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-odak-anlatici-q2","note_id":1902361360,"course":"Edebiyat","topic":"Kim anlatıyor, kim algılıyor?","accepted_answers":["iç durum"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-odak-anlatici-q3","note_id":1919138979,"course":"Edebiyat","topic":"Kim anlatıyor, kim algılıyor?","accepted_answers":["kanıtlamaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-odak-anlatici-q4","note_id":2003027074,"course":"Edebiyat","topic":"Gözlemden zihne geçişi metinde ara","accepted_answers":["göstermez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-odak-anlatici-q5","note_id":2019804693,"course":"Edebiyat","topic":"Gözlemden zihne geçişi metinde ara","accepted_answers":["doğrudan yapılamaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-anlati-sure-q1","note_id":1017819059,"course":"Edebiyat","topic":"On yıl bir cümleye sığabilir","accepted_answers":["özetleme"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-anlati-sure-q2","note_id":1034596678,"course":"Edebiyat","topic":"On yıl bir cümleye sığabilir","accepted_answers":["gerçekleştiği"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-anlati-sure-q3","note_id":1051374297,"course":"Edebiyat","topic":"On yıl bir cümleye sığabilir","accepted_answers":["topluca"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-anlati-sure-q4","note_id":1068151916,"course":"Edebiyat","topic":"Bir olay kaç kez anlatılıyor?","accepted_answers":["yavaşlatabilir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-anlati-sure-q5","note_id":1084929535,"course":"Edebiyat","topic":"Bir olay kaç kez anlatılıyor?","accepted_answers":["sıra"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-siir-kanit-q1","note_id":2826882299,"course":"Edebiyat","topic":"Şairle konuşan sesi ayır","accepted_answers":["sakıncalıdır"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-siir-kanit-q2","note_id":2843659918,"course":"Edebiyat","topic":"Şairle konuşan sesi ayır","accepted_answers":["metin kanıtına"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-siir-kanit-q3","note_id":2860437537,"course":"Edebiyat","topic":"Şairle konuşan sesi ayır","accepted_answers":["eksik"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-siir-kanit-q4","note_id":2877215156,"course":"Edebiyat","topic":"Ses örüntüsü anlamı destekleyebilir","accepted_answers":["gerektirmez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-siir-kanit-q5","note_id":2893992775,"course":"Edebiyat","topic":"Ses örüntüsü anlamı destekleyebilir","accepted_answers":["akışını"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-paragraf-kanit-q1","note_id":2475329266,"course":"Edebiyat","topic":"Örnek vermek açıklamanın yerine geçmez","accepted_answers":["açıklama"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-paragraf-kanit-q2","note_id":2458551647,"course":"Edebiyat","topic":"Örnek vermek açıklamanın yerine geçmez","accepted_answers":["kendiliğinden kurmaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-paragraf-kanit-q3","note_id":2441774028,"course":"Edebiyat","topic":"Örnek vermek açıklamanın yerine geçmez","accepted_answers":["ortak düşünceye"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-paragraf-kanit-q4","note_id":2424996409,"course":"Edebiyat","topic":"Birlik yalnız aynı sözcüğü tekrar etmek değildir","accepted_answers":["yetersiz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-edebiyat-paragraf-kanit-q5","note_id":2408218790,"course":"Edebiyat","topic":"Birlik yalnız aynı sözcüğü tekrar etmek değildir","accepted_answers":["yetersiz bir ölçüttür"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-ucgen-cerceve-q1","note_id":459651746,"course":"Mimari","topic":"Mafsalı dörtgen biçim değiştirebilir","accepted_answers":["üçgenleme"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-ucgen-cerceve-q2","note_id":442874127,"course":"Mimari","topic":"Mafsalı dörtgen biçim değiştirebilir","accepted_answers":["çekme"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-ucgen-cerceve-q3","note_id":426096508,"course":"Mimari","topic":"Mafsalı dörtgen biçim değiştirebilir","accepted_answers":["azalabilir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-ucgen-cerceve-q4","note_id":409318889,"course":"Mimari","topic":"Çaprazın basınç ve çekme davranışı farklı olabilir","accepted_answers":["garantilemez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-ucgen-cerceve-q5","note_id":392541270,"course":"Mimari","topic":"Çaprazın basınç ve çekme davranışı farklı olabilir","accepted_answers":["tek başına engellemez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-kiris-mesnet-q1","note_id":2470245077,"course":"Mimari","topic":"Yükün toplamı kadar yeri de önemlidir","accepted_answers":["6"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-kiris-mesnet-q2","note_id":2419912220,"course":"Mimari","topic":"Yükün toplamı kadar yeri de önemlidir","accepted_answers":["4"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-kiris-mesnet-q3","note_id":2436689839,"course":"Mimari","topic":"Yükün toplamı kadar yeri de önemlidir","accepted_answers":["8"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-kiris-mesnet-q4","note_id":2386356982,"course":"Mimari","topic":"Mesnete yaklaşan yük tepki dağılımını değiştirir","accepted_answers":["artar"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-kiris-mesnet-q5","note_id":2403134601,"course":"Mimari","topic":"Mesnete yaklaşan yük tepki dağılımını değiştirir","accepted_answers":["tek başına kanıtlamaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-dogal-hava-q1","note_id":1122361820,"course":"Mimari","topic":"İki açıklık tek başına hava akış garantisi değildir","accepted_answers":["basınç"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-dogal-hava-q2","note_id":1172694677,"course":"Mimari","topic":"İki açıklık tek başına hava akış garantisi değildir","accepted_answers":["baca"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-dogal-hava-q3","note_id":1155917058,"course":"Mimari","topic":"İki açıklık tek başına hava akış garantisi değildir","accepted_answers":["garantilemez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-dogal-hava-q4","note_id":1072028963,"course":"Mimari","topic":"Alt giriş, üst çıkış sıcaklık farkıyla çalışabilir","accepted_answers":["yanlıştır"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-dogal-hava-q5","note_id":1055251344,"course":"Mimari","topic":"Alt giriş, üst çıkış sıcaklık farkıyla çalışabilir","accepted_answers":["aynı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-mekan-temsil-q1","note_id":3293494079,"course":"Mimari","topic":"Studiolo’da düz yüzey derinlik yanılsaması kurar","accepted_answers":["yanılsamayı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-mekan-temsil-q2","note_id":3310271698,"course":"Mimari","topic":"Studiolo’da düz yüzey derinlik yanılsaması kurar","accepted_answers":["derinliği"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-mekan-temsil-q3","note_id":3327049317,"course":"Mimari","topic":"Studiolo’da düz yüzey derinlik yanılsaması kurar","accepted_answers":["birlikte"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-mekan-temsil-q4","note_id":3209605984,"course":"Mimari","topic":"Dendur’da bezeme mekânın anlamına katılır","accepted_answers":["kültürel anlamı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-mimari-mekan-temsil-q5","note_id":3226383603,"course":"Mimari","topic":"Dendur’da bezeme mekânın anlamına katılır","accepted_answers":["tamamlayıcı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-bilesik-vurus-q1","note_id":1465503934,"course":"Müzik","topic":"Altı sekizlik her zaman altı ana vuruş değildir","accepted_answers":["2"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-bilesik-vurus-q2","note_id":1448726315,"course":"Müzik","topic":"Altı sekizlik her zaman altı ana vuruş değildir","accepted_answers":["vurgu gruplaması"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-bilesik-vurus-q3","note_id":1431948696,"course":"Müzik","topic":"Altı sekizlik her zaman altı ana vuruş değildir","accepted_answers":["3"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-bilesik-vurus-q4","note_id":1549392029,"course":"Müzik","topic":"Tempo değişse de gruplama korunabilir","accepted_answers":["2"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-bilesik-vurus-q5","note_id":1532614410,"course":"Müzik","topic":"Tempo değişse de gruplama korunabilir","accepted_answers":["3"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-aaba-bolum-q1","note_id":2960869916,"course":"Müzik","topic":"A harfi aynı bölüm ailesine dönüşü gösterir","accepted_answers":["B"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-aaba-bolum-q2","note_id":3011202773,"course":"Müzik","topic":"A harfi aynı bölüm ailesine dönüşü gösterir","accepted_answers":["32"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-aaba-bolum-q3","note_id":2994425154,"course":"Müzik","topic":"A harfi aynı bölüm ailesine dönüşü gösterir","accepted_answers":["göstermez"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-aaba-bolum-q4","note_id":2910537059,"course":"Müzik","topic":"Köprü kalıcılık ile dönüş arasında iş görür","accepted_answers":["zorunlu bozmaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-aaba-bolum-q5","note_id":2893759440,"course":"Müzik","topic":"Köprü kalıcılık ile dönüş arasında iş görür","accepted_answers":["aşırı genellemedir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-tonalizasyon-q1","note_id":957377350,"course":"Müzik","topic":"Bir kromatik akor yeni tonu kesinleştirmez","accepted_answers":["tonikleştirme"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-tonalizasyon-q2","note_id":940599731,"course":"Müzik","topic":"Bir kromatik akor yeni tonu kesinleştirmez","accepted_answers":["kanıtlamaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-tonalizasyon-q3","note_id":923822112,"course":"Müzik","topic":"Bir kromatik akor yeni tonu kesinleştirmez","accepted_answers":["pivot"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-tonalizasyon-q4","note_id":1041265445,"course":"Müzik","topic":"Ortak akor iki tonal bağlamda okunabilir","accepted_answers":["güçlendirir"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-tonalizasyon-q5","note_id":1024487826,"course":"Müzik","topic":"Ortak akor iki tonal bağlamda okunabilir","accepted_answers":["bağlama"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-dalga-perde-q1","note_id":4234481315,"course":"Müzik","topic":"Tizleşme dalganın daha hızlı gitmesi değildir","accepted_answers":["yarısı"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-dalga-perde-q2","note_id":4251258934,"course":"Müzik","topic":"Tizleşme dalganın daha hızlı gitmesi değildir","accepted_answers":["0,5"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-dalga-perde-q3","note_id":4268036553,"course":"Müzik","topic":"Tizleşme dalganın daha hızlı gitmesi değildir","accepted_answers":["artırmaz"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-dalga-perde-q4","note_id":4284814172,"course":"Müzik","topic":"Ortam değişirse dalga boyu değişebilir","accepted_answers":["artar"],"answer_language":"tr","answer_policy":{}},{"question_key":"v63-muzik-dalga-perde-q5","note_id":6624495,"course":"Müzik","topic":"Ortam değişirse dalga boyu değişebilir","accepted_answers":["frekans"],"answer_language":"tr","answer_policy":{}}]$v63_questions$::jsonb;
 ldata jsonb:=$v63_lessons$[{"lesson_id":"tarih-v63-tarih-agirlik-yazit-v63-tarih-agirlik-yazit-q1","test_id":"lesson:tarih-v63-tarih-agirlik-yazit-v63-tarih-agirlik-yazit-q1","course":"Tarih","unit_id":"tarih-v63-tarih-agirlik-yazit","unit_title":"Antik ağırlıkta yazı ile ölçümün karşılaştırılması","title":"Antik ağırlıkta yazı ile ölçümün karşılaştırılması","ordinal":24,"fact_keys":["v63-tarih-agirlik-yazit-q1","v63-tarih-agirlik-yazit-q2","v63-tarih-agirlik-yazit-q3","v63-tarih-agirlik-yazit-q4","v63-tarih-agirlik-yazit-q5"]},{"lesson_id":"tarih-v63-tarih-misir-temsil-v63-tarih-misir-temsil-q1","test_id":"lesson:tarih-v63-tarih-misir-temsil-v63-tarih-misir-temsil-q1","course":"Tarih","unit_id":"tarih-v63-tarih-misir-temsil","unit_title":"Hatshepsut heykellerinde hükümdarlık temsili","title":"Hatshepsut heykellerinde hükümdarlık temsili","ordinal":25,"fact_keys":["v63-tarih-misir-temsil-q1","v63-tarih-misir-temsil-q2","v63-tarih-misir-temsil-q3","v63-tarih-misir-temsil-q4","v63-tarih-misir-temsil-q5"]},{"lesson_id":"tarih-v63-tarih-arkeolojik-baglam-v63-tarih-arkeolojik-baglam-q1","test_id":"lesson:tarih-v63-tarih-arkeolojik-baglam-v63-tarih-arkeolojik-baglam-q1","course":"Tarih","unit_id":"tarih-v63-tarih-arkeolojik-baglam","unit_title":"Mühür ve silahın buluntu bağlamı","title":"Mühür ve silahın buluntu bağlamı","ordinal":26,"fact_keys":["v63-tarih-arkeolojik-baglam-q1","v63-tarih-arkeolojik-baglam-q2","v63-tarih-arkeolojik-baglam-q3","v63-tarih-arkeolojik-baglam-q4","v63-tarih-arkeolojik-baglam-q5"]},{"lesson_id":"tarih-v63-tarih-demiryolu-kaynak-v63-tarih-demiryolu-kaynak-q1","test_id":"lesson:tarih-v63-tarih-demiryolu-kaynak-v63-tarih-demiryolu-kaynak-q1","course":"Tarih","unit_id":"tarih-v63-tarih-demiryolu-kaynak","unit_title":"Sanayileşmenin toplumsal izlerini resimden okumak","title":"Sanayileşmenin toplumsal izlerini resimden okumak","ordinal":27,"fact_keys":["v63-tarih-demiryolu-kaynak-q1","v63-tarih-demiryolu-kaynak-q2","v63-tarih-demiryolu-kaynak-q3","v63-tarih-demiryolu-kaynak-q4","v63-tarih-demiryolu-kaynak-q5"]},{"lesson_id":"cografya-v63-cografya-buzul-kanit-v63-cografya-buzul-kanit-q1","test_id":"lesson:cografya-v63-cografya-buzul-kanit-v63-cografya-buzul-kanit-q1","course":"Coğrafya","unit_id":"cografya-v63-cografya-buzul-kanit","unit_title":"Buzul arazisinde aşındırma ile biriktirme","title":"Buzul arazisinde aşındırma ile biriktirme","ordinal":24,"fact_keys":["v63-cografya-buzul-kanit-q1","v63-cografya-buzul-kanit-q2","v63-cografya-buzul-kanit-q3","v63-cografya-buzul-kanit-q4","v63-cografya-buzul-kanit-q5"]},{"lesson_id":"cografya-v63-cografya-adiyabatik-bulut-v63-cografya-adiyabatik-bulut-q1","test_id":"lesson:cografya-v63-cografya-adiyabatik-bulut-v63-cografya-adiyabatik-bulut-q1","course":"Coğrafya","unit_id":"cografya-v63-cografya-adiyabatik-bulut","unit_title":"Yükselen havada soğuma ve yoğunlaşma","title":"Yükselen havada soğuma ve yoğunlaşma","ordinal":25,"fact_keys":["v63-cografya-adiyabatik-bulut-q1","v63-cografya-adiyabatik-bulut-q2","v63-cografya-adiyabatik-bulut-q3","v63-cografya-adiyabatik-bulut-q4","v63-cografya-adiyabatik-bulut-q5"]},{"lesson_id":"cografya-v63-cografya-derin-okyanus-v63-cografya-derin-okyanus-q1","test_id":"lesson:cografya-v63-cografya-derin-okyanus-v63-cografya-derin-okyanus-q1","course":"Coğrafya","unit_id":"cografya-v63-cografya-derin-okyanus","unit_title":"Deniz suyunda yoğunluk ve derin dolaşım","title":"Deniz suyunda yoğunluk ve derin dolaşım","ordinal":26,"fact_keys":["v63-cografya-derin-okyanus-q1","v63-cografya-derin-okyanus-q2","v63-cografya-derin-okyanus-q3","v63-cografya-derin-okyanus-q4","v63-cografya-derin-okyanus-q5"]},{"lesson_id":"cografya-v63-cografya-nufus-bilanco-v63-cografya-nufus-bilanco-q1","test_id":"lesson:cografya-v63-cografya-nufus-bilanco-v63-cografya-nufus-bilanco-q1","course":"Coğrafya","unit_id":"cografya-v63-cografya-nufus-bilanco","unit_title":"Nüfus bilançosunda sayı, oran ve göç","title":"Nüfus bilançosunda sayı, oran ve göç","ordinal":27,"fact_keys":["v63-cografya-nufus-bilanco-q1","v63-cografya-nufus-bilanco-q2","v63-cografya-nufus-bilanco-q3","v63-cografya-nufus-bilanco-q4","v63-cografya-nufus-bilanco-q5"]},{"lesson_id":"vatandaslik-v63-vatandaslik-secim-guvence-v63-vatandaslik-secim-guvence-q1","test_id":"lesson:vatandaslik-v63-vatandaslik-secim-guvence-v63-vatandaslik-secim-guvence-q1","course":"Vatandaşlık","unit_id":"vatandaslik-v63-vatandaslik-secim-guvence","unit_title":"Seçimde gizli oy ve açık sayımın farklı işlevleri","title":"Seçimde gizli oy ve açık sayımın farklı işlevleri","ordinal":22,"fact_keys":["v63-vatandaslik-secim-guvence-q1","v63-vatandaslik-secim-guvence-q2","v63-vatandaslik-secim-guvence-q3","v63-vatandaslik-secim-guvence-q4","v63-vatandaslik-secim-guvence-q5"]},{"lesson_id":"vatandaslik-v63-vatandaslik-idare-butunluk-v63-vatandaslik-idare-butunluk-q1","test_id":"lesson:vatandaslik-v63-vatandaslik-idare-butunluk-v63-vatandaslik-idare-butunluk-q1","course":"Vatandaşlık","unit_id":"vatandaslik-v63-vatandaslik-idare-butunluk","unit_title":"İdarenin bütünlüğünde hiyerarşi ve vesayet","title":"İdarenin bütünlüğünde hiyerarşi ve vesayet","ordinal":23,"fact_keys":["v63-vatandaslik-idare-butunluk-q1","v63-vatandaslik-idare-butunluk-q2","v63-vatandaslik-idare-butunluk-q3","v63-vatandaslik-idare-butunluk-q4","v63-vatandaslik-idare-butunluk-q5"]},{"lesson_id":"vatandaslik-v63-vatandaslik-sosyal-devlet-v63-vatandaslik-sosyal-devlet-q1","test_id":"lesson:vatandaslik-v63-vatandaslik-sosyal-devlet-v63-vatandaslik-sosyal-devlet-q1","course":"Vatandaşlık","unit_id":"vatandaslik-v63-vatandaslik-sosyal-devlet","unit_title":"Sosyal devlet ve biçimsel eşitlik ayrımı","title":"Sosyal devlet ve biçimsel eşitlik ayrımı","ordinal":24,"fact_keys":["v63-vatandaslik-sosyal-devlet-q1","v63-vatandaslik-sosyal-devlet-q2","v63-vatandaslik-sosyal-devlet-q3","v63-vatandaslik-sosyal-devlet-q4","v63-vatandaslik-sosyal-devlet-q5"]},{"lesson_id":"vatandaslik-v63-vatandaslik-yargi-bagimsizlik-v63-vatandaslik-yargi-bagimsizlik-q1","test_id":"lesson:vatandaslik-v63-vatandaslik-yargi-bagimsizlik-v63-vatandaslik-yargi-bagimsizlik-q1","course":"Vatandaşlık","unit_id":"vatandaslik-v63-vatandaslik-yargi-bagimsizlik","unit_title":"Yargı bağımsızlığında hukukla bağlılık","title":"Yargı bağımsızlığında hukukla bağlılık","ordinal":25,"fact_keys":["v63-vatandaslik-yargi-bagimsizlik-q1","v63-vatandaslik-yargi-bagimsizlik-q2","v63-vatandaslik-yargi-bagimsizlik-q3","v63-vatandaslik-yargi-bagimsizlik-q4","v63-vatandaslik-yargi-bagimsizlik-q5"]},{"lesson_id":"muzecilik-v63-muzecilik-nem-malzeme-v63-muzecilik-nem-malzeme-q1","test_id":"lesson:muzecilik-v63-muzecilik-nem-malzeme-v63-muzecilik-nem-malzeme-q1","course":"Müzecilik","unit_id":"muzecilik-v63-muzecilik-nem-malzeme","unit_title":"Koleksiyonda bağıl nem ve karma malzeme","title":"Koleksiyonda bağıl nem ve karma malzeme","ordinal":22,"fact_keys":["v63-muzecilik-nem-malzeme-q1","v63-muzecilik-nem-malzeme-q2","v63-muzecilik-nem-malzeme-q3","v63-muzecilik-nem-malzeme-q4","v63-muzecilik-nem-malzeme-q5"]},{"lesson_id":"muzecilik-v63-muzecilik-zararli-izleme-v63-muzecilik-zararli-izleme-q1","test_id":"lesson:muzecilik-v63-muzecilik-zararli-izleme-v63-muzecilik-zararli-izleme-q1","course":"Müzecilik","unit_id":"muzecilik-v63-muzecilik-zararli-izleme","unit_title":"Bütünleşik zararlı yönetiminde iz ve kanıt","title":"Bütünleşik zararlı yönetiminde iz ve kanıt","ordinal":23,"fact_keys":["v63-muzecilik-zararli-izleme-q1","v63-muzecilik-zararli-izleme-q2","v63-muzecilik-zararli-izleme-q3","v63-muzecilik-zararli-izleme-q4","v63-muzecilik-zararli-izleme-q5"]},{"lesson_id":"muzecilik-v63-muzecilik-mense-etik-v63-muzecilik-mense-etik-q1","test_id":"lesson:muzecilik-v63-muzecilik-mense-etik-v63-muzecilik-mense-etik-q1","course":"Müzecilik","unit_id":"muzecilik-v63-muzecilik-mense-etik","unit_title":"Edinimde köken zinciri ve özen yükümlülüğü","title":"Edinimde köken zinciri ve özen yükümlülüğü","ordinal":24,"fact_keys":["v63-muzecilik-mense-etik-q1","v63-muzecilik-mense-etik-q2","v63-muzecilik-mense-etik-q3","v63-muzecilik-mense-etik-q4","v63-muzecilik-mense-etik-q5"]},{"lesson_id":"muzecilik-v63-muzecilik-nesne-kayit-v63-muzecilik-nesne-kayit-q1","test_id":"lesson:muzecilik-v63-muzecilik-nesne-kayit-v63-muzecilik-nesne-kayit-q1","course":"Müzecilik","unit_id":"muzecilik-v63-muzecilik-nesne-kayit","unit_title":"Nesne tanımı ile sergileme yorumunu ayırmak","title":"Nesne tanımı ile sergileme yorumunu ayırmak","ordinal":25,"fact_keys":["v63-muzecilik-nesne-kayit-q1","v63-muzecilik-nesne-kayit-q2","v63-muzecilik-nesne-kayit-q3","v63-muzecilik-nesne-kayit-q4","v63-muzecilik-nesne-kayit-q5"]},{"lesson_id":"edebiyat-v63-edebiyat-odak-anlatici-v63-edebiyat-odak-anlatici-q1","test_id":"lesson:edebiyat-v63-edebiyat-odak-anlatici-v63-edebiyat-odak-anlatici-q1","course":"Edebiyat","unit_id":"edebiyat-v63-edebiyat-odak-anlatici","unit_title":"Anlatıda ses ile bakış açısını ayırmak","title":"Anlatıda ses ile bakış açısını ayırmak","ordinal":23,"fact_keys":["v63-edebiyat-odak-anlatici-q1","v63-edebiyat-odak-anlatici-q2","v63-edebiyat-odak-anlatici-q3","v63-edebiyat-odak-anlatici-q4","v63-edebiyat-odak-anlatici-q5"]},{"lesson_id":"edebiyat-v63-edebiyat-anlati-sure-v63-edebiyat-anlati-sure-q1","test_id":"lesson:edebiyat-v63-edebiyat-anlati-sure-v63-edebiyat-anlati-sure-q1","course":"Edebiyat","unit_id":"edebiyat-v63-edebiyat-anlati-sure","unit_title":"Anlatıda süre, sıra ve sıklık","title":"Anlatıda süre, sıra ve sıklık","ordinal":24,"fact_keys":["v63-edebiyat-anlati-sure-q1","v63-edebiyat-anlati-sure-q2","v63-edebiyat-anlati-sure-q3","v63-edebiyat-anlati-sure-q4","v63-edebiyat-anlati-sure-q5"]},{"lesson_id":"edebiyat-v63-edebiyat-siir-kanit-v63-edebiyat-siir-kanit-q1","test_id":"lesson:edebiyat-v63-edebiyat-siir-kanit-v63-edebiyat-siir-kanit-q1","course":"Edebiyat","unit_id":"edebiyat-v63-edebiyat-siir-kanit","unit_title":"Şiir yorumunda imge ile metin kanıtı","title":"Şiir yorumunda imge ile metin kanıtı","ordinal":25,"fact_keys":["v63-edebiyat-siir-kanit-q1","v63-edebiyat-siir-kanit-q2","v63-edebiyat-siir-kanit-q3","v63-edebiyat-siir-kanit-q4","v63-edebiyat-siir-kanit-q5"]},{"lesson_id":"edebiyat-v63-edebiyat-paragraf-kanit-v63-edebiyat-paragraf-kanit-q1","test_id":"lesson:edebiyat-v63-edebiyat-paragraf-kanit-v63-edebiyat-paragraf-kanit-q1","course":"Edebiyat","unit_id":"edebiyat-v63-edebiyat-paragraf-kanit","unit_title":"Paragrafta iddia, dayanak ve açıklama bağı","title":"Paragrafta iddia, dayanak ve açıklama bağı","ordinal":26,"fact_keys":["v63-edebiyat-paragraf-kanit-q1","v63-edebiyat-paragraf-kanit-q2","v63-edebiyat-paragraf-kanit-q3","v63-edebiyat-paragraf-kanit-q4","v63-edebiyat-paragraf-kanit-q5"]},{"lesson_id":"psikoloji-v63-psikoloji-gestalt-uygulama-v63-psikoloji-gestalt-uygulama-q1","test_id":"lesson:psikoloji-v63-psikoloji-gestalt-uygulama-v63-psikoloji-gestalt-uygulama-q1","course":"Psikoloji","unit_id":"psikoloji-v63-psikoloji-gestalt-uygulama","unit_title":"Algısal örgütlemede gruplaşma ipuçları","title":"Algısal örgütlemede gruplaşma ipuçları","ordinal":22,"fact_keys":["v63-psikoloji-gestalt-uygulama-q1","v63-psikoloji-gestalt-uygulama-q2","v63-psikoloji-gestalt-uygulama-q3","v63-psikoloji-gestalt-uygulama-q4","v63-psikoloji-gestalt-uygulama-q5"]},{"lesson_id":"psikoloji-v63-psikoloji-uyku-evre-v63-psikoloji-uyku-evre-q1","test_id":"lesson:psikoloji-v63-psikoloji-uyku-evre-v63-psikoloji-uyku-evre-q1","course":"Psikoloji","unit_id":"psikoloji-v63-psikoloji-uyku-evre","unit_title":"Uyku evrelerinde kayıt ve yanlış genellemeler","title":"Uyku evrelerinde kayıt ve yanlış genellemeler","ordinal":23,"fact_keys":["v63-psikoloji-uyku-evre-q1","v63-psikoloji-uyku-evre-q2","v63-psikoloji-uyku-evre-q3","v63-psikoloji-uyku-evre-q4","v63-psikoloji-uyku-evre-q5"]},{"lesson_id":"psikoloji-v63-psikoloji-atfetme-durum-v63-psikoloji-atfetme-durum-q1","test_id":"lesson:psikoloji-v63-psikoloji-atfetme-durum-v63-psikoloji-atfetme-durum-q1","course":"Psikoloji","unit_id":"psikoloji-v63-psikoloji-atfetme-durum","unit_title":"Atfetmede kişi ve durum bilgisini tartmak","title":"Atfetmede kişi ve durum bilgisini tartmak","ordinal":24,"fact_keys":["v63-psikoloji-atfetme-durum-q1","v63-psikoloji-atfetme-durum-q2","v63-psikoloji-atfetme-durum-q3","v63-psikoloji-atfetme-durum-q4","v63-psikoloji-atfetme-durum-q5"]},{"lesson_id":"psikoloji-v63-psikoloji-sinyal-karar-v63-psikoloji-sinyal-karar-q1","test_id":"lesson:psikoloji-v63-psikoloji-sinyal-karar-v63-psikoloji-sinyal-karar-q1","course":"Psikoloji","unit_id":"psikoloji-v63-psikoloji-sinyal-karar","unit_title":"Sinyal algılamada duyarlık ve karar ölçütü","title":"Sinyal algılamada duyarlık ve karar ölçütü","ordinal":25,"fact_keys":["v63-psikoloji-sinyal-karar-q1","v63-psikoloji-sinyal-karar-q2","v63-psikoloji-sinyal-karar-q3","v63-psikoloji-sinyal-karar-q4","v63-psikoloji-sinyal-karar-q5"]},{"lesson_id":"astronomi-v63-astronomi-gecis-derinligi-v63-astronomi-gecis-derinligi-q1","test_id":"lesson:astronomi-v63-astronomi-gecis-derinligi-v63-astronomi-gecis-derinligi-q1","course":"Astronomi","unit_id":"astronomi-v63-astronomi-gecis-derinligi","unit_title":"Geçiş sinyalinde zamanlama ve karışan ışık","title":"Geçiş sinyalinde zamanlama ve karışan ışık","ordinal":22,"fact_keys":["v63-astronomi-gecis-derinligi-q1","v63-astronomi-gecis-derinligi-q2","v63-astronomi-gecis-derinligi-q3","v63-astronomi-gecis-derinligi-q4","v63-astronomi-gecis-derinligi-q5"]},{"lesson_id":"astronomi-v63-astronomi-radyo-cozunurluk-v63-astronomi-radyo-cozunurluk-q1","test_id":"lesson:astronomi-v63-astronomi-radyo-cozunurluk-v63-astronomi-radyo-cozunurluk-q1","course":"Astronomi","unit_id":"astronomi-v63-astronomi-radyo-cozunurluk","unit_title":"Radyo girişimölçerinde baz uzunluğu ve duyarlık","title":"Radyo girişimölçerinde baz uzunluğu ve duyarlık","ordinal":23,"fact_keys":["v63-astronomi-radyo-cozunurluk-q1","v63-astronomi-radyo-cozunurluk-q2","v63-astronomi-radyo-cozunurluk-q3","v63-astronomi-radyo-cozunurluk-q4","v63-astronomi-radyo-cozunurluk-q5"]},{"lesson_id":"astronomi-v63-astronomi-orneklem-yanliligi-v63-astronomi-orneklem-yanliligi-q1","test_id":"lesson:astronomi-v63-astronomi-orneklem-yanliligi-v63-astronomi-orneklem-yanliligi-q1","course":"Astronomi","unit_id":"astronomi-v63-astronomi-orneklem-yanliligi","unit_title":"Yıldız sayımında yakın örneklem ve parlak örneklem","title":"Yıldız sayımında yakın örneklem ve parlak örneklem","ordinal":24,"fact_keys":["v63-astronomi-orneklem-yanliligi-q1","v63-astronomi-orneklem-yanliligi-q2","v63-astronomi-orneklem-yanliligi-q3","v63-astronomi-orneklem-yanliligi-q4","v63-astronomi-orneklem-yanliligi-q5"]},{"lesson_id":"astronomi-v63-astronomi-ters-kare-aki-v63-astronomi-ters-kare-aki-q1","test_id":"lesson:astronomi-v63-astronomi-ters-kare-aki-v63-astronomi-ters-kare-aki-q1","course":"Astronomi","unit_id":"astronomi-v63-astronomi-ters-kare-aki","unit_title":"Yıldız ışığında ters kare yasası ve toplam akı","title":"Yıldız ışığında ters kare yasası ve toplam akı","ordinal":25,"fact_keys":["v63-astronomi-ters-kare-aki-q1","v63-astronomi-ters-kare-aki-q2","v63-astronomi-ters-kare-aki-q3","v63-astronomi-ters-kare-aki-q4","v63-astronomi-ters-kare-aki-q5"]},{"lesson_id":"biyoloji-v63-biyoloji-baglanti-haritasi-v63-biyoloji-baglanti-haritasi-q1","test_id":"lesson:biyoloji-v63-biyoloji-baglanti-haritasi-v63-biyoloji-baglanti-haritasi-q1","course":"Biyoloji","unit_id":"biyoloji-v63-biyoloji-baglanti-haritasi","unit_title":"Bağlı genlerde rekombinasyon ve harita uzaklığı","title":"Bağlı genlerde rekombinasyon ve harita uzaklığı","ordinal":22,"fact_keys":["v63-biyoloji-baglanti-haritasi-q1","v63-biyoloji-baglanti-haritasi-q2","v63-biyoloji-baglanti-haritasi-q3","v63-biyoloji-baglanti-haritasi-q4","v63-biyoloji-baglanti-haritasi-q5"]},{"lesson_id":"biyoloji-v63-biyoloji-hw-alel-v63-biyoloji-hw-alel-q1","test_id":"lesson:biyoloji-v63-biyoloji-hw-alel-v63-biyoloji-hw-alel-q1","course":"Biyoloji","unit_id":"biyoloji-v63-biyoloji-hw-alel","unit_title":"Alel sayımı ve gözlenen–beklenen genotip ayrımı","title":"Alel sayımı ve gözlenen–beklenen genotip ayrımı","ordinal":23,"fact_keys":["v63-biyoloji-hw-alel-q1","v63-biyoloji-hw-alel-q2","v63-biyoloji-hw-alel-q3","v63-biyoloji-hw-alel-q4","v63-biyoloji-hw-alel-q5"]},{"lesson_id":"biyoloji-v63-biyoloji-hucre-kontrol-v63-biyoloji-hucre-kontrol-q1","test_id":"lesson:biyoloji-v63-biyoloji-hucre-kontrol-v63-biyoloji-hucre-kontrol-q1","course":"Biyoloji","unit_id":"biyoloji-v63-biyoloji-hucre-kontrol","unit_title":"Hücre döngüsünde kontrol ve kanserleşme","title":"Hücre döngüsünde kontrol ve kanserleşme","ordinal":24,"fact_keys":["v63-biyoloji-hucre-kontrol-q1","v63-biyoloji-hucre-kontrol-q2","v63-biyoloji-hucre-kontrol-q3","v63-biyoloji-hucre-kontrol-q4","v63-biyoloji-hucre-kontrol-q5"]},{"lesson_id":"biyoloji-v63-biyoloji-cicek-cift-dollenme-v63-biyoloji-cicek-cift-dollenme-q1","test_id":"lesson:biyoloji-v63-biyoloji-cicek-cift-dollenme-v63-biyoloji-cicek-cift-dollenme-q1","course":"Biyoloji","unit_id":"biyoloji-v63-biyoloji-cicek-cift-dollenme","unit_title":"Çiçekte çift döllenme ve yapıların kökeni","title":"Çiçekte çift döllenme ve yapıların kökeni","ordinal":25,"fact_keys":["v63-biyoloji-cicek-cift-dollenme-q1","v63-biyoloji-cicek-cift-dollenme-q2","v63-biyoloji-cicek-cift-dollenme-q3","v63-biyoloji-cicek-cift-dollenme-q4","v63-biyoloji-cicek-cift-dollenme-q5"]},{"lesson_id":"sanat-v63-sanat-izlenim-modernlik-v63-sanat-izlenim-modernlik-q1","test_id":"lesson:sanat-v63-sanat-izlenim-modernlik-v63-sanat-izlenim-modernlik-q1","course":"Sanat","unit_id":"sanat-v63-sanat-izlenim-modernlik","unit_title":"İzlenimcilikte gündelik sahne ve değişen bakış","title":"İzlenimcilikte gündelik sahne ve değişen bakış","ordinal":23,"fact_keys":["v63-sanat-izlenim-modernlik-q1","v63-sanat-izlenim-modernlik-q2","v63-sanat-izlenim-modernlik-q3","v63-sanat-izlenim-modernlik-q4","v63-sanat-izlenim-modernlik-q5"]},{"lesson_id":"sanat-v63-sanat-portre-yorum-v63-sanat-portre-yorum-q1","test_id":"lesson:sanat-v63-sanat-portre-yorum-v63-sanat-portre-yorum-q1","course":"Sanat","unit_id":"sanat-v63-sanat-portre-yorum","unit_title":"Portrede temsil, özne ve gözlem sınırları","title":"Portrede temsil, özne ve gözlem sınırları","ordinal":24,"fact_keys":["v63-sanat-portre-yorum-q1","v63-sanat-portre-yorum-q2","v63-sanat-portre-yorum-q3","v63-sanat-portre-yorum-q4","v63-sanat-portre-yorum-q5"]},{"lesson_id":"sanat-v63-sanat-boya-baglayici-v63-sanat-boya-baglayici-q1","test_id":"lesson:sanat-v63-sanat-boya-baglayici-v63-sanat-boya-baglayici-q1","course":"Sanat","unit_id":"sanat-v63-sanat-boya-baglayici","unit_title":"Resim tekniğinde pigment ve bağlayıcı","title":"Resim tekniğinde pigment ve bağlayıcı","ordinal":25,"fact_keys":["v63-sanat-boya-baglayici-q1","v63-sanat-boya-baglayici-q2","v63-sanat-boya-baglayici-q3","v63-sanat-boya-baglayici-q4","v63-sanat-boya-baglayici-q5"]},{"lesson_id":"sanat-v63-sanat-baski-matris-v63-sanat-baski-matris-q1","test_id":"lesson:sanat-v63-sanat-baski-matris-v63-sanat-baski-matris-q1","course":"Sanat","unit_id":"sanat-v63-sanat-baski-matris","unit_title":"Baskıda yüksek ve çukur yüzey mantığı","title":"Baskıda yüksek ve çukur yüzey mantığı","ordinal":26,"fact_keys":["v63-sanat-baski-matris-q1","v63-sanat-baski-matris-q2","v63-sanat-baski-matris-q3","v63-sanat-baski-matris-q4","v63-sanat-baski-matris-q5"]},{"lesson_id":"felsefe-v63-felsefe-erdem-karakter-v63-felsefe-erdem-karakter-q1","test_id":"lesson:felsefe-v63-felsefe-erdem-karakter-v63-felsefe-erdem-karakter-q1","course":"Felsefe","unit_id":"felsefe-v63-felsefe-erdem-karakter","unit_title":"Erdem etiğinde alışkanlık ve pratik bilgelik","title":"Erdem etiğinde alışkanlık ve pratik bilgelik","ordinal":23,"fact_keys":["v63-felsefe-erdem-karakter-q1","v63-felsefe-erdem-karakter-q2","v63-felsefe-erdem-karakter-q3","v63-felsefe-erdem-karakter-q4","v63-felsefe-erdem-karakter-q5"]},{"lesson_id":"felsefe-v63-felsefe-odev-sinir-v63-felsefe-odev-sinir-q1","test_id":"lesson:felsefe-v63-felsefe-odev-sinir-v63-felsefe-odev-sinir-q1","course":"Felsefe","unit_id":"felsefe-v63-felsefe-odev-sinir","unit_title":"Ödev etiğinde araç, amaç ve eylem sınırları","title":"Ödev etiğinde araç, amaç ve eylem sınırları","ordinal":24,"fact_keys":["v63-felsefe-odev-sinir-q1","v63-felsefe-odev-sinir-q2","v63-felsefe-odev-sinir-q3","v63-felsefe-odev-sinir-q4","v63-felsefe-odev-sinir-q5"]},{"lesson_id":"felsefe-v63-felsefe-tumevarim-gerekce-v63-felsefe-tumevarim-gerekce-q1","test_id":"lesson:felsefe-v63-felsefe-tumevarim-gerekce-v63-felsefe-tumevarim-gerekce-q1","course":"Felsefe","unit_id":"felsefe-v63-felsefe-tumevarim-gerekce","unit_title":"Tümevarımda geçmiş başarı ve döngüsellik","title":"Tümevarımda geçmiş başarı ve döngüsellik","ordinal":25,"fact_keys":["v63-felsefe-tumevarim-gerekce-q1","v63-felsefe-tumevarim-gerekce-q2","v63-felsefe-tumevarim-gerekce-q3","v63-felsefe-tumevarim-gerekce-q4","v63-felsefe-tumevarim-gerekce-q5"]},{"lesson_id":"felsefe-v63-felsefe-bilgi-sans-v63-felsefe-bilgi-sans-q1","test_id":"lesson:felsefe-v63-felsefe-bilgi-sans-v63-felsefe-bilgi-sans-q1","course":"Felsefe","unit_id":"felsefe-v63-felsefe-bilgi-sans","unit_title":"Doğru inanç, gerekçe ve epistemik şans","title":"Doğru inanç, gerekçe ve epistemik şans","ordinal":26,"fact_keys":["v63-felsefe-bilgi-sans-q1","v63-felsefe-bilgi-sans-q2","v63-felsefe-bilgi-sans-q3","v63-felsefe-bilgi-sans-q4","v63-felsefe-bilgi-sans-q5"]},{"lesson_id":"fizik-v63-fizik-hidrostatik-karsilastirma-v63-fizik-hidrostatik-karsilastirma-q1","test_id":"lesson:fizik-v63-fizik-hidrostatik-karsilastirma-v63-fizik-hidrostatik-karsilastirma-q1","course":"Fizik","unit_id":"fizik-v63-fizik-hidrostatik-karsilastirma","unit_title":"Hidrostatikte kap biçimi ve basınç farkı","title":"Hidrostatikte kap biçimi ve basınç farkı","ordinal":23,"fact_keys":["v63-fizik-hidrostatik-karsilastirma-q1","v63-fizik-hidrostatik-karsilastirma-q2","v63-fizik-hidrostatik-karsilastirma-q3","v63-fizik-hidrostatik-karsilastirma-q4","v63-fizik-hidrostatik-karsilastirma-q5"]},{"lesson_id":"fizik-v63-fizik-joule-guc-v63-fizik-joule-guc-q1","test_id":"lesson:fizik-v63-fizik-joule-guc-v63-fizik-joule-guc-q1","course":"Fizik","unit_id":"fizik-v63-fizik-joule-guc","unit_title":"Direnç devrelerinde güç ve enerji ayrımı","title":"Direnç devrelerinde güç ve enerji ayrımı","ordinal":24,"fact_keys":["v63-fizik-joule-guc-q1","v63-fizik-joule-guc-q2","v63-fizik-joule-guc-q3","v63-fizik-joule-guc-q4","v63-fizik-joule-guc-q5"]},{"lesson_id":"fizik-v63-fizik-hava-sutunu-v63-fizik-hava-sutunu-q1","test_id":"lesson:fizik-v63-fizik-hava-sutunu-v63-fizik-hava-sutunu-q1","course":"Fizik","unit_id":"fizik-v63-fizik-hava-sutunu","unit_title":"Hava sütunlarında sınır koşulları ve harmonikler","title":"Hava sütunlarında sınır koşulları ve harmonikler","ordinal":25,"fact_keys":["v63-fizik-hava-sutunu-q1","v63-fizik-hava-sutunu-q2","v63-fizik-hava-sutunu-q3","v63-fizik-hava-sutunu-q4","v63-fizik-hava-sutunu-q5"]},{"lesson_id":"fizik-v63-fizik-atis-bagimsizligi-v63-fizik-atis-bagimsizligi-q1","test_id":"lesson:fizik-v63-fizik-atis-bagimsizligi-v63-fizik-atis-bagimsizligi-q1","course":"Fizik","unit_id":"fizik-v63-fizik-atis-bagimsizligi","unit_title":"Yatay ve düşey hareketin bağımsızlığı","title":"Yatay ve düşey hareketin bağımsızlığı","ordinal":26,"fact_keys":["v63-fizik-atis-bagimsizligi-q1","v63-fizik-atis-bagimsizligi-q2","v63-fizik-atis-bagimsizligi-q3","v63-fizik-atis-bagimsizligi-q4","v63-fizik-atis-bagimsizligi-q5"]},{"lesson_id":"kimya-v63-kimya-sinirlayici-reaktif-v63-kimya-sinirlayici-reaktif-q1","test_id":"lesson:kimya-v63-kimya-sinirlayici-reaktif-v63-kimya-sinirlayici-reaktif-q1","course":"Kimya","unit_id":"kimya-v63-kimya-sinirlayici-reaktif","unit_title":"Sınırlayıcı reaktiften kuramsal verime","title":"Sınırlayıcı reaktiften kuramsal verime","ordinal":22,"fact_keys":["v63-kimya-sinirlayici-reaktif-q1","v63-kimya-sinirlayici-reaktif-q2","v63-kimya-sinirlayici-reaktif-q3","v63-kimya-sinirlayici-reaktif-q4","v63-kimya-sinirlayici-reaktif-q5"]},{"lesson_id":"kimya-v63-kimya-denge-etki-v63-kimya-denge-etki-q1","test_id":"lesson:kimya-v63-kimya-denge-etki-v63-kimya-denge-etki-q1","course":"Kimya","unit_id":"kimya-v63-kimya-denge-etki","unit_title":"Dengede miktar değişimi ile sabit değişimini ayırmak","title":"Dengede miktar değişimi ile sabit değişimini ayırmak","ordinal":23,"fact_keys":["v63-kimya-denge-etki-q1","v63-kimya-denge-etki-q2","v63-kimya-denge-etki-q3","v63-kimya-denge-etki-q4","v63-kimya-denge-etki-q5"]},{"lesson_id":"kimya-v63-kimya-elektron-iyon-v63-kimya-elektron-iyon-q1","test_id":"lesson:kimya-v63-kimya-elektron-iyon-v63-kimya-elektron-iyon-q1","course":"Kimya","unit_id":"kimya-v63-kimya-elektron-iyon","unit_title":"Elektron diziliminden iyon ve eşleşme yorumu","title":"Elektron diziliminden iyon ve eşleşme yorumu","ordinal":24,"fact_keys":["v63-kimya-elektron-iyon-q1","v63-kimya-elektron-iyon-q2","v63-kimya-elektron-iyon-q3","v63-kimya-elektron-iyon-q4","v63-kimya-elektron-iyon-q5"]},{"lesson_id":"kimya-v63-kimya-cozunurluk-yorum-v63-kimya-cozunurluk-yorum-q1","test_id":"lesson:kimya-v63-kimya-cozunurluk-yorum-v63-kimya-cozunurluk-yorum-q1","course":"Kimya","unit_id":"kimya-v63-kimya-cozunurluk-yorum","unit_title":"Çözünürlükte sıcaklık, basınç ve doymuşluk","title":"Çözünürlükte sıcaklık, basınç ve doymuşluk","ordinal":25,"fact_keys":["v63-kimya-cozunurluk-yorum-q1","v63-kimya-cozunurluk-yorum-q2","v63-kimya-cozunurluk-yorum-q3","v63-kimya-cozunurluk-yorum-q4","v63-kimya-cozunurluk-yorum-q5"]},{"lesson_id":"matematik-v63-matematik-trig-donusum-v63-matematik-trig-donusum-q1","test_id":"lesson:matematik-v63-matematik-trig-donusum-v63-matematik-trig-donusum-q1","course":"Matematik","unit_id":"matematik-v63-matematik-trig-donusum","unit_title":"Trigonometrik grafikte periyot ve orta çizgi","title":"Trigonometrik grafikte periyot ve orta çizgi","ordinal":23,"fact_keys":["v63-matematik-trig-donusum-q1","v63-matematik-trig-donusum-q2","v63-matematik-trig-donusum-q3","v63-matematik-trig-donusum-q4","v63-matematik-trig-donusum-q5"]},{"lesson_id":"matematik-v63-matematik-matris-boyut-v63-matematik-matris-boyut-q1","test_id":"lesson:matematik-v63-matematik-matris-boyut-v63-matematik-matris-boyut-q1","course":"Matematik","unit_id":"matematik-v63-matematik-matris-boyut","unit_title":"Matrislerde boyut ve işlem sırası","title":"Matrislerde boyut ve işlem sırası","ordinal":24,"fact_keys":["v63-matematik-matris-boyut-q1","v63-matematik-matris-boyut-q2","v63-matematik-matris-boyut-q3","v63-matematik-matris-boyut-q4","v63-matematik-matris-boyut-q5"]},{"lesson_id":"matematik-v63-matematik-aritmetik-terimler-v63-matematik-aritmetik-terimler-q1","test_id":"lesson:matematik-v63-matematik-aritmetik-terimler-v63-matematik-aritmetik-terimler-q1","course":"Matematik","unit_id":"matematik-v63-matematik-aritmetik-terimler","unit_title":"Aritmetik dizide aralık sayısını doğru saymak","title":"Aritmetik dizide aralık sayısını doğru saymak","ordinal":25,"fact_keys":["v63-matematik-aritmetik-terimler-q1","v63-matematik-aritmetik-terimler-q2","v63-matematik-aritmetik-terimler-q3","v63-matematik-aritmetik-terimler-q4","v63-matematik-aritmetik-terimler-q5"]},{"lesson_id":"matematik-v63-matematik-binom-katsayi-v63-matematik-binom-katsayi-q1","test_id":"lesson:matematik-v63-matematik-binom-katsayi-v63-matematik-binom-katsayi-q1","course":"Matematik","unit_id":"matematik-v63-matematik-binom-katsayi","unit_title":"Binomda terim, katsayı ve sabit terim","title":"Binomda terim, katsayı ve sabit terim","ordinal":26,"fact_keys":["v63-matematik-binom-katsayi-q1","v63-matematik-binom-katsayi-q2","v63-matematik-binom-katsayi-q3","v63-matematik-binom-katsayi-q4","v63-matematik-binom-katsayi-q5"]},{"lesson_id":"tip-v63-tip-soluk-hacimleri-v63-tip-soluk-hacimleri-q1","test_id":"lesson:tip-v63-tip-soluk-hacimleri-v63-tip-soluk-hacimleri-q1","course":"Tıp","unit_id":"tip-v63-tip-soluk-hacimleri","unit_title":"Solunumda hacim ile etkin havalanmayı ayırmak","title":"Solunumda hacim ile etkin havalanmayı ayırmak","ordinal":21,"fact_keys":["v63-tip-soluk-hacimleri-q1","v63-tip-soluk-hacimleri-q2","v63-tip-soluk-hacimleri-q3","v63-tip-soluk-hacimleri-q4","v63-tip-soluk-hacimleri-q5"]},{"lesson_id":"tip-v63-tip-asit-baz-fizyoloji-v63-tip-asit-baz-fizyoloji-q1","test_id":"lesson:tip-v63-tip-asit-baz-fizyoloji-v63-tip-asit-baz-fizyoloji-q1","course":"Tıp","unit_id":"tip-v63-tip-asit-baz-fizyoloji","unit_title":"Asit–baz dengesinde tampon ve organ yanıtı","title":"Asit–baz dengesinde tampon ve organ yanıtı","ordinal":22,"fact_keys":["v63-tip-asit-baz-fizyoloji-q1","v63-tip-asit-baz-fizyoloji-q2","v63-tip-asit-baz-fizyoloji-q3","v63-tip-asit-baz-fizyoloji-q4","v63-tip-asit-baz-fizyoloji-q5"]},{"lesson_id":"tip-v63-tip-aksiyon-esik-v63-tip-aksiyon-esik-q1","test_id":"lesson:tip-v63-tip-aksiyon-esik-v63-tip-aksiyon-esik-q1","course":"Tıp","unit_id":"tip-v63-tip-aksiyon-esik","unit_title":"Aksiyon potansiyelinde eşik ve refrakter dönem","title":"Aksiyon potansiyelinde eşik ve refrakter dönem","ordinal":23,"fact_keys":["v63-tip-aksiyon-esik-q1","v63-tip-aksiyon-esik-q2","v63-tip-aksiyon-esik-q3","v63-tip-aksiyon-esik-q4","v63-tip-aksiyon-esik-q5"]},{"lesson_id":"tip-v63-tip-yutma-yolu-v63-tip-yutma-yolu-q1","test_id":"lesson:tip-v63-tip-yutma-yolu-v63-tip-yutma-yolu-q1","course":"Tıp","unit_id":"tip-v63-tip-yutma-yolu","unit_title":"Yutma ve sindirimde mekanik–kimyasal ayrımı","title":"Yutma ve sindirimde mekanik–kimyasal ayrımı","ordinal":24,"fact_keys":["v63-tip-yutma-yolu-q1","v63-tip-yutma-yolu-q2","v63-tip-yutma-yolu-q3","v63-tip-yutma-yolu-q4","v63-tip-yutma-yolu-q5"]},{"lesson_id":"muzik-v63-muzik-bilesik-vurus-v63-muzik-bilesik-vurus-q1","test_id":"lesson:muzik-v63-muzik-bilesik-vurus-v63-muzik-bilesik-vurus-q1","course":"Müzik","unit_id":"muzik-v63-muzik-bilesik-vurus","unit_title":"Bileşik ölçüde alt bölünme ve ana vuruş","title":"Bileşik ölçüde alt bölünme ve ana vuruş","ordinal":22,"fact_keys":["v63-muzik-bilesik-vurus-q1","v63-muzik-bilesik-vurus-q2","v63-muzik-bilesik-vurus-q3","v63-muzik-bilesik-vurus-q4","v63-muzik-bilesik-vurus-q5"]},{"lesson_id":"muzik-v63-muzik-aaba-bolum-v63-muzik-aaba-bolum-q1","test_id":"lesson:muzik-v63-muzik-aaba-bolum-v63-muzik-aaba-bolum-q1","course":"Müzik","unit_id":"muzik-v63-muzik-aaba-bolum","unit_title":"AABA biçiminde tekrar ve karşıt bölüm","title":"AABA biçiminde tekrar ve karşıt bölüm","ordinal":23,"fact_keys":["v63-muzik-aaba-bolum-q1","v63-muzik-aaba-bolum-q2","v63-muzik-aaba-bolum-q3","v63-muzik-aaba-bolum-q4","v63-muzik-aaba-bolum-q5"]},{"lesson_id":"muzik-v63-muzik-tonalizasyon-v63-muzik-tonalizasyon-q1","test_id":"lesson:muzik-v63-muzik-tonalizasyon-v63-muzik-tonalizasyon-q1","course":"Müzik","unit_id":"muzik-v63-muzik-tonalizasyon","unit_title":"Kısa tonikleştirme ile modülasyon ayrımı","title":"Kısa tonikleştirme ile modülasyon ayrımı","ordinal":24,"fact_keys":["v63-muzik-tonalizasyon-q1","v63-muzik-tonalizasyon-q2","v63-muzik-tonalizasyon-q3","v63-muzik-tonalizasyon-q4","v63-muzik-tonalizasyon-q5"]},{"lesson_id":"muzik-v63-muzik-dalga-perde-v63-muzik-dalga-perde-q1","test_id":"lesson:muzik-v63-muzik-dalga-perde-v63-muzik-dalga-perde-q1","course":"Müzik","unit_id":"muzik-v63-muzik-dalga-perde","unit_title":"Ses perdesinde frekans ve dalga boyu oranı","title":"Ses perdesinde frekans ve dalga boyu oranı","ordinal":25,"fact_keys":["v63-muzik-dalga-perde-q1","v63-muzik-dalga-perde-q2","v63-muzik-dalga-perde-q3","v63-muzik-dalga-perde-q4","v63-muzik-dalga-perde-q5"]},{"lesson_id":"mimari-v63-mimari-ucgen-cerceve-v63-mimari-ucgen-cerceve-q1","test_id":"lesson:mimari-v63-mimari-ucgen-cerceve-v63-mimari-ucgen-cerceve-q1","course":"Mimari","unit_id":"mimari-v63-mimari-ucgen-cerceve","unit_title":"Çerçevede geometrik kararlılık ve çapraz","title":"Çerçevede geometrik kararlılık ve çapraz","ordinal":22,"fact_keys":["v63-mimari-ucgen-cerceve-q1","v63-mimari-ucgen-cerceve-q2","v63-mimari-ucgen-cerceve-q3","v63-mimari-ucgen-cerceve-q4","v63-mimari-ucgen-cerceve-q5"]},{"lesson_id":"mimari-v63-mimari-kiris-mesnet-v63-mimari-kiris-mesnet-q1","test_id":"lesson:mimari-v63-mimari-kiris-mesnet-v63-mimari-kiris-mesnet-q1","course":"Mimari","unit_id":"mimari-v63-mimari-kiris-mesnet","unit_title":"Basit kirişte yük yeri ve mesnet tepkisi","title":"Basit kirişte yük yeri ve mesnet tepkisi","ordinal":23,"fact_keys":["v63-mimari-kiris-mesnet-q1","v63-mimari-kiris-mesnet-q2","v63-mimari-kiris-mesnet-q3","v63-mimari-kiris-mesnet-q4","v63-mimari-kiris-mesnet-q5"]},{"lesson_id":"mimari-v63-mimari-dogal-hava-v63-mimari-dogal-hava-q1","test_id":"lesson:mimari-v63-mimari-dogal-hava-v63-mimari-dogal-hava-q1","course":"Mimari","unit_id":"mimari-v63-mimari-dogal-hava","unit_title":"Doğal havalandırmada rüzgâr ve baca etkisi","title":"Doğal havalandırmada rüzgâr ve baca etkisi","ordinal":24,"fact_keys":["v63-mimari-dogal-hava-q1","v63-mimari-dogal-hava-q2","v63-mimari-dogal-hava-q3","v63-mimari-dogal-hava-q4","v63-mimari-dogal-hava-q5"]},{"lesson_id":"mimari-v63-mimari-mekan-temsil-v63-mimari-mekan-temsil-q1","test_id":"lesson:mimari-v63-mimari-mekan-temsil-v63-mimari-mekan-temsil-q1","course":"Mimari","unit_id":"mimari-v63-mimari-mekan-temsil","unit_title":"Mekânda simge ve yanılsamanın mimari işlevi","title":"Mekânda simge ve yanılsamanın mimari işlevi","ordinal":25,"fact_keys":["v63-mimari-mekan-temsil-q1","v63-mimari-mekan-temsil-q2","v63-mimari-mekan-temsil-q3","v63-mimari-mekan-temsil-q4","v63-mimari-mekan-temsil-q5"]},{"lesson_id":"teknoloji-v63-teknoloji-db-tutarlilik-v63-teknoloji-db-tutarlilik-q1","test_id":"lesson:teknoloji-v63-teknoloji-db-tutarlilik-v63-teknoloji-db-tutarlilik-q1","course":"Teknoloji","unit_id":"teknoloji-v63-teknoloji-db-tutarlilik","unit_title":"Veri tabanında anahtar ve referans bütünlüğü","title":"Veri tabanında anahtar ve referans bütünlüğü","ordinal":22,"fact_keys":["v63-teknoloji-db-tutarlilik-q1","v63-teknoloji-db-tutarlilik-q2","v63-teknoloji-db-tutarlilik-q3","v63-teknoloji-db-tutarlilik-q4","v63-teknoloji-db-tutarlilik-q5"]},{"lesson_id":"teknoloji-v63-teknoloji-http-dogrulama-v63-teknoloji-http-dogrulama-q1","test_id":"lesson:teknoloji-v63-teknoloji-http-dogrulama-v63-teknoloji-http-dogrulama-q1","course":"Teknoloji","unit_id":"teknoloji-v63-teknoloji-http-dogrulama","unit_title":"HTTP önbelleğinde tazelik ve yeniden doğrulama","title":"HTTP önbelleğinde tazelik ve yeniden doğrulama","ordinal":23,"fact_keys":["v63-teknoloji-http-dogrulama-q1","v63-teknoloji-http-dogrulama-q2","v63-teknoloji-http-dogrulama-q3","v63-teknoloji-http-dogrulama-q4","v63-teknoloji-http-dogrulama-q5"]},{"lesson_id":"teknoloji-v63-teknoloji-algoritma-olcek-v63-teknoloji-algoritma-olcek-q1","test_id":"lesson:teknoloji-v63-teknoloji-algoritma-olcek-v63-teknoloji-algoritma-olcek-q1","course":"Teknoloji","unit_id":"teknoloji-v63-teknoloji-algoritma-olcek","unit_title":"Algoritmada büyüme hızı ve ön koşullar","title":"Algoritmada büyüme hızı ve ön koşullar","ordinal":24,"fact_keys":["v63-teknoloji-algoritma-olcek-q1","v63-teknoloji-algoritma-olcek-q2","v63-teknoloji-algoritma-olcek-q3","v63-teknoloji-algoritma-olcek-q4","v63-teknoloji-algoritma-olcek-q5"]},{"lesson_id":"teknoloji-v63-teknoloji-unicode-bayt-v63-teknoloji-unicode-bayt-q1","test_id":"lesson:teknoloji-v63-teknoloji-unicode-bayt-v63-teknoloji-unicode-bayt-q1","course":"Teknoloji","unit_id":"teknoloji-v63-teknoloji-unicode-bayt","unit_title":"Unicode’da karakter, kod noktası ve bayt","title":"Unicode’da karakter, kod noktası ve bayt","ordinal":25,"fact_keys":["v63-teknoloji-unicode-bayt-q1","v63-teknoloji-unicode-bayt-q2","v63-teknoloji-unicode-bayt-q3","v63-teknoloji-unicode-bayt-q4","v63-teknoloji-unicode-bayt-q5"]},{"lesson_id":"english-v63-ingilizce-mixed-conditions-l1","test_id":"lesson:english-v63-ingilizce-mixed-conditions-l1","course":"İngilizce","unit_id":"english-v63-ingilizce-mixed-conditions","unit_title":"B2/C1 · Karışık koşullarda zaman ilişkisi","title":"B2/C1 · Karışık koşullarda zaman ilişkisi","ordinal":39,"fact_keys":["v63-ingilizce-mixed-conditions-q1","v63-ingilizce-mixed-conditions-q2","v63-ingilizce-mixed-conditions-q3","v63-ingilizce-mixed-conditions-q4","v63-ingilizce-mixed-conditions-q5"]},{"lesson_id":"english-v63-ingilizce-past-deduction-l1","test_id":"lesson:english-v63-ingilizce-past-deduction-l1","course":"İngilizce","unit_id":"english-v63-ingilizce-past-deduction","unit_title":"B2 · Geçmiş olaylar hakkında çıkarım","title":"B2 · Geçmiş olaylar hakkında çıkarım","ordinal":40,"fact_keys":["v63-ingilizce-past-deduction-q1","v63-ingilizce-past-deduction-q2","v63-ingilizce-past-deduction-q3","v63-ingilizce-past-deduction-q4","v63-ingilizce-past-deduction-q5"]},{"lesson_id":"english-v63-ingilizce-reporting-passive-l1","test_id":"lesson:english-v63-ingilizce-reporting-passive-l1","course":"İngilizce","unit_id":"english-v63-ingilizce-reporting-passive","unit_title":"C1 · Aktarılan bilgide edilgen raporlama","title":"C1 · Aktarılan bilgide edilgen raporlama","ordinal":41,"fact_keys":["v63-ingilizce-reporting-passive-q1","v63-ingilizce-reporting-passive-q2","v63-ingilizce-reporting-passive-q3","v63-ingilizce-reporting-passive-q4","v63-ingilizce-reporting-passive-q5"]},{"lesson_id":"english-v63-ingilizce-quantifier-nuance-l1","test_id":"lesson:english-v63-ingilizce-quantifier-nuance-l1","course":"İngilizce","unit_id":"english-v63-ingilizce-quantifier-nuance","unit_title":"B2 · Nicelik sözcüklerinde sayı ve anlam","title":"B2 · Nicelik sözcüklerinde sayı ve anlam","ordinal":42,"fact_keys":["v63-ingilizce-quantifier-nuance-q1","v63-ingilizce-quantifier-nuance-q2","v63-ingilizce-quantifier-nuance-q3","v63-ingilizce-quantifier-nuance-q4","v63-ingilizce-quantifier-nuance-q5"]}]$v63_lessons$::jsonb;
 tdata jsonb:=$v63_tests$[{"test_id":"quick:v63-fizik-hidrostatik-karsilastirma-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-hidrostatik-karsilastirma-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-hidrostatik-karsilastirma-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-hidrostatik-karsilastirma-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-hidrostatik-karsilastirma-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-joule-guc-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-joule-guc-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-joule-guc-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-joule-guc-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-joule-guc-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-hava-sutunu-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-hava-sutunu-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-hava-sutunu-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-hava-sutunu-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-hava-sutunu-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-atis-bagimsizligi-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-atis-bagimsizligi-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-atis-bagimsizligi-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-atis-bagimsizligi-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-fizik-atis-bagimsizligi-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-sinirlayici-reaktif-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-sinirlayici-reaktif-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-sinirlayici-reaktif-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-sinirlayici-reaktif-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-sinirlayici-reaktif-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-denge-etki-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-denge-etki-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-denge-etki-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-denge-etki-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-denge-etki-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-elektron-iyon-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-elektron-iyon-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-elektron-iyon-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-elektron-iyon-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-elektron-iyon-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-cozunurluk-yorum-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-cozunurluk-yorum-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-cozunurluk-yorum-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-cozunurluk-yorum-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-kimya-cozunurluk-yorum-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-trig-donusum-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-trig-donusum-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-trig-donusum-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-trig-donusum-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-trig-donusum-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-matris-boyut-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-matris-boyut-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-matris-boyut-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-matris-boyut-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-matris-boyut-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-aritmetik-terimler-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-aritmetik-terimler-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-aritmetik-terimler-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-aritmetik-terimler-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-aritmetik-terimler-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-binom-katsayi-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-binom-katsayi-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-binom-katsayi-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-binom-katsayi-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-matematik-binom-katsayi-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-baglanti-haritasi-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-baglanti-haritasi-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-baglanti-haritasi-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-baglanti-haritasi-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-baglanti-haritasi-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-hw-alel-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-hw-alel-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-hw-alel-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-hw-alel-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-hw-alel-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-hucre-kontrol-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-hucre-kontrol-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-hucre-kontrol-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-hucre-kontrol-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-hucre-kontrol-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-cicek-cift-dollenme-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-cicek-cift-dollenme-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-cicek-cift-dollenme-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-cicek-cift-dollenme-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-biyoloji-cicek-cift-dollenme-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-gecis-derinligi-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-gecis-derinligi-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-gecis-derinligi-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-gecis-derinligi-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-gecis-derinligi-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-radyo-cozunurluk-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-radyo-cozunurluk-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-radyo-cozunurluk-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-radyo-cozunurluk-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-radyo-cozunurluk-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-orneklem-yanliligi-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-orneklem-yanliligi-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-orneklem-yanliligi-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-orneklem-yanliligi-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-orneklem-yanliligi-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-ters-kare-aki-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-ters-kare-aki-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-ters-kare-aki-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-ters-kare-aki-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-astronomi-ters-kare-aki-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-soluk-hacimleri-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-soluk-hacimleri-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-soluk-hacimleri-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-soluk-hacimleri-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-soluk-hacimleri-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-asit-baz-fizyoloji-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-asit-baz-fizyoloji-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-asit-baz-fizyoloji-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-asit-baz-fizyoloji-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-asit-baz-fizyoloji-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-aksiyon-esik-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-aksiyon-esik-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-aksiyon-esik-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-aksiyon-esik-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-aksiyon-esik-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-yutma-yolu-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-yutma-yolu-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-yutma-yolu-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-yutma-yolu-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tip-yutma-yolu-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-erdem-karakter-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-erdem-karakter-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-erdem-karakter-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-erdem-karakter-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-erdem-karakter-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-odev-sinir-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-odev-sinir-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-odev-sinir-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-odev-sinir-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-odev-sinir-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-tumevarim-gerekce-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-tumevarim-gerekce-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-tumevarim-gerekce-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-tumevarim-gerekce-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-tumevarim-gerekce-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-bilgi-sans-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-bilgi-sans-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-bilgi-sans-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-bilgi-sans-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-felsefe-bilgi-sans-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-gestalt-uygulama-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-gestalt-uygulama-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-gestalt-uygulama-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-gestalt-uygulama-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-gestalt-uygulama-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-uyku-evre-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-uyku-evre-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-uyku-evre-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-uyku-evre-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-uyku-evre-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-atfetme-durum-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-atfetme-durum-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-atfetme-durum-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-atfetme-durum-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-atfetme-durum-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-sinyal-karar-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-sinyal-karar-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-sinyal-karar-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-sinyal-karar-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-psikoloji-sinyal-karar-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-izlenim-modernlik-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-izlenim-modernlik-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-izlenim-modernlik-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-izlenim-modernlik-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-izlenim-modernlik-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-portre-yorum-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-portre-yorum-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-portre-yorum-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-portre-yorum-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-portre-yorum-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-boya-baglayici-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-boya-baglayici-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-boya-baglayici-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-boya-baglayici-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-boya-baglayici-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-baski-matris-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-baski-matris-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-baski-matris-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-baski-matris-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-sanat-baski-matris-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-nem-malzeme-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-nem-malzeme-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-nem-malzeme-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-nem-malzeme-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-nem-malzeme-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-zararli-izleme-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-zararli-izleme-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-zararli-izleme-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-zararli-izleme-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-zararli-izleme-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-mense-etik-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-mense-etik-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-mense-etik-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-mense-etik-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-mense-etik-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-nesne-kayit-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-nesne-kayit-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-nesne-kayit-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-nesne-kayit-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzecilik-nesne-kayit-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-db-tutarlilik-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-db-tutarlilik-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-db-tutarlilik-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-db-tutarlilik-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-db-tutarlilik-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-http-dogrulama-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-http-dogrulama-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-http-dogrulama-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-http-dogrulama-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-http-dogrulama-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-algoritma-olcek-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-algoritma-olcek-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-algoritma-olcek-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-algoritma-olcek-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-algoritma-olcek-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-unicode-bayt-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-unicode-bayt-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-unicode-bayt-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-unicode-bayt-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-teknoloji-unicode-bayt-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-mixed-conditions-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-mixed-conditions-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-mixed-conditions-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-mixed-conditions-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-mixed-conditions-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-past-deduction-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-past-deduction-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-past-deduction-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-past-deduction-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-past-deduction-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-reporting-passive-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-reporting-passive-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-reporting-passive-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-reporting-passive-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-reporting-passive-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-quantifier-nuance-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-quantifier-nuance-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-quantifier-nuance-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-quantifier-nuance-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-ingilizce-quantifier-nuance-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-buzul-kanit-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-buzul-kanit-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-buzul-kanit-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-buzul-kanit-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-buzul-kanit-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-adiyabatik-bulut-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-adiyabatik-bulut-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-adiyabatik-bulut-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-adiyabatik-bulut-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-adiyabatik-bulut-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-derin-okyanus-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-derin-okyanus-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-derin-okyanus-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-derin-okyanus-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-derin-okyanus-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-nufus-bilanco-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-nufus-bilanco-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-nufus-bilanco-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-nufus-bilanco-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-cografya-nufus-bilanco-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-agirlik-yazit-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-agirlik-yazit-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-agirlik-yazit-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-agirlik-yazit-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-agirlik-yazit-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-misir-temsil-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-misir-temsil-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-misir-temsil-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-misir-temsil-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-misir-temsil-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-arkeolojik-baglam-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-arkeolojik-baglam-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-arkeolojik-baglam-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-arkeolojik-baglam-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-arkeolojik-baglam-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-demiryolu-kaynak-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-demiryolu-kaynak-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-demiryolu-kaynak-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-demiryolu-kaynak-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-tarih-demiryolu-kaynak-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-secim-guvence-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-secim-guvence-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-secim-guvence-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-secim-guvence-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-secim-guvence-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-idare-butunluk-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-idare-butunluk-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-idare-butunluk-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-idare-butunluk-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-idare-butunluk-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-sosyal-devlet-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-sosyal-devlet-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-sosyal-devlet-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-sosyal-devlet-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-sosyal-devlet-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-yargi-bagimsizlik-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-yargi-bagimsizlik-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-yargi-bagimsizlik-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-yargi-bagimsizlik-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-vatandaslik-yargi-bagimsizlik-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-odak-anlatici-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-odak-anlatici-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-odak-anlatici-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-odak-anlatici-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-odak-anlatici-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-anlati-sure-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-anlati-sure-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-anlati-sure-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-anlati-sure-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-anlati-sure-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-siir-kanit-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-siir-kanit-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-siir-kanit-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-siir-kanit-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-siir-kanit-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-paragraf-kanit-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-paragraf-kanit-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-paragraf-kanit-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-paragraf-kanit-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-edebiyat-paragraf-kanit-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-ucgen-cerceve-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-ucgen-cerceve-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-ucgen-cerceve-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-ucgen-cerceve-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-ucgen-cerceve-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-kiris-mesnet-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-kiris-mesnet-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-kiris-mesnet-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-kiris-mesnet-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-kiris-mesnet-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-dogal-hava-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-dogal-hava-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-dogal-hava-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-dogal-hava-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-dogal-hava-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-mekan-temsil-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-mekan-temsil-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-mekan-temsil-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-mekan-temsil-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-mimari-mekan-temsil-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-bilesik-vurus-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-bilesik-vurus-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-bilesik-vurus-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-bilesik-vurus-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-bilesik-vurus-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-aaba-bolum-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-aaba-bolum-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-aaba-bolum-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-aaba-bolum-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-aaba-bolum-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-tonalizasyon-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-tonalizasyon-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-tonalizasyon-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-tonalizasyon-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-tonalizasyon-q5","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-dalga-perde-q1","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-dalga-perde-q2","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-dalga-perde-q3","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-dalga-perde-q4","kind":"quick","max_points":10,"total":1},{"test_id":"quick:v63-muzik-dalga-perde-q5","kind":"quick","max_points":10,"total":1},{"test_id":"lesson:tarih-v63-tarih-agirlik-yazit-v63-tarih-agirlik-yazit-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:tarih-v63-tarih-misir-temsil-v63-tarih-misir-temsil-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:tarih-v63-tarih-arkeolojik-baglam-v63-tarih-arkeolojik-baglam-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:tarih-v63-tarih-demiryolu-kaynak-v63-tarih-demiryolu-kaynak-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:cografya-v63-cografya-buzul-kanit-v63-cografya-buzul-kanit-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:cografya-v63-cografya-adiyabatik-bulut-v63-cografya-adiyabatik-bulut-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:cografya-v63-cografya-derin-okyanus-v63-cografya-derin-okyanus-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:cografya-v63-cografya-nufus-bilanco-v63-cografya-nufus-bilanco-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:vatandaslik-v63-vatandaslik-secim-guvence-v63-vatandaslik-secim-guvence-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:vatandaslik-v63-vatandaslik-idare-butunluk-v63-vatandaslik-idare-butunluk-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:vatandaslik-v63-vatandaslik-sosyal-devlet-v63-vatandaslik-sosyal-devlet-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:vatandaslik-v63-vatandaslik-yargi-bagimsizlik-v63-vatandaslik-yargi-bagimsizlik-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:muzecilik-v63-muzecilik-nem-malzeme-v63-muzecilik-nem-malzeme-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:muzecilik-v63-muzecilik-zararli-izleme-v63-muzecilik-zararli-izleme-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:muzecilik-v63-muzecilik-mense-etik-v63-muzecilik-mense-etik-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:muzecilik-v63-muzecilik-nesne-kayit-v63-muzecilik-nesne-kayit-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:edebiyat-v63-edebiyat-odak-anlatici-v63-edebiyat-odak-anlatici-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:edebiyat-v63-edebiyat-anlati-sure-v63-edebiyat-anlati-sure-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:edebiyat-v63-edebiyat-siir-kanit-v63-edebiyat-siir-kanit-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:edebiyat-v63-edebiyat-paragraf-kanit-v63-edebiyat-paragraf-kanit-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:psikoloji-v63-psikoloji-gestalt-uygulama-v63-psikoloji-gestalt-uygulama-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:psikoloji-v63-psikoloji-uyku-evre-v63-psikoloji-uyku-evre-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:psikoloji-v63-psikoloji-atfetme-durum-v63-psikoloji-atfetme-durum-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:psikoloji-v63-psikoloji-sinyal-karar-v63-psikoloji-sinyal-karar-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:astronomi-v63-astronomi-gecis-derinligi-v63-astronomi-gecis-derinligi-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:astronomi-v63-astronomi-radyo-cozunurluk-v63-astronomi-radyo-cozunurluk-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:astronomi-v63-astronomi-orneklem-yanliligi-v63-astronomi-orneklem-yanliligi-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:astronomi-v63-astronomi-ters-kare-aki-v63-astronomi-ters-kare-aki-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:biyoloji-v63-biyoloji-baglanti-haritasi-v63-biyoloji-baglanti-haritasi-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:biyoloji-v63-biyoloji-hw-alel-v63-biyoloji-hw-alel-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:biyoloji-v63-biyoloji-hucre-kontrol-v63-biyoloji-hucre-kontrol-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:biyoloji-v63-biyoloji-cicek-cift-dollenme-v63-biyoloji-cicek-cift-dollenme-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:sanat-v63-sanat-izlenim-modernlik-v63-sanat-izlenim-modernlik-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:sanat-v63-sanat-portre-yorum-v63-sanat-portre-yorum-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:sanat-v63-sanat-boya-baglayici-v63-sanat-boya-baglayici-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:sanat-v63-sanat-baski-matris-v63-sanat-baski-matris-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:felsefe-v63-felsefe-erdem-karakter-v63-felsefe-erdem-karakter-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:felsefe-v63-felsefe-odev-sinir-v63-felsefe-odev-sinir-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:felsefe-v63-felsefe-tumevarim-gerekce-v63-felsefe-tumevarim-gerekce-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:felsefe-v63-felsefe-bilgi-sans-v63-felsefe-bilgi-sans-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:fizik-v63-fizik-hidrostatik-karsilastirma-v63-fizik-hidrostatik-karsilastirma-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:fizik-v63-fizik-joule-guc-v63-fizik-joule-guc-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:fizik-v63-fizik-hava-sutunu-v63-fizik-hava-sutunu-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:fizik-v63-fizik-atis-bagimsizligi-v63-fizik-atis-bagimsizligi-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:kimya-v63-kimya-sinirlayici-reaktif-v63-kimya-sinirlayici-reaktif-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:kimya-v63-kimya-denge-etki-v63-kimya-denge-etki-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:kimya-v63-kimya-elektron-iyon-v63-kimya-elektron-iyon-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:kimya-v63-kimya-cozunurluk-yorum-v63-kimya-cozunurluk-yorum-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:matematik-v63-matematik-trig-donusum-v63-matematik-trig-donusum-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:matematik-v63-matematik-matris-boyut-v63-matematik-matris-boyut-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:matematik-v63-matematik-aritmetik-terimler-v63-matematik-aritmetik-terimler-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:matematik-v63-matematik-binom-katsayi-v63-matematik-binom-katsayi-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:tip-v63-tip-soluk-hacimleri-v63-tip-soluk-hacimleri-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:tip-v63-tip-asit-baz-fizyoloji-v63-tip-asit-baz-fizyoloji-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:tip-v63-tip-aksiyon-esik-v63-tip-aksiyon-esik-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:tip-v63-tip-yutma-yolu-v63-tip-yutma-yolu-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:muzik-v63-muzik-bilesik-vurus-v63-muzik-bilesik-vurus-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:muzik-v63-muzik-aaba-bolum-v63-muzik-aaba-bolum-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:muzik-v63-muzik-tonalizasyon-v63-muzik-tonalizasyon-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:muzik-v63-muzik-dalga-perde-v63-muzik-dalga-perde-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:mimari-v63-mimari-ucgen-cerceve-v63-mimari-ucgen-cerceve-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:mimari-v63-mimari-kiris-mesnet-v63-mimari-kiris-mesnet-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:mimari-v63-mimari-dogal-hava-v63-mimari-dogal-hava-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:mimari-v63-mimari-mekan-temsil-v63-mimari-mekan-temsil-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:teknoloji-v63-teknoloji-db-tutarlilik-v63-teknoloji-db-tutarlilik-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:teknoloji-v63-teknoloji-http-dogrulama-v63-teknoloji-http-dogrulama-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:teknoloji-v63-teknoloji-algoritma-olcek-v63-teknoloji-algoritma-olcek-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:teknoloji-v63-teknoloji-unicode-bayt-v63-teknoloji-unicode-bayt-q1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:english-v63-ingilizce-mixed-conditions-l1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:english-v63-ingilizce-past-deduction-l1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:english-v63-ingilizce-reporting-passive-l1","kind":"lesson","max_points":100,"total":5},{"test_id":"lesson:english-v63-ingilizce-quantifier-nuance-l1","kind":"lesson","max_points":100,"total":5}]$v63_tests$::jsonb;
begin
 if exists(select 1 from jsonb_to_recordset(qdata) as x(question_key text,note_id bigint,course text,topic text,accepted_answers jsonb,answer_language text,answer_policy jsonb) join lessogro_private.account_questions q using(question_key) where q.note_id is distinct from x.note_id or q.course is distinct from x.course or q.topic is distinct from x.topic or q.accepted_answers is distinct from x.accepted_answers or q.answer_language is distinct from x.answer_language or q.answer_policy is distinct from x.answer_policy) then raise exception 'V63_QUESTION_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(ldata) as x(lesson_id text,test_id text,course text,unit_id text,unit_title text,title text,ordinal integer,fact_keys jsonb) join lessogro_private.account_lessons l using(lesson_id) where l.test_id is distinct from x.test_id or l.course is distinct from x.course or l.unit_id is distinct from x.unit_id or l.unit_title is distinct from x.unit_title or l.title is distinct from x.title or l.ordinal is distinct from x.ordinal or l.fact_keys is distinct from x.fact_keys) then raise exception 'V63_LESSON_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(tdata) as x(test_id text,kind text,max_points integer,total integer) join public.lessogro_test_catalog t using(test_id) where t.kind is distinct from x.kind or t.max_points is distinct from x.max_points or t.total is distinct from x.total) then raise exception 'V63_TEST_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(qdata) as x(question_key text,note_id bigint) join lessogro_private.account_questions q using(note_id) where q.question_key<>x.question_key) then raise exception 'V63_NOTE_ID_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(ldata) as x(lesson_id text,course text,ordinal integer) join lessogro_private.account_lessons l using(course,ordinal) where l.lesson_id<>x.lesson_id) then raise exception 'V63_LESSON_ORDER_CONFLICT';end if;
 insert into public.lessogro_test_catalog(test_id,kind,max_points,total) select x.test_id,x.kind,x.max_points,x.total from jsonb_to_recordset(tdata) as x(test_id text,kind text,max_points integer,total integer) on conflict(test_id) do nothing;
 insert into lessogro_private.account_questions(question_key,note_id,course,topic,accepted_answers,answer_language,answer_policy) select x.question_key,x.note_id,x.course,x.topic,x.accepted_answers,x.answer_language,x.answer_policy from jsonb_to_recordset(qdata) as x(question_key text,note_id bigint,course text,topic text,accepted_answers jsonb,answer_language text,answer_policy jsonb) on conflict(question_key) do nothing;
 insert into lessogro_private.account_lessons(lesson_id,test_id,course,unit_id,unit_title,title,ordinal,fact_keys) select x.lesson_id,x.test_id,x.course,x.unit_id,x.unit_title,x.title,x.ordinal,x.fact_keys from jsonb_to_recordset(ldata) as x(lesson_id text,test_id text,course text,unit_id text,unit_title text,title text,ordinal integer,fact_keys jsonb) on conflict(lesson_id) do nothing;
end $catalog$;
insert into lessogro_private.account_migrations(version) values('v63-content') on conflict(version) do nothing;

select jsonb_build_object('v61_questions',(select count(*) from lessogro_private.account_questions where question_key like 'v61-%'),'v63_questions',(select count(*) from lessogro_private.account_questions where question_key like 'v63-%'),'v61_lessons',(select count(*) from lessogro_private.account_lessons where lesson_id like '%v61-%'),'v63_lessons',(select count(*) from lessogro_private.account_lessons where lesson_id like '%v63-%')) as content_import;
commit;
