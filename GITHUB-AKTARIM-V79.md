# DersKaydır V79 — GitHub aktarımı

23 Ekim 2026. Depo: `theozzyy/Lessogro`; inceleme dalı:
`codex/derskaydir-v79-profile-tests`.

## Aktarılan kapsam

- V78 PR #22 ana dala birleştirilmiştir. Taban commit
  `06a2edd6b8bc5168bfd1feabf65664582725ec5a`; ağaç
  `eedbaf463747e062b710efb5e170e23b00bacc2e`.
- Profilde kısa ilerleme özeti ve küçük rozet şeridi; ayrıntı görünümünde
  gerçek sayaçlar, aynı rozet koşulları/durumları ve korunmuş kayıt tarihleri.
- Ligde ek sabit “Senin sıran” tekrarı kaldırılır. Podyum, normal sıralama,
  mevcut puan hesabı ve alt gezinme korunur.
- Başarısız testin tekrarı isteğe bağlıdır. Sıralı erişim bitirilmiş denemeyi
  dikkate alır; başarısız test başarılı/tamamlanmış ders olarak sayılmaz.
  Gerçek kurs/sınıf yolu ve henüz bitirilmemiş önceki test koşulları korunur.
- Testler 5 soru, başarı eşiği en az 3 doğrudur. Aynı UID/test için mevcut
  en iyi puandaki artış ve en fazla 100 puan kuralı korunur. Aynı kaydın
  tekrar gönderiminde sonuç ekranı uygulanan yeni katkıyı +0 gösterir.
- Eğitim metinleri, sorular, cevaplar, kimlikler, medya/lisanslar, rozet
  kriterleri ve Sikke/Mürekkep ekonomisi değiştirilmez.

## SQL uygulanmadı — yalnız inceleme dosyası

Kullanıcı bu aktarımda da **SQL yalnız GitHub'da dosya olsun** dedi.
`supabase/migrations/20261022215720_optional_failed_tests_v79.sql`
kopyalanır; **Supabase'e uygulanmaz**. SQL SHA-256:
`bbe823bb18a2c0c642f4cc6c4c37157e8f6bb6f27be50b402e007b787ff74a69`.

Bu dosya dört mevcut özel fonksiyonun gövdesini değiştirmek üzere hazırlanmıştır.
Tablo, sütun, RLS/grant, puanlama RPC'si veya geçmiş veri değişikliği içermez.
Tam kod/fark: `V79-SQL-INCELEME.md` ve `V79-SQL-TAM-FARK.diff`.

Canlı eski başarısızlık kilidi henüz değiştirilmediği için bulut hesaplarının
yeni erişiminin canlıda düzeldiği söylenemez. Etkilenen geçiş için V79 sunucu
uyumluluğu gereklidir; istemci bu durumun uyarısını gösterir.

## Önceden yapılmış doğrulamalar

- Yerel Chrome 320/360/390/430 px × koyu/açık tema; büyük yazı; gezinme,
  profil sekmeleri, avatar seçici, çerçeveler ve lig podyumu. JS hatası yok.
- 669 ders havuzunda 5 soruluk oturum ve 3/5 başarı eşiği.
- Yalıtılmış sentetik profil kayıtlarında aynı sayımlar ve korunmuş rozet tarihi.
- Gerçek uygulama renderer'ında 2/5 sonuçtan sonraki farklı teste geçiş.
- Geçici yerel PostgreSQL'de aynı mevcut puan RPC'leriyle 30→20: +0/30,
  30→100: +70/100, tekrar: +0, aynı makbuz: +0, diğer test: bağımsız +100.
  Değişmeyen iki puanlama fonksiyonunun hash'leri doğrulandı.
- Yerel SQL kontrolünde başarısızlık sonrası erişim, korunmuş ön koşullar,
  aynı soru kümesi ve iki kez çalıştırma incelendi. Canlı test değildir.
- Bu aktarımda testler yeniden çalıştırılmaz. Fiziksel Android/canlı hesap
  doğrulaması, AAB veya Play işlemi yapılmaz.

`verification-v79/` içindeki fixture görüntü ve kayıtları sentetik veridir;
gerçek kullanıcı başarıları değildir. Tam rapor: `PROFIL-TEST-V79.md`.

## Aktarım sınırı

PR ana dala birleştirilmez. `vercel.json` yalnız bu inceleme dalının otomatik
dağıtımını kapatır; mevcut yönlendirmeler ve diğer dal ayarları korunur.
Depoda GitHub Actions workflow dosyası görülmedi. SQL çalıştırma, site dağıtımı
ve Supabase değişikliği yapılmaz. İlk yerel teslim manifest/raporundaki
“GitHub'a aktarılmadı” kaydı ilk teslim anına aittir; bu belge sonraki aktarımı kaydeder.
