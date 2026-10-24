# V86 — Davet kodu, bekleme hareketi ve ses

24 Ekim 2026. Mevcut V85 düello sistemi üzerine dar kapsamlı güncelleme.
**GitHub aktarımı PR #29 ile tamamlandı. V86 SQL ve migration kaydı, alternatif
atomik yürütme yöntemi için ayrı açık kullanıcı onayıyla canlıya uygulandı.**
Canlı sürüm `20261024144316_duel_invite_codes_v86`; kanıt
`verification-v86/deployment.json`. Main birleştirmesi ve frontend/site dağıtımı
yapılmadı. Önceki yerel taslak/başarısız çağrı notları kurulum öncesi durumu anlatır.

## Davet ve oda

- “Davet kodu oluştur”, ekranda kod/kalan süre ve “Kodu kopyala” gösterir.
  Arkadaş maçı için URL, paylaşım bağlantısı veya deep link üretilmez/alınmaz.
- Sunucu kodu 12 karakterdir; 4–4–4 olarak gösterilir. 32 sembollü alfabede
  I/O/0/1 yoktur. UUID v4'ün sürüm/varyant dışındaki 12 rastgele baytından
  tarafsız 32'lik seçimle 60 bit rastgelelik kullanılır. İstemci kod üretmez.
- Kod aynı davet kaydının oda UUID'sine ve sahibine bağlıdır. Yeni oda/maç
  sistemi kurulmaz: rakip katılana kadar davet boş bekleme odasıdır. Kabulde
  mevcut V85 maç oluşturucusu aynı 5 soruluk özel maçı oluşturur.
- Kodun süresi 10 dakika; tek başarılı katılım. Oda dolduktan/maç başladıktan
  sonra yeni bir katılım mümkün değildir. Aynı değişmez işlem UUID'sinin ağ
  nedeniyle tekrarı aynı sonucu döndürür, ikinci maç oluşturmaz.
- Yalnız kabul edilmiş, engellenmemiş arkadaş katılır. Hedefli arkadaş daveti
  varsa yalnız o arkadaş kullanabilir. Kendi odana katılamazsın. Kod yalnız
  sahibine gösterilir; katılan oyuncunun yanıtında kod bulunmaz.
- Giriş büyük harfe çevrilir; boşluk ve tireler temizlenir. Geçersiz/süresi
  dolmuş/kullanılmış/yenilenmiş kod, dolu oda ve başlamış maç ayrı mesajlardır.
- Yeni kod oluşturmak önceki kullanılmamış kodlarını geçersiz kılar; düğmenin
  yanında ve başarı mesajında açıklanır. Önceki bağlantı biçimi V86'dan sonra
  kullanılamaz; eski kayıtlar topluca silinmez veya yeniden yazılmaz.
- Hatalı tahminler dahil 5 deneme/dakika ve 30 deneme/saat. Başarısız tahmin,
  sayaç yazımını geri alan SQL exception'ı yerine doğrulanmış hata kodu döndürür.
  Kota üstünde sınırsız işlem makbuzu oluşturulmaz. Eski sayaçlar sonraki kod
  işlemlerinde bir günden eskiyse temizlenir; yeni Cron eklenmez.

## Bekleme ve ses

1. Sunucunun boş odasında altın kılıç yuvasına yerleşir. Boş rakip yuvasında
   hafif nabız ve “Rakip bekleniyor” vardır.
2. Sunucudan doğrulanmış arkadaş maçı oluşunca sağdaki çekiç kısa hareket
   iziyle yerleşir; “Rakip katıldı!” gösterilir.
3. İki gerçek onaydan sonra mevcut countdown durumunda iki simge biraz
   yaklaşır, küçük ışık halkası görünür; aynı sunucu zamanlı 3–2–1 ve maç sürer.

Kılıç sunucunun `hostId`, çekiç `guestId` kullanıcısıdır. İsimler gerçek durum
yanıtından gelir. SVG'ler uygulama kodunda sıfırdan çizildi; storyboard varlık
olarak kullanılmadı, harici görsel/ses/CDN veya üretilmiş raster eklenmedi.
Ekran dışı/gizli sayfada hareket durur. `prefers-reduced-motion` animasyonları
kapatır, metinler ve statik simgeler aynı durumu anlatır. Yeniden render aynı
oda/aşama düğümünü korur; animasyon ağ yoklamasında baştan oynamaz.

Yeni metalik katılım, yumuşak temas, üç geri sayım ve tek başlangıç efekti
mevcut `FocusAudio`/`LessogroAudio.sfx` kanalında düşük genlikli sentezlenir.
Yeni AudioContext/müzik motoru yoktur. `StudyPreferences.effects` kapalıysa
sessizdir. Doğru/yanlış için mevcut `ok`/`bad` efektleri kullanılır; sonuçlar
ancak sunucunun cevapları açtığı aşamada, olay başına bir kez çalar. Olay
anahtarları mevcut cihaz depolamasında hesap başına tutulur. Yenileme, tekrar
yanıt ve sesi sonradan açmak eski sesleri yeniden oynatmaz.

