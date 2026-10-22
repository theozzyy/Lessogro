# Ders/seviye filtresi ve profil ilerlemesi · V78

22 Ekim 2026. Temel: DersKaydır V77 kaynakları. Marka DersKaydır olarak korundu;
örnek görsellerdeki kullanıcılar, puanlar, rozet başarıları veya sayılar uygulamaya eklenmedi.

## Uygulanan ekranlar

- **Ders seçici:** mevcut arama, ders listesi ve kapatma/odak davranışı korunur.
  İngilizce seçilince ikinci alanda A1–C2, Matematik seçilince mevcut 9–12. sınıf
  etiketleri görünür. Diğer derslere seviye uydurulmaz. İngilizce/seviye seçimi
  ✓ işareti ve metinle belirtilir. B2'ye dokununca uygulanır ve seçici kapanır.
  Üst baloncuk `İngilizce · B2` olur. Aramada `B2` doğrudan bulunabilir.
  `Tümü / temizle` ders ve seviyeyi; `Tüm seviyeler` yalnız alt filtreyi kaldırır.
- **Ana akış / hızlı sorular / videolar:** havuz yalnız seçili ders ve açık
  seviye etiketine göre süzülür. Seçili kapsamda olmayan video veya hızlı soru
  araya sokulmaz. Boş kapsam başka seviyeden içerikle doldurulmaz.
- **Öğren/Test ve ücretsiz alıştırma:** aynı kapsam kullanılır. Yeni test
  başlatma, devam etme ve sonraki ders kısayolları kapsamı aşamaz. Devam eden
  farklı seviyedeki oturum silinmez; kendi filtresine dönülünce sürdürülür.
  Eski başarısız test/ön koşul engelleri korunur; filtre kilit açmaz.
- **Profil:** avatar, kullanıcı adı, düzenleme, sosyal sayılar, gönderi/beğeni/
  kaydetme sekmeleri, profil çerçeveleri ve paylaşım korunur. Yeni ilerleme
  kartı `Toplam` ile `Seçili ders/seviye` değerlerini açıkça ayırır. Genel seri
  seviyeye aitmiş gibi gösterilmez. Eski cevap oranının etiketi açıklaştırıldı.
  Test geçmişi bağlantısı mevcut tüm geçmiş paneline gider; bu hedef ayrıca belirtilir.
- **Rozetlerim:** yatay liste, tümünü göster seçeneği ve aynı profil içinde
  ayrıntı bölgesi eklendi. Kilitli/ilerliyor/kazanıldı durumları renk, işaret ve
  metinle ayrılır. Ayrıntıda kesin koşul, ilerleme, kalan adım ve kayıt tarihi vardır.
- Mevcut `Ana sayfa / Ekle / Öğren / Profil` alt menüsü ve açık tema korunur.
  Akışın kart yüksekliği, genişleyen metin ölçümü ve sağ eylem yerleşimi değiştirilmedi.

## Kesin etiket ve içerik açıkları

Filtre kaynağı `StudyBank` içindeki açık `level` / `feedCard.level` değeridir.
Matematikte açık `curriculum.grade` / `grade` alanı da kullanılır; `Orta` gibi
zorluk etiketinden sınıf çıkarılmaz. Birbiriyle çelişen açık etiketler çözümsüz kalır.
Metin, başlık, sınav adı veya zorluktan CEFR çıkarımı yapılmaz. Bir test
havuzunun bütün soruları aynı açık düzeyde değilse tek seviye filtresinde gösterilmez.
Mevcut ders kimlikleri, soru kümeleri ve ön koşulları yeniden bölünmedi.

| CEFR | Mevcut akış kartı | Soru kaydı | Tek seviyeli ders/test |
|---|---:|---:|---:|
| A1 | 40 | 40 | 8 |
| A2 | 73 | 73 | 13 |
| B1 | 17 | 17 | 3 |
| B2 | 50 | 50 | 10 |
| C1 | 50 | 50 | 10 |
| C2 | 0 | 0 | 0 |

