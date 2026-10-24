# V86 aktarım durumu

24 Ekim 2026. GitHub hedefi: özel `theozzyy/Lessogro` deposunda
`codex/derskaydir-v86-invite-codes` dalı. Taban main:
`4215d52a01c2b9bdda03237925d87abb2841327f`. Kaynaklar inceleme PR'ına aktarılır;
main birleştirmesi veya site dağıtımı bu işlemin parçası değildir.

## Supabase — henüz uygulanmadı

Lessogro (`dodrflkwjekldjipgbqd`), eu-west-2, PostgreSQL 17.11.
Kullanıcının GitHub/Supabase aktarımı isteğiyle yalnız
`20261024144316_duel_invite_codes_v86.sql` uygulanmak istendi.
SHA-256: `25a47a40138fe6e7c37c92728cf7d5b8fbc6ba8eb86a68571775b674ea6471e4`.

Tam dosya/proje için yenilenen açık onay sonrasında da dahil üç yazma çağrısı SQL sonucu yerine
`McpServerError: Invalid or expired requestState` / `INVALID_ARGUMENT` hatası
döndürdü. Bu hata SQL doğrulama hatası veya açık bir güvenlik reddi olarak
yorumlanmadı. Aynı işlemi belirsiz biçimde tekrar etmek yerine gerçek şema okundu:

- `lessogro_private.duels_v86` yok.
- `duel_code_attempts_v86` tablosu yok.
- `duel_invites_v85.short_code_v86` alanı yok.
- `duel_invite_codes_v86` migration kaydı yok.

V85 ve eski migration'lar yeniden çalıştırılmadı; başka bir yürütme yoluna
geçilmedi. V86 sunucusu hazırmış veya kodla canlı maç doğrulanmış gibi sunulmaz.

## Hazır SQL'in etkisi

Mevcut davet tablosuna kısa kod alanı/kısıt/benzersiz indeks, tek özel deneme
sayacı tablosu, kod/oda yardımcıları ve V86 girişini ekler. Aynı public RPC bu
katmana yönlenir; eski özel girişin doğrudan istemci EXECUTE izni kaldırılıp yeni
özel girişe verilir. Kod dışındaki maç/cevap/puan/Sikke/XP işlemleri aynı V85
işleyicisine devredilir. Yeni Cron, hesap silme veya kullanıcı geçmişi/bakiye
sıfırlama yoktur. Tam SQL repoda; ayrıntılar `DUELLO-KOD-V86.md` içindedir.

Yerel SQL, 10 Sikke kesinti/iade, ses tekilleştirme ve paketleme kontrolleri geçti.
Mobil tarayıcı/işitsel fiziksel cihaz kontrolleri tamamlanmadı. SQL aracı bağlantı
durumu düzeltilmeden başarılı kurulum iddia edilmeyecek.

Ek kontrol: mevcut Supabase CLI oturumu yok (`AccessTokenRequiredError`). Kullanıcıdan anahtar/parola istenmedi; bağlantının yeniden yetkilendirilmesi gerekiyor. GitHub aktarımı PR #29 ile tamamlandı.
