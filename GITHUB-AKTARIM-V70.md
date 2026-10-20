# KonuPik V70 · GitHub aktarımı

20 Ekim 2026. V70 kaynakları ve mağaza taslakları, V69'u içeren güncel main üzerinden ayrı `codex/konupik-v70` dalına hazırlanmıştır. PR taslaktır; main birleştirmesi veya dağıtım yapılmaz. Vercel önizlemesi yalnız bu dal için kapalıdır.

## Kapsam

- Android paylaşım, geri tuşu, yakınlaştırma ve güvenli yerel imzalama hazırlığı; sahte başlangıç beğeni/yorum üretiminin kaldırılması.
- Güncel kanıtı kullanan Play denetimi, Data safety/Console/moderasyon/imzalama belgeleri ve dokuz bilgi kaynağı eki.
- Lisans kaynak kontrol kayıtları ve resmî Met API'sinden 42 mevcut nesne için güncel kamu malı kanıtı.
- `store-assets/v70/` içinde özgün ikon/feature graphic ve dört yerel gerçek-renderer ekran taslağı; fiziksel cihaz çekimi değildir.

## Teslim raporlarının zamanı

`PLAY-HAZIRLIK-V70.md` ve V70 JSON raporları yerel hazırlığın tamamlandığı andaki kayıttır; içlerindeki “GitHub aktarımı yapılmadı” ifadesi o anı anlatır. Bu dal/PR sonraki GitHub aktarımıdır. V67/V69 belgeleri tarihsel olarak korunur.

Release AAB yerelde başarıyla üretildi; **imzasızdır ve bu repoya yüklenmez**. Paket `com.konupik.app`, targetSdk 36, versionCode 2. Console'da paket/kod kullanılabilirliği, imza, gerçek cihaz, gerçek hesap silme, aktif insan moderasyonu, sağlayıcı saklama/aktarım belgeleri ve 613 eksik bilgi kaynağı hâlâ tamamlanmış sayılmaz. Tam rapor: `PLAY-HAZIRLIK-V70.md`.

Keystore, parola, AAB/APK/ZIP, bağımlılık/derleme önbellekleri ve makineye özgü derleme günlüğü aktarılmaz. Supabase'e yazılmaz; yeni SQL/migration gerekmiyor. Mevcut soru, test, medya ve kullanıcı ilerleme veri düzeni korunur. Hazırlanan taslaklar Play onayı veya hukuki/telif garantisi değildir.
