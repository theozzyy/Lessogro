# KonuPik V65 — GitHub ve katalog aktarımı

20 Ekim 2026. Kaynak kod bu güncelleme dalına aktarılır; main birleştirmesi ve site/Play dağıtımı yapılmaz. Vercel önizleme dağıtımı bu dal için kapalıdır.

KonuPik / com.konupik.app / targetSdk 36. Üretim AAB derlemesi başarılı; çıktı imzasızdır. Anahtar, parola, node_modules, yerel SDK yolu veya derleme önbelleği depoya eklenmez. Ayrıntılar KONUPIK-ANDROID-V65.md ve V65-DOGRULAMA.json dosyalarında.

## Supabase durumu

Kullanıcının bu aktarıma özel açık onayıyla V64-ICERIK-KATALOG.sql, doğrulanmış Lessogro projesi dodrflkwjekldjipgbqd üzerinde uygulandı. 30 yeni soru, 6 beş soruluk ders/test, 30 hızlı-test katalog kaydı ve tek v64-content işareti doğrulandı. Bu katalog aktarımı yalnız yeni kayıt ekler; kullanıcı hesabı/cüzdanı/geçmişi ve mevcut sorular/testler değiştirilmez. Tarihsel V64/V65 raporlarının “uygulanmadı” bilgisi önceki teslim anını anlatır; bu dosya güncel aktarım durumudur.

Hesap silme/UGC migration'ı uygulanmadı. Yeni arayüz yayımlanmadan koşul kabulü zorunluluğunu sunucuda açmak, mevcut canlı sürümün içerik paylaşımını engelleyebilir. İlgili migration ayrıca gözden geçirilip uyumlu istemci yayınıyla birlikte planlanmalıdır. Bu görevde moderatör ataması veya hesap silme yapılmadı.

## Yayın öncesi

Play paket kimliği kullanılabilirliği, imzalama ve gerçek Android cihazda giriş/eşitleme/test ilerleme kontrolleri tamamlanmış sayılmaz. Backend silme/UGC kurulumu ve çalışan canlı silme URL'si de ayrıca tamamlanmalıdır.
