'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto'),esbuild=require('esbuild');
const root=path.resolve(__dirname,'..'),out=path.join(root,'www');
const excluded=new Set(['mascot-owl.png','node_modules','www','android','supabase','native','tools','artifacts','.git','kontroller-v63','ads-config.js','ads-screen.js','ads-consent.js','ads-site.js','feed-ads.js','feed-ads.css','ads.txt','sw.js']);
const rootFiles=/\.(?:js|css|html|png|svg|ico|webmanifest|woff2?|mp3|wav|ogg)$/i;
async function run(){
 if(out!==path.join(root,'www')||path.dirname(out)!==root)throw Error('Unsafe build directory');
 if(fs.existsSync(out)){if(fs.lstatSync(out).isSymbolicLink()||fs.realpathSync(out)!==path.join(fs.realpathSync(root),'www'))throw Error('Build directory must not be a linked location');fs.rmSync(out,{recursive:true,force:true});}
 fs.mkdirSync(out,{recursive:true});
 function copyDir(from,to){fs.mkdirSync(to,{recursive:true});for(const e of fs.readdirSync(from,{withFileTypes:true})){if(e.isSymbolicLink())throw Error('Linked asset unsupported');const a=path.join(from,e.name),b=path.join(to,e.name);if(e.isDirectory())copyDir(a,b);else fs.writeFileSync(b,fs.readFileSync(a));}}
 for(const e of fs.readdirSync(root,{withFileTypes:true})){
  if(excluded.has(e.name)||e.name.startsWith('.'))continue;
  if(e.isDirectory()&&['assets','okuma','media-evidence-v63','media-evidence-v64','media-evidence-v67'].includes(e.name))copyDir(path.join(root,e.name),path.join(out,e.name));
  else if(e.isFile()&&rootFiles.test(e.name))fs.copyFileSync(path.join(root,e.name),path.join(out,e.name));
 }
 // JSON hak envanterleri kullanıcı bağlantılarının çalışması için pakete alınır.
 for(const f of fs.readdirSync(root).filter(f=>/^(media-license|photos-approved|licensed-media|media-additions|ui-art-provenance).*\.json$/.test(f)))fs.copyFileSync(path.join(root,f),path.join(out,f));
 fs.mkdirSync(path.join(out,'vendor'),{recursive:true});
 await esbuild.build({stdin:{contents:"export * from '@supabase/supabase-js';",resolveDir:root},bundle:true,format:'iife',globalName:'supabase',platform:'browser',target:'es2022',outfile:path.join(out,'vendor/supabase.js'),legalComments:'eof'});
 await esbuild.build({entryPoints:[path.join(root,'native/bridge.js')],bundle:true,format:'iife',platform:'browser',target:'es2022',outfile:path.join(out,'native-bridge.js'),legalComments:'eof'});
 const routes=Object.fromEntries(JSON.parse(fs.readFileSync(path.join(root,'vercel.json'))).rewrites.filter(r=>!r.source.includes(':')&&!r.source.includes('*')).map(r=>[r.source,r.destination]));
 routes['/hesap-silme']='/hesap-silme.html';
 fs.writeFileSync(path.join(out,'native-routes.js'),'window.LessogroNativeRoutes='+JSON.stringify(routes)+';');
 for(const rel of ['index.html','hesap-silme.html']){
  let html=fs.readFileSync(path.join(out,rel),'utf8');
  html=html.replace(/<script\b[^>]*src="(?:ads-config|ads-screen|ads-consent|ads-site|feed-ads)\.js"[^>]*><\/script>/g,'');
  html=html.replace(/<link\b[^>]*rel="(?:preconnect|dns-prefetch)"[^>]*>/g,'');
  html=html.replace(/<script\b[^>]*id="supabase-sdk"[^>]*><\/script>/g,'<script id="supabase-sdk" defer src="vendor/supabase.js"></script>');
  html=html.replace('</head>','<script defer src="native-routes.js"></script><script defer src="native-bridge.js"></script></head>');
  fs.writeFileSync(path.join(out,rel),html);
 }
 // PWA Service Worker yerel Android paketi üzerinde önceki dosyaları gölgeleyemez.
 const app=path.join(out,'app.js');let js=fs.readFileSync(app,'utf8');
 if(!js.includes("if ('serviceWorker' in navigator &&"))throw Error('Service Worker guard changed; review native packaging');
 js=js.replace("if ('serviceWorker' in navigator &&", "if (!window.LessogroNative?.isNative && 'serviceWorker' in navigator &&");
 fs.writeFileSync(app,js);
 const supa=path.join(out,'supabase.js');js=fs.readFileSync(supa,'utf8');
 js=js.replaceAll("new URL('./',location.href).href","(window.LessogroNative?.isNative?'https://lessogro.vercel.app/':new URL('./',location.href).href)");
 js=js.replace("script.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';","script.src='vendor/supabase.js';");
 fs.writeFileSync(supa,js);
 const index=fs.readFileSync(path.join(out,'index.html'),'utf8');
 if(/src="https?:|src="(?:ads-config|ads-site|feed-ads)\.js/.test(index)||/server\s*:\s*\{\s*url/.test(fs.existsSync(path.join(root,'capacitor.config.json'))?fs.readFileSync(path.join(root,'capacitor.config.json'),'utf8'):''))throw Error('Native build must bundle application assets and exclude web advertising / remote server URL');
 const digest=crypto.createHash('sha256').update(index).digest('hex');
 console.log(JSON.stringify({webDir:'www',bundledApplication:true,bundledSupabaseSdk:true,webAdScripts:0,indexSha256:digest}));
}
run().catch(e=>{console.error(e);process.exitCode=1;});
