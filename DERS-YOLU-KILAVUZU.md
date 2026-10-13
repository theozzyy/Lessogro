# Lessogro v33 — Ders yolu ve beş soruluk testler

## Kurulum

ZIP içindeki **dersreels** klasörünün bütün içeriğini mevcut proje köküne birlikte yükleyin. `index.html` kökte olmalı. Dosyaları tek tek birleştirmek yerine paketteki güncel dosyalarla değiştirin. Uygulamayı HTTP/HTTPS üzerinden açın.

Service Worker önbelleği **lessogro-v33** olarak güncellendi. Yayın sonrası açık sekmeleri ve kurulu PWA'yı kapatıp yeniden açın. Eski öğrenme, cüzdan ve hesap kayıtlarını korumak için tarayıcı verilerini silmeyin.

Mevcut Supabase kurulumu ve skor RPC'si kullanılır; bu güncelleme için yeni SQL veya yeni Auth ayarı gerekmez. Paket canlı siteyi kendiliğinden yayınlamaz.

## Değişen dosyalar

| Dosya | Görev |
| --- | --- |
| **learning-path.js** — yeni | Mevcut StudyBank içeriğini ünite/ders havuzlarına ayırır; gerçek tamamlanma, kilit açma ve ders yolunu yönetir. |
| **learning-path.css** — yeni | Bağlı ders düğümleri, durumlar, baykuş, metin cevabı ve sonuç dökümünün mevcut koyu/açık temadaki görünümü. |
| **cloze.js** | Ders yolu → beş soru → sonuç akışı; metin cevabı, aynı soruda tekrar, taslak kayıt ve mevcut puan/ödül bağlantıları. |
| **content-engine.js** | İngilizce cevap ararken Türkçe “İ” harfinin özgün metindeki cevap konumunu kaydırması düzeltildi. |
| **index.html** | Yeni CSS ve ders modeli mevcut yükleme sırasına eklendi. |
| **sw.js** | v33 önbelleği ve yeni iki dosyanın çevrimdışı uygulama kabuğuna eklenmesi. |

`app.js`, içerik dosyaları, medya motoru, Supabase/Auth, lig, ses motoru ve mevcut ayar stilleri bu sürümde değişmedi. Sağlanan orijinal `mascot-owl.png` aynı dosyadır; şeffaflığı ve oranı korunur.

Tam dosya kodları ayrıca **KOPYALA-YAPISTIR.md** içindedir. Mevcut proje klasik script/IIFE düzenini kullandığı için entegrasyon da bu düzende yapıldı; yeni bir derleyici veya CSS kütüphanesi eklenmedi.

## Ders yolu nasıl çalışır?

- Test bölümü açıldığında ders yolu görünür. Ders/ünite/konu/seviye seçicileri korunur; “Tüm dersler” bütün ders alanlarını listeler.
- Mevcut 865 karttan 18 ders alanında **151 ders düğümü** oluşturulur. İngilizce: mevcut 120 kart, 12 ünite ve 24 ders.
- İngilizce dışındaki alanlar konu, içerik anahtarı ve mevcut metinlerine göre üç anlamlı üniteye ayrılır. Yeni örnek sorular veya sahte içerik eklenmez.
- Bir ders havuzu 5–9 farklı mevcut içerikten oluşabilir. Son küçük küme, beş farklı soru sağlayabilmek için aynı ünitedeki komşu kümeye katılır. Başlatılan her test bu havuzdan tam **5 farklı kart** seçer.
- Konu filtresi ilgili dersleri bulur. Düğüm açıldığında yalnız o düğümün ders havuzu kullanılır; filtre aynı dersin beş soruluk bütünlüğünü bozmaz.
- Her ders alanının ilk düğümü açıktır. Beş soru tamamlanınca o ders tamamlandı olarak kaydedilir ve sıradaki düğüm açılır. Tamamlanan ders yeniden çözülebilir. Yeni bir başarı yüzdesi eşiği veya ünite ödülü eklenmez.
- Yeşil onay tamamlanmış dersi, vurgulu düğüm sıradaki dersi, kilit ise önceki dersi bitirme gereğini gösterir. Ünite ve ders sayıları mevcut kayıtlardan hesaplanır.
- Önceki sürümdeki toplam tur sayısı veya en iyi puan, hangi yeni ders düğümünün tamamlandığını söylemez. Bu eski istatistikler korunur; yeni düğümlerde eski toplamdan tamamlanma uydurulmaz. Yeni yol tamamlanan beş soruluk ders sonuçlarıyla ilerler.
- İngilizce 11. ünitenin iki dersinde mevcut A2 ve B1 kartları birlikte bulunur. Bu dersler **A2 / B1** etiketiyle “Tüm seviyeler” içinde görünür; yalnız A2 veya yalnız B1 seçildiğinde farklı düzeyde soru göstermemek için listelenmez.

