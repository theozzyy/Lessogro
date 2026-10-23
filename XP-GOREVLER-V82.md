# V82 — XP, seviye ve Görevler

## Güncel durum — 24 Ekim 2026

Kullanıcı onayıyla V81 ve V82, başarılı yalıtılmış yerel kontrollerden sonra
Lessogro `dodrflkwjekldjipgbqd` projesine uygulandı. Canlı sayımlar 133 yeni
anahtar, 19 yeni ders/test; Türkçe 6, Tarih 34, İngilizce 69'dur. V82'nin altı
RLS korumalı tablosu, altı fonksiyonu, 18 görev şablonu ve 1.831 gönderi
anahtarı doğrulandı. Eski içerik, hesap, ilerleme ve bakiye hash'leri aynı kaldı.

Kontroller: `verification-v82/local-database.json`, `local-model.json` ve
`live-sql.json`. Başarısızlık→başarı XP'si, tekrarlar, Sikke tekilleştirmesi,
gerçek kapanmış dönem ödülleri, hesap ayrımı, RLS/EXECUTE ve 30→100 puan
tavanı yerel sentetik kayıtlarla doğrulandı. Gerçek kullanıcı adına ödül RPC'si
çağrılmadı; telefon görünümü/gerçek cihaz uçtan uca kontrolü hâlâ yapılmadı.
Dağıtım veya PR birleştirme yapılmadı.

**Aşağıdaki “uygulanmadı/bekliyor/test çalıştırılmadı” ifadeleri ilk yerel
teslimin tarihsel kaydıdır; güncel SQL durumu yukarıdaki makbuzlardadır.**

## İlk yerel teslim notları

Bu sürüm yerel kaynak değişikliğidir. Canlı SQL uygulanmadı, dağıtım yapılmadı.
Görsel üretilmedi; referanslardaki sayılar ve kullanıcılar kopyalanmadı.

## Ekranlar

- Ortak alt menü: **Ana sayfa / Ekle / Görevler / Öğren / Profil**.
  Ekle'nin mevcut stüdyo işlevi aynıdır. Görevler kendi `.page` öğesidir.
- Profilde kompakt seviye, gerçek toplam XP, ince ilerleme çubuğu ve kalan XP.
  XP açıklaması küçük bir bilgi açılımındadır. Mevcut ilerleme ve 16 rozetin
  küçük şeridi, ayrıntıları, kazanım koşulları ve tarihleri değiştirilmedi.
- Görevler: yalnız seçili Günlük veya Haftalık liste; en fazla üç kart.
  Günlük üç görev tamamlanınca +5 XP bonusu. Ödüller otomatik işlenir;
  Başla/Devam mevcut gerçek ders/test başlatıcısına veya ana akışa gider.
- “Gönderi” ifadesi görevlerde ve seri açıklamasında kullanılır. İçerik
  kimlikleri ve backend alan adları yeniden adlandırılmadı.

## XP ve seviye

- Farklı bir beş soruluk testi ilk tam bitiriş: **+3 XP**. Başarısızlık da
  tam bitiriş sayılır. Yarım test ve ücretsiz alıştırma sayılmaz.
- Aynı testi ilk kez en az üç doğruyla geçiş: **+2 XP**. Önce başarısız
  olup sonra geçen kullanıcı bonusu geçişinde kazanır.
- Tekrarlar, farklı istek kimliğiyle aynı test ve sayfa yenileme temel XP'yi
  çoğaltmaz. Tamamlama ve ilk başarı ayrı doğal anahtarlardır.
- n → n+1: `50 + 25 × (n−1)` XP. n. seviyenin toplam eşiği:
  `25 × (n−1) × (n+2) / 2`. İlk eşikler: 0, 50, 125, 225, 350, 500, 675.
- XP test/lig puanı veya Sikke değildir. Görevin **Sikke** ödülü açıkça ayrı
  gösterilir; bu ödül mevcut cüzdana tek sefer eklenir.
- Eski doğrulanmış tam test makbuzları ilk eşitlemede tekilleştirilerek temel
  XP'ye katılır. Kanıtsız eski toplamlar veya yalnız “completed” işareti XP
  kanıtı sayılmaz. Mevcut ilerleme/puan değerleri değiştirilmez.

## Görev havuzu ve dönemler

Yazım kaydı `quest-rules-v82.json`: **15 günlük şablon** (4 ders, 5 test,
6 gönderi/hızlı soru) ve **3 haftalık şablon**. `quest-rules-v82.js` bu kayıttan
yerel kullanım için üretilir; tek başına bulut ödül yetkisi yoktur.

- Günlük: dönüşümlü günün dersi + bir test görevi + bir gönderi/hızlı soru
  görevi. Ders Türkçe/Tarih/İngilizce/Matematik arasında kullanıcı/tarih
  temelli döner; bir önceki günün dersi yeniden seçilmez. Gerçekten açık bir
  test bulunmayan branş atanmıyor. Yerine farklı bir erişilebilir akış görevi
  seçilerek üç farklı görev korunuyor. Kilitli ders uydurulmuyor.
- İlk atama dönem kaydına yazılır. Aynı kullanıcı/günde yenilemek seçimi
  değiştirmez. Atanmış testler gün içinde kilit açılmasına göre yeniden seçilmez.
- Günlük sınır hesap saat dilimindeki gece yarısıdır. Misafir tarayıcının
  yerel saat dilimini kullanır. Haftalık sınır mevcut ligin **pazartesi,
  Europe/Istanbul** takvimidir; ayrı gün sayacı kullanıcı yerel gününü sayar.
