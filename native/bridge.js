import {Capacitor} from '@capacitor/core';
import {App} from '@capacitor/app';
import {Browser} from '@capacitor/browser';
import {Share} from '@capacitor/share';
import {SplashScreen} from '@capacitor/splash-screen';
import {StatusBar,Style} from '@capacitor/status-bar';
import {publicShareData,dismissOverlay} from './navigation.js';

if(Capacitor.isNativePlatform()){
 document.documentElement.dataset.platform='android';
 window.LessogroNative=Object.freeze({isNative:true,publicOrigin:'https://lessogro.vercel.app'});
 // Yerel paket reklam JS'sini yüklemez. Ödüllü reklam sağlayıcısı da kapalı kalır.
 navigator.share=async data=>{await Share.share({...publicShareData(data,location.origin,window.LessogroNative.publicOrigin),dialogTitle:'DersKaydır içeriğini paylaş'});};
 function pause(){document.querySelectorAll('video,audio').forEach(media=>media.pause());window.LessogroAudio?.setFlowActive(false);}
 const ready=async()=>{
  try{await StatusBar.setStyle({style:Style.Dark});await StatusBar.setBackgroundColor({color:'#090c0e'});}catch{}
  // Web açılış animasyonu hazır olunca Android katmanı kalkar; beyaz sayfa açılmaz.
  const screen=document.getElementById('study-boot');
  if(screen||window.StudyBoot){await SplashScreen.hide().catch(()=>{});}else window.addEventListener('DOMContentLoaded',()=>SplashScreen.hide().catch(()=>{}),{once:true});
 };
 ready();
 App.addListener('appStateChange',({isActive})=>{if(!isActive)pause();else{window.dispatchEvent(new Event('resize'));if(window.StudyAccount?.isCloud())StudyAccount.sync().catch(()=>{});window.LessogroSafety?.refresh();}});
 App.addListener('appUrlOpen',({url})=>{try{const u=new URL(url);if(u.origin!==window.LessogroNative.publicOrigin)return;if(window.StudyDuels)StudyDuels.receiveURL(url);else window.DersKaydirPendingDuelURL=url;}catch{}});
 App.addListener('backButton',({canGoBack})=>{
  if(dismissOverlay(window,document))return;
  if(!document.getElementById('reels-page')?.classList.contains('active')){if(typeof window.switchTab==='function')window.switchTab('reels');else if(canGoBack)history.back();return;}
  if(canGoBack)history.back();else App.minimizeApp();
 });
 document.addEventListener('click',event=>{
  const a=event.target.closest?.('a[href]');if(!a||event.defaultPrevented||a.hasAttribute('download'))return;
  let url;try{url=new URL(a.href,location.href);}catch{return;}
  if(url.origin===location.origin){const mapped=window.LessogroNativeRoutes?.[url.pathname];if(mapped){event.preventDefault();location.href=mapped+url.search+url.hash;}return;}
  if(url.protocol==='https:'){event.preventDefault();Browser.open({url:url.href});}
 },true);
}
