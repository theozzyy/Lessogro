def draw_physical(k,a,c):
 if c['course']not in ['Fizik','Kimya']:return None
 s='';family='physical-model'
 if k in ['distribution-curve','damping-curves','decay-pair','phase-boundary','nernst-curve','blackbody-curves','binding-curves']:
  s=axes(xlabel='temsili ölçek')
  if k=='distribution-curve':
   if a[0]=='fermi':s+=curve(lambda x:1/(1+math.exp(18*(x-.5))),c=B)+curve(lambda x:1/(1+math.exp(7*(x-.5))),c=G)+cap('Fermi doluluğu: sıcaklık artınca kenar yumuşar')
   else:s+=curve(lambda x:15*x*x*math.exp(-7*x*x),c=B)+cap('Maxwell sürat dağılımı • tek bir hız değil')
  elif k=='damping-curves':
   s+=curve(lambda x:.4+.4*math.exp(-3*x)*math.cos(12*x),c=B)+curve(lambda x:.4+.4*math.exp(-6*x)*(1+6*x),c=T)+cap('Mavi: salınımlı • mint: kritik sönümlü')
  elif k=='decay-pair':s+=curve(lambda x:math.exp(-3*x),c=B)+curve(lambda x:math.exp(-6*x),c=G)+cap('Genlik e⁻ᵝᵗ • enerji e⁻²ᵝᵗ')
  elif k=='phase-boundary':s+=curve(lambda x:.9*(1-x*x),c=B)+text(250,260,'süperiletken',28,T)+text(450,140,'normal',28,R)+cap('T–B sınırı • temsili, maddeye bağlı')
  elif k=='nernst-curve':s+=line(120,150,520,310,B)+text(320,120,'E = E° − (RT/nF) ln Q',28,G)+cap('ln Q artarken E azalır; T sabit')
  elif k=='blackbody-curves':s+=curve(lambda x:.5*math.exp(-((x-.65)/.2)**2),c=B)+curve(lambda x:.95*math.exp(-((x-.35)/.13)**2),c=G)+cap('Daha sıcak → tepe daha kısa dalga boyunda')
  family='physical-function-graph'
 elif k in ['scattering','bragg-rays','diffraction-spots']:
  if k=='diffraction-spots':
   s=rect(380,110,190,235,s=M)+arrow(50,230,250,230,G)+rect(255,180,25,100,s=T)
   for dx,dy in[(0,0),(-45,0),(45,0),(0,-55),(0,55),(-45,-55),(45,55)]:s+=circ(475+dx,230+dy,7,c=B,s=B)
   s+=cap('Elektron demeti → kristal → kırınım izleri')
  elif k=='bragg-rays':s=line(110,220,550,220,T)+line(110,300,550,300,T)+arrow(90,120,270,220,B)+arrow(270,220,450,120,B)+arrow(150,120,390,300,G)+arrow(390,300,570,120,G)+cap('Paralel düzlemler • 2d sin θ = nλ')
  else:s=arrow(60,260,310,260,B)+node(320,260,'e',T)+arrow(330,260,535,130,G)+arrow(330,260,510,325,T)+text(500,105,'foton λ′ ≥ λ',27,G)+cap('Compton: enerji ve momentum paylaşılır.')
  family='ray-path'
 elif k in ['wave-arrow','wavelength-pair','uncertainty-pair','mass-speed']:
  if k=='wave-arrow':s=wave(60,220,480,35,4)+arrow(200,300,500,300,G)+text(320,135,a[0],37,G)+cap('Foton momentumu • dalga boyu ile ters')
  elif k=='wavelength-pair':s=wave(70,170,470,30,2,B)+wave(70,290,470,30,4,T)+cap('p iki katına → de Broglie λ yarıya')
  elif k=='uncertainty-pair':s=compare('konum','momentum',['dar Δx','yerelleşme'],['geniş Δp','dağılım'])+text(320,330,'Δx Δp ≥ ℏ/2',34,G)+cap('Ölçüm aygıtı kusuruna indirgenmez.')
  else:s=bars(['hafif: m','ağır: 4m'],[2,1])+cap('Aynı T • tipik sürat ∝ 1/√m')
  family='wave-distribution-comparison'
 elif k in ['energy-levels','energy-ladder','split-levels','energy-transition','population-levels','occupancy','orbital-levels']:
  if k=='split-levels':
   s=line(80,235,240,235,B,6)+arrow(250,235,330,235)+''.join(line(370,y,560,y,T,5)for y in[155,235,315])+cap('Alan yok → alan var • Zeeman ayrılması')
  elif k=='orbital-levels':
   s=text(320,125,a[1],29,G)
   vals=a[0]
   for i,v in enumerate(vals):
    x=110+i*130;y=285-(i//2)*65;s+=line(x-40,y,x+40,y,B,4)
    if v:s+=arrow(x-12,y+20,x-12,y-25,T)
    if v==2:s+=arrow(x+12,y-25,x+12,y+20,T)
   s+=cap('Seçilmiş orbitaller • tam doluluk tablosu değil')
  else:
   vals=([1,4,9]if k=='energy-levels'else[1,2,3,4]if k in ['energy-ladder','occupancy']else[1,5,8]if k=='energy-transition'else[1,3]);maximum=max(vals)
   for i,v in enumerate(vals):
    y=345-210*v/maximum;s+=line(190,y,475,y,B,5)+text(135,y+8,str(v),27,G)
    if k=='population-levels':s+=''.join(circ(220+j*28,y-14,5,c=G,s=G)for j in range([3,8][i]))
    if k=='occupancy'and i<3:s+=arrow(285,y+15,285,y-20,T)+arrow(325,y-20,325,y+15,T)
   if k=='energy-transition':s+=arrow(510,135,510,315,G)
   s+=cap({'energy-levels':'Kutu: Eₙ/E₁ = n²','energy-ladder':'Ardışık kuantum aralığı hf','energy-transition':'İç kabuk boşluğu dolarken foton yayılır.','population-levels':'Üst düzey nüfusu dengeye göre artırılır.','occupancy':'Her duruma sınırsız elektron yığılmaz.'}[k])
  family='energy-state-diagram'
 elif k=='box-width':s=compare('L','L/2',['enerji E₁','geniş kuyu'],['enerji 4E₁','dar kuyu'])+rect(75,210,170,75,c='none',s=B)+rect(435,210,85,75,c='none',s=G)+cap('Sonsuz kuyu • aynı parçacık kütlesi');family='quantum-well-width'
 elif k=='barrier-wave':s=axes()+rect(275,140,100,190,c='#243b4b',s=M,rx=0)+wave(95,260,175,22,3,B)+wave(385,260,160,8,3,T)+line(95,260,550,260,G,2,'5 5')+cap('E < engel yüksekliği • geçiş olasılığı sıfır değil');family='barrier-transmission'
 elif k=='probe-surface':s=poly([(70,310),(570,310)],T,8)+path('M270 120 L320 245 L370 120',B,5)+arrow(320,255,320,300,G)+text(470,245,'küçük aralık',28,G)+cap('Tünelleme akımı mesafeye çok duyarlı');family='instrument-section'
 elif k in ['spin-projections','coupled-angular']:
  s=arrow(220,300,220,145,B)+arrow(440,145,440,300,T)+text(220,125,'+ℏ/2',31,B)+text(440,335,'−ℏ/2',31,T)+cap('Spin ölçüm izdüşümleri'if k=='spin-projections'else'Yörüngesel L ile spin S etkileşebilir.')
  if k=='coupled-angular':s+=circ(320,230,55,c='none',s=G)+arrow(375,230,360,195,G)
  family='angular-state-vectors'
 elif k=='spectrum':
  s=axes(xlabel='temsili tayf')
  mode=a[0]
  if mode=='brems':s+=curve(lambda x:2*x*math.exp(-4*x),c=B)+cap('Sürekli X-ışını dağılımı • frenleme')
  elif mode=='ir-fingerprint':s+=poly([(90+4.6*i,145+sum(125*math.exp(-((i-p)/2)**2)for p in[7,19,29,43,50,61,69,80,87,95]))for i in range(101)],B)+cap('IR parmak izi • gerçek ölçüm değil')
  elif mode=='carbonyl':s+=path('M95 145 L260 145 Q280 145 285 285 Q290 145 310 145 L550 145',B)+text(400,255,'C=O bandı',28,G)+cap('Bandın konumu moleküler çevreye bağlı')
  else:s+=line(200,320,200,150,B,5)+line(430,320,430,150,G,5)+arrow(390,230,235,230,T)+cap('Daha fazla perdeleme → daha düşük δ')
  family='spectral-trace'
 elif k=='photon-emission':s=wave(50,200,130,20,2)+node(270,220,'*',G,33)+arrow(320,220,390,220)+wave(420,185,170,20,2,T)+wave(420,275,170,20,2,T)+cap('Uyarılmış yayım • uyumlu ikinci foton');family='stimulated-wave-pair'
 elif k=='field-exclusion':
  s=circ(320,230,75,s=T)+line(70,125,570,125,B,3)+line(70,335,570,335,B,3)
  for y,route in[(180,125),(230,110),(280,345)]:s+=path(f'M70 {y} C200 {y} 220 {route} 320 {route} S440 {y} 570 {y}',B,3)
  s+=cap('Meissner etkisi • alan çizgileri dışarı yönelir.');family='magnetic-field-exclusion'
 elif k in ['parallel-axes','radial-masses','gyroscope']:
  if k=='parallel-axes':s=rect(160,160,320,135,s=B)+line(245,120,245,335,G,4,'7 5')+line(410,120,410,335,T,4,'7 5')+text(320,140,'d',30,G)+cap('Paralel eksen: I = Icm + Md²')
  elif k=='radial-masses':
   for x,r in[(170,35),(465,95)]:
    s+=circ(x,235,r,c='none',s=M)+node(x,235,'•',G,12)
    for ang in[0,math.pi/2,math.pi,3*math.pi/2]:s+=circ(x+r*math.cos(ang),235+r*math.sin(ang),12,c=B,s=B)
   s+=cap('Aynı kütle, farklı eksen uzaklığı → farklı I')
  else:s=ellipse(320,240,120,35,c='none',s=B)+arrow(320,240,320,120,G)+arrow(320,240,470,190,T)+text(350,120,'L',31,G)+text(495,185,'τ',31,T)+cap('Tork → açısal momentum yön değişimi')
  family='rotational-geometry'
 elif k=='flow-regimes':s=rect(65,135,510,75,s=M)+rect(65,260,510,75,s=M)+''.join(line(85,y,550,y,B,2)for y in[150,173,195])+''.join(wave(85,y,460,13,3,T)for y in[275,297,320])+cap('Laminer / türbülanslı • Re = ρvD/η');family='fluid-streamlines'
 elif k=='mach-cone':s=poly([(95,125),(540,230),(95,335)],B,4)+''.join(circ(x,230,r,c='none',s=T)for x,r in[(180,90),(280,65),(380,40)])+arrow(540,230,590,230,G)+cap('Kaynak sürati dalga süratinden büyük');family='wavefront-envelope'
 elif k=='pv-cycle':
  s=axes(xlabel='V',ylabel='P');gamma=1.4;ratio=1.4**(1/(gamma-1));v3=2*ratio;v4=ratio
  xy=lambda v,p:(90+100*(v-1),335-145*p)
  for lo,hi,fn,col in[(1,2,lambda v:1.4/v,B),(2,v3,lambda v:1.4*2**(gamma-1)/v**gamma,T),(v3,v4,lambda v:1/v,B),(v4,1,lambda v:v4**(gamma-1)/v**gamma,T)]:s+=poly([xy(lo+(hi-lo)*i/60,fn(lo+(hi-lo)*i/60))for i in range(61)],col)
  s+=text(380,130,'mavi: izoterm',27,B)+text(380,170,'mint: adyabat',27,T)+cap('İdeal gaz için hesaplanmış P–V çevrimi');family='thermodynamic-cycle'
 elif k=='wall-gradient':s=rect(240,125,165,210,s=M)+''.join(line(240+33*i,125,240+33*i,335,B,2)for i in range(1,5))+arrow(80,230,555,230,G)+text(120,160,'Tₕ',33,R)+text(520,160,'T꜀',33,B)+cap('Isı akısı ∝ ΔT / kalınlık');family='transport-gradient'
 elif k=='radiative-balance':s=circ(320,230,75,c='#3c3c2f',s=G)+''.join(arrow(320+80*math.cos(t),230+80*math.sin(t),320+130*math.cos(t),230+130*math.sin(t),G)for t in[0,1,2,3,4,5])+text(320,240,'ε < 1',32,G)+cap('Gerçek yüzey: yayım εσT⁴');family='radiating-surface'
 elif k=='interferometer':s=arrow(65,230,300,230,B)+line(280,260,340,200,G,6)+arrow(310,225,310,125,T)+arrow(320,230,520,230,T)+line(275,115,345,115,M,7)+line(535,200,535,260,M,7)+arrow(310,240,310,330,B)+cap('Işın ayırıcı → iki yol → yeniden birleşim');family='optical-instrument-plan'
 elif k=='orbital-overlap':s=ellipse(255,210,45,75,c='none',s=B)+ellipse(385,210,45,75,c='none',s=T)+line(220,240,420,240,G,5)+text(320,335,'σ: eksen boyunca • π: yan yana',27,G)+cap('Hizalama korunur'if a[0]=='sigma-pi'else'Dönme π örtüşmesini bozar.');family='orbital-geometry'
 elif k in ['electron-accounting','equilibrium-bars','sign-bridge','nmr-scale','rate-grid','isotope-rate']:
  if k=='electron-accounting':s=text(320,165,'NH₄⁺: N için',33,G)+text(320,240,'5 − 0 − 4 = +1',42,B)+cap('Değerlik − yalnız elektron − bağ payı')
  elif k=='equilibrium-bars':s=text(320,160,a[0],33,G)+text(320,250,'Kf = [ML₂] / ([M][L]²)',31,B)+cap('Tanımlanan denge için oluşum sabiti')
  elif k=='sign-bridge':s=compare('hücre','serbest enerji',[a[0]], [a[1]])+text(320,315,'ΔG = −nFE',34,T)+cap('Aynı tepkime yönü için')
  elif k=='nmr-scale':s=table([['cihaz','Δν','δ'],['200 MHz','200 Hz','1 ppm'],['500 MHz','500 Hz','1 ppm']])+cap('δ = Δν / ν₀ × 10⁶')
  elif k=='rate-grid':s=table([['[RX]','[Nu]','hız'],['1','1','v'],['2','1','2v'],['2','2','4v']])+cap('Basit SN2 • sabit sıcaklık ve ortam')
  else:s=bars(['C–H','C–D'],[1,.2])+cap('Temsili hız oranı • her tepkimeye sabit değil')
  family='chemical-quantitative-table'
 elif k in ['reference-cell','lewis-adduct','substitution','reaction-profile','elimination','cycloaddition','coupled-equilibria','lewis-molecule','hybrid-orbitals','aromatic-ring','chair-ring','newman-pair']:
  if k=='reference-cell':s=rect(65,195,180,130,s=B)+rect(395,195,180,130,s=T)+line(150,145,150,265,G,6)+line(480,145,480,265,G,6)+line(150,145,480,145,M)+node(320,145,'V',G)+text(150,355,'referans',27,B)+text(480,355,'örnek',27,T)
  elif k=='lewis-adduct':s=flow(['NH₃ :','elektron çifti','BF₃'])+path('M140 170 Q320 80 500 170',T)+text(320,325,'Lewis bazı → Lewis asidi',29,G)
  elif k=='reaction-profile':s=axes()+path('M100 290 Q175 100 250 260 Q320 330 390 150 Q460 80 545 285',B)+text(310,330,'ara ürün',27,G)
  elif k=='substitution':s=arrow(80,230,260,230,T)+node(320,230,'C',G)+line(350,230,480,230,R)+arrow(485,230,565,230,R)+text(125,185,'Nu',29,T)+text(500,185,'ayrılan',27,R)
  elif k=='elimination':s=flow(['C–H + C–X','tek basamak','C=C'])+text(320,135,'Baz H alır; X ayrılır.',29,G)
  elif k=='cycloaddition':s=poly([(95,150),(135,195),(95,240),(135,285)],B)+line(250,185,250,265,T,6)+arrow(300,230,360,230)+poly([(420,170),(490,170),(530,230),(490,290),(420,290),(380,230),(420,170)],G)
  elif k=='coupled-equilibria':s=flow(a[:3])+text(320,135,'Yan denge iyonu tüketir.',28,G)
  elif k=='lewis-molecule':
   s=node(320,230,a[0].replace('BF₃','B'),G,40)
   if a[0]=='BF₃':
    for ang in[0,2.094,4.188]:
     x=320+130*math.cos(ang);y=230+100*math.sin(ang);s+=line(320,230,x,y,B)+node(x,y,'F',T)
   else:s+=node(470,230,'O',T)+line(355,220,440,220,B)+line(355,240,440,240,B)+circ(280,205,5,c=G,s=G)
  elif k=='hybrid-orbitals':
   n=a[0];s=node(320,230,'C',G)
   for i in range(n):
    ang=2*math.pi*i/n;s+=arrow(320,230,320+145*math.cos(ang),230+100*math.sin(ang),B)
   s+=text(320,350,'sp²: 120°'if n==3 else'sp: 180°',31,T)
  elif k=='aromatic-ring':
   n=a[0];pts=[(320+110*math.cos(2*math.pi*i/n),230+100*math.sin(2*math.pi*i/n))for i in range(n)];s=poly(pts+[pts[0]],B)+circ(320,230,55,c='none',s=G)+text(320,240,str(n)+'π',32,G)
  elif k=='chair-ring':s=poly([(110,250),(230,250),(300,165),(490,210),(400,290),(230,250)],B,6)+line(110,250,300,165,B,6)+cap('Sandalye • üç boyutlu yerleşimin şeması')
  else:
   for i,ang in enumerate(a):
    x=170+i*300;s+=circ(x,230,52,c='none',s=M)
    for j in range(3):
     t=2*math.pi*j/3;s+=line(x,230,x+95*math.cos(t),230+95*math.sin(t),B)
     t+=math.radians(ang);s+=line(x+52*math.cos(t),230+52*math.sin(t),x+95*math.cos(t),230+95*math.sin(t),T)
    s+=text(x,350,str(ang)+'°',28,G)
  if k not in ['chair-ring','newman-pair']:s+=cap('Bağlar / süreç temsili; atom ölçeği değil')
  family='molecular-structure-process'
 elif k in ['missing-molecular-peak','resolved-mass-peaks','isotope-satellites','nmr-neighbor-splitting','spin-combinations','paired-multiplets','equivalent-protons']:
  if k=='spin-combinations':s=table([['spinler','toplam'],['↑↑','+1'],['↑↓ / ↓↑','0 (iki yol)'],['↓↓','−1']])+cap('İdeal üçlü şiddetleri 1 : 2 : 1')
  elif k=='equivalent-protons':s=node(320,230,'C',G)+''.join(line(320,230,x,y,B)+node(x,y,'H',T)for x,y in[(170,230),(390,140),(390,320)])+cap('Eşdeğer H’ler birbirini ayrıca yarmaz.')
  else:
   s=axes(xlabel='temsili tayf')
   peaks={'missing-molecular-peak':[(.18,.6),(.36,.9),(.55,.35)],'resolved-mass-peaks':[(.48,.8),(.54,.75)],'isotope-satellites':[(.45,.9),(.52,.2)],'nmr-neighbor-splitting':[(.4,.4),(.5,.8),(.6,.4)],'paired-multiplets':[(.18,.25),(.24,.75),(.3,.75),(.36,.25),(.65,.4),(.71,.8),(.77,.4)]}[k]
   for x,y in peaks:s+=line(85+470*x,330,85+470*x,330-195*y,B,5)
   if k=='missing-molecular-peak':s+=text(490,175,'M⁺ yok',29,R)
   s+=cap({'missing-molecular-peak':'Kolay parçalanma molekül iyonunu gizleyebilir.','resolved-mass-peaks':'Aynı nominal kütle, ayrı kesin kütle','isotope-satellites':'M ve M+1 • izotop katkısı','nmr-neighbor-splitting':'İki eşdeğer komşu → n+1 = 3 çizgi','paired-multiplets':'İki çokluda aynı çizgi aralığı J'}[k])
  family='analytical-spectrum'
 elif k=='ion-neutral-fork':s=flow(['M⁺·','bağ kırılması','iyon + nötr'])+arrow(440,285,510,335,T)+text(250,335,'tayfta: yük taşıyan parça',28,G)+cap('Her iki parça pozitif olmak zorunda değil');family='charge-accounting'
 elif k in ['cip-priority','cip-branches','rs-viewpoint','configuration-vs-rotation']:
  if k=='cip-priority':s=table([['atom / izotop','öncelik'],['O / C','O önce'],['²H / ¹H','²H önce']])+cap('İlk atomun numarası; izotopta kütle')
  elif k=='cip-branches':s=compare('ilk atom','sonraki tabaka',['C = C','eşitlik'],['ilk fark','yüksek öncelik'])+cap('Toplam grup büyüklüğüyle sıralama yapılmaz.')
  elif k=='configuration-vs-rotation':s=compare('konfigürasyon','optik dönme',['R / S','uzaysal sıra'],['+ / −','ölçülen özellik'])+cap('R → (+) diye genel bir kural yok')
  else:s=node(320,230,'C',G)+node(320,125,'1',B)+node(430,290,'2',B)+node(210,290,'3',B)+line(320,230,320,315,M,2,'5 5')+text(350,350,'4 arkaya',28,M)+path('M370 130 Q525 230 410 310',T)+cap('4 arkadayken 1→2→3 saat yönü: R')
  family='stereochemical-priority'
 else:raise ValueError('physical '+k)
 return s,family
DRAWERS.append(draw_physical)
