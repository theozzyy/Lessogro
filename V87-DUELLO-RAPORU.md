# DersKaydır V87 — Düello güncellemesi

24 Ekim 2026. Kaynak: `DersKaydir-duel-codes-v86/dersreels` çalışma kopyası.
Yerel geliştirme ve doğrulama ardından, ayrı dosya onayıyla V87 SQL canlıya
uygulandı: `20261024194100`. Kaynak ve kanıtlar GitHub PR #30 dalına
aktarıldı. Güncel makbuz `V87-AKTARIM-DURUMU.md` ve `verification-v87/deployment.json`
içindedir. Main birleştirmesi, site dağıtımı ve Play yüklemesi yapılmadı.
Önceki V85/V86 raporlarının dağıtım bilgileri tarihseldir.

## Hazırlananlar

- Düello içinde ders/seviye yanına **Rastgele konular** seçimi eklendi. Varsayılan
  mevcut ders havuzudur. Yeni sunucu yeteneği doğrulanmadan seçenek etkinleşmez;
  mevcut arkadaş ve sıralamalı maçlar kullanılabilir kalır.
- Yerel SQL, iki oyuncunun ortak açık derslerinden beş benzersiz soru seçer;
  önce farklı ünitelerden birer soru seçerek dağılımı genişletir, gerekirse
  aynı ünitelerden kalan sorularla beşe tamamlar. En az iki ortak açık konu
  gerekir. Ders/seviye ve konu seçimi farklı sıralamalı kuyruklar karıştırılmaz.
- Soruların sırası ve konu başlıkları maç başlamadan kalıcı maç kaydına yazılır.
  Oyunculara aynı sorular ve sunucunun aynı seçenek sırası gönderilir. Gelecek
  sorular veya doğru cevaplar başlangıç ekranında gönderilmez.
- Bazı eski `account_questions.topic` değerleri cevap sözcüğü olabildiğinden
  ekranda **mevcut ünite başlıkları** kullanılır. Yeni soru veya seviye etiketi
  üretilmedi; eğitim kayıtları değiştirilmedi.
- Sunucunun `countdown` durumu geldiğinde mevcut Düello sayfası başlangıç
  görünümüne geçer: iki gerçek kullanıcı adı, mevcut harf avatarları, ders,
  seviye, seçilen konu başlıkları, 5 soru bilgisi ve 3–2–1. Sayaç `startsAt`
  üzerinden gösterilir; ilk soruyu yalnız sunucunun `active` yanıtı açar.
- Mevcut kılıç/çekiç SVG/CSS sunumu ve ses kanalı korundu. Ekran değişimi
  yeni sayfa, modal veya yeni alt sekme oluşturmaz. Gizli ekranda duraklama,
  hareket azaltma ve efekt tercihi korunur. Ses motoru kullanıcı etkileşimiyle
  açılmadan ses başlatılmaz; mevcut olay makbuzları yinelenen sesleri önler.
- Düello başlığında Öğren'in aynı cüzdan/Mürekkep kaynağını okuyan kompakt
  kapsül gösterilir. Hesap önbelleği yoksa `—` görünür. Yeni bir bakiye veya
  Mürekkep hesabı oluşturulmaz. Kapsül mevcut Öğren kaynak seçeneklerine gider;
  devam eden maçtan çıkışın eski onay akışı korunur.
- Ödüllü reklam sağlayıcısı, reklam birimi ve güvenilir sunucu ödül doğrulaması
  bulunmadı. Kullanıcı **“Henüz yok; reklam kapalı kalsın”** dedi. Düello'daki
  bilgi eylemi kullanılamaz durumunu açıklar; reklam isteği, sahte izleme
  göstergesi, zamanlayıcıya bağlı ödül veya Sikke yazımı yapmaz. AdSense
  akış reklamı ödüllü reklama dönüştürülmedi.

## Korunan kurallar

Arkadaş maçı ücretsiz; sıralamalı maç oyuncu başına 10 Sikke ve ancak iki onayda
kesilir. Kuyruk bedelsizdir. Başlamadan vazgeçme/teknik iptal iadesi ve mevcut
hükmen sonuç kuralları korunur. Kazanana giriş bedelleri aktarılmaz.

Maç 5 soru × 15 saniye; doğru cevap 100 + sunucu hızından en fazla 20 puandır.
Tamamlanan maç XP'si 10/3/5, günlük en fazla üç maçtır. Normal test, lig,
ders ilerlemesi, +3/+2 test XP'si, görevler, rozetler ve Mürekkep ekonomisi
değiştirilmedi. Mevcut gönderi oluşturma Ayarlar'dadır; alt menü sırası aynıdır.
Akış aç/kapat davranışına ve sabit eylemlerine dokunulmadı.

## Doğrulama

