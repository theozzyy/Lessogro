"""Independent topic-specific diagrams. No downloaded pictures or generic fallback.
Shared code provides drawing primitives, not a repeated teaching composition.
"""
from pathlib import Path
import json,math,html,hashlib,textwrap
ROOT=Path(__file__).resolve().parents[1]
G='#ffd166';B='#5bd2ff';T='#49dec7';R='#ff9386';W='#edf6ff';M='#b9d4e9';P='#102237'
esc=lambda s:html.escape(str(s),quote=True)
def text(x,y,s,z=28,c=W,anchor='middle'):
 return f'<text x="{x}" y="{y}" font-size="{z}" fill="{c}" text-anchor="{anchor}" font-weight="600">{esc(s)}</text>'
def line(x,y,u,v,c=B,w=4,dash=''):
 return f'<line x1="{x}" y1="{y}" x2="{u}" y2="{v}" stroke="{c}" stroke-width="{w}"'+(f' stroke-dasharray="{dash}"'if dash else '')+'/>'
def path(d,c=B,w=4,fill='none'):
 return f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="{fill}" stroke-linecap="round" stroke-linejoin="round"/>'
def rect(x,y,w,h,c=P,s=B,rx=10):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{c}" stroke="{s}" stroke-width="3"/>'
def circ(x,y,r,c=P,s=B,w=3):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke="{s}" stroke-width="{w}"/>'
def ellipse(x,y,rx,ry,c=P,s=B):return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}" stroke="{s}" stroke-width="3"/>'
def poly(ps,c=B,w=4,fill='none'):return path('M'+' L'.join(f'{x},{y}'for x,y in ps),c,w,fill)
def arrow(x,y,u,v,c=G):
 a=math.atan2(v-y,u-x)
 return line(x,y,u,v,c)+path(f'M{u-11*math.cos(a-.5)} {v-11*math.sin(a-.5)} L{u} {v} L{u-11*math.cos(a+.5)} {v-11*math.sin(a+.5)}',c)
def box(x,y,w,s,c=B,h=58):return rect(x,y,w,h,s=c)+text(x+w/2,y+h/2+10,s,28,c)
def node(x,y,s,c=B,r=24):return circ(x,y,r,s=c)+text(x,y+10,s,28,c)
def caption(s):return text(320,395,s,25,T)
def axes(x=90,y=320,w=460,h=205):return arrow(x,y,x+w,y,M)+arrow(x,y,x,y-h,M)
def wrap(x,y,s,width=36,z=28,c=W):return ''.join(text(x,y+i*(z+7),v,z,c)for i,v in enumerate(textwrap.wrap(s,width=width,break_long_words=False)))