- Haftalık: 7 farklı testi geç +25 XP; 5 ayrı günde test bitir +20 XP;
  3 farklı dersten test geç +25 XP. Aynı test tekrarları farklı test değildir.
- Gönderi sayacı kalıcı `contentKey` ile ilerler. Tekrarlanan görüntüleme ve
  aynı gönderinin yeni render UID'si yeni gönderi sayılmaz. Ders/soru
  metinleri, görseli, daha fazla/az okuma ve sağ eylem rayı değiştirilmedi.

## Kalıcılık ve ödül güvenliği

**Bulut:** `lessogro_quests_v82` sadece oturumun `auth.uid()` kimliğini kullanır.
İstemci ödül miktarı, görev tanımı, başarı veya lig sırası göndermez. Tam test
kaynağı özel doğrulanmış `account_history` + `account_applied_tests` + katalogdur.
Hızlı soru sayımı yalnız `quick_history.correct` değerine güvenmez; ayrı,
doğrulanmış `leaderboard_rounds` hızlı soru makbuzu da gerekir. Mevcut şemada
bu makbuz `score_mode='quick'`, `attempt_points=10`, `total=null` taşır; ders
testleriyle karıştırılmaz.

Görev XP/Sikke defteri `(owner_id,event_key)`, atamalar `(owner_id,period_id)`,
gönderi sinyalleri `(owner_id,day,post_key)` ile tekilleşir. UID advisory kilidi
ve hesap satır kilidi mevcut cüzdan kilit sırasıyla aynıdır. Sikke ekleme ve
makbuz aynı SQL transaction'ındadır. İstemci sonrasında normal hesap snapshot'ını
yeniden okur; ekrandaki bir sayıyla cüzdanı yazmaz.

Gönderi “incelendi” sinyali mevcut görünür kart seçiminden gelir; insanın
okuduğunu sunucunun kanıtladığı iddia edilmez. Sunucu kayıtlı 1.831 gönderi
anahtarını, süre sınırını ve tekilleştirmeyi denetler. Çevrimdışı sinyaller
UID altında en fazla 128 bekleyen kayıtla tutulur, en fazla 7 gün içinde
işlenir. Eski makbuzlar yeni güne taşınarak tekrar ödül oluşturmaz.

**Misafir:** test kaynağı mevcut `DersKaydir_LearningLedger_v1::<hesap>`;
görev seçimi, etkinlik ve XP makbuzları `DersKaydir_QuestLocal_v82::<hesap>`.
Yerel görev kilidi ve kalıcı depolama gerekir. Sikke mevcut `changeWallet`
işleminde, mevcut cüzdan kilidiyle ve silinmeyen `questRewardsV82` makbuzlarıyla
bir kez eklenir. Genel bir bakiye artırma API'si eklenmez. Bulut modu bu yolu
kullanmaz, misafir kayıtlarını buluta ödül kanıtı olarak aktarmaz. Tarayıcı
kayıtları kullanıcı tarafından değiştirilebildiği için sunucu kanıtı sayılmaz.

## Lig XP'si

Salt okunur canlı şema incelemesi gerçek haftalık ve takvim aylık dönemler
buldu. Görünümdeki Genel/Sezon'u varsayımla aylık saymak yerine mevcut
`kind='monthly'` ve ay başı/sonu sınırları kontrol edilir.

- Haftalık kesin sıralama 1/2/3/4–10: +50/+30/+20/+10 XP.
- Derece ödülü almayan, en az 3 farklı tam testli lig katılımcısı: +5 XP.
- Gerçek takvim aylık dönem 1/2/3/4–10: +100/+70/+50/+25 XP.
- Derece ödülü almayan, en az 10 farklı tam testli aylık katılımcı: +10 XP.
- Sadece sunucuda `finalized_at` bulunan dönem işlenir. Yeni özellikten önce
  kapanmış dönemler için geriye dönük lig ödülü yoktur. Aynı dönem için derece
  ve katılım ödülü birlikte verilmez. İşleme sonraki hesap/görev eşitlemesinde
  yapılır. Eski finalizasyon, lig puanları, Sikke ve çerçeve ödülleri aynıdır.
- Misafir için doğrulanmış dönem sırası uydurulmaz; bu ödüller bulut gerektirir.

## Sunucu adımı ve doğrulama sınırları

`supabase/migrations/20261023204344_quests_xp_v82.sql` **uygulanmadı**.
Tam etki ve inceleme sırası `V82-SQL-INCELEME.md` içindedir. Kurulum yokken
bulut ekranı bekleme durumunu gösterir, ödül verilmiş gibi davranmaz.

Canlı katalogdaki son salt okunur sayım: Türkçe 0, Tarih 28, İngilizce 62,
Matematik 190. V81'in yeni içerik migration'ı ayrıca beklediği için Türkçe
bulut görevi henüz atanamaz; bu görevde V81 veya V82 SQL çalıştırılmadı.
Yerel kaynakta V81 içerikleri bulunduğundan misafirin Türkçe testleri mevcuttur.

Yerel JavaScript sözdizimi ve mevcut `tools/prepare-native.cjs` uygulama varlık
derlemesi kontrol edildi. Yeni test çerçevesi veya davranış testi eklenmedi,
SQL yerel/canlı veritabanında çalıştırılmadı. Tarayıcı önizleme aracı yerel
127.0.0.1 adresine erişemedi; 320–430 px ekranlar ve fiziksel Android davranışı
görsel olarak doğrulanmış değildir. Güvenli staging üzerinde görev/ödül,
tekrar/yenileme, gün/hafta sınırı, çoklu sekme ve hesap geçişi kabul kontrolleri
canlı uygulamadan önce yapılmalıdır. Canlıda tamamlandı iddiası yoktur.
