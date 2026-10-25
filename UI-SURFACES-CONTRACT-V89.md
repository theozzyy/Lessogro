# V89 ortak ekran sunumu

25 Ekim 2026 kullanıcı kararıyla Düello, Görevler, Öğren ders yolu ve Profil,
mor/mint açık-koyu temayı kullanır. Tek renk/ölçek kaynağı `study-ui.css`;
mevcut `StudyPreferences` tercihi ve saklama anahtarı korunur.

- Açık: zemin `#F7F7F2`, kart `#FFFFFF`, metin `#29263D`, ana vurgu `#7156E8`,
  ilerleme `#27B99A`, mercan `#FF806B`.
- Koyu: zemin `#171625`, kart `#242338` / `#2D2B42`, metin `#F7F5FF`,
  ikincil metin `#B9B4CC`, vurgu `#A48BFF`, mint `#52D6B1`, mercan `#FF9A84`.
- Mint/mercan zeminler üzerindeki küçük metinde daha koyu/açık erişilebilir
  yardımcı tonlar kullanılır; ilerleme dolgusunun rengi değiştirilmez.
- DersKaydır yazısının bu dört ekranda `Ders` bölümü tema metni,
  `Kaydır` bölümü mor/lavantadır. Erişilebilir ad tek marka adı kalır.
  Eski altın marka kuralı, bu açık kullanıcı kararıyla bu ekranlarda değişti.
- Beşli alt menü sırası ve mevcut düğüm/olay bağları korunur. Normal puntoda
  mevcut 65 px gezinme yüksekliği; büyüyen yazıda aynı `--nav-height` /
  `--nav-total` hesabıyla yeterli alan ve güvenli alt pay bırakılır.
- `.study-themed` yalnız ilgili ekranı boyar. Öğren'in soru çözme ve lig
  görünümüne geçişte ders yoluna özel yerleşim sınıfı kaldırılır. Ortak renk
  değişkenleri, marka ve ana CTA rengi tutarlı kalır; bu ekranların düzeni ve
  iş kuralları tasarım çalışması kapsamında değiştirilmez. Ana sayfa kartı, tek kart okuma
  sözleşmesi, kaydırma ve eylem sütunu aynı kalır.
- Sikke/Mürekkep sunumu mevcut `StudyResources` okuyucusudur. Yeni başlık
  kapsülleri aynı hesap önbelleğinden okunur; bilinmeyen bakiye `—`, gerçek 0
  ise 0'dır. Bu bileşene cüzdan artışı veya sunucu işlemi eklenmez.
- Düello ders/seviye seçimi, sunucudaki `scopes` kaydını birleştirerek sunar.
  Yeni seviye tahmini yoktur. Aynı `course`, `level`, `randomTopics` yükü
  mevcut RPC'ye gider. Arkadaşlar görünümü, davet kodu ve maç akışı korunur.
- Görevler yalnız seçili dönemin gerçek görev listesini gösterir. Günlükteki
  haftalık özet, mevcut haftalık seçiciyi açar; ikinci bir görev listesi veya
  yeni ödül akışı değildir. Ödül tutarları gerçek görev kaydından,
  günlük bonus tutarı mevcut `StudyQuestRulesV82` kaydından gelir.
- Profilde özetler kompakt kalır; ayrıntı ve rozet kazanım hesapları
  `profile-learning.js` içindedir ve değiştirilmez.
- İllüstrasyonlar yalnız `assets/ui-v89/` içindeki özgün kod çizimleridir.
  `ui-art-provenance-v89.json` dosya bazında kaynak/üretim ve hash kaydıdır.
  Kullanıcı mockup'ı uygulamaya raster ekran olarak alınmaz, metinler OCR ile
  aktarılmaz. Üçüncü taraf marka/karakter veya harici medya indirilmez.

Kontrol araçları: `tools/check-ui-contract-v89.cjs` ve mevcut Düello sunum
uyumluluk aracı. `verification-v89/layout.json`, gerçek kaynak bileşenlerinin
ağsız/sentetik hesaplı başsız tarayıcı denemeleridir; canlı hesap, fiziksel
cihaz veya sunucu tarafı test olarak sunulmaz.
