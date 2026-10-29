"""150 independent topic drawings. Original code; no external image or font.

The dispatcher has no generic diagram fallback. Shared primitives implement
lines and labels only; teaching geometry is authored separately for each topic.
"""
from pathlib import Path
import json, math, html, hashlib, textwrap
ROOT=Path(__file__).resolve().parents[1]
G='#ffd166'; B='#5bd2ff'; T='#49dec7'; R='#ff9386'; W='#edf6ff'; M='#b9d4e9'; P='#102237'
esc=lambda s:html.escape(str(s),quote=True)
def text(x,y,s,z=28,c=W,anchor='middle'):
 return f'<text x="{x}" y="{y}" font-size="{z}" fill="{c}" text-anchor="{anchor}" font-weight="600">{esc(s)}</text>'
def line(x,y,u,v,c=B,w=4,dash=''):
 return f'<line x1="{x}" y1="{y}" x2="{u}" y2="{v}" stroke="{c}" stroke-width="{w}"'+(f' stroke-dasharray="{dash}"' if dash else '')+'/>'
def path(d,c=B,w=4,fill='none'):
 return f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="{fill}" stroke-linecap="round" stroke-linejoin="round"/>'
def rect(x,y,w,h,c=P,s=B,rx=10):
 return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{c}" stroke="{s}" stroke-width="3"/>'
def circ(x,y,r,c=P,s=B,w=3):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke="{s}" stroke-width="{w}"/>'
def ellipse(x,y,rx,ry,c=P,s=B):return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}" stroke="{s}" stroke-width="3"/>'
def arrow(x,y,u,v,c=G):
 a=math.atan2(v-y,u-x)
 return line(x,y,u,v,c)+path(f'M{u-12*math.cos(a-.5)} {v-12*math.sin(a-.5)} L{u} {v} L{u-12*math.cos(a+.5)} {v-12*math.sin(a+.5)}',c)
def box(x,y,w,s,c=B,h=58):return rect(x,y,w,h,s=c)+text(x+w/2,y+h/2+10,s,28,c)
def caption(s):return text(320,398,s,26,T)
def axes(x=90,y=320,w=460,h=205):return arrow(x,y,x+w,y,M)+arrow(x,y,x,y-h,M)
def poly(points,c=B,w=4,fill='none'):
 return path('M'+' L'.join(f'{x},{y}' for x,y in points),c,w,fill)
def node(x,y,s,c=B,r=24):return circ(x,y,r,s=c)+text(x,y+10,s,28,c)
def wrap(x,y,s,width=33,z=28,c=W):
 return ''.join(text(x,y+i*(z+7),v,z,c)for i,v in enumerate(textwrap.wrap(s,width=width,break_long_words=False)))

def turkish(k,d):
 if k in ['benzesme','ile']:
  return ''.join(box(32,125+i*105,205,a+' + '+b)+arrow(254,154+i*105,330,154+i*105)+box(355,125+i*105,250,v,G)for i,(a,b,v)in enumerate(d))
 if k=='dusme':return box(50,140,220,'bo-yun')+arrow(290,170,350,170)+box(375,140,220,'boy-nu',G)+text(320,263,'u düşer; bir hece azalır.',30,G)+caption('“içeride”: aynı kısaltma yapılmaz.')
 if k=='tureme':
  return text(155,137,'his',42)+text(470,137,'his-si',42,G)+text(155,280,'af',42)+text(470,280,'af-fetmek',38,T)+arrow(235,125,350,125)+arrow(235,268,350,268,T)+line(430,151,510,151,G,5)+line(414,295,472,295,T,5)
 if k=='kucuk-uyum':
  return box(40,160,180,'düz',B)+box(40,270,180,'yuvarlak',G)+arrow(235,190,340,150,B)+arrow(235,300,340,260,G)+text(480,160,'a · e · ı · i',36,B)+text(480,270,'u · ü / a · e',34,G)+caption('Yuvarlaktan sonra dar yuvarlak / geniş düz')
 if k=='ki':return rect(35,115,570,95,s=B)+text(320,151,'Biliyorum | ki | gelecek',32,B)+text(320,189,'bağlaç → ayrı',27)+rect(35,235,570,95,s=G)+text(320,273,'masa-da-ki | kalem',32,G)+text(320,313,'ek → bitişik',27)
 if k=='ikileme':return ''.join(text(170,140+i*88,a,34,B)+line(280,120+i*88,350,120+i*88,M,2)+text(470,140+i*88,b,34,G)for i,(a,b)in enumerate(d))
 if k=='ulestirme':
  s=''
  for i in range(3):
   x=55+i*195;s+=rect(x,140,140,155,s=B)+text(x+70,328,'dörder',28,G)
   for j in range(4):s+=rect(x+22+j*26,165,10,95,c=G,s=G,rx=2)
  return s+caption('4’er değil → dörder')
 if k=='yon':return arrow(110,280,110,140)+text(110,123,'K',30,G)+text(365,185,'Ankara’nın kuzeyi',29)+text(365,280,'Kuzey Avrupa',34,G)+line(220,215,590,215,M,2)
 if k=='duzeltme':return text(170,182,'hala',54,B)+text(470,182,'hâlâ',54,G)+text(170,270,'akrabalık',31)+text(470,270,'henüz',31)+line(320,125,320,310,M,2)
 raise ValueError(k)

def maths(k,d):
 if k=='oklid':
  return ''.join(text(100,128+i*44,i+1,26,B)+text(350,128+i*44,f'{a} = {a//b}×{b} + {r}',30,G if r==0 else W)for i,(a,b,r)in enumerate(d))+caption('Son sıfır olmayan kalan: 1')
 if k=='crt':
  s=''
  for y,nums,col in [(175,d[0],B),(285,d[1],T)]:
   s+=line(60,y,590,y,col)
   for n in nums:
    x=70+n*18;s+=circ(x,y,8,G if n==17 else P,G if n==17 else col)+text(x,y-25,n,25,col)
  return s+text(320,115,'x ≡ 1 (4)   /   x ≡ 3 (7)',29)+caption('Ortak: 17 → 45 → 73 … (+28)')
 if k=='bezout':return ''.join(text(320,126+i*46,v,31,G if i==4 else W)for i,v in enumerate(d))
 if k=='pascal':
  s=''
  for n in range(5,7):
   for j in range(n+1):s+=text(320+(j-n/2)*78,155+(n-5)*100,math.comb(n,j),33,G if n==6 and j in[2,4]else B)
  return s+path('M242 278 Q320 330 398 278',G)+caption('C(6,2) = C(6,4) = 15')
 if k=='cantor':
  s=''
  for i,row in enumerate(d):
   s+=text(105,124+i*44,f'{i+1}.',25,M)
   for j,v in enumerate(row):
    x=220+j*66;y=124+i*44
    if i==j:s+=rect(x-22,y-29,44,40,s=G,rx=3)
    s+=text(x,y,v,29,G if i==j else B)
  return s+caption('Köşegeni tersle: 1 0 0 1 1 …')
 if k=='hilbert':
  s=''
  for i in range(5):
   x=65+i*110;s+=rect(x,125,75,65,s=B)+text(x+37,169,i+1,32,B)+arrow(x+37,200,x+70,240)+rect(x+25,250,75,65,s=T)+text(x+62,293,i+2,32,T)
  return s+caption('n → n+1   /   oda 1 boşalır')
 if k=='parite':
  s=''.join(node(130+i*125,155,n,G)for i,n in enumerate(d))
  for x,u,depth,col in [(130,380,230,B),(255,380,270,T),(255,505,310,R)]:s+=path(f'M{x} 188 Q{(x+u)/2} {depth} {u} 188',col,4)
  return s+text(165,330,'3 ters çift',30,G)+text(470,365,'tek parite',28,T)
 if k=='bipartit':
  s=''
  for cx,n in[(170,3),(470,4)]:
   pts=[(cx+95*math.cos(-math.pi/2+i*2*math.pi/n),225+95*math.sin(-math.pi/2+i*2*math.pi/n))for i in range(n)]
   for i,(x,y)in enumerate(pts):s+=line(x,y,*pts[(i+1)%n],R if n==3 and i==2 else M)+circ(x,y,17,B if i%2==0 else G,B if i%2==0 else G)
  return s+text(170,365,'tek çevrim: engel',26,R)+text(470,365,'iki renk yeter',26,T)
 if k=='agac':
  pts={'A':(190,160),'B':(85,280),'C':(370,205),'D':(330,315),'E':(530,275)}
  return ''.join(line(*pts[a],*pts[b],M)for a,b in d)+''.join(node(x,y,n)for n,(x,y)in pts.items())+caption('5 düğüm • 4 kenar • çevrim yok')
 if k=='euler':return rect(180,120,280,190,s=B,rx=0)+line(180,310,460,120,G)+text(265,175,'1',35,G)+text(380,275,'2',35,G)+text(530,215,'dış: 3',27,T)+caption('4 − 5 + 3 = 2')
 raise ValueError(k)

