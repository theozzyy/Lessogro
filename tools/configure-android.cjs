'use strict';
const fs=require('fs'),path=require('path');const root=path.resolve(__dirname,'..'),appId=process.argv[2];
if(!appId||!/^([a-z][a-z0-9_]*\.){2,}[a-z][a-z0-9_]*$/.test(appId))throw Error('Kullanıcının onayladığı applicationId gerekir; varsayılan üretim kimliği seçilmez.');
const target=path.join(root,'capacitor.config.json');
if(fs.existsSync(target)&&JSON.parse(fs.readFileSync(target)).appId!==appId)throw Error('Var olan paket kimliği otomatik değiştirilmez.');
fs.writeFileSync(target,JSON.stringify({appId,appName:'DersKaydır',webDir:'www',backgroundColor:'#090c0e',android:{backgroundColor:'#090c0e',allowMixedContent:false},plugins:{SplashScreen:{launchAutoHide:false,backgroundColor:'#090c0e',showSpinner:false},StatusBar:{style:'DARK',backgroundColor:'#090c0e'}}},null,2));
console.log('Kullanıcı onaylı kimlik yapılandırıldı: '+appId);
