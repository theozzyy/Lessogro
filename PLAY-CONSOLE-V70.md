# KonuPik · Play Console ve mağaza hazırlığı

20 Ekim 2026. Taslak; hiçbir alan Console'a gönderilmedi.

## Kimlik / sürüm

- Uygulama adı KonuPik; `applicationId=com.konupik.app`; kaynak `versionCode=2`, `versionName=1.0.1`; min API 24, hedef API 36.
- Play Console'da paket adı/kullanılabilirlik, en yüksek kullanılmış versionCode ve doğrulama bekleyen hesap işlemleri görülmedi. **2 kodunun kullanılabilir olduğu iddia edilmez.** Sahibi Console'daki uygulama kimliğini ve en yüksek kodu doğrulamalı; sonraki paket kodu bundan yüksek seçilmeli.
- [Güncel hedef API kuralı](https://support.google.com/googleplay/android-developer/answer/11926878): 31 Ağustos 2026'dan itibaren yeni uygulama ve güncellemelerde API 36+. Bu kaynak API 36'yı korur.
- [İşlevsellik şartı](https://support.google.com/googleplay/android-developer/answer/9898783): paket ders/test/arayüz ve SDK dosyalarını yerel taşır; `server.url` ile yalnız site açmaz. Bu bulgu gerçek cihaz kararlılığı testi yerine geçmez.

## Form taslakları

| Alan | Hazırlanan bilgi / kalan doğrulama |
|---|---|
| Gizlilik politikası | `https://lessogro.vercel.app/gizlilik-politikasi` |
| Hesap silme web yolu | `https://lessogro.vercel.app/hesap-silme` · [Google şartı](https://support.google.com/googleplay/android-developer/answer/13327111) |
| Destek | `lessogro@gmail.com` |
| Reklam içeriyor mu? | **Hayır taslağı**, yalnız bu reklamsız Android paketi için; son AAB denetimini esas alın. +5 ödüllü seçenek kapalı. |
| Hedef yaş | Sahibi kararı **16–17 ve 18+**. 13–15 seçilmez. Console seçimi henüz görülmedi; yaş doğrulama/ebeveyn akışı yok. |
| İçerik derecelendirmesi | Gerçek eğitim içeriği ve UGC özellikleriyle IARC anketi doldurulmalı; otomatik derece atanmadı. |
| Data safety | `DATA-SAFETY-V70.md`; açık alanlar kapanmadan kesin beyan yapmayın. |
| Uygulama erişimi | Aşağıdaki yönerge ve sahibinin oluşturacağı inceleme hesabı Console'un özel erişim alanında verilmelidir. |
| UGC | Bildir/engelle/koşul ve kuyruk kodu mevcut; insan moderasyonu başlamış sayılmaz. `MODERASYON-V70.md`. |

## İnceleme erişimi — Console'a aktarılabilecek yönerge

1. KonuPik'i açın. Ana Sayfa derslerini dikey kaydırın. “Daha fazla göster / Daha az göster” aynı kartta çalışır.
2. Öğren sekmesinden kurs/test seçin. Test 5 sorudur; en az 3 doğru gerekir. Başarısız denemede aynı testi yeniden deneyin.
3. Hesap/ilerleme/eşitleme özellikleri için sahibin **ayrı oluşturacağı inceleme hesabıyla** giriş yapın. Mevcut üretim hesabının parolasını paylaşmayın. Bu görevde hesap oluşturulmadı veya parola uydurulmadı.
4. Profil → Ayarlar içinde rehber, engellenen hesaplar ve hesap silme yolu bulunur. Gerçek hesabı silmeyin; silme denemesi için ayrıca açıkça belirlenmiş geçici hesap gerekir.
5. Üç nokta → Bu içeriği bildir. Her hesap üretici değildir; Stüdyo paylaşımı onaylı üretici ve koşul kabulü gerektirir. İnceleme kapsamına paylaşım alınacaksa sahibi sınırlı inceleme hesabının yetkisini ayrıca planlamalıdır.
6. Parola, MFA ve erişim talimatlarını yalnız Console'un özel alanına girin; bu dosyaya/Git'e yazmayın.

## Mağaza metni taslağı

**Ad:** KonuPik

**Kısa açıklama:** Dersleri keşfet, beş soruluk testlerle bilgini pekiştir

**Tam açıklama:**

KonuPik, lise düzeyinde ve sınav hazırlığında bilgini kısa derslerle pekiştirmene yardımcı olur. Dikey Keşfet akışında farklı alanlardan konu anlatımlarına ulaşabilir, açıklamaları aynı kartın içinde açıp okuyabilirsin.

Öğren bölümünde kurslara ayrılmış beş soruluk testler bulunur. En az üç doğruyla başarılı olursun; başarısız olduğunda aynı testi yeniden deneyebilirsin. Cevap açıklamaları konuyu anlamana yardımcı olur.

Bazı derslerde Türkçe yapay sesli kısa anlatım ve altyazı vardır. Ses kendiliğinden başlamaz; oynatmayı ve sesi sen kontrol edersin. İçerik ve görsel kaynaklarına uygulama içinden ulaşabilirsin.

Hesabına giriş yaptığında desteklenen öğrenme ilerlemesi ve kaynak verileri internet bağlantısıyla eşitlenir. Ders ve test dosyaları Android uygulamasının içinde bulunur; giriş ve çevrimiçi işlemler bağlantı gerektirir. Beğeni, yorum ve kaydedilen içeriklerin bazıları cihazda tutulur.

KonuPik 16 yaş ve üzeri lise/sınav hazırlığı kitlesi için tasarlanmıştır. Sınav sonucu veya başarı garantisi sunmaz. Destek: lessogro@gmail.com.

## Mağaza görselleri

`../store-assets/`: mevcut özgün ikonun 512×512 PNG'si, özgün 1024×500 feature graphic, dört 1080×1920 ekran taslağı. Ekranlar bu sürümün gerçek ortak renderer/stilleri ve mevcut ders verileriyle yerel tarayıcıdan alındı; fiziksel Android ekran görüntüsü değildir. Uydurma ödül/başarı veya yorum eklenmedi. Son cihaz görünümüyle karşılaştırıp gerekiyorsa gerçek cihaz çekimleriyle değiştirin. `assets-manifest.json` her çekimin içerik kimliğini kaydeder.

[Google görsel şartları](https://support.google.com/googleplay/android-developer/answer/9866151): ikon 512×512, feature graphic 1024×500; en az iki uygun ekran görüntüsü. Dört ekran hazırlandı; mağazaya yüklenmedi.

## Sahibi tarafından Console'da kontrol edilecekler

- Geliştirici kimlik, iletişim/telefon ve Android cihaz doğrulama durumu. Eski ekran görüntüsü güncel kanıt değildir.
- Paket kimliği, kullanılmış versionCode, upload sertifikası/Play App Signing, uygulama erişimi, hedef yaş, IARC, reklam ve Data safety.
- [Yeni kişisel hesaplarda test](https://support.google.com/googleplay/android-developer/answer/14151465): 13 Kasım 2023 sonrası açılan kişisel hesaplarda en az 12 kişinin kesintisiz 14 gün kapalı teste katılımı gerekir. Hesabın kapsamını Console'dan doğrulayın; bu süre kod/ZIP ile tamamlanmaz.
- İmzalı son paketin ve hak/moderasyon/cihaz eksiklerinin ardından önce uygun test akışı. Bu görevde davet, test başlatma, AAB yükleme, inceleme veya üretim erişimi isteği yapılmadı.
