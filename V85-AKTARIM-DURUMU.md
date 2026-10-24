# V85 GitHub ve Supabase aktarım durumu

24 Ekim 2026.

## GitHub

Özel depo `theozzyy/Lessogro`, dal `codex/derskaydir-v85-friends-duels`.
[PR #28](https://github.com/theozzyy/Lessogro/pull/28) açıldı ve bu sohbete eklendi.
Main birleştirmesi veya frontend/site dağıtımı yapılmadı. İlk aktarımda 18 dosyanın
yerel Git blob özeti uzak dosyayla aynıydı. Ardından canlı kurulum makbuzu eklendi.

## Supabase — uygulandı

Lessogro (`dodrflkwjekldjipgbqd`), eu-west-2, PostgreSQL 17.11.
Tam dosya/proje için ayrı açık kullanıcı onayı alındı ve yalnız V85 uygulandı:

- Kaynak dosya: `supabase/migrations/20261024121849_friends_duels_v85.sql`.
- SHA-256: `cf242dd1815bccd85c90ce71c666a8ee49923a12358eab3a43d4fdadd2c5de78`.
- Canlı migration: `20261024135546_friends_duels_v85`.
- 12 özel tablo, gerçek RPC/yardımcıları, engelleme tetikleyicisi,
  583 mevcut ders/2.613 mevcut soruluk katalog kuruldu.
- `derskaydir-duels-v85` Cron'u dakikada bir çalışır; canlı başarı kayıtları okundu.
- Mevcut 45 fonksiyon ve bakiye/test/XP/lig kayıtları kurulum karşılaştırmasında
  değişmedi. Yeni tablolar RLS açık, doğrudan anonim/kullanıcı SELECT izni kapalı.
- Anonim ve geçerli oturumsuz RPC çağrıları salt okunur kontrolde reddedildi.

Makbuz: `verification-v85/live-database.json`. Eski migration'lar yeniden
çalıştırılmadı; hesap, geçmiş, bakiye veya ilerleme sıfırlanmadı.

İlk kurulum isteği otomatik onay denetimince önceki canlı değişiklik sınırı
gerekçesiyle reddedilmişti. Ardından kullanıcı bu tam dosya/projeyi açıkça
onayladı; ikinci denemede migration başarıyla kuruldu.

## Kalan doğrulama

Canlı sentetik Auth/oturum/maç yazma testi, migration onayının bu ilave test
yazımlarını açıkça kapsamadığı gerekçesiyle otomatik denetim tarafından reddedildi.
Test yürütülmedi; test hesabı oluşturulmadı. Salt okunur kontroller tamamlandı.
İki gerçek oyunculu uçtan uca maç, fiziksel cihaz, çok bağlantılı yük/ağ ve mobil
görsel kontrolü henüz tamamlanmadı. Yerel RPC/regresyon kanıtları ayrı tutulur.

Yeni arayüzün canlı olması için PR'ın ayrıca birleştirilmesi ve frontend'in
dağıtılması gerekir; bu işlemler yapılmış gibi raporlanmaz.
