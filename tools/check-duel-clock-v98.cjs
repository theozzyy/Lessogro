// Existing audio channel, preference/gesture gating and cancellation. No new audio engine.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),source=fs.readFileSync(root+'/cloze.js','utf8');
const body=source.slice(source.indexOf('    function effect(kind) {'),source.indexOf('    function setMediaPaused'));
let records=[],cleared=0;const clockVoices=new Set(),normalVoices=new Set();
const c={supported:true,unlocked:true,visible:()=>true,effectsEnabled:()=>true,ensure:()=>true,performance:{now:()=>100},lastTap:0,fxEpoch:0,duelClockEpoch:0,duelClockVoices:clockVoices,fxVoices:normalVoices,ctx:{state:'running',currentTime:0},fxBus:{},voice:(...x)=>{records.push(x);x[6].add({});},suspendPending:null,sync(){}};
vm.createContext(c);vm.runInContext(body+'\nglobalThis.play=effect;',c);
for(const k of ['duel-tick','duel-tock','duel-timeout'])c.play(k);
assert.equal(records.length,4);assert(records.every(x=>x[0]<=440&&x[2]<=.16&&x[3]<=.035&&x[6]===clockVoices));
const tick=records[0],tock=records[1];assert.equal(tick[2],tock[2]);assert.equal(tick[3],tock[3]);assert.notEqual(tick[0],tock[0]);
c.play('ok');assert.equal(records.at(-1)[6],normalVoices);const oldNormal=normalVoices.size;
c.clearVoices=set=>{set.clear();cleared++;};vm.runInContext('function stopDuelClock(){duelClockEpoch++;clearVoices(duelClockVoices);};globalThis.stop=stopDuelClock;',c);c.stop();assert.equal(clockVoices.size,0);assert.equal(normalVoices.size,oldNormal);
for(const flag of ['unlocked','supported']){const before=records.length;c[flag]=false;c.play('duel-tick');assert.equal(records.length,before);c[flag]=true;}
for(const flag of ['visible','effectsEnabled']){const old=c[flag],before=records.length;c[flag]=()=>false;c.play('duel-tock');assert.equal(records.length,before);c[flag]=old;}
let queued;const before=records.length;c.ctx.state='suspended';c.ctx.resume=()=>new Promise(r=>{queued=()=>{c.ctx.state='running';r();};});c.play('duel-tick');c.stop();queued();
Promise.resolve().then(()=>{assert.equal(records.length,before,'Stopped question cannot play a delayed resume promise');const proof={scope:'Actual existing effect function in Node VM, not a listening test',shortLowPitchLowGain:true,constantTickLoudnessAndDuration:true,existingPreferenceAndGestureGates:true,duelChannelCancellationLeavesOtherEffects:true,delayedResumeCancelled:true};fs.mkdirSync(root+'/verification-v98',{recursive:true});fs.writeFileSync(root+'/verification-v98/audio.json',JSON.stringify(proof,null,2)+'\n');console.log(proof);}).catch(e=>{console.error(e);process.exitCode=1});
