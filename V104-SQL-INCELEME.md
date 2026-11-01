# V104 SQL — kaynak ve uygulama durumu

Yalnız `supabase/migrations/20261101112903_duel_matching_v104.sql` dosyası
kullanıcının dosyaya ve projeye özel açık onayıyla bir kez uygulandı.
SHA-256: `fb64e40a3b6fdcfb67bece7e0653d4669708921a5153526802331f29bf54bad3`.

Beş mevcut özel fonksiyon güncellenir: ortak kapsamda aday/başarı seçimi,
kuyruk ve temizlik kilit sırası, kendi cevap seçiminin geri yüklenmesi ve sürüm
metadatası. Yeni tablo, izin, servis veya içerik eklenmez. Mevcut soru sayısı,
süre, puanlama, iki onayda ücret, ödül, bakiye ve geçmiş kuralları korunur.

Normal migration aracı confirmation expired döndürdüğü için aynı onaylı dosya
execute_sql ile tek transaction olarak çalıştırıldı. Ek migration-history
INSERT/repair yapılmadı; history boş diye tekrar çalıştırmayın. SQL başlığındaki
LOCAL DRAFT ifadesi tarihsel onay girdisidir; onaylı dosya değiştirilmedi.

Durum: verification-v104/live-install-status.json. Ayrıntılı canlı sorgu
özetleri ve özel veritabanı metadatası bu GitHub paketine dahil değildir;
yerel çalışma alanında tutulur. Gerçek iki oyunculu/fiziksel cihaz testi yapılmadı.
Yeni canlı SQL için ayrıca dosyaya özel onay gerekir.
