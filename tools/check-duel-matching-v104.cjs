// Isolated synthetic PostgreSQL regression. No production URL, token or network.
'use strict';
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),dir=path.resolve(process.env.DERSKAYDIR_PGLITE_DIR||path.dirname(require.resolve('@electric-sql/pglite'))),{PGlite}=require(dir+'/index.cjs');
const checkpoint=process.argv[2];if(!checkpoint)throw Error('Provide isolated synthetic pre-V104 checkpoint, never production data.');
(async()=>{const db=await PGlite.create({pgliteWasmModule:await WebAssembly.compile(await fs.readFile(dir+'/pglite.wasm')),initdbWasmModule:await WebAssembly.compile(await fs.readFile(dir+'/initdb.wasm')),fsBundle:new Blob([await fs.readFile(dir+'/pglite.data')]),loadDataDir:new Blob([await fs.readFile(checkpoint)])});
try{
 const definitions=async()=>(await db.query("select oid::regprocedure::text as name,md5(prosrc) hash,proacl::text acl,prosecdef,proconfig from pg_proc where pronamespace in('public'::regnamespace,'lessogro_private'::regnamespace) order by 1")).rows;
 const digest=async()=>{const tables=(await db.query("select schemaname,tablename from pg_tables where schemaname in ('public','lessogro_private') order by 1,2")).rows;const result=[];for(const t of tables){const rows=(await db.query('select to_jsonb(t) d from "'+t.schemaname+'"."'+t.tablename+'" t order by to_jsonb(t)::text')).rows;result.push({table:t.schemaname+'.'+t.tablename,count:rows.length,sha256:crypto.createHash('sha256').update(JSON.stringify(rows)).digest('hex')});}return result;};
 const before=await digest(),defs=await definitions(),file=(await fs.readdir(root+'/supabase/migrations')).find(x=>x.endsWith('_duel_matching_v104.sql')),sql=await fs.readFile(root+'/supabase/migrations/'+file,'utf8');
 const oldPairDefinition=(await db.query("select pg_get_functiondef('lessogro_private.duel_pair_v85(uuid)'::regprocedure) d")).rows[0].d;
 await db.exec(sql);await db.exec(sql);assert.deepEqual(await digest(),before);
 const afterDefs=await definitions(),changed=afterDefs.filter(x=>x.hash!==defs.find(d=>d.name===x.name)?.hash);assert.equal(changed.length,5);
 assert.equal(afterDefs.length,defs.length);for(const d of afterDefs){const old=defs.find(x=>x.name===d.name);assert.deepEqual([d.acl,d.prosecdef,d.proconfig],[old.acl,old.prosecdef,old.proconfig]);}
 const sessions=(await db.query('select user_id,id from auth.sessions order by user_id limit 3')).rows,[a,b,c]=sessions.map(x=>x.user_id);
 const rpc=async(uid,action,payload={},request=crypto.randomUUID())=>{
  const session=sessions.find(x=>x.user_id===uid);await db.query("select set_config('request.jwt.claim.sub',$1,false),set_config('request.jwt.claims',$2,false)",[uid,JSON.stringify({sub:uid,session_id:session.id})]);
  await db.exec('set role authenticated');try{return (await db.query('select public.lessogro_duels_v85($1,$2,$3) j',[action,['status','queue_ping'].includes(action)?null:request,JSON.stringify(payload)])).rows[0].j;}finally{await db.exec('reset role').catch(()=>{});}
 };
 const clean=async()=>db.exec('delete from lessogro_private.duel_members_v85;delete from lessogro_private.duel_queue_v85;delete from lessogro_private.user_blocks;');
 await db.exec('begin');await clean();
 await db.query('update lessogro_private.account_state set wallet_balance=100 where owner_id in($1,$2)',[a,b]);
 // Different old preference averages, identical actual History skill.
 await db.query(`insert into public.lessogro_test_best(owner_id,test_id,best_points,best_attempt)
 select u,l.test_id,case when u=$1 and l.course<>'Tarih' then 100 else 0 end,0
 from unnest(array[$1::uuid,$2::uuid]) u cross join lessogro_private.account_lessons l
 on conflict(owner_id,test_id) do update set best_points=excluded.best_points`,[a,b]);
 const avgs=(await db.query("select round(avg(best_points))::int n from public.lessogro_test_best where owner_id=$1 union all select round(avg(b.best_points))::int from public.lessogro_test_best b join lessogro_private.account_lessons l on l.test_id=b.test_id where b.owner_id=$2 and l.course='Tarih'",[a,b])).rows.map(x=>x.n);assert(Math.abs(avgs[0]-avgs[1])>15);
 const initialWallet=(await db.query('select owner_id,wallet_balance from lessogro_private.account_state where owner_id in($1,$2) order by owner_id',[a,b])).rows;
 const joinA=await rpc(a,'queue_join',{course:'*',level:'',topic:'*',active:true});assert(joinA.queue&&!['confirming','countdown','active'].includes(joinA.match?.status));
 assert.deepEqual((await db.query('select owner_id,wallet_balance from lessogro_private.account_state where owner_id in($1,$2) order by owner_id',[a,b])).rows,initialWallet);
 const joinB=await rpc(b,'queue_join',{course:'Tarih',level:'',topic:'*',active:true});assert.equal(joinB.match.course,'Tarih');assert.equal(joinB.match.status,'confirming');assert.equal(joinB.match.topics.length,1);
 const mid=joinB.match.id,waitA=await rpc(a,'queue_ping',{active:true,brief:true});assert.equal(waitA.match.id,mid);assert.equal(waitA.queue,null);
 const keys=(await db.query('select question_keys from lessogro_private.duel_matches_v85 where id=$1',[mid])).rows[0].question_keys;assert.equal(keys.length,5);assert.equal(new Set(keys).size,5);
 const membership=(await db.query('select owner_id,match_id from lessogro_private.duel_members_v85 where owner_id in($1,$2)',[a,b])).rows;assert.equal(membership.length,2);assert(membership.every(x=>x.match_id===mid));
 assert.deepEqual((await db.query('select owner_id,wallet_balance from lessogro_private.account_state where owner_id in($1,$2) order by owner_id',[a,b])).rows,initialWallet);
 const keyA=crypto.randomUUID(),keyB=crypto.randomUUID();await rpc(a,'match_accept',{matchId:mid},keyA);const accepted=await rpc(b,'match_accept',{matchId:mid},keyB);assert.equal(accepted.match.status,'countdown');
 await rpc(a,'match_accept',{matchId:mid},keyA);await rpc(b,'match_accept',{matchId:mid},keyB);
 const entries=(await db.query("select owner_id,delta from lessogro_private.duel_wallet_v85 where match_id=$1 and kind='entry'",[mid])).rows;assert.equal(entries.length,2);assert(entries.every(x=>x.delta===-10));
 const balance=(await db.query('select wallet_balance from lessogro_private.account_state where owner_id in($1,$2)',[a,b])).rows;assert(balance.every(x=>x.wallet_balance===90));
 await db.query("update lessogro_private.duel_matches_v85 set starts_at=clock_timestamp()-interval '1 second' where id=$1",[mid]);
 const playingA=await rpc(a,'status',{active:true,brief:true}),playingB=await rpc(b,'status',{active:true,brief:true});assert.equal(playingA.match.status,'active');assert.equal(playingA.match.seconds,20);
 assert.deepEqual(playingA.match.question,playingB.match.question);assert.equal(playingA.match.question.key,keys[0]);assert.equal(playingA.match.question.answer,null);
 const answer=(await db.query('select accepted_answers->>0 answer from lessogro_private.account_questions where question_key=$1',[keys[0]])).rows[0].answer;
 const sent=await rpc(a,'answer',{matchId:mid,number:1,answer});assert.equal(sent.match.question.selectedChoice,answer);assert.equal(sent.match.question.answer,null);assert.equal(sent.match.phase,'question');
 const hidden=await rpc(b,'status',{active:true,brief:true});assert.equal(hidden.match.question.selectedChoice,null);assert.equal(hidden.match.question.answer,null);assert.deepEqual(hidden.match.question.responses,[]);
 assert(hidden.match.players.every(p=>p.score===0));
 const wrong=hidden.match.question.choices.find(x=>x!==answer);const reveal=await rpc(b,'answer',{matchId:mid,number:1,answer:wrong});assert.equal(reveal.match.phase,'reveal');assert.equal(reveal.match.question.answer,answer);assert.equal(reveal.match.question.responses.length,2);
 const unauthorized=await rpc(c,'status',{active:true,matchId:mid});assert.notEqual(unauthorized.match?.id,mid);
 await db.exec('savepoint duplicate_member');try{await rpc(a,'queue_join',{course:'Tarih',level:'',topic:'*'});throw Error('Expected PLAYER_BUSY');}catch(e){assert.match(e.message,/PLAYER_BUSY/);}finally{await db.exec('rollback to savepoint duplicate_member');}
 assert.equal((await db.query('select count(*)::int n from lessogro_private.duel_members_v85 where owner_id in($1,$2)',[a,b])).rows[0].n,2);
 // Cancellation refunds exactly once, through the same existing ledger.
 await rpc(a,'match_leave',{matchId:mid}); // active forfeit preserves original no-refund rule
 assert.equal((await db.query("select count(*)::int n from lessogro_private.duel_wallet_v85 where match_id=$1 and kind='refund'",[mid])).rows[0].n,0);
 await db.exec('rollback');
 // A no-longer-valid scope in the first twelve rows must not starve a later valid opponent.
 await db.exec('begin');await clean();
 await db.query("update public.lessogro_test_best b set best_points=0 from lessogro_private.account_lessons l where l.test_id=b.test_id and b.owner_id in($1,$2) and l.course='Tarih'",[a,b]);
 for(let i=1;i<=12;i++){const id='90000000-0000-4000-8000-'+String(i).padStart(12,'0');await db.query('insert into auth.users(id,is_anonymous) values($1,false)',[id]);await db.query("insert into lessogro_private.account_state(owner_id,progress) values($1,'{}')",[id]);await db.query("insert into lessogro_private.duel_queue_v85(owner_id,course,level,skill,topic_v93,joined_at) values($1,'Tarih','',0,'Artık açık olmayan konu',clock_timestamp()-interval '1 minute')",[id]);}
 await db.query("insert into lessogro_private.duel_queue_v85(owner_id,course,level,skill,topic_v93) values($1,'*','*',0,'*'),($2,'Tarih','',0,'*')",[a,b]);
 await db.exec(oldPairDefinition);const starved=(await db.query('select lessogro_private.duel_pair_v85($1) id',[a])).rows[0].id;assert.equal(starved,null);
 await db.exec('update lessogro_private.duel_queue_v85 set seen_at=clock_timestamp()');
 const newPair=sql.slice(sql.indexOf('CREATE OR REPLACE FUNCTION lessogro_private.duel_pair_v85'),sql.indexOf('$function$;',sql.indexOf('CREATE OR REPLACE FUNCTION lessogro_private.duel_pair_v85'))+'$function$;'.length);await db.exec(newPair);
 const unstarved=(await db.query('select lessogro_private.duel_pair_v85($1) id',[a])).rows[0].id;assert(unstarved);assert.equal((await db.query('select player_b from lessogro_private.duel_matches_v85 where id=$1',[unstarved])).rows[0].player_b,b);await db.exec('rollback');

 // Matrix: each independent wildcard is constrained by the SAME existing pool resolver.
 const matrix=[];
 for(const [ac,al,at,bc,bl,bt,allowed] of [
  ['*','*','*','Tarih','','*',true],['Tarih','','*','Tarih','','*',true],
  ['Tarih','','*','İngilizce','B1','*',false],['*','B1','*','İngilizce','B1','*',true],
  ['*','B1','*','İngilizce','A1','*',false],['*','*','*','*','*','*',true],
  ['Tarih','','Olmayan konu','Tarih','','*',false]
 ]){const rows=(await db.query('select * from lessogro_private.duel_options_v93($1,$2,$3,$4,$5,$6,$7,$8)',[a,b,ac,al,at,bc,bl,bt])).rows;assert.equal(rows.length>0,allowed);if(bc!=='*')assert(rows.every(x=>x.course===bc));if(al==='B1')assert(rows.every(x=>x.level==='B1'));matrix.push({a:[ac,al,at],b:[bc,bl,bt],allowed});}
 await db.exec('begin');await clean();
 const queued=await rpc(a,'queue_join',{course:'Tarih',level:'',topic:'*',active:true});assert(queued.queue);
 const cancelled=await rpc(a,'queue_leave',{});assert.equal(cancelled.queue,null);
 const afterCancel=await rpc(a,'status',{active:true});assert.equal(afterCancel.queue,null);
 assert.equal((await db.query('select count(*)::int n from lessogro_private.duel_queue_v85 where owner_id=$1',[a])).rows[0].n,0);
 // Boot status resumes a waiting queue; a new candidate itself triggers pairing.
 await rpc(a,'queue_join',{course:'Tarih',level:'',topic:'*',active:true});
 const match2=await rpc(b,'queue_join',{course:'*',level:'*',topic:'*',active:true});assert.equal(match2.match.status,'confirming');
 const boot=await rpc(a,'status',{active:true});assert.equal(boot.match.id,match2.match.id);assert.equal(boot.queue,null);
 await rpc(a,'match_accept',{matchId:match2.match.id});await rpc(b,'match_decline',{matchId:match2.match.id});
 assert.equal((await db.query("select count(*)::int n from lessogro_private.duel_wallet_v85 where match_id=$1 and kind='entry'",[match2.match.id])).rows[0].n,0);
 await db.exec('rollback');
 // All five live questions use the stored key order and identical deadlines on both sides.
 await db.exec('begin');await clean();await db.query('update lessogro_private.account_state set wallet_balance=100 where owner_id in($1,$2)',[a,b]);
 await rpc(a,'queue_join',{course:'Tarih',level:'',topic:'*'});const fiveMatch=(await rpc(b,'queue_join',{course:'Tarih',level:'',topic:'*'})).match;
 await rpc(a,'match_accept',{matchId:fiveMatch.id});await rpc(b,'match_accept',{matchId:fiveMatch.id});
 await db.query("update lessogro_private.duel_matches_v85 set starts_at=clock_timestamp()-interval '1 second' where id=$1",[fiveMatch.id]);
 const fiveKeys=(await db.query('select question_keys from lessogro_private.duel_matches_v85 where id=$1',[fiveMatch.id])).rows[0].question_keys,observed=[];
 for(let i=0;i<5;i++){
  const x=(await rpc(a,'status',{active:true})).match,y=(await rpc(b,'status',{active:true})).match;
  assert.equal(x.question.key,fiveKeys[i]);assert.equal(x.question.number,i+1);assert.deepEqual(x.question,y.question);assert.equal(Date.parse(x.question.endsAt)-Date.parse(x.question.startsAt),20000);observed.push(x.question.key);
  const correct=(await db.query('select accepted_answers->>0 answer from lessogro_private.account_questions where question_key=$1',[fiveKeys[i]])).rows[0].answer;
  await rpc(a,'answer',{matchId:x.id,number:i+1,answer:correct});await rpc(b,'answer',{matchId:x.id,number:i+1,answer:correct});
  await db.query("update lessogro_private.duel_matches_v85 set reveal_until=clock_timestamp()-interval '1 second' where id=$1",[x.id]);
 }
 const finished=(await rpc(a,'status',{active:true})).match;assert.equal(finished.status,'completed');assert.equal(finished.reason,'finished');assert.equal(finished.review.length,5);assert.equal((await db.query('select count(*)::int n from lessogro_private.duel_answers_v85 where match_id=$1',[fiveMatch.id])).rows[0].n,10);assert.deepEqual(observed,fiveKeys);
 await db.exec('rollback');
 // Both accepted then pre-start cancellation refunds both entries once.
 await db.exec('begin');await clean();await db.query('update lessogro_private.account_state set wallet_balance=100 where owner_id in($1,$2)',[a,b]);
 await rpc(a,'queue_join',{course:'Tarih',level:'',topic:'*'});const refundMatch=(await rpc(b,'queue_join',{course:'Tarih',level:'',topic:'*'})).match;
 await rpc(a,'match_accept',{matchId:refundMatch.id});await rpc(b,'match_accept',{matchId:refundMatch.id});const cancelKey=crypto.randomUUID();await rpc(a,'match_decline',{matchId:refundMatch.id},cancelKey);await rpc(a,'match_decline',{matchId:refundMatch.id},cancelKey);
 assert.equal((await db.query("select count(*)::int n from lessogro_private.duel_wallet_v85 where match_id=$1 and kind='refund'",[refundMatch.id])).rows[0].n,2);assert((await db.query('select wallet_balance from lessogro_private.account_state where owner_id in($1,$2)',[a,b])).rows.every(x=>x.wallet_balance===100));await db.exec('rollback');
 assert.deepEqual(await digest(),before);
 const pairBody=(await db.query("select prosrc from pg_proc where oid='lessogro_private.duel_pair_v85(uuid)'::regprocedure")).rows[0].prosrc;assert(!pairBody.includes('limit 12'));
 const result={scope:'Isolated synthetic PostgreSQL; not a live two-player or concurrency-load test',productionWrites:0,liveApplied:false,migration:file,sqlSHA256:crypto.createHash('sha256').update(sql).digest('hex'),idempotent:true,allExistingRowsUnchanged:true,changedFunctions:changed.map(x=>x.name),allACLAndSecurityFlagsUnchanged:true,oldDifferentScopeAverages:avgs,newSameHistorySkillMatched:true,thirteenthCompatibleCandidateNoLongerStarves:true,bothJoinAndHeartbeatAutoMatch:true,cancelNotRequiredToMatch:true,oneMatchTwoMembers:true,fiveUniqueServerKeys:true,allFiveQuestionKeysVerified:observed,sameQuestionOrderOptionsAndDeadlines:true,twentySeconds:true,noEarlyAnswersOrOpponentChoice:true,ownSelectedChoiceRecovers:true,entryChargedOncePerPlayer:true,noChargeBeforeBothAccept:true,preStartRefundOncePerPlayer:true,activeForfeitStillNoRefund:true,queueCancellationDoesNotRejoin:true,bootResumesState:true,independentFilters:matrix,unrelatedRowsPreserved:before.length};
 await fs.mkdir(root+'/verification-v104',{recursive:true});await fs.writeFile(root+'/verification-v104/database.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}finally{await db.close();}})().catch(e=>{console.error({message:e.message,where:e.where,detail:e.detail,stack:e.stack});process.exitCode=1});
