"""KonuPik V73: matematiksel modellerden sıfırdan SVG kod çizimleri.
Üçüncü taraf görüntü, font, ikon veya görsel üretim servisi kullanılmaz.
"""
import math,html,textwrap
E=lambda s:html.escape(str(s),quote=True)
GOLD='#f3c63d';GREEN='#79d8bd';BLUE='#8ebff2';RED='#f28b82';INK='#e9f0f1';MUTED='#a6bac4'
class S:
 def __init__(self,title,grade,code):
  self.parts=['<rect width="720" height="800" fill="#101b23"/>'];self.seq=0
  self.text(42,42,f'{grade}. SINIF · MATEMATİK',21,GOLD)
  for i,line in enumerate(textwrap.wrap(title,39)):self.text(42,95+i*39,line,31,INK,weight='700')
  self.text(42,775,code+' · Özgün matematiksel çizim',19,MUTED)
 def text(self,x,y,text,size=25,color=INK,anchor='start',weight='500'):
  if text=='':return
  self.parts.append(f'<text x="{x:.3f}" y="{y:.3f}" fill="{color}" font-size="{size}" font-weight="{weight}" text-anchor="{anchor}" font-family="Arial, sans-serif">{E(text)}</text>')
 def line(self,x1,y1,x2,y2,color=INK,width=3,dash=None):
  self.parts.append(f'<line x1="{x1:.3f}" y1="{y1:.3f}" x2="{x2:.3f}" y2="{y2:.3f}" stroke="{color}" stroke-width="{width}"'+(f' stroke-dasharray="{dash}"' if dash else '')+'/>')
 def rect(self,x,y,w,h,fill='none',stroke=MUTED,rx=0):self.parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>')
 def circle(self,x,y,r=7,fill=GOLD,stroke=None):self.parts.append(f'<circle cx="{x:.3f}" cy="{y:.3f}" r="{r}" fill="{fill}" stroke="{stroke or fill}" stroke-width="3"/>')
 def path(self,points,color=GREEN,fill='none',width=3,close=False):
  if not points:return
  d='M '+' L '.join(f'{x:.3f},{y:.3f}' for x,y in points)+(' Z' if close else '')
  self.parts.append(f'<path d="{d}" fill="{fill}" stroke="{color}" stroke-width="{width}" stroke-linejoin="round"/>')
 def arrow(self,a,b,color=GOLD):
  self.line(*a,*b,color,3);dx=b[0]-a[0];dy=b[1]-a[1];n=math.hypot(dx,dy) or 1;ux=dx/n;uy=dy/n
  self.path([b,(b[0]-13*ux+6*uy,b[1]-13*uy-6*ux),(b[0]-13*ux-6*uy,b[1]-13*uy+6*ux)],color,color,1,True)
 def note(self,*lines):
  for i,l in enumerate(lines):self.text(360,684+i*32,l,24,MUTED,'middle')
 def table(self,cols,rows,x=55,y=245,w=610,row=64):
  widths=[w/len(cols)]*len(cols)
  for r,vals in enumerate([cols,*rows]):
   for c,v in enumerate(vals):
    xx=x+c*widths[c];self.rect(xx,y+r*row,widths[c],row,'#1d3039' if r==0 else '#13232d')
    self.text(xx+widths[c]/2,y+r*row+row*.63,str(v),24,GOLD if r==0 else INK,'middle')
 def boxes(self,labels,y=295):
  n=len(labels);w=min(260,(610-30*(n-1))/n);start=(720-n*w-30*(n-1))/2
  for i,label in enumerate(labels):
   x=start+i*(w+30);self.rect(x,y,w,95,'#1b3038',GREEN,8)
   for j,line in enumerate(textwrap.wrap(label,max(9,int(w/14)))):self.text(x+w/2,y+38+j*29,line,24,INK,'middle')
   if i<n-1:self.arrow((x+w+3,y+48),(x+w+27,y+48))
 def finish(self):return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 800" role="img"><title>'+E('Konuya özel özgün matematik çizimi')+'</title>'+''.join(self.parts)+'</svg>\n'
class Plot:
 def __init__(self,s,xlim,ylim,left=70,top=220,w=580,h=380,axes=True,iso=False):
  self.s=s;self.x0,self.x1=xlim;self.y0,self.y1=ylim;self.left=left;self.top=top;self.w=w;self.h=h
  if iso:
   scale=min(w/(self.x1-self.x0),h/(self.y1-self.y0));ww=(self.x1-self.x0)*scale;hh=(self.y1-self.y0)*scale;self.left+=(w-ww)/2;self.top+=(h-hh)/2;self.w=ww;self.h=hh
  if axes:self.axes()
 def p(self,x,y):return(self.left+(x-self.x0)/(self.x1-self.x0)*self.w,self.top+self.h-(y-self.y0)/(self.y1-self.y0)*self.h)
 def axes(self):
  xaxis=min(max(0,self.y0),self.y1);yaxis=min(max(0,self.x0),self.x1)
  for axis,a,b in [('x',self.x0,self.x1),('y',self.y0,self.y1)]:
   raw=(b-a)/6;power=10**math.floor(math.log10(raw));step=next(v*power for v in [1,2,5,10] if v*power>=raw)
   start=math.ceil(a/step)*step;v=start
   while v<=b+1e-9:
    if axis=='x':
     self.s.line(*self.p(v,self.y0),*self.p(v,self.y1),'#263a45',1);px,py=self.p(v,xaxis);self.s.text(px,py+27,f'{v:g}',20,MUTED,'middle')
    else:
     self.s.line(*self.p(self.x0,v),*self.p(self.x1,v),'#263a45',1);px,py=self.p(yaxis,v)
     if abs(v)>1e-9:self.s.text(px-10,py+7,f'{v:g}',20,MUTED,'end')
    v+=step
  self.s.arrow(self.p(self.x0,xaxis),self.p(self.x1,xaxis),MUTED);self.s.arrow(self.p(yaxis,self.y0),self.p(yaxis,self.y1),MUTED)
  self.s.text(self.left+self.w+10,self.p(0,xaxis)[1]+7,'x',24,MUTED);self.s.text(self.p(yaxis,0)[0]+9,self.top-10,'y',24,MUTED)
 def line(self,a,b,color=GREEN,dash=None):self.s.line(*self.p(*a),*self.p(*b),color,3,dash)
 def point(self,p,label='',color=GOLD,open=False):
  xy=self.p(*p);self.s.circle(*xy,7,'#101b23' if open else color,color)
  if label:self.s.text(xy[0]+11,xy[1]-12,label,22,color)
 def polygon(self,pts,color=GREEN,fill='#1b3c3c'):self.s.path([self.p(*p) for p in pts],color,fill,3,True)
 def curve(self,f,a=None,b=None,color=GREEN):
  a=self.x0 if a is None else a;b=self.x1 if b is None else b;pts=[]
  for i in range(401):
   x=a+(b-a)*i/400
   try:y=f(x)
   except (ValueError,ZeroDivisionError,OverflowError):y=float('nan')
   if not math.isfinite(y) or y<self.y0 or y>self.y1:
    if pts:self.s.path(pts,color);pts=[]
    continue
   px,py=self.p(x,y)
   if pts and abs(py-pts[-1][1])>self.h*.5:self.s.path(pts,color);pts=[]
   pts.append((px,py))
  self.s.path(pts,color)
 def area(self,f,a,b,color='#254e49'):
  pts=[(a,0)]+[(a+(b-a)*i/120,f(a+(b-a)*i/120)) for i in range(121)]+[(b,0)]
  self.s.path([self.p(*p) for p in pts],color,color,1,True)
