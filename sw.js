/* DersKaydır — Service Worker (v63)
   Uygulama kabuğu: önce ağ, çevrimdışıysa önbellek (eski sürüm app.js/style.css'in takılı kalmasını önler).
   Müzik/görsel isteklerine DOKUNMAZ. */

const CACHE = 'derskaydir-v102-education-batch';
// Üretilmiş sayfalar yalnız kendi cache anahtarıyla saklanır.
// PUBLIC_READING_ROUTES_BEGIN
const READING_PAGES = Object.freeze({
  "/dersler": "okuma/index.html",
  "/okuma/index.html": "okuma/index.html",
  "/dersler/matematik": "okuma/matematik/index.html",
  "/okuma/matematik/index.html": "okuma/matematik/index.html",
  "/dersler/matematik/kosullu-olasilik-tablosu": "okuma/matematik/kosullu-olasilik-tablosu.html",
  "/okuma/matematik/kosullu-olasilik-tablosu.html": "okuma/matematik/kosullu-olasilik-tablosu.html",
  "/dersler/matematik/diziler-modelleme": "okuma/matematik/diziler-modelleme.html",
  "/okuma/matematik/diziler-modelleme.html": "okuma/matematik/diziler-modelleme.html",
  "/dersler/matematik/rasyonel-esitsizlik-sinir": "okuma/matematik/rasyonel-esitsizlik-sinir.html",
  "/okuma/matematik/rasyonel-esitsizlik-sinir.html": "okuma/matematik/rasyonel-esitsizlik-sinir.html",
  "/dersler/matematik/agirlikli-karisim": "okuma/matematik/agirlikli-karisim.html",
  "/okuma/matematik/agirlikli-karisim.html": "okuma/matematik/agirlikli-karisim.html",
  "/dersler/matematik/parabol-kisitli-minimum": "okuma/matematik/parabol-kisitli-minimum.html",
  "/okuma/matematik/parabol-kisitli-minimum.html": "okuma/matematik/parabol-kisitli-minimum.html",
  "/dersler/psikoloji": "okuma/psikoloji/index.html",
  "/okuma/psikoloji/index.html": "okuma/psikoloji/index.html",
  "/dersler/psikoloji/ornekleme-yanliligi": "okuma/psikoloji/ornekleme-yanliligi.html",
  "/okuma/psikoloji/ornekleme-yanliligi.html": "okuma/psikoloji/ornekleme-yanliligi.html",
  "/dersler/psikoloji/cift-kor-beklenti": "okuma/psikoloji/cift-kor-beklenti.html",
  "/okuma/psikoloji/cift-kor-beklenti.html": "okuma/psikoloji/cift-kor-beklenti.html",
  "/dersler/psikoloji/pekistirme-tarifeleri": "okuma/psikoloji/pekistirme-tarifeleri.html",
  "/okuma/psikoloji/pekistirme-tarifeleri.html": "okuma/psikoloji/pekistirme-tarifeleri.html",
  "/dersler/psikoloji/sinyal-karar-olcutu": "okuma/psikoloji/sinyal-karar-olcutu.html",
  "/okuma/psikoloji/sinyal-karar-olcutu.html": "okuma/psikoloji/sinyal-karar-olcutu.html",
  "/dersler/kimya": "okuma/kimya/index.html",
  "/okuma/kimya/index.html": "okuma/kimya/index.html",
  "/dersler/kimya/sinirlayici-bilesen-verim": "okuma/kimya/sinirlayici-bilesen-verim.html",
  "/okuma/kimya/sinirlayici-bilesen-verim.html": "okuma/kimya/sinirlayici-bilesen-verim.html",
  "/dersler/kimya/seyreltme-hacim-ayrimi": "okuma/kimya/seyreltme-hacim-ayrimi.html",
  "/okuma/kimya/seyreltme-hacim-ayrimi.html": "okuma/kimya/seyreltme-hacim-ayrimi.html",
  "/dersler/kimya/deneysel-hiz-yasasi": "okuma/kimya/deneysel-hiz-yasasi.html",
  "/okuma/kimya/deneysel-hiz-yasasi.html": "okuma/kimya/deneysel-hiz-yasasi.html",
  "/dersler/kimya/geometri-molekul-polaritesi": "okuma/kimya/geometri-molekul-polaritesi.html",
  "/okuma/kimya/geometri-molekul-polaritesi.html": "okuma/kimya/geometri-molekul-polaritesi.html",
  "/dersler/fizik": "okuma/fizik/index.html",
  "/okuma/fizik/index.html": "okuma/fizik/index.html",
  "/dersler/fizik/hareket-grafigi-alan-egim": "okuma/fizik/hareket-grafigi-alan-egim.html",
  "/okuma/fizik/hareket-grafigi-alan-egim.html": "okuma/fizik/hareket-grafigi-alan-egim.html",
  "/dersler/fizik/guc-devre-kosullari": "okuma/fizik/guc-devre-kosullari.html",
  "/okuma/fizik/guc-devre-kosullari.html": "okuma/fizik/guc-devre-kosullari.html",
  "/dersler/fizik/esnek-olmayan-carpisma": "okuma/fizik/esnek-olmayan-carpisma.html",
  "/okuma/fizik/esnek-olmayan-carpisma.html": "okuma/fizik/esnek-olmayan-carpisma.html",
  "/dersler/fizik/tam-yansima-kritik-aci": "okuma/fizik/tam-yansima-kritik-aci.html",
  "/okuma/fizik/tam-yansima-kritik-aci.html": "okuma/fizik/tam-yansima-kritik-aci.html",
  "/dersler/tip": "okuma/tip/index.html",
  "/okuma/tip/index.html": "okuma/tip/index.html",
  "/dersler/tip/tani-olcutleri-yayginlik": "okuma/tip/tani-olcutleri-yayginlik.html",
  "/okuma/tip/tani-olcutleri-yayginlik.html": "okuma/tip/tani-olcutleri-yayginlik.html",
  "/dersler/tip/bagisiklik-bellek-aktif-pasif": "okuma/tip/bagisiklik-bellek-aktif-pasif.html",
  "/okuma/tip/bagisiklik-bellek-aktif-pasif.html": "okuma/tip/bagisiklik-bellek-aktif-pasif.html",
  "/dersler/astronomi": "okuma/astronomi/index.html",
  "/okuma/astronomi/index.html": "okuma/astronomi/index.html",
  "/dersler/astronomi/parlaklik-uzaklik": "okuma/astronomi/parlaklik-uzaklik.html",
  "/okuma/astronomi/parlaklik-uzaklik.html": "okuma/astronomi/parlaklik-uzaklik.html",
  "/dersler/astronomi/gecis-derinligi-yaricap": "okuma/astronomi/gecis-derinligi-yaricap.html",
  "/okuma/astronomi/gecis-derinligi-yaricap.html": "okuma/astronomi/gecis-derinligi-yaricap.html",
  "/dersler/cografya": "okuma/cografya/index.html",
  "/okuma/cografya/index.html": "okuma/cografya/index.html",
  "/dersler/cografya/yogunluk-payda-secimi": "okuma/cografya/yogunluk-payda-secimi.html",
  "/okuma/cografya/yogunluk-payda-secimi.html": "okuma/cografya/yogunluk-payda-secimi.html",
  "/dersler/cografya/olcek-uzunluk-alan": "okuma/cografya/olcek-uzunluk-alan.html",
  "/okuma/cografya/olcek-uzunluk-alan.html": "okuma/cografya/olcek-uzunluk-alan.html",
  "/dersler/tarih": "okuma/tarih/index.html",
  "/okuma/tarih/index.html": "okuma/tarih/index.html",
  "/dersler/tarih/radyokarbon-kanit-siniri": "okuma/tarih/radyokarbon-kanit-siniri.html",
  "/okuma/tarih/radyokarbon-kanit-siniri.html": "okuma/tarih/radyokarbon-kanit-siniri.html",
  "/dersler/tarih/kongre-kararlari-karsilastirma": "okuma/tarih/kongre-kararlari-karsilastirma.html",
  "/okuma/tarih/kongre-kararlari-karsilastirma.html": "okuma/tarih/kongre-kararlari-karsilastirma.html",
  "/dersler/mimari": "okuma/mimari/index.html",
  "/okuma/mimari/index.html": "okuma/mimari/index.html",
  "/dersler/mimari/isi-koprusu-sureklilik": "okuma/mimari/isi-koprusu-sureklilik.html",
  "/okuma/mimari/isi-koprusu-sureklilik.html": "okuma/mimari/isi-koprusu-sureklilik.html",
  "/dersler/mimari/miras-mudahale-kaniti": "okuma/mimari/miras-mudahale-kaniti.html",
  "/okuma/mimari/miras-mudahale-kaniti.html": "okuma/mimari/miras-mudahale-kaniti.html",
  "/dersler/mimari/rampa-egim-hesabi": "okuma/mimari/rampa-egim-hesabi.html",
  "/okuma/mimari/rampa-egim-hesabi.html": "okuma/mimari/rampa-egim-hesabi.html",
  "/dersler/muzik": "okuma/muzik/index.html",
  "/okuma/muzik/index.html": "okuma/muzik/index.html",
  "/dersler/muzik/bilesik-olcu-yorumlama": "okuma/muzik/bilesik-olcu-yorumlama.html",
  "/okuma/muzik/bilesik-olcu-yorumlama.html": "okuma/muzik/bilesik-olcu-yorumlama.html",
  "/dersler/muzik/kadans-baglami": "okuma/muzik/kadans-baglami.html",
  "/okuma/muzik/kadans-baglami.html": "okuma/muzik/kadans-baglami.html",
  "/dersler/muzik/armonik-spektrum": "okuma/muzik/armonik-spektrum.html",
  "/okuma/muzik/armonik-spektrum.html": "okuma/muzik/armonik-spektrum.html",
  "/dersler/vatandaslik": "okuma/vatandaslik/index.html",
  "/okuma/vatandaslik/index.html": "okuma/vatandaslik/index.html",
  "/dersler/vatandaslik/cbk-kanun-siniri": "okuma/vatandaslik/cbk-kanun-siniri.html",
  "/okuma/vatandaslik/cbk-kanun-siniri.html": "okuma/vatandaslik/cbk-kanun-siniri.html",
  "/dersler/vatandaslik/meclis-yeter-sayisi": "okuma/vatandaslik/meclis-yeter-sayisi.html",
  "/okuma/vatandaslik/meclis-yeter-sayisi.html": "okuma/vatandaslik/meclis-yeter-sayisi.html",
  "/dersler/vatandaslik/bireysel-basvuru-sinirlari": "okuma/vatandaslik/bireysel-basvuru-sinirlari.html",
  "/okuma/vatandaslik/bireysel-basvuru-sinirlari.html": "okuma/vatandaslik/bireysel-basvuru-sinirlari.html",
  "/dersler/muzecilik": "okuma/muzecilik/index.html",
  "/okuma/muzecilik/index.html": "okuma/muzecilik/index.html",
  "/dersler/muzecilik/provenans-karar": "okuma/muzecilik/provenans-karar.html",
  "/okuma/muzecilik/provenans-karar.html": "okuma/muzecilik/provenans-karar.html",
  "/dersler/muzecilik/isik-butcesi": "okuma/muzecilik/isik-butcesi.html",
  "/okuma/muzecilik/isik-butcesi.html": "okuma/muzecilik/isik-butcesi.html",
  "/dersler/muzecilik/zararli-verisi": "okuma/muzecilik/zararli-verisi.html",
  "/okuma/muzecilik/zararli-verisi.html": "okuma/muzecilik/zararli-verisi.html",
  "/dersler/biyoloji": "okuma/biyoloji/index.html",
  "/okuma/biyoloji/index.html": "okuma/biyoloji/index.html",
  "/dersler/biyoloji/enzim-veri-yorumlama": "okuma/biyoloji/enzim-veri-yorumlama.html",
  "/okuma/biyoloji/enzim-veri-yorumlama.html": "okuma/biyoloji/enzim-veri-yorumlama.html",
  "/dersler/biyoloji/mayoz-n-c-tablosu": "okuma/biyoloji/mayoz-n-c-tablosu.html",
  "/okuma/biyoloji/mayoz-n-c-tablosu.html": "okuma/biyoloji/mayoz-n-c-tablosu.html",
  "/dersler/biyoloji/bagli-genler-test-caprazlama": "okuma/biyoloji/bagli-genler-test-caprazlama.html",
  "/okuma/biyoloji/bagli-genler-test-caprazlama.html": "okuma/biyoloji/bagli-genler-test-caprazlama.html",
  "/dersler/teknoloji": "okuma/teknoloji/index.html",
  "/okuma/teknoloji/index.html": "okuma/teknoloji/index.html",
  "/dersler/teknoloji/model-genelleme": "okuma/teknoloji/model-genelleme.html",
  "/okuma/teknoloji/model-genelleme.html": "okuma/teknoloji/model-genelleme.html",
  "/dersler/teknoloji/islem-butunlugu": "okuma/teknoloji/islem-butunlugu.html",
  "/okuma/teknoloji/islem-butunlugu.html": "okuma/teknoloji/islem-butunlugu.html",
  "/dersler/teknoloji/imza-gizlilik": "okuma/teknoloji/imza-gizlilik.html",
  "/okuma/teknoloji/imza-gizlilik.html": "okuma/teknoloji/imza-gizlilik.html",
  "/dersler/felsefe": "okuma/felsefe/index.html",
  "/okuma/felsefe/index.html": "okuma/felsefe/index.html",
  "/dersler/felsefe/yanlislanabilirlik-uygulama": "okuma/felsefe/yanlislanabilirlik-uygulama.html",
  "/okuma/felsefe/yanlislanabilirlik-uygulama.html": "okuma/felsefe/yanlislanabilirlik-uygulama.html",
  "/dersler/felsefe/kant-niyet-evrensellik": "okuma/felsefe/kant-niyet-evrensellik.html",
  "/okuma/felsefe/kant-niyet-evrensellik.html": "okuma/felsefe/kant-niyet-evrensellik.html",
  "/dersler/felsefe/ozgurluk-nedensellik": "okuma/felsefe/ozgurluk-nedensellik.html",
  "/okuma/felsefe/ozgurluk-nedensellik.html": "okuma/felsefe/ozgurluk-nedensellik.html",
  "/dersler/sanat": "okuma/sanat/index.html",
  "/okuma/sanat/index.html": "okuma/sanat/index.html",
  "/dersler/sanat/goruntu-anlam-katmanlari": "okuma/sanat/goruntu-anlam-katmanlari.html",
  "/okuma/sanat/goruntu-anlam-katmanlari.html": "okuma/sanat/goruntu-anlam-katmanlari.html",
  "/dersler/sanat/baski-edisyon-kanit": "okuma/sanat/baski-edisyon-kanit.html",
  "/okuma/sanat/baski-edisyon-kanit.html": "okuma/sanat/baski-edisyon-kanit.html",
  "/dersler/edebiyat": "okuma/edebiyat/index.html",
  "/okuma/edebiyat/index.html": "okuma/edebiyat/index.html",
  "/dersler/edebiyat/anlatim-mesafesi": "okuma/edebiyat/anlatim-mesafesi.html",
  "/okuma/edebiyat/anlatim-mesafesi.html": "okuma/edebiyat/anlatim-mesafesi.html",
  "/dersler/edebiyat/metinlerarasi-yontem": "okuma/edebiyat/metinlerarasi-yontem.html",
  "/okuma/edebiyat/metinlerarasi-yontem.html": "okuma/edebiyat/metinlerarasi-yontem.html",
  "/dersler/ingilizce": "okuma/ingilizce/index.html",
  "/okuma/ingilizce/index.html": "okuma/ingilizce/index.html",
  "/dersler/ingilizce/unite-1": "okuma/ingilizce/unite-1.html",
  "/okuma/ingilizce/unite-1.html": "okuma/ingilizce/unite-1.html",
  "/dersler/ingilizce/unite-2": "okuma/ingilizce/unite-2.html",
  "/okuma/ingilizce/unite-2.html": "okuma/ingilizce/unite-2.html",
  "/dersler/ingilizce/unite-3": "okuma/ingilizce/unite-3.html",
  "/okuma/ingilizce/unite-3.html": "okuma/ingilizce/unite-3.html",
  "/dersler/ingilizce/unite-4": "okuma/ingilizce/unite-4.html",
  "/okuma/ingilizce/unite-4.html": "okuma/ingilizce/unite-4.html",
  "/dersler/ingilizce/unite-5": "okuma/ingilizce/unite-5.html",
  "/okuma/ingilizce/unite-5.html": "okuma/ingilizce/unite-5.html",
  "/dersler/ingilizce/unite-6": "okuma/ingilizce/unite-6.html",
  "/okuma/ingilizce/unite-6.html": "okuma/ingilizce/unite-6.html",
  "/dersler/ingilizce/unite-7": "okuma/ingilizce/unite-7.html",
  "/okuma/ingilizce/unite-7.html": "okuma/ingilizce/unite-7.html",
  "/dersler/ingilizce/unite-8": "okuma/ingilizce/unite-8.html",
  "/okuma/ingilizce/unite-8.html": "okuma/ingilizce/unite-8.html",
  "/dersler/ingilizce/unite-9": "okuma/ingilizce/unite-9.html",
  "/okuma/ingilizce/unite-9.html": "okuma/ingilizce/unite-9.html",
  "/dersler/ingilizce/unite-10": "okuma/ingilizce/unite-10.html",
  "/okuma/ingilizce/unite-10.html": "okuma/ingilizce/unite-10.html",
  "/dersler/ingilizce/unite-11": "okuma/ingilizce/unite-11.html",
  "/okuma/ingilizce/unite-11.html": "okuma/ingilizce/unite-11.html",
  "/dersler/ingilizce/unite-12": "okuma/ingilizce/unite-12.html",
  "/okuma/ingilizce/unite-12.html": "okuma/ingilizce/unite-12.html",
  "/dersler/ingilizce/unite-13": "okuma/ingilizce/unite-13.html",
  "/okuma/ingilizce/unite-13.html": "okuma/ingilizce/unite-13.html"
});
// PUBLIC_READING_ROUTES_END
const SHELL = ['./', 'index.html', 'style.css','design-system.css','brand.css','brand.js', 'responsive.css', 'viewport.js', 'storage.js', 'fallback-scenes.js', 'fallback-visuals.js', 'media.css', 'media-catalog.js', 'media-sources.js', 'media-engine.js', 'photos.js', 'facts.js', 'config.js', 'leaderboard-reader.js', 'supabase.js', 'backend-league.js', 'extra-facts-science.js', 'extra-facts-social.js', 'extra-facts-humanities.js', 'content-engine.js', 'audio-dna.js', 'app.js', 'cloze.js', 'cloze.css', 'league.js', 'league.css', 'icons.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
SHELL.push('study-ui.js','study-ui.css','ui-art-provenance-v89.json','auth-mail.js', 'password-reset.js', 'password-reset.css');
SHELL.push('image-loader.js', 'preferences.js', 'preferences.css');
SHELL.push('extra-facts-english.js');
SHELL.push('learning-path.js', 'learning-path.css');
SHELL.push(...["extra-facts-v73.js", "extra-facts-v73-tests.js", "math-curriculum-v73.js", "unique-media-v73.js", "media-license-inventory-v73.json", "gorsel-lisanslari-v73.html", "ORIGINAL-DIAGRAMS-V73.html", "assets/lessons-v73/math-12-1-1-1.svg", "assets/lessons-v73/math-12-1-2-1.svg", "assets/lessons-v73/math-12-1-2-2.svg", "assets/lessons-v73/math-12-1-2-3.svg", "assets/lessons-v73/math-12-1-3-1.svg", "assets/lessons-v73/math-12-1-3-2.svg", "assets/lessons-v73/math-12-2-1-1.svg", "assets/lessons-v73/math-12-2-1-2.svg", "assets/lessons-v73/math-12-2-1-3.svg", "assets/lessons-v73/math-12-2-1-4.svg", "assets/lessons-v73/math-12-3-1-1.svg", "assets/lessons-v73/math-12-3-1-2.svg", "assets/lessons-v73/math-12-3-2-1.svg", "assets/lessons-v73/math-12-4-1-1.svg", "assets/lessons-v73/math-12-4-1-2.svg", "assets/lessons-v73/math-12-5-1-1.svg", "assets/lessons-v73/math-12-5-1-2.svg", "assets/lessons-v73/math-12-5-1-3.svg", "assets/lessons-v73/math-12-5-2-1.svg", "assets/lessons-v73/math-12-5-2-2.svg", "assets/lessons-v73/math-12-5-2-3.svg", "assets/lessons-v73/math-12-5-2-4.svg", "assets/lessons-v73/math-12-5-3-1.svg", "assets/lessons-v73/math-12-5-3-2.svg", "assets/lessons-v73/math-12-5-3-3.svg", "assets/lessons-v73/math-12-5-3-4.svg", "assets/lessons-v73/math-12-6-1-1.svg", "assets/lessons-v73/math-12-6-1-2.svg", "assets/lessons-v73/math-12-6-2-1.svg", "assets/lessons-v73/math-12-6-2-2.svg", "assets/lessons-v73/math-12-6-2-3.svg", "assets/lessons-v73/math-12-6-2-4.svg", "assets/lessons-v73/math-12-7-1-1.svg", "assets/lessons-v73/math-12-7-1-2.svg", "assets/lessons-v73/math-mat-10-1-1.svg", "assets/lessons-v73/math-mat-10-1-2.svg", "assets/lessons-v73/math-mat-10-1-3.svg", "assets/lessons-v73/math-mat-10-1-4.svg", "assets/lessons-v73/math-mat-10-2-1.svg", "assets/lessons-v73/math-mat-10-2-2.svg", "assets/lessons-v73/math-mat-10-3-1.svg", "assets/lessons-v73/math-mat-10-3-2.svg", "assets/lessons-v73/math-mat-10-3-3.svg", "assets/lessons-v73/math-mat-10-4-1.svg", "assets/lessons-v73/math-mat-10-4-2.svg", "assets/lessons-v73/math-mat-10-4-3.svg", "assets/lessons-v73/math-mat-10-4-4.svg", "assets/lessons-v73/math-mat-10-4-5.svg", "assets/lessons-v73/math-mat-10-4-6.svg", "assets/lessons-v73/math-mat-10-5-1.svg", "assets/lessons-v73/math-mat-10-5-2.svg", "assets/lessons-v73/math-mat-10-6-1.svg", "assets/lessons-v73/math-mat-10-6-2.svg", "assets/lessons-v73/math-mat-10-7-1.svg", "assets/lessons-v73/math-mat-10-7-2.svg", "assets/lessons-v73/math-mat-11-1-1.svg", "assets/lessons-v73/math-mat-11-1-2.svg", "assets/lessons-v73/math-mat-11-2-1.svg", "assets/lessons-v73/math-mat-11-2-2.svg", "assets/lessons-v73/math-mat-11-2-3.svg", "assets/lessons-v73/math-mat-11-2-4.svg", "assets/lessons-v73/math-mat-11-2-5.svg", "assets/lessons-v73/math-mat-11-3-1.svg", "assets/lessons-v73/math-mat-11-3-2.svg", "assets/lessons-v73/math-mat-11-3-3.svg", "assets/lessons-v73/math-mat-11-3-4.svg", "assets/lessons-v73/math-mat-11-3-5.svg", "assets/lessons-v73/math-mat-11-3-6.svg", "assets/lessons-v73/math-mat-11-3-7.svg", "assets/lessons-v73/math-mat-11-3-8.svg", "assets/lessons-v73/math-mat-9-1-1.svg", "assets/lessons-v73/math-mat-9-1-2.svg", "assets/lessons-v73/math-mat-9-1-3.svg", "assets/lessons-v73/math-mat-9-1-4.svg", "assets/lessons-v73/math-mat-9-2-1.svg", "assets/lessons-v73/math-mat-9-2-2.svg", "assets/lessons-v73/math-mat-9-2-3.svg", "assets/lessons-v73/math-mat-9-3-1.svg", "assets/lessons-v73/math-mat-9-4-1.svg", "assets/lessons-v73/math-mat-9-4-2.svg", "assets/lessons-v73/math-mat-9-4-3.svg", "assets/lessons-v73/math-mat-9-4-4.svg", "assets/lessons-v73/math-mat-9-4-5.svg", "assets/lessons-v73/math-mat-9-5-1.svg", "assets/lessons-v73/math-mat-9-5-2.svg", "assets/lessons-v73/math-mat-9-5-3.svg", "assets/lessons-v73/math-mat-9-6-1.svg", "assets/lessons-v73/math-mat-9-6-2.svg", "assets/lessons-v73/math-mat-9-7-1.svg", "assets/lessons-v73/math-mat-9-7-2.svg"]);
SHELL.push('ink-engine.js', 'ink.css', 'inkwell-pair.png');
SHELL.push('screen-composition.css','bottom-navigation.css','ui-art-provenance-v92.json','assets/ui-v92/duel-friends.svg','assets/ui-v92/duel-orbit.svg','assets/ui-v92/quest-calendar.svg','assets/ui-v92/learning-trail.svg');
if (!SHELL.includes('lydia-coin.svg')) SHELL.push('lydia-coin.svg');
SHELL.push('practice-engine.js', 'test-layout.css');
SHELL.push('course-search.js', 'course-search.css');
SHELL.push('path-screen.css');
SHELL.push('studio-service.js');
SHELL.push('test-scores.js');
SHELL.push('mobile-ui-v42.css', 'learning-screen-v42.css');
SHELL.push('quiz-screen-v43.css', 'maskable-192.png', 'maskable-512.png', 'favicon-16.png', 'favicon-32.png', 'favicon.ico');
SHELL.push('boot-screen.js', 'boot-screen.css', 'account-sync.js', 'account-sync.css', 'account-history.js');
SHELL.push('extra-facts-v45.js', 'answer-metadata-v45.js', 'answer-policy.js');
SHELL.push('extra-facts-v53.js');
SHELL.push('extra-facts-v56.js', 'licensed-media-v56.js', 'gorsel-lisanslari.html', 'media-license-inventory-v56.json');
SHELL.push('extra-facts-v57.js', 'licensed-media-v57.js', 'feed-reading.js', 'feed-reading.css', 'feed-diagrams.js', 'feed-diagrams.css', 'media-license-inventory-v57.json');
SHELL.push('feed-videos.js', 'feed-videos.css', 'assets/video-v57/inventory.json');
SHELL.push('study-motion.js', 'study-motion.css');
SHELL.push(...["extra-facts-v81.js", "extra-facts-v81-tests.js", "unique-media-v81.js", "learning-milestones-v81.js", "media-license-inventory-v81.json", "information-source-review-v81.json", "gorsel-lisanslari-v81.html", "ORIGINAL-DIAGRAMS-V81.html", "assets/lessons-v81/v81-card-tr-reading-01.svg", "assets/lessons-v81/v81-card-tr-reading-02.svg", "assets/lessons-v81/v81-card-tr-paragraph-01.svg", "assets/lessons-v81/v81-card-tr-paragraph-02.svg", "assets/lessons-v81/v81-card-tr-words-01.svg", "assets/lessons-v81/v81-card-tr-words-02.svg", "assets/lessons-v81/v81-card-tr-sentences-01.svg", "assets/lessons-v81/v81-card-tr-sentences-02.svg", "assets/lessons-v81/v81-card-tr-writing-01.svg", "assets/lessons-v81/v81-card-tr-writing-02.svg", "assets/lessons-v81/v81-card-tr-grammar-01.svg", "assets/lessons-v81/v81-card-tr-grammar-02.svg", "assets/lessons-v81/v81-card-hi-method-01.svg", "assets/lessons-v81/v81-card-hi-method-02.svg", "assets/lessons-v81/v81-card-hi-writing-01.svg", "assets/lessons-v81/v81-card-hi-writing-02.svg", "assets/lessons-v81/v81-card-hi-turkic-01.svg", "assets/lessons-v81/v81-card-hi-turkic-02.svg", "assets/lessons-v81/v81-card-hi-timar-01.svg", "assets/lessons-v81/v81-card-hi-timar-02.svg", "assets/lessons-v81/v81-card-hi-reforms-01.svg", "assets/lessons-v81/v81-card-hi-reforms-02.svg", "assets/lessons-v81/v81-card-hi-independence-01.svg", "assets/lessons-v81/v81-card-hi-independence-02.svg", "assets/lessons-v81/v81-card-en-a1-routines-01.svg", "assets/lessons-v81/v81-card-en-a1-routines-02.svg", "assets/lessons-v81/v81-card-en-a2-quantities-01.svg", "assets/lessons-v81/v81-card-en-a2-quantities-02.svg", "assets/lessons-v81/v81-card-en-b1-experience-01.svg", "assets/lessons-v81/v81-card-en-b1-experience-02.svg", "assets/lessons-v81/v81-card-en-b2-deduction-01.svg", "assets/lessons-v81/v81-card-en-b2-deduction-02.svg", "assets/lessons-v81/v81-card-en-b2-indirect-01.svg", "assets/lessons-v81/v81-card-en-b2-indirect-02.svg", "assets/lessons-v81/v81-card-en-c1-ellipsis-01.svg", "assets/lessons-v81/v81-card-en-c1-ellipsis-02.svg", "assets/lessons-v81/v81-card-en-c1-participles-01.svg", "assets/lessons-v81/v81-card-en-c1-participles-02.svg"]);

SHELL.push('licensed-media-v58.js', 'gorsel-lisanslari-v58.html', 'media-license-inventory-v58.json');
SHELL.push('profile-frames.js', 'profile-frames.css');
SHELL.push('owl-guide.js', 'owl-guide.css');
SHELL.push('test-image-policy.js');
SHELL.push('ads-config.js', 'ads-screen.js', 'ads-consent.js', 'ads-site.js', 'feed-ads.js', 'feed-ads.css');
SHELL.push('gizlilik-politikasi.html', 'kullanim-kosullari.html', 'telif-icerik-bildirimi.html');
SHELL.push('rewarded-ad-config.js', 'rewarded-ads.js');
SHELL.push('okuma/index.html', 'okuma/okuma.css');
SHELL.push('assets/frames/monthly-gold.svg', 'assets/frames/monthly-silver.svg', 'assets/frames/monthly-bronze.svg');

SHELL.push('extra-facts-v61.js','extra-facts-v63.js','extra-facts-v64.js','unique-media-v61.js','gorsel-lisanslari-v61.html','ORIGINAL-DIAGRAMS-V61.html');
SHELL.push('unique-media-v62.js','unique-media-v63.js','unique-media-v64.js','safety.js','safety.css','account-deletion.js','hesap-silme.html','gorsel-lisanslari-v64.html','ORIGINAL-DIAGRAMS-V64.html','gorsel-lisanslari-v63.html','ORIGINAL-DIAGRAMS-V63.html','gorsel-lisanslari-v62.html','ORIGINAL-DIAGRAMS-V62.html');
SHELL.push('unique-media-v60.js','gorsel-lisanslari-v60.html','ORIGINAL-DIAGRAMS-V60.html','media-unique-v60.json');
SHELL.push('licensed-media-v59.js','gorsel-lisanslari-v59.html','media-license-inventory-v59.json','assets/video-v59/inventory.json');

// FEED_V71_ASSETS: yalnız bu grubun yerel, sürümlü varlıkları.
SHELL.push(...["extra-facts-v71.js","unique-media-v71.js","media-license-inventory-v71.json","gorsel-lisanslari-v71.html","ORIGINAL-DIAGRAMS-V71.html","assets/lessons-v71/tarih-ostrakon-mektup.webp","assets/lessons-v71/cografya-dagitici-kollar.webp","assets/lessons-v71/vatandaslik-yasama-guvenceleri.svg","assets/lessons-v71/muzecilik-renk-hedefi.svg","assets/lessons-v71/edebiyat-kolofon-mustensih.webp","assets/lessons-v71/psikoloji-batik-maliyet.svg","assets/lessons-v71/astronomi-hadley-lav-kanali.svg","assets/lessons-v71/biyoloji-pnomatofor.webp","assets/lessons-v71/sanat-cok-kalipli-agac-baski.webp","assets/lessons-v71/felsefe-olan-olmasi-gereken.svg","assets/lessons-v71/fizik-ince-film-renkleri.webp","assets/lessons-v71/kimya-adsorpsiyon-yuzey.svg","assets/lessons-v71/matematik-esit-yol-ortalama.svg","assets/lessons-v71/tip-saturasyon-kapasite.svg","assets/lessons-v71/muzik-sarangi-ornek-istisna.webp","assets/lessons-v71/mimari-jali-gecirgen-yuzey.webp","assets/lessons-v71/teknoloji-hamming-uzakligi.svg","assets/lessons-v71/ingilizce-even-if-though.svg"]);

// FEED_V74_ASSETS: mevcut ortak içerik ve görsel zinciri.
SHELL.push(...["extra-facts-v74.js", "extra-facts-v74-tests.js", "unique-media-v74.js", "media-license-inventory-v74.json", "gorsel-lisanslari-v74.html", "ORIGINAL-DIAGRAMS-V74.html", "assets/lessons-v74/english-b2-01-01.svg", "assets/lessons-v74/english-b2-01-02.svg", "assets/lessons-v74/english-b2-01-03.svg", "assets/lessons-v74/english-b2-01-04.svg", "assets/lessons-v74/english-b2-01-05.svg", "assets/lessons-v74/english-b2-02-01.svg", "assets/lessons-v74/english-b2-02-02.svg", "assets/lessons-v74/english-b2-02-03.svg", "assets/lessons-v74/english-b2-02-04.svg", "assets/lessons-v74/english-b2-02-05.svg", "assets/lessons-v74/english-b2-03-01.svg", "assets/lessons-v74/english-b2-03-02.svg", "assets/lessons-v74/english-b2-03-03.svg", "assets/lessons-v74/english-b2-03-04.svg", "assets/lessons-v74/english-b2-03-05.svg", "assets/lessons-v74/english-b2-04-01.svg", "assets/lessons-v74/english-b2-04-02.svg", "assets/lessons-v74/english-b2-04-03.svg", "assets/lessons-v74/english-b2-04-04.svg", "assets/lessons-v74/english-b2-04-05.svg", "assets/lessons-v74/english-b2-05-01.svg", "assets/lessons-v74/english-b2-05-02.svg", "assets/lessons-v74/english-b2-05-03.svg", "assets/lessons-v74/english-b2-05-04.svg", "assets/lessons-v74/english-b2-05-05.svg", "assets/lessons-v74/english-b2-06-01.svg", "assets/lessons-v74/english-b2-06-02.svg", "assets/lessons-v74/english-b2-06-03.svg", "assets/lessons-v74/english-b2-06-04.svg", "assets/lessons-v74/english-b2-06-05.svg", "assets/lessons-v74/english-b2-07-01.svg", "assets/lessons-v74/english-b2-07-02.svg", "assets/lessons-v74/english-b2-07-03.svg", "assets/lessons-v74/english-b2-07-04.svg", "assets/lessons-v74/english-b2-07-05.svg", "assets/lessons-v74/english-b2-08-01.svg", "assets/lessons-v74/english-b2-08-02.svg", "assets/lessons-v74/english-b2-08-03.svg", "assets/lessons-v74/english-b2-08-04.svg", "assets/lessons-v74/english-b2-08-05.svg", "assets/lessons-v74/english-b2-09-01.svg", "assets/lessons-v74/english-b2-09-02.svg", "assets/lessons-v74/english-b2-09-03.svg", "assets/lessons-v74/english-b2-09-04.svg", "assets/lessons-v74/english-b2-09-05.svg", "assets/lessons-v74/english-b2-10-01.svg", "assets/lessons-v74/english-b2-10-02.svg", "assets/lessons-v74/english-b2-10-03.svg", "assets/lessons-v74/english-b2-10-04.svg", "assets/lessons-v74/english-b2-10-05.svg", "assets/lessons-v74/english-c1-01-01.svg", "assets/lessons-v74/english-c1-01-02.svg", "assets/lessons-v74/english-c1-01-03.svg", "assets/lessons-v74/english-c1-01-04.svg", "assets/lessons-v74/english-c1-01-05.svg", "assets/lessons-v74/english-c1-02-01.svg", "assets/lessons-v74/english-c1-02-02.svg", "assets/lessons-v74/english-c1-02-03.svg", "assets/lessons-v74/english-c1-02-04.svg", "assets/lessons-v74/english-c1-02-05.svg", "assets/lessons-v74/english-c1-03-01.svg", "assets/lessons-v74/english-c1-03-02.svg", "assets/lessons-v74/english-c1-03-03.svg", "assets/lessons-v74/english-c1-03-04.svg", "assets/lessons-v74/english-c1-03-05.svg", "assets/lessons-v74/english-c1-04-01.svg", "assets/lessons-v74/english-c1-04-02.svg", "assets/lessons-v74/english-c1-04-03.svg", "assets/lessons-v74/english-c1-04-04.svg", "assets/lessons-v74/english-c1-04-05.svg", "assets/lessons-v74/english-c1-05-01.svg", "assets/lessons-v74/english-c1-05-02.svg", "assets/lessons-v74/english-c1-05-03.svg", "assets/lessons-v74/english-c1-05-04.svg", "assets/lessons-v74/english-c1-05-05.svg", "assets/lessons-v74/english-c1-06-01.svg", "assets/lessons-v74/english-c1-06-02.svg", "assets/lessons-v74/english-c1-06-03.svg", "assets/lessons-v74/english-c1-06-04.svg", "assets/lessons-v74/english-c1-06-05.svg", "assets/lessons-v74/english-c1-07-01.svg", "assets/lessons-v74/english-c1-07-02.svg", "assets/lessons-v74/english-c1-07-03.svg", "assets/lessons-v74/english-c1-07-04.svg", "assets/lessons-v74/english-c1-07-05.svg", "assets/lessons-v74/english-c1-08-01.svg", "assets/lessons-v74/english-c1-08-02.svg", "assets/lessons-v74/english-c1-08-03.svg", "assets/lessons-v74/english-c1-08-04.svg", "assets/lessons-v74/english-c1-08-05.svg", "assets/lessons-v74/english-c1-09-01.svg", "assets/lessons-v74/english-c1-09-02.svg", "assets/lessons-v74/english-c1-09-03.svg", "assets/lessons-v74/english-c1-09-04.svg", "assets/lessons-v74/english-c1-09-05.svg", "assets/lessons-v74/english-c1-10-01.svg", "assets/lessons-v74/english-c1-10-02.svg", "assets/lessons-v74/english-c1-10-03.svg", "assets/lessons-v74/english-c1-10-04.svg", "assets/lessons-v74/english-c1-10-05.svg"]);

SHELL.push('learning-scope.js','profile-learning.js','learning-profile.css','profile-badge-art-v99.js','profile-layout-v99.css','assets/ui-profile-v99/notebook.svg','profile-visuals-v100.js','profile-layout-v100.css','assets/profile-v100/books.svg','assets/profile-v100/learning-note.svg',...['bronze','silver','gold','diamond','purple-obsidian','black-obsidian'].map(t=>'assets/profile-v100/levels/'+t+'.png'));
SHELL.push('quests.js','quests.css','quests-local.js','quest-rules-v82.js','duels.js', 'duel-lobby.js', 'duel-lobby.css','duels.css');

self.addEventListener('install', event => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE).then(cache =>
            Promise.allSettled(SHELL.map(f => cache.add(new Request(f, { cache: 'reload' }))))
        ).catch(() => { })
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => Promise.all(keys.filter(k => (k.startsWith('lessogro-') || k.startsWith('konupik-') || k.startsWith('derskaydir-')) && k !== CACHE).map(k => caches.delete(k))))
            .then(() => self.clients.claim())
            .catch(() => { })
    );
});

