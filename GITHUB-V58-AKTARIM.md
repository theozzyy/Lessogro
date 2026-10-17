# V58 GitHub aktarımı

Bu dal, yerel V58 paketinin 65 dosyasını V57 ana dalıyla karşılaştırarak taşır. Ek olarak bu dalın Vercel önizlemesini kapatan vercel.json anahtarı ve bu not eklenmiştir. Eski dosyalar silinmez; ders/soru/cevap, kullanıcı ilerleme, puanlama, lig ve SQL kayıtları değiştirilmez.

## Dağıtım

- codex/v58-tam-ekran-akis dalında git.deploymentEnabled=false.
- Ana dala otomatik birleştirme veya deployment yapılmadı. Birleştirme, bağlı Vercel projesinin üretim dağıtımını tetikleyebilir.
- Supabase/SQL adımı yoktur.

## Kontroller ve lisanslar

Yerel kontroller ve sınırları AKIS-V58-KILAVUZU.md ile verification-v58/ altında; 19 görselin dosya bazında kayıtları media-license-inventory-v58.json ve media-evidence-v58/ içindedir. Fotoğrafı doğrulanmamış konularda önceki özgün şemalar korunur.

AKIS-V58-KILAVUZU.md ve V58-DEGISEN-DOSYALAR.json yerel ZIP hazırlanırken oluşturulmuştur. Oradaki GitHub'a aktarılmadı ifadesi ZIP'in hazırlandığı aşamayı anlatır. Sonraki kullanıcı talimatıyla dosyalar bu dala aktarılmıştır. Bu iki dosyanın içerikleri yerel ZIP ile eşleşmesi için aynen korunmuştur. vercel.json ve bu aktarım notu ZIP değişiklik manifestine dahil değildir.