def render(lesson,grade):
 d=lesson['diagram'];k=d['kind'];s=S(lesson['title'],grade,lesson['outcome'])
 if k=='root-sign':
  s.line(90,355,630,355,MUTED);s.arrow((90,355),(630,355),MUTED)
  for x,label in [(140,'−7'),(360,'0'),(580,'7')]:s.circle(x,355);s.text(x,397,label,29,INK,'middle')
  s.arrow((145,310),(575,310),BLUE);s.text(360,275,'√((−7)²) = |−7| = 7',31,INK,'middle');s.note('Karekökün esas değeri negatif değildir.')
 elif k in ['intervals','decision-range']:
  if k=='intervals':
   p=Plot(s,[-4,7],[-1,3],axes=False);ys=[2,1]
   for r,y in zip(d['ranges'],ys):
    a,b,inc_a,inc_b=r;p.line((a,y),(b,y),GREEN);p.point((a,y),str(a),open=not inc_a);p.point((b,y),str(b),open=not inc_b)
   p.line((1,0),(4,0),GOLD);p.point((1,0),'1',open=True);p.point((4,0),'4',open=True);s.note('Ortak bölge: (1,4)','Açık uç noktalar kesişimde değildir.')
  else:
   p=Plot(s,[5,25],[-1,2],axes=False);p.line((5,0),(25,0),MUTED);p.line((10,0),(20,0),GOLD);p.point((10,0),'10');p.point((20,0),'20',open=True);s.text(360,240,'10 ≤ x  ve  x < 20',32,INK,'middle');s.note('“ve” iki koşulun kesişimidir.')
 elif k=='number-sets':
  s.rect(65,225,590,370,'none',BLUE,12);s.text(90,266,'GERÇEK SAYILAR',25,BLUE)
  s.rect(95,300,250,230,'#193334',GREEN,10);s.text(220,345,'Rasyonel',27,GREEN,'middle');s.text(220,412,'0       5',34,INK,'middle')
  s.text(500,345,'İrrasyonel',27,GOLD,'middle');s.text(500,412,'√5      −√5',31,INK,'middle');s.arrow((470,462),(330,490));s.text(500,515,'√5·√5 = 5',25,INK,'middle');s.note('Sonuç farklı sayı kümesine geçebilir.')
 elif k=='area-square':
  scale=45;x=160;y=235;a=d['a'];b=d['b'];aa=a*scale;bb=b*scale
  for xx,yy,w,h,c,t in [(x,y,aa,aa,'#2d4f4e','a²'),(x+aa,y,bb,aa,'#293f58','ab'),(x,y+aa,aa,bb,'#293f58','ab'),(x+aa,y+aa,bb,bb,'#50492b','b²')]:s.rect(xx,yy,w,h,c);s.text(xx+w/2,yy+h/2+10,t,32,INK,'middle')
  s.text(x+aa/2,y-15,'a',26,GREEN,'middle');s.text(x+aa+bb/2,y-15,'b',26,GOLD,'middle');s.note('(a+b)² = a² + 2ab + b²')
 elif k in ['linear','tariffs','absolute','parabola','sqrt-graph','reciprocal','line-compare']:
  if k=='linear':
   p=Plot(s,d['domain'],d['range']);a,b=d['functions'][0];p.curve(lambda x:a*x+b)
   for pt in d['points']:p.point(pt,str(tuple(pt)))
   p.line((0,-2),(2,-2),BLUE,'6 5');p.line((2,-2),(2,4),BLUE,'6 5');s.note('Δy / Δx = 6 / 2 = 3')
  elif k=='tariffs':
   p=Plot(s,[0,20],[0,125]);
   for (a,b),c in zip(d['lines'],[GREEN,BLUE]):p.curve(lambda x,a=a,b=b:a*x+b,color=c)
   p.point(d['intersection'],'(12,76)');s.note('40 + 3x = 16 + 5x','Kesişim: eşit maliyet')
  elif k=='absolute':
   p=Plot(s,[-1,7],[-2,9]);p.curve(lambda x:d['a']*abs(x-d['h'])+d['k']);p.point((d['h'],d['k']),'köşe');s.note('y = 2|x−3|−1','Aynı köşeye eş uzaklık → aynı çıktı')
  elif k=='parabola':
   p=Plot(s,d['domain'],d['range']);p.curve(lambda x:d['a']*(x-d['h'])**2+d['k']);p.point((d['h'],d['k']),'(−1,−3)');p.point((0,-1),'(0,−1)',BLUE);p.point((-2,-1),'(−2,−1)',BLUE);s.note('Simetri ekseni: x=−1')
  elif k=='sqrt-graph':
   p=Plot(s,[0,15],[0,7]);p.curve(lambda x:math.sqrt(x-4)+2,4,15)
   for pt in d['points']:p.point(pt,f'({pt[0]},{pt[1]})')
   s.note('Tanım: x≥4     Görüntü: y≥2')
  elif k=='reciprocal':
   p=Plot(s,[-3,9],[-5,7]);p.line((3,-5),(3,7),GOLD,'7 6');p.line((-3,1),(9,1),BLUE,'7 6');p.curve(lambda x:2/(x-3)+1,-3,2.98);p.curve(lambda x:2/(x-3)+1,3.02,9);s.note('x=3 tanımsız     y=1 alınmaz')
  else:
   p=Plot(s,[-2,6],[-5,9]);p.curve(lambda x:2*x-3);p.line((2,-5),(2,9),BLUE);p.line((-2,5),(6,5),GOLD);s.note('Dikey: x=2    Yatay: y=5','Eğim 0 ile tanımsız eğim farklıdır.')
 elif k=='triangle-inequality':
  c=8;a=4;b=7;x=(a*a+c*c-b*b)/(2*c);y=math.sqrt(a*a-x*x);p=Plot(s,[-1,9],[-1,5],axes=False,iso=True);p.polygon([(0,0),(8,0),(x,y)]);p.point((x,y),'A');s.text(190,390,'4',30);s.text(510,390,'7',30);s.text(360,555,'Örnek x=8',26,GOLD,'middle');s.note('|7−4| < x < 7+4','3 < x < 11')
 elif k in ['translation','dilation','similar-triangles']:
  if k=='translation':
   p=Plot(s,[-4,8],[-1,7],iso=True);pts=d['points'];v=d['vector'];p.polygon(pts,GREEN,'none');p.polygon([(x+v[0],y+v[1]) for x,y in pts],BLUE,'none');s.arrow(p.p(*pts[0]),p.p(pts[0][0]+v[0],pts[0][1]+v[1]));s.note('Bütün köşelere aynı (5,−1) vektörü')
  elif k=='dilation':
   p=Plot(s,[-1,7],[-1,5],iso=True);pts=d['points'];scale=d['scale'];p.point((0,0),'O')
   for pt in pts:p.line((0,0),(pt[0]*scale,pt[1]*scale),MUTED,'5 5')
   p.polygon(pts,GREEN,'none');p.polygon([(x*scale,y*scale) for x,y in pts],GOLD,'none');s.note('Merkez: O     Uzunluk ölçeği: 3/2','Alan ölçeği: 9/4')
  else:
   p=Plot(s,[-1,15],[-1,7],axes=False,iso=True);p.polygon([(0,0),(4,0),(0,3)],GREEN,'none');p.polygon([(6,0),(14,0),(6,6)],BLUE,'none');s.note('3 : 6 = 4 : 8 = 5 : 10','Benzerlik ölçeği 2; eşlik değildir.')
 elif k=='euclid-altitude':
  p=Plot(s,[-1,14],[-1,8],axes=False,iso=True);p.polygon([(0,0),(13,0),(4,6)]);p.line((4,0),(4,6),GOLD);p.point((4,0),'H');p.point((4,6),'C');s.text(*p.p(2,-.9),'4',27,GOLD,'middle');s.text(*p.p(8.5,-.9),'9',27,GOLD,'middle');s.text(*p.p(4.7,3),'h=6',27);s.note('h² = 4·9 = 36','Hipotenüs: 4+9=13')
 elif k=='shadows':
  p=Plot(s,[-1,13],[-1,8],axes=False,iso=True);p.line((0,0),(12,0),MUTED);p.polygon([(0,0),(0,6),(7.5,0)],GREEN,'none');p.polygon([(9,0),(9,1.6),(11,0)],BLUE,'none');p.line((0,6),(7.5,0),GOLD);p.line((9,1.6),(11,0),GOLD);s.text(*p.p(.5,5),'6 m',26);s.text(*p.p(9.2,2.2),'1,6 m',22);s.note('6 / 7,5 = 1,6 / 2','Düz zemin · aynı anda · paralel ışınlar')
 elif k=='algorithm-trace':
  s.table(d['columns'],d['rows']);s.note('s ← s+i, ardından i ← i+1','Üç tur sonunda s=6')
 elif k=='quantifier':
  s.table(['x','x çift mi?'],[[v,'Evet' if t else 'Hayır'] for v,t in zip(d['values'],d['truth'])],row=58)
  s.note('∀x P(x) yanlışsa, bir karşı örnek yeter.','¬∀x P(x) ⇔ ∃x ¬P(x)')
 elif k=='dotplots':
  p=Plot(s,[0,8],[-1,5],axes=False);colors=[GREEN,BLUE]
  for j,group in enumerate(d['groups']):
   p.line((0,3-j*3),(8,3-j*3),MUTED);seen={}
   for x in group:
    n=seen.get(x,0);seen[x]=n+1;p.point((x,3-j*3+n*.42),color=colors[j])
   s.text(50,p.p(0,3-j*3)[1]+10,'A' if j==0 else 'B',27)
  s.note('Ortalama: ikisinde de 4','Açıklık: A’da 0, B’de 6')
 elif k=='truncated-axis':
  for j,base in enumerate([0,d['baseline']]):
   left=80+j*335;s.line(left,580,left,230,MUTED);s.line(left,580,left+250,580,MUTED)
   for i,v in enumerate(d['values']):
    hh=(v-base)/(60-base)*310;s.rect(left+35+i*100,580-hh,65,hh,GREEN if i==0 else BLUE);s.text(left+67+i*100,570-hh,str(v),26,INK,'middle')
   s.text(left+125,625,f'Eksen başlangıcı: {base}',22,MUTED,'middle')
  s.note('50 → 55: gerçek artış %10','Eksen kesilmesi oranı değiştirmez.')
 elif k=='relative-frequency':
  p=Plot(s,[0,140],[0,.6]);pts=[(n,k/n) for n,k in zip(d['trials'],d['success'])];s.path([p.p(*pt) for pt in pts],GREEN)
  for pt in pts:p.point(pt)
  s.text(420,190,'x: deneme sayısı; y: göreli sıklık',23,MUTED,'middle');s.note('Son oran: 42/120 = 0,35','Her yeni adım daha yakın olmak zorunda değil.')
 elif k=='coin-tree':
  nodes=[[(360,235,'')],[(210,360,'Y'),(510,360,'T')],[(115,500,'YY'),(295,500,'YT'),(425,500,'TY'),(605,500,'TT')]]
  for a,b in [((360,235),(210,360)),((360,235),(510,360)),((210,360),(115,500)),((210,360),(295,500)),((510,360),(425,500)),((510,360),(605,500))]:s.line(*a,*b,MUTED)
  for layer in nodes:
   for x,y,label in layer:s.circle(x,y,30,'#19313a',GREEN);s.text(x,y+8,label,25,INK,'middle')
  s.note('Dört eş olasılıklı sıralı sonuç','Tam bir Y: YT veya TY → 2/4')
 else:return render_later(s,lesson,grade)
 return s.finish()

