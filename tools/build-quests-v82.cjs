/* Builds a local migration from existing feed metadata and the single authored task pool.
 * Does not connect to Supabase, alter educational content or award anything. */
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.resolve(__dirname,'..');
const rules=JSON.parse(fs.readFileSync(path.join(root,'quest-rules-v82.json'),'utf8'));
fs.writeFileSync(path.join(root,'quest-rules-v82.js'),'/* Generated from quest-rules-v82.json; no reward authority. */\nwindow.StudyQuestRulesV82='+JSON.stringify(rules)+';\n');
const context=vm.createContext({window:{},document:{baseURI:'https://lessogro.local/'},URL,StudyStorage:{getItem:()=>null,setItem:()=>true}});
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const [,file] of html.matchAll(/<script\b[^>]*src="([^"]+)"/g)) {
    if(!/^(facts\.js|extra-facts[^/]*\.js|content-engine\.js)$/.test(file))continue;
    vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file});
}
const rows=context.window.StudyBank.facts.filter(f=>f.feedHidden!==true).map(f=>[f.key,f.course]);
const quote=value=>"'"+String(value).replaceAll("'","''")+"'";
const templates='insert into lessogro_private.quest_templates_v82(task_id,definition) values\n'+rules.templates.map(t=>'('+quote(t.id)+','+quote(JSON.stringify(t))+'::jsonb)').join(',\n')+';';
const posts='insert into lessogro_private.quest_post_catalog_v82(post_key,course) values\n'+rows.map(([key,course])=>'('+quote(key)+','+quote(course)+')').join(',\n')+';';
const sql=fs.readFileSync(path.join(__dirname,'quests-v82.sql'),'utf8').replace('-- RULES_INSERT',templates).replace('-- POSTS_INSERT',posts);
const migrations=fs.readdirSync(path.join(root,'supabase/migrations')).filter(f=>/_quests_xp_v82\.sql$/.test(f));
if(migrations.length!==1)throw Error('Create exactly one local migration with Supabase CLI migration new quests_xp_v82 first.');
fs.writeFileSync(path.join(root,'supabase/migrations',migrations[0]),sql);
fs.writeFileSync(path.join(root,'QUESTS-V82-MANIFEST.json'),JSON.stringify({version:82,migration:migrations[0],generatorExecutesLiveSQL:false,executionReceipt:'verification-v82/live-sql.json',
    dailyTemplates:rules.templates.filter(t=>t.pool!=='weekly').length,weeklyTemplates:rules.templates.filter(t=>t.pool==='weekly').length,
    existingFeedPostKeys:rows.length,source:'quest-rules-v82.json + existing StudyBank metadata',scoreFunctionsChanged:false},null,2)+'\n');
console.log(JSON.stringify({migration:migrations[0],postKeys:rows.length,templates:rules.templates.length,liveCalls:0}));