self.addEventListener('fetch', event => {
    const req = event.request;
    if (req.method !== 'GET') return;

    let url;
    try { url = new URL(req.url); } catch (e) { return; }

    if (url.origin !== self.location.origin) return;
    if(req.mode==='navigate') {
        // Bilinen her sayfanın ayrı anahtarı var. Okuma, hata ve bilinmeyen URL
        // hiçbir zaman uygulama index'iyle yanıtlanmaz (soft-404 önlenir).
        const legalPages = {
            'gizlilik-politikasi':'Gizlilik Politikası',
            'kullanim-kosullari':'Kullanım Koşulları',
            'telif-icerik-bildirimi':'Telif / İçerik Bildirimi'
        };
        const legalMatch = url.pathname.match(/^\/(gizlilik-politikasi|kullanim-kosullari|telif-icerik-bildirimi)(?:\.html|\/(?:index\.html)?)?$/);
        const legalSlug = legalMatch?.[1] || null;
        const appPage = url.pathname==='/' || url.pathname==='/index.html';
        const readingKey = READING_PAGES[url.pathname] || null;
        const licensePage = /^\/(?:gorsel-lisanslari(?:-v(?:58|59|60|61|62))?|ORIGINAL-DIAGRAMS-V(?:60|61|62))\.html$/.test(url.pathname) ? url.pathname.slice(1) : null;
        const pageKey = legalSlug ? legalSlug+'.html' : readingKey || licensePage || (appPage ? 'index.html' : null);
        // Navigasyon ağı sonsuza dek beklerse HTML bile boyanamaz. Kısa
        // zaman aşımından sonra mevcut aynı uygulama kabuğunu aç.
        event.respondWith((async()=>{
            const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4500);
            try {
                const response=await fetch(req,{signal:controller.signal});
                // Gerçek 404/5xx yanıtını koru; var olmayan sayfaya önbellekteki
                // geçerli ders metni veya uygulama kabuğu vermeyiz.
                if(response.ok && pageKey && response.headers.get('Content-Type')?.includes('text/html')) {
                    const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(pageKey,copy)).catch(()=>{}));
                }
                return response;
            } catch {
                const cached=pageKey ? await (await caches.open(CACHE)).match(pageKey) : null;if(cached)return cached;
                if(!appPage) {
                    const title=legalSlug ? legalPages[legalSlug] : 'Sayfa yüklenemedi';
                    return new Response(`<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#090c0e"><meta name="robots" content="noindex"><title>${title} · DersKaydır</title><style>html,body{background:#090c0e;color:#f5f3ec;margin:0;font:16px/1.6 system-ui}main{max-width:540px;margin:12vh auto;padding:24px}a{color:#f6d36c}</style></head><body><main><h1>${title}</h1><p>Bu sayfa çevrimdışı kullanılamıyor. İnternet bağlantısıyla yeniden açabilirsin.</p><p><a href="/dersler">Ders anlatımları</a> · <a href="/">Uygulamaya dön</a></p></main></body></html>`,{status:503,headers:{'Content-Type':'text/html; charset=utf-8','X-Robots-Tag':'noindex'}});
                }

                return new Response('<!doctype html><html lang="tr"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#090c0e"><title>DersKaydır</title><style>html,body{background:#090c0e;color:#f5f3ec;margin:0;font:16px/1.6 system-ui}body{min-height:100dvh;display:grid;place-items:center}main{padding:32px;text-align:center;max-width:420px}button{padding:14px 22px;border:1px solid #9f844a;border-radius:14px;background:#17271e;color:#f6d36c;font:inherit}</style><main><h1>DersKaydır</h1><p>Açılış dosyaları henüz bu cihazda yok. Bağlantını kontrol edip yeniden dene.</p><button onclick="location.reload()">Yeniden dene</button></main></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
            } finally {clearTimeout(timer);}
        })());
        return;
    }
    // Yerel V71 dosyaları önbellekten de okunabilir; uzak görsel isteklerine dokunma.
    if (url.origin === self.location.origin && ['assets/lessons-v71/','assets/lessons-v73/','assets/lessons-v74/'].some(dir => url.pathname.startsWith(new URL(dir, self.registration.scope).pathname))) {
        event.respondWith(caches.open(CACHE).then(async cache => {
            const stored = await cache.match(req);
            if (stored) return stored;
            const response = await fetch(req);
            if (response.ok && response.type === 'basic') {
                const copy = response.clone();
                event.waitUntil(cache.put(req, copy).catch(() => {}));
            }
            return response;
        }));
        return;
    }
    const shellImage = /\/(?:mascot-owl|inkwell-pair|apple-touch-icon|icon-192|icon-512|maskable-192|maskable-512|favicon-16|favicon-32)\.png$/i.test(url.pathname);
    if (/\.(mp3|ogg|m4a|wav|mp4|webm|png|jpe?g|webp|gif|svg)$/i.test(url.pathname) && !shellImage) return;

    event.respondWith(
        fetch(req).then(res => {
            if (res && res.status === 200 && res.type === 'basic') {
                const copy = res.clone();
                caches.open(CACHE).then(c => c.put(req, copy)).catch(() => { });
            }
            return res;
        }).catch(() => caches.open(CACHE).then(cache => cache.match(req)))
    );
});

