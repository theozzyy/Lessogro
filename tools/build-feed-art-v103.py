"""Original SVG teaching drawings; topic data is explicit, never a generic fallback."""
from pathlib import Path
import json,math,html,hashlib,textwrap
ROOT=Path(__file__).resolve().parents[1]
G='#ffd166';B='#5bd2ff';T='#49dec7';R='#ff9386';W='#edf6ff';M='#b9d4e9';P='#102237'
def esc(s):return html.escape(str(s),quote=True)
def text(x,y,s,z=28,c=W,anchor='middle'):
 return f'<text x="{x}" y="{y}" font-size="{z}" fill="{c}" text-anchor="{anchor}" font-weight="600">{esc(s)}</text>'
def line(x,y,u,v,c=B,w=4,dash=''):
 return f'<line x1="{x}" y1="{y}" x2="{u}" y2="{v}" stroke="{c}" stroke-width="{w}"'+(f' stroke-dasharray="{dash}"'if dash else '')+'/>'
def path(d,c=B,w=4,fill='none'):return f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="{fill}" stroke-linecap="round" stroke-linejoin="round"/>'
def rect(x,y,w,h,c=P,s=B,rx=9):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{c}" stroke="{s}" stroke-width="3"/>'
def circ(x,y,r,c=P,s=B,w=3):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke="{s}" stroke-width="{w}"/>'
def ellipse(x,y,rx,ry,c=P,s=B):return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}" stroke="{s}" stroke-width="3"/>'
def poly(ps,c=B,w=4,fill='none'):return path('M'+' L'.join(f'{x:.2f},{y:.2f}'for x,y in ps),c,w,fill)
def arrow(x,y,u,v,c=G,w=4):
 a=math.atan2(v-y,u-x)
 return line(x,y,u,v,c,w)+path(f'M{u-10*math.cos(a-.5)} {v-10*math.sin(a-.5)} L{u} {v} L{u-10*math.cos(a+.5)} {v-10*math.sin(a+.5)}',c,w)
def wrap(x,y,s,width=35,z=28,c=W):return ''.join(text(x,y+i*(z+6),v,z,c)for i,v in enumerate(textwrap.wrap(str(s),width=width,break_long_words=False)))
def box(x,y,w,s,c=B,h=58):
 rows=textwrap.wrap(str(s),width=max(6,int(w/15)),break_long_words=False)
 return rect(x,y,w,h,s=c)+''.join(text(x+w/2,y+h/2+10+(i-(len(rows)-1)/2)*29,v,26,c)for i,v in enumerate(rows))
def node(x,y,s,c=B,r=23):return circ(x,y,r,s=c)+text(x,y+9,s,26,c)
def cap(s):return wrap(320,405,s,width=40,z=26,c=T)
def axes(x=85,y=330,w=470,h=210,xlabel='',ylabel=''):
 return arrow(x,y,x+w,y,M,2)+arrow(x,y,x,y-h,M,2)+(text(x+w,362,xlabel,25,M)if xlabel else'')+(text(x,105,ylabel,25,M)if ylabel else'')
def curve(fn,lo=0,hi=1,x=85,y=330,w=470,h=205,c=B):
 return poly([(x+w*i/100,y-h*fn(lo+(hi-lo)*i/100))for i in range(101)],c,4)
def flow(labels):
 n=len(labels);w=(550-(n-1)*32)/n;s=''
 for i,v in enumerate(labels):
  x=45+i*(w+32);s+=box(x,185,w,v,[B,T,G,R][i%4],90)
  if i<n-1:s+=arrow(x+w+3,230,x+w+27,230)
 return s
def compare(a,b,alist,blist):
 s=text(165,127,a,29,B)+text(475,127,b,29,G)+line(320,140,320,335,M,2)
 for x,items,col in[(165,alist,B),(475,blist,G)]:
  for i,v in enumerate(items):s+=wrap(x,180+i*62,v,width=18,z=27,c=col)
 return s
def table(rows,widths=None):
 n=len(rows[0]);widths=widths or[550/n]*n;h=min(55,230/len(rows));s=rect(45,115,550,h*len(rows),s=M,rx=0)
 for i,row in enumerate(rows):
  x=45
  if i:s+=line(45,115+i*h,595,115+i*h,M,2)
  for j,v in enumerate(row):
   if j:s+=line(x,115,x,115+h*len(rows),M,2)
   s+=text(x+widths[j]/2,115+i*h+h/2+9,v,26,G if i==0 else W);x+=widths[j]
 return s