def maths(k):
 if k=='kapsama':return circ(250,215,110,c='#123343',s=B)+circ(390,215,110,c='none',s=T)+text(190,220,'10',42,B)+text(320,220,'4',42,G)+text(450,220,'5',42,T)+text(320,90,'14 + 9 − 4 = 19',34)+caption('Ortak dört kişi yalnız bir kez sayılır.')
 if k=='ozdeslik':
  a=[(90,145),(240,145),(240,300),(90,300)];b=[(440,120),(580,220),(440,330),(330,220)];s=''
  for ps in[a,b]:
   for i in range(4):s+=line(*ps[i],*ps[(i+1)%4],M)
   for i,(x,y)in enumerate(ps):s+=node(x,y,'ABCD'[i],G if i==0 else B,22)
  return s+caption('A↔A, B↔B, C↔C, D↔D • komşuluk aynı')
 if k=='katalan':
  s=line(65,300,325,300,M,2)+line(65,110,65,300,M,2)+poly([(65,300),(105,250),(145,200),(185,150),(225,200),(265,250),(305,300)],T,5)
  for i in range(4):s+=text(40,310-i*50,i,25,M)
  for i,p in enumerate('((()))'):s+=text(85+i*40,340,p,27,T)
  return s+''.join(text(480,125+i*46,p,30,G if i==0 else B)for i,p in enumerate(['((()))','(()())','(())()','()(())','()()()']))+caption('3 çift: 5 dizi • hiçbir ön ek eksiye düşmez')
 if k=='derangement':
  s=''
  for i,x in enumerate([130,320,510]):
   s+=box(x-55,105,110,'ABC'[i])+box(x-55,275,110,'BCA'[i],T)+arrow(x,175,x,260,G)
  return s+text(320,238,'Her kutunun etiketi değişir.',28)+caption('Diğer uygun sıra: C–A–B')
 if k=='markov':return box(50,120,115,'A',G)+box(50,225,115,'B',T)+text(310,100,'sonraki A',27,B)+text(510,100,'sonraki B',27,B)+rect(210,125,390,155,s=M)+line(405,125,405,280,M,2)+line(210,203,600,203,M,2)+text(310,175,'0,7',38,G)+text(510,175,'0,3',38,G)+text(310,255,'0,2',38,T)+text(510,255,'0,8',38,T)+caption('Mevcut durum satırda: her satır toplamı 1')
 if k=='hall':
  s=''
  for y,n in[(125,'A'),(220,'B'),(315,'C')]:
   s+=line(145,y,490,165,M,2)+line(145,y,490,275,M,2)+node(110,y,n,B)
  return s+node(525,165,'1',G)+node(525,275,'2',G)+caption('3 kişi → yalnız 2 komşu iş • eşleme yok')
 if k=='konigsberg':
  ps=[(80,180),(200,120),(200,300),(430,120),(555,200),(430,300)];s=''
  for i,j in[(0,1),(1,2),(2,0),(3,4),(4,5),(5,3)]:s+=line(*ps[i],*ps[j],B)
  s+=line(200,300,430,300,R,6)
  for i,(x,y)in enumerate(ps):s+=node(x,y,str(i+1),B,20)
  return s+text(320,260,'köprü',30,R)+caption('Kırmızı kenar silinirse ağ iki parçadır.')
 if k=='boolean':
  s=rect(40,80,560,260,s=M,rx=0)+''.join(line(x,80,x,340,M,2)for x in[145,255,415])+''.join(line(40,y,600,y,M,2)for y in[135,184,233,282])
  for i,row in enumerate([['P','Q','P∧Q','P∨(P∧Q)'],['0','0','0','0'],['0','1','0','0'],['1','0','0','1'],['1','1','1','1']]):
   for j,v in enumerate(row):s+=text([90,200,335,510][j],115+i*49,v,28,G if j in[0,3]else B)
  return s+caption('İlk ve son sütun aynı → P')
 raise ValueError(k)

