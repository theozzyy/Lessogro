const fs=require('fs'),path=require('path'),crypto=require('crypto');
module.exports=root=>{
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const refs=[...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)].map(m=>m[1]).filter(s=>!/^https?:|^\//.test(s));
 const files=[...new Set(['index.html','package.json','package-lock.json','capacitor.config.json','android/build.gradle','android/settings.gradle','android/app/build.gradle','android/variables.gradle','android/gradle/wrapper/gradle-wrapper.properties','android/app/src/main/AndroidManifest.xml','android/app/src/main/res/values/strings.xml','native/bridge.js','native/navigation.js','native/release-signing.gradle','tools/prepare-native.cjs','tools/build-android.cjs',...refs])].sort();
 const h=crypto.createHash('sha256');for(const f of files){h.update(f+'\0');h.update(fs.readFileSync(path.join(root,f)));}return h.digest('hex');
};
