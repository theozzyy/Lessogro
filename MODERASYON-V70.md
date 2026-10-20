# KonuPik · moderasyon işletim taslağı

20 Ekim 2026 canlı salt okunur denetim: V67 güvenlik migration kaydı var; `lessogro_safety` ve `lessogro_delete_my_account` kurulu, anon çalıştırma yetkisi yok. Moderatör, bildirim ve işlem sayıları **0**. Migration yeniden çalıştırılmadı.

Sahibin bildirdiği ikinci giriş hesabı Auth'ta tam e-posta eşleşmesiyle bulundu; e-postası doğrulanmış ve hesap silinmemiş. Sabit UUID yalnız yerel denetim kaydında tutuldu; yetki atanmadı. Destek adresiyle giriş hesabı aynı olmak zorunda değildir; ilk verilen destek adresi Auth hesabıyla eşleşmemişti.

## Hazır yazılım / eksik insan süreci

- Üretici koşul kabulü, kartın üç noktasından içerik/kullanıcı bildirme, kullanıcı engelleme, özel moderasyon kuyruğu ve UGC gizle/geri aç RPC'leri mevcut.
- Tekrarlanan rapor kimliği sunucuda tekilleştirilir. Sıradan kullanıcı moderatör kuyruğunu okuyamaz. Yerel PGlite senaryoları bunları doğruladı; canlı rapor/engelleme/gizleme işlemi yapılmadı.
- Hazır editoryal ders bildirimi kuyrukta görülebilir, fakat `hide/restore` yalnız `post:` UGC hedefini işler. `fact:` bildirimi editör incelemesi gerektirir; katalog düzeltmesi ayrı kaynak sürümüyle yapılır. Anında tüm hazır dersleri gizleme özelliği varmış gibi sunulmaz.
- Kullanıcı yorumları şu kaynakta cihaz yerelindedir; sunucuya herkese açık yorum servisi varsayılmadı. Yorumlar gelecekte paylaşılırsa moderasyon hedefleri de genişletilmelidir.

## Sahibinin kabul edip başlatacağı süreç

1. Bulunan hesabın sabit UUID'sini sahibi tekrar karşılaştırır; yetki ataması exact SQL ve etkisi ayrıca gösterilip onaylanacak ayrı canlı işlemdir. Bu dosya yetki vermez.
2. Sorumlu kişi/ikame kişi ve gerçek kuyruk kontrol saatleri belirlenir. Taslak öneri: her gün sabah/akşam inceleme; ciddi tehdit/istismar bildirimini önceliklendirme. Bu planın işletilmeye başladığı doğrulanmadı; kullanıcıya kesin müdahale süresi vaat edilmedi.
3. Bekleyen kayıt → içerik ve gerekçe incelemesi → ihlal yoksa gerekçeli kapatma, ihlal varsa UGC gizleme. Yanlış karar için yeniden değerlendirme/geri açma ve `lessogro@gmail.com` üzerinden itiraz kanalı.
4. Telif/kişilik başvurusunda gerekli içerik kimliği, hak iddiası ve iletişim bilgisi alınır; gereksiz kimlik belgesi/parola istenmez. Yetkili kişi gerekçeyi ve yapılan işlemi kaydeder. Acil hukuki yükümlülükler uzmanıyla değerlendirilir.
5. Operatör kimliği, gerçek kontrol çizelgesi, test edilmiş müdahale ve itiraz akışı tamamlanmadan UGC moderasyonu “tamamlandı” sayılmaz.

[Google UGC politikası](https://support.google.com/googleplay/android-developer/answer/9876937) sürekli ve etkili moderasyon gerektirir; yalnız kod/tabloların kurulması yeterli değildir.
