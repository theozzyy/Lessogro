from pathlib import Path
import hashlib,collections,json,xml.etree.ElementTree as ET
r=Path(__file__).resolve().parents[1];v=r/'verification-v103'
ignore={'fill','stroke','font-family','font-size','font-weight','text-anchor','aria-labelledby','role','color','id'}
def geometry(p):
 def walk(e):
  tag=e.tag.split('}')[-1]
  if tag in {'text','title','desc','defs'}:return None
  return[tag,sorted((k,x)for k,x in e.attrib.items()if k not in ignore),[x for c in e if(x:=walk(c))is not None]]
 return hashlib.sha256(json.dumps(walk(ET.parse(p).getroot())).encode()).hexdigest()
new=collections.defaultdict(list);old=collections.defaultdict(list)
for p in (r/'assets/lessons-v103').glob('*.svg'):new[geometry(p)].append(p.name)
for p in (r/'assets').rglob('*.svg'):
 if 'lessons-v103'in p.parts:continue
 try:old[geometry(p)].append(p.relative_to(r).as_posix())
 except ET.ParseError:pass
same=[x for x in new.values()if len(x)>1];matches=[{'new':new[k],'old':old[k]}for k in new if k in old]
report={'cards':sum(map(len,new.values())),'geometryGroupsIgnoringTextAndColors':len(new),'exactGeometryDuplicatesWithinBatch':same,'exactGeometryMatchesToOldSvg':matches,'scope':'Syntactic geometry after removing labels and color attributes. Supports, but does not replace, visual and semantic composition review.'}
(v/'diagram-geometry.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8');print(json.dumps(report,ensure_ascii=True))
# Shared equation tables, timelines and comparison primitives are allowed.
# Report repetitions honestly; do not perturb coordinates just to change hashes.