def physics(k):
 if k=='poynting':return arrow(300,270,300,110,B)+arrow(300,270,510,270,T)+arrow(300,270,150,345,G)+text(340,130,'E',35,B)+text(540,280,'B',35,T)+text(110,335,'S',35,G)+text(450,180,'E × B',38,G)+caption('Temsili üç dik yön • enerji akışı S')
 if k=='mutual':
  s=''
  for x,col in[(170,B),(470,T)]:
   for i in range(5):s+=ellipse(x,145+i*32,62,20,c='none',s=col)
  return s+arrow(250,210,390,210,G)+text(170,105,'I değişir',29,B)+text(470,105,'ε oluşur',29,T)+caption('Birinci bobinin değişen akısı → ikinci bobin')
 if k=='fazor':return arrow(320,240,560,240,B)+arrow(320,240,320,100,G)+arrow(320,240,320,340,T)+text(555,205,'I / Vᵣ',30,B)+text(370,120,'Vₗ',32,G)+text(370,340,'V꜀',32,T)+path('M380 240 A60 60 0 0 0 320 180',M,2)+text(430,170,'90°',29,M)+caption('Referans: akım • ideal R, L ve C')
 if k=='terminal':return circ(320,235,40,s=G)+arrow(320,190,320,105,T)+arrow(320,280,320,350,R)+text(490,145,'yukarı etki',29,T)+text(490,340,'ağırlık',29,R)+text(150,240,'v sabit',32,G)+caption('Denge: net kuvvet = 0, hız ≠ 0')
 if k=='serbestlik':return circ(180,220,36,s=G)+arrow(180,220,180,110,B)+arrow(180,220,300,220,T)+arrow(180,220,90,310,R)+text(420,145,'x: kT/2',32,B)+text(420,220,'y: kT/2',32,T)+text(420,295,'z: kT/2',32,R)+caption('Tek atomlu klasik ideal gaz → 3kT/2')
 if k=='malus2':return rect(265,120,115,205,c='#173846',s=T)+arrow(50,220,235,220,B)+arrow(405,220,590,220,B)+line(130,140,130,300,G,7)+line(465,160,535,280,G,7)+text(320,105,'etkin madde',28,T)+text(515,330,'dönen düzlem',27,G)+caption('Şiddet azalmasından farklı bir yönelim etkisi')
 if k=='cift-kirik':return rect(230,125,185,200,c='#163947',s=T)+arrow(40,220,225,220,G)+arrow(240,220,590,220,B)+arrow(240,220,570,135,T)+text(510,100,'bileşen 1',27,T)+text(520,280,'bileşen 2',27,B)+caption('Uygun kristal ve yön • temsili ışın yolları')
 if k=='deri':
  s=circ(250,220,125,c='#24444c',s=G, w=5)
  for r,col in[(100,'#2e6267'),(76,'#20494f'),(50,'#15333e'),(24,P)]:s+=circ(250,220,r,c=col,s=col)
  return s+text(505,180,'yüzeyde',29,G)+text(505,222,'daha yoğun',29,G)+arrow(440,260,350,260)+caption('Yüksek frekansta kesit • nicel ölçek değil')
 if k=='yer-degistirme':return line(265,125,265,325,B,10)+line(375,125,375,325,B,10)+line(50,225,255,225,M,5)+line(385,225,590,225,M,5)+arrow(85,225,200,225,G)+arrow(425,225,550,225,G)+''.join(arrow(285,y,355,y,T)for y in[160,225,290])+text(320,110,'değişen E',28,T)+caption('Aralıkta iletim yükü değil, alan değişimi')
 raise ValueError(k)

