# Lessogram v39 — Doğru ders sırası ve mobil kart düzeni

v38 üzerine Test/ders yolunun filtre sırası, yarım kalan oturum yerleşimi, oynat/devam yönlendirmesi ve mobil kartları düzeltildi. Sikke ve Mürekkep mevcut kaynak kapsülündedir; gerçek ders ve kullanıcı ilerlemesi kullanılır.

## Kurulum

Tam ZIP içindeki **dersreels** klasörünün içeriğini proje köküne aktarın. v38 üzerine güncelleme yapıyorsanız **cloze.js**, **learning-path.js**, **path-screen.css** ve **sw.js** dosyalarını değiştirin.

- Kurulum ve değişiklikler: [DERS-FILTRE-MOBIL-KILAVUZU.md](DERS-FILTRE-MOBIL-KILAVUZU.md)
- Dört dosyanın eksiksiz kodu: [KOPYALA-YAPISTIR.md](KOPYALA-YAPISTIR.md)

Yeni SQL veya Supabase ayarı gerekmez. Önbellek sürümü **lessogro-v39**. Paket canlı siteyi kendiliğinden yayımlamaz. Yayın sonrası PWA/sekmesini kapatıp yeniden açın; kullanıcı verilerini silmeyin.

## Yeni görünüm

Seçili ders ve konu; başlık, alt başlık, ilerleme, ünite ve kartları belirler. Başka derste kalan test ilk kartın ardından kendi adıyla **Yarım kalan ders** bölümündedir. Aynı seçimdeki oturum kendi kartında soru ilerlemesini gösterir. Dairesel oynat ve **Devam et**, aynı dersin başlat/devam akışını kullanır. Kilitler ve ön koşullar korunur.

Mobilde başlık ve bütün konu etiketleri tam genişliktedir; eylemler metinden sonra gelir. Uzun ders adları kelime ortasından bölünmez. Baykuş, kaynak kapsülü ve alt gezinme korunur.

Kaynak panelinde mevcut reklam ödülü, yenilenme süresi, onaylı **30 Sikke → +1 Mürekkep** ve ücretsiz alıştırma bulunur. Ekonomi, mürekkep, beş soruluk test, puan/lig, ders tamamlama ve pratik kuralları aynıdır. Ana sayfanın v37 araması, içerik akışı, müzik ve alt gezinme korunur.

İzole yerel tarayıcıda başlat/devam, farklı ders taslağı, konu filtresi, tekrar onay ve mürekkep sıfırken doğru derse dönüş kontrol edildi. 320, 360, 390, 428 ve 768 px genişliklerde mobil yerleşim incelendi; yatay taşma veya Astronomi adında bölünme görülmedi. JavaScript sözdizimi ve değişiklik kapsamı ayrıca kontrol edildi. Fiziksel telefon veya canlı Supabase yazma testi yapılmadı.

## Önceki sürüm belgeleri

- Ana sayfa ders araması: [ARAMA-AKIS-KILAVUZU.md](ARAMA-AKIS-KILAVUZU.md)
- Kompakt mürekkep: [KOMPAKT-MUREKKEP-KILAVUZU.md](KOMPAKT-MUREKKEP-KILAVUZU.md)
- Mürekkep ve güvenli ekonomi: [MUREKKEP-KILAVUZU.md](MUREKKEP-KILAVUZU.md)
- Ders/test modeli: [DERS-YOLU-KILAVUZU.md](DERS-YOLU-KILAVUZU.md)

Bu belgeler kendi sürümlerini anlatır; v39 kurulumu için DERS-FILTRE-MOBIL-KILAVUZU.md dosyasını kullanın.
