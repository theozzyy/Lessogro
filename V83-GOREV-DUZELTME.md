# V83 — Görev ve XP yükleme hatası

24 Ekim 2026. Proje: Lessogro `dodrflkwjekldjipgbqd`.

## Bulunan nedenler

Canlı Postgres günlüklerinde görev RPC'si için iki ayrı hata vardı:

- `57014`: ders/seviye ön koşullarını her ders çifti için yeniden hesaplayan
  `quest_open_lessons_v82` sorgusu API'nin 8 saniyelik zaman aşımını aşıyordu.
- `42501`: özel `lessogro_private` şeması için authenticated USAGE izni yoktu.
  Günlüklerde sonraki eski kurulum SQL çalıştırmaları da görülüyordu; bu
  dosyaların genel REVOKE komutları yeni izni kaldırabilir.

İstemci bunları genel bir bağlantı hatası metniyle gösteriyordu. Sorun bir
eksik görev şablonu veya yeni migration'ı tekrar çalıştırma ihtiyacı değildi.

## Düzeltme ve canlı durum

Onaylanan `supabase/migrations/20261023221353_quests_loading_fix_v83.sql`,
canlı migration `20261023221743_quests_loading_fix_v83` olarak uygulandı.

Yalnız açık ders yardımcı fonksiyonu değişti: dersin yolu bir kez hesaplanır,
karşılanmamış ilk ön koşul sınırı bulunur. authenticated şema USAGE izni geri
verildi ve PostgREST şeması yenilendi. Zaman aşımı sınırı yükseltilmedi.
Public RPC invoker olarak, altı özel tablo RLS açık ve doğrudan erişime kapalı kaldı.

Mevcut V81/V82 dosyaları değiştirilmedi veya tekrar uygulanmadı. Yeni tablo,
veri sıfırlama, puan/ödül kuralı, içerik, frontend tasarımı veya dağıtım yoktur.

## Kontroller

- Yalıtılmış PGlite: izin hatası önce yeniden üretildi, düzeltmeyle kalktı.
  İlk authenticated görev yanıtı 109 ms; 8 saniye sınırı içinde başarılı.
- Eski/yeni erişim kuralı, canlı 7 hesabın 4.816 ders eşleşmesinde salt okunur
  karşılaştırıldı: her ikisinde 245 açık eşleşme, farklılık 0.
- Canlı authenticated rolü ve 8 saniye sınırıyla yedi hesap için görev RPC'si:
  her hesapta üç günlük ve üç haftalık görev, geçerli istemci alanları ve doğru
  hesap kimliği; yanıtlar 186–284 ms. Bütün tanı çağrıları ROLLBACK ile geri alındı.
- Bakiye ve ilerleme hash'leri aynı kaldı; tanıdan kalan görev/XP/gönderi
  satırı yok. 73 fonksiyondan yalnız açık ders yardımcısının hash'i değişti.
- Mevcut 5 soru / 3 doğru, başarısız test sonrası devam, 30 + 70 = 100 tavanı,
  tekrar istekte +0, tek sefer XP/Sikke ve lig ödülü yerel regresyon kontrolü geçti.
- Anon RPC kapalı, authenticated RPC açık, özel XP tablosuna doğrudan SELECT
  kapalı. Mevcut danışman uyarılarının sayısı değişmedi.

Kanıt: `verification-v83/results.json`. Canlı RPC kontrolü yönetici SQL oturumunda
authenticated rolüyle yapıldı; gerçek HTTP oturumu, tarayıcı veya fiziksel cihaz
kontrolü yapılmış gibi değerlendirilmemelidir. Görevler ekranında “Yeniden eşitle”
aynı mevcut RPC üzerinden güncel yanıtı alır; frontend dağıtımı gerekmez.

Başvuru: [Supabase zaman aşımı](https://supabase.com/docs/guides/database/postgres/timeouts),
[fonksiyon izinleri](https://supabase.com/docs/guides/database/functions#function-privileges).