81 İngilizce katalog kaydında kesin CEFR yerine `Orta`, `Orta-zor`, `Zor`
veya `B1/B2` yazıyor. Bunların 80'i soru, 33'ü akışta görünen kayıttır; bu
kümeler örtüşür. Ayrıca 18 eski İngilizce ders havuzu birden çok/standart dışı
düzey içerir. Bu kayıtlar B2 olarak etiketlenmedi. Tüm seviyeler görünümünde
korunurlar. C2 seçimi açıklamalı boş durumdur.

Tam anahtar/kimlik listesi: `LEVEL-MAPPING-AUDIT-V78.json`. Yeni ders/soru eklenmedi.

Matematik 9/10/11/12. sınıf akış havuzlarında sırasıyla 20/21/15/34 kart;
ders yollarında 41/42/24/55 test havuzu vardır. Eski 149 matematik kaydında
tek bir açık sınıf etiketi yoktur; sınıf filtresine katılmadılar. Bu listeler
aynı denetim JSON'unda bulunur. Eski bir havuz birden fazla beş soruluk oturum
verecek kadar soru içerebilir; çalışan oturum boyutu değişmeden 5'tir.

## İlerleme kaynağı ve sayım

- Ortak filtre `learning-scope.js` üzerinden mevcut `StudyPreferences` cihaz
  tercihlerinde `feedCourse` + `scopeLevel` olarak saklanır. Ekranlar arasında,
  tema değişiminde ve yeniden açılışta aynı kalır. Ünite/konu alt seçimleri
  mevcut öğrenme seçimi saklama alanında kalır.
- Bulut hesaplarında kaynak `StudyAccount.snapshot().progress` ve mevcut
  **salt okunur** `StudyAccount.historyPage` API'sidir. Eski sayfalar profil
  açıldığında okunur; yalnız ilgili UID'nin sonuçları birleştirilir.
- Yerel modda mevcut `Lessogro_ClozeProg_v1::owner` ve yeni tamamlanma özeti
  kullanılır. Açılmış/yarım bırakılmış test, ücretsiz alıştırma veya tek
  soruluk hızlı test beş soruluk tamamlanmış ders sayılmaz.
- `Çözülen test`: kayıtlı tamamlanmış beş soruluk oturumlar; tekrarlar dahil.
  Makbuz/clientId tekrarları bir kez sayılır. Saklı olmayan eski denemeler
  tahmin edilmez. Eksik/ağ hatalı geçmiş açıkça belirtilir.
- `Başarıyla geçilen test`: en az 3/5 kanıtı olan farklı ders/test kimlikleri.
  Aynı testi tekrar geçmek bu sayıyı artırmaz. Sayısal sonuç 0–2 ise çelişkili
  `passed` işareti başarı sayılmaz. Yalnız `completed:true` başarı kanıtı değildir.
- `Tamamlanan ders`: bu başarılı beş soruluk ders kimlikleri. Mevcut modelde
  her puanlı ders kendi testine bağlıdır; iki sayı bu nedenle aynı olabilir.
- Seçili seviyenin sayıları `progress.courses` genel toplamından alınmaz;
  gerçek ders kimliği ve o dersin bütün soru etiketleriyle süzülür.
- Mevcut 5 soru / en az 3 doğru kuralı, kilit açma, Sikke, Mürekkep ve lig
  hesapları değiştirilmedi. Güncel seri mevcut gün/saat dilimi hesabını kullanır.

## Rozet koşulları

| Rozet | Kesin koşul |
|---|---|
| İlk Başarı | Bir 5 soruluk derste en az 3 doğruyla geçme |
| Test Ustası | 10 farklı 5 soruluk testi en az 3 doğruyla geçme |
| B2 Kaşifi | Açık İngilizce B2 etiketli 5 farklı testi en az 3 doğruyla geçme |
| 7 Gün Serisi | Mevcut günlük hedefi (5 farklı kart) art arda 7 yerel günde tamamlama |