// V96: local feed-only diagrams; no external media or test answer payload.
SHELL.push(...["feed-session.js", "extra-facts-v96.js", "unique-media-v96.js", "gorsel-lisanslari-v96.html", "ORIGINAL-DIAGRAMS-V96.html", "media-license-inventory-v96.json", "assets/lessons-v96/tr-soru-ekinde-sinir.svg", "assets/lessons-v96/tr-pekistirme.svg", "assets/lessons-v96/tr-sira-sayisi.svg", "assets/lessons-v96/tr-kurum-kesme.svg", "assets/lessons-v96/tr-noktali-virgul.svg", "assets/lessons-v96/tr-alinti-isareti.svg", "assets/lessons-v96/tr-kisaltma-sesi.svg", "assets/lessons-v96/tr-hece-satir.svg", "assets/lessons-v96/mat-euler-iz.svg", "assets/lessons-v96/mat-guvercin-yuvasi.svg", "assets/lessons-v96/mat-birlesim-sayma.svg", "assets/lessons-v96/mat-alan-olasilik.svg", "assets/lessons-v96/mat-bagil-belirsizlik.svg", "assets/lessons-v96/mat-renklendirme-kaniti.svg", "assets/lessons-v96/mat-karmasik-eslenik.svg", "assets/lessons-v96/mat-olcek-hacim.svg", "assets/lessons-v96/en-future-in-progress.svg", "assets/lessons-v96/en-future-complete.svg", "assets/lessons-v96/en-due-two-uses.svg", "assets/lessons-v96/en-rather-subject.svg", "assets/lessons-v96/en-adjective-order.svg", "assets/lessons-v96/en-comparison-size.svg", "assets/lessons-v96/en-fronted-object.svg", "assets/lessons-v96/en-respectively.svg", "assets/lessons-v96/hi-referans-meridyen.svg", "assets/lessons-v96/hi-seneca-talep.svg", "assets/lessons-v96/hi-suveys-baglanti.svg", "assets/lessons-v96/hi-takvim-atlama.svg", "assets/lessons-v96/hi-catalhoyuk-cati.svg", "assets/lessons-v96/hi-kablo-haber.svg", "assets/lessons-v96/fi-itme-alani.svg", "assets/lessons-v96/fi-deligin-genlesmesi.svg", "assets/lessons-v96/bi-direnc-secimi.svg", "assets/lessons-v96/bi-endosimbiyoz.svg", "assets/lessons-v96/co-antipot.svg", "assets/lessons-v96/co-ruzgar-gulu.svg", "assets/lessons-v96/ki-azeotrop.svg", "assets/lessons-v96/ki-ortalama-atom.svg", "assets/lessons-v96/te-bayt-sirasi.svg", "assets/lessons-v96/te-alfa-katman.svg"]);

