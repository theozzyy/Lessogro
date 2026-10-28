# V98 — 20 saniyelik sunucu adımı (ayrı onayla uygulandı)

28 Ekim 2026. Tam öneri: [V98-DUEL-SURE-TASLAK.sql](V98-DUEL-SURE-TASLAK.sql).
SHA-256: `c735fa30495c3ff73d00c97588aee60aa7e5b3cfc8648645584d3b6e4d5b69bc`.

## Neden yalnız CSS/JS yetmiyor?

Mevcut kaynakta `duel_matches_v85.seconds` varsayılanı ve CHECK'i 15,
`duel_answers_v85.elapsed_ms` sınırı 15.000. `duel_tick_v85` ilk soruyu
15, sonraki soruyu bir saniye hazırlık + 15 saniye olarak açıyor.
`duels_v85` cevabın geçen süresini en fazla 15.000 ms olarak kaydediyor.
İstemcide 20 yazmak son beş saniyedeki cevabı sunucuya kabul ettirmez.
Bu tespit kaynak kodu ve yalıtılmış yerel PostgreSQL testi içindir;
canlı karşılaştırma ve uygulama sonradan aşağıdaki ayrı onayla yapıldı.

## Tam etki

- Yalnız iki mevcut özel tablonun iki CHECK kısıtı genişler:
  `duel_matches_v85.seconds`: 15 veya 20;
  `duel_answers_v85.elapsed_ms`: 0–20.000.
- Yeni maçların `seconds` varsayılanı 20 olur. Mevcut maç satırlarının
  süresi, tarihleri, soru seti veya geçmiş sonuçları güncellenmez.
  Eski 15 saniyelik maçlar kendi süreleriyle tamamlanır.
- Üç mevcut özel fonksiyonun yalnız süre/metadata alanları değiştirilir:
  `duel_tick_v85(uuid)`, `duels_v85(text,uuid,jsonb)` ve
  `duel_match_json_v85(uuid,uuid)`. İlk ikisi kayıtlı maç süresini kullanır;
  sonuncusu iki oyuncuya aynı maç süresini de gösterir.
- **Puan formülü aynen korunur:** doğru 100 + en fazla 20 hız bonusu;
  eski `20-floor(20*elapsed/15000)` ifadesi değişmez. Dolayısıyla yeni
  20 saniyelik maçta son beş saniyedeki doğru cevap 100 temel puan alır,
  hız bonusu almaz. Yanlış/zaman aşımı 0; eşitlik ölçütleri değişmez.
- Eşleşme, davet kodu, soru döngüsü, soru/cevap anahtarı, ücret/iade,
  Sikke/Mürekkep, XP, lig ve normal test geçmişi değiştirilmez.
- Yeni tablo, kolon, indeks, izin, RLS, RPC adı, kimlik doğrulama veya
  Cron eklenmez. Fonksiyonların güvenlik/search_path/EXECUTE ayarları korunur.
- İşlem atomiktir; beklenen kısıt/gövde bulunamazsa tüm işlem geri alınır.
  Aynı dosya ikinci kez kayıt eklemez veya mevcut maçları değiştirmez.

## Yerel kanıt

`verification-v98/database.json`: iki kez uygulama; mevcut tüm satırların
korunması; diğer 63 fonksiyonun hash eşitliği; izinlerin değişmemesi;
15 ve 20 saniyelik maçların ilk/sonraki soruları; iki oyuncuda aynı soru,
seçenek ve son tarih; zaman aşımı; authenticated public RPC ile 17. saniyede
cevap ve aynı istekle tekrarın bir kez kaydedilmesi geçti.

Tarayıcı: sentetik RPC ile gerçek 20 saniye, değişmeyen son tarih, renk,
ses, hareket azaltma ve 320–430 px/landscape kontrolü yapıldı.
Bu, fiziksel cihaz veya canlı iki oyuncu testi değildir.

**Güncel durum:** Tam dosya özelinde açık onay alındı. Hedef Lessogro
`dodrflkwjekldjipgbqd` projesi ve eski iki kısıt/üç gövde salt okunur
karşılaştırıldı. Aynı dosya `20261028131744 / duel_clock_v98` olarak uygulandı.
Migration kaydı SHA-256 onaylı kaynakla birebir eşleşti. İki yeni kısıt ve
20 varsayılanı doğrulandı; üç fonksiyonda yalnız onaylanan metin farkları var.
Diğer 104 fonksiyonun gövde/ACL özetleri ve 50 kayıt grubunun sayı/hash
değerleri aynı kaldı. Canlı kullanıcıyla maç/cevap/ödül denemesi yapılmadı.

Makbuz: `verification-v98/live-database.json`. **Tekrar çalıştırmayın.**
SQL başlığındaki “LOCAL REVIEW DRAFT / NOT APPLIED” yazısı değişmeyen
onaylı kaynağın tarihsel notudur. Yeni canlı SQL ayrı onay gerektirir.
Kaynaklar sonraki kullanıcı isteğiyle GitHub PR #41’e aktarıldı; main/site/Play
dağıtımı yapılmadı. Bu aktarımda Supabase sorgusu/yazması yoktur.
Güncel durum: V98-AKTARIM-DURUMU.md.

Resmî teknik başvuru: [Supabase veritabanı fonksiyonları](https://supabase.com/docs/guides/database/functions).
