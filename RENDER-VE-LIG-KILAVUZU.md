# Lessogro v28 — Sınırlı test ödülü ve günlük giriş bonusu

## Kurulum ve eksiksiz kodlar

V28, son teslim edilen V27 projesinin üzerine hazırlandı. Tam ZIP içindeki `dersreels` dosyalarını proje köküne birlikte yükleyebilirsiniz. `index.html` kökte kalır.

V27 üzerine yalnız bu güncellemeyi uygulamak için:

1. **`cloze.js` dosyasını tamamen değiştirin.** Ödül kuralları, cüzdan işlemi, bildirim ve `finish()` bağlantısı birlikte hazırdır.
2. **`sw.js` dosyasını değiştirin.** Kabuk önbellek adı `lessogro-v28` oldu.
3. Sayfayı yeniden yükleyin veya PWA'yı kapatıp açın. Açık eski sekmeleri de yeni sürüme geçirin.

Tam kod blokları `KOPYALA-YAPISTIR.md` içindedir. Dosyanın altına ikinci bir Sikke motoru eklemeyin. HTML/CSS, npm paketi, yeni görsel veya Supabase SQL işlemi gerekmez.

## 1. Test ödülü ve günlük tavan

`finish()` içindeki mevcut **0–100 test puanı** kullanılır. Bu puan ilk doğru cevap ve tekrar sorusundaki doğru cevabın mevcut ağırlıklarıyla hesaplanır; puan formülü değiştirilmedi.

| Test puanı | Normal ödül |
| --- | --- |
| 80–100 | +2 Sikke |
| 50–79 | +1 Sikke |
| 0–49 | 0 Sikke |

Testlerden günlük toplam kazanç **10 Sikke'yi geçmez**. Son ödül kalan hakla sınırlanır: günlük kazanç 9 iken 90 puanlık test +1 verir ve toplamı 10 yapar. Limit dolduğunda sonuç ekranında **“Günlük test ödülü limitine ulaştın”** görünür. Yeni bir soru bulunmayan veya tamamlanmamış tur ödül almaz.

- Her tur kendi `clientId` makbuzuyla kaydedilir.
- Aynı turun ödül Promise'i yeniden oluşturulmaz; `finish()` ikinci kez çağrılırsa mevcut `S.ended` koruması da devrededir.
- Son 64 ödüllü turun makbuzu saklanır. Günlük en fazla 10 ödüllü tur bulunduğu için o günün makbuzları listeden düşmez.
- Kullanıcı “Yeniden Oyna” veya “Ligi Gör” seçse de tamamlanan turun ödülü arka planda işlenebilir. Yeni hesabın bakiyesine başka hesabın ödülü aktarılmaz.
- Bulut lig skor gönderimi ayrı devam eder; Sikke ödülü lig puanı değildir.

Günlük 10 sınırı yalnız **test ödüllerine** uygulanır. Giriş bonusu bu sayaca eklenmez. Ödüllü reklamın +5 hazırlığı v52'de kapalıdır; simülasyon veya reklam ödülü üretilmez. AdSense In-feed ödülsüzdür.

## 2. Günlük giriş bonusu

Her hesap/ziyaretçi için günde bir kez sabit **+3 Sikke** verilir. Seri uzadıkça miktar artmaz.

Kontrol, giriş/kayıt ekranı kapalı ve uygulama görünürken yapılır: ilk açılış, hesap hazır olayı, uygulamaya geri dönüş ve açık uygulamada yerel gece yarısı. Aynı gün ikinci açılış ödül vermez.

Başarılı kayıt sonrası ekranın üstünde **2 saniye** şu bildirim görünür:

> Günlük Giriş Ödülü: +3 Sikke 🪙

Bildirim kendi küçük DOM elemanını kullanır; mevcut karşılama veya lig bildirimini değiştirmez. Ek CSS dosyası gerektirmez.

## 3. Yerel tarih ve hesap anahtarları

Tarih `getFullYear()`, `getMonth()` ve `getDate()` ile yerel **`YYYY-MM-DD`** biçiminde üretilir; UTC `toISOString()` kullanılmaz. Günlük test sayacı yerel gün ilerleyince sıfırlanır. Açık uygulamadaki gece yarısı zamanlayıcısı yerel `setHours(24, 0, 0, 100)` ile kurulur; uygulama arka plandayken zamanlayıcı kaldırılır ve dönüşte gün tekrar kontrol edilir.

Günlük kayıt tam olarak şu anahtardadır:

```text
Lessogro_Streak_v1:: + economyOwner()
```

Örnek kayıt, başlangıç 50 + giriş 3 + başarılı test 2 sonrasında:

```json
{
  "economyVersion": 1,
  "walletBalance": 55,
  "rewardDay": "2026-10-09",
  "dailyTestCoinsEarned": 2,
  "lastLoginDate": "2026-10-09",
  "rewardedTestRounds": ["tamamlanan-turun-clientId-degeri"]
}
```

Eski **`Lessogro_Sikke_v1::[owner]`** anahtarındaki sayısal bakiye okunarak taşınır; başlangıç bakiyesi yeniden dağıtılmaz. Bu sayısal anahtar uyum için güncel tutulur. Yeni birleşik kayıt, bakiye ve ödül makbuzunun asıl kaydıdır. V1 seri kaydında başka alanlar varsa korunur; uygulamanın mevcut `Lessogro_Streak_v3` içerik izleme serisine dokunulmaz.

## 4. Kilit ve kayıt güvenliği

Tüm bakiye değişimleri **`changeWallet(owner, operation)`** üzerinden geçer. Test/giriş işlemleri aşağıdaki plan biçimini kullanır:

```javascript
changeWallet(owner, (_balance, record) => ({
    delta: N,
    requirePersistent: true,
    record: { /* günlük sayaç veya giriş makbuzu */ }
}));
```

Ödül kararı kilit alındıktan sonra güncel bakiye ve günlük kayıttan hesaplanır. Aynı kullanıcıya ait ipucu, test ve giriş işlemleri aynı **exclusive Web Lock** adını kullanır; v52'de kapalı ödüllü reklam cüzdan işlemi yapmaz. Web Locks aynı origin'deki sekmeleri aynı isimli kilitte sıraya koyar ve HTTPS üzerinde sunulur. [MDN — Web Locks API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API).

Bakiye, günlük test sayacı ve giriş/tur makbuzları **tek JSON kaydına birlikte yazılır**. Böylece sayfa kapanması ayrı bir “bakiye arttı ama günlük makbuz yazılmadı” aralığı oluşturmaz. Eski sayısal bakiye anahtarı yalnız uyum aynasıdır.

- Pozitif bakiye artışı kilit olmadan verilmez. Web Locks desteklenmiyorsa ödül atlanır; test çözme ve lig ekranı çalışmaya devam eder.
- Günlük ödül kaydı kalıcı yazılamazsa önceki kayıt geri alınır; geçici bellekten günlük ödül dağıtılmaz. Sonuç ekranı kaydın uygulanamadığını belirtir.
- Bozuk sayaçlar 10 ile sınırlanır. Saat geri alınıp kayıt günü gelecekte kalırsa günlük ödül yeniden dağıtılmaz.
- Bakiye güvenli ve negatif olmayan tam sayı olmalıdır; taşma işlemi reddedilir.
- Hesap değişimi, kilit bekleyen eski hesaba ait işlemi yeni hesaba taşımaz.

**Kapsam:** Bu güvence aynı tarayıcı/origin içindeki yerel hesap kaydı ve sekmeler içindir. Farklı cihazlar günlük hakkı paylaşmaz. Tarayıcı verisini bilerek silmeye/değiştirmeye veya cihaz saatini ileri almaya karşı sunucu doğrulaması sağlamaz; cihazlar arasında kesin bir sınır için sunucuda ödül makbuzu gerekir. Bu teslim, istenen `StudyStorage` mimarisini kullanır.

## Değişiklik yerleri

| Bölüm | Eklenen bağlantı |
| --- | --- |
| Sikke sabitleri | `DAILY_COINS`, günlük iş/zamanlayıcı durumu. |
| Cüzdan | `dailyKey`, yerel tarih, birleşik kayıt okuma ve atomik `changeWallet`. |
| Günlük ödüller | `claimDailyLogin`, `awardTestCoins`, üst bildirim ve sonuç metni. |
| `start()` | Turun `economyOwner` bilgisi başlangıçta sabitlenir. |
| `finish()` | Ödül sonucu satırı ve tamamlanan tur için `awardTestCoins`. |
| Hesap/görünürlük olayları | Tek giriş bonusu kontrolü, gece yarısı takibi, güncel cüzdan. |
| `storage` olayı | Diğer sekmenin birleşik kayıt değişimi cüzdana yansır. |

Başlangıç **50 Sikke**, ipucu maliyeti **10 Sikke** ve mevcut tek kullanımlık ipucu korunur. Reklam simülasyonu v52'de kaldırılmıştır; +5 Sikke düğmesi kapalı Ad Manager hazırlığıdır ve yalnız açıklama gösterir. V27'nin yalnız ana akış müziği, içerik havuzu, görselleri, quiz ve bulut lig motoru aynı dosyalardan taşındı.

## İnceleme kapsamı

Statik kaynak incelemesi yapıldı. Tarayıcı, telefon, çoklu sekme veya otomatik test çalıştırılmadı.