### İçerik envanteri

| Ders alanı | İçerik | Ders düğümü |
| --- | ---: | ---: |
| Tarih | 55 | 10 |
| Coğrafya | 52 | 10 |
| Vatandaşlık | 47 | 8 |
| Müzecilik | 38 | 6 |
| Edebiyat | 42 | 7 |
| Psikoloji | 43 | 7 |
| Astronomi | 46 | 8 |
| Biyoloji | 48 | 8 |
| Sanat | 39 | 7 |
| Felsefe | 38 | 7 |
| Fizik | 44 | 8 |
| Kimya | 44 | 7 |
| Matematik | 43 | 7 |
| Tıp | 44 | 7 |
| Müzik | 37 | 6 |
| Mimari | 37 | 6 |
| Teknoloji | 48 | 8 |
| İngilizce | 120 | 24 |
| **Toplam** | **865** | **151** |

## Beş soruluk test deneyimi

1. Açık ders düğmesine dokunulduğunda o dersin testi başlar.
2. Üst bölümde çıkış kontrolü, 1/5–5/5 adım göstergesi ve mevcut Sikke bakiyesi bulunur. Kaynak panelindeki +5 ödüllü reklam hazırlığı v52'de kapalıdır; yalnız açıklama gösterir, reklam/ödül üretmez. Başlık, soru ve mevcut konu görseli aynı Test bileşenlerinde gösterilir.
3. Her turda iki soru tipi de vardır: 2 veya 3 çoktan seçmeli, kalan sorular boşluk doldurma. Dört seçenek A–D olarak gösterilir.
4. Boşluk doldurmanın görünür metin alanı vardır. Kısa cevapların mevcut harf kutuları ve tuşları korunur; çok sözcüklü ve noktalama içeren cevaplar da metin alanından yazılabilir.
5. Baş ve son boşluklar yok sayılır; içteki tekrar eden boşluklar normalize edilir. Türkçe cevapta Türkçe, İngilizce cevapta İngilizce büyük/küçük harf kuralları kullanılır. Boş cevap gönderilemez.
6. Mevcut kartta varsa `acceptedAnswers` veya `answers` dizisindeki alternatif cevaplar kabul edilir. Ana cevap `blank` olmaya devam eder.
7. Cevap sonrası doğru/yanlış geri bildirimi, doğru cevap ve mevcut açıklama gösterilir. Yanlış ilk cevapta aynı soru için bir **Tekrar Dene** hakkı vardır; yeni bir soru eklenmez, adım sayısı beşte kalır.
8. Sonuçta beş cevabın tamamı, ilk/tekrar deneme durumu, puan, gerçek Sikke ödülü ve bulut skor durumuyla gösterilir. Cevap dökümü yalnız görüntüleme içindir; yeniden puan veya ödül üretmez.
9. Sonuç ekranında bu dersi yeniden çözme, ders yoluna dönme, lig ve varsa sıradaki derse geçme seçenekleri bulunur. Yeniden çözme yeni bir tur kimliği oluşturur ve mevcut günlük ödül sınırlarına tabidir.

Veri modeli örneği — mevcut bir kartta alternatif cevap gerekiyorsa:

```js
{
  // Kartın mevcut key, course, text, wrong, medya ve konu alanları korunur.
  blank: 'Hello',
  language: 'en',
  acceptedAnswers: ['hello'],
  explanation: 'Hello, nötr bir selamlaşma ifadesidir.'
}
```

Bu örnek havuza yeni bir kart eklemez; alternatif cevap alanının biçimini gösterir.

## Korunan puan ve Sikke kuralları

Puan formülü değişmedi:

```js
Math.min(100, Math.round(100 / total * (first + retry * 0.48)))
```

Beş soruluk turda ilk denemede doğru cevap 20 puanlık ağırlıktadır. Tekrar denemede doğru cevap aynı ağırlığın %48'ini verir; yuvarlama turun toplamında yapılır. Yanlış cevap sıfır puandır. Buluta `first`, `retry`, `total: 5` ve aynı `clientId` gönderilir; mevcut sunucu formülü kullanılır.