def timeline(events):
 n=len(events);s=arrow(65,235,575,235,M,3)
 for i,v in enumerate(events):
  x=90+460*i/max(1,n-1);s+=circ(x,235,9,c=G,s=G)+wrap(x,160 if i%2==0 else 285,v,width=13,z=26,c=B if i%2==0 else T)
 return s
def network(labels,edges,positions=None,directed=False):
 n=len(labels);positions=positions or[(320+210*math.cos(-math.pi/2+2*math.pi*i/n),230+95*math.sin(-math.pi/2+2*math.pi*i/n))for i in range(n)];s=''
 for a,b in edges:
  x,y=positions[a];u,v=positions[b];d=math.hypot(u-x,v-y)
  s+=arrow(x+(u-x)*32/d,y+(v-y)*32/d,u-(u-x)*32/d,v-(v-y)*32/d,M,3)if directed else line(x,y,u,v,M,3)
 for i,((x,y),v)in enumerate(zip(positions,labels)):s+=node(x,y,v,[B,G,T][i%3],28)
 return s
def strips(rows):
 s=''
 for i,(label,parts)in enumerate(rows):
  y=135+i*75;s+=text(110,y+32,label,26,M);x=200
  for j,(v,w)in enumerate(parts):s+=box(x,y,w,v,[B,T,G,R][j%4],52);x+=w+5
 return s
def wave(x,y,w=190,amp=25,cycles=3,c=B):return poly([(x+w*i/100,y+amp*math.sin(2*math.pi*cycles*i/100))for i in range(101)],c,4)
def bars(labels,values,col=B):
 maximum=max(values);s=''
 for i,(lab,v)in enumerate(zip(labels,values)):
  y=125+i*65;s+=text(115,y+30,lab,26,M)+rect(205,y,335*v/maximum,40,c=col,s=col,rx=3)+text(575,y+30,str(v).replace('.',','),27,col)
 return s
DRAWERS=[]
for part in ['math','physical','life','space_geo','technology','mind','culture','language']:
 exec(compile((Path(__file__).parent/('feed-art-v103-'+part+'.py')).read_text(encoding='utf-8'),part,'exec'))
def build():
 cards=json.loads((ROOT/'content-v103-authored.json').read_text(encoding='utf-8'));out=ROOT/'assets/lessons-v103';out.mkdir(exist_ok=True,parents=True);families={}
 for c in cards:
  result=None
  for f in DRAWERS:
   result=f(c['drawing']['scene'],c['drawing']['args'],c)
   if result is not None:break
  if result is None:raise ValueError('Missing drawing: '+c['slug']+' '+c['drawing']['scene'])
  drawing,family=result;families[c['slug']]=family
  svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 450" role="img" aria-labelledby="title desc"><title id="title">{esc(c["title"])}</title><desc id="desc">{esc(c["learningObjective"])} {esc(c["media"]["context"])}</desc><rect width="640" height="450" fill="#07111D"/><g font-family="system-ui,sans-serif">{wrap(320,35,c["title"],width=38,z=28,c=G)}{drawing}</g></svg>\n'
  p=out/(c['slug']+'.svg');p.write_text(svg,encoding='utf-8',newline='\n');fn=p.relative_to(ROOT).as_posix()
  meta=dict(key='v103-'+c['slug'],file=fn,title=c['title'],author='DersKaydır · özgün kod çizimi',provider='DersKaydır Stüdyo',source=fn,license='LicenseRef-KonuPik-Original',licenseUrl='ORIGINAL-DIAGRAMS-V103.html',checkedAt='2026-10-31',addedAt='2026-10-31',kind='original-diagram',credit='DersKaydır Stüdyo · özgün SVG',usageTerms='Bu uygulama için bağımsız SVG koduyla çizildi; uygulamada kullanma, barındırma, dağıtma ve düzenleme amacıyla teslim edilir. Üçüncü taraf Creative Commons lisansı beyanı değildir.',changes='Dış görsel veya kaynak şekli kopyalanmadı. Harici font, logo, maskot, AI görseli kullanılmadı.',context=c['media']['context'],composition=c['media']['composition'],compositionFamily=family,informationSource=c['source'],sha256=hashlib.sha256(p.read_bytes()).hexdigest(),provenance=dict(method='independent-svg-code',generator='tools/build-feed-art-v103.py',drawingFunction=f.__name__+':'+c['drawing']['scene'],externalMedia=False,aiImageGeneration=False))
  (ROOT/(fn+'.json')).write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
 (ROOT/'diagram-compositions-v103.json').write_text(json.dumps(families,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
 print(json.dumps({'drawings':len(cards),'compositionFamilies':len(set(families.values()))}))
if __name__=='__main__':build()