// V97: feed-only content and local original diagrams.
SHELL.push(...["extra-facts-v97.js", "unique-media-v97.js", "media-license-inventory-v97.json", "gorsel-lisanslari-v97.html", "ORIGINAL-DIAGRAMS-V97.html", "assets/lessons-v97/tr-unlu-daralmasi.svg", "assets/lessons-v97/tr-buyuk-unlu.svg", "assets/lessons-v97/hi-quipu.svg", "assets/lessons-v97/hi-penny-post.svg", "assets/lessons-v97/co-ekman.svg", "assets/lessons-v97/co-saltasyon.svg", "assets/lessons-v97/mu-anoksi.svg", "assets/lessons-v97/mu-oddy.svg", "assets/lessons-v97/ed-palimpsest.svg", "assets/lessons-v97/ed-anadiplosis.svg", "assets/lessons-v97/ps-dilin-ucunda.svg", "assets/lessons-v97/ps-kodlama-ozgullugu.svg", "assets/lessons-v97/as-librasyon.svg", "assets/lessons-v97/as-ozdevinim.svg", "assets/lessons-v97/bi-quorum.svg", "assets/lessons-v97/bi-isi-degisimi.svg", "assets/lessons-v97/sa-anamorfoz.svg", "assets/lessons-v97/sa-monotip.svg", "assets/lessons-v97/fe-sorites.svg", "assets/lessons-v97/fe-cifte-etki.svg", "assets/lessons-v97/fi-arago.svg", "assets/lessons-v97/fi-barkhausen.svg", "assets/lessons-v97/ki-misel.svg", "assets/lessons-v97/ki-zeolit.svg", "assets/lessons-v97/mz-akort.svg", "assets/lessons-v97/mz-hocket.svg", "assets/lessons-v97/mi-ters-cati.svg", "assets/lessons-v97/mi-kapiler.svg", "assets/lessons-v97/te-bloom.svg", "assets/lessons-v97/te-lamport.svg"]);

