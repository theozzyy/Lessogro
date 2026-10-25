# V90 — eski marka, okunabilir dört ekran

Bu karar V89'un mor/mint renk kararının yerine geçer. V89'daki bileşen
yerleşimi temel alınır; eski lacivert/altın marka kaynakları kullanılır.

- Renk kaynağı önceki V88 içindeki `design-system.css` ve `brand.css`:
  koyu zemin `#08101a`, kart `#111b28`, yüksek yüzey `#1a2737`, metin
  `#f4f6fb`, marka sarısı `#fbbf24`, CTA `#ffdb72 → #fbbf24`.
  Açık tema `#f5f7fb`/beyaz yüzey, koyu metin ve aynı marka sarısını korur.
- Sözcük işareti her temada Ders beyaz / Kaydır `#fbbf24`. Açık temada
  eski tasarımdaki lacivert küçük logo zemini beyaz kısmı okunur tutar.
- Aynı Sikke SVG'si, mevcut sayılar ve aynı cüzdan okuyucusu korunur.
  Mürekkep simgesi `inkwell-pair.png` içindeki özgün hokka/tüy kalemdir.
  `ink.css` içindeki dolu/boş yarı seçimi ve tüm görüntü oranı korunur;
  yerine SVG tüy/yaprak veya emoji enjekte edilmez.
- Ders ve oyun seçimleri, görev ve profil ana metinleri 14–18 px ölçeğindedir;
  yardımcı metinler genellikle en az 12 px. Kullanıcının kök metin büyütmesi
  sıfırlanmaz. İki düello seçeneği büyük yazıda doğal olarak alt alta geçebilir.
- Ana sayfa / Düello / Görevler / Öğren / Profil sırası ve aynı mevcut
  yönlendirme korunur. Alt menü boyu büyük yazı için mevcut değişkenle büyür.
- V89'un arkadaş/gezegen/takvim/dağ illüstrasyonları bu dört ekranda
  kullanılmaz. İki düello kartı var olan `icons.js` çizgi simgelerini kullanır.
  Özgün görsel dosyaları ve geçmiş provenans kayıtları silinmez.

## Baykuş kararı

Eski `mascot-owl.png` bulundu. V32 belgesi bunun kullanıcının sağladığı
değiştirilmemiş dosya olduğunu söyler; bağımsız kullanım hakkı belgesi yoktur.
Kullanıcı **“Hayır / emin değilim; maskot adımını beklet”** yanıtını verdi.
Bu yüzden eski PNG yeniden etkinleştirilmedi, yeni maskot çizilmedi.
Öğren ders yolundaki V89 mor baykuş görünmez; yerine başka karakter veya
yer tutucu koyulmaz. Maskot dosyaları ve bu görev dışındaki eski maskot
referansları değiştirilmez. Bu adımın tamamlanması için hakkı doğrulanmış
bir maskot kaynağı veya mevcut dosyanın kullanım hakkının doğrulanması gerekir.

## İş kuralları

Sunucu, Auth, ders/soru verisi, RPC, sıralama, davet kodu, Sikke, Mürekkep,
XP, rozet, görev ödülü ve test kuralları görsel değişiklikle değiştirilmez.
Beş soru/üç doğru, başarısız denemeden sonra devam ve test puan tavanı aynıdır.
Bu sürüm için SQL, canlı veri yazımı veya site/Play dağıtımı gerekmez.