## Uygulanan V86 migration

`supabase/migrations/20261024144316_duel_invite_codes_v86.sql`:

- Mevcut `duel_invites_v85` tablosuna nullable kısa kod alanı, biçim kontrolü
  ve benzersiz indeks ekler; eski satırları güncellemez.
- Tek yeni özel `duel_code_attempts_v86` tablosu: RLS açık, doğrudan istemci
  erişimi yok, kullanıcı silinmesinde cascade. Dakika/saat tahmin kotaları.
- Kod/oda yardımcıları ve özel V86 girişini ekler. Aynı public invoker RPC'si
  bu girişe yönlenir. Davet dışındaki işlemler aynı V85 fonksiyonuna devredilir.
- Eski özel girişin doğrudan authenticated EXECUTE izni kaldırılır; yeni özel
  girişe verilir. Public RPC anonim erişime kapalı kalır. Doğru cevap, zaman,
  puan, Sikke ve XP hesaplayan mevcut fonksiyon gövdeleri değiştirilmez.

Sunucu değişikliği gereklidir: kısa kodun rastgeleliği, tek kullanımı, oda
sahipliği ve başarısız deneme sayacı istemciye bırakılamaz. Normal migration
aracındaki oturum hatası nedeniyle aynı V86 DDL ve migration geçmişi kaydı,
ayrıca onaylanan tek işlem içinde uygulandı. Yeni eklenen geçmiş kaydının kaynak
metnindeki aktarım hatası sonradan yalnız bu kayıtta düzeltildi ve asıl dosyayla
eşitliği doğrulandı. Çalışan fonksiyonlar bu düzeltmede değişmedi. Bu migration
tekrar çalıştırılmamalıdır; frontend ayrıca PR #29 üzerinden dağıtılmalıdır.

## Doğrulama ve korunanlar

- `verification-v86/local-database.json`: yalıtılmış PGlite/sentetik hesaplarda
  kod üretimi, normalleştirme, 10 dakika, arkadaşlık, tek kullanım, yinelenen
  isteğin tek sonucu, kendi odası/dolu/başlamış/kullanılmış/süresi dolmuş kod,
  yenilemede eski kod iptali, hata sayacı ve yeniden bağlanma kaydı kontrol edildi.
- V86 yönlendirmesi sonrasında gerçek eski rastgele eşleşme RPC'leri üzerinden
  iki onayda 10 Sikke kesintisi ve başlangıç öncesi iade yerelde doğrulandı.
- `verification-v86/presentation.json`: gerçek mevcut efekt fonksiyonuyla
  kapalı tercihte sessizlik, yeni efektlerin düşük genliği, üç geri sayım,
  tek katılım/temas/başlangıç/cevap sesi, hesap bazlı tekrar koruması kontrolü.
- `verification-v86/v85-regression.json` ve `legacy-regression.json`: mevcut
  5 soru/15 saniye düello, ödül/puan; 5 soru/3 doğru ders, başarısızdan sonra
  devam, 100 puan tavanı, +3/+2 XP, görev ve lig kurallarının yerel kontrolleri.
- Yerel uygulama paketleme başarılı; bağımlılık/lockfile değiştirilmedi. Akış,
  alt menü, gönderi oluşturma yetkisi/Ayarlar, profil/rozet/görev dosyaları
  değiştirilmedi. Normal test dosyasında yalnız mevcut efekt işleyicisine dört
  ses türü eklendi; soru/ekonomi/ilerleme kodu korunur.
- Canlı kontrolde kod üretimi/normalleştirme, RLS, RPC izinleri ve migration
  kaydı doğrulandı. Mevcut 58 özel fonksiyonun gövdesi değişmedi. Bakiye, test
  geçmişi/ödülleri, XP, lig, arkadaşlık, davet ve maç kayıtları kurulum öncesi
  ile aynıydı. Anonim ve geçerli oturumsuz RPC çağrıları reddedildi.
- Yerel SQL tek bağlantılı ve sentetik Auth/Cron'dur; gerçek çok oyunculu ağ
  veya üretim testi değildir. Fiziksel cihazda işitsel kontrol yapılmadı.
  Tarayıcı yerel önizleme adresine `ERR_CONNECTION_TIMED_OUT` ile erişemedi;
  dar ekran görsel kontrolü tamamlanmadı. Bunu cihaz doğrulaması saymayın.

Başlıca dosyalar: `duels.js`, `duel-lobby.js/css`, `cloze.js` (yalnız SFX),
`native/bridge.js` (eski düello link alıcısı kaldırıldı), `index.html`, `sw.js`,
yerel migration ve bu rapor. Tam liste `V86-DEGISEN-DOSYALAR.json` içindedir.
