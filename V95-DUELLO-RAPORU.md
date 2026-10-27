# V95 — Düello soru döngüsü / B1 ayrı havuz

27 Ekim 2026. Yerel geliştirme, testler ve **V95 canlı Supabase kurulumu tamamlandı**.
Dosyaya özel kullanıcı onayıyla kaynak ve migration geçmişi aynı atomik işlemde
kuruldu; canlı kayıt ve kaynak hash'i sonradan salt okunur doğrulandı.
Kaynaklar sonraki kullanıcı isteğiyle [GitHub PR #38](https://github.com/theozzyy/Lessogro/pull/38)
ile aktarıldı. Main birleştirmesi veya site/Play dağıtımı yapılmadı. Önceki V94
kurulumları tekrar çalıştırılmadı. Güncel aktarım makbuzu V95-AKTARIM-DURUMU.md içindedir.

## Kök neden ve başlangıç kanıtı

Lessogro (`dodrflkwjekldjipgbqd`) salt okunur incelemede aktif/sağlıklıydı.
Güncel main V94 PR #37'yi içeriyordu. B1'in iki konusu 30'ar karma soruya
sahipti; “Mesajları oku, bağlama göre yaz” yalnız öğrenme dersinin beş sorusuydu.
`duel_pool_v93` açık derslerin `fact_keys` listesini ek düello sorularıyla
birleştiriyordu. V94 seçicisi yalnız iki oyuncunun son üç maçını dışlıyordu;
havuzun geri kalanını tüketmeden daha eski sorulara geri dönebiliyordu.

## Canlıda doğrulanan B1 havuzu

| Konu | Önce (öğrenme + düello) | Yeni özgün soru | Ayrı düello kaydı | Farklı seçim ailesi |
|---|---:|---:|---:|---:|
| B1 · Deneyim ile bitmiş zamanı ayır | 30 | 8 | 33 | 30 |
| B1 cümle bağlantıları | 30 | 10 | 30 | 30 |
| Mesajları oku, bağlama göre yaz | 5 | 30 | 30 | 30 |

48 yeni özgün soru eklendi ve canlıdan doğrulandı. B1'de toplam kayıt 65 → 113; bunun 20 eski
öğrenme sorusu düello seçimine artık katılmaz, silinmez. Ayrı düello havuzu
93 kayıt / 90 ayrı seçim ailesidir. Dört eski bitmiş-geçmiş-zaman varyasyonu
aynı aile sayılır; metni, cevabı, kimliği ve geçmiş maçı korunur. Tüm İngilizce
düello kayıtları canlıda 530 → 578 oldu.

Yeni dağılım: 17 dil bilgisi, 15 okuma, 11 kelime, 3 etkileşim, 1 kullanım,
1 anlam ilişkisi. Her soru mevcut dört seçenekli biçimde tek doğru cevap ve
Türkçe açıklama taşır. Mevcut öğrenme derslerine yeni soru/kimlik eklenmez.
Sorular aynı açık dersin erişim koşulunu miras alır; B1 ile başka düzey karışmaz.

## Kalıcı seçim

Her erişilebilir ortak ders/seviye/tek konu havuzunda çiftin hiç görmediği
aileler önceliklidir. Bunların içinde iki oyuncunun da önceki rakiplerinde
görmediği sorular seçilir. Çift havuzu tükenince en az kullanılan, sonra en
uzun süredir görülmeyen soru gelir. Böylece 30 ailelik bir konuda aynı çift
altı maçta 30 farklı soru görür; yedinci maç ilk maçın en eski beşine döner.
Havuzda daha az yeni soru kalırsa yeni soruların yanında eski/en az kullanılan
sorular tamamlar; mevcut onay ekranında tekrar uyarısı gösterilir.

Seçilen beş kimlik ve sıra mevcut maç kaydındadır. İstemci seçmez/değiştiremez.
Kullanım yalnız sunucu soru aşamasını açınca ve maç/soru makbuzuyla bir kez
yazılır. Bekleme, seçim veya başlamadan iptal tüketmez; kısmi maç yalnız
açılan soruları tüketir. Teknik iptalde görülmüş soruların kaydı tutulur ama
bu kayıt ücret/ödül yazmaz. Yeni açılan/eklenen sorular döngüye katılır.

## Kaynak ve yazım

Soru/örnek/seçenekler bağımsız yazıldı; kitap, MEB, sınav veya soru bankasından
alınmadı. CEFR eşleştirmesi pedagojik değerlendirmedir, sertifika değildir.
Eski 530 İngilizce kayıtla tam kök ve token-Jaccard ≥0,55 yakınlık kontrolü
yeni sorularda eşleşme bulmadı. Bu tarama evrensel anlamsal/telif garantisi
değildir. İkinci editoryal geçişte seçenek/anahtar/açıklama ve doğal dil kontrolü
yapıldı; B2 olabilen iki taslak kullanım çıkarıldı, belirsiz yönerge daraltıldı.

- [Council of Europe · CEFR Companion Volume](https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-companion-volume-and-its-language-versions)
- [British Council · Present perfect](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/present-perfect)
- [British Council · B1 reading](https://learnenglish.britishcouncil.org/skills/reading/b1-reading)
- [British Council · Defining relative clauses](https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/relative-clauses-defining-relative-clauses)
- [Cambridge · Conjunctions](https://dictionary.cambridge.org/grammar/british-grammar/conjunctions)
- [Cambridge · B1 vocabulary scope, August 2025](https://www.cambridgeenglish.org/Images/506887-b1-preliminary-vocabulary-list.pdf)

Kaynaklar dil/düzey doğrulaması içindir; örnek veya alıştırma kopyalanmadı.
Cambridge bazı doğrudan istekleri 403 döndürdü; resmi arama dizini metinleri
ve erişilebilir 2025 kelime listesi kullanıldı. Dosya başına kaynak/gerekçe
tools/duel-b1-questions-v95.json ve duel-question-sources-v95.json içindedir.
Yeni görsel veya üçüncü taraf medya yoktur.

## Doğrulama ve korunanlar

- Mevcut PGlite/PostgreSQL düzeneğinde gerçek özel/public RPC gövdeleriyle
  üç konunun her birinde altı maç/30 aile, yedincide en eski beş doğrulandı.
- Ters oyuncu sırası, iki oyuncunun farklı rakiplerdeki ortak geçmişi,
  kısmi gösterim, aynı makbuz, başlamayan iptal, maç temizliği sonrası özet,
  tekrar migration ve çakışmada atomik geri alma geçti.
- Aynı beş kimlik/seçenek/sıra ve eşit 15 saniyelik başlangıç/bitiş;
  istemcinin sahte kimliklerinin yok sayılması ve yinelenen cevabın tek
  sayılması gerçek RPC üzerinden doğrulandı. Ücret iki kabulde 10'ar Sikke;
  normal öğrenme geçmişi aynı. Diğer 59 yerel eski fonksiyon gövdesi aynı.
- Önceki 3/5, başarısız testten sonra devam, 30 → +70 = 100 puan tavanı,
  yinelenen ödül 0, +3/+2 XP, görevler, arkadaş/kod, iade ve maç XP testleri geçti.
- Yeni özel tablolarda RLS/doğrudan erişim yasağı ve yardımcı ACL'leri doğrulandı.
  Hesap silmede kullanım özeti FK ile temizlendi. Yerelde B1 seçimi
  [760, 750, 721, 768, 756] ms; 10.000 sentetik kullanım özetiyle 883 ms.
  Bu süreler canlı hizmet garantisi değildir.
- Üretim varlık derlemesi geçti. Native index SHA-256 önceki sürümle aynı:
  `1061c3aad8a74fc91e0744102fd769de6f2750518bc60381060dd0431f950ecd`.
  Yeni soru/cevap/migration girdileri Vercel/native/SW paketlerine alınmaz.
- Fiziksel Android, iki gerçek oyuncu, üretim eşzamanlılık/yük veya bağımsız
  insan dil/telif denetimi yapılmadı. İstemci arayüz kodları birebir korundu;
  yeni görsel test yapılmış gibi gösterilmez.

Kanıtlar verification-v95/ içindedir. Sözleşme DUEL-QUESTION-CYCLE-CONTRACT.md.

## Canlı kurulum ve koruma kanıtı

Tam dosya: `supabase/migrations/20261027113133_duel_question_cycle_v95.sql` (SHA-256 `d5038320876e6d77da9ded0751374a61ea9db32f72d32f4c74f092b895113c24`).
Migration geçmişi: `20261027113133 / duel_question_cycle_v95`; tek kayıt,
kayıttaki kaynak SHA-256 onaylı dosyayla aynıdır. Kaynak SQL'in eski taslak
başlığı, onaylı dosyanın baytlarını korumak için değiştirilmedi; güncel durum bu
rapor ve verification-v95/live-database.json içindedir. V95'i tekrar uygulamayın.

Bağlı yazma araçlarının requestState hatası sonrasında kullanıcı panelde giriş
yaptı. Aynı onaylı komutlar ve geçmiş kaydı dashboard SQL editöründe atomik
kuruldu. İlk hash koruması tarayıcı satır sonu dönüşümünü yakalayıp yazmadan
durdurdu. Yalnız kurulum zarfında CRLF→LF normalizasyonu yapıldı; kaynak komutlar
değişmedi. Düzeltilmiş zarf yerelde tekrar ve tam geri alma testlerinden geçti.

Son canlı kontrol: üç mevcut soru tablosunda 48'er yeni eşleşen kayıt, belirsiz/
geçersiz cevap 0; 93 ayrı B1 düello kaydı / 90 seçim ailesi. Mevcut açılmış
maçlardan 50 küçük kullanım özeti ve 72 tekilleştirme makbuzu dolduruldu.
İki yeni özel tabloda RLS açık; anon/authenticated doğrudan erişimi ve üç yeni
yardımcıyı çalıştırma hakkı yok. Yetkili mevcut public RPC girişi korunuyor.

12 korunan kayıt grubunun sayı/hash karşılaştırması aynı kaldı: hesap, ders,
test geçmişi, maç/cevap, cüzdan, XP, lig ve eski soru kayıtları. Eski kapsam hash'i
yalnız onaylı dört tekrar-aile metadata alanı çıkarılarak karşılaştırıldı.
104 mevcut fonksiyonun yalnız onaylı dördü değişti; diğer 100 gövde aynı.
Üç yeni invoker yardımcı eklendi. Salt okunur canlı seçici B1'de beş farklı aile,
aynı tek konu ve öğrenme testi anahtarı içermeyen bir set döndürdü. Bu kontrolde
maç oluşturulmadı, cevap gönderilmedi, Sikke/XP/ilerleme yazılmadı.

Kalıcı özet 90 günlük ayrıntılı maç temizliğinden sonra korunur; hesap silmede
silinir. Önceden temizlenmiş maçlardan geçmiş üretilemez. İki gerçek oyuncu ve
fiziksel Android testi yapılmadı; yerel RPC testleri bunların yerine sunulmaz.
Makbuzlar: verification-v95/live-database.json, deployment.json ve direct-install.json.
