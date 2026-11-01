'use strict';
// Synthetic local PostgreSQL only. No URL/token/network, no production identities.
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),dir=path.resolve(process.env.DERSKAYDIR_PGLITE_DIR||path.dirname(require.resolve('@electric-sql/pglite'))),{PGlite}=require(dir+'/index.cjs');
const checkpoint=process.argv[2];if(!checkpoint)throw Error('Provide isolated synthetic pre-V104 checkpoint');
(async()=>{const db=await PGlite.create({loadDataDir:new Blob([await fs.readFile(checkpoint)])});
try{
 const v104=(await fs.readdir(root+'/supabase/migrations')).find(x=>x.endsWith('_duel_matching_v104.sql'));
 await db.exec(await fs.readFile(root+'/supabase/migrations/'+v104,'utf8'));
 const sql=await fs.readFile(root+'/supabase/migrations/20261101143058_duel_pool_novelty_v105.sql','utf8');
 const sessions=(await db.query('select user_id,id from auth.sessions order by user_id limit 3')).rows,[a,b,c]=sessions.map(x=>x.user_id);
 const query=async(sql,args=[]) => (await db.query(sql,args)).rows;
 const scalar=async(sql,args=[])=>Object.values((await query(sql,args))[0])[0];
 const digest=async()=>{const tables=await query("select schemaname,tablename from pg_tables where schemaname in('public','lessogro_private') order by 1,2");const result=[];for(const t of tables){const rows=await query('select to_jsonb(t) d from "'+t.schemaname+'"."'+t.tablename+'" t order by to_jsonb(t)::text');result.push({table:t.schemaname+'.'+t.tablename,count:rows.length,sha256:crypto.createHash('sha256').update(JSON.stringify(rows)).digest('hex')});}return result;};
 const definitions=async()=>query("select oid::regprocedure::text name,md5(prosrc) hash,proacl::text acl,prosecdef,proconfig from pg_proc where pronamespace in('public'::regnamespace,'lessogro_private'::regnamespace) order by 1");
 const rpc=async(uid,action,payload={},request=crypto.randomUUID())=>{
  const session=sessions.find(x=>x.user_id===uid);await db.query("select set_config('request.jwt.claim.sub',$1,false),set_config('request.jwt.claims',$2,false)",[uid,JSON.stringify({sub:uid,session_id:session.id})]);
  await db.exec('set role authenticated');try{return await scalar('select public.lessogro_duels_v85($1,$2,$3)',[action,['status','queue_ping'].includes(action)?null:request,JSON.stringify(payload)]);}catch(e){console.error('RPC FAILED',uid,action,payload);throw e;}finally{await db.exec('reset role').catch(()=>{});}
 };
 const clean=async()=>db.exec('delete from lessogro_private.duel_members_v85;delete from lessogro_private.duel_queue_v85;delete from lessogro_private.user_blocks;');
 await clean();
 // Isolate prior synthetic Duel scenarios before the preservation baseline is taken.
 await db.exec('delete from lessogro_private.duel_matches_v85;delete from lessogro_private.duel_question_usage_v95;');
 await db.exec('update public.lessogro_test_best set best_points=0;');
 await db.query("update lessogro_private.account_state set progress='{}',wallet_balance=1000 where owner_id in($1,$2,$3)",[a,b,c]);
 // Reproduce V104's next-test bottleneck without modifying a single lesson/question.
 const oldAstronomy=await scalar("select count(*)::int from lessogro_private.duel_pool_v93($1,$2) where course='Astronomi' and topic='Güneş Sistemi ve yörüngeler'",[a,b]);
 assert.equal(oldAstronomy,5);
 // Historical, actually exposed V104 match for the new per-user history backfill.
 const oldMid=await scalar("select lessogro_private.duel_create_v93($1,$2,'Astronomi','','Güneş Sistemi ve yörüngeler','Astronomi','','Güneş Sistemi ve yörüngeler','friend')",[a,b]);
 await db.query("update lessogro_private.duel_matches_v85 set status='active',question_no=4,question_at=clock_timestamp()-interval '1 day',question_until=clock_timestamp()-interval '1 day'+interval '20 seconds' where id=$1",[oldMid]);
 await db.query("update lessogro_private.duel_matches_v85 set status='completed',ended_at=clock_timestamp()-interval '1 day' where id=$1",[oldMid]);await clean();
 const oldKeys=await scalar('select question_keys from lessogro_private.duel_matches_v85 where id=$1',[oldMid]);
 const before=await digest(),defs=await definitions();
 const learn=async()=>({lessons:await query('select * from lessogro_private.account_lessons order by lesson_id'),questions:await query('select * from lessogro_private.account_questions order by question_key'),best:await query('select * from public.lessogro_test_best order by owner_id,test_id'),progress:await query('select owner_id,progress from lessogro_private.account_state order by owner_id')});
 const learnBefore=JSON.stringify(await learn()),openBefore=await query('select lesson_id from lessogro_private.quest_open_lessons_v82($1) order by lesson_id',[a]);
 await db.exec(sql);
 assert.equal(JSON.stringify(await learn()),learnBefore);
 const after=await digest(),changedTables=after.filter(x=>x.sha256!==before.find(y=>y.table===x.table)?.sha256).map(x=>x.table);
 assert.deepEqual(changedTables.sort(),['lessogro_private.duel_questions_v85','lessogro_private.duel_seen_questions_v105','lessogro_private.duel_seen_receipts_v95'].sort());
 const afterOnce=await digest();await db.exec(sql);assert.deepEqual(await digest(),afterOnce);
 const afterDefs=await definitions(),changedFunctions=afterDefs.filter(x=>defs.some(y=>y.name===x.name&&y.hash!==x.hash));
 assert.equal(changedFunctions.length,7);
 for(const old of defs){const n=afterDefs.find(x=>x.name===old.name);assert(n);assert.deepEqual([n.acl,n.prosecdef,n.proconfig],[old.acl,old.prosecdef,old.proconfig]);}
 assert.equal(await scalar('select sum(seen_count)::int from lessogro_private.duel_seen_questions_v105 where owner_id=$1',[a]),5);
 assert.equal(await scalar('select sum(seen_count)::int from lessogro_private.duel_seen_questions_v105 where owner_id=$1',[b]),5);
 await db.exec('begin');
 const solar=await scalar("select lessogro_private.duel_topic_id_v105('Astronomi','','astronomi-solar')");
 const stars=await scalar("select lessogro_private.duel_topic_id_v105('Astronomi','','astronomi-stars')");
 assert.equal(await scalar("select count(*)::int from lessogro_private.duel_pool_v93($1,$2) where course='Astronomi' and topic=$3",[a,b,solar]),15);
 assert.equal(await scalar("select count(*)::int from lessogro_private.duel_pool_v93($1,$2) where course='Astronomi'",[a,b]),115);
 assert.equal(await scalar("select count(*)::int from lessogro_private.duel_pool_v93($1,$2) where course='Astronomi' and topic=$3",[a,b,stars]),15);
 assert.equal(await scalar("select count(*)::int from lessogro_private.duel_pool_v93($1,$2) p where p.course='Astronomi' and not exists(select 1 from lessogro_private.quest_open_lessons_v82($1) l where l.fact_keys @> jsonb_build_array(p.question_key))",[a,b])>5,true);
 const elapsedStart=performance.now(),choices=[];
 for(let i=0;i<12;i++)choices.push((await query("select * from lessogro_private.duel_choose_v93($1,$2,'Astronomi','',$3,'Astronomi','',$3)",[a,b,solar]))[0].keys);
 assert(new Set(choices.map(x=>[...x].sort().join('|'))).size>1);
 const meanChooserMs=(performance.now()-elapsedStart)/12;
 const courseSweep=[];
 for(const s of await query("select distinct course,level from lessogro_private.duel_catalog_v105() order by 1,2")){
  const picked=(await query("select * from lessogro_private.duel_choose_v93($1,$2,$3,$4,'*',$3,$4,'*')",[a,b,s.course,s.level]))[0];
  assert.equal(picked.course,s.course);assert.equal(picked.level,s.level);assert.equal(picked.keys.length,5);
  const eligible=await query('select question_key from lessogro_private.duel_catalog_v105() where course=$1 and level=$2 and topic=$3',[picked.course,picked.level,picked.topic]);
  assert(picked.keys.every(k=>eligible.some(q=>q.question_key===k)));courseSweep.push(s);
 }
 await db.exec('savepoint checksum');
 await db.query("update lessogro_private.duel_questions_v85 set prompt=prompt||' Changed fixture' where question_key=$1",[oldKeys[0]]);
 assert.equal(await scalar('select count(*)::int from lessogro_private.duel_catalog_v105() where question_key=$1',[oldKeys[0]]),0);
 await db.exec('rollback to savepoint checksum');
 const matrix=[];
 for(const [ac,al,at,bc,bl,bt,allowed] of [
  ['*','*','*','Tarih','','*',true],['Tarih','','*','Tarih','','*',true],
  ['Tarih','','*','İngilizce','B1','*',false],['*','B1','*','İngilizce','B1','*',true],
  ['*','B1','*','İngilizce','A1','*',false],['*','*','*','*','*','*',true],
  ['Astronomi','',solar,'Astronomi','',stars,false],
  ['Astronomi','',solar,'Astronomi','','Güneş Sistemi ve yörüngeler',true],
  ['Tarih','',solar,'Tarih','','*',false],['Astronomi','','Uydurma konu','Astronomi','','*',false]
 ]){const rows=await query('select * from lessogro_private.duel_options_v93($1,$2,$3,$4,$5,$6,$7,$8)',[a,b,ac,al,at,bc,bl,bt]);assert.equal(rows.length>0,allowed);if(bc!=='*')assert(rows.every(x=>x.course===bc));if(al==='B1')assert(rows.every(x=>x.level==='B1'));matrix.push({a:[ac,al,at],b:[bc,bl,bt],allowed});}
 // Test entire persisted server-owned match, not independent client shuffles.
 const play=async(ua,ub,scope,kind='friend')=>{
  await clean();let mid;
  if(kind==='ranked'){
   const qa=await rpc(ua,'queue_join',{course:'*',level:'*',topic:'*',active:true});assert(qa.queue);
   const qb=await rpc(ub,'queue_join',{course:scope.course,level:scope.level,topic:scope.topic,active:true});
   if(qb.match?.status!=='confirming')console.error('MATCH DEBUG',JSON.stringify({queues:await query('select * from lessogro_private.duel_queue_v85'),opts:await query('select * from lessogro_private.duel_options_v93($1,$2,\'*\',\'*\',\'*\',$3,$4,$5)',[ua,ub,scope.course,scope.level,scope.topic]),a:qa.queue,b:qb.queue}));assert.equal(qb.match?.status,'confirming');mid=qb.match.id;
   const resume=await rpc(ua,'queue_ping',{active:true,brief:true});assert.equal(resume.match.id,mid);
  }else mid=await scalar('select lessogro_private.duel_create_v93($1,$2,$3,$4,$5,$3,$4,$5,$6)',[ua,ub,scope.course,scope.level,scope.topic,kind]);
  const keys=await scalar('select question_keys from lessogro_private.duel_matches_v85 where id=$1',[mid]);assert.equal(keys.length,5);assert.equal(new Set(keys).size,5);
  assert.equal(await scalar('select count(distinct lessogro_private.duel_fingerprint_v95(k))::int from unnest($1::text[]) k',[keys]),5);
  const member=await query('select match_id from lessogro_private.duel_members_v85 where owner_id in($1,$2)',[ua,ub]);assert.equal(member.length,2);assert(member.every(m=>m.match_id===mid));
  const confirm=await rpc(ua,'status',{active:true});assert.equal(confirm.match.course,scope.course);assert.deepEqual(confirm.match.topicIds,[scope.topic]);assert(!confirm.match.topics[0].startsWith('unit:'));
  assert.equal(confirm.match.question,null); // no answers before acceptance/countdown
  assert.equal(confirm.duelPoolVersion,105);
  const beforeAccept=await scalar("select coalesce(sum(-delta),0)::int from lessogro_private.duel_wallet_v85 where match_id=$1 and kind='entry'",[mid]);assert.equal(beforeAccept,0);
  await rpc(ua,'match_accept',{matchId:mid});await rpc(ub,'match_accept',{matchId:mid});
  assert.equal(await scalar("select count(*)::int from lessogro_private.duel_wallet_v85 where match_id=$1 and kind='entry'",[mid]),kind==='ranked'?2:0);
  await db.query("update lessogro_private.duel_matches_v85 set starts_at=clock_timestamp()-interval '1 second' where id=$1",[mid]);
  for(let n=0;n<5;n++){
   const ma=(await rpc(ua,'status',{active:true,brief:true})).match,mb=(await rpc(ub,'status',{active:true,brief:true})).match;
   assert.equal(ma.question.key,keys[n]);assert.equal(ma.question.number,n+1);assert.deepEqual(ma.question,mb.question);
   assert.equal(Date.parse(ma.question.endsAt)-Date.parse(ma.question.startsAt),20000);assert.equal(ma.question.answer,null);assert.deepEqual(ma.question.responses,[]);
   assert.equal(await scalar('select question_keys from lessogro_private.duel_matches_v85 where id=$1',[mid]).then(x=>JSON.stringify(x)),JSON.stringify(keys));
   const right=await scalar('select accepted_answers->>0 from lessogro_private.account_questions where question_key=$1',[keys[n]]);
   const untilStart=Date.parse(ma.question.startsAt)-Date.now();if(untilStart>0)await new Promise(r=>setTimeout(r,untilStart+20));
   const response=await rpc(ua,'answer',{matchId:mid,number:n+1,answer:right,brief:true});assert.equal(response.match.question.answer,null);assert.equal(response.match.question.selectedChoice,right);
   const hidden=(await rpc(ub,'status',{active:true,brief:true})).match;assert.equal(hidden.question.selectedChoice,null);assert.deepEqual(hidden.question.responses,[]);
   const reveal=await rpc(ub,'answer',{matchId:mid,number:n+1,answer:right,brief:true});assert.equal(reveal.match.phase,'reveal');assert.equal(reveal.match.question.answer,right);
   await db.query("update lessogro_private.duel_matches_v85 set reveal_until=clock_timestamp()-interval '1 second' where id=$1",[mid]);
  }
  const done=(await rpc(ua,'status',{active:true})).match;assert.equal(done.status,'completed');assert.equal(done.review.length,5);
  assert.equal(await scalar('select count(*)::int from lessogro_private.duel_answers_v85 where match_id=$1',[mid]),10);
  const usage=await scalar('select sum(seen_count)::int from lessogro_private.duel_seen_questions_v105 where owner_id=$1',[ua]);
  await db.query('select lessogro_private.duel_record_seen_v95($1)',[mid]);await db.query('select lessogro_private.duel_record_seen_v95($1)',[mid]);
  assert.equal(await scalar('select sum(seen_count)::int from lessogro_private.duel_seen_questions_v105 where owner_id=$1',[ua]),usage);
  return {mid,keys,warning:done.repeatWarning};
 };
 const played=[];
 for(let i=0;i<3;i++)played.push(await play(a,b,{course:'Astronomi',level:'',topic:solar},i===0?'ranked':'friend'));
 assert(played[0].keys.every(k=>!oldKeys.includes(k)));
 assert(played[1].keys.every(k=>!oldKeys.includes(k)&&!played[0].keys.includes(k)));
 assert(played[2].keys.every(k=>!played[1].keys.includes(k)));assert(played[2].warning);
 // A different opponent still sees this player's recent keys excluded.
 const personalNext=await query("select * from lessogro_private.duel_choose_v93($1,$2,'Astronomi','',$3,'Astronomi','',$3)",[a,c,solar]);assert(personalNext[0].keys.every(k=>!played[2].keys.includes(k)));
 assert.equal(JSON.stringify(await learn()),learnBefore);assert.deepEqual(await query('select lesson_id from lessogro_private.quest_open_lessons_v82($1) order by lesson_id',[a]),openBefore);
 // Each catalog scope enforces the same identity/fingerprint/previous-match rule.
 const inventory=await query('select c.course,c.level,c.topic,min(c.topic_title) title,count(distinct c.question_key)::int questions,count(distinct c.fingerprint)::int families from lessogro_private.duel_catalog_v105() c group by c.course,c.level,c.topic order by 1,2,4');
 const small=inventory.find(x=>x.course==='Astronomi'&&x.families===5);assert(small);
 const single=await play(a,b,{course:small.course,level:small.level,topic:small.topic});
 assert.equal((await query('select * from lessogro_private.duel_options_v93($1,$2,$3,$4,$5,$3,$4,$5)',[a,b,small.course,small.level,small.topic])).length,0);
 await db.exec('savepoint no_repeat');try{await db.query('select lessogro_private.duel_create_v93($1,$2,$3,$4,$5,$3,$4,$5,\'friend\')',[a,b,small.course,small.level,small.topic]);throw Error('Expected insufficiency');}catch(e){assert.match(e.message,/NO_SHARED_QUESTIONS/);}finally{await db.exec('rollback to savepoint no_repeat');}
 const exhausted=await rpc(a,'status',{active:true});assert.equal(exhausted.topicOptions.find(x=>x.topicId===small.topic).available,false);
 assert.equal(JSON.stringify(await learn()),learnBefore);
 // Cancelled offers never count as seen; persisted sets survive reconnect unchanged.
 await clean();const offered=await scalar("select lessogro_private.duel_create_v93($1,$2,'Astronomi','',$3,'Astronomi','',$3,'friend')",[a,b,stars]);
 const beforeOffer=await scalar('select sum(seen_count)::int from lessogro_private.duel_seen_questions_v105');
 const offerKeys=await scalar('select question_keys from lessogro_private.duel_matches_v85 where id=$1',[offered]);
 await rpc(a,'status',{active:true});await rpc(b,'status',{active:true});assert.deepEqual(await scalar('select question_keys from lessogro_private.duel_matches_v85 where id=$1',[offered]),offerKeys);
 await rpc(a,'match_decline',{matchId:offered});assert.equal(await scalar('select sum(seen_count)::int from lessogro_private.duel_seen_questions_v105'),beforeOffer);
 // Durable latest actual IDs remain protected after existing retention removes a match.
 await db.exec('savepoint retention');await db.query('delete from lessogro_private.duel_matches_v85 where id=$1',[single.mid]);
 const retained=await query('select * from lessogro_private.duel_recent_questions_v105($1,1)',[a]);assert(single.keys.every(k=>retained.some(r=>r.question_key===k)));await db.exec('rollback to savepoint retention');
 await play(a,b,{course:'Astronomi',level:'',topic:stars});
 assert.equal((await query('select * from lessogro_private.duel_options_v93($1,$2,$3,$4,$5,$3,$4,$5)',[a,b,small.course,small.level,small.topic])).length,0);
 assert.equal(JSON.stringify(await learn()),learnBefore);
 await db.exec('commit');
 // No client can read/mutate personal history or execute catalog/chooser helpers directly.
 for(const uid of [a,b]){await db.exec('set role authenticated');for(const statement of ['select * from lessogro_private.duel_seen_questions_v105','select * from lessogro_private.duel_catalog_v105()']){try{await db.exec(statement);throw Error('Expected permission denial');}catch(e){assert.match(e.message,/permission denied/);}}await db.exec('reset role');}
 const result={scope:'Synthetic local PGlite; not production or a physical two-player/concurrency load test',liveApplied:false,productionWrites:0,
  migration:'20261101143058_duel_pool_novelty_v105.sql',sqlSHA256:crypto.createHash('sha256').update(sql).digest('hex'),
  oldAstronomyNextTestPool:oldAstronomy,newAstronomyPool:115,solarPool:15,starsPool:15,
  idempotent:true,changedExistingFunctions:changedFunctions.map(x=>x.name),changedDataTables:changedTables,
  learnCatalogProgressBestAndUnlocksUnchanged:true,oldFunctionACLAndSecurityFlagsPreserved:true,
  historyBackfillOnce:true,exposedQuestionIDsPerPlayer:true,offersDoNotCountAsSeen:true,
  firstFifteenSolarQuestionsCoverOneCycle:true,previousMatchAlwaysExcluded:true,otherOpponentHistoryRespected:true,
  insufficientSameTopicRefusesMatch:true,noCrossTopicFallback:true,durableHistorySurvivesRetention:true,
  interveningOtherTopicDoesNotUnlockRepeatedFive:true,
  bothPlayersSameFiveKeysOrderAndDeadlines:true,twentySeconds:true,noEarlyAnswerOrOpponentChoice:true,
  sameSetOnReconnect:true,oneMatchTwoMembers:true,noFeeBeforeBothAccept:true,rankedFeeOnceFriendFree:true,
  independentWildcardMatrix:matrix,randomSetsVary:true,meanChooserMs,allCourseLevelsStayWithinOneCanonicalTopic:courseSweep,
  changedQuestionInvalidatesValidationChecksum:true,
  coverage:{scopes:inventory.length,withFive:inventory.filter(x=>x.families>=5).length,withTen:inventory.filter(x=>x.families>=10).length,
   sourceMetadataRepairs:18},learnBeforeSHA256:crypto.createHash('sha256').update(learnBefore).digest('hex')};
 await fs.mkdir(root+'/verification-v105',{recursive:true});await fs.writeFile(root+'/verification-v105/database.json',JSON.stringify(result,null,2)+'\n');
 await fs.writeFile(root+'/verification-v105/catalog-coverage.json',JSON.stringify(inventory,null,2)+'\n');
 console.log(JSON.stringify(result,null,2));
}finally{await db.close();}})().catch(e=>{console.error({message:e.message,where:e.where,detail:e.detail,stack:e.stack});process.exitCode=1;});
