// Offline synthetic PostgreSQL checkpoint only. Never connects to Supabase.
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),dir=path.resolve(process.env.DERSKAYDIR_PGLITE_DIR||path.dirname(require.resolve('@electric-sql/pglite'))),{PGlite}=require(dir+'/index.cjs');
const checkpoint=process.argv[2];if(!checkpoint)throw Error('Provide an isolated synthetic pre-V95 PGlite checkpoint .tar; never production data.');
(async()=>{const db=await PGlite.create({pgliteWasmModule:await WebAssembly.compile(await fs.readFile(dir+'/pglite.wasm')),initdbWasmModule:await WebAssembly.compile(await fs.readFile(dir+'/initdb.wasm')),fsBundle:new Blob([await fs.readFile(dir+'/pglite.data')]),loadDataDir:new Blob([await fs.readFile(checkpoint)])});try{
 await db.exec(await fs.readFile(root+'/supabase/migrations/20261027113133_duel_question_cycle_v95.sql','utf8'));
 const protectedRows=async()=>(await db.query(`select table_name, (xpath('/row/n/text()',query_to_xml(format('select count(*) n from lessogro_private.%I',table_name),false,true,'')))[1]::text n from information_schema.tables where table_schema='lessogro_private' order by table_name`)).rows;
 // Hash all row values as well as counts; no real-user state exists in this fixture.
 const digest=async()=>{const ts=(await db.query("select tablename from pg_tables where schemaname='lessogro_private' order by tablename")).rows;let rows=[];for(const t of ts){const data=(await db.query('select to_jsonb(t) d from lessogro_private."'+t.tablename+'" t order by to_jsonb(t)::text')).rows;rows.push([t.tablename,crypto.createHash('sha256').update(JSON.stringify(data)).digest('hex'),data.length]);}return rows;};
 const defs=async()=>(await db.query("select oid::regprocedure::text name,md5(pg_get_functiondef(oid)) hash,proacl::text acl,prosecdef,proconfig from pg_proc where pronamespace in('lessogro_private'::regnamespace,'public'::regnamespace) order by oid::regprocedure::text")).rows;
 const before=await digest(),oldDefs=await defs(),sql=await fs.readFile(root+'/V98-DUEL-SURE-TASLAK.sql','utf8');
 await db.exec(sql);await db.exec(sql);assert.deepEqual(await digest(),before);
 const newDefs=await defs(),changed=newDefs.filter(n=>oldDefs.find(o=>o.name===n.name)?.hash!==n.hash).map(x=>x.name);assert.equal(changed.length,3);
 for(const x of newDefs){const old=oldDefs.find(o=>o.name===x.name);assert.deepEqual([x.acl,x.prosecdef,x.proconfig],[old.acl,old.prosecdef,old.proconfig]);}
 const secondsDefault=(await db.query("select column_default from information_schema.columns where table_schema='lessogro_private' and table_name='duel_matches_v85' and column_name='seconds'")).rows[0].column_default;assert.equal(secondsDefault,'20');
 const ids=(await db.query('select s.owner_id from lessogro_private.account_state s join auth.users u on u.id=s.owner_id order by s.owner_id limit 2')).rows.map(x=>x.owner_id);assert.equal(ids.length,2);
 const keys=(await db.query('select question_key from lessogro_private.duel_questions_v85 limit 5')).rows.map(x=>x.question_key);assert.equal(keys.length,5);
 await db.exec('begin');await db.exec('delete from lessogro_private.duel_members_v85');
 const durations=[];for(const seconds of [15,20]){
  const mid=(await db.query("insert into lessogro_private.duel_matches_v85(kind,course,level,player_a,player_b,status,accepted_a,accepted_b,starts_at,seconds,question_keys) values('friend','İngilizce','B1',$1,$2,'countdown',true,true,clock_timestamp()-interval '1 second',$3,$4) returning id",[...ids,seconds,keys])).rows[0].id;
  await db.query('select lessogro_private.duel_tick_v85($1)',[mid]);
  let m=(await db.query('select * from lessogro_private.duel_matches_v85 where id=$1',[mid])).rows[0];assert.equal((new Date(m.question_until)-new Date(m.question_at))/1000,seconds);durations.push(seconds);
  const states=[];for(const uid of ids)states.push((await db.query('select lessogro_private.duel_match_json_v85($1,$2) j',[mid,uid])).rows[0].j);
  assert.equal(states[0].seconds,seconds);assert.deepEqual(states[0].question,states[1].question);assert.equal(states[0].question.answer,null);
  await db.query("update lessogro_private.duel_matches_v85 set question_at=clock_timestamp()-make_interval(secs=>$2::int+1),question_until=clock_timestamp()-interval '1 second',last_seen_a=clock_timestamp(),last_seen_b=clock_timestamp() where id=$1",[mid,seconds]);
  await db.query('select lessogro_private.duel_tick_v85($1)',[mid]);
  const answers=(await db.query('select * from lessogro_private.duel_answers_v85 where match_id=$1',[mid])).rows;assert.equal(answers.length,2);assert(answers.every(a=>a.timed_out&&a.points===0&&a.elapsed_ms===seconds*1000));
  await db.query("update lessogro_private.duel_matches_v85 set reveal_until=clock_timestamp()-interval '1 second' where id=$1",[mid]);await db.query('select lessogro_private.duel_tick_v85($1)',[mid]);
  m=(await db.query('select * from lessogro_private.duel_matches_v85 where id=$1',[mid])).rows[0];assert.equal(m.question_no,1);assert.equal((new Date(m.question_until)-new Date(m.question_at))/1000,seconds);
 }
 // Actual authenticated RPC accepts a legitimate response during the new final five seconds.
 await db.exec('delete from lessogro_private.duel_members_v85');
 const authIds=(await db.query('select s.user_id id,s.id session from auth.sessions s join lessogro_private.account_state a on a.owner_id=s.user_id order by s.user_id limit 2')).rows;assert.equal(authIds.length,2);
 const mid=(await db.query("insert into lessogro_private.duel_matches_v85(kind,course,level,player_a,player_b,status,accepted_a,accepted_b,question_at,question_until,seconds,question_keys,last_seen_a,last_seen_b) values('friend','İngilizce','B1',$1,$2,'active',true,true,clock_timestamp()-interval '17 seconds',clock_timestamp()+interval '3 seconds',20,$3,clock_timestamp(),clock_timestamp()) returning id",[authIds[0].id,authIds[1].id,keys])).rows[0].id;
 await db.query('insert into lessogro_private.duel_members_v85(owner_id,match_id) values($1,$3),($2,$3)',[authIds[0].id,authIds[1].id,mid]);
 const answer=(await db.query('select c.value answer from lessogro_private.duel_questions_v85 d join lessogro_private.account_questions q using(question_key) cross join lateral jsonb_array_elements_text(d.choices) c where d.question_key=$1 and lessogro_private.account_answer_accepts_v45(c.value,q.accepted_answers,q.answer_language,q.answer_policy)',[keys[0]])).rows[0].answer;
 await db.query("select set_config('request.jwt.claim.sub',$1,false),set_config('request.jwt.claims',$2,false)",[authIds[0].id,JSON.stringify({sub:authIds[0].id,session_id:authIds[0].session})]);
 const request=crypto.randomUUID(),payload=JSON.stringify({matchId:mid,number:1,answer});
 await db.exec('set role authenticated');try{for(let i=0;i<2;i++)await db.query("select public.lessogro_duels_v85('answer',$1,$2)",[request,payload]);}finally{await db.exec('reset role');}
 const answered=(await db.query('select * from lessogro_private.duel_answers_v85 where match_id=$1',[mid])).rows;assert.equal(answered.length,1);assert(answered[0].correct&&answered[0].elapsed_ms>=17000&&answered[0].elapsed_ms<20000);assert.equal(answered[0].points,100);
 await db.exec('rollback');assert.deepEqual(await digest(),before);
 const operation=(await db.query("select pg_get_functiondef('lessogro_private.duels_v85(text,uuid,jsonb)'::regprocedure) d")).rows[0].d;
 assert(operation.includes('100+greatest(0,20-floor(20.0*elapsed/15000)::integer)'),'Original scoring expression remains literal');
 const result={scope:'Offline PGlite synthetic checkpoint; not live server or physical-device testing',liveApplied:false,productionQueries:0,productionWrites:0,idempotent:true,allExistingRowsUnchanged:true,unchangedFunctionCount:oldDefs.length-changed.length,changedFunctions:changed,aclAndSecurityUnchanged:true,newMatchDefaultSeconds:20,legacy15AndNew20:durations,sameQuestionOptionsAndDeadlines:true,noEarlyAnswerKey:true,timeoutThenNextQuestion:true,originalScoreFormulaPreserved:true,authenticatedAnswerAfter15Seconds:true,duplicateAnswerAppliedOnce:true,sqlSHA256:crypto.createHash('sha256').update(sql).digest('hex')};
 await fs.mkdir(root+'/verification-v98',{recursive:true});await fs.writeFile(root+'/verification-v98/database.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}finally{await db.close();}})().catch(e=>{console.error({message:e.message,where:e.where,detail:e.detail,stack:e.stack});process.exitCode=1});
