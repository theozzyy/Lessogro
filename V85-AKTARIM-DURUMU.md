# V85 GitHub ve Supabase aktarım durumu

24 Ekim 2026.

GitHub hedefi: özel `theozzyy/Lessogro` deposunda
`codex/derskaydir-v85-friends-duels` dalı, `main` tabanı
`931befe6c78e4d0e6de71f9c3e60752284334def`.
Kaynaklar inceleme PR'ına aktarılır; main birleştirmesi veya site dağıtımı yapılmaz.

Supabase hedefi salt okunur doğrulandı: Lessogro (`dodrflkwjekldjipgbqd`),
eu-west-2, PostgreSQL 17.11. V84 mevcuttur, V85 mevcut değildir.

Kullanıcının GitHub/SQL aktarımı isteği üzerine yalnız
`supabase/migrations/20261024121849_friends_duels_v85.sql` uygulanmak istendi.
Otomatik onay denetimi önceki canlı migration yasağını gerekçe göstererek işlemi
reddetti. **V85 uygulanmadı.** Sonraki salt okunur kontrolde RPC ve arkadaş tablosu
yoktu, V85 Cron işi sayısı sıfırdı. Yürütmeyi başka yoldan deneme yapılmadı.

Dosyanın SHA-256 değeri:
`cf242dd1815bccd85c90ce71c666a8ee49923a12358eab3a43d4fdadd2c5de78`.
Tam SQL repoda ve kaynak paketindedir. Etkilerin ayrıntısı
`DUELLO-V85-TESLIM.md` içindedir: 12 yeni özel tablo, yeni RPC/yardımcılar,
engelleme tetikleyicisi, 583 mevcut ders/2.613 mevcut soruluk düello kataloğu
ve dakikalık bakım Cron işi. Mevcut kullanıcı kayıtları sıfırlanmaz; yetkili
maç işlemleri belirtilen kurallarla Sikke kesintisi/iadesi ve XP yazabilir.

Canlı kurulum için bu tam dosya ve hedef proje adıyla ayrı açık onay gerekir.
Onay olmadan tekrar yürütülmeyecek; eski migration'lar topluca çalıştırılmayacak.
SQL kurulmadan yeni Arkadaşlar/Düello özellikleri canlı kullanıma hazır sayılmaz.

Yerel SQL/doğrulama kanıtları `verification-v85/` içindedir. Gerçek iki hesap,
fiziksel cihaz, çok bağlantılı yük/ağ ve mobil görsel kontrolü henüz tamamlanmadı.