def render_later(s,lesson,grade):
 d=lesson['diagram'];k=d['kind']
 if k=='right-trig':
  p=Plot(s,[-1,14],[-1,8],iso=True,axes=False);p.polygon([(0,0),(12,0),(12,5)]);p.line((11.4,0),(11.4,.6),MUTED);p.line((11.4,.6),(12,.6),MUTED)
  for xy,t in [((6,-1),'12'),((13,2.5),'5'),((5.5,3),'13'),((2,.5),'α')]:s.text(*p.p(*xy),t,29,INK,'middle')
  s.note('sinα=5/13   cosα=12/13','tanα=5/12')
 elif k=='angle-bisector':
  x=(6**2+10**2-9**2)/20;y=math.sqrt(6**2-x*x);p=Plot(s,[-1,11],[-1,7],iso=True,axes=False);p.polygon([(0,0),(10,0),(x,y)]);p.line((x,y),(4,0),GOLD)
  for xy,t in [((0,0),'B'),((10,0),'C'),((x,y),'A'),((4,0),'D')]:p.point(xy,t)
  s.text(*p.p(.3,3),'6',27);s.text(*p.p(7.5,3),'9',27);s.text(*p.p(2,-.8),'4',26,GOLD,'middle');s.text(*p.p(7,-.8),'6',26,GOLD,'middle');s.note('BD/DC = AB/AC = 2/3')
 elif k=='triangle-area':
  for j,(b,h) in enumerate(d['pairs']):
   p=Plot(s,[-1,b+1],[-1,7],left=45+j*340,top=265,w=290,h=280,axes=False,iso=True);p.polygon([(0,0),(b,0),(0,h)],GREEN if j==0 else BLUE);s.text(190+j*340,560,f'b={b}, h={h}',26,INK,'middle');s.text(190+j*340,610,f'A={b*h/2:g}',30,GOLD,'middle')
  s.note('12·5/2 = 15·4/2 = 30')
 elif k=='cosine-law':
  angle=math.radians(d['angle']);p=Plot(s,[-1,9],[-1,6],iso=True,axes=False);apex=(5*math.cos(angle),5*math.sin(angle));p.polygon([(0,0),(7,0),apex]);p.point((0,0),'A');p.point((7,0),'B');p.point(apex,'C');s.text(*p.p(3.5,-.9),'7',28,INK,'middle');s.text(*p.p(.4,2.4),'5',28);s.text(*p.p(1.3,.4),'60°',23,GOLD);s.text(*p.p(5.2,2.5),'√39',28);s.note('a² = 5²+7²−2·5·7·cos60° = 39')
 elif k=='contingency':
  s.table(['Grup',*d['columns']],[[n,*r] for n,r in zip(d['rows'],d['values'])],row=85)
  s.text(210,570,'A: 12/20 = %60',28,GREEN,'middle');s.text(510,570,'B: 18/60 = %30',28,BLUE,'middle');s.note('Ortak seçenek, farklı grup paydaları')
 elif k=='association-context':
  nodes=[(185,440,'Kursa katılım'),(360,240,'Önceki hazırlık'),(535,440,'Başarı')]
  for a,b in d['edges']:s.arrow((nodes[a][0],nodes[a][1]+35),(nodes[b][0],nodes[b][1]-30),MUTED)
  for x,y,t in nodes:s.rect(x-135,y-30,270,70,'#1b3038',GREEN,12);s.text(x,y+13,t,24,INK,'middle')
  s.note('Olası başka etkeni hesaba kat.','Şema bir nedensellik kanıtı değildir.')
 elif k=='divisor-grid':
  rows=[[f'2^{a}',*[2**a*3**b for b in range(3)]] for a in range(4)];s.table(['','3⁰','3¹','3²'],rows,row=62);s.note('Üs seçimleri: 4 × 3 = 12 bölen','Her hücre farklı bir pozitif bölen')
 elif k=='gcd-lcm':
  s.circle(270,385,155,'none',GREEN);s.circle(450,385,155,'none',BLUE);s.text(205,390,'2',38,GREEN,'middle');s.text(360,390,'2²·3',32,GOLD,'middle');s.text(515,390,'3',38,BLUE,'middle');s.text(205,215,'24',30,GREEN,'middle');s.text(515,215,'36',30,BLUE,'middle');s.note('Ortak parça: EBOB = 12','Bütün asal çarpanlar: EKOK = 72')
 elif k=='remainders':
  n=d['modulus'];pts=[]
  for i in range(n):
   a=-math.pi/2+2*math.pi*i/n;pt=(360+185*math.cos(a),415+185*math.sin(a));pts.append(pt);s.circle(*pt,28,'#1d3039',GOLD if i==0 else MUTED);s.text(pt[0],pt[1]+9,str(i),29,INK,'middle')
  s.arrow((pts[4][0]+30,pts[4][1]-10),(pts[0][0]-20,pts[0][1]+30));s.note('3·4+2 = 14 ≡ 0 (mod 7)')
 elif k=='mapping':
  for i,a in enumerate(d['left']):s.circle(180,265+i*115,34,'#1b3038',GREEN);s.text(180,275+i*115,str(a),29,INK,'middle')
  for j,b in enumerate(d['right']):s.circle(540,310+j*180,34,'#1b3038',BLUE);s.text(540,320+j*180,str(b),29,INK,'middle')
  for a,b in d['arrows']:s.arrow((218,265+a*115),(502,310+b*180),GOLD)
  s.note('Her girdi tam bir çıktıya bağlı.','Aynı çıktı paylaşılabilir.')
 elif k=='inverse-branches':
  p=Plot(s,[-2.5,6],[-1,6],iso=True);p.line((-1,-1),(6,6),MUTED,'6 6');p.curve(lambda x:x*x,-2.45,0,RED);p.curve(lambda x:x*x,0,2.45,GREEN);p.curve(math.sqrt,0,6,BLUE);p.point((2,4),'(2,4)');p.point((4,2),'(4,2)',BLUE);s.note('Yeşil: x², x≥0    Mavi: √x','Kırmızı dal ters seçiminde kullanılmaz.')
 elif k=='quadratic-model':
  p=Plot(s,[0,12],[0,40]);p.curve(lambda x:x*(12-x));p.line((0,27),(12,27),BLUE,'7 5');p.point((3,27),'(3,27)');p.point((9,27),'(9,27)');s.note('x(12−x)=27','İki çözüm de 0<x<12 koşulunda.')
 elif k=='count-selection':
  for i in range(7):s.text(145+i*65,215,str(i+1),24,GOLD,'middle');s.text(80,275+i*48,str(i+1),24,GOLD,'middle')
  for i in range(7):
   for j in range(7):s.circle(145+j*65,265+i*48,10,GREEN if i<j else '#24343e')
  s.note('Her sıra dışı çift yalnız bir kez sayılır.','C(7,2)=21    Görev ataması: 7·6=42')
 elif k=='function-algorithm':
  s.rect(250,205,220,65,'#1b3038',GREEN,10);s.text(360,246,'x oku',28,INK,'middle');s.arrow((360,270),(360,302));s.path([(360,305),(480,380),(360,455),(240,380)],GOLD,'#2c3021',3,True);s.text(360,390,'x=1 mi?',29,INK,'middle');s.arrow((240,380),(135,500));s.arrow((480,380),(585,500));s.text(180,440,'Evet',24);s.text(540,440,'Hayır',24);s.text(135,545,'Tanımsız',26,RED,'middle');s.text(555,545,'(x+2)/(x−1)',26,GREEN,'middle');s.note('Payda kontrolü bölmeden önce yapılır.')
 elif k=='section-point':
  p=Plot(s,[-1,11],[0,10],iso=True);a=d['a'];b=d['b'];p.line(a,b,GREEN);p.point(a,'A(0,2)');p.point(b,'B(9,8)');p.point((3,4),'P(3,4)',GOLD);p.line((3,0),(3,4),MUTED,'5 5');s.note('AP:PB = 1:2','P = (2A+B)/3')
 elif k=='conditional':
  s.rect(55,220,610,345,'#152731',BLUE,12);s.text(570,265,'40 kişi',26,BLUE,'middle');s.rect(85,290,365,235,'#193b3c',GREEN,10);s.text(265,327,'B: 16 kişi',27,GREEN,'middle');s.rect(105,355,210,125,'#5b4c20',GOLD,8);s.text(210,425,'A∩B: 10',27,INK,'middle');s.text(380,430,'6',28,INK,'middle');s.text(550,440,'24',28,INK,'middle');s.note('P(A|B) = 10/16 = 5/8','Bölge boyutları sayılarla orantılı değildir.')
 elif k=='bayes-tree':
  root=(360,220);a=(180,360);b=(540,360);s.circle(*root,7);s.arrow(root,a,GREEN);s.arrow(root,b,BLUE);s.text(230,290,'1/2',25);s.text(490,290,'1/2',25)
  for pt,label in [(a,'A'),(b,'B')]:s.circle(*pt,26,'#19343d',MUTED);s.text(pt[0],pt[1]+9,label,28,INK,'middle')
  for pt,end,value in [(a,(120,510),'2/4'),(b,(490,510),'1/4')]:s.arrow((pt[0],pt[1]+30),end,RED);s.text((pt[0]+end[0])/2+24,450,value,24);s.text(end[0],555,'Kırmızı',24,RED,'middle')
  s.note('A katkısı 1/4; B katkısı 1/8','Kırmızı görüldüğünde A payı: 2/3')
 else:return render_upper(s,lesson,grade)
 return s.finish()

