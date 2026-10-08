/* Veri/medya yazım aracı. Çalıştırma: node tools/build-media.cjs
   Kaynak fotoğraf seçimi sabittir; API araması veya rastgele medya seçimi yapmaz. */
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const dir = path.resolve(__dirname, '..');
const ctx = { localStorage: { getItem: () => null, setItem() {} } };
ctx.window = ctx;
for (const file of ['facts.js','extra-facts-science.js','extra-facts-social.js',
    'extra-facts-humanities.js','content-engine.js','visual-scenes.js','visuals.js']) {
    vm.runInNewContext(fs.readFileSync(path.join(dir,file),'utf8'),ctx,{filename:file});
}
const overrides = JSON.parse(fs.readFileSync(path.join(dir,'media-overrides.json'),'utf8'));
const directory = path.join(dir,'assets','media');
fs.mkdirSync(directory,{recursive:true});
const occupied = new Map(), entries = {}, counts = {cards:0,external:0,local:0,duplicatesReplaced:0};
const artworks=new Map();
function writeArt(file,svg,key) {
    const digest=crypto.createHash('sha256').update(svg).digest('hex');
    const other=artworks.get(digest);
    if(other && other!==key)throw Error('İki kartın çizimi aynı: '+key+' / '+other);
    artworks.set(digest,key);fs.writeFileSync(path.join(dir,file),svg);
}
const hues = {Tarih:30,'Coğrafya':165,'Vatandaşlık':43,'Müzecilik':36,Edebiyat:335,
    Psikoloji:260,Astronomi:226,Biyoloji:142,Sanat:315,Felsefe:275,Fizik:193,
    Kimya:171,Matematik:214,'Tıp':351,'Müzik':287,Mimari:39,Teknoloji:200};
function commonsFile(raw) {
    try {
        const u=new URL(raw);
        if (!/(^|\.)(wikimedia\.org)$/.test(u.hostname)) return '';
        const p=u.pathname.split('/').filter(Boolean);
        const special=p.findIndex(s=>/^Special:(FilePath|Redirect)$/i.test(s));
        if(special>=0)return decodeURIComponent(p.slice(special+1).filter(s=>s!=='file').join('/'));
        const at=p.indexOf('commons');
        if(at>=0)return decodeURIComponent(p[at+(p[at+1]==='thumb'?4:3)]||'');
    } catch {}
    return '';
}
function mediaIdentity(raw) {
    const file=commonsFile(raw);
    if(file)return 'commons:'+file.normalize('NFC').replace(/_/g,' ').toLocaleLowerCase('en');
    const u=new URL(raw,'https://lessogro.invalid/');
    // CDN boyut/kalite parametreleri aynı dosyayı benzersiz hale getirmez.
    return u.origin+decodeURIComponent(u.pathname);
}
for (const fact of ctx.StudyBank.facts) {
    const stem='card-'+fact.id, fallback='assets/media/'+stem+'.svg';
    const quizBg='assets/media/'+stem+'-quiz.svg';
    const quizLandscapeBg='assets/media/'+stem+'-wide.svg';
    writeArt(fallback,ctx.StudyVisuals.svg(fact),fact.key);
    writeArt(quizBg,ctx.StudyVisuals.svg(fact,{quiz:true}),fact.key);
    writeArt(quizLandscapeBg,ctx.StudyVisuals.svg(fact,{quiz:true,landscape:true}),fact.key);
    const override=overrides[fact.key] || {}, file=commonsFile(fact.img);
    let bg=override.bg || (file?'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(file)+'?width=1280':fallback);
    let attribution=override.attribution || (file?{
        provider:'Wikimedia Commons',file,
        source:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file),
        licenseUrl:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file)
    }:null);
    const identity=mediaIdentity(bg);
    if(occupied.has(identity)) {
        if(override.bg)throw Error('Aynı medya iki karta atanamaz: '+fact.key+' / '+occupied.get(identity));
        bg=fallback; attribution=null; counts.duplicatesReplaced++;
    }
    occupied.set(mediaIdentity(bg),fact.key);
    const videoUrl=override.videoUrl || override.video || null;
    if(videoUrl) {
        const videoId=mediaIdentity(videoUrl), other=occupied.get(videoId);
        if(other && other!==fact.key)throw Error('Aynı video iki karta atanamaz: '+fact.key+' / '+other);
        occupied.set(videoId,fact.key);
    }
    const seed=ctx.StudyBank.hash(fact.key), hue=hues[fact.course] || 210;
    const gradient=`radial-gradient(ellipse at ${25+seed%51}% ${15+(seed>>>8)%46}%, hsla(${hue},65%,42%,.45), transparent 70%), linear-gradient(${125+seed%61}deg, hsl(${hue},42%,19%), hsl(${hue+20},38%,11%))`;
    entries[fact.key]={id:fact.id,topic:fact.topic,bg,fallback,quizBg,quizLandscapeBg,
        videoUrl,videoAttribution:override.videoAttribution || null,
        gradient,fit:override.fit || (/\.svg(?:\?|$)/i.test(bg)?'contain':'cover'),
        attribution:attribution || {provider:'Lessogro',author:'Lessogro',license:'Konuya özel çizim'},
        ...(override.context?{context:override.context}:{})};
    counts.cards++;
    if(/^https:/.test(bg))counts.external++;else counts.local++;
}
const records=Object.values(entries);
if(new Set(records.map(r=>mediaIdentity(r.bg))).size!==records.length)throw Error('Medya kimliği çakışması');
fs.writeFileSync(path.join(dir,'media-catalog.js'),`/* Kart başına sabit medya. tools/build-media.cjs tarafından yazılır. */\nwindow.StudyMediaCatalog = ${JSON.stringify(entries,null,2)};\n// İlgili veri dosyasındaki her normalleştirilmiş karta açık bg/video alanlarını ekle.\nfor (const fact of StudyBank.facts) {\n    const media=StudyMediaCatalog[fact.key];\n    if (media) Object.assign(fact,{bg:media.bg,videoUrl:media.videoUrl});\n}\n`);
fs.writeFileSync(path.join(dir,'MEDYA-SAYILARI.json'),JSON.stringify(counts,null,2)+'\n');
console.log(JSON.stringify(counts));
