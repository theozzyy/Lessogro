'use strict';
// Ağ, gerçek hesap ve e-posta yok. Gerçek Auth adaptörü/UI, sahte SDK ile çalışır.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..'),source=f=>fs.readFileSync(path.join(root,f),'utf8').replace(/\r\n/g,'\n');
// Yalnız ağsız form denemesi için geçici veri. Hiçbir hesaba bağlanmaz/kaydedilmez/yazdırılmaz.
const sampleInput=require('crypto').randomUUID();
let checks=0;
const ok=(value,message)=>{assert(value,message);checks++;};
const equal=(a,b,message)=>{assert.deepEqual(a,b,message);checks++;};
const rejects=async(p,code)=>{await assert.rejects(p,e=>e.code===code);checks++;};
function fixture({store=new Map(),locks}={}) {
 let now=1000000,signup=0,resend=0,signin=0,clients=0,next={data:{user:{id:'test-user'},session:null},error:null};
 const auth={onAuthStateChange(){},getSession:async()=>({data:{session:{user:{id:'test-user',user_metadata:{username:'testuser'}}}}}),
  signUp:async arg=>{signup++;auth.signupArg=arg;return typeof next==='function'?next():next;},
  resend:async arg=>{resend++;auth.resendArg=arg;return typeof next==='function'?next():next;},
  signInWithPassword:async()=>{signin++;return {error:null};}};
 const client={auth,rpc:async()=>({data:{id:'row',username:'testuser',week:'2026-10-19'}})};
 const c={URL,URLSearchParams,Intl,Date:class extends Date{static now(){return now;}},setTimeout,clearTimeout,
  setInterval(){},navigator:locks?{locks}:{},location:{href:'https://example.test/',hash:'',search:''},
  sessionStorage:{getItem:()=>null},StudyStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},
  LessogroConfig:{supabaseUrl:'https://example.test',supabasePublishableKey:'test-publishable'},
  supabase:{createClient:()=>{clients++;return client;}},addEventListener(){},dispatchEvent(){},
  document:{getElementById:()=>null},fetch(){throw Error('Forbidden network in tests');}};
 c.window=c;vm.createContext(c);vm.runInContext(source('auth-mail.js'),c);vm.runInContext(source('supabase.js'),c);
 return {c,store,auth,counts:()=>({signup,resend,signin,clients}),set:v=>next=v,advance:v=>now+=v};
}
function ui(f) {
 const ids=['auth-btn','auth-resend','auth-guest','auth-forgot','auth-switch','auth-title','auth-desc','auth-username-field','setup-username','setup-email','setup-password','setup-page'];
 const nodes=Object.fromEntries(ids.map(id=>[id,{value:'',textContent:'',innerHTML:'',disabled:false,hidden:false,style:{display:'flex'},setAttribute(){},checkValidity(){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value);}}]));
 nodes['setup-username'].value='testuser';nodes['setup-email'].value='learner@example.test';nodes['setup-password'].value=sampleInput;
 Object.assign(f.c,{$:id=>nodes[id],isLoginMode:false,cloudNeedsUsername:false,loginSuccess:async()=>{f.c.loggedIn=true;},showToast:()=>{throw Error('Auth feedback must not duplicate toast');}});
 const app=source('app.js'),a=app.indexOf('let authRequestBusy=false'),b=app.indexOf('async function loginSuccess(',a);
 vm.runInContext(app.slice(a,b),f.c);
 const g=app.indexOf('async function continueAsGuest()'),end=app.indexOf("window.addEventListener('lessogro:guest-ready'",g);
 vm.runInContext(app.slice(g,end),f.c);
 return nodes;
}
(async()=>{
 let f=fixture(),release;
 f.set(()=>new Promise(r=>release=r));
 const job=f.c.SupabaseLeague.signUp('testuser','learner@example.test',sampleInput);
 await new Promise(r=>setImmediate(r));
 await rejects(f.c.SupabaseLeague.signUp('testuser','learner@example.test',sampleInput),'AUTH_MAIL_BUSY');
 await rejects(f.c.SupabaseLeague.resendConfirmation('learner@example.test'),'AUTH_MAIL_BUSY');
 release({data:{user:{id:'test-user'},session:null},error:null});
 equal(await job,{confirmationRequired:true},'Confirmation required; no invented session');
 equal(f.counts().signup,1,'Double click sends one request');
 equal(f.auth.signupArg.options.emailRedirectTo,'https://example.test/');
 equal(f.auth.signupArg.options.data,{username:'testuser'});
 await rejects(f.c.SupabaseLeague.resendConfirmation('learner@example.test'),'AUTH_MAIL_COOLDOWN');
 const reloaded=fixture({store:f.store});
 ok(reloaded.c.StudyAuthMail.remaining()>0,'Cooldown survives reload');
 equal(reloaded.counts().signup,0);
 ok([...f.store.values()].every(v=>/^\d+$/.test(v)),'Only timestamp persisted: no email, password or raw error');
 f.advance(61000);f.set({data:{user:null,session:null},error:null});
 equal(await f.c.SupabaseLeague.resendConfirmation(' learner@example.test '),{confirmationRequested:true});
 equal(f.auth.resendArg,{type:'signup',email:'learner@example.test',options:{emailRedirectTo:'https://example.test/'}});
 const smtp={code:'unexpected_failure',status:500,message:'Error sending confirmation email: 535 Username and Password not accepted'};
 f=fixture();f.set({error:smtp,data:null});
 await rejects(f.c.SupabaseLeague.signUp('testuser','learner@example.test',sampleInput),'unexpected_failure');
 ok(f.c.StudyAuthMail.remaining()>0,'SMTP failure keeps cooldown');
 ok(!/535|HTTP|Username|unexpected_failure/.test(f.c.SupabaseLeague.authMessage(smtp,{technical:false})),'No SMTP diagnostics in UI');
 ok(/E-posta gönderilemedi/.test(f.c.SupabaseLeague.authMessage(smtp,{technical:false})),'SMTP failure is not success');
 f=fixture();f.set(()=>{throw Object.assign(new Error('fetch failed'),{name:'AuthRetryableFetchError'});});
 await assert.rejects(f.c.SupabaseLeague.resendConfirmation('learner@example.test'));checks++;
 ok(f.c.StudyAuthMail.remaining()>0,'Unknown outcome is never automatically retried');
 equal(f.counts().resend,1);
 f=fixture();f.set({data:null,error:{code:'over_email_send_rate_limit',status:429}});
 await rejects(f.c.SupabaseLeague.resendConfirmation('learner@example.test'),'over_email_send_rate_limit');
 ok(/sınırına/.test(f.c.SupabaseLeague.authMessage({code:'over_email_send_rate_limit'})));
 f.advance(61000);f.set({data:null,error:{code:'user_already_exists',status:422}});
 await rejects(f.c.SupabaseLeague.signUp('testuser','learner@example.test',sampleInput),'user_already_exists');
 ok(/zaten kayıtlı/.test(f.c.SupabaseLeague.authMessage({code:'user_already_exists'})));
 f.advance(61000);f.set({data:{session:null},error:null});
 await rejects(f.c.SupabaseLeague.signUp('testuser','learner@example.test',sampleInput),'AUTH_RESPONSE_INVALID');
 // Login is independent of the mail cooldown and uses the same SDK client/session.
 await f.c.SupabaseLeague.signIn('learner@example.test',sampleInput);
 equal(f.counts().signin,1);equal(f.counts().clients,1);
 f=fixture({store:new Map([['DersKaydir_AuthMail_v1','99999999999999']])});
 equal(f.c.StudyAuthMail.remaining(),0,'Corrupt future timestamp does not lock signup');
 f=fixture({locks:{request:async(name,opts,cb)=>cb(null)}});
 await rejects(f.c.SupabaseLeague.resendConfirmation('learner@example.test'),'AUTH_MAIL_BUSY');
 equal(f.counts().resend,0,'Other tab holds send lock');
 f=fixture();let n=ui(f);
 n['setup-email'].value='bad';await f.c.handleAuth();equal(f.counts().signup,0);ok(/Geçerli/.test(n['auth-desc'].textContent));
 n['setup-email'].value='learner@example.test';n['setup-password'].value=sampleInput.slice(0,1);await f.c.handleAuth();equal(f.counts().signup,0);
 n['setup-password'].value=sampleInput;f.set({data:null,error:smtp});await f.c.handleAuth();
 equal(f.counts().signup,1);ok(!f.c.loggedIn);ok(n['auth-btn'].disabled);ok(!n['auth-guest'].disabled);
 f.c.toggleAuthMode();ok(f.c.isLoginMode);ok(!n['auth-btn'].disabled,'Login stays available during cooldown');
 f.c.SupabaseLeague.enterGuest=async()=>({username:'guest',localGuest:true});await f.c.continueAsGuest();ok(f.c.loggedIn,'Guest remains available');
 f=fixture();n=ui(f);await f.c.handleAuth();
 ok(f.c.isLoginMode);equal(n['setup-password'].value,'');ok(!n['auth-resend'].hidden);ok(n['auth-resend'].disabled);ok(!f.c.loggedIn);
 f.advance(61000);f.c.refreshAuthControls();f.set({data:{user:null},error:null});await f.c.resendAuthConfirmation();
 equal(f.counts().resend,1);ok(/İstek alındı/.test(n['auth-desc'].textContent));ok(!f.c.loggedIn);
 f=fixture();n=ui(f);f.set({data:null,error:{code:'user_already_exists',status:422}});await f.c.handleAuth();
 ok(f.c.isLoginMode);ok(/zaten kayıtlı/.test(n['auth-desc'].textContent));ok(!n['auth-btn'].disabled);
 const html=source('index.html');
 ok(html.indexOf('src="auth-mail.js"')<html.indexOf('src="supabase.js"'),'Guard is loaded before adapter');
 ok(html.includes('id="auth-desc" role="status" aria-live="polite"'));
 ok(source('sw.js').includes("'auth-mail.js'"),'Offline shell includes guard');
 const result={checks,passed:true,realEmailsSent:0,liveWrites:0,fixturesOnly:true};
 fs.mkdirSync(path.join(root,'verification-v88'),{recursive:true});
 fs.writeFileSync(path.join(root,'verification-v88/auth-checks.json'),JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify(result));
})().catch(e=>{console.error(e);process.exitCode=1;});
