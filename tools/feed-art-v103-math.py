def draw_math(k,a,c):
 if c['course']!='Matematik':return None
 k={'krylov-span':'krylov-basis','arnoldi-projection':'arnoldi-basis','residual-distance':'gmres-minimum'}.get(k,k)
 s='';family='analytic-graph'
 if k in ['vectors','projection','basis-arrows','eigen-axes','vector-iteration']:
  s=axes(130,320,390,205)
  vs={'vectors':[(2,0),(1,2),(0,2)],'projection':[(3,1.5),(3,0)],'basis-arrows':[(2,0),(0,2),(2,2)],'eigen-axes':[(3,0),(0,1)],'vector-iteration':[(2,1),(4,1),(8,1),(16,1)]}[k]
  scale=22 if k=='vector-iteration'else 90
  for i,(x,y)in enumerate(vs):s+=arrow(130,320,130+x*scale,320-y*scale,[B,T,G,R][i%4])
  if k=='projection':s+=line(400,185,400,320,M,2,'6 5')
  s+=cap({'vectors':'v₂ − proj(v₂) → önceki yöne dik','projection':'P(Pv) = Pv • yeniden izdüşüm aynı','basis-arrows':'Üç ok: üçüncüsü ilk ikisinin toplamı','eigen-axes':'Simetrik A: dik özvektör yönleri','vector-iteration':'A = diag(2,1) • baskın x yönü'}[k]);family='vector-plane'
 elif k=='rank-bars':s=bars(['sütun','rank','serbest'],[4,3,1])+cap('Rank + nullity = 4');family='rank-accounting'
 elif k=='linear-map':s=flow(['(1, −1)','A ile çarp','(0, 0)'])+text(320,325,'A = [[1,1],[0,0]]',29)+cap('Sıfıra giden yön: x₁ + x₂ = 0');family='linear-collapse'
 elif k=='svd-shapes':
  s=circ(115,225,55,s=B)+arrow(180,225,230,225)+ellipse(310,225,80,30,s=T)+arrow(400,225,440,225)+f'<g transform="rotate(-30 520 225)">{ellipse(520,225,70,27,s=G)}</g>'+text(115,325,'Vᵀ',30,B)+text(310,325,'Σ',30,T)+text(520,325,'U',30,G)+cap('Döndür / yansıt → ölçekle → döndür / yansıt');family='shape-transform'
 elif k=='matrix-pair':s=compare('A','AᵀA',['0   2','1   0'],['1   0','0   4'])+cap('Tekil değerler: √1 ve √4 → 1, 2');family='matrix-comparison'
 elif k in ['contours','tangent-contours']:
  if k=='tangent-contours':s=ellipse(300,230,145,75,s=B)+line(120,145,500,335,T)+circ(380,270,8,c=G,s=G)+arrow(380,270,420,190,G)+text(480,155,'∇f ∥ ∇g',28,G)
  elif a[0]=='positive':s=''.join(ellipse(320,230,r,r*.55,c='none',s=B)for r in[40,80,120])+text(320,335,'x² + 2y² > 0 (x,y ≠ 0)',27,T)
  else:s=axes(90,235,460,115)+path('M120 150 Q320 320 520 150',B)+path('M120 320 Q320 150 520 320',R)+text(320,340,'f(x,y) = x² − y²',30,G)
  s+=cap('Yön ve eğrilik birlikte okunur.');family='contour-section'
 elif k=='sensitivity':s=compare('girdi farkı','çıktı farkı',['küçük Δb','A sabit'],['büyüyen Δx','Ax = b'])+arrow(250,265,390,165,R)+cap('Koşul sayısı duyarlılığı sınırlar.');family='sensitivity-amplifier'
 elif k in ['newton','secant']:
  xy=lambda x,y:(90+300*(x-1),240-50*y)
  s=axes(90,240,470,125)+poly([xy(1+i*.014,(1+i*.014)**2-3)for i in range(101)],B)
  slope,intercept=(4,-7)if k=='newton'else(3,-5)
  s+=poly([xy(1.05,slope*1.05+intercept),xy(2.2,slope*2.2+intercept)],G)+circ(*xy(2,1),7,c=T,s=T)
  if k=='secant':s+=circ(*xy(1,-2),7,c=T,s=T)+text(320,120,'iki nokta: 1 ve 2',28,T)
  else:s+=text(320,120,'f(x)=x²−3 • x₀=2',28,G)
  s+=text(320,350,'yeni tahmin: 1,75'if k=='newton'else'yeni tahmin: 5/3',28,T)+cap('Doğrunun sıfırını yeni tahmin olarak kullan.');family='root-iteration'
 elif k=='quadrature':
  s=axes();fn=lambda x:.2+.6*x*x
  n=4 if a[0]=='trapezoid'else 2
  for i in range(n):
   x0=i/n;x1=(i+1)/n
   if a[0]=='trapezoid':s+=poly([(85+470*x0,330),(85+470*x0,330-205*fn(x0)),(85+470*x1,330-205*fn(x1)),(85+470*x1,330)],T,2,fill='#123d40')
  s+=curve(fn,c=B)+cap('Yamuk parçaları'if a[0]=='trapezoid'else'Üç düğüm → ikinci derece parabol yaklaşımı')
  if a[0]=='simpson':s+=''.join(circ(85+470*x,330-205*fn(x),8,c=G,s=G)for x in[0,.5,1])
  family='numerical-area'
 elif k=='extrapolation':s=table([['yaklaşım','ağırlık'],['A(h/2)','4'],['A(h)','−1'],['birleştir','÷ 3']])+cap('O(h²) baş hata terimini gideren birleşim');family='extrapolation-weights'
 elif k in ['sequence-cluster','subsequence']:
  s=axes()
  vals=a[0]
  for i,v in enumerate(vals):s+=circ(110+i*75,230-65*v,8,c=T if k=='subsequence'and i%2==0 else B,s=B)+text(110+i*75,353,i+1,25,M)
  s+=cap('Kuyrukta terimler birbirine yaklaşır.'if k=='sequence-cluster'else'1, −1, 1, −1… → 1 alt dizisi');family='sequence-dots'
 elif k in ['intervals','nested-intervals']:
  s=''
  ranges=[(0,1,False),(0,1,True)]if k=='intervals'else[(-v,v,True)for v in a[0]]
  for i,(lo,hi,closed)in enumerate(ranges):
   y=150+i*78;left,right=(160,480)if k=='intervals'else(320+lo*80,320+hi*80);s+=line(left,y,right,y,[B,T,G][i],7)+circ(left,y,8,c=B if closed else P,s=B)+circ(right,y,8,c=B if closed else P,s=B)
   s+=text(320,y+40,('(0,1)'if not closed else'[0,1]')if k=='intervals'else['%90','%95','%99'][i],26,M)
  s+=cap('ℝ’de kompakt: kapalı ve sınırlı'if k=='intervals'else'Aynı veri ve yöntem • daha yüksek güven');family='interval-bands'
 elif k=='row-swap':s=compare('önce','sonra',['0x + 2y = 4','3x + y = 5'],['3x + y = 5','0x + 2y = 4'])+cap('Denklem kümesi korunur; satır sırası değişir.');family='matrix-row-operation'
 elif k=='vector-field':
  for i in range(-2,3):
   for j in range(-1,2):
    x=320+i*80;y=235+j*70;u,v=(i,j)if a[0]=='radial'else(-j,i)
    if u or v:s+=arrow(x,y,x+u*18,y+v*18,T,3)
  s+=cap('F = (x,y): dışarı akış'if a[0]=='radial'else'F = (−y,x): yerel dönme');family='field-grid'
 elif k=='boundary-region':
  s=ellipse(320,245,200,80,c='#103b42',s=T)+path('M120 245 Q320 50 520 245',B,3)+arrow(470,285,405,311,G)+arrow(320,230,320,130,B)+text(340,125,'n',28,B)+cap('Yönlü sınır ↔ iç bölge'if a[0]=='plane'else'Yüzey normali ↔ uyumlu sınır yönü');family='oriented-boundary'
 elif k in ['sampling-distributions','distribution-curve']:
  s=axes(xlabel='x')
  if k=='sampling-distributions':
   for sd,col in[(.28,B),(.15,T),(.075,G)]:s+=curve(lambda x,sd=sd:.8*math.exp(-((x-.5)/sd)**2),c=col)
   s+=cap('Temsili ortalama dağılımları: n = 1, 4, 16')
  else:
   fn=(lambda x:math.exp(-3*x))if a[0]=='exponential'else(lambda x:math.exp(-((x-.4)/.18)-math.exp(-((x-.4)/.18))))
   s+=curve(fn)+cap('Üstel bekleme yoğunluğu, x ≥ 0'if a[0]=='exponential'else'Gumbel yoğunluğu • temsili ölçek')
  family='probability-density'
 elif k=='error-bars':s=bars(['n=4','n=16','n=64'],[4,2,1])+cap('σ = 8 → standart hata σ/√n');family='sampling-error-bars'
 elif k=='confidence-intervals':
  s=line(320,110,320,350,G,3,'6 5')+text(320,100,'sabit parametre',27,G)
  for i,(lo,hi)in enumerate([(200,380),(245,410),(170,295),(275,450),(150,360)]):s+=line(lo,145+i*43,hi,145+i*43,R if hi<320 else B,6)
  s+=cap('Örnek aralıklar • kapsama uzun dönem özelliği');family='repeated-intervals'
 elif k in ['euler-tangent','midpoint-step']:
  if k=='euler-tangent':s=axes()+poly([(100+3000*t,340-95*(2*math.exp(3*t)-1))for t in[i*.0015 for i in range(101)]],B)+line(100,245,400,188,G)+circ(400,188,7,c=G,s=G)+text(320,130,'h=0,1 → Euler: 2,6',29,G)
  else:s=axes()+curve(lambda x:.18+.68*x*x,c=B)+line(125,290,440,195,G)+node(125,290,'0',T,17)+node(440,195,'1',G,17)+arrow(125,290,280,243,T)+text(325,130,'yarım adımda eğim',28,T)
  s+=cap('Başlangıç eğimi → tam adım'if k=='euler-tangent'else'Ön tahmin → ara eğim → yeni değer');family='ode-stage-geometry'
 elif k=='error-order':s=table([['adım','küresel hata'],['h','≈ C·h'],['h/2','≈ C·h/2']])+cap('Euler • düzgün problem, asimptotik bölge');family='error-scaling'
 elif k=='ivp-family':
  s=axes()
  for v,col in[(.03,B),(.06,T),(.1,G)]:s+=curve(lambda x,v=v:v*math.exp(2*x),c=col)
  s+=cap('u′ = 2u • u(0) ayrı bir eğri seçer');family='solution-family'
 elif k=='uniqueness-gate':s=flow(['başlangıç','uygun koşul','tek çözüm'])+text(320,325,'Yeterli koşul ≠ zorunlu koşul',29,T)+cap('Koşul yoksa otomatik çokluk sonucu çıkmaz.');family='existence-condition'
 elif k=='blowup-curve':s=axes()+curve(lambda x:.1/(.5-x),0,.4,w=350)+line(525,120,525,330,R,3,'6 5')+text(500,355,'t = 1/2',26,R)+cap('u(t) = 2/(1−2t) • soldan yaklaşım');family='finite-asymptote'
 elif k in ['rk-weights','embedded-weights','history-weights']:
  rows=([['k₁','1'],['k₂','2'],['k₃','2'],['k₄','1']])if k=='rk-weights'else([['fᵢ','3/2'],['fᵢ₋₁','−1/2']])if k=='history-weights'else[['aynı aşamalar','b ağırlıkları'],['aynı aşamalar','b̂ ağırlıkları'],['iki sonuç farkı','hata tahmini']]
  s=table([['hesap','katkı']]+rows)+cap('Toplam eğim / 6 → RK4'if k=='rk-weights'else'AB2: yeni ara aşama yerine geçmiş'if k=='history-weights'else'İki farklı mertebe, ortak hesaplar');family='weighted-stage-table'
 elif k=='adaptive-nodes':
  s=axes()+curve(lambda x:.25+.6/(1+math.exp(-15*(x-.5))))
  for x in[0,.2,.35,.42,.47,.5,.53,.57,.65,.8,1]:s+=circ(85+470*x,330-205*(.25+.6/(1+math.exp(-15*(x-.5)))),5,c=G,s=G)
  s+=cap('Kabul edilen düğümler eşit aralıklı değildir.');family='adaptive-grid'
 elif k=='implicit-loop':s=flow(['uᵢ','uᵢ₊₁ denklemi','çözüm'])+path('M470 290 Q320 355 275 285',T)+text(320,135,'uᵢ₊₁ = uᵢ + h f(tᵢ₊₁,uᵢ₊₁)',28,G)+cap('Yeni bilinmeyen sağ tarafta da bulunur.');family='implicit-feedback'
 elif k=='root-disk':s=circ(320,225,105,c='none',s=M)+node(425,225,'1',T,18)+circ(290,200,9,c=B,s=B)+circ(490,185,9,c=R,s=R)+text(520,145,'|r| > 1',27,R)+cap('|r| ≤ 1; sınırdaki kökler basit');family='complex-root-disk'
 elif k=='two-timescales':s=axes()+curve(lambda x:.6*math.exp(-25*x)+.2*math.exp(-x),c=G)+curve(lambda x:.2*math.exp(-x),c=T)+cap('Hızlı sönüm + yavaş değişim → sertlik');family='separated-timescales'
 elif k=='derivative-stencil':s=timeline(['x−h','x','x+h'])+text(320,325,'[f(x+h)−f(x−h)] / 2h',31,T)+cap('Merkezî fark • uygun düzgünlükte O(h²)');family='centered-stencil'
 elif k=='error-balance':s=axes(xlabel='adım h')+path('M110 130 Q155 280 310 300',B)+path('M310 300 Q460 295 550 130',R)+text(175,335,'yuvarlama',26,B)+text(465,335,'kesme',26,R)+cap('Temsili toplam hata: en küçük h en iyi değil');family='competing-error-curves'
 elif k in ['spline-joint','spline-boundary','interpolation-weights','runge-oscillation','periodic-join']:
  s=axes()
  if k=='runge-oscillation':
   xs=[-1+i/5 for i in range(11)];ys=[1/(1+25*x*x)for x in xs];ws=[(-1)**i*math.comb(10,i)for i in range(11)]
   def interp(x):
    for t,v in zip(xs,ys):
     if abs(x-t)<1e-12:return v
    return sum(w*v/(x-t)for t,v,w in zip(xs,ys,ws))/sum(w/(x-t)for t,w in zip(xs,ws))
   points=[-1+i/100 for i in range(201)]
   s+=poly([(85+235*(x+1),300-90/(1+25*x*x))for x in points],B)+poly([(85+235*(x+1),300-90*interp(x))for x in points],R)
  elif k=='periodic-join':s+=curve(lambda x:.5+.25*math.sin(4*math.pi*x),c=T)+line(85,120,85,330,G,2,'5 5')+line(555,120,555,330,G,2,'5 5')
  else:
   def spline(x):
    u=x if x<=1 else 2-x
    return 1.5*u-.5*u**3
   fn=(lambda x:1-(x-1)**2)if k=='interpolation-weights'else spline
   s+=poly([(90+230*x,330-180*fn(x))for x in[i/100 for i in range(201)]],B)
   for x in[0,1,2]:s+=circ(90+230*x,330-180*fn(x),7,c=G,s=G)
   if k=='spline-joint':s+=text(320,110,'f, f′ ve f″ sürekli',30,T)+line(320,165,320,330,M,2,'5 5')
   elif k=='spline-boundary':s+=text(320,110,'f″(a) = f″(b) = 0',30,T)+circ(90,330,13,c='none',s=T)+circ(550,330,13,c='none',s=T)
   else:s+=text(320,110,'Düğümde: p(xᵢ) = yᵢ',30,T)
  s+=cap({'spline-joint':'Hesaplanan doğal kübik spline','spline-boundary':'Doğal uç koşulu: birinci türev değil','interpolation-weights':'Aynı polinom, farklı hesaplama formülü','runge-oscillation':'Mavi: 1/(1+25x²) • kırmızı: derece 10','periodic-join':'Başlangıç ve bitiş periyodik birleşir.'}[k]);family='interpolating-curves'
 elif k=='chebyshev-projection':
  s=path('M110 225 A210 110 0 0 1 530 225',B)+line(110,325,530,325,M)
  for i in range(9):
   ang=math.pi*i/8;x=320+210*math.cos(ang);y=225-110*math.sin(ang);s+=circ(x,y,5,c=G,s=G)+line(x,y,x,325,T,2)+circ(x,325,5,c=T,s=T)
  s+=cap('Eş açılardan izdüşüm → uçlarda sık düğüm');family='semicircle-projection'
 elif k in ['krylov-basis','arnoldi-basis','gmres-minimum','restart-blocks','precondition-map']:
  s=flow({'krylov-basis':['b','Ab','A²b','A³b'],'arnoldi-basis':['Aqⱼ','izdüşüm çıkar','normalize'],'gmres-minimum':['Krylov uzayı','min ‖b−Ax‖','yaklaşık x'],'restart-blocks':['m aşama','yeniden başlat','m aşama'],'precondition-map':['Ax=b','M⁻¹A x','M⁻¹b']}[k])+cap({'krylov-basis':'Gerilen alt uzay • bağımsızlık garanti değil','arnoldi-basis':'Ortogonal taban aşama aşama kurulur.','gmres-minimum':'Küçük artık ≠ koşulsuz küçük çözüm hatası','restart-blocks':'Daha az bellek; yakınsama değişebilir.','precondition-map':'Amaç: daha uygun koşullu eşdeğer sistem'}[k]);family='krylov-process'
 else:raise ValueError('math '+k)
 return s,family
DRAWERS.append(draw_math)