// V101: additive local feed content and its original diagrams.
SHELL.push(...["extra-facts-v101.js", "unique-media-v101.js", "media-license-inventory-v101.json", "gorsel-lisanslari-v101.html", "ORIGINAL-DIAGRAMS-V101.html", "assets/lessons-v101/tr-benzesme.svg", "assets/lessons-v101/tr-dusme.svg", "assets/lessons-v101/tr-tureme.svg", "assets/lessons-v101/tr-kucuk-uyum.svg", "assets/lessons-v101/tr-ile.svg", "assets/lessons-v101/tr-ki.svg", "assets/lessons-v101/tr-ikileme.svg", "assets/lessons-v101/tr-ulestirme.svg", "assets/lessons-v101/tr-yon.svg", "assets/lessons-v101/tr-duzeltme.svg", "assets/lessons-v101/ma-oklid.svg", "assets/lessons-v101/ma-crt.svg", "assets/lessons-v101/ma-bezout.svg", "assets/lessons-v101/ma-pascal.svg", "assets/lessons-v101/ma-cantor.svg", "assets/lessons-v101/ma-hilbert.svg", "assets/lessons-v101/ma-parite.svg", "assets/lessons-v101/ma-bipartit.svg", "assets/lessons-v101/ma-agac.svg", "assets/lessons-v101/ma-euler.svg", "assets/lessons-v101/fi-rc.svg", "assets/lessons-v101/fi-ozinduksiyon.svg", "assets/lessons-v101/fi-rms.svg", "assets/lessons-v101/fi-faraday.svg", "assets/lessons-v101/fi-malus.svg", "assets/lessons-v101/fi-rayleigh.svg", "assets/lessons-v101/fi-brewster.svg", "assets/lessons-v101/fi-seebeck.svg", "assets/lessons-v101/fi-hall.svg", "assets/lessons-v101/fi-islama.svg", "assets/lessons-v101/ki-kristal-alan.svg", "assets/lessons-v101/ki-selat.svg", "assets/lessons-v101/ki-capraz-bag.svg", "assets/lessons-v101/ki-cam-gecis.svg", "assets/lessons-v101/ki-beer.svg", "assets/lessons-v101/ki-izoelektrik.svg", "assets/lessons-v101/ki-tautomer.svg", "assets/lessons-v101/ki-rezonans.svg", "assets/lessons-v101/ki-atom-ekonomisi.svg", "assets/lessons-v101/ki-superkritik.svg", "assets/lessons-v101/bi-splice.svg", "assets/lessons-v101/bi-rnai.svg", "assets/lessons-v101/bi-telomer.svg", "assets/lessons-v101/bi-pcr.svg", "assets/lessons-v101/bi-jel.svg", "assets/lessons-v101/bi-yatay.svg", "assets/lessons-v101/bi-endospor.svg", "assets/lessons-v101/bi-faj.svg", "assets/lessons-v101/bi-kilit-tasi.svg", "assets/lessons-v101/bi-taklit.svg", "assets/lessons-v101/as-lagrange.svg", "assets/lessons-v101/as-trojan.svg", "assets/lessons-v101/as-roche.svg", "assets/lessons-v101/as-dart-tas.svg", "assets/lessons-v101/as-toz.svg", "assets/lessons-v101/as-heliopoz.svg", "assets/lessons-v101/as-eddington.svg", "assets/lessons-v101/as-gezegenimsi.svg", "assets/lessons-v101/as-bulut-cokme.svg", "assets/lessons-v101/as-kumeler.svg", "assets/lessons-v101/co-jeostrofik.svg", "assets/lessons-v101/co-rossby.svg", "assets/lessons-v101/co-konvektif.svg", "assets/lessons-v101/co-termoklin.svg", "assets/lessons-v101/co-seis.svg", "assets/lessons-v101/co-tombolo.svg", "assets/lessons-v101/co-ria.svg", "assets/lessons-v101/co-drumlin.svg", "assets/lessons-v101/co-izostazi.svg", "assets/lessons-v101/co-seki.svg", "assets/lessons-v101/ps-karanlik.svg", "assets/lessons-v101/ps-binokuler.svg", "assets/lessons-v101/ps-gorunur-hareket.svg", "assets/lessons-v101/ps-cift-surec.svg", "assets/lessons-v101/ps-islevsel-sabitlik.svg", "assets/lessons-v101/ps-zihinsel-kurulum.svg", "assets/lessons-v101/ps-gizil.svg", "assets/lessons-v101/ps-sekillendirme.svg", "assets/lessons-v101/ps-ikinci-derece.svg", "assets/lessons-v101/ps-yeniden-ogrenme.svg", "assets/lessons-v101/fe-tumeller.svg", "assets/lessons-v101/fe-ozdeslik.svg", "assets/lessons-v101/fe-ozsel.svg", "assets/lessons-v101/fe-modal.svg", "assets/lessons-v101/fe-islevselcilik.svg", "assets/lessons-v101/fe-qualia.svg", "assets/lessons-v101/fe-cin-odasi.svg", "assets/lessons-v101/fe-mary.svg", "assets/lessons-v101/fe-rawls.svg", "assets/lessons-v101/fe-taniklik.svg", "assets/lessons-v101/sa-chine.svg", "assets/lessons-v101/sa-gum.svg", "assets/lessons-v101/sa-engobe.svg", "assets/lessons-v101/sa-kintsugi.svg", "assets/lessons-v101/sa-repousse.svg", "assets/lessons-v101/sa-intarsia.svg", "assets/lessons-v101/sa-cloisonne.svg", "assets/lessons-v101/sa-champleve.svg", "assets/lessons-v101/sa-kuru-firca.svg", "assets/lessons-v101/sa-enkaustik.svg", "assets/lessons-v101/mu-mikrosolma.svg", "assets/lessons-v101/mu-ftir.svg", "assets/lessons-v101/mu-xrf.svg", "assets/lessons-v101/mu-raman.svg", "assets/lessons-v101/mu-kalici-kimlik.svg", "assets/lessons-v101/mu-iiif.svg", "assets/lessons-v101/mu-rti.svg", "assets/lessons-v101/mu-tuz-izleme.svg", "assets/lessons-v101/mu-lignin.svg", "assets/lessons-v101/mu-elektrotip.svg", "assets/lessons-v101/mz-anakruz.svg", "assets/lessons-v101/mz-izoritmi.svg", "assets/lessons-v101/mz-konum.svg", "assets/lessons-v101/mz-appoggiatura.svg", "assets/lessons-v101/mz-alberti.svg", "assets/lessons-v101/mz-passacaglia.svg", "assets/lessons-v101/mz-rondo.svg", "assets/lessons-v101/mz-da-capo.svg", "assets/lessons-v101/mz-scordatura.svg", "assets/lessons-v101/mz-pizzicato.svg", "assets/lessons-v101/mi-yagmur-perdesi.svg", "assets/lessons-v101/mi-radyant.svg", "assets/lessons-v101/mi-notr-duzlem.svg", "assets/lessons-v101/mi-isik-rafi.svg", "assets/lessons-v101/mi-trombe.svg", "assets/lessons-v101/mi-ardgerme.svg", "assets/lessons-v101/mi-sandvic.svg", "assets/lessons-v101/mi-uzay-kafes.svg", "assets/lessons-v101/mi-katlanmis-plak.svg", "assets/lessons-v101/mi-dolgu-fitili.svg", "assets/lessons-v101/te-topolojik.svg", "assets/lessons-v101/te-dijkstra.svg", "assets/lessons-v101/te-birlesim-bul.svg", "assets/lessons-v101/te-trie.svg", "assets/lessons-v101/te-lru.svg", "assets/lessons-v101/te-tutarli-karma.svg", "assets/lessons-v101/te-vektor-saati.svg", "assets/lessons-v101/te-referans-dongu.svg", "assets/lessons-v101/te-rle.svg", "assets/lessons-v101/te-huffman.svg", "assets/lessons-v101/ta-antikythera.svg", "assets/lessons-v101/ta-diploma.svg", "assets/lessons-v101/ta-domesday.svg", "assets/lessons-v101/ta-indus.svg", "assets/lessons-v101/ta-portolan.svg", "assets/lessons-v101/ta-hansa.svg", "assets/lessons-v101/ta-sutton.svg", "assets/lessons-v101/ta-kultepe.svg", "assets/lessons-v101/ta-amfora.svg", "assets/lessons-v101/ta-demiryolu-saati.svg"]);