def render_upper(s,lesson,grade):
 d=lesson['diagram'];k=d['kind']
 if k=='scatter':
  p=Plot(s,[0,6],[0,12]);
  for pt in d['points']:p.point(pt,color=GREEN)
  s.note('Her nokta aynı gözlemin (x,y) çiftidir.','Öğretim için kurgulanmış örnek veri')
 elif k=='extrapolation':
  p=Plot(s,[0,90],[0,60]);p.curve(lambda x:2*x-5,10,20,GREEN);p.line((20,35),(80,55),RED,'7 7');p.point((10,15),'veri');p.point((20,35));p.point((80,55),'?',RED,True);s.note('Veri: 10–20 arası     İstenen: 80','Kesikli çizgi bir kesin tahmin değildir.')
 elif k=='parallelogram-diagonal':
  pts=d['vertices'];p=Plot(s,[-1,14],[-1,8],axes=False,iso=True);p.polygon(pts,GREEN,'#1a353b');p.polygon([pts[0],pts[1],pts[2]],BLUE,'#22394d');p.line(pts[0],pts[2],GOLD);p.line((3,0),(3,6),MUTED,'6 4');s.text(*p.p(5,-.8),'10',27,INK,'middle');s.text(*p.p(3.3,3),'h=6',25);s.note('Toplam alan 60; iki üçgen 30 ve 30')
 elif k=='quadrilateral-inclusion':
  s.rect(40,215,640,390,'none',BLUE,15);s.text(360,252,'Paralelkenar',28,BLUE,'middle');s.circle(260,430,145,'none',GREEN);s.circle(460,430,145,'none',GOLD);s.text(205,405,'Dikdörtgen',24,GREEN,'middle');s.text(520,405,'Eşkenar',24,GOLD,'middle');s.text(520,435,'dörtgen',24,GOLD,'middle');s.text(360,440,'Kare',27,INK,'middle');s.note('Kapsama şeması: iki koşul birlikte')
 elif k=='concave':
  p=Plot(s,[-1,7],[-1,6],axes=False,iso=True);pts=d['points'];p.polygon(pts);v=pts[3];p.point(v,'İçbükey köşe',GOLD);s.note('Bu çizimde çökük iç açı 220°’dir.','Dönme sınıflandırmayı değiştirmez.')
 elif k=='polygon-diagonals':
  n=d['n'];pts=[(360+185*math.cos(-math.pi/2+2*math.pi*i/n),415+185*math.sin(-math.pi/2+2*math.pi*i/n)) for i in range(n)]
  for i in range(n):
   for j in range(i+1,n):
    if j-i not in [1,n-1]:s.line(*pts[i],*pts[j],'#315269',2)
  s.path(pts,GREEN,'none',4,True)
  for i,pt in enumerate(pts):s.circle(*pt,5,GOLD);s.text(360+(pt[0]-360)*1.15,425+(pt[1]-415)*1.15,str(i+1),24,GOLD,'middle')
  s.note('8(8−3)/2 = 20 köşegen')
 elif k=='cutout':
  p=Plot(s,[-1,14],[-1,10],axes=False,iso=True);p.polygon([(0,0),(12,0),(12,6),(9,6),(9,8),(0,8)]);p.line((9,8),(12,8),RED,'6 4');p.line((12,6),(12,8),RED,'6 4');s.text(*p.p(6,-.9),'12',27,INK,'middle');s.text(*p.p(-.7,4),'8',27);s.text(*p.p(10.5,7.2),'3×2',23,RED,'middle');s.note('12·8 − 3·2 = 90 birim²')
 elif k=='sine-wave':
  p=Plot(s,[0,2*math.pi],[-3,5]);p.curve(lambda x:d['a']*math.sin(d['m']*x)+d['k']);p.line((0,1),(2*math.pi,1),BLUE,'6 5');s.arrow(p.p(0,4.6),p.p(math.pi,4.6));s.text(*p.p(math.pi/2,4.3),'Periyot π',24,GOLD,'middle');p.point((math.pi/4,4),'4');p.point((3*math.pi/4,-2),'−2');s.note('Orta çizgi: y=1     Genlik: 3','x ekseni radyan cinsindedir.')
 elif k=='trig-roots':
  p=Plot(s,[0,2*math.pi],[-1.3,1.4]);p.curve(math.sin);p.line((0,.5),(2*math.pi,.5),BLUE,'5 5');p.point((math.pi/6,.5),'π/6');p.point((5*math.pi/6,.5),'5π/6');s.note('sinx=1/2, 0≤x<2π','x ekseni radyan cinsindedir.')
 elif k=='exponential-transform':
  p=Plot(s,[-2,2],[-15,5]);p.curve(lambda x:-2*3**x+4);p.line((-2,4),(2,4),BLUE,'6 6');p.point((0,2),'(0,2)');s.note('−2·3ˣ+4: azalan, daima 4’ten küçük')
 elif k=='inverse-exponential':
  p=Plot(s,[-1,9],[-1,9],iso=True);p.line((-1,-1),(9,9),MUTED,'5 5');p.curve(lambda x:2**x,-1,3.18,GREEN);p.curve(lambda x:math.log(x,2),.53,9,BLUE);p.point((3,8),'(3,8)',GREEN);p.point((8,3),'(8,3)',BLUE);s.note('y=2ˣ   ↔   y=log₂x','Simetri doğrusu y=x')
 elif k=='log-transform':
  p=Plot(s,[2,11],[-3,5]);p.line((4,-3),(4,5),GOLD,'6 5');p.curve(lambda x:math.log(x-4,2)+1,4.04,11);p.point((6,2),'(6,2)');s.note('log₂(x−4)+1 için x>4','Düşey asimptot x=4')
 elif k=='growth-model':
  vals=[500*1.2**i for i in range(5)]
  for i,v in enumerate(vals):
   x=75+i*122;h=v/1100*330;s.rect(x,600-h,72,h,GOLD if i==2 else '#35635f');s.text(x+36,586-h,f'{v:g}',21,INK,'middle');s.text(x+36,634,str(i),24,MUTED,'middle')
  s.note('t: dönem; N(t)=500·1,2ᵗ','Eşit fark değil, her dönemde ×1,2')
 elif k=='composition':
  s.boxes(d['steps'],255);s.boxes(d['other'],460);s.text(360,405,'Sıra değişince sonuç değişebilir.',25,MUTED,'middle');s.note('f∘g: 25      g∘f: 7')
 elif k=='quotient-hole':
  p=Plot(s,[-3,5],[-2,7]);p.curve(lambda x:x+1);p.point((1,2),'dışarıda',RED,True);s.note('(x²−1)/(x−1) = x+1, x≠1','Sadeleşme özgün tanımı genişletmez.')
 elif k=='exponential-basic':
  p=Plot(s,[-2,1.5],[-1,8]);p.curve(lambda x:4**x)
  for pt in d['points']:p.point(pt,f'({pt[0]},{pt[1]:g})')
  s.note('y=4ˣ > 0','Negatif girdi, negatif çıktı demek değildir.')
 elif k=='log-inverse-pair':
  s.text(360,240,'3⁴=81',44,GOLD,'middle');s.boxes(['Girdi: 4','Çıktı: 81'],320);s.boxes(['Çıktı: 4','Girdi: 81'],495);s.arrow((605,390),(605,495),BLUE);s.arrow((115,495),(115,390),GREEN);s.note('log₃81=4 · koordinatlar yer değiştirir.')
 elif k=='log-bases':
  s.table(['Taban','İç ifade','Logaritma'],[['10','0,001','−3'],['e','e²','2']],y=285,row=90);s.text(360,235,'10⁻³=0,001      e²=e²',28,INK,'middle');s.note('log: taban 10     ln: taban e')
 elif k=='log-product':
  s.text(360,245,'8 × 4 = 32',41,INK,'middle')
  for i in range(8):
   for j in range(4):s.rect(105+i*64,305+j*62,51,49,'#1f4545',GREEN,4)
  s.text(360,608,'2³ · 2² = 2⁵',35,GOLD,'middle');s.note('log₂8 + log₂4 = 3+2 = 5')
 elif k=='log-equation-domain':
  p=Plot(s,[-5,5],[-1,2],axes=False);p.line((-5,0),(5,0),MUTED);p.line((1,0),(5,0),GREEN);p.point((1,0),'1',open=True);p.point((-3,0),'−3 elenir',RED);p.point((3,0),'3 kalır',GOLD);s.text(360,245,'(x−1)(x+1)=8',31,INK,'middle');s.note('İki kök: ±3; özgün tanım x>1')
 elif k=='half-life':
  for i in range(4):
   y=235+i*94;w=480/(2**i);s.rect(130,y,w,50,'#315c59',GREEN,5);s.text(105,y+33,str(4*i)+' saat',21,MUTED,'end');s.text(620,y+33,f'{160/(2**i):g} birim',25,INK,'end')
  s.note('Her 4 saatte kalan miktar ×1/2','Mutlak kayıp her dönemde aynı değildir.')
 elif k=='sequence-map':
  p=Plot(s,[0,5],[0,11]);
  for i,v in zip(d['indices'],d['values']):p.line((i,0),(i,v),BLUE);p.point((i,v))
  s.note('aₙ=2n+1; yalnız pozitif tam sayı indeksleri','Noktalar arasında çizgiyle yeni terim eklenmez.')
 elif k=='recurrence':
  vals=[2]
  for i in range(3):vals.append(2*vals[-1]+1)
  s.boxes(list(map(str,vals)),310);s.text(360,515,'Her adım: önce ×2, sonra +1',29,GOLD,'middle');s.note('a₁=2    aₙ₊₁=2aₙ+1')
 elif k=='sequence-compare':
  for j,(vals,c) in enumerate([(d['arithmetic'],GREEN),(d['geometric'],BLUE)]):
   p=Plot(s,[0,5],[0,45],left=60+j*345,top=235,w=260,h=355)
   for i,v in enumerate(vals,1):p.line((i,0),(i,v),c);p.point((i,v),color=c)
  s.text(185,650,'Fark: +3',27,GREEN,'middle');s.text(535,650,'Oran: ×2',27,BLUE,'middle');s.note('İki ayrı dizi; x ekseni terim indeksi')
 elif k=='savings':
  vals=[20+5*i for i in range(6)]
  for i,v in enumerate(vals):
   x=75+99*i;h=v*6;s.rect(x,600-h,60,h,'#355e58',GREEN);s.text(x+30,585-h,str(v),26,INK,'middle');s.text(x+30,635,str(i+1),24,MUTED,'middle')
  s.note('Altıncı terim: 45    Altı terim toplamı: 195')
 elif k in ['angle-addition','double-angle']:
  p=Plot(s,[-1.3,1.3],[-1.3,1.3],iso=True);center=p.p(0,0);rr=p.w/2.6;s.circle(*center,rr,'none',MUTED)
  a=math.pi/4 if k=='angle-addition' else math.asin(.6);b=math.pi/6 if k=='angle-addition' else a
  for angle,col in [(a,GREEN),(a+b,GOLD)]:
   end=(math.cos(angle),math.sin(angle));p.line((0,0),end,col);p.line((end[0],0),end,col,'5 4');p.point(end,color=col)
  arc=[p.p(.6*math.cos(a+t*b/70),.6*math.sin(a+t*b/70)) for t in range(71)];s.path(arc,GOLD);s.text(360,195,'45° + 30° = 75°' if k=='angle-addition' else 'α + α = 2α',29,GOLD,'middle')
  s.note('sin75°=(√6+√2)/4' if k=='angle-addition' else 'sin2α=24/25, cos2α=7/25')
 elif k=='trig-factor':
  s.text(360,240,'sinx·(2cosx−1)=0',35,INK,'middle');s.arrow((360,270),(190,360),GREEN);s.arrow((360,270),(530,360),BLUE);s.rect(50,365,280,95,'#19393a',GREEN,10);s.rect(390,365,280,95,'#1d334a',BLUE,10);s.text(190,420,'sinx=0',31,INK,'middle');s.text(530,420,'cosx=1/2',31,INK,'middle');s.note('Bir çarpana bölmek sıfır dalını kaybettirir.','Her iki dalın çözümleri birleştirilir.')
 elif k=='coordinate-transform':
  p=Plot(s,[-4,4],[-3,4],iso=True);p.point((-3,2),'P');p.point((1,1),'P′');p.point((-1,1),'P″',BLUE);s.arrow(p.p(-3,2),p.p(1,1),GOLD);s.arrow(p.p(1,1),p.p(-1,1),BLUE);s.note('(−3,2) → (1,1) → (−1,1)','Öteleme (4,−1), sonra pozitif 90° dönme')
 elif k=='transform-order':
  p=Plot(s,[-5,5],[-1,5],iso=True);p.point((1,2),'P');p.point((-4,2),'Önce ötele',GREEN);p.point((2,2),'Önce yansıt',BLUE);p.line((-4,2),(2,2),MUTED,'4 5');s.note('Aynı işlemler, farklı sıra:','(−4,2) ≠ (2,2)')
 else:return render_calculus(s,lesson,grade)
 return s.finish()