def chemistry(k):
 if k=='faz-kurali':return text(320,145,'F = C − P + 2',43,G)+text(320,230,'C: bileşen     P: faz',31,B)+line(80,270,560,270,M,2)+text(320,325,'Sabit basınç: F = C − P + 1',30,T)+caption('Bağımsız değişken sayısı • denge koşulu')
 if k=='eutek':return axes()+poly([(100,130),(330,270),(540,150)],B,5)+line(100,270,550,270,G,3)+text(330,245,'E',32,G)+text(320,140,'sıvı',31,B)+text(320,310,'α + β',31,T)+caption('Ötektik noktada L → α + β • temsili')
 if k=='lewis-cift':return text(170,110,'asit',28,M)+text(450,110,'baz',28,M)+box(50,140,200,'sert',B)+box(390,140,200,'sert',B)+box(50,265,200,'yumuşak',T)+box(390,265,200,'yumuşak',T)+arrow(265,170,375,170,B)+arrow(265,295,375,295,T)+caption('Nitel eğilim • bütün etkenlerin yerine geçmez')
 if k=='osmotik':return rect(70,155,500,180,s=M)+line(320,155,320,335,T,7)+''.join(circ(x,y,8,c=G,s=G)for x,y in[(115,210),(170,270),(225,220),(260,300)])+arrow(120,125,260,125,R)+text(190,100,'basınç',29,R)+arrow(230,245,410,245,B)+text(475,200,'saf su',28,B)+caption('Yeterli basınç → çözücü zardan ters yönde')
 if k=='gecis-durum':return axes()+path('M100 280 Q155 70 225 235 Q290 330 350 190 Q415 60 470 265 L545 285',B,5)+text(180,112,'TS',30,G)+text(415,115,'TS',30,G)+text(290,300,'ara ürün',29,T)+caption('Geçiş durumu: tepe • ara ürün: yerel çukur')
 if k=='kompleks-iyon':
  s=node(280,225,'M',G,38)
  for x,y in[(140,120),(420,120),(140,325),(420,325),(100,225),(460,225)]:s+=line(280,225,x,y,B)+circ(x,y,17,s=T)
  return s+text(555,225,'6 bağ',28,B)+caption('Bağ sayısı 6 olabilir; yükseltgenme ayrı hesap')
 if k=='jahn-teller':return node(320,220,'M',G,32)+''.join(line(320,220,x,y,B)+circ(x,y,17,s=T)for x,y in[(180,200),(460,240),(230,265),(410,175),(320,100),(320,340)])+text(490,110,'uzayan',28,G)+text(490,150,'eksen',28,G)+caption('Örnek: eksensel uzama • tek olası biçim değil')
 if k=='kinetik-kontrol':return axes()+path('M100 260 Q180 120 260 260 L520 280',B,5)+path('M100 260 Q230 10 340 260 L520 330',G,5)+text(460,240,'hızlı yol',27,B)+text(465,350,'kararlı ürün',26,G)+caption('Düşük engel ile düşük ürün enerjisi ayrı')
 if k=='yalanci-bir':return text(320,135,'v = k[A][B]',40,B)+text(320,210,'[B] ≈ sabit (çok fazla)',31,T)+arrow(320,235,320,275,G)+text(320,325,'v ≈ k′[A]',40,G)+caption('k′ = k[B] • tek değişen derişimi izlemek')
 raise ValueError(k)

