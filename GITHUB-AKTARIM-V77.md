# DersKaydır V77 — GitHub aktarımı

22 Ekim 2026. Depo: `theozzyy/Lessogro`; inceleme dalı: `codex/derskaydir-v77`.

- V76 PR #20 ana dala birleştirilmiş; taban commit `8366042e6bfe8fdd42052312a37d41da9d3f1f18`.
- Kullanıcıya görünen uygulama adı DersKaydır. Ders beyaz, Kaydır mevcut altın sarısıdır; mevcut font, akış yerleşimi, test/ilerleme ve hesap davranışları korunur.
- Başlıklar, giriş/kayıt, paylaşım/kurulum, PWA adı, Android etiketi, uygulamaya ait kredi metinleri ve public okuma/yasal sayfaları güncellenir.
- Mevcut özgün uygulama simgesindeki harf D olur. Altı mevcut video ve kapaklarında yalnız sahip olunan marka alanı değişir; orijinal sıkıştırılmış ses akışı kopyalanır, ders/altyazı değişmez.
- Üçüncü taraf eser sahipleri ve lisanslar korunur. Tarihsel envanterler ve kaynak SVG'ler korunur; özgün SVG markası sunum kopyasında güncellenir. Güvenli özgün görsele dönüşte kaynak görseldeki tarihsel marka görünebilir. Ayrıntılar: `MARKA-DEGISIMI-V77.md` ve `media-license-brand-v77.json`.
- Teknik paket kimliği `com.konupik.app`, servis URL'leri, e-posta, kullanıcı adları, RPC ve storage kimlikleri değişmez. SQL/Supabase değişikliği gerekmez.
- Aktarım öncesinde değiştirilen 156 mevcut dosyanın taban Git blob kimlikleri ana dal ile eşleşti. Diğer dosyalar mevcut Git ağacından korunarak aktarılır; dosya silinmez.
- `vercel.json` yalnız `git.deploymentEnabled["codex/derskaydir-v77"]=false` ekler; mevcut yönlendirmeler ve diğer dal ayarları korunur.
- Bu aktarımda testler yeniden çalıştırılmaz. Yerel mobil marka önizlemeleri 320/390 px'tir; fiziksel cihaz/canlı hesap doğrulaması değildir. AAB, imzalama anahtarı, parola veya özel hesap verisi eklenmez.
- PR ana dala birleştirilmez; site dağıtımı yapılmaz. `MARKA-DEGISIMI-V77.md` içindeki aktarım yapılmadığı ifadesi ilk yerel teslim anına aittir; bu kayıt GitHub aktarımı kapsamını açıklar.
