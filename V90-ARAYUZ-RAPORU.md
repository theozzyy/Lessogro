# V90 — eski marka görünümünün düzeltilmesi

## Uygulandı

- Düello, Görevler, Öğren ders yolu ve Profil; V89'un bileşen düzeni
  korunarak eski DersKaydır renklerine döndü. V88 `design-system.css` içindeki
  koyu zemin **#08101a**, kart **#111b28**, yüksek yüzey **#1a2737**, beyaz
  metin ve **#fbbf24** sarı/altın vurgu yeniden kullanılır.
- Açık tema korunur: #f5f7fb zemin, beyaz kart, koyu metin, aynı altın CTA.
  Mor/lavanta logo, CTA, seçili sekme veya yüzey kullanılmaz. Logo Ders
  beyaz / Kaydır #fbbf24; açık temada eski lacivert küçük logo zemini vardır.
- Sikke SVG'si değişmedi. V89'un yaprak benzeri SVG enjeksiyonu kaldırıldı;
  Mürekkep tekrar **inkwell-pair.png** dosyasındaki özgün hokka/tüy simgesini
  kullanır. Dolu/boş görsel yarıları ve PNG'nin oranı aynıdır. icons.js,
  brand.css, ink.css ve PNG kaynakları V88 ile byte düzeyinde eşleşir.
- Ana kart açıklamaları 14 px, ana eylemler ve başlıklar 14–18 px aralığında
  okunur hale geldi; yardımcı alanlar genellikle en az 12 px. Kök metin
  büyütme tercihi sıfırlanmaz. Ortak başlık/boşluklar ve beşli alt menü
  tutarlıdır; dar/büyük yazılı görünümde içerik doğal olarak sarılır.
- V89'un arkadaş, gezegen, takvim ve dağ illüstrasyonları bu dört ekranda
  gösterilmez. Yeni resim veya maskot üretilmedi. Düello seçenekleri mevcut
  icons.js çizgi simgelerini kullanır. Tarihsel asset dosyaları silinmedi.

## Baykuş: kullanıcı kararıyla bekliyor

Eski `mascot-owl.png` bulundu. V32 kılavuzunda kullanıcının sağladığı dosya
olarak kayıtlıdır; bağımsız kullanım hakkı belgesi bulunmadı. Kullanıcı
“Hayır / emin değilim; maskot adımını beklet” yanıtını verdi.
Eski PNG yeniden etkinleştirilmedi; Öğren ders yolunda yeni mor baykuş da
gösterilmez. Yerine karakter veya yer tutucu eklenmedi. Mevcut dosya ile
görev dışındaki test/rehber/başlangıç referansları değiştirilmedi. Hakkı
doğrulanmış dosya veya mevcut dosyanın kullanım hakkı doğrulanmadan eski
maskotun geri yüklendiği/yayıma hazır olduğu iddia edilmez.

## Dosyalar

| Dosya | Değişiklik |
|---|---|
| study-ui.css | Eski palet, okunur metin, özgün Mürekkep PNG'si, dört ekranın ve ortak menünün düzeni |
| study-ui.js | Yanlış tüy SVG'sini ekleyen kod kaldırıldı; gerçek hesap okuyucusu aynı |
| duels.js | Yalnız iki seçenek kartının yeni illüstrasyonu yerine mevcut çizgi ikonları |
| quests.js | Yeni takvim illüstrasyonunun sunumdan kaldırılması |
| sw.js | V90 önbellek anahtarı; artık gösterilmeyen V89 illüstrasyonlarının precache listesinden çıkarılması |
| tools/check-ui-contract-v90.cjs | Mevcut Node denetimiyle korunan kaynak bölgeleri, özgün ikon/PNG ve palet kontrolleri |
| BRAND-CONTRACT.md / AGENTS.md / UI-RESTORATION-V90.md | Güncel marka kararı ve bekletilen maskot adımı |
| ui-art-provenance-v90.json | Eski dosyaların kaynak/hash kayıtları ve doğrulanmamış baykuş durumu |

## Doğrulama

- **96 yerleşim senaryosu geçti:** dört ekran, iki tema, 320/360/390/430 px
  ve %100/%130/%200 kök metin. Yatay taşma, kontrol sınırları, alt menü boşluğu,
  rozet şeridi, gerçek veri bağlantısı, marka ve palet kontrol edildi.
- **112 tarayıcı davranış kontrolü geçti.** Günlük/haftalık ayrımı,
  dinamik XP/arkadaş/Sikke/Mürekkep, B2 + rastgele konu RPC yükü, ayrıntı
  eylemleri ve uzun sayfanın son kontrolüne erişim korundu.
- **76 kaynak/API sözleşme kontrolü geçti.** 4,834
  önceki dosya birebir korundu; hiçbir dosya silinmedi. Supabase SQL dosyaları,
  Auth, soru/ilerleme, test/maç puanlaması ve ödül hesapları değişmedi.
- Mevcut Düello sunum regresyonu ve üretim varlık derlemesi başarılı.
  Güncel CSS/JS ve özgün Mürekkep PNG'si üretilen www ile eşleşti.
- Kontroller ağ erişimi kapalı başsız Edge'de gerçek kaynak bileşenleri ve
  **sentetik hesap/servis bağdaştırıcısıyla** yapıldı; fiziksel cihaz veya
  gerçek oyuncularla canlı maç testi değildir. Görsel kanıt yalnız yereldedir:
  verification-v90/ui-mosaic-local.png. Bu ekranlardaki sayılar test verisidir.
- 5 soru / en az 3 doğru, başarısız denemeden sonra devam, test puan tavanı,
  arkadaşlık/davet kodu, Sikke, Mürekkep, XP, görev/rozet ve lig işleyişleri
  korunur. Yeni şema, SQL veya canlı Supabase işlemi yoktur.
- İlk yerel teslimden sonra kullanıcının isteğiyle V90 kaynakları ve metin/JSON
  kanıtları [GitHub PR #33](https://github.com/theozzyy/Lessogro/pull/33) ile
  aktarıldı. Main birleştirmesi, site/Play dağıtımı veya Supabase işlemi
  yapılmadı. Makbuz V90-AKTARIM-DURUMU.md içindedir. V89 ve önceki çalışma
  klasörleri korunur.
