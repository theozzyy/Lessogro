const fs=require('fs'),path=require('path'),crypto=require('crypto');
const sharp=require('sharp');
const root=path.resolve(__dirname,'..');
const specs=[
 {id:'olympus',file:'PIA00300 Olympus Mons.jpg',title:'Olympus Mons — Viking görüntü mozaiği',keys:['legacy-10055'],context:'NASA/JPL/USGS Viking gözlem mozaiği; Olympus Mons’un gerçek yüzey verisi. Yükseklik ölçüm grafiği değildir.'},
 {id:'io',file:'Io highest resolution true color.jpg',title:'Io — Galileo yüzey mozaiği',keys:['science-astronomi-io-volkanlari'],context:'Galileo’nun 1999 görüntülerinden renk mozaiği; kamera filtreleri görünür renge yakın bir görünüm verir. Yapay zekâ görüntüsü değildir.'},
 {id:'eclipse',file:'Lunar eclipse March 2007.jpg',title:'3 Mart 2007 tam Ay tutulması — fotoğraf dizisi',keys:['science-astronomi-ay-tutulmasi'],context:'Joshua Valcarcel’in 2007 tutulmasının aşamalarını gösteren gerçek fotoğraf dizisi. Dünya gölgesinin Ay üzerindeki ilerleyişini gösterir.'},
 {id:'nile',file:'NileDelta-EO.JPG',title:'Nil Deltası — Terra/MISR gözlemi',keys:['social-delta','legacy-10050'],context:'NASA’nın 30 Ocak 2001 tarihli Nil Deltası görüntüsü. Akarsu kolları ve kıyıda delta biçimi görülür; tüm Nil havzasını göstermez.'},
 {id:'amazon',file:'Amazon-river-NASA.jpg',title:'Amazon havzası — uzaydan nehir ve orman',keys:['legacy-10034','social-menderes'],context:'NASA’nın 1996 tarihli gerçek uzay fotoğrafı. Amazon havzasında orman örtüsü ve kıvrılan nehir kolları görülür; belirli bir ağacın türünü tanımlamaz.'},
 {id:'bee',file:'Bee Collecting Pollen 2004-08-14.jpg',title:'Çiçekte polen toplayan arı',keys:['legacy-10067','science-biyoloji-mutualizm'],context:'Jon Sullivan’ın gerçek arı fotoğrafı. Arı–çiçek etkileşimi için gözlem örneği; haplodiploidi fotoğraftan ölçülmez.'}
];
const bank=[]; // V59 kayıtlarında açık içerik anahtarları kullanılır.
for(const s of specs)if(s.pattern)s.keys=bank.filter(f=>f.feedHidden!==true&&f.course===s.course&&s.pattern.test(f.feedCard?.text||f.text)).map(f=>f.key);
const plain=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
async function get(url){const u=new URL(url);if(!['commons.wikimedia.org','upload.wikimedia.org','thumb.wikimedia.org'].includes(u.hostname))throw Error('Unexpected host');if(u.hostname==='upload.wikimedia.org')u.search='';for(let n=0;n<4;n++){const r=await fetch(u,{signal:AbortSignal.timeout(45000)});if(r.ok)return r;if(r.status!==429||n===3)throw Error(r.status+' '+u);await new Promise(done=>setTimeout(done,10000));}}
(async()=>{
 fs.mkdirSync(path.join(root,'assets/licensed-v59'),{recursive:true});fs.mkdirSync(path.join(root,'media-evidence-v59'),{recursive:true});
 const rows=[];
 for(const s of specs){
  if(!s.keys.length){console.log('NO_MATCH',s.id);continue;}
  const url='https://commons.wikimedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',prop:'imageinfo',iiprop:'url|extmetadata|sha1',titles:'File:'+s.file});
  const data=await(await get(url)).json();const p=Object.values(data.query.pages)[0],info=p.imageinfo[0],m=info.extmetadata,license=m.LicenseShortName.value;
  if(!['CC0','Public domain','CC BY 4.0','CC BY 3.0'].includes(license)){console.log('REJECTED_LICENSE',s.id,license);continue;}
  const cache=path.join(__dirname,s.id+'-original.jpg');
  const bytes=fs.existsSync(cache)?fs.readFileSync(cache):Buffer.from(await(await get(info.url)).arrayBuffer());fs.writeFileSync(cache,bytes);
  if(crypto.createHash('sha1').update(bytes).digest('hex')!==info.sha1)throw Error('Source hash mismatch');
  const local='assets/licensed-v59/'+s.id+'.jpg';await sharp(bytes).rotate().resize({width:1600,height:1600,fit:'inside',withoutEnlargement:true}).jpeg({quality:88}).toFile(path.join(root,local));
  const b=fs.readFileSync(path.join(root,local)),meta=await sharp(b).metadata();
  const row={id:s.id,file:local,contentKeys:s.keys,title:s.title,context:s.context,sourceUrl:info.descriptionurl,originalUrl:info.url,sourceTitle:s.file,author:plain(m.Artist?.value),license,licenseUrl:license==='Public domain'?'https://creativecommons.org/publicdomain/mark/1.0/':String(m.LicenseUrl?.value||'https://creativecommons.org/publicdomain/zero/1.0/').replace('http:','https:'),accessedAt:'2026-10-17',originalSha1:info.sha1,originalSha1Verified:true,sha256:hash(b),bytes:b.length,width:meta.width,height:meta.height,changes:'Yön bilgisi uygulandı, oran korunarak en fazla 1600 piksele küçültüldü ve JPEG kodlandı. İçerik eklenmedi/silinmedi. '+(s.id==='volcano'?'Kaynak dosya daha önce renk/kontrast düzenlemesi görmüştür.':''),rightsReview:'Kadrajda tanınabilir kişi, logo veya özel mülk odağı yok. Bilimsel/tarihî bağlamda gösterilir; kurum onayı ima edilmez. '+(/olympus|io/.test(s.id)?'NASA işareti veya ticari ürün onayı kullanılmaz.':''),credit:s.title+' — '+plain(m.Artist?.value)+' — '+license,evidence:'media-evidence-v59/'+s.id+'.json'};
  fs.writeFileSync(path.join(root,row.evidence),JSON.stringify({accessedAt:row.accessedAt,source:row.sourceUrl,sha1:info.sha1,metadata:m},null,2));rows.push(row);console.log('ADDED',s.id,license,s.keys.length,b.length);
  fs.writeFileSync(path.join(root,'media-license-inventory-v59.json'),JSON.stringify({version:59,date:'2026-10-17',files:rows},null,2));await new Promise(done=>setTimeout(done,2500));
 }
 fs.writeFileSync(path.join(root,'media-license-inventory-v59.json'),JSON.stringify({version:59,date:'2026-10-17',files:rows},null,2));
})().catch(e=>{console.error(e);process.exitCode=1});
