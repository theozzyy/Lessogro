# V57 ilerleme kuralı: izole Supabase doğrulaması

Proje: Lessogro, `dodrflkwjekldjipgbqd`. Çalışma tarihi: 17 Ekim 2026.

**Sonuç: 66 assertion geçti.** Betik: [v57-progression-check.sql](v57-progression-check.sql).

## Gerçekte çalıştırılan kapsam

Canlı veritabanından yalnız `pg_get_functiondef` ile `lessogro_private.account_apply_test(uuid,text)` ve `lessogro_private.account_guard_progression_v53(uuid,text,jsonb)` tanımları, ilgili tabloların sütun metadatası ve etkin DDL olay tetikleyicilerinin tanımları okundu. Hesap satırları okunmadı.

İki fonksiyonun kopyası, aynı gövdeyle `pg_temp.test_apply` ve `pg_temp.test_guard` olarak oluşturuldu. Değişiklikler yalnız ad, `SECURITY INVOKER` ve altı tablo/satır türü başvurusunun `pg_temp` ile sınırlandırılmasıydı. Kopyalama öncesinde kaynak MD5'leri sabitlendi; kalıcı şema başvurusu, dinamik dış çağrı ve geçici alan dışına yazma hedefi kalmadığı denetlendi.

Altı geçici tablo, gerçek tablo metadatasından `CREATE TEMP TABLE ... AS SELECT ... WHERE false` ile boş oluşturuldu: `account_state`, `account_history`, `account_migrations`, `account_lessons`, `account_applied_tests`, `leaderboard_rounds`. Gerçek satır, varsayılan, dış anahtar veya satır tetikleyicisi taşınmadı. Tekilleştirme için yalnız geçici `account_applied_tests(owner_id,client_id)` benzersiz indeksi eklendi. Kontrol sonuçları da ayrı bir geçici tabloda tutuldu.

Tek kurgusal sahip kimliği `00000000-0000-0000-0000-000000000057` kullanıldı. Beş sorunun anahtarları `v57-fixture-q1` … `v57-fixture-q5`, dersler ve makbuzlar da kurgusaldı. Eski tamamlanmış ders nesnesi başlangıç verisine yalnız geçici tabloda kondu ve sonraki her aşamada tam JSON eşitliğiyle korundu.

## Davranış sonuçları

| Durum | Doğrulanan sonuç |
| --- | --- |
| 0 doğru / 5 | Yeni ders tamamlanmadı; global ve ders bazlı `played` sıfır; `pendingFailure.correct=0`. |
| 1 doğru / 5 | Yeni ders tamamlanmadı; sayaçlar sıfır; bekleyen başarısızlık korundu. |
| 2 doğru / 5 | Yeni ders tamamlanmadı; sayaçlar sıfır; aynı beş soruluk canonical kayıt beklemeye alındı. |
| Başka test denemesi | Her başarısızlık aşamasında `FAILED_TEST_REQUIRED`. |
| Aynı test, farklı beş sorudan biri | `FAILED_QUESTION_SET_REQUIRED`. |
| Dört soru, değiştirilmiş soru türü veya soru sırası | `FAILED_QUESTION_SET_REQUIRED`. |
| Aynı test ve aynı sıralı beş soru | Guard kabul etti; cevap alanı gibi ek ayrıntılar canonical anahtar/tür kaydını değiştirmedi. |
| Başarısız makbuzun aynı client kimliğiyle tekrarı | Uygulanmış makbuz sayısı artmadı; `played=0` kaldı. |
| Aynı beş soruda 3 ilk doğru | `pendingFailure` kalktı; `completed=true`, global `played=1`, ders `played=1`, `answered=5`, ders `rounds=1`. |
| Başarılı makbuzun aynı client kimliğiyle tekrarı | Global ve ders `played=1`, `rounds=1` kaldı; uygulanmış makbuz sayısı artmadı. |
| Başarıdan sonra başka test | Guard kabul etti. |
| Eski tamamlanmış ders | Başarısızlık, başarı, tekrar ve history fallback boyunca başlangıç JSON'u aynen kaldı. |
| Sadece history kaydı; 30 gün geriye tarihli modern v53, 2 doğru | Eski tarih başarı kuralını atlatmadı; tamamlanma olmadı, `played=0`, bekleyen başarısızlığın politika zamanı sunucunun `now()` değeri oldu. |
| Sadece history kaydı; 2 ilk doğru + 1 tekrar doğru | Eşik toplam doğruya uygulandı; tamamlanma ve `played=1`, ilk/tekrar sayaçları 2 ve 1 oldu. |
| Cüzdan ve günlük ödül alanları | Kurgusal başlangıç değerleri değişmedi. Gerçek ödül işlemi çağrılmadı. |

## Son SQL yanıtı

```json
{
  "passed_assertions": 66,
  "temporary_relations_removed": true,
  "temporary_functions_removed": true,
  "apply_definition_unchanged": true,
  "guard_definition_unchanged": true
}
```

Betik başarısız assertion durumunda exception üretir. Yukarıdaki yanıt, bütün assertion'lar tamamlanıp `ROLLBACK` çalıştıktan sonraki sorgudan geldi. Son sorgu geçici tabloların, geçici fonksiyonların ve geçici indeksin ilişki tablosuyla birlikte kaldırıldığını; canlı iki fonksiyon tanımının değişmediğini doğruladı.

Kaynak tanım MD5'leri:

- `account_apply_test`: `aea7a9b35316a3a8f6677d1b99256a0e`
- `account_guard_progression_v53`: `ba0673bcccccf99edd7de56515783aba`

İlk denemede, yalnız test betiğindeki `relname` değişkeninin katalog sütunuyla ad çakışması nedeniyle kopyalama öncesi bir SQL hatası alındı. Değişken adı düzeltildi. Yukarıdaki 66 başarılı kontrol düzeltilmiş betiğin sonraki çalışmasına aittir.

## Sınırlar ve güvenlik

Bu çalışma iki canlı fonksiyonun geçici kopyalarının davranışını doğrular. Gerçek kullanıcı oturumu, uygulama arayüzü, tüm RPC zinciri, cevap doğrulayıcının bütün kuralları veya RLS yetkileri için uçtan uca test değildir. Canlı fonksiyonların kendisi çağrılmadı; gerçek tablolarda INSERT/UPDATE/DELETE, kalıcı DDL, izin/RLS değişikliği veya deployment yapılmadı. Kurgusal kayıtlar ve test nesneleri `BEGIN` ile `ROLLBACK` arasında kaldı.

Supabase becerisi okundu. Markdown changelog uç noktası araçta içerik türü nedeniyle açılamayınca [resmî HTML changelog](https://supabase.com/changelog) ve [veritabanı fonksiyonları belgesi](https://supabase.com/docs/guides/database/functions) incelendi. Yakın tarihli HTTP TLS değişikliği Management API ve doğrudan Postgres bağlantılarını etkilemediğinden bu çalışmanın yöntemini değiştirmedi. Geçici tablo ve geri alma davranışı [PostgreSQL CREATE TABLE AS](https://www.postgresql.org/docs/current/sql-createtableas.html) ve [ROLLBACK](https://www.postgresql.org/docs/current/sql-rollback.html) belgeleriyle doğrulandı.
