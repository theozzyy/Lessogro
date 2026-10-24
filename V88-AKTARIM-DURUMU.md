# V88 aktarım durumu — 25 Ekim 2026

- Hedef depo: özel `theozzyy/Lessogro`.
- V88 kaynak dalı: `codex/derskaydir-v88-auth-mail`; main için PR açılır.
  Son commit/PR makbuzu aktarım tamamlanınca ayrıca kaydedilir.
- Başlangıç main: `b0c055afd5948e766d129c45136c6b2695c925e9`.
  V87 PR #30 kullanıcı tarafından birleştirilmiş; bu ana dalın ağacı V87
  kaynak aktarımıyla aynı (`ceed7c2952a82eeb8fcca59d13dd08e5506b9110`).
- Yalnız V88 değişiklikleri ve güvenli doğrulama belgeleri aktarılır.
  `www`, `node_modules`, tarayıcı profili, ham Auth logu, kişisel e-posta,
  SMTP parolası, anahtar ve yerel özel yardımcı dosyalar aktarılmaz.
- Sentetik ekran görüntüsü `verification-v88/auth-layout.png` otomatik denetimin
  kişisel veri riski gerekçeli reddi nedeniyle yalnız yerelde bırakıldı;
  GitHub'a kaynak kodu ve metin/JSON doğrulama sonuçları aktarılır.
- Supabase için **yeni SQL/migration yok**. V85–V87 tekrar çalıştırılmadı.
  Veritabanı veya canlı Auth/SMTP ayarı değiştirilmedi; e-posta gönderilmedi.
- Kullanıcı, SMTP uygulama parolasını kendi güvenli panelinde güncelleyeceğini
  onayladı. Kaydettiğine veya test ettiğine ilişkin henüz doğrulama yok.
- Son salt okunur Auth logu kontrolünde beş eski signup HTTP500/SMTP535
  kaydı görülüyor; yeni başarılı signup/resend yanıtı yok. Logda başarı
  görünmesi bile tek başına e-posta teslimini kanıtlamaz.
- 53 yerel işlev ve 8 sentetik mobil ekran kontrolü geçti; üretim varlık
  derlemesi başarılı. Kanıtlar `verification-v88/` içindedir.
- Main birleştirmesi, frontend/Play dağıtımı ve gerçek e-posta testi yapılmadı.
  **SMTP kök nedeninin canlıda düzeldiği iddia edilmez.**

Kayıt incelemesi: [V88-KAYIT-RAPORU.md](V88-KAYIT-RAPORU.md).
Güvenli panel adımı: [V88-SMTP-DUZELTME.md](V88-SMTP-DUZELTME.md).
