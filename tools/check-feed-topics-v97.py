from pathlib import Path
import json,re,unicodedata,collections,math
r=Path(__file__).resolve().parents[1]
old=json.loads((r/'verification-v97/before-inventory.json').read_text(encoding='utf-8'))
cards=json.loads((r/'content-v97-authored.json').read_text(encoding='utf-8'))
def norm(s):return re.sub(r'\s+',' ',unicodedata.normalize('NFKC',s).lower().replace('ı','i').replace('i̇','i')).strip()
stops=set(norm('bir bu ile için veya olarak olan ancak daha değil her başka yalnız aynı göre kadar tek arasında önce sonra böylece olabilir kaynak soru yanıt doğru yanlış uygulama örnek açıklama').split())
def tokens(s):return {x[:7] for x in re.findall(r'\w+',norm(s)) if len(x)>3 and x not in stops}
rows=old['records'];strings=[norm(' '.join(str(x.get(k,'')) for k in ['title','topic','text','feedText','questionStem','explanation'])) for x in rows]
sets=[tokens(s) for s in strings]
df=collections.Counter(t for ts in sets for t in ts)
weight=lambda t:math.log(1+len(rows)/(1+df[t]))
result=[]
for c in cards:
 ts=tokens(c['concept']+' '+c['text']);rank=[]
 for row,other in zip(rows,sets):
  inter=sum(weight(t) for t in ts&other);union=sum(weight(t) for t in ts|other)
  rank.append((inter/union if union else 0,row))
 nearest=sorted(rank,key=lambda x:x[0],reverse=True)[:5]
 matches=[]
 for alias in c['aliases']:
  a=norm(alias)
  for row,s in zip(rows,strings):
   if re.search(r'(?<!\w)'+re.escape(a)+r'(?!\w)',s):matches.append(dict(alias=alias,key=row['key'],topic=row['title']))
 result.append(dict(slug=c['slug'],conceptId=c['conceptId'],course=c['course'],concept=c['concept'],aliases=c['aliases'],existingAliasMatches=matches,nearest=[dict(score=round(score,5),key=o['key'],topic=o['title'],course=o['course'],text=o['text']) for score,o in nearest],semanticReview=c['novelty'],decision='new-uncovered-subtopic',note='Term search plus manual subject comparison; lexical scores alone do not prove novelty. No prior text/ID changed.'))
assert not any(x['existingAliasMatches'] for x in result),[x for x in result if x['existingAliasMatches']]
assert len({norm(c['text']) for c in cards})==30
assert not {norm(c['text']) for c in cards}&{norm(x['text']) for x in rows}
(r/'verification-v97/topic-novelty.json').write_text(json.dumps(dict(comparedRecords=len(rows),comparedFeed=old['counts']['feed'],comparedTests=old['counts']['tests'],newTopics=30,reviews=result),ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
for x in result:print(json.dumps(dict(slug=x['slug'],nearest=[{k:o[k]for k in ['score','key','topic','course']} for o in x['nearest'][:3]]),ensure_ascii=True))
