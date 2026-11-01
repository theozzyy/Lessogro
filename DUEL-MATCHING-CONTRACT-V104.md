# V104 düello sözleşmesi

- Sunucu otoritesi mevcut `public.lessogro_duels_v85` → özel V87/V86/V85
  zinciridir. Yeni servis, Edge Function, public tablo veya alternatif eşleştirici yoktur.
- `*` ders, seviye ve konu alanlarının her birinde bağımsız jokerdir. Eski
  istemcideki yalnız `course='*', level=''` birleşimi geriye uyumluluk için
  seviye jokeri sayılır. Yeni seçimde ders Tümü iken seviye jokeri `*` gönderilir.
  Açıkça seçilmiş B1/9. Sınıf gibi düzeyler ders Tümü seçilince korunur.
- Adaylar mevcut ortak açık havuz çözümleyicisinden geçer. İki oyuncunun başarı
  ortalaması seçilecek aynı ders ve seviyede hesaplanır; eski 15–100 puanlık
  bekleme ile genişleyen eşik korunur. Sıralı ilk 12 geçersiz adaya takılınmaz.
- Kuyruk yazmaları ortak transaction kilidini önce alır; sonra mevcut sıralı
  oyuncu/hesap kilitleri alınır. Tekil üyelik ve idempotent istek/ücret defteri korunur.
- Kuyruğa giriş ve heartbeat eşleştirir; aktif açılış/reconnect status isteği
  de mevcut kuyruğu yeniler. İptal yalnız kendi kuyruğunu siler; yeni maç kurmaz.
- Kurulan maçta tek ders/seviye/konu ve bir kez seçilmiş beş kimlik/sıra bulunur.
  Aynı sunucu maç kaydı iki istemciye gider. Soru süreleri ve puanlar istemciden alınmaz.
- Eşleşme bulunduğunda ekran otomatik `confirming` durumuna geçer. Mevcut ücret
  kuralı gereği her iki oyuncu 10 Sikke onayı verir; ikinci onayda tek tahsilat,
  ardından kanonik geri sayım ve oyun otomatik başlar. Kuyruk iptali tetikleyici değildir.
- RLS açık özel tablolara doğrudan istemci erişimi açılmaz. Realtime yayını mevcut
  kurulumda yoktur. Kuyrukta 3 sn, canlı maçta 1,2 sn, boş lobide 8 sn kontrollü
  RPC yenilemesi; arka planda durma, hata geri çekilmesi ve yeniden bağlanma korunur.
- İstekler hesap/oturum içinde sıralanır; eski epoch/owner yanıtı yeni hesabı
  değiştiremez. Cevap gönderilirken seçim kilitlenir. Sunucu yalnız kişinin kendi
  seçimini geri verir; doğru cevap ve iki tarafın doğruluk/puanı reveal aşamasına bağlıdır.
- Canlı maç ve geri sayımda normal alt menü gizlenir; diğer sayfada/sonuçta geri gelir.
  Seçim, skor, bakiye ve süre örnek değerlerden değil mevcut kaynaklardan gelir.
- Eski baykuşun hak belirsizliği için kullanıcının önceki bekletme kararı sürer.
  Dosya değiştirilmez, yeniden etkinleştirilmez ve yeni maskot eklenmez.
- İlk yerel teslimden sonra kullanıcı bu tam SQL'i ayrıca onayladı. Onaylı dosya
  Lessogro'ya bir kez uygulandı; makbuz verification-v104/live-install-status.json.
  Normal migration aracı iki kez süre aşımı verdiğinden aynı dosya execute_sql
  yoluyla çalıştı. Ek history kaydı yazılmadı; history boş diye tekrar çalıştırmayın.
  Yeni canlı SQL tam dosyaya özel onay gerektirir. Main/site/Play dağıtımı yapılmaz.