def render_calculus(s,lesson,grade):
 d=lesson['diagram'];k=d['kind']
 if k=='limit-hole':
  p=Plot(s,[-1,5],[0,10]);p.curve(lambda x:x+1);p.point((2,3),'limit 3',open=True);p.point((2,9),'f(2)=9',BLUE);p.line((2,0),(2,9),MUTED,'5 5');s.note('Yakındaki değerler → 3','Tek noktadaki değer: 9')
 elif k=='limit-factor':
  p=Plot(s,[0,5],[0,9]);p.curve(lambda x:x+3);p.point((3,6),'(3,6)',open=True);s.note('(x²−9)/(x−3) = x+3, x≠3','x→3 iken limit 6; x=3 tanımsız')
 elif k=='continuity':
  p=Plot(s,[-2,3],[0,12]);p.curve(lambda x:x*x+2);p.point((1,3),'süreklilik için 3',GREEN);p.point((1,5),'5 seçilirse kopuk',RED,True);s.note('lim f(x) = f(1) = 3','x→1; tek noktayı tanımlamak tek başına yetmez.')
 elif k=='secant-tangent':
  p=Plot(s,[1,4.3],[0,19]);p.curve(lambda x:x*x);a=d['a'];h=d['h'];p.curve(lambda x:2*a*(x-a)+a*a,color=BLUE);m=((a+h)**2-a*a)/h;p.curve(lambda x:m*(x-a)+a*a,color=GOLD);p.point((a,a*a),'A');p.point((a+h,(a+h)**2),'B');s.note('Kesen eğimi: 6+h = 6,7','h→0: teğet eğimi 6')
 elif k=='cusp-slopes':
  p=Plot(s,[-3,3],[-1,4],iso=True);p.curve(abs);p.line((-2,2),(0,0),BLUE);p.line((0,0),(2,2),GOLD);p.point((0,0),'köşe');s.note('Sol türev −1; sağ türev +1','Süreklidir, fakat 0’da türevli değildir.')
 elif k=='product-rule':
  s.text(360,240,'h(x)=x²(x+1)',37,GOLD,'middle');s.boxes(['f′·g = 2x(x+1)','f·g′ = x²·1'],340);s.text(360,550,'h′(x)=3x²+2x',35,GREEN,'middle');s.note('İki değişimin katkısı toplanır.','Yalnız f′·g′ almak çarpım kuralı değildir.')
 elif k=='chain-rule':
  s.boxes(['x','u=3x−1','y=u⁴'],295);s.text(360,500,'dy/dx = 4u³ · 3',34,GOLD,'middle');s.text(360,568,'= 12(3x−1)³',34,GREEN,'middle');s.note('Dışın türevi × için türevi')
 elif k=='derivative-sign':
  p=Plot(s,[-1,5],[-4,8]);p.curve(lambda x:x*x-4*x+1);p.point((2,-3),'minimum');p.line((2,-4),(2,8),MUTED,'5 5');s.text(180,200,'x<2: azalan',26,BLUE,'middle');s.text(530,200,'x>2: artan',26,GREEN,'middle');s.note('f′(x)=2x−4','İşaret: − | 0 | +')
 elif k=='extrema-endpoints':
  p=Plot(s,[-2,4],[-1,11]);p.curve(lambda x:x*x,-1,3)
  for pt,t in [((-1,1),'uç: 1'),((0,0),'kritik: 0'),((3,9),'uç: 9')]:p.point(pt,t)
  s.note('[−1,3] üzerinde minimum 0, maksimum 9','Kapalı aralıkta uçlar da karşılaştırılır.')
 elif k=='cubic-skeleton':
  p=Plot(s,[-2.2,2.2],[-4.5,4.5]);p.curve(lambda x:x**3-3*x);p.point((-1,2),'yerel maks.');p.point((1,-2),'yerel min.');s.note('f(x)=x³−3x; f′(x)=3(x²−1)','Artan / azalan / artan: (−∞,−1) / (−1,1) / (1,∞)')
 elif k=='optimization-rectangle':
  p=Plot(s,[0,20],[0,110]);p.curve(lambda x:x*(20-x));p.point((10,100),'(10,100)');p.line((10,0),(10,100),MUTED,'5 5');s.note('Çevre 40 → kenarlar x ve 20−x','A(x)=x(20−x); en büyük alan 100')
 elif k=='antiderivatives':
  p=Plot(s,[-1.5,1.5],[-10,10])
  for c,col in [(-3,BLUE),(0,GREEN),(3,GOLD)]:p.curve(lambda x,c=c:2*x**3+c,color=col)
  s.note('2x³+C ailesinin türevi 6x²','Sabit farklı, her x’te eğim aynı')
 elif k=='substitution':
  s.text(360,240,'∫ 2x(x²+1)³ dx',37,GOLD,'middle');s.boxes(['u=x²+1','du=2x dx'],330);s.text(360,530,'∫u³ du = u⁴/4+C',34,GREEN,'middle');s.note('Sonuç: (x²+1)⁴/4+C','Türeve dön: 2x(x²+1)³')
 elif k=='riemann':
  p=Plot(s,[0,2.3],[0,5]);a,b=d['bounds'];n=d['parts'];dx=(b-a)/n
  for i in range(n):
   x=a+i*dx;y=(x+dx)**2;p.polygon([(x,0),(x+dx,0),(x+dx,y),(x,y)],BLUE,'#1d3348')
  p.curve(lambda x:x*x);s.note('Sağ uç: Δx=1/2, toplam 15/4','Artan x² için üst toplam; tam integral 8/3')
 elif k=='fundamental':
  p=Plot(s,[0,4],[0,9]);p.area(lambda x:2*x,1,3);p.curve(lambda x:2*x);p.point((1,2));p.point((3,6));s.note('∫₁³2x dx = [x²]₁³ = 9−1 = 8','Bir ilk fonksiyonun uçlardaki farkı')
 elif k=='integral-properties':
  s.line(85,420,640,420,MUTED)
  for x,t in [(100,'1'),(280,'2'),(620,'4')]:s.circle(x,420);s.text(x,460,t,30,INK,'middle')
  s.arrow((110,330),(270,330),GREEN);s.text(190,300,'∫₁² f = 3',28,GREEN,'middle');s.arrow((290,330),(610,330),BLUE);s.text(450,300,'∫₂⁴ f = 4',28,BLUE,'middle');s.text(360,570,'∫₁⁴ f = 3+4 = 7',36,GOLD,'middle');s.note('Yönlü integraller komşu aralıklarda toplanır.')
 elif k=='signed-area':
  p=Plot(s,[-1.5,1.5],[-1.5,1.5],iso=True);p.area(lambda x:x,-1,0,'#4a3036');p.area(lambda x:x,0,1);p.curve(lambda x:x);s.text(*p.p(-.65,-.25),'−1/2',25,RED,'middle');s.text(*p.p(.65,.25),'+1/2',25,GREEN,'middle');s.note('∫₋₁¹x dx = 0; geometrik alan = 1','İşaretli alan ile toplam alanı ayır.')
 elif k=='circle-center':
  p=Plot(s,[-8,5],[-3,9],iso=True);cx,cy=d['center'];r=d['radius'];center=p.p(cx,cy);s.circle(*center,r*p.w/(p.x1-p.x0),'none',GREEN);p.point((cx,cy));s.text(*p.p(cx-1.8,cy-1.3),'M(−2,3)',24,GOLD,'middle');p.line((cx,cy),(cx+r,cy),GOLD);p.point((cx+r,cy));s.text(*p.p(cx+2.5,cy+.8),'r=5',26,GOLD,'middle');s.note('(x+2)²+(y−3)²=25','Merkez (−2,3); yarıçap 5')
 elif k=='circle-line':
  p=Plot(s,[-6,6],[-6,6],iso=True);s.circle(*p.p(0,0),5*p.w/12,'none',GREEN);p.line((-6,3),(6,3),BLUE);p.line((0,0),(0,3),GOLD,'5 5');p.point((-4,3),'(−4,3)');p.point((4,3),'(4,3)');s.note('d=3 < r=5: iki kesişim','x²+3²=25 → x=±4')
 else:raise ValueError('Eksik özgün SVG modeli: '+k)
 return s.finish()
