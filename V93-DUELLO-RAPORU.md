# V93 — Düello eşleşmesi ve soru çeşitliliği

26 Ekim 2026. Kullanıcının dosya özelindeki açık onayıyla V93 SQL Lessogro
(`dodrflkwjekldjipgbqd`) projesine uygulandı. Canlı migration sürümü `20261025235347`;
onaylı dosyanın SHA-256 özeti history kaydıyla birebir eşleşti. Kaynaklar
kullanıcının sonraki isteğiyle [GitHub PR #36](https://github.com/theozzyy/Lessogro/pull/36)
olarak aktarıldı. Makbuz V93-AKTARIM-DURUMU.md içindedir. Main birleştirmesi
veya frontend/site/Play dağıtımı yapılmadı; SQL tekrar çalıştırılmadı.

## Eşleşme

- Ders/seviye seçiminin ilk seçeneği **Tümü**. Konuda da **Tümü · Rastgele tek
  konu** bulunur; belirli bir konu da seçilebilir. Tümü, farklı ders tercihiyle
  bekleyen gerçek oyuncuları kapsar; belirli seçimler sınırlayıcı olmaya devam eder.
- Sunucu iki kullanıcının gerçekten açık derslerini kesiştirir. İngilizce CEFR ve
  Matematik sınıfı açık etiketlerden gelir; B2/C1 karışmaz. Sonra tek ders/seviye/
  konu ve 5 farklı soru kimliği/sırası bir kez maç kaydına yazılır.
- İki taraf onaydan önce somut ders, seviye, konu ve 5 soru bilgisini görür.
  Cihazlar soru seçmez. Geçmiş maçların soru setleri değiştirilmez.
- Her oyuncunun soru gösterimi başlamış son üç maçındaki görülen soruların
  birleşimi dışlanır. Aynı kökün başka kimliği de tekrar sayılır. En az beş yeni
  soru varsa onlar kullanılır. Yetersizse önce yeni sorular seçilir, kalanlar
  tekrardan tamamlanır; tekrar sayısı ve uyarı maç onayından önce iki tarafta görünür.
- Eski V87 çok konulu seçim yerine yeni maçlar **tek konudadır**: güncel kullanıcı
  isteğinin aynı ders/konuda yarışma kuralı uygulanmıştır. Mevcut eski maçların
  soru setleri yeniden yazılmaz. V86 kod/arkadaşlık/TTL/tek kullanım katmanı korunur.
- Yeni sunucu yeteneği yokken Tümü açıklamayla kapalıdır; eski somut seçimlerle
  çalışan düello korunur. Canlı SQL kurulmadan yeni eşleşme aktifmiş gibi sunulmaz.

## Soru partisi ve kapsam

Canlı salt okunur sayım: **2.613 benzersiz soru anahtarı**, 393 ders/seviye/konu
grubu. Aynı normalize soru köküyle kayıt tekrarı bulunmadı; mevcut seçeneklerin
kanonik cevapla teknik eşleşmesinde hatalı küme bulunmadı. Bu, 2.613 sorunun
bağımsız içerik/telif incelemesinin tamamlandığı anlamına gelmez.

240 yeni taslaktan 11 yakın içerik ikinci geçişte elendi; **229 özgün yeni soru**
hazırlandı: Tarih 139, İngilizce B2 25 + C1 25, Türkçe 25, Matematik 15. 44
çeldirici kümesi elden geçirildi. Her soruda dört seçenek, tek cevap, açıklama,
konu/seviye, mevcut erişim dersi ve kaynak rolü kayıtlıdır. MEB yalnız tema/sınıf
eşleştirmesi içindir; kitap, yayınevi, sınav veya başka uygulamadan soru alınmadı.

| Ders / düzey | Konu | Önce | Yeni | SQL sonrası |
|---|---|---:|---:|---:|
| Matematik 9. Sınıf | 9. Sınıf · İstatistiksel Araştırma Süreci | 15 | +15 | 30 |
| Tarih  | Değişen dünya ve Cumhuriyet | 10 | +18 | 28 |
| Tarih  | Kronoloji ve kaynak sorgulama | 5 | +24 | 29 |
| Tarih  | Millî Mücadele’de örgütlenme ve diplomasi | 5 | +25 | 30 |
| Tarih  | Osmanlı ve tarihî kurumlar | 15 | +14 | 29 |
| Tarih  | Reform belgeleri ve temsil | 5 | +22 | 27 |
| Tarih  | Tarih araştırması ve ilk uygarlıklar | 15 | +15 | 30 |
| Tarih  | İlk kentler ve yazılı kayıt | 5 | +21 | 26 |
| Türkçe  | Paragrafta bağ ve akış | 5 | +25 | 30 |
| İngilizce B2 | B2 · Okumada kanıt, amaç ve gönderim | 5 | +25 | 30 |
| İngilizce C1 | C1 · Örtük tutum ve kanıtın sınırı | 5 | +25 | 30 |

Canlı SQL sonrasında toplam **2.842** soru doğrulandı. **393 grubun 383'ü hâlâ 30
sorunun altındadır.** Bu ilk doğrulanmış genişletme partisidir; bütün konuların
30 soruya tamamlandığı iddia edilmez. Tam eksik listesi DUEL-POOL-V93-CATALOG.json.
Her konunun toplam sayısı ile iki kullanıcının erişebildiği ortak sayı farklıdır;
erişim kuralı ek sorular için gevşetilmez. Yeni normal ders/test veya akış kartı yoktur.

## Kaynak ve özgünlük

- Yeni yazım ve cevaplar `tools/duel-questions-v93-authored.json`; dosya yalnız
  sunucu kurulum girdisidir. Uygulama scriptlerine/SW'ye veya native pakete alınmaz.
- British Museum, National Archives, TDV İslâm Ansiklopedisi, TBMM, MSB ve Atatürk
  Ansiklopedisi olgu/yöntem kontrolünde; British Council ve Council of Europe CEFR
  düzey çerçevesinde kullanıldı. İngilizce ve Türkçe okuma metinleri özgün,
  kurgusal bağlamlardır. Kaynak örnekleri/alıştırmaları kopyalanmadı.
- Matematik sayısal cevapları bağımsız yeniden hesaplandı; ortanca özelliği 168
  örnek durumda denetlendi. Diğer kavramsal cevaplar ikinci geçişte incelendi.
- Kaynaklar soruya özel URL, rol ve kontrol notuyla saklanır. Arama dizininden
  incelenen Atatürk Ansiklopedisi sayfalarında bu erişim sınırı notta belirtilir;
  doğrudan sayfa kontrolü yapılmış gibi gösterilmez. Ayrı insan editör ve kapsamlı
  web telif benzerliği taraması yapılmadı; hukuki garanti verilmez.
- Eski düello kaynak URL'lerinin 2.613'ü de boş çıktı. Mevcut gerçek kaynak okuyucusu
  `fact.source` / `feedCard.source` alanını kullanırken V85 üreticisi farklı alanlar
  okumuştu. Depoda zaten kayıtlı **2.309 bağlantı**, yalnız boş eski kaynak
  alanlarına geri bağlanır. Metin, seçenek, cevap veya soru kimliği değişmez.
  Bu bağlantılar bugün yeniden doğrulanmış sayılmaz. **304 eski kaydın URL'si hâlâ
  bulunamadı**; kaynak uydurulmadı. `tools/duel-source-recovery-v93.json` iz kaydıdır.
- Yeni medya, şema, maskot veya lisans iddiası eklenmedi. Eski baykuş bekletme
  kararı, mevcut renk/ikonlar, alt menü ve diğer ekranlar korunur.

## Korunan kurallar ve doğrulama

5 soru × 15 saniye; doğru 100 + sunucu hızından en fazla 20 puan, yanlış/süre aşımı
0. Arkadaş maçı ücretsiz, sıralamalı ücret ancak iki onayda oyuncu başına 10 Sikke.
İptal/iade tekilleşmesi, 10/3/5 maç XP'si ve günlük sınır; Mürekkep, normal test
3/5, testte toplam 100 puan tavanı, günlük/haftalık görevler, rozet ve lig korunur.

- İzole PGlite/PostgreSQL'de V81–V87 eski regresyonlar ve V93 gerçek RPC yolları
  geçti. Yeni SQL iki kez çalıştırıldı; eski soru/cevap/metin, hesap, geçmiş,
  bakiye ve korunan fonksiyonlar eşleştirildi. Canlı `note_id NOT NULL` kuralı da
  fixture'da yeniden üretildi; yeni düello soruları sabit negatif uyumluluk
  kimliği kullanır, gönderi/normal ders oluşturmaz.
- Tümü ↔ belirli konu, ayrı B2/C1, uyuşmayan konular, kapalı ders, aynı beş soru/
  seçenek/süre, erken cevap sızıntısı olmaması, yinelenen cevap, kod tekrarının
  aynı maça dönmesi, ücret ve iade, son üç maç birleşimi ve tekrar uyarısı geçti.
- İçerik çakışması veya beklenmeyen fonksiyon gövdesinde kurulum atomik durur;
  kayıt üstüne yazmaz. Yeni yardımcı fonksiyonlar ve tablo doğrudan istemciye kapalıdır.
- **96 yerleşim + 196 tarayıcı davranış kontrolü**: gerçek üretim bileşenleri,
  sentetik hesap/servis, dış ağ kapalı; 320/360/390/430 px, iki tema ve %100/%130/%200
  kök yazı. Üretim varlık derlemesi başarılı, native pakette yeni cevap dosyası yok.
- Fiziksel cihaz, iki gerçek çevrimiçi oyuncu, üretim yükü veya canlı SQL sonrası
  son kullanıcı kontrolü yapılmadı. Kanıtlar `verification-v93/`, yerel çalıştırıcılar
  çalışma alanındaki `work/v93/` içindedir. Önceki snapshot'lar korunur.

## Canlıya geçiş

Tam SQL ve etki: V93-SQL-INCELEME.md. Onaylı sunucu kurulumu ve salt okunur
doğrulama tamamlandı; **canlıya eklenen yeni soru: 229**. 2.309 eski boş kaynak
bağlantısı dolduruldu; 304 eski bağlantı hâlâ eksik. 95 mevcut fonksiyonun gövdesi
ve 9 korunan kayıt grubunun sayı/içerik özetleri kurulum öncesiyle eşleşti.
Yeni yardımcılar/tablo doğrudan istemciye kapalıdır; RLS açık. Gerçek ortak
erişim üzerinden yazmasız seçim sorgusu tek konudan beş farklı uygun soru verdi;
maç/cevap/ödül veya deneme hesabı oluşturulmadı. Makbuz:
`verification-v93/live-database.json`. Yeni özel tabloda politikası olmayan RLS
bilgi notu beklenen kapalı erişim tasarımıdır; salt notu susturmak için istemci
politikası eklenmedi (`verification-v93/security-notes.json`).

**V93 frontend aktarımı/yayını ve iki gerçek hesapla kullanım kontrolü kaldı.**
Mevcut web sürümünde yeni Tümü kontrolünün göründüğü doğrulanmış sayılmaz.
