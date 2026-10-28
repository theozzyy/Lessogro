# V98 · Düello açılışı ve soru saati

28 Ekim 2026. Kaynak: DersKaydir-duel-timer-v98/dersreels.

## Tamamlananlar

- Açılıştaki eski sonuç sorunu CSS ile gizlenmedi. İlk snapshot'taki geçmiş
  maç, o anda biten maçtan ayrıldı. Geçmiş/“Sonucu aç” korunur; gerçek devam
  eden maç geri yüklenir. Lobiye dönüş, sekmeden ayrılma, yeniden açılış ve
  arka plana geçiş eski sonuç ekranını kendiliğinden geri getirmez.
- “Tekrar oyna” aynı ders/seviye/konuyu hazırlayıp lobiye döner. Kullanıcı
  Arkadaş seç veya Rakip bul'a basmadan kuyruk/davet isteği göndermez.
- Soru saati aynı startsAt/endsAt çiftinden hesaplanır. Poll ve render
  yenilemesi süreyi yeniden başlatmaz. Hazırlık aralığında 21 saniye yazmaz.
  Süre dolunca çubuk tamamen biter; sunucu onayı beklenir. Sonuç/puan istemcide üretilmez.
- Yatay çubuk yeşil başlar; 12–10 saniye arası turuncuya, 7–5 arası kırmızıya
  yumuşak geçer. Parıltı ve çok düşük yoğunluklu nabız son 10 saniyede artar.
  Tüm ekranı/metni/seçenekleri titreten efekt yoktur. Hareket azaltmada nabız kapalıdır.
- Mevcut FocusAudio efekt kanalında 240/200 Hz kısa, düşük seviyeli tik/tak
  tınıları ve sakin bitiş tonu kullanılır. Ses hızı/seviyesi son saniyelerde
  artmaz. Yanıt, bitiş, sekme değişimi, arka plan ve ses kapatma durdurur;
  yeniden bağlanmada kaçırılan sesler topluca çalınmaz. Harici dosya/CDN/ikinci ses motoru yoktur.

## Sunucu ve korunmuş kurallar

Kullanıcı tam V98 SQL dosyasını ayrıca onayladı. Yeni maçlar 20 saniye;
mevcut maçların kayıtlı 15 saniyesi değiştirilmedi. Canlı migration
`20261028131744 / duel_clock_v98`, kaynak SHA-256
`c735fa30495c3ff73d00c97588aee60aa7e5b3cfc8648645584d3b6e4d5b69bc`.
Yalnız iki süre CHECK'i, yeni maç varsayılanı ve üç özel fonksiyonun
süre/metadatası değişti. [Tam etki](V98-SQL-INCELEME.md),
[canlı makbuz](verification-v98/live-database.json).

Maç yine beş soru. Puanlama ifadesi değişmedi: doğru 100 + en fazla 20;
15 saniyede azalan eski hız bonusu korunur. Bu yüzden yeni 20 saniyede
son beş saniyedeki doğru cevap 100 puan alır. Süre aşımı/yanlış 0, eşitlik
kuralları, soru seçimi/sırası, arkadaş/davet, ücret/iade, XP ve Sikke/Mürekkep
kuralları aynıdır. Diğer 104 canlı fonksiyon ve 50 kayıt grubunun özetleri eşleşti.

## Doğrulama

- Gerçek renderer/stiller ve mevcut ses motoruyla yerel Chromium, sentetik RPC:
  320×568, 360×800, 390×844, 430×932, 844×390. Yatay taşma yok; kontroller
  mevcut ana sayfa kaydırmasıyla alt menünün üzerinde erişilebilir.
- Yeni belge/ilk tamamlanmış snapshot, canlı→sonuç, geçmişi açıkça açma,
  kapatma/poll, yeniden oynama, hareket azaltma, sessize alma ve yanıt sesinin
  durması kontrol edildi. [Tarayıcı kanıtı](verification-v98/browser.json).
- Gerçek 20 saniyelik ölçümde 19 tik/tak; yaklaşık 1.001 ms aralıklar ve
  tek bitiş tonu. Çubuk doluluğu tamdan sıfıra indi. Bu sayılar test ölçümüdür;
  gerçek kullanıcı puanı/hesabı değildir. [Ses kapıları](verification-v98/audio.json).
- Yalıtılmış PostgreSQL: aynı dosya iki kez, eski kayıt koruma, 15/20 süreler,
  iki oyuncuda aynı soru/seçenek/son tarih, timeout/sonraki soru, authenticated
  public RPC ile 17. saniyede doğru cevap ve yinelenen isteğin bir kez işlenmesi geçti.
  [Yerel DB kanıtı](verification-v98/database.json).
- Üretim/native varlık hazırlığı ve JavaScript sözdizimi kontrolü çalıştırıldı.
  Yeni APK/AAB veya imza üretilmedi. Fiziksel telefon, cihazda işitme veya iki
  gerçek canlı oyuncu testi yapılmadı. Canlı kullanıcı hesabı/maçı oluşturulmadı.

## Dosyalar ve teslim sınırı

- `duels.js`: sonuç sunumunun yaşam döngüsü, lobi/tekrar oynama ve soru saati.
- `duels.css`: yalnız düello çubuğunun şekli, renkleri ve hafif nabzı.
- `duel-lobby.js`: tekilleşen sakin timeout geri bildirimi.
- `cloze.js`: yalnız ortak ses motorunda düelloya ait tonlar/iptal grubu.
  FocusAudio dışındaki normal test/öğrenme kodu aynı kaldı.
- `sw.js`: uygulama kabuğu önbellek sürümü; `.vercelignore`: yerel SQL/kanıtları
  sunumdan dışlama. Diğer sayfalar, alt menü, varlıklar ve içerikler korunur.
- `tools/check-duel-*-v98.cjs`, eski SFX fixture uyarlaması, AGENTS ve V98 kanıt/belgeleri.
  UI kontrolü mevcut Playwright/Chromium'u, DB kontrolü mevcut PGlite ve yalıtılmış
  sentetik checkpoint'i kullanır. Yeni test çerçevesi/bağımlılık kurulmadı.

**Kaynaklar sonraki kullanıcı isteğiyle [PR #41](https://github.com/theozzyy/Lessogro/pull/41)
üzerinden `codex/derskaydir-v98-duel-clock` dalına aktarıldı.**
23 dosyanın uzak blob özetleri yerel kaynakla eşleşti; diğer 5.256 dosya
korundu. Main birleştirmesi ve frontend/site/Play dağıtımı yapılmadı.
Bu aktarımda Supabase sorgusu/yazması yoktur. Vercel kontrolü dashboard’dan
iptal edilmiş görünüyor. Güncel makbuz V98-AKTARIM-DURUMU.md içindedir.

## Kapsam dışı denetim notları

Canlı advisor taraması 4 güvenlik ve 2 performans notu döndürdü. Öncesinde
aynı tarama alınmadığından yeni/eski karşılaştırması iddia edilmez. Bu işlemde
izinler/RLS veya aşağıdaki kapsam dışı ayarlar değiştirilmedi:
[RLS politika notu](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy),
[anon definer](https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable),
[authenticated definer](https://supabase.com/docs/guides/database/database-linter?lint=0029_authenticated_security_definer_function_executable),
[sızmış parola koruması](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection),
[FK indeksleri](https://supabase.com/docs/guides/database/database-linter?lint=0001_unindexed_foreign_keys),
[kullanılmayan indeks](https://supabase.com/docs/guides/database/database-linter?lint=0005_unused_index).
