"""Özgün, editoryal olarak hazırlanmış V73 JSON'unu mevcut havuza ekler.
Ağ, kullanıcı verisi, SQL veya eski içerik dosyalarına yazmaz.
"""
from pathlib import Path
import json,collections,re,hashlib
ROOT=Path(__file__).resolve().parent.parent
def dump(name,value):
 (ROOT/name).write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
def js(name,body):(ROOT/name).write_text(body,encoding='utf-8')
source=ROOT/'content-mathematics-v73-authored.json'
authored_hash=hashlib.sha256(source.read_bytes()).hexdigest()
manifest_file=ROOT/'mathematics-v73-manifest.json'
if manifest_file.exists():
 previous=json.loads(manifest_file.read_text(encoding='utf-8'))
 if previous.get('authoredSha256') and previous['authoredSha256']!=authored_hash:
  raise ValueError('Donmuş V73 içeriği değiştirilmez; yeni sorular için yeni grup sürümü hazırlayın.')
lessons=json.loads(source.read_text(encoding='utf-8'))
facts=[];units=[];bytheme=collections.defaultdict(list);keys=set();stems=set()
for l in lessons:
 curriculum=l['curriculum'];grade=l['grade'];t=l['themeNumber'];bytheme[(grade,t)].append(l)
 assert len(l['questions'])>=5
 l['questionKeys']=[]
 for i,q in enumerate(l['questions'],1):
  key=l['key']+f'-q{i:02d}';assert key not in keys;keys.add(key)
  norm=re.sub(r'\s+',' ',q['question'].lower()).strip();assert norm not in stems;stems.add(norm)
  assert len(set([q['answer'],*q['wrong']]))==4
  l['questionKeys'].append(key)
  facts.append({'key':key,'author':'lessogro','course':'Matematik','topic':l['title'],
   'text':'Yanıt: '+q['answer']+'.\n\nSoru: '+q['question'],'blank':q['answer'],'wrong':q['wrong'],
   'questionStem':q['question'],'questionKind':'mc','explanation':q['explanation'],
   'source':curriculum['sourceUrl'],'sourceName':'MEB kapsam eşleştirmesi · '+l['outcome'],
   'language':'tr','level':f'{grade}. Sınıf','difficulty':q['difficulty'],'grade':grade,
   'exams':[],'feedHidden':True,'curriculumManaged':True,'curriculum':curriculum,
   'expansionUnit':{'id':f'v73-g{grade}-t{t}','title':f'{grade}. Sınıf · {l["theme"]}'},
   'answerPolicy':{},'acceptedAnswers':[q['answer']]})
for (grade,t),group in bytheme.items():
 defs=[{'id':'control-'+l['outcome'].lower().replace('.','-'),'title':l['title']+' · Konu kontrolü',
  'keys':l['questionKeys'][:5],'kind':'topic','outcome':l['outcome']} for l in group]
 # Ünite özeti aynı havuzdan yeniden seçer; yeni soru kaydı gibi çoğaltılmaz.
 # Önce tema başına ek sorular, sonra her çıktıdan temsil, ardından zorluk dengesi.
 picked=[key for l in group for key in l['questionKeys'][5:]]
 for l in group:
  if len(picked)<15 and not any(k in picked for k in l['questionKeys']):picked.append(l['questionKeys'][0])
 lookup={f['key']:f for f in facts}
 while len(picked)<15:
  candidates=[k for l in group for k in l['questionKeys'] if k not in picked]
  counts=collections.Counter(lookup[k]['difficulty'] for k in picked)
  candidates.sort(key=lambda k:(counts[lookup[k]['difficulty']],int(k.rsplit('q',1)[1])))
  assert candidates,'Ünite için en az 15 benzersiz soru gerekir';picked.append(candidates[0])
 assert len(picked)==len(set(picked))==15
 # Her bölümde farklı zorluklar; mevcut sunucu oturumu daima beş sorudur.
 buckets={d:[k for k in picked if lookup[k]['difficulty']==d] for d in ['Kolay','Orta','Zor']}
 ordered=[]
 while any(buckets.values()):
  for d in buckets:
   if buckets[d]:ordered.append(buckets[d].pop(0))
 for part in range(1,4):defs.append({'id':f'review-{part}','title':f'{group[0]["theme"]} · Ünite testi {part}/3',
  'keys':ordered[(part-1)*5:part*5],'kind':'unit','assessmentId':f'math-v73-g{grade}-t{t}-review','part':part,'parts':3})
 units.append({'id':f'v73-g{grade}-t{t}','title':f'{grade}. Sınıf · {group[0]["theme"]}',
  'grade':grade,'progressionTrack':f'math-2026-g{grade}','lessonDefinitions':defs})
js('extra-facts-v73-tests.js',"/* V73: özgün çoktan seçmeli soru kökleri. Akışta ders kartı değildir. */\n(()=>{'use strict';const additions="+json.dumps(facts,ensure_ascii=False,indent=2)+";const keys=new Set(baseFacts.map(f=>f.key));for(const f of additions)if(!keys.has(f.key)){baseFacts.push(f);keys.add(f.key);}window.StudyMathQuestions=Object.freeze({version:73,count:additions.length});})();\n")
js('math-curriculum-v73.js',"/* V73: mevcut StudyBank sorularına anahtarla bağlı konu ve 3×5 ünite setleri. */\nwindow.StudyMathCurriculum=Object.freeze("+json.dumps({'version':73,'units':units},ensure_ascii=False,indent=2)+");\n")
rows=[]
for (g,t),group in bytheme.items():
 u=next(u for u in units if u['grade']==g and u['id'].endswith('-t'+str(t)))
 rows.append({'grade':g,'theme':group[0]['theme'],'themeNumber':t,'cards':len(group),
  'topicTests':len(group),'unitAssessments':1,'unitSections':3,'fiveQuestionSessions':len(u['lessonDefinitions']),
  'uniqueQuestions':sum(len(l['questions']) for l in group),'outcomes':[l['outcome'] for l in group]})
dump('mathematics-v73-manifest.json',{'version':73,'date':'2026-10-21','authoredSha256':authored_hash,'cards':90,'questions':len(facts),
 'topicTests':90,'unitAssessments':24,'unitSections':72,'fiveQuestionSessions':162,
 'uniqueUnitQuestions':False,'unitQuestionPolicy':'15 farklı soru, aynı yeni havuzdan tekrar değerlendirmesi; üç ardışık beş soruluk oturum. Her bölüm en az 3/5 ile açılır.',
 'difficulty':dict(collections.Counter(f['difficulty'] for f in facts)),'difficultyBasis':'Editoryal tahmin; ölçülmüş sınav güçlüğü değildir.',
 'byTheme':rows,'productionSqlApplied':False,'missingImages':[],'media':{'originalCodeSvg':90,'photos':0,'aiGeneratedImages':0}})
print(json.dumps({'cards':len(lessons),'questions':len(facts),'units':len(units),'sessions':sum(len(u['lessonDefinitions']) for u in units)}))
