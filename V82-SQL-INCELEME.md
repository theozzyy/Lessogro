# V82 SQL incelemesi — 24 Ekim 2026'da uygulandı

> **24 Ekim 2026 güncellemesi:** Kullanıcının açık onayı ve başarılı yalıtılmış
> yerel kontroller sonrasında V81 ve V82 canlıya uygulandı. Güncel kayıt
> `verification-v82/live-sql.json` içindedir. Aşağıdaki
> “uygulanmadı” ifadeleri ilk taslak incelemesinin tarihsel durumudur.
> SQL dosyasını tekrar çalıştırmayın. Gerçek cihaz/hesap arayüz testi ve
> dağıtım bu aktarım sırasında yapılmadı.

Dosya: `supabase/migrations/20261023204344_quests_xp_v82.sql`.
CLI `migration new quests_xp_v82` ile oluşturuldu. Üretici yalnız yerel dosyaya
yazar. Proje `dodrflkwjekldjipgbqd` üzerinde bu görevde yalnız SELECT yapıldı.

## Kurulumun etkisi

Altı yeni özel tablo:

| Tablo | Amaç |
| --- | --- |
| quest_config_v82 | Özelliğin etkinleşme tarihi |
| quest_templates_v82 | 18 özgün görev tanımı; 15 günlük + 3 haftalık |
| quest_post_catalog_v82 | Mevcut 1.831 gönderinin anahtar/ders eşleştirmesi |
| quest_periods_v82 | Kullanıcı/dönem başına değişmez görev ataması |
| quest_post_views_v82 | Kullanıcı/gün/gönderi başına görünürlük sinyali |
| xp_events_v82 | XP ve görev Sikke ödüllerinin tek seferlik makbuzları |

Bu tabloların tamamı `lessogro_private` içinde, RLS açık, istemci tablo
yetkileri kapalıdır. Kullanıcıya bağlı tablolarda Auth hesabı silinince cascade
temizliği vardır. Mevcut kullanıcıları silen, puan/ilerleme sıfırlayan SQL yoktur.

Altı yeni fonksiyon: özel doğrulanmış test okuyucu, açık ders okuyucu, dönem
atayıcı, görev sayacı, yetkili özel giriş ve public invoker sarmalayıcı.
Eski fonksiyonlar `CREATE OR REPLACE` ile değiştirilmez. Puan, test geçişi,
mevcut günlük test Sikke tavanı, oturum açma ve RLS politikaları değiştirilmez.

Public `lessogro_quests_v82(p_post_key text,p_post_at bigint)` sadece authenticated
rolüne açılır. Özel giriş SECURITY DEFINER'dır, kimliği yalnız `auth.uid()` ile
belirler; boş search_path, açık şema adları ve sahiplik kontrolü kullanır.
PUBLIC/anon EXECUTE iptal edilir. Authenticated rolüne özel şema USAGE ve
yalnız bu özel giriş fonksiyonu EXECUTE verilir; yeni tablolar açılamaz.

## Ödül işlenirken gelecekteki yazımlar

Kurulum yeni tablolara tanım/katalog/config ekler. Eski hesap tablolarını kurulum
anında topluca güncellemez. Sonraki **yetkili görev RPC'si** kendi kullanıcısı
için atama/sinyal/XP makbuzları ekler. Yeni Sikke ödülü gerçekten oluşmuşsa,
aynı transaction'da `account_state.wallet_balance` artar ve mevcut
`account_touch` revizyonu ilerler. Eski bakiye temel alınır; sıfırlanmaz.
İstemciden serbest delta kabul edilmez. Tekrarda makbuz çatışır, ek Sikke sıfırdır.

Temel test XP'si yalnız kanıtlı beş soruluk geçmişten bir kez hesaplanır.
Görev/lig ödülleri config tarihinden sonraki uygun etkinlik/dönemler içindir.
RPC lig dönemini kapatmaz; mevcut sunucu finalizasyonuna bağlıdır.

## Onaydan önce gerekenler

1. Dosyanın tamamını ve `tools/quests-v82.sql` şablonunu gözden geçir.
2. Canlıya yazmadan güvenli yerel/staging kopyasında migration ve erişim
   kontrolünü doğrula. V82 dosyası bu görevde veritabanına uygulanmadı.
3. Çift istek/sekme, başarısızlık→başarı (+3 sonra +2), yarım/tekrar test (+0),
   görev Sikke tekilleştirmesi, UID değişimi ve yerel gün/lig hafta sınırını kontrol et.
4. Kapanmamış ligde XP olmamasını, kesinleşen sıralamada derece/katılım
   ödülünün tek anahtarla bir kez işlendiğini kontrol et.
5. Türkçe için mevcut V81 katalog dosyası ayrı bir içerik aktarımıdır;
   otomatik uygulanmaz. Canlı sayımda Türkçe ders yok. İki dosyanın kapsamı
   ayrı incelenmeli, eski migration'lar topluca yeniden çalıştırılmamalıdır.
6. Canlı uygulama için ayrıca açık onay al. Bu belge veya GitHub'a dosya
   yüklemek SQL çalıştırma onayı değildir. Dağıtım bu çalışmanın kapsamı dışıdır.

Başvuru: [Database Functions](https://supabase.com/docs/guides/database/functions),
[RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).
Bu kayıt kaynak incelemesidir; canlı ödül akışının test edildiği anlamına gelmez.
