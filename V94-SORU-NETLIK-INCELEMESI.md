# V94 — altı yeni sorunun netlik düzeltmesi

V94 ana kurulumu tamamlandı. Son gözden geçirmede iki somut belirsizlik bulundu:
`v94-a2prep-12` için konum anlatan **through** da kullanılabilir;
`v94-c1register-13` yönergesi birden fazla resmî ifadeye açık kalmıştı.
Benzer kapsam riskini önlemek için `v94-c1register-07/10/16/25` yönergeleri de
istenen nesne, zaman, kapsam veya çıkarım sınırını açıkça belirtecek biçimde daraltıldı.

- Dosya: supabase/migrations/20261026143807_duel_question_clarity_v94.sql
- SHA-256: 834c0c00b0a9337c57abfb90d8880e454b13b517cfe270889152342a8bcb35b6
- `duel_questions_v85`: 5 soru kökü, 1 yanlış seçenek; doğru cevaplar aynı.
- `duel_question_scopes_v93`: aynı 6 kayda netlik kontrolü provenance notu.
- Kanonik cevap/kimlik, soru adedi, maç, sonuç, puan, Sikke/Mürekkep/XP,
  normal ders, diğer eski sorular, fonksiyonlar veya izinler değişmez.
- Tek transaction; bir anahtar daha önce herhangi bir maçta kullanılmışsa
  bütün işlem durur. Eşzamanlı yeni maç yazımı kontrol süresince bekletilir.
- Başarılı tekrar işlem çoğaltmaz. Beklenmedik mevcut metin veya geçersiz
  cevap kontrolü bütün düzeltmeyi geri alır.
- Tam önce/sonra kayıtları tools/duel-questions-v94-clarifications.json içindedir.
- Canlıya uygulanmadı; dosya özelinde açık onay bekler. Ana V94 SQL'i değiştirilmedi.