| Kontrol | Sonuç / kanıt |
| --- | --- |
| Yerel PostgreSQL/PGlite | Başarılı: `verification-v87/local-database.json` |
| Aynı beş soru/sıra/seçenek/zaman | İki sentetik oyuncuyla doğrulandı |
| Erişim ve seviye | Ortak açık havuz, B2/C1 ayrımı, konu modu ayrımı; tek açık konu reddedilir |
| Tekilleştirme | Aynı davet isteği aynı maçı döndürür; aynı cevap isteği ikinci puanı üretmez |
| Ücret ve iade | İki onaydan önce kesinti yok; iki onayda 10'ar; teknik iptal iadesi tek sefer |
| XP ve önceki sistemler | Eski V81–V86 yerel regresyonları geçti; `verification-v87/legacy-regression.json` |
| Güvenlik | Anonim RPC yok; doğrudan maç/cevap/picker erişimi yok; eski özel girişten atlama kapalı |
| Değişen SQL gövdeleri | İki özel fonksiyon + public yönlendirme; yerel diğer 48 mevcut gövde aynı |
| Sunucu sürüm farklılığı | Beklenmeyen gövde varsa migration ilk adımda durur; idempotent yeniden kontrol edildi |
| İstemci ve SFX | Gerçek bileşen fonksiyonları Node VM'de; `presentation.json`, `sfx.json` |
| Tarayıcı yerleşimi | Edge 156 başsız: 120 sentetik kontrol; `browser-layout.json` |
| Telefon genişlikleri | 320/360/390/430 px, yükseklik 760 px; koyu/açık tema ve %200 kök metin boyutu |
| Yerleşim sonucu | Yatay taşma ve iç metin kaydırıcısı yok; alt menü sayfanın dışında görünür |
| Başlangıç ekranı | Normal metinde tek görünüm alanına sığar; büyütülmüş metinde mevcut dış Düello sayfası kayar, içerik kesilmez |
| Hareket azaltma | Tarayıcının gerçek medya tercihiyle bekleme animasyonları `none` |
| Üretim web/native varlık derlemesi | `node tools/prepare-native.cjs` başarılı; uygulama + Supabase SDK pakette, web reklam betiği yok |

Tarayıcı testleri gerçek bileşen/CSS ile **sentetik kayıtlar** kullanır; ağ
erişimi CSP ile kapalıdır. İlk in-app önizleme loopback'e ulaşamadı; ardından
ayrı boş profilde ağsız yerel HTML ile ölçüldü. Sentetik ekran görüntüsü
`verification-v87/mobile-start-preview.png` içindedir; gerçek kullanıcı verisi değildir.

Fiziksel Android, işitilerek ses kontrolü, iki gerçek hesapla canlı eşzamanlı
maç ve üretim Cron/yoğunluk testi yapılmadı. Başsız tarayıcı bu kontrollerin
yerine geçmez. Yeni AAB bu görevin çıktısı değildir.

## Dosyalar ve bekleyen adım

- `duels.js`, `duels.css`: konu seçimi, başlangıç sunumu, bakiye kapsülü ve
  kapalı reklam bilgilendirmesi.
- `cloze.js`: mevcut cüzdan/Mürekkep için yalnız okuyan `StudyResources` arayüzü;
  normal test kodu ve ekonomi işlemleri aynı.
- `sw.js`: V87 uygulama kabuğu önbellek anahtarı.
- `tools/duel-topics-v87.sql`, `tools/build-duel-topics-v87.cjs` ve yeni migration:
  sunucudaki ortak konu seçimi ve sınırlı sunum metadatası.
- `tools/check-duel-presentation-v87.cjs`, `tools/check-duel-sfx-v87.cjs`:
  ek bağımlılık gerektirmeyen Node kontrolleri.
- `verification-v87/`, `V87-SQL-INCELEME.md`, `V87-DEGISEN-DOSYALAR.json`, `AGENTS.md`:
  kanıtlar, tam SQL, değişiklik listesi ve kalıcı proje yönergeleri.

**Canlı SQL aktarımı tamamlandı:** V87, `20261024194100` kaydıyla kuruldu.
Tam kaynak `V87-SQL-INCELEME.md` içindedir ve canlı kayıttaki SQL ile aynıdır.
Mevcut 89 diğer fonksiyon ve kayıt sayıları korundu; yeni alanlar ve izinler
canlıdan doğrulandı. Mevcut güvenlik danışmanı grupları/sayıları değişmedi.
Önceki hazırlık notlarındaki “uygulanmadı” durumu bu makbuzla güncellenmiştir.
Eski migration'lar yeniden çalıştırılmaz. Gerçek hesaplarla maç testi,
main birleştirmesi ve frontend dağıtımı bu aktarımda yapılmadı.
