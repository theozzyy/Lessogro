'use strict';
const fs=require('fs'),path=require('path'),cp=require('child_process');
const root=path.resolve(__dirname,'..'),mode=process.argv[2]||'release',buildEnv={...process.env};
if(process.platform==='win32'&&process.env.KONUPIK_JAVA_TMP){
 const dir=path.resolve(process.env.KONUPIK_JAVA_TMP);
 if(!/^[\x21-\x7e]+$/.test(dir)||dir.length>65)throw Error('Java soket geçici dizini kısa, ASCII ve boşluksuz olmalı.');
 fs.mkdirSync(dir,{recursive:true});
 buildEnv.JAVA_TOOL_OPTIONS=[process.env.JAVA_TOOL_OPTIONS||'','-Djdk.net.unixdomain.tmpdir='+dir,'-Djava.io.tmpdir='+dir].filter(Boolean).join(' ');
}
if(!['release','debug'].includes(mode))throw Error('Mode must be release or debug');
if(!fs.existsSync(path.join(root,'capacitor.config.json'))||!fs.existsSync(path.join(root,'android/gradlew.bat')))throw Error('Önce onaylanan applicationId ile configure-android.cjs ve cap add android çalıştırılmalı.');
const config=JSON.parse(fs.readFileSync(path.join(root,'capacitor.config.json')));
if(config.server?.url)throw Error('Remote website wrapper is not supported');
function run(command,args,options={}){const r=cp.spawnSync(command,args,{cwd:root,env:buildEnv,stdio:'inherit',shell:process.platform==='win32'&&/\.(bat|cmd)$/.test(command),...options});if(r.error)throw r.error;if(r.status!==0)process.exit(r.status||1);}
run(process.execPath,[path.join(__dirname,'prepare-native.cjs')]);
run(process.execPath,[path.join(root,'node_modules/@capacitor/cli/bin/capacitor'),'sync','android']);
const names=['KONUPIK_KEYSTORE','KONUPIK_STORE_PASSWORD','KONUPIK_KEY_ALIAS','KONUPIK_KEY_PASSWORD'];
const signing=names.filter(n=>!!process.env[n]);
if(mode==='release'&&signing.length!==0&&signing.length!==names.length)throw Error('İmzalama için dört ortam değişkeninin tamamı gerekir; parolalar yazdırılmaz.');
if(process.env.KONUPIK_KEYSTORE&&!fs.existsSync(process.env.KONUPIK_KEYSTORE))throw Error('Keystore file not found');
const java=process.env.JAVA_HOME?path.join(process.env.JAVA_HOME,'bin',process.platform==='win32'?'java.exe':'java'):'java';
const init=process.env.KONUPIK_GRADLE_INIT;
if(init&&!fs.existsSync(init))throw Error('Gradle init script not found');
// Wrapper'ı doğrudan Java ile başlat: Windows shell birleştirmesi yapılmaz.
run(java,['-Dorg.gradle.appname=gradlew','-classpath',path.join(root,'android/gradle/wrapper/gradle-wrapper.jar'),'org.gradle.wrapper.GradleWrapperMain',mode==='debug'?'assembleDebug':'bundleRelease','--no-daemon',...(process.env.KONUPIK_OFFLINE_BUILD==='1'?['--offline']:[]),...(init?['--init-script',path.resolve(init)]:[])],{cwd:path.join(root,'android')});
console.log(mode==='debug'?'Debug APK üretildi; Play teslimi değildir.':signing.length===4?'Release AAB üretildi; imza ayrıca jarsigner ile doğrulanmalıdır.':'İmzasız release AAB üretildi; Play’e yüklenebilir imzalı paket değildir.');
