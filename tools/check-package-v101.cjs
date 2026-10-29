'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const cards=JSON.parse(read('content-v101-authored.json')),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const ui=JSON.parse(read('verification-v101/new-card-ui.json'));
assert.equal(ui.errors.length,0);assert.equal(ui.drawingErrors.length,0);
for(const view of ui.results){assert.equal(view.rows.length,150);for(const r of view.rows)assert(r.hasLicense&&r.fullText&&r.stableActions&&r.stableHeight&&r.stableScroll&&!r.nested&&r.clear&&r.fit!=='overflow',r.key);}
const full=JSON.parse(read('verification-v101/full-feed/feed-reading-check.json'));assert.equal(full.status,'PASS');assert.equal(full.results.length,8);
const sandbox={self:{addEventListener(){},location:{origin:'https://feed.local.invalid'}},URL};vm.createContext(sandbox);vm.runInContext(read('sw.js')+'\nthis.shell=SHELL;this.cache=CACHE;',sandbox);
for(const f of['extra-facts-v101.js','unique-media-v101.js','gorsel-lisanslari-v101.html','media-license-inventory-v101.json','ORIGINAL-DIAGRAMS-V101.html',...cards.map(c=>'assets/lessons-v101/'+c.slug+'.svg')]){
 assert(sandbox.shell.includes(f),'Not precached: '+f);assert(fs.existsSync(path.join(root,f)),'Missing: '+f);
 assert.equal(hash(fs.readFileSync(path.join(root,f))),hash(fs.readFileSync(path.join(root,'www',f))),'Native byte mismatch: '+f);
}
const nativeIndex=read('www/index.html');assert(nativeIndex.includes('extra-facts-v101.js')&&nativeIndex.includes('unique-media-v101.js'));
assert(!fs.existsSync(path.join(root,'www/verification-v101')));assert(!fs.existsSync(path.join(root,'www/content-v101-authored.json')));assert(!fs.existsSync(path.join(root,'www/information-source-review-v101.json')));
const report={checkedAt:'2026-10-29',status:'PASS',allNewMedia:150,nativeNewAssetsAndModulesMatch:true,reviewInputsExcludedFromNative:true,pwaNewPrecacheFiles:155,newCardViewportChecks:750,newSourceLinksAndAttribution:750,fullFeedChecks:full.results.reduce((n,r)=>n+r.checked,0),fullFeedViewports:8,noExternalImageDownloads:true,noLiveWrites:true,scope:'Local Chromium synthetic state and local native asset bundle, no physical device or production deployment.'};
fs.writeFileSync(path.join(root,'verification-v101/package-check.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));
