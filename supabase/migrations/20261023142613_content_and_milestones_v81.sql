-- V81: YALNIZ YEREL TASLAK. CANLI SUPABASE'E UYGULANMADI.
-- İnceleme hedefi: Lessogro dodrflkwjekldjipgbqd. Yeni açık onay olmadan çalıştırmayın.
-- 95 özgün soru, 38 yalnız-Keşfet anahtarı, 19 ders ve 19 test ekler.
-- Mevcut tablolar: account_questions, account_lessons, lessogro_test_catalog,
-- account_migrations. Mevcut kayıtlar aynen kalır; çakışmada tüm işlem geri alınır.
-- Yalnız mevcut özel seviye-yolu sınıflandırıcısı curriculum_track_v73 genişler.
-- Eski yollar korunur; yeni B2/C1 eski aynı seviye yolunun sonuna eklenir.
-- A1/A2/B1 yeni bağımsız yollar olur. Başarı, puan, auth, RLS, bakiye ve kullanıcı
-- ilerlemesi değiştirilmez. Rozetler bu SQL ile verilmez; gerçek ilerlemeden hesaplanır.
begin;
set local lock_timeout='5s';
set local statement_timeout='30s';
do $preflight$ begin
 perform pg_advisory_xact_lock(hashtextextended('derskaydir:content:v81',0));
 if to_regclass('lessogro_private.account_questions') is null
 or to_regclass('lessogro_private.account_lessons') is null
 or to_regclass('public.lessogro_test_catalog') is null
 or to_regclass('lessogro_private.account_migrations') is null
 then raise exception 'V81_EXISTING_CATALOG_REQUIRED';end if;
 if not exists(select 1 from lessogro_private.account_migrations where version='v74-english-content')
 then raise exception 'V81_V74_CATALOG_REQUIRED';end if;
 if (select count(*) from lessogro_private.account_lessons where course='İngilizce' and unit_id not like 'english-v81-%')<>62
 or (select max(ordinal) from lessogro_private.account_lessons where course='İngilizce' and unit_id not like 'english-v81-%')<>62
 or (select count(*) from lessogro_private.account_lessons where course='Tarih' and unit_id not like 'tarih-v81-%')<>28
 or (select count(*) from lessogro_private.account_lessons where course='Türkçe' and unit_id not like 'turkce-v81-%')<>0
 then raise exception 'V81_BASELINE_CHANGED_REVIEW_REQUIRED';end if;
end $preflight$;
do $track$
declare fn text;old_hash text;target regprocedure:=to_regprocedure('lessogro_private.curriculum_track_v73(text,text)');
begin
 if target is null then raise exception 'V81_EXISTING_TRACK_FUNCTION_REQUIRED';end if;
 fn:=pg_get_functiondef(target);old_hash:=md5(replace(fn,E'\r\n',E'\n'));
 if old_hash='cf0053bfb914056e06c94e096dc7821d' then return;end if;
 if old_hash<>'e7231d8ede22508c07153a936de2fbfb' then raise exception 'V81_TRACK_VERSION_CHANGED_REVIEW_REQUIRED';end if;
 fn:=replace(fn,$old$then 'english-v74-'||substring(p_unit from '^english-v74-(b2|c1)-') else '' end;$old$,$new$then 'english-v74-'||substring(p_unit from '^english-v74-(b2|c1)-')
 when p_course='İngilizce' and p_unit ~ '^english-v81-en-(b2|c1)-[a-z0-9-]+$'
 then 'english-v74-'||substring(p_unit from '^english-v81-en-(b2|c1)-')
 when p_course='İngilizce' and p_unit ~ '^english-v81-en-(a1|a2|b1)-[a-z0-9-]+$'
 then 'english-v81-'||substring(p_unit from '^english-v81-en-(a1|a2|b1)-') else '' end;$new$);
 execute fn;
 if md5(replace(pg_get_functiondef(target),E'\r\n',E'\n'))<>'cf0053bfb914056e06c94e096dc7821d' then raise exception 'V81_TRACK_PATCH_MISMATCH';end if;
