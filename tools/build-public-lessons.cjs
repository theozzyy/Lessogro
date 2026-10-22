/* Statik okuma derleyicisi: yalnız mevcut, editoryal ders metinlerini okur.
 * Uygulamayı, oturumu, Supabase'i, medyayı veya reklam kodunu çalıştırmaz.
 * Yeni soru/kayıt üretmez; kullanıcı verisi ve cevap seçenekleri dışa aktarılmaz.
 * Çalıştırma: uygulama kökünde node tools/build-public-lessons.cjs
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const origin = 'https://lessogro.vercel.app';
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const slug = value => String(value).toLocaleLowerCase('tr-TR').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const write = (name, content) => {const file = path.join(root, name);fs.mkdirSync(path.dirname(file), {recursive:true});fs.writeFileSync(file, content, 'utf8');};
const sourceLink = value => {
    try {const url = new URL(value);return url.protocol === 'https:' ? url.href : null;} catch {return null;}
};
const shortDescription = text => {
    const copy = String(text).replace(/\s+/g, ' ').trim();
    if(copy.length <= 165)return copy;
    const prefix = copy.slice(0, 162);return prefix.slice(0, prefix.lastIndexOf(' ')) + '…';
};

// v53 ekleri JSON olarak saklanır. Orijinal dosyaya veya soru sırasına yazılmaz.
const v53Source = read('extra-facts-v53.js');
const marker = 'const additions = ';
const start = v53Source.indexOf(marker) + marker.length;
const end = v53Source.indexOf('\n];', start);
if(start < marker.length || end < 0)throw new Error('v53 ders verisi okunamadı; sayfa üretilmedi.');
const additions = JSON.parse(v53Source.slice(start, end + 2));

// İngilizce veri modüllerinin add() kayıtlarını izole, ağa erişmeyen veri
// bağlamında derle. Burada DOM, fetch, storage, require veya uygulama kodu yoktur.
const dataContext = vm.createContext({baseFacts:[], window:{}});
for(const name of ['extra-facts-english.js', 'extra-facts-v45.js']) {
    new vm.Script(read(name), {filename:name}).runInContext(dataContext, {timeout:5000});
}
const english = Array.from(dataContext.baseFacts).filter(fact => fact.course === 'İngilizce' && fact.unit && fact.unitTitle);
const lessons = [];
for(const fact of additions.filter(item => item.feedCard && item.feedHidden !== true)) {
    const related = additions.filter(item => item.feedGroupKey === fact.feedGroupKey);
    const courseSlug = slug(fact.course);
    const topicSlug = fact.feedGroupKey.replace(/^v53-/, '').replace(new RegExp('^' + courseSlug + '-'), '');
    lessons.push({key:fact.feedGroupKey, course:fact.course, courseSlug, topicSlug,
        title:fact.feedCard.title, subtitle:fact.topic, intro:fact.feedCard.text,
        level:fact.feedCard.level || fact.level, examples:related,
        sources:[fact.feedCard.source, ...related.map(item => item.source)],
        sourceFiles:['extra-facts-v53.js'], sourceKeys:related.map(item => item.key)});
}
const units = new Map();
for(const fact of english) {
    if(!units.has(fact.unit))units.set(fact.unit, []);
    units.get(fact.unit).push(fact);
}
for(const [unit, records] of units) {
    lessons.push({key:'english-unit-' + unit, course:'İngilizce', courseSlug:'ingilizce',
        topicSlug:'unite-' + unit, title:records[0].unitTitle, subtitle:'Ünite ' + unit,
        intro:'', level:[...new Set(records.map(item => item.level))].join(' / '), examples:records,
        sources:records.map(item => item.source),
        sourceFiles:[...new Set(records.map(item => item.key.startsWith('v45-') ? 'extra-facts-v45.js' : 'extra-facts-english.js'))],
        sourceKeys:records.map(item => item.key)});
}
const courses = new Map();
for(const lesson of lessons) {
    if(!lesson.title || !lesson.examples.length || !lesson.examples.every(item => item.text && item.explanation))throw new Error('Eksik ders metni: ' + lesson.key);
    lesson.url = '/dersler/' + lesson.courseSlug + '/' + lesson.topicSlug;
    lesson.file = 'okuma/' + lesson.courseSlug + '/' + lesson.topicSlug + '.html';
    lesson.sources = [...new Set(lesson.sources.map(sourceLink).filter(Boolean))];
    if(!courses.has(lesson.courseSlug))courses.set(lesson.courseSlug, {name:lesson.course, slug:lesson.courseSlug, lessons:[]});
    courses.get(lesson.courseSlug).lessons.push(lesson);
}

const routes = [];
function documentPage({title, description, url, file, body, breadcrumbs = []}) {
    const crumbs = breadcrumbs.length ? '<nav class="breadcrumbs" aria-label="Konum">' + breadcrumbs.map(crumb => '<a href="' + escape(crumb.url) + '">' + escape(crumb.title) + '</a>').join('<span aria-hidden="true">›</span>') + '</nav>' : '';
    // Script, uzak font/görsel, iframe ve auth istemcisi bulunmaz. İlk HTML yanıtı
    // bütün anlatımı içerir; JavaScript kapalıyken de aynı içeriği okuyabilirsiniz.
    const html = `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="theme-color" content="#090c0e">
  <meta name="color-scheme" content="dark">
  <title>${escape(title)} · DersKaydır</title>
  <meta name="description" content="${escape(description)}">
  <link rel="canonical" href="${escape(origin + url)}">
  <link rel="icon" href="/favicon.ico">
  <link rel="stylesheet" href="/okuma/okuma.css">
</head>
<body>
  <a class="skip-link" href="#icerik">İçeriğe geç</a>
  <header class="site-header"><a class="brand" href="/dersler">Ders<span>Kaydır</span></a><nav aria-label="Ana bağlantılar"><a href="/dersler">Dersler</a><a href="/">Uygulamayı aç</a></nav></header>
  <main id="icerik">${crumbs}${body}</main>
  <footer><nav aria-label="Yasal sayfalar"><a href="/gizlilik-politikasi">Gizlilik Politikası</a><a href="/kullanim-kosullari">Kullanım Koşulları</a><a href="/telif-icerik-bildirimi">Telif / İçerik Bildirimi</a><a href="mailto:lessogro@gmail.com">İletişim</a></nav><p>DersKaydır · Ders anlatımları</p></footer>
</body>
</html>
`;
    write(file, html);routes.push({url, file, title});
}
const card = lesson => `<li><a class="lesson-link" href="${escape(lesson.url)}"><span class="eyebrow">${escape(lesson.subtitle)}${lesson.level ? ' · ' + escape(lesson.level) : ''}</span><h2>${escape(lesson.title)}</h2><p>${escape(shortDescription(lesson.intro || lesson.examples[0].explanation))}</p><span class="read-link">Anlatımı oku <span aria-hidden="true">→</span></span></a></li>`;
documentPage({title:'Ders anlatımları', description:'DersKaydır ders anlatımlarını konu açıklamaları, çözümlü örnekleri ve kaynaklarıyla oku. Derslere giriş yapmadan erişebilirsin.', url:'/dersler', file:'okuma/index.html',
    body:`<section class="page-heading"><p class="eyebrow">DersKaydır · Okuma alanı</p><h1>Ders anlatımları</h1><p>Konuları açıklamaları ve çözümlü örnekleriyle incele. Test çözmek ve ilerlemeni kaydetmek için uygulamaya geçebilirsin.</p></section><ul class="course-grid">${[...courses.values()].map(course => `<li><a class="course-link" href="/dersler/${escape(course.slug)}"><h2>${escape(course.name)}</h2><p>${course.lessons.length} konu anlatımı</p><span class="read-link">Konuları gör <span aria-hidden="true">→</span></span></a></li>`).join('')}</ul>`});
for(const course of courses.values()) {
    documentPage({title:course.name + ' ders anlatımları', description:course.name + ' konularını açıklamaları, çözümlü örnekleri ve kaynaklarıyla incele.', url:'/dersler/' + course.slug, file:'okuma/' + course.slug + '/index.html', breadcrumbs:[{title:'Dersler', url:'/dersler'}],
        body:`<section class="page-heading"><p class="eyebrow">Ders anlatımları</p><h1>${escape(course.name)}</h1><p>${course.lessons.length} konu anlatımı</p></section><ul class="lesson-list">${course.lessons.map(card).join('')}</ul>`});
    for(const lesson of course.lessons) {
        const examples = lesson.examples.map(fact => `<section class="example" id="${escape(fact.key)}"><h3>${escape(fact.topic)}</h3><p>${escape(fact.text)}</p><p class="explanation">${escape(fact.explanation)}</p></section>`).join('');
        const sources = lesson.sources.length ? `<section class="sources" aria-labelledby="kaynak-baslik"><h2 id="kaynak-baslik">Bilgi kaynakları</h2><ul>${lesson.sources.map(source => `<li><a href="${escape(source)}" rel="noopener noreferrer">${escape(new URL(source).hostname)} · ${escape(decodeURI(new URL(source).pathname))}</a></li>`).join('')}</ul></section>` : '';
        documentPage({title:lesson.title, description:shortDescription(lesson.intro || lesson.examples[0].explanation), url:lesson.url, file:lesson.file,
            breadcrumbs:[{title:'Dersler', url:'/dersler'}, {title:course.name, url:'/dersler/' + course.slug}],
            body:`<article><header class="page-heading"><p class="eyebrow">${escape(course.name)} · ${escape(lesson.subtitle)}${lesson.level ? ' · ' + escape(lesson.level) : ''}</p><h1>${escape(lesson.title)}</h1></header>${lesson.intro ? '<section class="concept"><h2>Konu anlatımı</h2><p>' + escape(lesson.intro) + '</p></section>' : ''}<section class="examples" aria-labelledby="ornek-baslik"><h2 id="ornek-baslik">Açıklamalı örnekler</h2>${examples}</section>${sources}<nav class="article-end" aria-label="Ders bağlantıları"><a href="/dersler/${escape(course.slug)}">${escape(course.name)} konularına dön</a><a href="/">Uygulamada çalış</a></nav></article>`});
    }
}

// Yalnız üretilmiş, gerçek sayfalar yönlendirilir; bilinmeyen ders URL'sini
// index.html'e döndüren catch-all/soft-404 kuralı eklenmez.
const vercel = JSON.parse(read('vercel.json'));
vercel.rewrites = [...(vercel.rewrites || []).filter(item => item.source !== '/dersler' && !item.source.startsWith('/dersler/')),
    ...routes.map(route => ({source:route.url, destination:'/' + route.file}))];
write('vercel.json', JSON.stringify(vercel, null, 2) + '\n');
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + [...routes.map(route => route.url), '/gizlilik-politikasi', '/kullanim-kosullari', '/telif-icerik-bildirimi'].map(url => '  <url><loc>' + escape(origin + url) + '</loc></url>').join('\n') + '\n</urlset>\n');
write('robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + origin + '/sitemap.xml\n');
write('okuma/manifest.json', JSON.stringify({version:1, origin, routes, lessons:lessons.map(lesson => ({key:lesson.key, course:lesson.course, url:lesson.url, sourceFiles:lesson.sourceFiles, sourceKeys:lesson.sourceKeys}))}, null, 2) + '\n');
const pageMap = Object.fromEntries(routes.flatMap(route => [[route.url, route.file], ['/' + route.file, route.file]]));
const sw = read('sw.js');
const swStart = '// PUBLIC_READING_ROUTES_BEGIN', swEnd = '// PUBLIC_READING_ROUTES_END';
if(!sw.includes(swStart) || !sw.includes(swEnd))throw new Error('Okuma sayfaları için Service Worker rota alanı bulunamadı.');
const before = sw.slice(0, sw.indexOf(swStart));
const after = sw.slice(sw.indexOf(swEnd) + swEnd.length);
write('sw.js', before + swStart + '\nconst READING_PAGES = Object.freeze(' + JSON.stringify(pageMap, null, 2) + ');\n' + swEnd + after);
console.log(JSON.stringify({courses:courses.size, lessons:lessons.length, htmlPages:routes.length, existingExampleRecords:lessons.reduce((sum, lesson) => sum + lesson.examples.length, 0)}, null, 2));