// V102: additive local educational feed content; no database operation.
SHELL.push(...["extra-facts-v102.js", "unique-media-v102.js", "media-license-inventory-v102.json", "gorsel-lisanslari-v102.html", "ORIGINAL-DIAGRAMS-V102.html", "assets/lessons-v102/ma-kapsama.svg", "assets/lessons-v102/ma-ozdeslik.svg", "assets/lessons-v102/ma-katalan.svg", "assets/lessons-v102/ma-derangement.svg", "assets/lessons-v102/ma-markov.svg", "assets/lessons-v102/ma-hall.svg", "assets/lessons-v102/ma-konigsberg.svg", "assets/lessons-v102/ma-boolean.svg", "assets/lessons-v102/fi-poynting.svg", "assets/lessons-v102/fi-mutual.svg", "assets/lessons-v102/fi-fazor.svg", "assets/lessons-v102/fi-terminal.svg", "assets/lessons-v102/fi-serbestlik.svg", "assets/lessons-v102/fi-malus2.svg", "assets/lessons-v102/fi-cift-kirik.svg", "assets/lessons-v102/fi-deri.svg", "assets/lessons-v102/fi-yer-degistirme.svg", "assets/lessons-v102/ki-faz-kurali.svg", "assets/lessons-v102/ki-eutek.svg", "assets/lessons-v102/ki-lewis-cift.svg", "assets/lessons-v102/ki-osmotik.svg", "assets/lessons-v102/ki-gecis-durum.svg", "assets/lessons-v102/ki-kompleks-iyon.svg", "assets/lessons-v102/ki-jahn-teller.svg", "assets/lessons-v102/ki-kinetik-kontrol.svg", "assets/lessons-v102/ki-yalanci-bir.svg", "assets/lessons-v102/bi-epistasis.svg", "assets/lessons-v102/bi-okazaki.svg", "assets/lessons-v102/bi-karyotip.svg", "assets/lessons-v102/bi-gameto.svg", "assets/lessons-v102/bi-apomorf.svg", "assets/lessons-v102/bi-hox.svg", "assets/lessons-v102/bi-endosimbiyoz.svg", "assets/lessons-v102/ti-afferent.svg", "assets/lessons-v102/ti-portal.svg", "assets/lessons-v102/ti-osteon.svg", "assets/lessons-v102/ti-iso.svg", "assets/lessons-v102/ti-csf.svg", "assets/lessons-v102/ti-otolith.svg", "assets/lessons-v102/ti-bloodbrain.svg", "assets/lessons-v102/ti-silli-epitel.svg", "assets/lessons-v102/as-aberasyon.svg", "assets/lessons-v102/as-nutation.svg", "assets/lessons-v102/as-limb.svg", "assets/lessons-v102/as-sarz.svg", "assets/lessons-v102/as-oksi.svg", "assets/lessons-v102/as-kirkwood.svg", "assets/lessons-v102/as-magnetar.svg", "assets/lessons-v102/as-helioseis.svg", "assets/lessons-v102/co-barchan.svg", "assets/lessons-v102/co-loess.svg", "assets/lessons-v102/co-pingo.svg", "assets/lessons-v102/co-thermo.svg", "assets/lessons-v102/co-polynya.svg", "assets/lessons-v102/co-katabatic.svg", "assets/lessons-v102/co-solif.svg", "assets/lessons-v102/co-dendritic.svg", "assets/lessons-v102/co-esker.svg", "assets/lessons-v102/ps-blocking.svg", "assets/lessons-v102/ps-algisal-hazirlama.svg", "assets/lessons-v102/ps-bystander.svg", "assets/lessons-v102/ps-overjust.svg", "assets/lessons-v102/ps-serial.svg", "assets/lessons-v102/ps-wm-loop.svg", "assets/lessons-v102/ps-prototip-ornek.svg", "assets/lessons-v102/ps-temel-duzey.svg", "assets/lessons-v102/ps-cogulcu-cehalet.svg", "assets/lessons-v102/ps-yardim-maliyeti.svg", "assets/lessons-v102/fe-grue.svg", "assets/lessons-v102/fe-hume.svg", "assets/lessons-v102/fe-zombie.svg", "assets/lessons-v102/fe-russell.svg", "assets/lessons-v102/fe-possible.svg", "assets/lessons-v102/fe-knowledge-how.svg", "assets/lessons-v102/fe-teleology.svg", "assets/lessons-v102/fe-arrow.svg", "assets/lessons-v102/fe-temellendirme.svg", "assets/lessons-v102/fe-tanisiklik.svg", "assets/lessons-v102/sa-drypoint.svg", "assets/lessons-v102/sa-verre.svg", "assets/lessons-v102/sa-damascene.svg", "assets/lessons-v102/sa-pentimento.svg", "assets/lessons-v102/sa-sinopia.svg", "assets/lessons-v102/sa-cartoon.svg", "assets/lessons-v102/sa-gesso.svg", "assets/lessons-v102/sa-scumble.svg", "assets/lessons-v102/sa-prunt.svg", "assets/lessons-v102/sa-trailing.svg", "assets/lessons-v102/mu-datalogger.svg", "assets/lessons-v102/mu-raking.svg", "assets/lessons-v102/mu-box.svg", "assets/lessons-v102/mu-ct.svg", "assets/lessons-v102/mu-airchange.svg", "assets/lessons-v102/mu-uv-fluo.svg", "assets/lessons-v102/mu-specular.svg", "assets/lessons-v102/mz-neighbor.svg", "assets/lessons-v102/mz-tessitura.svg", "assets/lessons-v102/mz-tuplet.svg", "assets/lessons-v102/mz-polymeter.svg", "assets/lessons-v102/mz-ametrik.svg", "assets/lessons-v102/mz-metrik-gecis.svg", "assets/lessons-v102/mi-squinch.svg", "assets/lessons-v102/mi-triforium.svg", "assets/lessons-v102/mi-entasis.svg", "assets/lessons-v102/mi-corbelling.svg", "assets/lessons-v102/mi-spandrel.svg", "assets/lessons-v102/mi-hypostyle.svg", "assets/lessons-v102/mi-pise.svg", "assets/lessons-v102/mi-hyperboloid.svg", "assets/lessons-v102/te-merkle.svg", "assets/lessons-v102/te-crc.svg", "assets/lessons-v102/te-parity.svg", "assets/lessons-v102/te-hmac.svg", "assets/lessons-v102/te-salt.svg", "assets/lessons-v102/te-deadlock.svg", "assets/lessons-v102/te-backpressure.svg", "assets/lessons-v102/te-debounce.svg", "assets/lessons-v102/te-css-ozgulluk.svg", "assets/lessons-v102/te-html-bool.svg", "assets/lessons-v102/ta-crossdate.svg", "assets/lessons-v102/ta-varv.svg", "assets/lessons-v102/ta-obsidyen.svg", "assets/lessons-v102/ta-mum.svg", "assets/lessons-v102/ta-luminesans.svg", "assets/lessons-v102/ta-manyetik.svg", "assets/lessons-v102/ed-lipogram.svg", "assets/lessons-v102/ed-palindrom.svg", "assets/lessons-v102/ed-metalepsis.svg", "assets/lessons-v102/en-historic.svg", "assets/lessons-v102/en-stationery.svg", "assets/lessons-v102/en-complement.svg"]);