end $track$;
do $catalog$
declare qdata jsonb:=$v81_questions$[
  {
    "question_key": "v81-card-tr-reading-01",
    "note_id": 1270183819,
    "course": "Türkçe",
    "topic": "Söylenen ile çıkarılan aynı mı?",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-tr-reading-02",
    "note_id": 1286961438,
    "course": "Türkçe",
    "topic": "Bir sözcük iddianın sınırını çizer",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-tr-paragraph-01",
    "note_id": 3843709221,
    "course": "Türkçe",
    "topic": "Bu yüzden hangi cümleye tutunur?",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-tr-paragraph-02",
    "note_id": 3793376364,
    "course": "Türkçe",
    "topic": "Bir ayrıntı akışı nasıl bozar?",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-tr-words-01",
    "note_id": 1255213900,
    "course": "Türkçe",
    "topic": "Ağır sözcüğünün yükünü bağlam taşır",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-tr-words-02",
    "note_id": 1305546757,
    "course": "Türkçe",
    "topic": "Yakın anlam, her yerde eş anlam değildir",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-tr-sentences-01",
    "note_id": 256303449,
    "course": "Türkçe",
    "topic": "Amaç henüz ulaşılmak istenendir",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-tr-sentences-02",
    "note_id": 205970592,
    "course": "Türkçe",
    "topic": "Ancak sözcüğü sınır koyabilir",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-tr-writing-01",
    "note_id": 2660723035,
    "course": "Türkçe",
    "topic": "De: ek mi, bağlaç mı?",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-tr-writing-02",
    "note_id": 2677500654,
    "course": "Türkçe",
    "topic": "İşaret, ilişkinin yerini gösterir",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-tr-grammar-01",
    "note_id": 2080524620,
    "course": "Türkçe",
    "topic": "Görev, sorulduğu cümlede belirlenir",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-tr-grammar-02",
    "note_id": 2130857477,
    "course": "Türkçe",
    "topic": "Fiilimsi yargıya nasıl bağlanır?",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-hi-method-01",
    "note_id": 3455869831,
    "course": "Tarih",
    "topic": "Belgenin yaşı doğruluk garantisi mi?",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-hi-method-02",
    "note_id": 3472647450,
    "course": "Tarih",
    "topic": "MÖ tarihlerde yönü karıştırma",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-hi-writing-01",
    "note_id": 141234756,
    "course": "Tarih",
    "topic": "Bir tabletin hesabı neyi anlatır?",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-hi-writing-02",
    "note_id": 191567613,
    "course": "Tarih",
    "topic": "Yazı, her soruyu cevaplamaz",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-hi-turkic-01",
    "note_id": 777462612,
    "course": "Tarih",
    "topic": "Taştaki söz de bir bakış açısı taşır",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-hi-turkic-02",
    "note_id": 827795469,
    "course": "Tarih",
    "topic": "Aynı dönem, farklı anlatıcılar",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-hi-timar-01",
    "note_id": 2478044587,
    "course": "Tarih",
    "topic": "Toprak mı veriliyor, gelir mi?",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-hi-timar-02",
    "note_id": 2494822206,
    "course": "Tarih",
    "topic": "Bir kurum birkaç işe bağlanır",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-hi-reforms-01",
    "note_id": 3198285004,
    "course": "Tarih",
    "topic": "Güvence ile temsil aynı değişim mi?",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-hi-reforms-02",
    "note_id": 3248617861,
    "course": "Tarih",
    "topic": "Anayasa, meclis ve yeniden açılma",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-hi-independence-01",
    "note_id": 1440446358,
    "course": "Tarih",
    "topic": "Yerel direniş ortak örgüte dönüşür",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-hi-independence-02",
    "note_id": 1423668739,
    "course": "Tarih",
    "topic": "Ateşkes ile barışın işlevi ayrıdır",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-en-a1-routines-01",
    "note_id": 2054086244,
    "course": "İngilizce",
    "topic": "Rutin mi, şu an mı?",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-en-a1-routines-02",
    "note_id": 2104419101,
    "course": "İngilizce",
    "topic": "Does gelince ikinci bir -s gerekmez",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-en-a2-quantities-01",
    "note_id": 2011075073,
    "course": "İngilizce",
    "topic": "How many mi, how much mı?",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-en-a2-quantities-02",
    "note_id": 1960742216,
    "course": "İngilizce",
    "topic": "Listeyi yalnız kelime kelime okuma",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-en-b1-experience-01",
    "note_id": 2313002548,
    "course": "İngilizce",
    "topic": "Deneyimin tarihi belirtilmiş mi?",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-en-b1-experience-02",
    "note_id": 2363335405,
    "course": "İngilizce",
    "topic": "Since başlangıç, for süre gösterir",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-en-b2-deduction-01",
    "note_id": 2743650430,
    "course": "İngilizce",
    "topic": "Must her zaman zorunluluk değildir",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-en-b2-deduction-02",
    "note_id": 2726872811,
    "course": "İngilizce",
    "topic": "Kanıtın gücü sözcüğü değiştirir",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-en-b2-indirect-01",
    "note_id": 472850787,
    "course": "İngilizce",
    "topic": "Kibar başlangıç dizilişi de değiştirir",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-en-b2-indirect-02",
    "note_id": 489628406,
    "course": "İngilizce",
    "topic": "Evet/hayır sorusunu nasıl gömersin?",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-en-c1-ellipsis-01",
    "note_id": 2696309068,
    "course": "İngilizce",
    "topic": "Eksik görünen yapı bağlamda tamam mı?",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-en-c1-ellipsis-02",
    "note_id": 2746641925,
    "course": "İngilizce",
    "topic": "Kısalık, belirsizlik üretmemeli",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-en-c1-participles-01",
    "note_id": 373518959,
    "course": "İngilizce",
    "topic": "Cümlenin görünmeyen öznesi kim?",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-card-en-c1-participles-02",
    "note_id": 390296578,
    "course": "İngilizce",
    "topic": "Having checked ile checked aynı odak değil",
    "accepted_answers": [],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-reading-01",
    "note_id": 2922140268,
    "course": "Türkçe",
    "topic": "Kanıtla okuma ve çıkarım",
    "accepted_answers": [
      "İki değişim birlikte görülmüş; tek başına neden kanıtlanmamıştır."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-reading-02",
    "note_id": 2972473125,
    "course": "Türkçe",
    "topic": "Kanıtla okuma ve çıkarım",
    "accepted_answers": [
      "En az bir üretici bu tohumu denemiştir."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-reading-03",
    "note_id": 2955695506,
    "course": "Türkçe",
    "topic": "Kanıtla okuma ve çıkarım",
    "accepted_answers": [
      "Kayıtlar, oluşma ve korunma koşullarıyla birlikte yorumlanmalıdır."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-reading-04",
    "note_id": 2871807411,
    "course": "Türkçe",
    "topic": "Kanıtla okuma ve çıkarım",
    "accepted_answers": [
      "Gösterilerin yapılacağı mekân değişmiştir."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-reading-05",
    "note_id": 2855029792,
    "course": "Türkçe",
    "topic": "Kanıtla okuma ve çıkarım",
    "accepted_answers": [
      "Olumlu olasılığı kabul edip kanıtın sınırını belirtme"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-paragraph-01",
    "note_id": 342356946,
    "course": "Türkçe",
    "topic": "Paragrafta bağ ve akış",
    "accepted_answers": [
      "Depoda biriktirilen yağmur suyuna"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-paragraph-02",
    "note_id": 325579327,
    "course": "Türkçe",
    "topic": "Paragrafta bağ ve akış",
    "accepted_answers": [
      "Çünkü"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-paragraph-03",
    "note_id": 308801708,
    "course": "Türkçe",
    "topic": "Paragrafta bağ ve akış",
    "accepted_answers": [
      "Karşılaştırmayla yeni cihazın taşınabilirliğini belirginleştirmek"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-paragraph-04",
    "note_id": 292024089,
    "course": "Türkçe",
    "topic": "Paragrafta bağ ve akış",
    "accepted_answers": [
      "III"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-paragraph-05",
    "note_id": 275246470,
    "course": "Türkçe",
    "topic": "Paragrafta bağ ve akış",
    "accepted_answers": [
      "C → A → B"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-words-01",
    "note_id": 3773953779,
    "course": "Türkçe",
    "topic": "Bağlamda sözcük ve anlatım",
    "accepted_answers": [
      "Ayrıntılarıyla değerlendirmek"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-words-02",
    "note_id": 3790731398,
    "course": "Türkçe",
    "topic": "Bağlamda sözcük ve anlatım",
    "accepted_answers": [
      "Anlaşılması güç anlatımdan"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-words-03",
    "note_id": 3807509017,
    "course": "Türkçe",
    "topic": "Bağlamda sözcük ve anlatım",
    "accepted_answers": [
      "Genç araştırmacılara fırsat sunuyor."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-words-04",
    "note_id": 3824286636,
    "course": "Türkçe",
    "topic": "Bağlamda sözcük ve anlatım",
    "accepted_answers": [
      "Gösterişten uzak oluşu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-words-05",
    "note_id": 3841064255,
    "course": "Türkçe",
    "topic": "Bağlamda sözcük ve anlatım",
    "accepted_answers": [
      "Sınırlı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-sentences-01",
    "note_id": 1729179190,
    "course": "Türkçe",
    "topic": "Cümlede koşul, gerekçe ve amaç",
    "accepted_answers": [
      "Amaç"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-sentences-02",
    "note_id": 1712401571,
    "course": "Türkçe",
    "topic": "Cümlede koşul, gerekçe ve amaç",
    "accepted_answers": [
      "Neden–sonuç"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-sentences-03",
    "note_id": 1695623952,
    "course": "Türkçe",
    "topic": "Cümlede koşul, gerekçe ve amaç",
    "accepted_answers": [
      "Soruları okumadan metnin hiçbir bölümünü anlamamıştım."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-sentences-04",
    "note_id": 1813067285,
    "course": "Türkçe",
    "topic": "Cümlede koşul, gerekçe ve amaç",
    "accepted_answers": [
      "Ön kayıt, katılım için gerekli koşuldur."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-sentences-05",
    "note_id": 1796289666,
    "course": "Türkçe",
    "topic": "Cümlede koşul, gerekçe ve amaç",
    "accepted_answers": [
      "Geçmişteki bir uygulamaya yönelik pişmanlık"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-writing-01",
    "note_id": 3970464032,
    "course": "Türkçe",
    "topic": "Yazım ve noktalama kararları",
    "accepted_answers": [
      "Bu raporu Deniz de inceleyecek."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-writing-02",
    "note_id": 4020796889,
    "course": "Türkçe",
    "topic": "Yazım ve noktalama kararları",
    "accepted_answers": [
      "Belgeler çekmecede duruyor."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-writing-03",
    "note_id": 4004019270,
    "course": "Türkçe",
    "topic": "Yazım ve noktalama kararları",
    "accepted_answers": [
      "Eren, buradaki iki dosyayı incele."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-writing-04",
    "note_id": 4054352127,
    "course": "Türkçe",
    "topic": "Yazım ve noktalama kararları",
    "accepted_answers": [
      "Çantasında üç araç vardı: defter, cetvel ve pusula."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-writing-05",
    "note_id": 4037574508,
    "course": "Türkçe",
    "topic": "Yazım ve noktalama kararları",
    "accepted_answers": [
      "Selin’e"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-grammar-01",
    "note_id": 1385280435,
    "course": "Türkçe",
    "topic": "Cümlede görev ve fiilimsi",
    "accepted_answers": [
      "taradı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-grammar-02",
    "note_id": 1402058054,
    "course": "Türkçe",
    "topic": "Cümlede görev ve fiilimsi",
    "accepted_answers": [
      "Ne zaman?"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-grammar-03",
    "note_id": 1418835673,
    "course": "Türkçe",
    "topic": "Cümlede görev ve fiilimsi",
    "accepted_answers": [
      "iki öğrenci"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-grammar-04",
    "note_id": 1435613292,
    "course": "Türkçe",
    "topic": "Cümlede görev ve fiilimsi",
    "accepted_answers": [
      "Görevliyi niteleyen sıfat-fiil"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-tr-grammar-05",
    "note_id": 1452390911,
    "course": "Türkçe",
    "topic": "Cümlede görev ve fiilimsi",
    "accepted_answers": [
      "Çözmenin yapılış biçimini bildiren zarf-fiil"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-method-01",
    "note_id": 2974225474,
    "course": "Tarih",
    "topic": "Kronoloji ve kaynak sorgulama",
    "accepted_answers": [
      "MÖ 860 tarihli buluntu daha eskidir."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-method-02",
    "note_id": 2957447855,
    "course": "Tarih",
    "topic": "Kronoloji ve kaynak sorgulama",
    "accepted_answers": [
      "Limanın 1890 tarihli yük kayıt defteri"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-method-03",
    "note_id": 2940670236,
    "course": "Tarih",
    "topic": "Kronoloji ve kaynak sorgulama",
    "accepted_answers": [
      "Mektubun amacı ve başka kaynaklarla uyumunu incelemek"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-method-04",
    "note_id": 2923892617,
    "course": "Tarih",
    "topic": "Kronoloji ve kaynak sorgulama",
    "accepted_answers": [
      "Tutanakların kapsamı, tarihi ve sayım ölçütü karşılaştırılmalıdır."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-method-05",
    "note_id": 2907114998,
    "course": "Tarih",
    "topic": "Kronoloji ve kaynak sorgulama",
    "accepted_answers": [
      "Kayıt yokluğunu olayın yokluğuyla kesin biçimde eşitlemesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-writing-01",
    "note_id": 1162934967,
    "course": "Tarih",
    "topic": "İlk kentler ve yazılı kayıt",
    "accepted_answers": [
      "Ürünlerin kaydı ve dağıtımıyla"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-writing-02",
    "note_id": 1179712586,
    "course": "Tarih",
    "topic": "İlk kentler ve yazılı kayıt",
    "accepted_answers": [
      "İşlemleri yalnız bellekte tutma zorunluluğunu"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-writing-03",
    "note_id": 1196490205,
    "course": "Tarih",
    "topic": "İlk kentler ve yazılı kayıt",
    "accepted_answers": [
      "Yazının zamanla farklı amaçlarla da kullanıldığı anlaşılır."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-writing-04",
    "note_id": 1079046872,
    "course": "Tarih",
    "topic": "İlk kentler ve yazılı kayıt",
    "accepted_answers": [
      "Tek kaydın kapsamı bütün kent halkını temsil etmeyebilir."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-writing-05",
    "note_id": 1095824491,
    "course": "Tarih",
    "topic": "İlk kentler ve yazılı kayıt",
    "accepted_answers": [
      "Aynı kurumda alıcı ve miktarları sıralayan benzer kayıtlar"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-turkic-01",
    "note_id": 978348245,
    "course": "Tarih",
    "topic": "Türk tarihi ve yazıtları okuma",
    "accepted_answers": [
      "Siyasal ve toplumsal bir mesaj iletmekle"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-turkic-02",
    "note_id": 928015388,
    "course": "Tarih",
    "topic": "Türk tarihi ve yazıtları okuma",
    "accepted_answers": [
      "Bilge Kağan yazıtı üç yıl sonradır."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-turkic-03",
    "note_id": 944793007,
    "course": "Tarih",
    "topic": "Türk tarihi ve yazıtları okuma",
    "accepted_answers": [
      "Anlatıcının konumunu dikkate alıp başka kanıtlarla karşılaştırmayı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-turkic-04",
    "note_id": 894460150,
    "course": "Tarih",
    "topic": "Türk tarihi ve yazıtları okuma",
    "accepted_answers": [
      "Yönetici, topluma hangi davranışları öğütlüyor?"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-turkic-05",
    "note_id": 911237769,
    "course": "Tarih",
    "topic": "Türk tarihi ve yazıtları okuma",
    "accepted_answers": [
      "Bir kaynak grubundan bütün tarih için dışlayıcı sonuç çıkarır."
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-timar-01",
    "note_id": 403582624,
    "course": "Tarih",
    "topic": "Osmanlı’da gelir, toprak ve hizmet",
    "accepted_answers": [
      "Köy arazilerinin sınırsız özel mülk olarak satıldığı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-timar-02",
    "note_id": 453915481,
    "course": "Tarih",
    "topic": "Osmanlı’da gelir, toprak ve hizmet",
    "accepted_answers": [
      "Sefere atlı hizmet sunmak"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-timar-03",
    "note_id": 437137862,
    "course": "Tarih",
    "topic": "Osmanlı’da gelir, toprak ve hizmet",
    "accepted_answers": [
      "Tahsis ve yükümlülükleri gösteren dönem kayıtları"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-timar-04",
    "note_id": 487470719,
    "course": "Tarih",
    "topic": "Osmanlı’da gelir, toprak ve hizmet",
    "accepted_answers": [
      "Gelir tahsisini hizmet koşulundan ve hukuki statüden koparması"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-timar-05",
    "note_id": 470693100,
    "course": "Tarih",
    "topic": "Osmanlı’da gelir, toprak ve hizmet",
    "accepted_answers": [
      "Askerî hizmet için belirli vergi gelirlerinin tahsis edilmesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-reforms-01",
    "note_id": 1333925595,
    "course": "Tarih",
    "topic": "Reform belgeleri ve temsil",
    "accepted_answers": [
      "Tanzimat Fermanı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-reforms-02",
    "note_id": 1350703214,
    "course": "Tarih",
    "topic": "Reform belgeleri ve temsil",
    "accepted_answers": [
      "Din temelli eşitsizlikleri azaltma hedefini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-reforms-03",
    "note_id": 1367480833,
    "course": "Tarih",
    "topic": "Reform belgeleri ve temsil",
    "accepted_answers": [
      "Anayasanın ilk ilanı ile meşrutiyetin yeniden işlerlik kazanmasını"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-reforms-04",
    "note_id": 1384258452,
    "course": "Tarih",
    "topic": "Reform belgeleri ve temsil",
    "accepted_answers": [
      "Uygulamaya ilişkin kayıt ve örneklerin incelenmesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-reforms-05",
    "note_id": 1401036071,
    "course": "Tarih",
    "topic": "Reform belgeleri ve temsil",
    "accepted_answers": [
      "Farklı reform aşamalarını tek olay gibi göstermeyi önlemesi"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-independence-01",
    "note_id": 3695279483,
    "course": "Tarih",
    "topic": "Millî Mücadele’de örgütlenme ve diplomasi",
    "accepted_answers": [
      "Millî mücadeleyi ortak temsil ve eşgüdüme bağlamaya"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-independence-02",
    "note_id": 3712057102,
    "course": "Tarih",
    "topic": "Millî Mücadele’de örgütlenme ve diplomasi",
    "accepted_answers": [
      "Direniş çalışmalarında birlik ve eşgüdümü artırmayı"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-independence-03",
    "note_id": 3728834721,
    "course": "Tarih",
    "topic": "Millî Mücadele’de örgütlenme ve diplomasi",
    "accepted_answers": [
      "Millî iradeye dayalı karar ve temsil merkezinin oluşmasında"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-independence-04",
    "note_id": 3745612340,
    "course": "Tarih",
    "topic": "Millî Mücadele’de örgütlenme ve diplomasi",
    "accepted_answers": [
      "Belgelerin askerî duruş ve barış düzeni bakımından farklı işlevlerini"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-hi-independence-05",
    "note_id": 3762389959,
    "course": "Tarih",
    "topic": "Millî Mücadele’de örgütlenme ve diplomasi",
    "accepted_answers": [
      "İmza tarihini onay ve yürürlük işlemleriyle karıştırmamak"
    ],
    "answer_language": "tr",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-a1-routines-01",
    "note_id": 188283499,
    "course": "İngilizce",
    "topic": "A1 · Bir günün düzenini anlat",
    "accepted_answers": [
      "waters"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-a1-routines-02",
    "note_id": 205061118,
    "course": "İngilizce",
    "topic": "A1 · Bir günün düzenini anlat",
    "accepted_answers": [
      "Does the library close at six?"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-a1-routines-03",
    "note_id": 221838737,
    "course": "İngilizce",
    "topic": "A1 · Bir günün düzenini anlat",
    "accepted_answers": [
      "don’t"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-a1-routines-04",
    "note_id": 238616356,
    "course": "İngilizce",
    "topic": "A1 · Bir günün düzenini anlat",
    "accepted_answers": [
      "At ten in the morning."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-a1-routines-05",
    "note_id": 255393975,
    "course": "İngilizce",
    "topic": "A1 · Bir günün düzenini anlat",
    "accepted_answers": [
      "Yes, he does."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-a2-quantities-01",
    "note_id": 1783210630,
    "course": "İngilizce",
    "topic": "A2 · Bir etkinliğin ihtiyaç listesini oku",
    "accepted_answers": [
      "many"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-a2-quantities-02",
    "note_id": 1766433011,
    "course": "İngilizce",
    "topic": "A2 · Bir etkinliğin ihtiyaç listesini oku",
    "accepted_answers": [
      "We need some information about the venue."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-a2-quantities-03",
    "note_id": 1749655392,
    "course": "İngilizce",
    "topic": "A2 · Bir etkinliğin ihtiyaç listesini oku",
    "accepted_answers": [
      "Tea."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-a2-quantities-04",
    "note_id": 1867098725,
    "course": "İngilizce",
    "topic": "A2 · Bir etkinliğin ihtiyaç listesini oku",
    "accepted_answers": [
      "any"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-a2-quantities-05",
    "note_id": 1850321106,
    "course": "İngilizce",
    "topic": "A2 · Bir etkinliğin ihtiyaç listesini oku",
    "accepted_answers": [
      "Two people can still book for Friday."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-b1-experience-01",
    "note_id": 4158258903,
    "course": "İngilizce",
    "topic": "B1 · Deneyim ile bitmiş zamanı ayır",
    "accepted_answers": [
      "We attended the exhibition last Saturday."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-b1-experience-02",
    "note_id": 4175036522,
    "course": "İngilizce",
    "topic": "B1 · Deneyim ile bitmiş zamanı ayır",
    "accepted_answers": [
      "since"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-b1-experience-03",
    "note_id": 4191814141,
    "course": "İngilizce",
    "topic": "B1 · Deneyim ile bitmiş zamanı ayır",
    "accepted_answers": [
      "Whether you have that experience at any time before now."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-b1-experience-04",
    "note_id": 4074370808,
    "course": "İngilizce",
    "topic": "B1 · Deneyim ile bitmiş zamanı ayır",
    "accepted_answers": [
      "Sending the application is still unfinished."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-b1-experience-05",
    "note_id": 4091148427,
    "course": "İngilizce",
    "topic": "B1 · Deneyim ile bitmiş zamanı ayır",
    "accepted_answers": [
      "for"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-b2-deduction-01",
    "note_id": 3713726247,
    "course": "İngilizce",
    "topic": "B2 · Kanıttan olasılık çıkar",
    "accepted_answers": [
      "That can’t be our parcel; the tracking record places it abroad."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-b2-deduction-02",
    "note_id": 3730503866,
    "course": "İngilizce",
    "topic": "B2 · Kanıttan olasılık çıkar",
    "accepted_answers": [
      "Someone might be inside, but the lights alone do not prove it."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-b2-deduction-03",
    "note_id": 3747281485,
    "course": "İngilizce",
    "topic": "B2 · Kanıttan olasılık çıkar",
    "accepted_answers": [
      "That must be the replacement filter; its code matches the order."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-b2-deduction-04",
    "note_id": 3629838152,
    "course": "İngilizce",
    "topic": "B2 · Kanıttan olasılık çıkar",
    "accepted_answers": [
      "Entry without supervision is prohibited."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-b2-deduction-05",
    "note_id": 3646615771,
    "course": "İngilizce",
    "topic": "B2 · Kanıttan olasılık çıkar",
    "accepted_answers": [
      "Transport is a possible explanation that still needs checking."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-b2-indirect-01",
    "note_id": 1467782484,
    "course": "İngilizce",
    "topic": "B2 · Bilgi isterken yapı ve ton",
    "accepted_answers": [
      "Could you tell me when the inspection starts?"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-b2-indirect-02",
    "note_id": 1518115341,
    "course": "İngilizce",
    "topic": "B2 · Bilgi isterken yapı ve ton",
    "accepted_answers": [
      "whether"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-b2-indirect-03",
    "note_id": 1501337722,
    "course": "İngilizce",
    "topic": "B2 · Bilgi isterken yapı ve ton",
    "accepted_answers": [
      "Could you let me know when the revised proposal is due?"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-b2-indirect-04",
    "note_id": 1417449627,
    "course": "İngilizce",
    "topic": "B2 · Bilgi isterken yapı ve ton",
    "accepted_answers": [
      "I wonder where the consent forms are."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-b2-indirect-05",
    "note_id": 1400672008,
    "course": "İngilizce",
    "topic": "B2 · Bilgi isterken yapı ve ton",
    "accepted_answers": [
      "The identity of an accessible entrance."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-c1-ellipsis-01",
    "note_id": 4193264863,
    "course": "İngilizce",
    "topic": "C1 · Eksiltme ve gönderimi izle",
    "accepted_answers": [
      "review the appeal today"
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-c1-ellipsis-02",
    "note_id": 4210042482,
    "course": "İngilizce",
    "topic": "C1 · Eksiltme ve gönderimi izle",
    "accepted_answers": [
      "The editor has approved the final wording."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-c1-ellipsis-03",
    "note_id": 4226820101,
    "course": "İngilizce",
    "topic": "C1 · Eksiltme ve gönderimi izle",
    "accepted_answers": [
      "The chair read the recommendation; the secretary, the supporting evidence."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-c1-ellipsis-04",
    "note_id": 4109376768,
    "course": "İngilizce",
    "topic": "C1 · Eksiltme ve gönderimi izle",
    "accepted_answers": [
      "Not to challenge the assumption."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-c1-ellipsis-05",
    "note_id": 4126154387,
    "course": "İngilizce",
    "topic": "C1 · Eksiltme ve gönderimi izle",
    "accepted_answers": [
      "Practical possibility is distinguished from whether repetition is advisable."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-c1-participles-01",
    "note_id": 1534184562,
    "course": "İngilizce",
    "topic": "C1 · Sıkıştırılmış cümlede özne denetimi",
    "accepted_answers": [
      "The technician."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-c1-participles-02",
    "note_id": 1517406943,
    "course": "İngilizce",
    "topic": "C1 · Sıkıştırılmış cümlede özne denetimi",
    "accepted_answers": [
      "Walking into the laboratory, I noticed the warning sign."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-c1-participles-03",
    "note_id": 1500629324,
    "course": "İngilizce",
    "topic": "C1 · Sıkıştırılmış cümlede özne denetimi",
    "accepted_answers": [
      "Submission was completed before the waiting described."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-c1-participles-04",
    "note_id": 1483851705,
    "course": "İngilizce",
    "topic": "C1 · Sıkıştırılmış cümlede özne denetimi",
    "accepted_answers": [
      "The appendix, which was omitted from the print edition, remains available online."
    ],
    "answer_language": "en",
    "answer_policy": {}
  },
  {
    "question_key": "v81-q-en-c1-participles-05",
    "note_id": 1467074086,
    "course": "İngilizce",
    "topic": "C1 · Sıkıştırılmış cümlede özne denetimi",
    "accepted_answers": [
      "Having compared both editions, the researcher recorded the differences."
    ],
    "answer_language": "en",
    "answer_policy": {}
  }
]$v81_questions$::jsonb;
 ldata jsonb:=$v81_lessons$[
  {
    "lesson_id": "tarih-v81-hi-method-v81-q-hi-method-01",
    "test_id": "lesson:tarih-v81-hi-method-v81-q-hi-method-01",
    "course": "Tarih",
    "unit_id": "tarih-v81-hi-method",
    "unit_title": "Kronoloji ve kaynak sorgulama",
    "title": "Kronoloji ve kaynak sorgulama",
    "ordinal": 29,
    "fact_keys": [
      "v81-q-hi-method-01",
      "v81-q-hi-method-02",
      "v81-q-hi-method-03",
      "v81-q-hi-method-04",
      "v81-q-hi-method-05"
    ]
  },
  {
    "lesson_id": "tarih-v81-hi-writing-v81-q-hi-writing-01",
    "test_id": "lesson:tarih-v81-hi-writing-v81-q-hi-writing-01",
    "course": "Tarih",
    "unit_id": "tarih-v81-hi-writing",
    "unit_title": "İlk kentler ve yazılı kayıt",
    "title": "İlk kentler ve yazılı kayıt",
    "ordinal": 30,
    "fact_keys": [
      "v81-q-hi-writing-01",
      "v81-q-hi-writing-02",
      "v81-q-hi-writing-03",
      "v81-q-hi-writing-04",
      "v81-q-hi-writing-05"
    ]
  },
  {
    "lesson_id": "tarih-v81-hi-turkic-v81-q-hi-turkic-01",
    "test_id": "lesson:tarih-v81-hi-turkic-v81-q-hi-turkic-01",
    "course": "Tarih",
    "unit_id": "tarih-v81-hi-turkic",
    "unit_title": "Türk tarihi ve yazıtları okuma",
    "title": "Türk tarihi ve yazıtları okuma",
    "ordinal": 31,
    "fact_keys": [
      "v81-q-hi-turkic-01",
      "v81-q-hi-turkic-02",
      "v81-q-hi-turkic-03",
      "v81-q-hi-turkic-04",
      "v81-q-hi-turkic-05"
    ]
  },
  {
    "lesson_id": "tarih-v81-hi-timar-v81-q-hi-timar-01",
    "test_id": "lesson:tarih-v81-hi-timar-v81-q-hi-timar-01",
    "course": "Tarih",
    "unit_id": "tarih-v81-hi-timar",
    "unit_title": "Osmanlı’da gelir, toprak ve hizmet",
    "title": "Osmanlı’da gelir, toprak ve hizmet",
    "ordinal": 32,
    "fact_keys": [
      "v81-q-hi-timar-01",
      "v81-q-hi-timar-02",
      "v81-q-hi-timar-03",
      "v81-q-hi-timar-04",
      "v81-q-hi-timar-05"
    ]
  },
  {
    "lesson_id": "tarih-v81-hi-reforms-v81-q-hi-reforms-01",
    "test_id": "lesson:tarih-v81-hi-reforms-v81-q-hi-reforms-01",
    "course": "Tarih",
    "unit_id": "tarih-v81-hi-reforms",
    "unit_title": "Reform belgeleri ve temsil",
    "title": "Reform belgeleri ve temsil",
    "ordinal": 33,
    "fact_keys": [
      "v81-q-hi-reforms-01",
      "v81-q-hi-reforms-02",
      "v81-q-hi-reforms-03",
      "v81-q-hi-reforms-04",
      "v81-q-hi-reforms-05"
    ]
  },
  {
    "lesson_id": "tarih-v81-hi-independence-v81-q-hi-independence-01",
    "test_id": "lesson:tarih-v81-hi-independence-v81-q-hi-independence-01",
    "course": "Tarih",
    "unit_id": "tarih-v81-hi-independence",
    "unit_title": "Millî Mücadele’de örgütlenme ve diplomasi",
    "title": "Millî Mücadele’de örgütlenme ve diplomasi",
    "ordinal": 34,
    "fact_keys": [
      "v81-q-hi-independence-01",
      "v81-q-hi-independence-02",
      "v81-q-hi-independence-03",
      "v81-q-hi-independence-04",
      "v81-q-hi-independence-05"
    ]
  },
  {
    "lesson_id": "english-v81-en-a1-routines-l1",
    "test_id": "lesson:english-v81-en-a1-routines-l1",
    "course": "İngilizce",
    "unit_id": "english-v81-en-a1-routines",
    "unit_title": "A1 · Bir günün düzenini anlat",
    "title": "A1 · Bir günün düzenini anlat",
    "ordinal": 63,
    "fact_keys": [
      "v81-q-en-a1-routines-01",
      "v81-q-en-a1-routines-02",
      "v81-q-en-a1-routines-03",
      "v81-q-en-a1-routines-04",
      "v81-q-en-a1-routines-05"
    ]
  },
  {
    "lesson_id": "english-v81-en-a2-quantities-l1",
    "test_id": "lesson:english-v81-en-a2-quantities-l1",
    "course": "İngilizce",
    "unit_id": "english-v81-en-a2-quantities",
    "unit_title": "A2 · Bir etkinliğin ihtiyaç listesini oku",
    "title": "A2 · Bir etkinliğin ihtiyaç listesini oku",
    "ordinal": 64,
    "fact_keys": [
      "v81-q-en-a2-quantities-01",
      "v81-q-en-a2-quantities-02",
      "v81-q-en-a2-quantities-03",
      "v81-q-en-a2-quantities-04",
      "v81-q-en-a2-quantities-05"
    ]
  },
  {
    "lesson_id": "english-v81-en-b1-experience-l1",
    "test_id": "lesson:english-v81-en-b1-experience-l1",
    "course": "İngilizce",
    "unit_id": "english-v81-en-b1-experience",
    "unit_title": "B1 · Deneyim ile bitmiş zamanı ayır",
    "title": "B1 · Deneyim ile bitmiş zamanı ayır",
    "ordinal": 65,
    "fact_keys": [
      "v81-q-en-b1-experience-01",
      "v81-q-en-b1-experience-02",
      "v81-q-en-b1-experience-03",
      "v81-q-en-b1-experience-04",
      "v81-q-en-b1-experience-05"
    ]
  },
  {
    "lesson_id": "english-v81-en-b2-deduction-l1",
    "test_id": "lesson:english-v81-en-b2-deduction-l1",
    "course": "İngilizce",
    "unit_id": "english-v81-en-b2-deduction",
    "unit_title": "B2 · Kanıttan olasılık çıkar",
    "title": "B2 · Kanıttan olasılık çıkar",
    "ordinal": 66,
    "fact_keys": [
      "v81-q-en-b2-deduction-01",
      "v81-q-en-b2-deduction-02",
      "v81-q-en-b2-deduction-03",
      "v81-q-en-b2-deduction-04",
      "v81-q-en-b2-deduction-05"
    ]
  },
  {
    "lesson_id": "english-v81-en-b2-indirect-l1",
    "test_id": "lesson:english-v81-en-b2-indirect-l1",
    "course": "İngilizce",
    "unit_id": "english-v81-en-b2-indirect",
    "unit_title": "B2 · Bilgi isterken yapı ve ton",
    "title": "B2 · Bilgi isterken yapı ve ton",
    "ordinal": 67,
    "fact_keys": [
      "v81-q-en-b2-indirect-01",
      "v81-q-en-b2-indirect-02",
      "v81-q-en-b2-indirect-03",
      "v81-q-en-b2-indirect-04",
      "v81-q-en-b2-indirect-05"
    ]
  },
  {
    "lesson_id": "english-v81-en-c1-ellipsis-l1",
    "test_id": "lesson:english-v81-en-c1-ellipsis-l1",
    "course": "İngilizce",
    "unit_id": "english-v81-en-c1-ellipsis",
    "unit_title": "C1 · Eksiltme ve gönderimi izle",
    "title": "C1 · Eksiltme ve gönderimi izle",
    "ordinal": 68,
    "fact_keys": [
      "v81-q-en-c1-ellipsis-01",
      "v81-q-en-c1-ellipsis-02",
      "v81-q-en-c1-ellipsis-03",
      "v81-q-en-c1-ellipsis-04",
      "v81-q-en-c1-ellipsis-05"
    ]
  },
  {
    "lesson_id": "english-v81-en-c1-participles-l1",
    "test_id": "lesson:english-v81-en-c1-participles-l1",
    "course": "İngilizce",
    "unit_id": "english-v81-en-c1-participles",
    "unit_title": "C1 · Sıkıştırılmış cümlede özne denetimi",
    "title": "C1 · Sıkıştırılmış cümlede özne denetimi",
    "ordinal": 69,
    "fact_keys": [
      "v81-q-en-c1-participles-01",
      "v81-q-en-c1-participles-02",
      "v81-q-en-c1-participles-03",
      "v81-q-en-c1-participles-04",
      "v81-q-en-c1-participles-05"
    ]
  },
  {
    "lesson_id": "turkce-v81-tr-reading-v81-q-tr-reading-01",
    "test_id": "lesson:turkce-v81-tr-reading-v81-q-tr-reading-01",
    "course": "Türkçe",
    "unit_id": "turkce-v81-tr-reading",
    "unit_title": "Kanıtla okuma ve çıkarım",
    "title": "Kanıtla okuma ve çıkarım",
    "ordinal": 1,
    "fact_keys": [
      "v81-q-tr-reading-01",
      "v81-q-tr-reading-02",
      "v81-q-tr-reading-03",
      "v81-q-tr-reading-04",
      "v81-q-tr-reading-05"
    ]
  },
  {
    "lesson_id": "turkce-v81-tr-paragraph-v81-q-tr-paragraph-01",
    "test_id": "lesson:turkce-v81-tr-paragraph-v81-q-tr-paragraph-01",
    "course": "Türkçe",
    "unit_id": "turkce-v81-tr-paragraph",
    "unit_title": "Paragrafta bağ ve akış",
    "title": "Paragrafta bağ ve akış",
    "ordinal": 2,
    "fact_keys": [
      "v81-q-tr-paragraph-01",
      "v81-q-tr-paragraph-02",
      "v81-q-tr-paragraph-03",
      "v81-q-tr-paragraph-04",
      "v81-q-tr-paragraph-05"
    ]
  },
  {
    "lesson_id": "turkce-v81-tr-words-v81-q-tr-words-01",
    "test_id": "lesson:turkce-v81-tr-words-v81-q-tr-words-01",
    "course": "Türkçe",
    "unit_id": "turkce-v81-tr-words",
    "unit_title": "Bağlamda sözcük ve anlatım",
    "title": "Bağlamda sözcük ve anlatım",
    "ordinal": 3,
    "fact_keys": [
      "v81-q-tr-words-01",
      "v81-q-tr-words-02",
      "v81-q-tr-words-03",
      "v81-q-tr-words-04",
      "v81-q-tr-words-05"
    ]
  },
  {
    "lesson_id": "turkce-v81-tr-sentences-v81-q-tr-sentences-01",
    "test_id": "lesson:turkce-v81-tr-sentences-v81-q-tr-sentences-01",
    "course": "Türkçe",
    "unit_id": "turkce-v81-tr-sentences",
    "unit_title": "Cümlede koşul, gerekçe ve amaç",
    "title": "Cümlede koşul, gerekçe ve amaç",
    "ordinal": 4,
    "fact_keys": [
      "v81-q-tr-sentences-01",
      "v81-q-tr-sentences-02",
      "v81-q-tr-sentences-03",
      "v81-q-tr-sentences-04",
      "v81-q-tr-sentences-05"
    ]
  },
  {
    "lesson_id": "turkce-v81-tr-writing-v81-q-tr-writing-01",
    "test_id": "lesson:turkce-v81-tr-writing-v81-q-tr-writing-01",
    "course": "Türkçe",
    "unit_id": "turkce-v81-tr-writing",
    "unit_title": "Yazım ve noktalama kararları",
    "title": "Yazım ve noktalama kararları",
    "ordinal": 5,
    "fact_keys": [
      "v81-q-tr-writing-01",
      "v81-q-tr-writing-02",
      "v81-q-tr-writing-03",
      "v81-q-tr-writing-04",
      "v81-q-tr-writing-05"
    ]
  },
  {
    "lesson_id": "turkce-v81-tr-grammar-v81-q-tr-grammar-01",
    "test_id": "lesson:turkce-v81-tr-grammar-v81-q-tr-grammar-01",
    "course": "Türkçe",
    "unit_id": "turkce-v81-tr-grammar",
    "unit_title": "Cümlede görev ve fiilimsi",
    "title": "Cümlede görev ve fiilimsi",
    "ordinal": 6,
    "fact_keys": [
      "v81-q-tr-grammar-01",
      "v81-q-tr-grammar-02",
      "v81-q-tr-grammar-03",
      "v81-q-tr-grammar-04",
      "v81-q-tr-grammar-05"
    ]
  }
]$v81_lessons$::jsonb;
 tdata jsonb:=$v81_tests$[
  {
    "test_id": "lesson:tarih-v81-hi-method-v81-q-hi-method-01",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tarih-v81-hi-writing-v81-q-hi-writing-01",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tarih-v81-hi-turkic-v81-q-hi-turkic-01",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tarih-v81-hi-timar-v81-q-hi-timar-01",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tarih-v81-hi-reforms-v81-q-hi-reforms-01",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:tarih-v81-hi-independence-v81-q-hi-independence-01",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v81-en-a1-routines-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v81-en-a2-quantities-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v81-en-b1-experience-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v81-en-b2-deduction-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v81-en-b2-indirect-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v81-en-c1-ellipsis-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:english-v81-en-c1-participles-l1",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:turkce-v81-tr-reading-v81-q-tr-reading-01",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:turkce-v81-tr-paragraph-v81-q-tr-paragraph-01",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:turkce-v81-tr-words-v81-q-tr-words-01",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:turkce-v81-tr-sentences-v81-q-tr-sentences-01",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:turkce-v81-tr-writing-v81-q-tr-writing-01",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  },
  {
    "test_id": "lesson:turkce-v81-tr-grammar-v81-q-tr-grammar-01",
    "kind": "lesson",
    "max_points": 100,
    "total": 5
  }
]$v81_tests$::jsonb;
begin
 if exists(select 1 from jsonb_to_recordset(qdata) as x(question_key text,note_id bigint,course text,topic text,accepted_answers jsonb,answer_language text,answer_policy jsonb) join lessogro_private.account_questions q using(question_key) where q.note_id is distinct from x.note_id or q.course is distinct from x.course or q.topic is distinct from x.topic or q.accepted_answers is distinct from x.accepted_answers or q.answer_language is distinct from x.answer_language or q.answer_policy is distinct from x.answer_policy) then raise exception 'V81_QUESTION_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(ldata) as x(lesson_id text,test_id text,course text,unit_id text,unit_title text,title text,ordinal integer,fact_keys jsonb) join lessogro_private.account_lessons l using(lesson_id) where l.test_id is distinct from x.test_id or l.course is distinct from x.course or l.unit_id is distinct from x.unit_id or l.unit_title is distinct from x.unit_title or l.title is distinct from x.title or l.ordinal is distinct from x.ordinal or l.fact_keys is distinct from x.fact_keys) then raise exception 'V81_LESSON_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(tdata) as x(test_id text,kind text,max_points integer,total integer) join public.lessogro_test_catalog t using(test_id) where t.kind is distinct from x.kind or t.max_points is distinct from x.max_points or t.total is distinct from x.total) then raise exception 'V81_TEST_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(qdata) as x(question_key text,note_id bigint) join lessogro_private.account_questions q using(note_id) where q.question_key<>x.question_key) then raise exception 'V81_NOTE_ID_CONFLICT';end if;
 if exists(select 1 from jsonb_to_recordset(ldata) as x(lesson_id text,course text,ordinal integer) join lessogro_private.account_lessons l using(course,ordinal) where l.lesson_id<>x.lesson_id) then raise exception 'V81_LESSON_ORDER_CONFLICT';end if;
 insert into public.lessogro_test_catalog(test_id,kind,max_points,total) select x.test_id,x.kind,x.max_points,x.total from jsonb_to_recordset(tdata) as x(test_id text,kind text,max_points integer,total integer) on conflict(test_id) do nothing;
 insert into lessogro_private.account_questions(question_key,note_id,course,topic,accepted_answers,answer_language,answer_policy) select x.question_key,x.note_id,x.course,x.topic,x.accepted_answers,x.answer_language,x.answer_policy from jsonb_to_recordset(qdata) as x(question_key text,note_id bigint,course text,topic text,accepted_answers jsonb,answer_language text,answer_policy jsonb) on conflict(question_key) do nothing;
 insert into lessogro_private.account_lessons(lesson_id,test_id,course,unit_id,unit_title,title,ordinal,fact_keys) select x.lesson_id,x.test_id,x.course,x.unit_id,x.unit_title,x.title,x.ordinal,x.fact_keys from jsonb_to_recordset(ldata) as x(lesson_id text,test_id text,course text,unit_id text,unit_title text,title text,ordinal integer,fact_keys jsonb) on conflict(lesson_id) do nothing;
end $catalog$;
insert into lessogro_private.account_migrations(version) values('v81-content') on conflict(version) do nothing;
commit;
-- Yalnız sayım; kullanıcı verisi okunmaz:
select (select count(*) from lessogro_private.account_questions where question_key like 'v81-%') as expected_133,
 (select count(*) from lessogro_private.account_lessons where unit_id like '%-v81-%') as expected_19,
 (select count(*) from public.lessogro_test_catalog where test_id like 'lesson:%-v81-%') as expected_19_tests;