Rozetler **ekonomik ödül veya yetki vermez**. Aynı koşul mevcut cihaz/hesap
kaydında yeniden kazanım oluşturmaz. Kaydedilen tarih, koşulun bu cihazda ilk
doğrulandığı tarihtir; eski bir kazanılma tarihi uydurulmaz.

### Kalıcılık sınırı

Yeni kayıt anahtarları UID/yerel hesap ile ayrılır:

- `DersKaydir_LearningLedger_v1::owner`: yalnız yerel moddaki yeni oturum özetleri.
- `DersKaydir_LearningHistory_v1::owner`: sunucudan okunmuş asgari sonuçların
  yeniden üretilebilir cihaz önbelleği; cevap metni/parola içermez.
- `DersKaydir_Badges_v1::owner`: cihazda ilk kazanılma kayıtları.

Hesap silme yolunda bu yeni cihaz kayıtları da temizlenir. Tarayıcı depolamayı
engellerse arayüz bunun yalnız oturum belleğinde kaldığını belirtir. Önbellek
yerel kullanıcı sonuçlarının yerine geçmez ve kota temizliğinde atılabilir.

**Sunucuda yeni rozet tablosu/RPC'si kurulmadı.** Başarı verilerinden diğer
cihazda rozet durumu yeniden hesaplanabilir; ortak bir sunucu kazanılma tarihi
ve cihazlar arası rozet kayıt senkronizasyonu bu teslimde yoktur. Bu sınır
arayüzde de belirtilir. Üretim migration'ı veya SQL çalıştırılmadı.

## Yapılan kontroller

- Gerçek index, ortak stiller ve içeriklerle yerel Chrome önizlemesi; dış ağ ve
  oturum açılışı yalıtıldı. Gerçek B2 dersinin 5 sorusunun tamamı B2 çıktı.
- B2 seçimi, üst baloncuk, Öğren seçimi, yeniden açılış, temizleme, B2 araması
  ve C2 boş akış/test görünümü incelendi. B2 akış havuzu 50 kart.
- Yalıtılmış **sentetik tarayıcı kayıtlarıyla** tekrar/başarısızlık/seviye
  ayrımı ve rozetlerin kilitli/ilerleyen/kazanılmış durumları incelendi.
  Bunlar uygulama verisi veya gerçek kullanıcının başarıları değildir.
- Mevcut geçmiş API biçiminin taklidiyle sayfalama, yinelenen makbuz, 2/5
  başarısız sonuç, hesap ayrımı ve asgari önbellek incelendi; canlı RPC çağrılmadı.
- 320×568, 390×844, 430×932 ekranlarda profil genişliği, rozetlere erişim ve
  alt menü; ayrıca 320 px açık tema / 20 px ve 32 px (%200) kök yazı boyutu
  incelendi. Büyük yazıda profil marka alanı metni küçültmeden satıra geçer;
  sayfa genişliği 320 px kalır. Rozet ayrıntısında Escape ve odak dönüşü kontrol edildi.
- V77 ile karşılaştırılan 3.770 korunan kaynak/varlık dosyası aynı kaldı.
  Puanlama ve kilit açma işlevleri de aynen korundu; sonuç
  `verification-v78/protected-source-v78.json` dosyasındadır.
- Yeni test çerçevesi eklenmedi. Mevcut iki arayüz kontrol aracının hazırlık
  kodu yeni ortak kapsam bağımlılığına uyarlandı; tam kontrol takımları çalıştırılmadı.
- Kayıtlar ve önizlemeler: `verification-v78/`. Gerçek cihaz, canlı oturum ve
  canlı hesabın geçmiş sonuçları bu yerel kontrollerle doğrulanmış sayılmaz.

Kaynakta düzenlenen ana dosyalar: `learning-scope.js`, `course-search.js`,
`preferences.js`, `app.js`, `cloze.js`, `learning-path.js`, `practice-engine.js`,
`profile-learning.js`, `learning-profile.css`, `index.html`, `sw.js`,
`storage.js`, `account-deletion.js` ve mevcut iki kontrol hazırlığı.
GitHub aktarımı, dağıtım veya Android/AAB derlemesi bu teslimde yapılmadı.
