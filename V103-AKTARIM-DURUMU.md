# V103 aktarım durumu — 31 Ekim 2026

Supabase katalog aktarımı tamamlandı; GitHub kaynak aktarımı hazırlanıyor.

- Hedef depo: https://github.com/theozzyy/Lessogro
- Yeni dal: `codex/derskaydir-v103-education-batch`; hedef `main` için PR.
- 500 yeni gönderi / 500 özgün SVG / 281 bilgi kaynağı; akış 2.182 → 2.682.
- V103-KESFET-KATALOG.sql, dosyaya özel kullanıcı onayıyla Lessogro
  (`dodrflkwjekldjipgbqd`) projesinde bir kez uygulandı.
- SQL SHA-256: `7cbd0f6fb0b732a9e2ada9c8a968f29207191119a47516aa598bd302a0e4767a`.
- Mevcut iki özel kataloğa 500'er kayıt eklendi; tüm alanlar doğrulandı.
  Eski katalog ve fonksiyon/ACL özetleri değişmedi. Makbuz verification-v103/live-catalog.json.
- Şema, Auth, RLS, RPC, eski kayıtlar, kullanıcılar, test/maç geçmişi, ilerleme,
  puan/XP/ödül/giriş ücreti ve Sikke/Mürekkep bakiyeleri değişmedi.
- Main birleştirilmedi; manuel site veya Play dağıtımı yapılmadı.
- Bu veya önceki SQL'leri tekrar çalıştırmayın. Yeni canlı SQL ayrı onay gerektirir.
