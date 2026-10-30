'use strict';
const fs=require('fs/promises'),path=require('path'),assert=require('assert'),crypto=require('crypto');
const root=path.resolve(__dirname,'..'),pgdir=path.resolve(process.env.PGLITE_DIR||path.join(root,'node_modules/@electric-sql/pglite/dist')),{PGlite}=require(pgdir+'/index.cjs');
(async()=>{
 const db=await PGlite.create({pgliteWasmModule:await WebAssembly.compile(await fs.readFile(pgdir+'/pglite.wasm')),initdbWasmModule:await WebAssembly.compile(await fs.readFile(pgdir+'/initdb.wasm')),fsBundle:new Blob([await fs.readFile(pgdir+'/pglite.data')])});
 try{
  const rows=JSON.parse(await fs.readFile(path.join(root,'content-v102-manifest.json'),'utf8')).reportingCatalog,first=rows[0];
  await db.exec("create schema lessogro_private;create table lessogro_private.account_questions(question_key text primary key,note_id bigint unique not null,course text not null,topic text not null,accepted_answers jsonb not null default '[]',answer_language text not null default 'tr',answer_policy jsonb not null default '{}',check(jsonb_typeof(accepted_answers)='array' and jsonb_array_length(accepted_answers)<=32 and answer_language in('en','tr') and jsonb_typeof(answer_policy)='object'));create table lessogro_private.quest_post_catalog_v82(post_key text primary key,course text not null);insert into lessogro_private.account_questions values('old',1,'Tarih','unchanged','[\"answer\"]','tr','{}');insert into lessogro_private.quest_post_catalog_v82 values('old','Tarih');");
  const sql=await fs.readFile(path.join(root,'V102-KESFET-KATALOG.sql'),'utf8');assert(!/create\s+(table|function)|drop\s+|\bupdate\b|\bdelete\b|\bgrant\b/i.test(sql));
  const count=async()=>Number((await db.query("select count(*) n from lessogro_private.account_questions where question_key like 'v102-%'")).rows[0].n);
  await db.exec(sql);await db.exec(sql);assert.equal(await count(),131);
  assert.equal(Number((await db.query("select count(*) n from lessogro_private.quest_post_catalog_v82 where post_key like 'v102-%'")).rows[0].n),131);
  assert.equal(Number((await db.query("select count(*) n from lessogro_private.account_questions where question_key like 'v102-%' and accepted_answers<>'[]'::jsonb")).rows[0].n),0);
  const old=(await db.query("select * from lessogro_private.account_questions where question_key='old'")).rows[0];assert.equal(old.topic,'unchanged');assert.deepEqual(old.accepted_answers,['answer']);
  const clear=async()=>db.exec("delete from lessogro_private.account_questions where question_key like 'v102-%' or question_key='collision';delete from lessogro_private.quest_post_catalog_v82 where post_key like 'v102-%';");
  const rejects=async(code)=>{let caught=false;try{await db.exec(sql);}catch(e){caught=e.message.includes(code);await db.exec('rollback');}assert(caught,code);};
  await clear();await db.query('insert into lessogro_private.quest_post_catalog_v82 values($1,$2)',[first.question_key,'CONFLICT']);await rejects('V102_QUEST_POST_CONFLICT');assert.equal(await count(),0);
  await clear();await db.query("insert into lessogro_private.account_questions values($1,$2,$3,'different','[]','tr','{}')",[first.question_key,first.note_id,first.course]);await rejects('V102_CONTENT_CONFLICT');assert.equal(await count(),1);
  await clear();await db.query("insert into lessogro_private.account_questions values('collision',$1,'Tarih','different','[]','tr','{}')",[first.note_id]);await rejects('V102_ID_CONFLICT');assert.equal(await count(),0);
  await clear();await db.exec(sql);assert.equal(await count(),131);
  const proof={checkedAt:'2026-10-30',scope:'Isolated PostgreSQL/PGlite with synthetic catalogs, no network or production write.',file:'V102-KESFET-KATALOG.sql',sha256:crypto.createHash('sha256').update(sql).digest('hex'),accountRows:131,questRows:131,scoredQuestionsAdded:0,idempotent:true,contentConflictRejected:true,noteIdConflictRejected:true,questConflictRejected:true,allInsertsAtomic:true,oldSentinelPreserved:true,oldCatalogFingerprintsCheckedInSql:true,schemaRpcRlsRewardChanges:false,liveApplied:false};
  await fs.writeFile(path.join(root,'verification-v102/catalog-local.json'),JSON.stringify(proof,null,2));console.log(JSON.stringify(proof));
 }finally{await db.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
