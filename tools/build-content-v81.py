"""Append-only source builder; no network/database calls. Original semantic SVGs."""
from pathlib import Path
import json,hashlib,html,textwrap,collections
ROOT=Path(__file__).resolve().parents[1]
data=json.loads((ROOT/'content-v81-authored.json').read_text(encoding='utf-8'));sources=data['sources']
dump=lambda v:json.dumps(v,ensure_ascii=False,indent=2)
def fnv(s):
 h=2166136261
 for c in s:h=((h^ord(c))*16777619)&0xffffffff
 return h
def write(p,t):
 p=ROOT/p;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(t,encoding='utf-8')
def source(id):return sources[id]
def text(x,y,s,size=26,fill='#edf6ff',anchor='middle',width=None):
 lines=textwrap.wrap(s,width=width or (32 if size<30 else 27),break_long_words=False,break_on_hyphens=False)
 return ''.join(f'<text x="{x}" y="{y+i*size*1.25}" fill="{fill}" font-size="{size}" text-anchor="{anchor}">{html.escape(l)}</text>' for i,l in enumerate(lines))
def box(x,y,w,h,label,color='#5bd2ff'):
 for size in range(25,17,-1):
  width=max(8,int((w-32)/(size*.59)))
  lines=textwrap.wrap(label,width=width,break_long_words=False,break_on_hyphens=False)
  if len(lines)*size*1.25<=h-12:break
 assert len(lines)*size*1.25<=h-12,(label,w,h)
 baseline=y+h/2-(len(lines)-1)*size*1.25/2+size*.34
 return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="16" fill="#102237" stroke="{color}" stroke-width="2"/>'+text(x+w/2,baseline,label,size,width=width)
def arrow(x1,y1,x2,y2):
 return f'<path d="M{x1} {y1}L{x2} {y2}" stroke="#ffd166" stroke-width="3" marker-end="url(#tip)"/>'