def physics(k,d):
 if k=='rc':
  pts=[(90+i*10,320-175*(1-math.exp(-i*4/46)))for i in range(47)]
  return axes()+poly(pts,T,6)+line(90,145,550,145,M,2,'6 6')+line(205,320,205,209,G,2,'5 5')+circ(205,209,8,G,G)+text(300,215,'τ → %63,2',30,G)+text(450,353,'t / RC',26)+text(115,120,'V / Vson',25,M)
 if k=='ozinduksiyon':return axes()+line(100,195,290,195,B,5)+line(370,300,540,155,G,5)+text(190,253,'sabit I',28,B)+text(455,125,'değişen I',28,G)+caption('ε = −L · dI/dt')
 if k=='rms':
  pts=[(80+i*7,220-85*math.sin(i*2*math.pi/68))for i in range(69)]
  return line(60,220,580,220,M,2)+poly(pts,B,5)+line(70,160,560,160,G,3,'7 6')+text(470,125,'tepe: 10 V',27,B)+text(430,350,'etkin: 7,07 V',29,G)+caption('Sinüzoidal örnek • I²R ısınması sıfır değil')
 if k=='faraday':
  s=rect(220,130,200,190,c='#19394b',s=T,rx=35)+rect(250,160,140,130,c='#071115',s=T,rx=20)+text(320,219,'E = 0',29,T)
  for y in[160,220,280]:s+=arrow(40,y,185,y,B)+arrow(450,y,600,y,B)
  return s+text(320,265,'yük yok',26)+caption('Kapalı iletken • elektrostatik denge')
 if k=='malus':
  s=''
  for i,angle in enumerate(d):
   x=95+i*150;h=150*math.cos(math.radians(angle))**2;s+=rect(x-35,155,70,150,c=P,s=M,rx=0)+rect(x-35,305-h,70,max(h,.1),c=T,s=T,rx=0)+text(x,345,str(angle)+'°',27)
  return s+text(320,105,'I / I₀ = cos²θ',32,G)
 if k=='rayleigh':return rect(90,125,140,190,c=B,s=B)+rect(365,255,140,60,c=G,s=G)+text(160,355,'450 nm',28,B)+text(435,355,'600 nm',28,G)+text(440,155,'∝ 1/λ⁴',35,T)+text(440,200,'göreli saçılma',26)+text(440,238,'oran ≈ 3,16',26)
 if k=='brewster':return line(55,230,590,230,M)+line(320,105,320,345,M,2,'5 5')+arrow(170,130,320,230,G)+arrow(320,230,470,130,B)+arrow(320,230,410,365,T)+path('M320 170 A60 60 0 0 0 270 197',G,3)+text(280,155,'θB',29,G)+text(475,310,'90°',29,T)+caption('Normal referans alınır.')
 if k=='seebeck':return path('M145 165 H510 V195 M510 255 V285 H145',B,6)+path('M145 165 V285',R,6)+circ(145,165,9,G,G)+circ(145,285,9,T,T)+circ(510,225,28,s=G)+text(510,235,'V',29,G)+text(175,127,'sıcak',28,G)+text(170,340,'referans',28,T)+text(330,215,'A / B çifti',29)+text(330,262,'ΔV ölçülür',29,G)
 if k=='hall':return rect(135,155,370,135,s=B,rx=0)+arrow(170,223,460,223,G)+text(320,135,'I',29,G)+circ(320,155,7,T,T)+circ(320,290,7,T,T)+line(540,155,540,290,T)+line(510,155,540,155,T)+line(510,290,540,290,T)+text(320,335,'B: sayfaya doğru ×',28)+text(580,230,'V',32,T)+text(320,385,'İşaret, taşıyıcı ve alan yönüne bağlıdır.',24)
 if k=='islama':return line(40,300,600,300,M)+path('M60 300 A186.69 186.69 0 0 1 300 300 Z',B,4,P)+path('M400 300 A69.17 69.17 0 1 1 530 300 Z',G,4,P)+path('M60 300 L125 246',T)+path('M400 300 L382.9 253.0',T)+text(180,292,'40°',26,B)+text(474,273,'110°',28,G)+caption('Temas açısı sıvı içinden ölçülür.')
 raise ValueError(k)

