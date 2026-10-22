# Test erişimi, başarı ve puan · V79

23 Ekim 2026 tarihli kullanıcı kararı önceki zorunlu başarısız-test tekrarının yerini alır.

## Erişim başarıdan ayrıdır

- Ders oturumu tam 5 sorudur. 0–2 doğru başarısız, en az 3 doğru başarılıdır.
- Bitirilmiş başarısız deneme sonraki testi tek başına engellemez. Başarısız
  ders `Tekrar çözebilirsin` olarak kalır; tamamlanmış/başarılı ders sayılmaz.
- Henüz hiç bitirilmemiş önceki testlerin mevcut sıra koşulu, dersin kursu ve
  `progressionTrack` / sunucudaki `curriculum_track_v73` koşulu korunur.
- Farklı bir kurs veya düzeydeki başarısızlık ortak kilit değildir.
- `pendingFailure` mevcut son başarısız denemenin tekrar bilgisi olarak korunur;
  farklı teste erişimi reddetmek için kullanılmaz. Eski sonuçlar silinmez.
- `progress.attemptedLessons` erişim için bitirilmiş deneme özetidir.
  `progress.lessons[].completed` ve rozet başarısı bununla eş anlamlı değildir.
  İstemcinin kararı sunucu yetkisi yerine geçmez; cevap doğrulaması korunur.
- Sunucu sürüm bilgisi: başarı politikası `v53`, erişim politikası `v79`.
  Canlı erişim güncellemesi yapılmadan etkilenen bulut geçişi tamamlanmış sayılmaz.

## Tek testte en fazla 100 lig puanı

Mevcut sunucu sistemi değiştirilmez. Kalıcı kimlik `lesson:<lessonId>` ve
hesabın sabit UID'sidir; hafta, kurs toplamı veya rastgele deneme kimliği testin
kalan puanının anahtarı değildir. Her farklı testin ayrı tavanı vardır.

- Deneme puanı: `min(100, round(20 × (ilkDoğru + tekrarDoğru × 0,48)))`.
- Önceki kazanım: sunucunun aynı UID/test için tuttuğu en iyi puan/taban.
- Kalan tavan: `max(0, 100 − önceki kazanım)`.
- Yeni katkı: `max(0, deneme puanı − önceki kazanım)`; kalan tavandan büyük olamaz.
- Yeni test toplamı: `max(önceki kazanım, deneme puanı)`; 100'ü aşmaz.
- Örnek: 30'dan 100'e +70; 30'dan 60'a +30; 30'dan 20'ye +0.
  İkinci denemenin 60 puanını doğrudan önceki 30'a eklemek mevcut sistem değildir.
- Aynı makbuz yeniden gönderilirse uygulanan katkı +0'dır. Kuyrukta tutulan
  aynı makbuzun kimliği değiştirilerek tekrar ödül istenmez.
- Sunucudaki UID kilidi, test satırı kilidi ve makbuz tekilleştirmesi korunur.
  İstemci yalnız cevabı doğrular/gösterir; sunucu puanı yerelde yeniden hesaplayıp yazmaz.

Sikke ve Mürekkep kuralları ayrıdır; bu sözleşme yeni ödül miktarı oluşturmaz.