- Başlangıç bakiyesi: **50 Sikke**.
- İpucu: **10 Sikke**, soru başına bir kez. MC'de iki yanlış şık elenir; boşluk doldurmada en fazla iki açılmamış doğru harf gösterilir. Aynı sorunun tekrar denemesi ikinci bir ipucu hakkı oluşturmaz.
- Ödüllü reklam: **+5 Sikke** için ayrı Ad Manager hazırlığı; v52'de kapalıdır. Simülasyon, reklam çağrısı ve Sikke üretimi yoktur. AdSense In-feed ödül vermez.
- Günlük giriş: mevcut yerel gün takibiyle **+3 Sikke**, günde bir kez.
- Test ödülü: puan %80 ve üzeri **+2**, %50–79 **+1**, altında **0**; testlerden günlük toplam en fazla **10 Sikke**.
- Tüm cüzdan işlemleri mevcut `changeWallet` ve Web Locks düzenini kullanır. Günlük sınır, ipucu ve makbuz algoritmaları korunur.
- Referans görseldeki “56 Sikke”, “3/5” ve “+10 ünite ödülü” arayüze sabit değer veya yeni ödül kuralı olarak eklenmedi.

## Kayıt, taslak ve tekrar ödül koruması

Ders ilerlemesi mevcut kullanıcı kapsamlı `Lessogro_ClozeProg_v1::[rumuz]` kaydına `lessons` alanıyla eklenir. Eski `played`, `bestPts` ve ders istatistikleri korunur. Aynı tur kimliği için ilerleme ve tamamlanma ikinci kez işlenmez; ilerleme yazımı Web Lock ile yapılır. Diğer sekmeden gelen ilerleme değişikliği ders yolunu yeniler.

Yarım tur `Lessogro_LessonDraft_v1::[economyOwner]` altında tutulur. Beş sorunun kimlikleri, sırası, tipleri, cevapları, geri bildirimi, tekrar ve ipucu durumu saklanır. Testten çıkınca ders yolunda aynı tura devam düğmesi görünür. Devam edilirken yeni tur veya ikinci ipucu üretilmez.

Yeni ders seçimi gerçek yarım turun silinmesi için mevcut onay arayüzünü kullanır. Bakiye, daha önce tamamlanan dersler ve istatistikler silinmez. Bitmemiş tur için tamamlama, lig puanı veya test ödülü verilmez.

Beş soru bitmiş ancak kayıt işlemi kapanma nedeniyle yarıda kalmışsa, yeni ders açmadan önce aynı `clientId` ile tamamlanan sonuç geri alınır. İlerleme/cüzdan işlemi devam ederken tur nesnesi değiştirilmez. Bulut skor isteği kalıcı mevcut kuyruğa yazılır; internet yanıtı derslerin devamını kilitlemez. Bulut ve cüzdan makbuzları aynı turun iki kez ödüllendirilmesini önler.

Kalıcı tarayıcı depolaması kullanılamadığında mevcut StudyStorage oturum belleğiyle devam eder. Bu durumda tarayıcı kapandıktan sonra taslağın kalıcı olması garanti edilemez; ödüllerin mevcut kalıcı makbuz şartı korunur.

## Animasyon, ses ve mevcut davranış

Ders yolunun yeni animasyonları da ses tercihlerinden bağımsızdır. Animasyonları performans modu, cihaz boyutu, düşük güç/veri veya azaltılmış hareket gerekçesiyle kapatan, kısaltan veya sadeleştiren bir koşul eklenmedi. Küçük ekran kuralları yerleşim ve taşmayı düzenler; animasyon süresini veya kalitesini değiştirmez.

Performans modu yalnız ses efektlerini yönetir. Müzik, ses efekti ve mevcut titreşim davranışı korunur. Arka plan müziği yalnız ana akışta çalar; Test, Lig ve profil için yeni müzik başlatılmaz. Reels akışı, sonraki beş görsel kuyruğu, şema/fotoğraf geçişi, Auth ve lig okuma/yazma sistemi aynı motorları kullanır.

## Bu sürümde yapılan kontroller

- 28 JavaScript dosyasının Node `--check` ile sözdizimi kontrolü tamamlandı.
- Ders verisi envanterinde 865 mevcut kullanılabilir kart, 18 ders alanı ve 151 ders düğümü görüldü.
- Kaynak koddan beş adım, iki soru tipi, kapsamlı havuz seçimi, cevap normalizasyonu, sahiplik, taslak ve tur makbuzu bağlantıları incelendi.
- v32 ile dosya hash karşılaştırmasında yukarıdaki dört mevcut uygulama dosyası dışında uygulama kaynakları değişmedi; iki yeni ders yolu dosyası eklendi. Orijinal baykuşun hash'i aynı kaldı.

Bu sürüm için tarayıcı/telefon üzerinde çalışma zamanı veya canlı Supabase denemesi çalıştırılmadı. Önceki v32 belgesindeki tarayıcı ölçümleri v33'e ait değildir. Bu kontrol kapsamı, canlı cihaz doğrulaması olarak değerlendirilmemelidir.