def chemistry(k,d):
 if k=='kristal-alan':
  s=arrow(85,320,85,110,M)+text(115,105,'E',27,M)
  for x in[300,430]:s+=line(x,155,x+60,155,G,6)
  for x in[245,360,475]:s+=line(x,275,x+60,275,B,6)
  return s+arrow(180,267,180,162,T)+text(145,223,'Δ',30,T)+text(385,127,'2 üst orbital',28,G)+text(385,325,'3 alt orbital',28,B)+caption('Oktahedral alan • temsili enerji ayrımı')
 if k=='selat':return circ(320,225,43,s=G)+text(320,236,'M',36,G)+line(285,196,205,150,T)+line(285,253,205,300,T)+node(180,135,'N',T)+node(180,315,'N',T)+path('M150 135 C70 175 70 275 150 315',B,6)+text(475,216,'aynı ligand',29,B)+text(475,260,'iki bağlanma',27)+caption('Tek ligand → iki koordinasyon noktası')
 if k=='capraz-bag':
  s=''
  for y in[160,285]:s+=path(f'M50 {y} q40 -40 80 0 t80 0 t80 0 t80 0 t80 0 t80 0',B,6)
  for x in[130,290,450]:s+=line(x,160,x,285,G,8)
  return s+text(320,115,'polimer zincirleri',30,B)+caption('Zincirler arası bağ → ağ yapısı')
 if k=='cam-gecis':return axes()+poly([(100,290),(295,250),(540,125)],B,6)+line(295,320,295,250,G,3,'5 6')+text(295,353,'Tg',30,G)+text(445,275,'camsı → daha esnek',26)+text(490,353,'T →',27)+text(155,110,'hacim',26)+caption('Şematik özellik değişimi; erime değil')
 if k=='beer':return rect(215,130,210,180,c=P,s=T,rx=0)+arrow(45,210,200,210,G)+arrow(435,210,590,210,B)+text(110,175,'I₀',35,G)+text(515,175,'I',35,B)+line(215,330,425,330,M)+text(320,360,'ℓ',30,T)+text(320,225,'c',42,T)+caption('A = log₁₀(I₀/I) = εℓc')
 if k=='izoelektrik':
  s=ellipse(320,220,125,90,s=T)
  for x,y,v in[(260,190,'+'),(375,240,'−'),(275,260,'−'),(365,175,'+')]:s+=text(x,y,v,35,G if v=='+'else B)
  return s+text(320,120,'pH = pI',34,G)+text(510,230,'net: 0',31,T)+caption('Yerel yükler kaybolmak zorunda değil.')
 if k=='tautomer':return text(165,175,'O',34,B)+line(165,190,165,227,B)+line(174,190,174,227,B)+text(165,260,'C',34)+text(85,260,'CH₃',28)+text(250,260,'CH₃',28)+line(112,250,145,250,M)+line(190,250,218,250,M)+text(475,175,'OH',32,T)+line(475,187,475,228,T)+text(475,260,'C',34)+text(385,260,'CH₂',28)+text(565,260,'CH₃',28)+line(412,244,450,244,M)+line(412,253,450,253,M)+line(500,250,530,250,M)+text(320,225,'⇌',42,G)+caption('H ve çift bağın yeri değişir.')
 if k=='rezonans':return text(170,125,'R',32)+line(170,140,170,175,M)+text(470,125,'R',32)+line(470,140,470,175,M)+text(170,210,'C',38)+text(80,210,'O⁻',34,B)+text(260,210,'O',34,T)+line(110,200,145,200,B)+line(195,194,230,194,T)+line(195,205,230,205,T)+text(470,210,'C',38)+text(380,210,'O',34,T)+text(560,210,'O⁻',34,B)+line(410,194,445,194,T)+line(410,205,445,205,T)+line(495,200,530,200,B)+text(320,205,'↔',38,G)+text(170,285,'R–COO⁻',31)+text(470,285,'R–COO⁻',31)+caption('Aynı atom konumları; tek hibrit yapı')
 if k=='atom-ekonomisi':
  s=text(120,115,'giren atomlar',27)+text(475,115,'istenen ürün',27,T)
  for i in range(8):s+=circ(72+(i%4)*35,175+(i//4)*50,12,[B,G,T][i%3],[B,G,T][i%3])
  for i in range(5):s+=circ(410+(i%3)*40,170+(i//3)*40,12,[B,G,T][i%3],[B,G,T][i%3])
  for i in range(3):s+=circ(420+i*40,290,12,[B,G,T][(i+5)%3],[B,G,T][(i+5)%3])
  return s+arrow(230,205,350,205)+text(475,335,'yan ürün',28,R)+caption('Kütle payı hesaplanır; atom adedi değil.')
 if k=='superkritik':return axes()+path('M90 320 Q190 275 295 225 Q360 170 395 155',B)+path('M295 225 L260 115',B)+circ(395,155,8,G,G)+rect(405,110,135,60,c='#123b3b',s=T)+text(473,147,'SC',32,T)+text(435,220,'kritik nokta',26,G)+text(320,350,'sıcaklık →',27)+text(120,115,'P',27)+caption('Hem T hem P kritik değerin üstünde')
 raise ValueError(k)

def biology(k,d):
 if k=='splice':
  s=''
  for i in range(4):s+=box(100+i*115,125,85,i+1,B)
  for y,seq,col in[(245,[1,2,4],G),(320,[1,3,4],T)]:
   for i,v in enumerate(seq):s+=box(160+i*115,y,85,v,col,h=48)
  return s+arrow(320,195,280,230)+poly([(500,190),(555,210),(555,344)],T,3)+arrow(555,344,485,344,T)
 if k=='rnai':return path('M60 255 q35 -15 70 0 t70 0 t70 0 t70 0 t70 0 t70 0 t70 0',B,6)+text(500,290,'mRNA',30,B)+path('M180 210 h130',G,7)+line(200,215,200,250,T)+line(225,215,225,250,T)+line(250,215,250,250,T)+text(250,175,'küçük RNA',30,G)+text(320,350,'hedefleme → ifade azalabilir',29,T)
 if k=='telomer':return rect(75,185,490,65,s=B,rx=25)+rect(75,185,95,65,c=G,s=G,rx=25)+rect(470,185,95,65,c=G,s=G,rx=25)+text(320,227,'iç DNA',31,B)+text(120,145,'tekrar',27,G)+text(520,145,'tekrar',27,G)+arrow(120,165,120,190,G)+arrow(520,165,520,190,G)+caption('Uç koruması ≠ kesin bir yaşam saati')
 if k=='pcr':
  s=''
  for x,label in[(120,'ayır'),(320,'eşle'),(520,'uzat')]:s+=text(x,130,label,31,G)
  s+=line(65,185,175,185,B,5)+line(65,285,175,285,T,5)+line(265,230,375,230,B,5)+line(265,245,295,245,G,5)+line(465,230,575,230,B,5)+line(465,245,575,245,T,5)+arrow(200,220,245,220)+arrow(400,220,445,220)
  return s+path('M530 310 Q320 365 115 315',M,3)+caption('Döngü yinelenir; hedef DNA çoğalır.')
 if k=='jel':
  s=rect(140,115,370,210,s=B,rx=0)+text(90,160,'−',34,B)+text(90,315,'+',34,G)+arrow(550,150,550,310,G)
  for x,ys in[(200,[160,200,250,295]),(320,[180,250]),(440,[200,295])]:
   s+=rect(x-20,120,40,12,c=M,s=M,rx=0)
   for y in ys:s+=line(x-24,y,x+24,y,T,8)
  return s+caption('Kısa DNA → daha uzağa • temsili jel')
 if k=='yatay':return node(130,210,'A',B,36)+node(520,210,'B',T,36)+arrow(180,160,465,160,G)+text(320,140,'serbest DNA',26,G)+arrow(180,220,465,220,B)+text(320,205,'faj aracılığı',26,B)+arrow(180,290,465,290,T)+text(320,325,'hücreler arası temas',26,T)
 if k=='endospor':return ellipse(100,220,60,35,s=B)+circ(310,220,31,c='#26333b',s=G)+ellipse(520,220,60,35,s=T)+arrow(170,220,260,220)+arrow(360,220,440,220,T)+text(100,150,'1 hücre',29,B)+text(310,150,'1 spor',29,G)+text(520,150,'1 hücre',29,T)+caption('Dayanıklı durum • sayı artışı yok')
 if k=='faj':return node(100,220,'faj',B,38)+arrow(150,215,255,145,G)+arrow(150,235,255,295,T)+box(280,115,280,'litik: üretim / lizis',G)+box(280,265,280,'lizojenik: genomda',T)+path('M585 290 C620 270 620 205 585 185',M,3)+arrow(585,185,570,175,M)+text(320,365,'Lizojenik durumdan litik yola geçiş olabilir.',24)
 if k=='kilit-tasi':return node(105,220,'avcı',G,42)+node(315,220,'otçul',B,42)+node(535,220,'ot',T,36)+arrow(165,220,255,220,R)+arrow(375,220,480,220,R)+text(210,170,'baskılar',26,R)+text(425,170,'tüketir',26,R)+path('M105 280 Q320 350 535 280',G,3)+caption('Dolaylı etki • etki büyüklüğü önemlidir.')
 if k=='taklit':return rect(40,120,560,220,s=M,rx=0)+line(40,220,600,220,M,2)+text(165,165,'Bates',32,G)+text(440,165,'Müller',32,T)+text(165,210,'savunmalı model',25)+text(165,280,'savunmasız taklitçi',25)+text(440,210,'savunmalı tür',25)+text(440,280,'savunmalı tür',25)+line(315,120,315,340,M,2)
 raise ValueError(k)

def astronomy(k,d):
 if k=='lagrange':
  s=circ(230,220,160,s=M)+circ(230,220,28,G,G)+circ(390,220,13,B,B)
  for x,y,n,tx,ty in[(350,220,'L1',350,197),(445,220,'L2',445,197),(50,220,'L3',50,197),(310,81.44,'L4',410,100),(310,358.56,'L5',410,345)]:s+=circ(x,y,7,T,T)+text(tx,ty,n,26,T)
  s+=poly([(230,220),(310,81.44),(390,220),(310,358.56),(230,220)],T,2)
  return s+text(225,280,'Güneş',26,G)+text(470,280,'gezegen',26,B)+caption('Dönen referans sistemi • büyüklükler ölçekli değil')
 if k=='trojan':
  s=circ(320,220,125,s=M)+circ(320,220,24,G,G)+circ(445,220,14,B,B)
  for a in[-60,60]:
   x=320+125*math.cos(math.radians(a));y=220+125*math.sin(math.radians(a));s+=circ(x,y,10,T,T)+line(320,220,x,y,T,2)
  return s+line(320,220,445,220,B,2)+text(490,125,'L4',29,T)+text(490,330,'L5',29,T)+text(170,220,'60°',29,G)+caption('Güneş yörüngesi • ±60° çevresi')
 if k=='roche':return circ(165,225,75,c='#163749',s=B)+circ(380,225,38,s=T)+arrow(375,225,300,225,G)+arrow(395,225,430,225,G)+ellipse(525,225,65,25,s=R)+text(165,125,'merkez cisim',28,B)+text(450,325,'gelgit farkı → gerilme',27)+caption('Sınır; yoğunluk ve dayanımla değişir.')
 if k=='dart-tas':return ellipse(320,225,265,100,s=M)+circ(260,225,65,s=B)+circ(390,225,24,s=T)+arrow(400,215,455,170,G)+arrow(455,170,600,125,R)+text(260,320,'Didymos',28,B)+text(390,272,'Dimorphos',25,T)+text(320,370,'Uydudan kaçış ≠ ikili sistemden kaçış',26)
 if k=='toz':
  s=circ(80,215,28,G,G)+ellipse(310,215,70,100,c='#183344',s=M)
  for y,col in[(170,B),(220,T),(270,R)]:s+=arrow(120,y,230,y,col)+line(390,y,560,y,col,1.5 if col==B else 3 if col==T else 5,'7 9'if col==B else'')
  s+=path('M320 170 l-40 -65 m40 65 l55 -55',B,5)
  return s+text(80,125,'yıldız',26)+text(310,335,'toz bulutu',29)+text(510,125,'gelen ışık',26)+caption('Mavi daha çok eksilir → daha kırmızı')
 if k=='heliopoz':return ellipse(300,220,220,115,c=P,s=T)+circ(210,220,30,G,G)+arrow(245,220,450,220,G)+arrow(590,220,490,220,B)+text(270,165,'Güneş rüzgârı',29,G)+text(460,375,'yıldızlararası ortam',26,B)+text(150,335,'sınır: heliopoz',27,T)
 if k=='eddington':return circ(320,220,55,c=P,s=G)+text(320,232,'yıldız',29,G)+arrow(245,220,115,220,B)+arrow(395,220,525,220,B)+arrow(125,290,240,253,T)+arrow(515,290,400,253,T)+text(320,130,'ışınım dışa',30,B)+text(320,335,'kütleçekim içe',30,T)+caption('İdeal kuvvet dengesi ölçeği')
 if k=='gezegenimsi':return ellipse(320,220,225,105,s=T)+ellipse(320,220,165,77,s=B)+circ(320,220,16,G,G)+arrow(355,220,470,220,T)+arrow(285,220,170,220,T)+text(320,95,'atılmış gaz katmanı',29,T)+text(320,365,'sıcak merkez kalıntısı',29,G)
 if k=='bulut-cokme':
  s=ellipse(160,215,110,80,s=B)+ellipse(480,215,65,55,s=T)
  for i in range(14):s+=circ(90+(i*43)%140,175+(i*29)%80,3,B,B)+circ(445+(i*19)%70,180+(i*17)%70,4,T,T)
  return s+arrow(300,215,365,215)+text(160,330,'yaygın bulut',29,B)+text(480,330,'yoğun çekirdek',29,T)+caption('Kütleçekim desteği aşarsa çökme')
 if k=='kumeler':
  s=''
  for i in range(15):s+=circ(75+(i*67)%200,125+(i*43)%185,4,B,B)
  for i in range(65):
   a=i*2.399;r=85*math.sqrt(i/65);s+=circ(470+r*math.cos(a),220+r*math.sin(a),3,T,T)
  return s+text(170,350,'açık: daha seyrek',28,B)+text(470,350,'küresel: yoğun',28,T)
 raise ValueError(k)

def geography(k,d):
 if k=='jeostrofik':return line(60,150,590,150,M,3,'6 6')+line(60,290,590,290,M,3,'6 6')+arrow(320,220,320,125,G)+arrow(320,220,320,320,T)+arrow(170,220,500,220,B)+text(160,125,'alçak P',26)+text(160,335,'yüksek P',26)+text(475,197,'akış',28,B)+text(490,260,'Coriolis dengesi',25,T)+caption('Basınç gradyanı ↔ Coriolis • ideal yatay denge')
 if k=='rossby':return path('M45 220 C100 105 175 105 230 220 S365 335 415 220 S525 100 590 220',B,7)+arrow(520,180,585,210,G)+text(320,355,'geniş ölçekli kıvrımlı akış',29,T)+text(320,125,'gezegensel dalga',30,G)
 if k=='konvektif':return line(50,320,590,320,G,7)+arrow(270,295,270,160,R)+arrow(370,295,370,160,R)+ellipse(320,130,120,45,s=B)+text(130,210,'ısınan hava',26,R)+text(505,255,'yükselir',28,R)+text(320,365,'Yükselme → soğuma → yoğuşma',28,T)
 if k=='termoklin':return arrow(120,110,120,325,M)+arrow(120,110,550,110,M)+poly([(120+t*15,110+dep*.45)for dep,t in d],T,6)+text(510,145,'T →',27)+text(130,365,'derinlik ↓',27)+text(450,245,'termoklin',29,G)+line(305,175,455,210,G,2)+text(470,320,'temsili profil',26,M)
 if k=='seis':return path('M70 135 V305 H570 V135',M,6)+path('M70 175 Q320 225 570 275',B,5)+path('M70 275 Q320 225 570 175',T,5)+arrow(120,255,120,195,G)+arrow(520,195,520,255,G)+text(320,130,'iki karşıt evre',29)+caption('Kapalı / yarı kapalı havzada salınım')
 if k=='tombolo':return rect(50,110,540,220,c='#123348',s=B)+path('M50 110 H160 Q220 175 150 235 L210 330 H50 Z',T,3,P)+ellipse(465,190,65,55,s=T)+path('M150 240 Q290 255 420 210 L440 235 Q300 290 170 265 Z',G,3,G)+text(330,155,'ada',28,T)+text(340,325,'birikim bağı',29,G)+caption('Kıyı ile ada arasında biriken malzeme')
 if k=='ria':return path('M65 330 L180 220 L250 200 L310 110 M180 220 L120 130 M250 200 L380 150 M180 220 L300 300 L480 290',B,28)+path('M65 330 L180 220 L250 200 L310 110 M180 220 L120 130 M250 200 L380 150 M180 220 L300 300 L480 290',T,3)+text(490,125,'eski vadi ağı',28,T)+text(470,215,'deniz basması',28,B)+text(470,365,'temsili ria kıyısı',27)
 if k=='drumlin':
  s=arrow(80,120,555,120,G)
  for x,y in[(110,220),(275,290),(440,220)]:s+=path(f'M{x} {y} q25 -45 120 0 q-95 45 -120 0',T,3,P)
  return s+text(320,98,'buz akış doğrultusu',28,G)+caption('Uzamış buzul birikim sırtları • plan')
 if k=='izostazi':return rect(70,135,195,85,c=B,s=B,rx=0)+path('M50 240 Q170 300 290 240',M,7)+path('M355 240 Q470 220 590 240',T,7)+arrow(170,125,170,240,G)+arrow(470,310,470,240,T)+text(170,345,'yük altında',28,B)+text(470,345,'yük kalkınca',28,T)+text(470,125,'yavaş toparlanma',27,T)
 if k=='seki':return path('M40 130 H155 V200 H250 V295 H390 V200 H485 V130 H600',M,7)+path('M250 295 Q320 335 390 295',B,8)+text(115,115,'eski seki',28,G)+text(520,115,'eski seki',28,G)+text(320,365,'güncel akarsu daha aşağıda',29,T)+line(155,200,250,200,G,5)+line(390,200,485,200,G,5)
 raise ValueError(k)

def psychology(k,d):
 if k=='karanlik':return axes()+path('M100 135 Q140 235 230 240 H540',B,5)+path('M100 125 C250 130 270 200 300 235 S420 300 540 300',G,5)+text(390,215,'koni',29,B)+text(465,285,'çubuk',29,G)+text(440,350,'karanlıkta süre →',26)+text(170,105,'eşik',26,M)+caption('Eşik düşer • eğriler temsili')
 if k=='binokuler':return ellipse(170,290,55,25,s=B)+circ(170,290,13,B,B)+ellipse(470,290,55,25,s=T)+circ(470,290,13,T,T)+node(320,140,'nesne',G,42)+line(170,285,320,180,B)+line(470,285,320,180,T)+text(320,350,'ayrı bakışlar',28)+caption('İki gözde küçük görüntü farkı → derinlik ipucu')
 if k=='gorunur-hareket':
  s=''
  for i,x in enumerate([110,320,530]):s+=rect(x-70,140,140,160,s=M,rx=0)+circ(x-35+i*35,220,15,B,B)+text(x,335,f't{i+1}',29,G)
  return s+text(320,120,'ardışık durağan görüntüler',28)+caption('Uygun sunumda hareket algılanabilir.')
 if k=='cift-surec':return arrow(60,180,560,180,B)+text(320,150,'hızlı / otomatik yanıt',30,B)+rect(180,235,280,80,s=G)+text(320,270,'çalışma belleği',29,G)+text(320,303,'üzerinden denetim',25)+arrow(320,235,320,195,G)+caption('İki anatomik kutu değil; işlem özellikleri')
 if k=='islevsel-sabitlik':return path('M100 170 q-30 -55 -60 0 v110 q0 50 45 25 l55 -100 q20 -40 -10 -50 q-25 -10 -40 25 l-30 55',B,6)+arrow(180,220,270,220)+rect(355,140,180,140,s=M,rx=0)+path('M440 160 q-30 -55 -60 0 v110 q0 50 45 25 l55 -100',G,5)+text(135,330,'yalnız tutturma?',27,B)+text(445,330,'başka kullanım?',27,G)
 if k=='zihinsel-kurulum':return poly([(65,145),(180,145),(180,270),(300,270),(300,145),(420,145),(420,270),(560,270)],B,7)+arrow(65,320,560,320,T)+text(320,115,'alışılmış uzun yöntem',29,B)+text(320,365,'yeni görevde kısa yol mümkün mü?',28,T)
 if k=='gizil':return rect(65,125,285,205,s=B,rx=0)+path('M210 125 V205 M210 255 V330 M210 265 H350',M,7)+poly([(95,155),(95,230),(300,230)],G,4)+circ(300,230,7,G,G)+arrow(370,220,445,220)+box(460,190,135,'kullanım',T)+caption('Bilgi öğrenilmiş olabilir; performans sonra çıkar.')
 if k=='sekillendirme':
  s=path('M65 320 H190 V265 H315 V210 H440 V155 H565',M,5)
  for x,y,n in[(130,305,1),(255,250,2),(380,195,3),(510,140,4)]:s+=circ(x,y-30,12,G,G)+text(x,y-55,n,28,G)
  return s+caption('Ölçüt, hedef davranışa doğru yaklaşır.')
 if k=='ikinci-derece':return box(40,120,210,'eski ipucu',B)+arrow(270,150,350,150)+box(375,120,225,'tepki',G)+box(40,265,210,'yeni ipucu',T)+arrow(270,295,350,295,T)+box(375,265,225,'eskiyle eşle',B)+text(320,365,'Sonra yeni ipucu da tepkiyi çağırabilir.',25)
 if k=='yeniden-ogrenme':return line(90,320,560,320,M)+rect(140,130,115,190,c=B,s=B,rx=0)+rect(385,244,115,76,c=T,s=T,rx=0)+text(197,115,'10',31,B)+text(442,230,'4',31,T)+text(197,358,'ilk öğrenme',26)+text(442,358,'yeniden',26)+text(320,390,'Varsayımsal deneme sayıları',24,M)
 raise ValueError(k)

def philosophy(k,d):
 if k=='tumeller':return rect(55,140,95,95,c=R,s=R)+circ(320,187,48,c=R,s=R)+path('M490 235 L540 140 L590 235 Z',R,3,R)+path('M105 255 V290 H540 V255',G,3)+text(320,345,'Ortak “kırmızılık” nasıl var?',30,G)
 if k=='ozdeslik':return text(180,150,'a = b',43,G)+arrow(300,140,390,140)+text(490,150,'aynı özellikler',28,T)+text(180,280,'benzer gözlem',28,B)+text(320,282,'⇏',40,R)+text(480,280,'zorunlu özdeşlik',27,R)+caption('Özdeşlik ilkesi ile tartışmalı tersi ayrı')
 if k=='ozsel':return rect(45,125,250,190,s=B)+rect(345,125,250,190,s=G)+text(170,170,'rastlantısal',30,B)+text(470,170,'özsel',30,G)+text(170,230,'farklı olabilir',27)+text(470,230,'var oldukça',27)+text(470,270,'zorunlu',29,G)+caption('“Önemli” veya “hep aynı kalmış” demek değil')
 if k=='modal':
  s=''
  for i,(v,col)in enumerate([('D',T),('Y',R),('D',T)]):s+=circ(125+i*195,210,65,s=col)+text(125+i*195,222,v,42,col)+text(125+i*195,318,'dünya '+str(i+1),27)
  return s+caption('Bazı mümkün dünyalarda doğru: olumsal')
 if k=='islevselcilik':return text(90,150,'girdi',29,B)+arrow(90,175,200,220,B)+rect(225,160,205,145,s=G)+text(327,205,'nedensel rol',28,G)+text(327,254,'diğer durumlar',25)+arrow(450,220,560,220,T)+text(535,295,'davranış',29,T)
 if k=='qualia':return circ(180,215,65,c=R,s=R)+path('M360 215 Q460 125 565 215 Q460 305 360 215',B,4)+circ(465,215,27,c=P,s=B)+text(180,325,'uyaran',29,R)+text(465,325,'deneyimin niteliği',28,T)+text(320,125,'“Nasıl hissettiriyor?”',32,G)
 if k=='cin-odasi':return rect(190,120,260,210,s=B,rx=0)+text(320,170,'KURAL KİTABI',28,G)+text(320,228,'sembol işlemleri',28)+rect(210,270,220,25,s=M,rx=0)+arrow(45,220,170,220,T)+arrow(470,220,595,220,T)+text(90,175,'girdi',26,T)+text(545,175,'çıktı',26,T)+caption('Sözdizim → anlam? Tartışılan argüman')
 if k=='mary':return rect(35,130,245,180,s=M)+text(157,175,'fiziksel bilgi',28)+text(157,220,'siyah / beyaz',27,M)+arrow(300,220,365,220,G)+circ(485,220,75,c=R,s=R)+text(485,228,'deneyim',29,P)+caption('Yeni olgu mu, yeti mi, tanışıklık mı?')
 if k=='rawls':return rect(230,115,180,220,c='#1b3545',s=B,rx=0)+text(320,157,'PEÇE',32,G)+text(320,210,'kişisel',28)+text(320,253,'konum gizli',28)+text(110,145,'seçim',28,T)+text(530,145,'ilkeler',28,T)+arrow(65,230,210,230,T)+arrow(430,230,580,230,T)+caption('Genel toplum bilgisi bütünüyle silinmez.')
 if k=='taniklik':return node(100,220,'A',B,40)+node(320,160,'iddia',G,42)+node(540,220,'B',T,40)+arrow(150,210,270,170,B)+arrow(370,170,490,210,T)+text(320,285,'güvenilirlik / karşı kanıt',29)+caption('Söylenmiş olması tek başına yeter mi?')
 raise ValueError(k)

def art(k,d):
 if k=='chine':return rect(90,280,460,30,s=B,rx=0)+rect(170,225,300,22,s=G,rx=0)+rect(140,135,360,55,s=T,rx=0)+arrow(320,195,320,218)+text(320,120,'baskı kalıbı',29,T)+text(320,348,'ince kâğıt + taşıyıcı',29,G)+text(95,251,'↓',30,G)+text(545,251,'↓',30,G)
 if k=='gum':
  s=text(320,100,'ışıkla sertleşme',32,G)
  for i,(h,lab)in enumerate([(25,'az'),(65,'orta'),(105,'çok')]):
   x=75+i*195;s+=rect(x,280-h,100,h,c=[B,T,G][i],s=[B,T,G][i],rx=0)+arrow(x+50,130,x+50,160,G)+text(x+50,330,lab,28)
  return s+caption('Pigmentli zamk katmanı • temsili')
 if k=='engobe':return path('M125 135 Q130 305 320 320 Q510 305 515 135',B,22)+path('M125 135 Q130 305 320 320 Q510 305 515 135',G,7)+text(320,220,'seramik gövde',30,B)+arrow(570,245,470,285,G)+text(500,135,'astar',29,G)+caption('Engobe: gövde üzerindeki ince kil tabakası')
 if k=='kintsugi':return path('M120 145 Q135 320 320 330 Q505 320 520 145 Z',B,5,P)+path('M310 147 L285 195 L340 232 L300 280 L325 330 M340 232 L430 215 L470 185',G,7)+text(320,115,'onarım izi görünür',30,G)+caption('Özgün temsili kap • gerçek eser kopyası değil')
 if k=='repousse':return path('M60 260 H220 C260 260 240 160 320 160 C400 160 380 260 420 260 H585',G,9)+arrow(320,330,320,205,T)+text(320,125,'ön yüzde kabartı',29,G)+text(320,375,'arkadan biçimlendirme',28,T)
 if k=='intarsia':
  s=rect(155,115,330,220,s=M,rx=0)+path('M155 115 L320 220 L155 335 Z',B,3,'#174157')+path('M485 115 L320 220 L485 335 Z',G,3,'#5c492a')+path('M155 115 H485 L320 220 Z',T,3,'#24473f')
  for y in[150,175,200,275,300]:s+=line(200,y,255,y,B,2)+line(395,y,450,y,G,2)
  return s+caption('Kesilmiş ahşap parçalarıyla yüzey deseni')
 if k=='cloisonne':
  s=rect(150,125,340,195,c='#143c48',s=M,rx=0)+path('M155 130 L315 225 L485 130 M315 225 V315',G,9)+text(320,110,'eklenen tel bölmeler',29,G)+text(320,365,'emaye, teller arasındaki hücrelerde',27,T)
  return s
 if k=='champleve':return path('M70 170 H175 V260 H270 V170 H370 V260 H465 V170 H570 V310 H70 Z',M,4,'#384756')+rect(180,225,85,35,c=B,s=B,rx=0)+rect(375,225,85,35,c=T,s=T,rx=0)+text(320,120,'metalde açılmış oyuklar',29,G)+caption('Emaye, ek tel yerine oyukları doldurur.')
 if k=='kuru-firca':
  s=rect(70,140,220,155,c='#1e5065',s=B)+text(180,330,'ıslak yıkama',28,B)+text(465,330,'kuru fırça',28,G)
  for i in range(13):s+=path(f'M{350+i%3*9} {145+i*11} h{155-(i*23)%75}',G,3+(i%3))
  return s+text(320,115,'Az nem → kesintili yüzey izi',29)
 if k=='enkaustik':
  s=rect(215,165,210,140,c='#70592e',s=G)+text(320,245,'balmumu',31,G)+text(100,135,'pigment',27,B)
  for i in range(9):s+=circ(65+(i%3)*25,175+(i//3)*25,6,B,B)
  return s+arrow(130,240,200,240,B)+caption('Renk parçacıkları balmumu bağlayıcıda')
 raise ValueError(k)

def museum(k,d):
 if k=='mikrosolma':return rect(70,235,310,60,s=M,rx=0)+circ(240,235,9,G,G)+arrow(170,115,235,220,G)+arrow(250,220,390,145,T)+text(130,110,'ışık',28,G)+text(460,145,'renk ölçümü',28,T)+line(440,215,440,310,R)+text(480,270,'eşik',29,R)+caption('Küçük test alanı ≠ sıfır müdahale')
 if k=='ftir':return axes()+poly([(100,170),(150,173),(180,265),(210,174),(270,175),(300,220),(335,174),(395,170),(425,285),(460,175),(540,170)],B,5)+text(440,350,'dalga sayısı →',27)+text(210,130,'geçirgenlik',26)+caption('Temsili bantlar • gerçek ölçüm değildir')
 if k=='xrf':return axes()+poly([(100,300),(230,300),(245,150),(260,300),(390,300),(405,210),(420,300),(540,300)],T,5)+text(245,130,'Fe',30,G)+text(405,185,'Cu',30,G)+text(470,350,'enerji →',27)+caption('Temsili element tepeleri • bileşik adı değil')
 if k=='raman':return line(45,310,300,310,M)+line(350,310,605,310,M)+path('M50 295 H130 Q155 150 180 295 H290',B,5)+path('M50 295 H150 Q180 180 205 295 H290',T,5)+path('M355 165 H410 L435 270 L460 165 H500 L525 230 L550 165 H600',G,5)+text(170,120,'Raman',29,B)+text(480,120,'FTIR',29,G)+text(170,350,'bant örtüşmesi',26,T)+text(480,350,'ayrı spektrum',26,G)+caption('Temsili bantlar • ayrı ölçüm eksenleri')
 if k=='kalici-kimlik':return box(35,150,170,'sabit kimlik',G)+arrow(220,180,285,180,G)+circ(350,180,48,s=T)+text(350,190,'çözücü',27,T)+arrow(405,180,455,150,B)+arrow(405,200,455,280,M)+text(530,145,'yeni URL',28,B)+text(530,290,'eski URL',28,M)+line(485,260,575,300,R)+caption('Kimlik sabit; yönlendirme bakımla güncellenir.')
 if k=='iiif':return rect(90,110,460,220,s=M,rx=0)+rect(220,185,210,105,s=T,rx=0)+arrow(95,115,210,180,G)+text(167,154,'x,y',28,G)+line(220,310,430,310,B)+text(325,349,'w',29,B)+line(450,185,450,290,B)+text(483,245,'h',29,B)+text(320,385,'Başlangıç: görüntünün sol üstü',26)
 if k=='rti':
  s=rect(270,110,100,50,s=B)+line(320,160,320,255,B,2,'5 5')+ellipse(320,290,80,25,s=M)
  for x,y in[(110,190),(190,130),(450,130),(530,190)]:s+=circ(x,y,12,G,G)+arrow(x,y+20,320+(x-320)*.2,275,G)
  return s+text(320,92,'sabit kamera',27,B)+caption('Aynı bakış • farklı ışık yönleri')
 if k=='tuz-izleme':return axes()+line(110,285,540,285,B,5)+line(110,180,540,180,G,5)+arrow(430,275,430,190,T)+text(300,155,'yüksek arka plan',27,G)+text(300,325,'düşük arka plan',27,B)+text(320,110,'Başlangıç çözeltisi önemlidir.',28)+caption('Aynı ölçüm her ortamda aynı kanıt değildir.')
 if k=='lignin':return rect(70,120,500,210,s=M)+text(130,167,'pH',32,B)+text(340,167,'anlık asitlik',29)+line(90,190,550,190,M,2)+text(145,235,'lignin',31,G)+text(365,235,'malzeme bileşimi',27)+line(90,259,550,259,M,2)+text(320,304,'Aynı özellik ölçülmüyor.',29,T)
 if k=='elektrotip':return rect(110,145,420,170,s=B,rx=0)+path('M205 165 Q320 300 435 165',M,9)+path('M213 165 Q320 286 427 165',G,7)+arrow(150,230,240,230,G)+arrow(490,230,400,230,G)+text(320,120,'iletken kalıp üzerinde birikim',28)+caption('Metal kopya • özgün eserin kendisi değil')
 raise ValueError(k)

def music(k,d):
 if k=='anakruz':
  s=line(60,250,590,250,M)+line(210,165,210,295,G,4)
  for x,y,n,col in[(110,225,'hazırlık',B),(250,225,'1',G),(345,225,'2',T),(440,225,'3',T),(535,225,'4',T)]:s+=circ(x,y,10,col,col)+text(x,330,n,28,col)
  return s+arrow(120,180,245,180,B)+text(395,140,'ilk güçlü vuruş',29,G)
 if k=='izoritmi':
  s=''
  for i in range(15):
   x=55+i*36;s+=rect(x,145,32,50,c=[B,T,G][i%3],s=P,rx=0)+text(x+16,245,i%5+1,25,G)
  return s+text(320,125,'ritim: 3’lü döngü',29,B)+text(320,300,'perde: 5’li döngü',29,G)+caption('15 adımda iki başlangıç yeniden buluşur.')
 if k=='konum':
  s=''
  for x,notes in[(170,[60,64,67]),(470,[60,67,76])]:
   s+=line(x-80,315,x+80,315,M,2)
   for n in notes:s+=line(x-55,305-(n-60)*10,x+55,305-(n-60)*10,B,4)+circ(x,305-(n-60)*10,9,G,G)
  return s+text(170,125,'kapalı',29,B)+text(470,125,'açık',29,T)+caption('C–E–G → C–G–E • aynı kök ve bas')
 if k=='appoggiatura':return axes()+poly([(130,290),(320,145),(500,185)],G,6)+''.join(circ(x,y,10,c,c)for x,y,c in[(130,290,B),(320,145,R),(500,185,T)])+text(170,210,'atlayış',29,B)+text(475,140,'adım',29,T)+text(320,120,'güçlü zaman',27,R)+caption('Gerilim → ters yönde çözülme • temsili')
 if k=='alberti':
  s=poly([(95,290),(245,150),(395,210),(545,150)],B,5)
  for x,y,n in[(95,290,'do'),(245,150,'sol'),(395,210,'mi'),(545,150,'sol')]:s+=circ(x,y,11,G,G)+text(x,y+43,n,30,G)
  return s+caption('pes → tiz → orta → tiz')
 if k=='passacaglia':
  s=''
  for x in[80,270,460]:s+=poly([(x,295),(x+40,275),(x+80,300),(x+120,285)],G,6)
  s+=poly([(80,180),(120,130),(160,155),(200,190)],B,5)+poly([(270,180),(300,150),(320,195),(350,130),(390,175)],T,5)+poly([(460,190),(480,130),(510,170),(540,120),(580,180)],B,5)
  return s+text(320,240,'temel düzen yinelenir',28,G)+caption('Üstteki figürler değişir • özgün örüntü')
 if k=='rondo':
  s=''
  for i,v in enumerate(d):
   x=40+i*120;col=G if v=='A'else[B,T][(i//2)%2];s+=box(x,155,100,v,col,h=85)
  return s+path('M90 270 Q210 335 330 270 M330 270 Q450 335 570 270',G)+caption('Ana bölüm A • farklı karşıt duraklar B / C')
 if k=='da-capo':return line(60,220,580,220,M)+node(90,220,'1',B)+node(300,220,'S',T)+node(550,220,'son',G,35)+path('M550 180 Q320 100 90 180',G,4)+arrow(115,175,90,180,G)+path('M550 275 Q425 355 300 275',T,4)+arrow(325,288,300,275,T)+text(320,95,'D.C. → başlangıç',29,G)+text(430,370,'D.S. → segno',29,T)
 if k=='scordatura':
  s=''
  for x,col,notes in[(85,B,['G3','D4','A4','E5']),(410,G,['A3','E4','A4','E5'])]:
   for i,n in enumerate(notes):s+=text(x+i*50,110,n,25,col)+line(x+i*50,150,x+i*50,295,col,3+i)+circ(x+i*50,140,8,col,col)
  return s+arrow(270,220,370,220)+text(160,340,'olağan keman',28,B)+text(490,340,'örnek alternatif',28,G)+caption('Eserin belirttiği akort esastır.')
 if k=='pizzicato':return line(70,235,220,235,M)+poly([(220,235),(320,170),(420,235)],G,6)+line(420,235,580,235,M)+arrow(320,145,320,190,G)+path('M105 300 Q150 245 195 300 T285 300 T375 300 T465 300 T555 300',B,4)+text(320,125,'çek → bırak',32,G)+text(320,365,'titreşim; şiddet komutu değil',29,T)
 raise ValueError(k)

def architecture(k,d):
 if k=='yagmur-perdesi':return rect(150,120,55,210,s=B,rx=0)+rect(335,120,40,210,s=T,rx=0)+rect(390,120,130,210,s=M,rx=0)+arrow(270,145,270,310,G)+text(145,100,'kaplama',27,B)+text(450,100,'su kontrolü',27,T)+text(270,375,'drenaj boşluğu ↓',29,G)
 if k=='radyant':return rect(90,120,80,215,c='#573e32',s=R,rx=0)+rect(470,120,80,215,s=T,rx=0)+path('M190 180 q30 -20 60 0 t60 0 t60 0 t60 0',R,5)+path('M440 220 q-35 25 -70 0 t-70 0',G,5)+text(320,130,'hava boşluğu',29)+text(490,375,'düşük yayınım',28,T)+text(110,375,'sıcak',28,R)
 if k=='notr-duzlem':return rect(220,110,200,220,s=M,rx=0)+line(140,235,520,235,G,3,'6 7')+arrow(245,145,120,145,R)+arrow(395,145,530,145,R)+arrow(120,305,245,305,B)+arrow(530,305,395,305,B)+text(320,205,'nötr',29,G)+text(320,128,'içerisi sıcak',25)+caption('Düzlem her zaman orta kat değildir.')
 if k=='isik-rafi':return rect(140,115,420,215,s=M,rx=0)+line(140,170,140,265,B,8)+line(90,230,245,230,T,8)+arrow(60,160,180,222,G)+arrow(180,222,400,120,G)+arrow(400,120,520,240,B)+text(380,170,'tavana yansıtma',27)+text(200,315,'ışık rafı',29,T)+caption('Oda kesiti • yön ve yüzeyler önemlidir.')
 if k=='trombe':return line(180,115,180,320,B,8)+rect(300,115,100,205,c='#5c4933',s=G,rx=0)+arrow(65,170,290,170,G)+arrow(410,230,560,230,R)+text(180,365,'cam',29,B)+text(350,365,'ısıl kütle',29,G)+text(505,155,'iç mekân',29)+text(485,300,'gecikmeli ısı',27,R)
 if k=='ardgerme':return text(160,120,'ön germe',30,B)+text(470,120,'ardgerme',30,G)+line(320,140,320,325,M,2)+box(45,160,230,'çeliği ger',B)+arrow(160,225,160,250,B)+box(45,265,230,'betonu dök',B)+box(355,160,230,'beton sertleşir',G)+arrow(470,225,470,250,G)+box(355,265,230,'sonra ger',G)
 if k=='sandvic':return rect(80,130,480,35,s=G,rx=0)+rect(80,165,480,110,s=B,rx=0)+rect(80,275,480,35,s=G,rx=0)+path('M85 265 l35 -90 l35 90 l35 -90 l35 90 l35 -90 l35 90 l35 -90 l35 90 l35 -90 l35 90 l35 -90 l35 90',T,3)+text(320,115,'iki yüzey',29,G)+caption('Aradaki çekirdek → birlikte mekanik çalışma')
 if k=='uzay-kafes':
  s='';upper=[(135,160),(300,120),(490,160),(320,205)];lower=[(135,280),(300,240),(490,280),(320,325)]
  for pts in[upper,lower]:
   for i in range(4):s+=line(*pts[i],*pts[(i+1)%4],B,4)
  for i in range(4):s+=line(*upper[i],*lower[i],M,3)+line(*upper[i],*lower[(i+1)%4],T,3)
  for x,y in upper+lower:s+=circ(x,y,7,G,G)
  return s+caption('Çift katmanlı üç boyutlu ağ • temsili')
 if k=='katlanmis-plak':return path('M65 240 L165 160 L265 240 L365 160 L465 240 L565 160',B,9)+path('M65 240 L110 290 L210 210 L310 290 L410 210 L510 290 L565 160 M165 160 L210 210 M265 240 L310 290 M365 160 L410 210 M465 240 L510 290',T,3)+path('M65 245 l-20 35 h40 Z M510 295 l-20 35 h40 Z',G,3)+caption('Katlar ve mesnetler birlikte değerlendirilir.')
 if k=='dolgu-fitili':return rect(70,130,150,195,s=M,rx=0)+rect(420,130,150,195,s=M,rx=0)+circ(320,255,67,c='#1c3c4c',s=B)+path('M220 145 Q320 195 420 145 V185 Q320 230 220 185 Z',G,3,G)+text(320,115,'mastik',29,G)+text(320,365,'yuvarlak fitil',29,B)+arrow(530,355,380,270,B)
 raise ValueError(k)

def technology(k,d):
 if k=='topolojik':return node(100,150,'A',B)+node(100,290,'B',B)+node(330,220,'C',G)+node(540,220,'D',T)+arrow(135,165,295,205)+arrow(135,275,295,235)+arrow(365,220,505,220,T)+caption('A ve B değişebilir; C ikisinden sonra')
 if k=='dijkstra':return node(110,260,'A',B,32)+node(320,130,'B',G,32)+node(530,260,'C',T,32)+line(140,240,290,150,G)+line(350,150,500,240,G)+line(150,265,490,265,M)+text(195,175,'2',30,G)+text(445,175,'3',30,G)+text(320,302,'9',30,M)+caption('2 + 3 = 5 < 9 • negatif ağırlık yok')
 if k=='birlesim-bul':return node(100,160,'A',B)+node(320,160,'B',B)+node(540,160,'C',G)+arrow(135,160,285,160)+arrow(355,160,505,160)+node(100,300,'A',T)+node(320,300,'B',T)+node(540,300,'C',G)+path('M120 275 Q320 200 520 275',T,4)+arrow(505,266,520,275,T)+arrow(355,300,505,300,T)+text(320,365,'Yol sıkıştırma → aynı temsilci C',28)
 if k=='trie':return node(320,110,'•',M,18)+node(320,180,'b',B)+node(320,250,'a',G)+line(320,130,320,155,B)+line(320,205,320,225,G)+''.join(line(320,275,x,310,T)+node(x,330,n,T)for x,n in[(150,'l'),(320,'n'),(490,'r')])+text(555,245,'bitişler',26,T)
 if k=='lru':
  s=''
  for i,seq in enumerate([['A','B','C'],['B','C','A'],['C','A','D']]):
   y=120+i*85;s+=text(85,y+38,i+1,28,M)
   for j,v in enumerate(seq):s+=box(170+j*130,y,100,v,G if v=='A'else B,h=55)
  return s+caption('solda eski → sağda yeni erişim • B çıkar')
 if k=='tutarli-karma':
  s=circ(320,220,112,s=M)
  for a,n,col in[(0,'A',B),(120,'B',B),(240,'C',B),(65,'D',G)]:
   x=320+112*math.cos(math.radians(a));y=220+112*math.sin(math.radians(a));s+=node(x,y,n,col,22)
  return s+path('M432 220 A112 112 0 0 1 367.33 321.51',G,7)+text(525,335,'yeni D',29,G)+text(155,320,'ilgili aralık',27,G)+caption('Saat yönünde ilk sunucu • temsili halka')
 if k=='vektor-saati':return text(170,170,'[2, 1]',45,B)+text(470,170,'[1, 2]',45,T)+line(210,205,430,205,G,3)+text(320,245,'2 > 1',32,G)+text(320,305,'1 < 2',32,R)+caption('Bileşenler çapraz → karşılaştırılamaz')
 if k=='referans-dongu':return node(170,220,'A',B,50)+node(470,220,'B',T,50)+arrow(235,195,405,195,G)+arrow(405,255,235,255,G)+text(320,150,'güçlü referanslar',29,G)+path('M50 125 L120 185',M,3)+path('M55 185 L115 125',R,4)+caption('Dış bağ yok; sayaçlar yine sıfırlanmayabilir.')
 if k=='rle':return ''.join(box(40+i*115,125,100,v,B)for i,v in enumerate(d))+arrow(320,200,320,245)+box(160,265,130,'3A',G)+box(350,265,130,'2B',T)+caption('Temsili sayım • gerçek dosya biçimi değil')
 if k=='huffman':return node(320,120,'•',M,18)+node(150,230,'A',G)+node(470,230,'•',M,18)+node(390,320,'B',B)+node(550,320,'C',T)+line(300,135,170,210,G)+line(340,135,450,215,M)+line(455,245,405,300,B)+line(485,245,535,300,T)+text(215,167,'0',27,G)+text(430,167,'1',27,M)+text(400,268,'0',27,B)+text(535,268,'1',27,T)+caption('0 | 10 | 11 → A | B | C')
 raise ValueError(k)

def history(k,d):
 if k=='antikythera':
  s=''
  for x,y,r,n,col in[(180,225,70,14,G),(325,225,55,12,B),(435,225,42,10,T)]:
   s+=circ(x,y,r,s=col)+circ(x,y,10,s=col)
   for i in range(n):
    a=i*2*math.pi/n;s+=line(x+r*math.cos(a),y+r*math.sin(a),x+(r+10)*math.cos(a),y+(r+10)*math.sin(a),col,6)
  return s+text(320,125,'dişliler → döngü göstergeleri',29)+caption('İlke şeması; mekanizmanın birebir planı değil')
 if k=='diploma':return rect(95,120,195,210,s=G,rx=0)+rect(350,120,195,210,s=G,rx=0)+''.join(line(x,y,x+120,y,M,4)for x in[130,385]for y in[165,205,245])+line(290,150,350,150,B,4)+line(290,300,350,300,B,4)+text(320,375,'Roma askerî belgesi → hukuki haklar',28,T)
 if k=='domesday':return rect(55,120,530,205,s=M,rx=0)+text(320,108,'1086 • arazi araştırması',30,G)+line(55,185,585,185,M,2)+line(225,120,225,325,M,2)+line(405,120,405,325,M,2)+text(140,165,'sahip',29,B)+text(315,165,'kullanım',29,T)+text(495,165,'değer',29,G)+text(140,245,'kayıt',28)+text(315,245,'kayıt',28)+text(495,245,'kayıt',28)+caption('Bütün nüfusun eksiksiz sayımı değil')
 if k=='indus':return rect(170,130,300,190,c='#253c45',s=M,rx=5)+path('M205 210 v-35 l35 60 v-60 M285 235 v-60 h45 v60 M370 175 l45 60 m-45 0 l45 -60',G,5)+text(320,115,'? anlam / dil ?',32,G)+caption('Uydurma temsili işaretler; çözüm iddiası yok')
 if k=='portolan':
  s=path('M50 330 Q100 230 180 245 T300 150 T430 175 T590 110',B,7)+circ(400,250,62,s=M)
  for i in range(12):
   a=i*math.pi/6;s+=line(400,250,400+170*math.cos(a),250+95*math.sin(a),T,2)
  return s+text(195,125,'kıyı çizgisi',29,B)+text(190,350,'yön doğruları',28,T)+caption('Özgün şematik kıyı • gerçek harita değil')
 if k=='hansa':return node(140,220,'L',G,36)+node(390,140,'W',B,36)+node(500,290,'S',T,36)+line(180,210,350,150,M)+line(420,170,475,255,M)+line(180,235,460,280,M)+text(140,285,'Lübeck',28,G)+text(390,105,'Wismar',28,B)+text(490,345,'Stralsund',28,T)+text(320,390,'Ticaret ağı; ölçekli coğrafi konum değil',24,M)
 if k=='sutton':return path('M45 245 Q320 65 595 245',T,5)+line(45,245,595,245,M)+path('M135 255 Q320 355 505 255 Q320 290 135 255',B,5)+rect(275,260,95,45,s=G,rx=0)+text(320,130,'mezar höyüğü',29,T)+text(320,375,'gömülmüş gemi + mezar odası',28,G)
 if k=='kultepe':
  s=rect(75,145,185,150,c='#5e4a33',s=G)+rect(365,125,200,190,c='#4c3e2f',s=M)
  for i in range(3):
   for j in range(4):s+=path(f'M{105+j*33} {185+i*34} l12 -5 l-4 12 Z',G,2)
  return s+arrow(285,220,335,220,B)+text(170,330,'kil tablet',29,G)+text(465,350,'kil zarf / arşiv',29)+caption('Özgün işaretler • gerçek metin kopyası değil')
 if k=='amfora':return path('M265 130 H375 L360 180 Q435 210 395 270 L320 330 L245 270 Q205 210 280 180 Z',G,5,P)+path('M280 155 Q200 145 235 220 M360 155 Q440 145 405 220',B,7)+path('M265 350 L290 300 M375 350 L350 300',T,8)+text(510,225,'sivri dip',29,G)+arrow(460,250,335,315,G)+caption('Bağımsız kap çizimi • destekle durabilir')
 if k=='demiryolu-saati':
  s=''
  for x,a in[(130,-.3),(320,0),(510,.35)]:
   s+=circ(x,180,53,s=B)+line(x,180,x,145,G)+line(x,180,x+35*math.cos(a),180+35*math.sin(a),T)
  return s+text(320,110,'yerel saat farkları',29,B)+arrow(130,250,320,300)+arrow(510,250,320,300)+text(320,345,'ortak zaman referansı',30,G)+text(320,385,'Eşgüdüm; tek günde evrensel değişim değil',24,M)
 raise ValueError(k)

DISPATCH={'tr':turkish,'ma':maths,'fi':physics,'ki':chemistry,'bi':biology,'as':astronomy,'co':geography,'ps':psychology,'fe':philosophy,'sa':art,'mu':museum,'mz':music,'mi':architecture,'te':technology,'ta':history}
def build():
 cards=json.loads((ROOT/'content-v101-authored.json').read_text(encoding='utf-8'))
 out=ROOT/'assets/lessons-v101';out.mkdir(exist_ok=True,parents=True)
 for c in cards:
  prefix,k=c['slug'].split('-',1)
  drawing=DISPATCH[prefix](k,c['drawing']['data'])
  heading=wrap(320,36,c['concept'],width=38,z=28,c=G)
  svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 410" role="img" aria-labelledby="title desc"><title id="title">{esc(c["concept"])}</title><desc id="desc">{esc(c["learningObjective"])} {esc(c["media"]["context"])}</desc><rect width="640" height="410" fill="#071115"/><g font-family="system-ui,sans-serif">{heading}{drawing}</g></svg>\n'
  p=out/(c['slug']+'.svg');p.write_text(svg,encoding='utf-8',newline='\n');f=p.relative_to(ROOT).as_posix()
  meta=dict(key='v101-'+c['slug'],file=f,title=c['title'],author='DersKaydır · özgün kod çizimi',provider='DersKaydır Stüdyo',source=f,license='LicenseRef-KonuPik-Original',licenseUrl='ORIGINAL-DIAGRAMS-V101.html',checkedAt='2026-10-29',addedAt='2026-10-29',kind='original-diagram',credit='DersKaydır Stüdyo · özgün SVG',usageTerms='Bu uygulama için bağımsız SVG koduyla çizildi; uygulamada kullanma, barındırma, dağıtma ve düzenleme amacıyla teslim edilir. Üçüncü taraf Creative Commons lisansı beyanı değildir.',changes='Dış görsel veya kaynak şekli kopyalanmadı. Harici font, logo, maskot, AI görseli kullanılmadı.',context=c['media']['context'],composition=c['media']['composition'],compositionFamily=c['media']['compositionFamily'],informationSource=c['source'],sha256=hashlib.sha256(p.read_bytes()).hexdigest(),provenance=dict(method='independent-svg-code',generator='tools/build-feed-art-v101.py',drawingFunction=DISPATCH[prefix].__name__+':'+k,externalMedia=False,aiImageGeneration=False))
  (ROOT/(f+'.json')).write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
 print(json.dumps({'drawings':len(cards),'uniqueHashes':len({hashlib.sha256(p.read_bytes()).hexdigest()for p in out.glob('*.svg')})}))
if __name__=='__main__':build()
