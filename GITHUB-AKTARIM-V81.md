# DersKaydır V81 GitHub aktarımı

Depo: `theozzyy/Lessogro` (özel). Dal: `codex/derskaydir-v81-content`.
Taban main: `a55847e46f9f45f8cd96c693428201a1d1e21594` (birleştirilmiş V80).

## Kapsam

- Türkçe: 6 ünite/ders/test, 30 soru, 12 akış kartı.
- Tarih: 6 ünite/ders/test, 30 soru, 12 akış kartı.
- İngilizce: 7 ünite/ders/test, 35 soru, 14 akış kartı. A1/A2/B1'e birer,
  B2/C1'e ikişer grup; açık seviye yolları korunur.
- 12 yeni ölçülebilir rozet; mevcut dört rozet ve tarih kayıtları korunur.
- 38 karta özgü SVG ve dosya bazında kaynak/hak kayıtları.
- Yerel model, gerçek renderer/cevap politikası, dar ekran ve izole SQL
  doğrulama raporları. Fiziksel cihaz/canlı hesap testi değildir.
- Her test 5 soru; başarı ≥3/5. Başarısız bitiriş sonraki teste erişim sağlar,
  başarı sayılmaz. Aynı hesap/testte önceki en iyi puan korunur; toplam ≤100.

## SQL sınırı

`supabase/migrations/20261023142613_content_and_milestones_v81.sql` yalnız
inceleme dosyasıdır; bu GitHub aktarımı Supabase işlemi yapmaz. Yeni puanlı
testlerin canlı hesaplarda tanınması katalog SQL'inin ayrıca onaylanmasına
ve uygulanmasına bağlıdır. `V81-SQL-INCELEME.md` etkiyi açıklar.

## Korunanlar ve doğrulama

Eski 3.398 içerik kaydı ve 669 ders yerelde aynı kaldı. Puanlama, dış RPC,
auth, RLS, kullanıcı ilerlemesi, lig/akış animasyonları ve CSS değiştirilmedi.
Aktarımda uygulama testleri yeniden çalıştırılmaz; önceki yerel kanıtlar
`verification-v81/` içinde, dosya hash'leri aktarım manifestindedir.

Rozet tarihleri mevcut hesap bazlı cihaz saklamasındadır; yeni bir bulut
rozet senkronizasyonu eklenmedi. Eski uzun metinlerde 320×568'de 8,75 px,
yatayda 8,25 px okuma sınırı yerel raporda açıkça korunur. Eski soru/görsel
havuzunun tamamı için telif veya bağımsız içerik onayı iddia edilmez.

`vercel.json` güncel main'den alınır; yalnız bu inceleme dalının otomatik
dağıtımı false eklenir. PR main'e birleştirilmez. ZIP/AAB, imza anahtarı,
parola, referans WhatsApp medyası veya kontrol ekran görüntüsü yüklenmez.
Önceki V80 aktarımındaki görsel dışlama sınırı bu görevde değiştirilmez.

`ICERIK-ROZET-V81.md` içindeki “GitHub'a aktarılmadı” ifadesi ilk yerel
teslim anını kaydeder. Sonraki aktarım bu belge, PR ve yerel sonuç kaydıyla
ayrı izlenir. Ayrıntılı içerik/kaynak/lisans ve kontrol dökümü aynı rapordadır.
