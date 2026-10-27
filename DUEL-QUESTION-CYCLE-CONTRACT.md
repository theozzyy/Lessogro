# Düello soru havuzu ve kalıcı tekrar döngüsü — V95

- Düello maçında sunucu bir kez 5 kimlik ve sıra seçer; mevcut maç kaydı
  bu sırayı iki oyuncuya taşır. İstemciden soru/puan/süre seçimi kabul edilmez.
- İngilizce B1 için öğrenme derslerinin `fact_keys` listeleri düello seçimine
  katılmaz. Ayrı `duel_questions_v85` + `duel_question_scopes_v93` havuzu
  kullanılır. Yeni sorular mevcut açık dersin erişimini miras alır; dersi
  açmaz, tamamlamaz veya onun beş sorusunu değiştirmez. Diğer ders havuzlarının
  eski erişim ve konu eşleştirmesi korunur.
- Konu/seviye için birbirinden ayrı soru aileleri sayılır. Aynı kökün farklı
  kimliği veya editoryal olarak belirlenmiş küçük sözcük varyasyonu, aynı
  tekrar ailesidir. `provenance.repeatFamilyV95` yalnız incelenen eşdeğerler
  için atanır; bilinmeyen soruları otomatik anlam etiketleriyle birleştirmeyin.
- Mevcut erişilebilir ortak havuzda önce bu çiftin hiç görmediği aileler;
  bunlar arasında iki oyuncunun da görmediği sorular seçilir. Çift havuzu
  tükendiğinde en az kullanılmış, sonra en uzun süredir görülmeyenler gelir.
  Yeni eklenen veya yeni açılan sorular görülmemiş olarak döngüye katılır.
- Kullanım, sunucu soruyu görünür soru aşamasına getirdiğinde kaydedilir.
  Onay/bekleme ekranı, başlamayan iptal veya yalnız seçim/status isteği
  kullanım sayılmaz. Kısmi maçta yalnız açılmış sorular sayılır. Aynı maç/soru
  makbuzu bir kez işlenir; anketleme, cevap tekrarı veya migration tekrarı
  sayacı çoğaltmaz. Teknik iptalde gerçekten açılmış sorular yine görülmüştür;
  bu kullanım kaydı ücret veya ödül yazmaz.
- Küçük özet `duel_question_usage_v95` içinde çift + ders + seviye + konu +
  aile için sayı/son görülme zamanıdır. Ayrıntılı maça bağlı makbuzlar eski
  maç temizliğiyle silinir; özet 90 günlük maç temizliğiyle sıfırlanmaz.
  İki hesaptan biri silinince özet FK ile silinir. Eski temizlenmiş maçların
  geçmişi geri üretilemez; kurulumda yalnız hâlen mevcut açılmış maçlar taranır.
- Yeni iki tablo özel şemada, RLS açık ve doğrudan istemci erişimi kapalıdır.
  Yeni yardımcılar invoker'dır ve public/anon/authenticated çalıştıramaz.
  Mevcut tek yetkili RPC giriş ve kullanıcı/maç kilitleri korunur.
- 5 × 15 saniye, doğru/hız puanı, iki kabulde 10 Sikke, ücretsiz arkadaş maçı,
  iade, XP sınırı, davet kodu, normal test/lig/ilerleme mantığı değiştirilmez.
- Kalıcı regresyon ölçütleri: üç B1 konusunda altı maçta 30 ayrı aile,
  yedincide en eski beş; ters oyuncu sırası, farklı rakiplerin ortak geçmişi,
  kısmi gösterim, aynı makbuz, iptal, eski maç temizliği ve iki oyuncunun aynı
  kimlik/sıra/süresi. Yerel kanıtlar fiziksel cihaz veya canlı iki oyuncu değildir.

V95 SQL tam dosya özelindeki açık onayla 27 Ekim 2026 tarihinde canlıya uygulandı.
Geçmiş `20261027113133 / duel_question_cycle_v95`; onaylı kaynak hash'i eşleşti.
Canlı doğrulama verification-v95/live-database.json, kurulum deployment.json
içindedir. Bu migration'ı veya V94/eski migration'ları tekrar çalıştırmayın.