def biology(k):
 if k=='epistasis':return box(45,160,140,'öncül',B)+arrow(200,190,255,190)+box(270,160,140,'ara ürün',T)+arrow(425,190,480,190)+box(495,160,115,'renk',G)+text(225,135,'gen A',28,B)+text(455,135,'gen B',28,T)+line(220,215,220,285,R,5)+text(320,335,'İlk basamak durursa son renk oluşmayabilir.',27)+caption('Farklı genler arasındaki maskeleme • temsilî yol')
 if k=='okazaki':return arrow(70,145,565,145,B)+text(80,112,'5′',28,B)+text(560,112,'3′',28,B)+''.join(arrow(x+115,265,x,265,T)+rect(x,290,115,10,c=T,s=T,rx=1)for x in[80,260,440])+text(320,225,'parçalar: 5′ → 3′ sentez',29,T)+caption('Parça birleşimi → işleme ve ligaz adımı')
 if k=='karyotip':
  s=''
  for i in range(8):
   x=105+(i%4)*145;y=145+(i//4)*110;h=65-i*4
   for dx in[-14,14]:s+=line(x+dx,y,x+dx,y+h,B,10)+line(x+dx,y+h/2-3,x+dx,y+h/2+3,P,11)
   s+=text(x,y+95,i+1,26,M)
  return s+caption('Temsili çift düzeni • insanın tam karyotipi değil')
 if k=='gameto':return box(35,115,205,'sporofit 2n',B)+arrow(255,145,375,145,G)+box(390,115,205,'spor n',T)+text(320,110,'mayoz',26,G)+arrow(490,190,490,255,T)+box(365,270,240,'gametofit n',T)+arrow(350,300,235,300,G)+box(35,270,190,'gamet n',G)+text(280,345,'mitoz',26,T)+arrow(95,255,95,190,B)+text(95,222,'döllenme',24,B)+caption('Döllenmeyle 2n evresine dönüş • şematik döngü')
 if k=='apomorf':return poly([(90,330),(180,245),(300,245),(400,150),(545,150)],B)+poly([(180,245),(180,125)],B)+poly([(300,245),(440,320)],B)+text(180,100,'dış grup',27,M)+text(530,115,'grup A',27,B)+text(475,355,'grup B',27,B)+circ(260,245,12,c=G,s=G)+text(320,205,'yeni özellik',28,G)+caption('A ve B ortak türemiş karakteri paylaşır.')
 if k=='hox':return ''.join(rect(80+i*80,160,73,110,c=[P,'#173743','#204a52','#2a5b60','#366968','#437a70'][i],s=B)for i in range(6))+text(95,125,'baş',30,B)+text(520,125,'kuyruk',30,T)+''.join(line(100+i*80,290,100+i*80,330,G,6)for i in range(6))+caption('Bölgesel kimlik düzenlemesi • temsili eksen')
 if k=='endosimbiyoz':return circ(440,220,125,s=B)+circ(440,220,70,s=T)+ellipse(440,220,38,23,c='#225f52',s=G)+circ(130,220,64,s=T)+ellipse(130,220,36,22,c='#225f52',s=G)+arrow(215,220,300,220,G)+text(130,115,'ökaryot alg',28,T)+text(440,350,'alg içeren ökaryot',29,B)+caption('İkincil endosimbiyoz: bakteri yerine ökaryot alımı')
 raise ValueError(k)

def medicine(k):
 if k=='afferent':return rect(275,115,115,205,c='#223d4b',s=M)+arrow(75,150,275,150,B)+arrow(390,285,575,285,G)+text(160,115,'duyu',29,B)+text(480,335,'motor',29,G)+text(335,215,'omurilik',26)+caption('Dorsal kök: giriş • ventral kök: çıkış')
 if k=='portal':
  s=''
  for x in[120,455]:
   for i in range(4):s+=path(f'M{x-50} 230 Q{x} {130+i*40} {x+50} 230',B,3)
  return s+arrow(185,230,390,230,G)+arrow(520,230,590,230,T)+text(125,120,'ilk kılcal ağ',26,B)+text(455,120,'sinüzoidler',26,B)+text(290,190,'portal ven',28,G)+text(455,325,'karaciğer',30,T)+caption('İki kılcal ağ ardışık • sonraki çıkış: hepatik ven')
 if k=='osteon':
  s=''.join(circ(260,220,r,c='none',s=B if r%40 else T)for r in[120,100,80,60,40])+circ(260,220,22,c=R,s=G)
  return s+text(510,155,'lameller',29,B)+arrow(450,180,350,190,B)+text(510,290,'kanal',29,G)+arrow(445,270,285,225,G)+caption('Merkez çevresinde katmanlar • mikroskobik kesit')
 if k=='iso':return line(100,145,100,315,M,8)+line(540,145,540,315,M,8)+ellipse(320,225,150,50,c='#27464a',s=T)+line(100,225,170,225,G,8)+line(470,225,540,225,G,8)+arrow(180,130,460,130,B)+text(320,110,'uzunluk sabit',30,B)+arrow(180,225,115,225,G)+arrow(460,225,525,225,G)+caption('Dış hareket yokken gerilim üretilebilir.')
 if k=='csf':return ellipse(270,210,180,110,c='none',s=M)+path('M190 180 Q280 115 360 190 Q270 200 220 240',B,6)+arrow(230,190,320,190,T)+arrow(330,235,330,300,T)+arrow(365,295,425,250,T)+text(275,120,'ventriküller',28,B)+text(465,335,'geri emilim',26,T)+caption('Sıvı yolu • sinir iletimi çizimi değil')
 if k=='otolith':return rect(100,245,440,65,c='#233b48',s=M)+''.join(line(x,245,x+20,175,T,5)+circ(x+20,160,10,c=G,s=G)for x in[150,230,310,390,470])+line(145,165,530,140,G,6)+arrow(170,115,500,115,B)+text(320,345,'hareket eden otolitli tabaka',29,G)+caption('Doğrusal ivme / yerçekimi • büyütülmüş şema')
 if k=='bloodbrain':return rect(70,135,500,85,s=B)+''.join(rect(100+i*80,230,75,45,c='#214450',s=T,rx=2)for i in range(6))+arrow(170,170,170,320,T)+line(410,185,410,290,R,4)+line(390,285,430,285,R,5)+text(320,115,'kılcal damar içi',29,B)+text(320,355,'seçici geçiş • sinir dokusu',28)+caption('Sıkı bağlantılar • her maddeye kapalı duvar değil')
 if k=='silli-epitel':return ''.join(rect(75+i*65,220,60,90,c=P,s=B)+path(f'M{85+i*65} 215 q-20 -25 0 -55 M{110+i*65} 215 q-20 -25 0 -55',T,4)for i in range(8))+arrow(95,115,540,115,G)+text(320,350,'siller → yüzeyde taşıma',31,T)+caption('Mikrovillusun emilim yüzeyiyle aynı görev değil')
 raise ValueError(k)

DISPATCH={'ma':maths,'fi':physics,'ki':chemistry,'bi':biology,'ti':medicine}
for part in ['space_geo','mind_art','culture_tech']:
 exec(compile((Path(__file__).parent/('feed-art-v102-'+part+'.py')).read_text(encoding='utf-8'),part,'exec'))
def build():
 cards=json.loads((ROOT/'content-v102-authored.json').read_text(encoding='utf-8'));out=ROOT/'assets/lessons-v102';out.mkdir(exist_ok=True,parents=True)
 for c in cards:
  pre,k=c['slug'].split('-',1);drawing=DISPATCH[pre](k)
  svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 410" role="img" aria-labelledby="title desc"><title id="title">{esc(c["concept"])}</title><desc id="desc">{esc(c["learningObjective"])} {esc(c["media"]["context"])}</desc><rect width="640" height="410" fill="#071115"/><g font-family="system-ui,sans-serif">{wrap(320,36,c["concept"],width=38,z=28,c=G)}{drawing}</g></svg>\n'
  p=out/(c['slug']+'.svg');p.write_text(svg,encoding='utf-8',newline='\n');f=p.relative_to(ROOT).as_posix()
  meta=dict(key='v102-'+c['slug'],file=f,title=c['title'],author='DersKaydır · özgün kod çizimi',provider='DersKaydır Stüdyo',source=f,license='LicenseRef-KonuPik-Original',licenseUrl='ORIGINAL-DIAGRAMS-V102.html',checkedAt='2026-10-30',addedAt='2026-10-30',kind='original-diagram',credit='DersKaydır Stüdyo · özgün SVG',usageTerms='Bu uygulama için bağımsız SVG koduyla çizildi; uygulamada kullanma, barındırma, dağıtma ve düzenleme amacıyla teslim edilir. Üçüncü taraf Creative Commons lisansı beyanı değildir.',changes='Dış görsel veya kaynak şekli kopyalanmadı. Harici font, logo, maskot, AI görseli kullanılmadı.',context=c['media']['context'],composition=c['media']['composition'],compositionFamily=c['media']['compositionFamily'],informationSource=c['source'],sha256=hashlib.sha256(p.read_bytes()).hexdigest(),provenance=dict(method='independent-svg-code',generator='tools/build-feed-art-v102.py',drawingFunction=DISPATCH[pre].__name__+':'+k,externalMedia=False,aiImageGeneration=False))
  (ROOT/(f+'.json')).write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
 print(json.dumps({'drawings':len(cards),'uniqueHashes':len({hashlib.sha256(p.read_bytes()).hexdigest()for p in out.glob('*.svg')})}))
if __name__=='__main__':build()