def svg(c,u):
 k=c['kind'];labels=c['labels'];n=len(labels);body=''
 if k in ['timeline','steps','flow']:
  if k=='timeline':
   body='<path d="M85 265H710" stroke="#5bd2ff" stroke-width="4"/>'
   for i,l in enumerate(labels):
    x=110+i*580/max(1,n-1);body+=f'<circle cx="{x}" cy="265" r="8" fill="#ffd166"/>'+text(x,190 if i%2==0 else 308,l,22,width=14)
   body+=text(400,388,'Şematik sıralama; zaman ölçekli değil',19,'#bbd3e3')
  else:
   for i,l in enumerate(labels):
    y=132+i*88;body+=box(160,y,480,66,l)
    if i<n-1:body+=arrow(400,y+67,400,y+85)
 elif k in ['compare','scope']:
  for i,l in enumerate(labels):
   x=45+(i%2)*370;y=155+(i//2)*125;body+=box(x,y,340,94,l,'#ffd166' if i%2 else '#5bd2ff')
  body+=('<path d="M400 140V425" stroke="#47758e" stroke-dasharray="5 8"/>')
 elif k in ['network','evidence']:
  center='İlişkiyi izle' if k=='network' else 'KANIT'
  body=box(290,230,220,80,center,'#ffd166')
  poses=[(50,125),(495,125),(50,345),(495,345)]
  for l,(x,y) in zip(labels,poses):body+=arrow(400,270,x+125,y+30)+box(x,y,255,70,l)
 elif k in ['document','ledger']:
  body='<rect x="125" y="125" width="550" height="290" rx="18" fill="#102237" stroke="#5bd2ff" stroke-width="2"/>'
  for i,l in enumerate(labels):
   y=170+i*70;body+=f'<circle cx="165" cy="{y-8}" r="5" fill="#ffd166"/>'+text(195,y,l,25,anchor='start')
   if i<n-1:body+=f'<path d="M150 {y+28}H650" stroke="#315570"/>'
 elif k in ['syntax','roles']:
  w=min(660/n,220);start=(800-n*(w+8))/2
  for i,l in enumerate(labels):body+=box(start+i*(w+8),210,w,105,l,'#ffd166' if i==n-1 else '#5bd2ff')
  body+='<path d="M110 345H690" stroke="#47758e" stroke-width="2"/>'+text(400,385,'Görevi cümle içindeki ilişkiden belirle',22)
 elif k=='condition':
  body=box(45,175,300,95,labels[0])+arrow(350,222,438,222)+box(445,175,310,95,labels[1],'#ffd166')+text(400,355,labels[2],26)
 elif k=='branch':
  body=box(250,125,300,75,labels[0],'#ffd166')
  for i,l in enumerate(labels[1:]):
   x=45+i*355;body+=arrow(400,205,x+155,282)+box(x,287,310,100,l)
 elif k=='dialogue':
  for i,l in enumerate(labels):
   x=65 if i%2==0 else 220;y=135+i*91;body+=box(x,y,510,70,l,'#ffd166' if i%2 else '#5bd2ff')
 elif k=='gap':
  body=box(70,140,660,75,labels[0])+arrow(400,220,400,255)+box(70,265,660,70,labels[1],'#ffd166')+text(400,390,labels[2],28,'#49dec7')
 elif k=='context':
  for i,l in enumerate(labels):
   x=55+(i%2)*370;y=130+(i//2)*135;body+=text(x+160,y+38,l,26,'#5bd2ff' if i%2==0 else '#ffd166')
  body+='<path d="M55 235H745" stroke="#47758e" stroke-width="2"/>'
 elif k=='target':
  body='<circle cx="580" cy="265" r="105" fill="none" stroke="#5bd2ff" stroke-width="2"/><circle cx="580" cy="265" r="65" fill="none" stroke="#ffd166" stroke-width="2"/>'
  body+=box(55,200,290,100,labels[0])+arrow(350,250,550,250)+text(580,280,labels[1],24)+text(400,420,labels[2],26)
 elif k=='balance':
  body='<path d="M400 165V365M170 210H630M250 210L180 325H320ZM550 210L480 325H620Z" fill="none" stroke="#5bd2ff" stroke-width="3"/>'
  body+=text(230,170,labels[0],26)+text(570,170,labels[1],26)+text(400,415,labels[2],26,'#ffd166')
 elif k=='scale':
  body='<path d="M105 280H695" stroke="#5bd2ff" stroke-width="5"/>'
  for i,l in enumerate(labels):
   x=115+i*570/max(1,n-1);body+=f'<circle cx="{x}" cy="280" r="9" fill="#ffd166"/>'+text(x,205 if i%2==0 else 335,l,23)
  body+=text(400,415,'Sözel kesinlik karşılaştırması; sayısal oran değil',18)
 elif k in ['focus','layers']:
  for i,l in enumerate(labels):
   x=100+i*25;y=130+i*90;body+=box(x,y,580-i*50,70,l,'#5bd2ff' if i!=n-1 else '#ffd166')
 else:raise ValueError(k)
 return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" role="img" aria-labelledby="title"><title id="title">{html.escape(c["title"])}</title><defs><marker id="tip" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8" fill="#ffd166"/></marker></defs><rect width="800" height="500" fill="#0c1c2d"/><g font-family="Arial,sans-serif">{text(400,30,u["course"]+" · "+u["level"],18,"#ffd166")}{text(400,72,c["title"],30)}{body}{text(400,479,"DersKaydır · Özgün açıklayıcı şema · Fotoğraf değildir",15,"#bbd3e3",width=80)}</g></svg>'
cards=[];questions=[];entries=[];review=[]
for u in data['units']:
 unit_id='v81-'+u['id'];cefr=u['level'] if u['course']=='İngilizce' else None
 track=('english-v74-'+cefr.lower() if cefr in ['B2','C1'] else 'english-v81-'+cefr.lower()) if cefr else ''
 for i,c in enumerate(u['cards'],1):
  key=f'v81-card-{u["id"]}-{i:02}';src=source(c.get('source') or u['source']);outcome={'framework':'CEFR Companion Volume 2020' if cefr else 'MEB beceri/konu eşleştirmesi; sınav kapsamının tamamı değildir','level':u['level'],'grade':u['grade'],'outcome':u['outcome'],'skill':u['skill'],'unitId':unit_id,'sourceTitle':src['title'],'sourceUrl':src['url'],'checkedAt':'2026-10-23','sourceRole':'Factual/linguistic verification; never a source of copied questions, examples or media.','supportingSources':[source(k) for k in c.get('supportingSources',[])]}
  if not cefr:outcome['programUrl']=source('tde' if u['course']=='Türkçe' else 'history')['url'] if u['id']!='hi-independence' else None
  if cefr:outcome.update(cefrUrl=source('cefr')['url'],cefrRationale=u['outcome']+'; görev düzeyidir, sertifika eşdeğerliği değildir.')
  f={'key':key,'author':'derskaydir','course':u['course'],'topic':c['title'],'text':c['text'],'blank':'','wrong':[],'explanation':'','source':src['url'],'sourceName':src['title'],'language':'tr','level':u['level'],'gradeBand':str(u['grade'])+'. Sınıf' if u['grade'] else u['level'],'exams':[],'feedOnly':True,'feedHidden':False,'curriculum':outcome,'feedCard':{'title':c['title'],'text':c['text'],'source':src['url'],'sourceName':src['title'],'level':u['level'],'exams':[]}}
  assert 150<=len(c['text'])<=460,(key,len(c['text']))
  cards.append(f);url='assets/lessons-v81/'+key+'.svg';image=svg(c,u);write(url,image);sha=hashlib.sha256(image.encode()).hexdigest()
  attr={'provider':'DersKaydır özgün açıklayıcı şema','title':c['title'],'author':'DersKaydır için özgün SVG koduyla oluşturuldu','source':url,'license':'LicenseRef-KonuPik-Original','licenseUrl':'ORIGINAL-DIAGRAMS-V81.html','credit':c['title']+' · DersKaydır özgün SVG çizimi','usageTerms':'Bu görev için sıfırdan kodlandı. Ticari DersKaydır uygulamasında kullanma, çoğaltma, dağıtma ve değiştirme amacıyla teslim edildi. Üçüncü taraf CC lisansı veya hukuk garantisi değildir.','changes':'Fotoğraf, hazır çizim veya üretken görsel modeli kullanılmadı; bu karta özgü kavramlar ve ilişki düzeni kodlandı.','inventoryUrl':'gorsel-lisanslari-v81.html#'+key}
  entry={'id':key,'url':url,'fit':'contain','kind':'original-diagram','topic':c['title'],'context':u['outcome'],'sha256':sha,'sourceIdentity':'original:v81:'+key,'contentKeys':[key],'lessonId':200000+fnv(key),'lessonCourse':u['course'],'lessonText':c['text'],'attribution':attr,'accessedAt':'2026-10-23','addedAt':'2026-10-23'}
  entries.append(entry);write(url+'.json',dump(entry)+'\n')
 for i,z in enumerate(u['questions'],1):
  src=source(z.get('source') or u['source']);key=f'v81-q-{u["id"]}-{i:02}'
  assert len(z['wrong'])==3 and len(set([z['answer'],*z['wrong']]))==4
  questions.append({'key':key,'author':'derskaydir','course':u['course'],'topic':u['title'],'text':'Yanıt: '+z['answer']+'\n\nSoru: '+z['stem'],'blank':z['answer'],'wrong':z['wrong'],'questionStem':z['stem'],'questionKind':'mc','explanation':z['explanation'],'source':src['url'],'sourceName':src['title'],'language':'en' if cefr else 'tr','level':u['level'],'difficulty':['Kolay','Orta','Orta','Zor','Zor'][i-1],'feedHidden':True,'expansionUnit':{'id':unit_id,'title':u['title'],'progressionTrack':track},'lessonTitle':u['title'],'curriculum':{**outcome,'skill':u['skill'],'sourceTitle':src['title'],'sourceUrl':src['url'],'cardKey':f'v81-card-{u["id"]}-{1 if i<=3 else 2:02}','originalAuthored':True,'authoringSource':'tools/author-content-v81.py','questionReview':'Özgün kök, dört seçenek, tek doğru ve açıklama ikinci editoryal kontrolde karşılaştırıldı.'}})
 review.append({'unit':unit_id,'sourceKeys':sorted(set([u['source']]+[q.get('source') for q in u['questions'] if q.get('source')]+[c['source'] for c in u['cards'] if c.get('source')]+[s for c in u['cards'] for s in c.get('supportingSources',[])])),'outcome':u['outcome'],'claimsReviewed':[c['text'] for c in u['cards']],'questionKeys':[q['key'] for q in questions[-5:]],'reviewedAt':'2026-10-23','reviewKind':'Agent editorial/factual review; no independent human reviewer or global copyright certification claimed.'})
for name,values,comment in [('extra-facts-v81.js',cards,'Only feed cards, excluded from scored questions.'),('extra-facts-v81-tests.js',questions,'Original five-question topic pools, hidden from feed.')]:
 write(name,'/* V81: '+comment+' */\n(()=>{\'use strict\';const additions='+dump(values)+';const keys=new Set(baseFacts.map(f=>f.key));for(const f of additions){if(keys.has(f.key))throw Error("V81_DUPLICATE_KEY");keys.add(f.key);baseFacts.push(f);}})();\n')
old=(ROOT/'unique-media-v74.js').read_text(encoding='utf-8');tail=old[old.index('const facts=new Map'):].replace('expansionVersion:74','expansionVersion:81').replace('gorsel-lisanslari-v74.html','gorsel-lisanslari-v81.html')
write('unique-media-v81.js','/* V81: registered local original SVGs, exact card/text binding. */\n(()=>{\'use strict\';const previous=window.LessogroLicensedMedia;const candidates='+dump(entries)+';\n'+tail)
write('media-license-inventory-v81.json',dump({'version':81,'entries':entries})+'\n')
write('information-source-review-v81.json',dump({'sources':sources,'review':review})+'\n')
rows=''.join(f'<article id="{e["id"]}"><h2>{html.escape(e["topic"])}</h2><p>{html.escape(e["attribution"]["author"])}</p><a href="{e["url"]}">Özgün SVG</a> · <a href="ORIGINAL-DIAGRAMS-V81.html">Özgün kullanım kaydı</a><p>{html.escape(e["attribution"]["usageTerms"])}</p><p>Erişim/ekleme: 23 Ekim 2026 · SHA-256: {e["sha256"]}</p></article>' for e in entries)
head='<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DersKaydır V81 görsel kaynakları</title><style>body{font:16px/1.6 system-ui;max-width:850px;margin:30px auto;padding:16px;background:#08101a;color:#edf6ff}a{color:#ffd166}article{border-top:1px solid #315570;padding:16px 0;overflow-wrap:anywhere}</style>'
write('gorsel-lisanslari-v81.html',head+'<h1>DersKaydır V81 · Görsel kaynakları</h1><p>38 özgün kod çizimi; gerçek fotoğraf veya tarihî belgenin tıpkıbasımı değildir. Eserler tools/author-content-v81.py ve tools/build-content-v81.py kaynaklarından üretildi.</p>'+rows+'</html>')
write('ORIGINAL-DIAGRAMS-V81.html',head+'<h1>Özgün SVG kullanım kaydı</h1><p>LicenseRef-KonuPik-Original mevcut uygulamadaki uyumluluk kimliğidir. V81 eserleri DersKaydır için bu görevde sıfırdan kodlandı; uygulamada ticari kullanım, çoğaltma, dağıtım ve değişiklik amacıyla teslim edilir. Dış fotoğraf, kitap çizimi, hazır karakter, font dosyası veya görsel üretim modeli kullanılmadı. Bu kayıt üçüncü taraf lisansı veya hukuk garantisi değildir.</p><a href="gorsel-lisanslari-v81.html">Dosya envanteri</a></html>')
print(dump({'units':len(data['units']),'cards':len(cards),'tests':len(data['units']),'questions':len(questions),'original_svgs':len(entries)}))
