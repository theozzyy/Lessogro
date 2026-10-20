# KonuPik V69 — tek panelde açılan akış metni

20 Ekim 2026. Bu paket yalnız ortak akış okuma davranışını düzenler.

## Sonuç

- “Daha fazla göster” metnin tamamını aynı kartta açar. Metin kesilmez,
  bölümlenmez, yeni kart/sayfa veya metin kaydırıcısı oluşturulmaz.
- Kartın `height/min-height/max-height` ve flex temeli bir panelde kalır.
  Aç/kapat akış yüksekliğini, `scrollTop` değerini veya snap türünü değiştirmez.
- Kullanılabilir alan ölçülür; 0,25 px basamaklarında sığan en büyük punto
  seçilir. Görsel üstte, metin ve konu etiketi altında, araçlar sağdadır.
  Normal yükseklikte aç/kapat ve kaynaklar alt alta; kısa ekranda kompakt
  bir kaynak satırı kullanılır. Kaynak ve lisans bağlantıları korunur.
- Referanstaki gibi açık okumada kategori seçim satırı geçici olarak gizlenir.
  Marka, seri, müzik ve arama kalır. Kapatınca veya karttan ayrılınca bu
  durum sona erer. Çok kısa yatay ekranda başlık boşluğu daraltılır ve mevcut
  masaüstü genişlik sınırı geçici kaldırılır. Alt gezinme korunur.
- “Daha az göster” özgün kısa önizlemeyi ve puntosunu geri getirir.
  Video açıklaması da aynı bileşendedir; açılırken video duraklar.
- Önceki denemenin kopyası yoktu; güncel V67 kaynakları arşivle eşleşti.
  Başka işler geri alınmadı; eski çalışma çıktıları değiştirilmedi.

## Kök neden ve kalıcı kural

Önceki ortak CSS, açık kartta `height:auto; flex:0 0 auto` kullanıyordu;
üst boşluğa ayrıca görsel yüksekliği ekliyordu. Tam metin kartı uzatıyor ve
snap kapatılıyordu. Eski içerik alanlarının `overflow-y:auto` stilleri de
ayrı kaydırıcıya dönebiliyordu. Ortak okuma kuralı şimdi bunları açıkça
geçersiz kılar. Açık durum için ayrı 40 px klavye kaydırma dalı kaldırıldı;
normal panel gezinmesi kullanılır. Kart sınırının tam kenarında kalan açık
durum, görünürlük oranı ile kapanır; sonraki karta aktarılmaz.

`AGENTS.md` ve `FEED-READING-CONTRACT.md` güncel kuralı tanımlar. Kuralın
değişmesi gerekiyorsa önce gerekçe kullanıcıya açıklanmalıdır. Mevcut
test/reklam kartlarının farklı yükseklikleri korunur.

## Doğrulama

Her boyutta 1.585 gerçek ders tarandı; özeti zaten sığanlarda açma düğmesi
gösterilmez, diğerlerinde tam metin gerçek renderer ile açılıp kapatıldı.
Altı mevcut video da ayrı kontrol edildi. Metin eşitliği, kart/akış
yüksekliği, aç/kapat konumu, iç kaydırıcı oluşmaması ve kart sınırları ölçüldü.

| Görünüm | Kontrol edilen ders | Açık metinde en küçük punto | Sonuç |
|---|---:|---:|---|
| 320×568 | 1585 | 9.25 px | Geçti |
| 320×740 | 1585 | 12 px | Geçti |
| 360×800 | 1585 | 12 px | Geçti |
| 390×844 | 1585 | 12 px | Geçti |
| 508×907 | 1585 | 13.75 px | Geçti |
| 844×390 | 1585 | 8.25 px | Geçti |
| 1280×900 | 1585 | 13.5 px | Geçti |

Bu küçük punto değerleri saklanmıyor: tek ekrana eksiksiz sığdırma tercihi,
özellikle 320×568 ve kısa yatay ekranda okumayı zorlaştırır. Genel bir
okunabilirlik garantisi verilmez. Pinch zoom engellenmez. Referanstaki
379 karakterlik Popper kartı 390×844'te 18,25 px; 508×907'de 19,75 px açıldı.

Dokunmatik, fare ve klavye gezinmesi; farklı boyuta geçerken aynı kartta
kalma; beğeni/yorum/kaydet/paylaş; bildirme formunun doğru içeriği hedeflemesi
kontrol edildi. Gerçek bildirim gönderilmedi; test RPC'si yerel stub'dır.
JavaScript sözdizimi kontrolleri geçti. Sonuçlar `V69-DOGRULAMA.json` içindedir.

Kontroller yerel Chromium mobil benzetimidir. Fiziksel Android cihaz,
canlı site, gerçek oturum veya sunucu uçtan uca testi değildir. Reklam
isteği/tıklaması/ödülü oluşturulmadı. Yakınlaştırılmış veya sınırsız uzun
gelecek içeriklerin her koşulda sığacağı iddia edilmez; yeni içerikler için
ortak kontrol yeniden çalıştırılmalıdır.

## Değişen dosyalar

- `feed-reading.js`, `feed-reading.css`: ortak ölçüm, sabit panel ve durum.
- `feed-videos.js`, `feed-videos.css`: aynı metin ölçümü, kaynak yerleşimi.
- `app.js`: yalnız ortak okuma yorumu ve açık karta özel eski klavye dalı.
- `viewport.js`: yalnız açıklama yorumu; konum koruma kodu değişmedi.
- `sw.js`: statik önbellek anahtarı `konupik-v69`.
- `AGENTS.md`, `FEED-READING-CONTRACT.md`: kalıcı kural ve kontrol yöntemi.
- `tools/feed-reading-fixture.cjs`, `tools/check-feed-reading.cjs`: gerçek
  renderer ile tekrar çalıştırılabilir yerel kontrol, yeni uygulama bağımlılığı yok.
- `AKIS-TEK-PANEL-V69.md`, `V69-DOGRULAMA.json`: bu rapor ve sonuçlar.

## Korunanlar ve teslim

Önceki 4.033 kaynak dosyasının tamamı bulunuyor. Yalnız yukarıdaki yedi
mevcut dosya değişti. Diğer dosyalar byte/hash karşılaştırmasında aynı;
ders/soru/cevap/kimlik/kaynak ve medya/lisans dosyaları değişmedi. Kullanıcı
verisine, Supabase şemasına, puana, sikkeye veya lig kurallarına dokunulmadı.

`KonuPik-v69-guncelleme.zip` yalnız değişen/eklenen dosyaları depo köküne
göre içerir. `KonuPik-v69-kaynak.zip` tam `dersreels/` kaynağıdır. Güncelleme
için SQL gerekmiyor. GitHub/Supabase aktarımı veya dağıtım yapılmadı; Android
AAB yeniden üretilmedi. Eski V67 AAB bu UI değişikliğini içermez.
