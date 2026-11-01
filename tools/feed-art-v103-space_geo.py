def layers(labels,x=100,y=140,w=440,h=180):
 n=len(labels);s=''
 for i,v in enumerate(labels):s+=rect(x,y+h*i/n,w,h/n,c=['#142e41','#1d404b','#344c49','#263d51'][i%4],s=M,rx=0)+text(x+w-70,y+h*(i+.65)/n,v,26,G)
 return s
def draw_space_geo(k,a,c):
 if c['course']not in ['Astronomi','Coğrafya']:return None
 s='';family='space-structure'
 if k=='hr-track':s=axes(xlabel='sıcaklık ←',ylabel='ışınım gücü')+path('M230 305 Q480 335 490 200 Q480 135 360 135',G,5)+arrow(465,270,490,230,T)+cap('Evrim izi: durum değişimi, uzaysal rota değil');family='hr-evolution-track'
 elif k=='contracting-star':s=circ(180,230,90,c='none',s=B)+circ(480,230,50,s=G)+arrow(285,230,410,230,T)+''.join(arrow(480+60*math.cos(t),230+60*math.sin(t),480+100*math.cos(t),230+100*math.sin(t),G)for t in[0,1.6,3.2,4.8])+cap('Daralma → kütleçekim enerjisi → ışınım');family='stellar-contraction'
 elif k in ['nuclear-chain','isotope-lattice','nuclear-bottleneck','element-origins']:
  if k=='nuclear-chain':s=flow(['4 proton','ara basamaklar','helyum'])if a[0]=='pp'else flow(['3 helyum-4','ara basamak','karbon-12'])
  elif k=='isotope-lattice':s=table([['çekirdek','n yakalama','beta bozunma'],['(Z,N)','(Z,N+1)','(Z+1,N)']])
  elif k=='nuclear-bottleneck':s=flow(['çok sıcak','döteryum kırılır','soğuyunca kalır'])
  else:s=compare('ilk dakikalar','yıldız süreçleri',['H, He','az miktarda Li'],['C, O…','daha ağır çekirdekler'])
  s+=cap('Temsili nükleer süreç • tam tepkime zinciri değil');family='nuclear-reaction-sequence'
 elif k=='stellar-messengers':s=circ(220,230,100,s=B)+circ(220,230,30,s=G)+path('M220 230 L265 210 L245 180 L280 150 L300 170 L325 120',B)+arrow(220,230,550,290,T)+text(490,250,'nötrino',29,T)+cap('Merkezden bilgi: ışık ve nötrino aynı yol değil');family='stellar-messenger-path'
 elif k=='stellar-core-flash':s=circ(320,230,115,s=B)+circ(320,230,55,c='#493e30',s=G)+''.join(arrow(320+65*math.cos(t),230+65*math.sin(t),320+100*math.cos(t),230+100*math.sin(t),G)for t in[0,1,2,3,4,5])+cap('Dejenere çekirdek • sıcaklık / basınç tepkisi');family='stellar-core-section'
 elif k=='stellar-shells':
  for i,r in enumerate([115,96,77,58,39,20]):s+=circ(220,235,r,c=P,s=[B,T,G,R,M,W][i])
  for i,v in enumerate(a[0]):s+=text(465,130+i*38,v,27,[B,T,G,R,M,W][i])
  s+=cap('Büyük yıldızın son evreleri • katman şeması');family='onion-shell-section'
 elif k in ['binding-energy-curve','mass-radius-curve','rotation-curves','line-widths','density-reference']:
  s=axes()
  if k=='binding-energy-curve':s+=path('M100 310 Q170 145 350 145 Q450 150 550 190',B)+text(360,125,'demir grubu',28,G)+cap('Nükleon başına bağlanma • temsili eğri')
  elif k=='mass-radius-curve':s+=curve(lambda x:.8/(1+3*x),c=B)+text(510,355,'kütle →',26,M)+cap('Beyaz cüce • kütle artarken yarıçap küçülür.')
  elif k=='rotation-curves':s+=curve(lambda x:.8*(1-math.exp(-12*x)),c=G)+curve(lambda x:.7*math.exp(-1.7*x)+.1,c=B)+cap('Düz kalan gözlenen hız / beklenen düşüş')
  elif k=='line-widths':s+=curve(lambda x:.85-.6*math.exp(-((x-.5)/.08)**2),c=B)+curve(lambda x:.85-.6*math.exp(-((x-.5)/.2)**2),c=G)+cap('Aynı merkez, farklı çizgi genişliği')
  else:s+=text(320,190,'ρc = 3H² / 8πG',37,G)+text(320,280,'H değişirse başvuru yoğunluğu değişir.',26,B)+cap('Kritik yoğunluk bir başvuru değeridir.')
  family='astronomical-relation-graph'
 elif k=='energy-partition':s=flow(['çekirdek çöküşü','büyük pay: nötrino','az pay: ışık'])+cap('Nitel enerji paylaşımı • oranlı grafik değil');family='supernova-energy-path'
 elif k=='mass-threshold':s=line(100,255,550,255,B,8)+line(425,145,425,325,G,5)+text(425,125,'≈ 1,4 M☉',33,G)+text(210,200,'beyaz cüce kütlesi',27,B)+cap('Chandrasekhar sınırı • başlangıç yıldızı değil');family='stellar-mass-threshold'
 elif k in ['roche-lobes','accretion-nova','accretion-disc','blackhole-rings']:
  if k=='roche-lobes':s=path('M320 230 C200 40 45 200 150 315 C230 390 280 270 320 230 C420 85 565 170 515 270 C480 355 380 300 320 230',B)+circ(170,235,55,s=G)+circ(460,235,25,s=T)+arrow(320,230,420,235,G)
  elif k=='accretion-nova':s=circ(165,235,85,s=B)+circ(475,235,35,s=W)+path('M240 220 Q320 120 450 200',T,6)+ellipse(475,235,85,25,c='none',s=G)+text(475,335,'yüzey birikimi',27,G)
  elif k=='accretion-disc':s=ellipse(320,230,230,70,c='#39372e',s=G)+circ(320,230,60,c='#03070d',s=B)+arrow(480,230,410,230,T)+text(320,125,'ufkun dışındaki sıcak madde',28,G)
  else:s=circ(270,230,110,c='none',s=G)+circ(270,230,62,c='#03070d',s=B)+line(340,155,480,155,G)+text(490,135,'foton bölgesi',26,G)+line(330,255,500,280,B)+text(490,320,'olay ufku',27,B)
  s+=cap('Geometri temsili; gözlem fotoğrafı değil');family='compact-object-section'
 elif k=='rotating-disc-spectrum':s=circ(180,215,80,s=B)+arrow(100,215,100,125,B)+arrow(260,215,260,305,R)+axes(350,320,220,160)+path('M365 155 Q460 170 460 300 Q460 170 560 155',G)+cap('Yaklaşan / uzaklaşan yüzey → çizgi genişlemesi');family='stellar-rotation-spectrum'
 elif k=='hydrogen-states':s=compare('H I','H II',['proton + elektron','nötr atom'],['proton','iyonlaşmış'])+text(320,335,'H₂: iki atomlu molekül',30,T)+cap('Roma rakamı iyonlaşma durumunu belirtir.');family='ionization-comparison'
 elif k=='hyperfine-transition':s=compare('üst durum','alt durum',['spinler paralel','H I'],['spinler karşıt','21 cm foton'])+arrow(240,250,400,250,G)+cap('Nötr hidrojenin hiperince geçişi');family='atomic-spin-transition'
 elif k=='cloud-tracer':s=ellipse(320,230,210,95,s=B)+''.join(node(x,y,'H₂',M,25)for x,y in[(190,200),(280,270),(420,190)])+node(390,280,'CO',G,28)+arrow(420,300,540,335,T)+cap('CO çizgisi → moleküler gaz için dolaylı iz');family='molecular-cloud-tracer'
 elif k=='mass-light-bars':s=table([['sistem','ışık','kütle'],['A','3','3'],['B','3','8']])+cap('Özgün sayısal örnek • farklı kütle/ışık oranı');family='mass-luminosity-table'
 elif k=='cluster-velocities':
  for x,y,dx,dy in[(170,160,60,40),(420,150,-60,40),(210,305,45,-30),(480,280,-70,-20),(330,225,30,50)]:s+=ellipse(x,y,25,12,s=B)+arrow(x,y,x+dx,y+dy,G)
  s+=cap('Galaksi hareketleri → kümenin toplam çekimi');family='cluster-motion-map'
 elif k=='expanding-grid':
  for i,(x,step)in enumerate([(90,28),(365,48)]):
   for j in range(4):s+=line(x+j*step,155,x+j*step,155+3*step,B,2)+line(x,155+j*step,x+3*step,155+j*step,B,2)
   s+=text(x+1.5*step,340,'a=1'if i==0 else'a=2',30,G)
  s+=arrow(230,235,330,235,T)+cap('Eş hareketli noktaların göreli uzaklıkları');family='cosmological-grid'
 elif k=='transparent-universe':s=compare('önce','sonra',['serbest elektron','sık saçılma'],['atom oluşumu','ışık serbestleşir'])+wave(65,320,220,15,3,B)+arrow(355,320,580,320,G)+cap('Yeniden birleşme → saydamlaşma');family='cosmic-transparency'
 elif k=='sky-patches':
  s=ellipse(320,230,240,110,s=M)
  for i in range(11):
   x=110+i*41;y=225+35*math.sin(i*1.8);s+=ellipse(x,y,24,20,c=R if i%2 else B,s=R if i%2 else B)
  s+=cap('CMB farkları büyütülmüş; gerçek gökyüzü verisi değil');family='schematic-sky-map'
 elif k=='cosmic-network':
  ps=[(80,230),(180,150),(230,300),(350,190),(430,320),(550,210),(465,130)];s=network(['']*7,[(0,1),(0,2),(1,3),(2,3),(3,4),(4,5),(3,6),(6,5)],ps)+cap('İpliksi yoğunluklar ve aradaki boşluklar');family='large-scale-filament-map'
 elif k=='homogeneous-isotropic':s=compare('homojenlik','izotropi',['farklı konumlar','benzer özellik'],['aynı noktadan','farklı yönler'])+cap('Her yerde benzer / her yönde benzer');family='cosmological-symmetry'
 elif k in ['pore-network','grain-packing','rock-fractures','pore-speed','well-screen']:
  s=rect(70,135,500,200,s=M)
  if k=='pore-network':
   for x in[145,250,400,500]:s+=circ(x,230,30,s=B)
   s+=line(175,230,220,230,T,16)+text(195,315,'bağlı',28,T)+text(450,315,'yalıtık',28,B)
  elif k=='grain-packing':
   for x,y in[(135,200),(260,265),(390,200),(515,265)]:s+=circ(x,y,50,s=B)
   for x,y in[(210,185),(325,265),(455,180)]:s+=circ(x,y,17,s=G)
  elif k=='rock-fractures':s+=path('M110 145 L220 210 L180 325 M220 210 L385 250 L520 150 M385 250 L450 330',T,10)
  elif k=='well-screen':s+=rect(290,130,70,210,s=B)+''.join(line(300,y,350,y,G,4)for y in range(175,325,18))+arrow(150,230,280,230,T)+arrow(490,230,370,230,T)
  else:s+=arrow(120,230,520,230,T)+text(320,175,'n = 0,25 → v = q/n = 4q',29,G)
  s+=cap({'pore-network':'Porozite miktar; geçirgenlik bağlantı da ister.','grain-packing':'İnce taneler büyük boşlukları doldurabilir.','rock-fractures':'Sonradan açılan çatlak → ikincil porozite','pore-speed':'Kesit akısı ≠ gözenek içi akış hızı','well-screen':'Suyu alırken formasyon tanelerini sınırlar.'}[k]);family='porous-material-section'
 elif k=='darcy-column':s=rect(180,195,280,100,s=B)+rect(130,125,50,170,s=T)+rect(460,175,50,120,s=T)+arrow(210,245,430,245,G)+text(320,155,'Δh / L',33,G)+cap('Darcy: Q = K A Δh/L');family='hydraulic-head-column'
 elif k in ['aquifer-section','coastal-aquifer']:
  s=layers(['geçirgen','az geçirgen','akifer'])
  if k=='coastal-aquifer':s+=poly([(110,320),(540,220),(540,320)],B,3,fill='#1e495c')+line(380,120,380,300,G,7)+text(450,130,'deniz →',28,B)
  elif a[0]=='confined':s+=line(330,120,330,300,G,6)+line(290,150,370,150,T,4)+text(210,115,'basınçlı su',28,T)
  else:s+=rect(185,185,180,15,s=G)+path('M185 175 Q270 140 365 175',T,5)+text(250,115,'askıda su',28,T)
  s+=cap('Hidrojeolojik kesit • ölçekli arazi ölçümü değil');family='aquifer-cross-section'
 elif k in ['sediment-transport','grain-capacity','hjulstrom-curve','h l-curve']:
  if k=='sediment-transport':s=line(75,310,570,310,M,5)+''.join(circ(130+i*90,290,12,s=G)for i in range(5))+''.join(circ(x,y,5,c=B,s=B)for x,y in[(160,160),(260,200),(370,140),(490,220)])+arrow(100,120,540,120,T)+cap('Yatak yükü / askı / çözünmüş yük')
  elif k=='grain-capacity':s=compare('yeterlilik','kapasite',['en büyük tane','boyut sınırı'],['toplam yük','miktar sınırı'])+circ(170,280,35,s=G)+''.join(circ(410+i*30,280,10,s=T)for i in range(5))+cap('Taşıma özellikleri farklı büyüklüklerdir.')
  else:s=axes(xlabel='tane boyu →')+path('M105 140 Q240 335 365 255 Q460 200 550 130',B)+text(175,120,'kil',28,G)+text(340,330,'kum',28,T)+cap('Koparma eşiği • nitel Hjulström eğilimi')
  family='sediment-transport-model'
 elif k in ['braided-river','alluvial-fan']:
  if k=='braided-river':
   for i in range(4):s+=path(f'M70 {170+i*35} Q210 {110+i*65} 320 {220+i*12} T570 {150+i*48}',B,8)
   s+=ellipse(270,225,50,18,s=G)+ellipse(440,250,45,15,s=G)+cap('Çok kollu yatak / aradaki birikim adaları')
  else:s=poly([(100,130),(315,200),(550,330),(90,330),(315,200)],M,4,fill='#173340')+''.join(line(315,200,x,330,B,3)for x in[120,210,300,390,480])+arrow(315,130,315,195,G)+cap('Vadi çıkışı → eğim azalması → yayılan birikim')
  family='fluvial-landform-plan'
 elif k in ['sedimentary-section','geologic-age','intrusions','xenoliths']:
  s=layers(['üst','orta','alt'])
  if k=='sedimentary-section':
   if a[0]=='crossbeds':s+=''.join(line(x,200,x+65,250,G,3)for x in range(100,490,65))
   else:s+=''.join(circ(160+i*70,170+j*55,4+j*4,s=G)for j in range(3)for i in range(5))
  elif k=='geologic-age':
   if a[0]=='inclusion':s+=''.join(poly([(x,235),(x+25,220),(x+35,250),(x,235)],G,3)for x in[150,260,370])
   elif a[0]=='crosscut':s+=poly([(290,335),(345,140),(380,140),(325,335)],G,3,fill='#5d5337')
   else:s+=path('M100 205 q40 -25 80 0 t80 0 t80 0 t80 0 t120 0',G,5)
  elif k=='intrusions':
   if a[0]=='laccolith':s+=path('M180 255 Q320 115 460 255 Z',G,3,fill='#514733')
   else:s+=rect(130,225,365,25,c='#514733',s=G,rx=0)+poly([(290,335),(345,140),(380,140),(325,335)],G,3,fill='#514733')
  else:s=rect(90,135,460,200,c='#514733',s=G)+''.join(poly([(x,y),(x+40,y-15),(x+25,y+30),(x,y)],B,3,fill=P)for x,y in[(160,200),(300,270),(430,195)])
  s+=cap({'sedimentary-section':'İç yapı • tabaka kaydı','geologic-age':'Göreli yaş ilişkisi; mutlak tarih değil','intrusions':'Sokulumun katmanlarla ilişkisi','xenoliths':'Magma içinde korunmuş yabancı kaya parçaları'}[k]);family='geological-layer-section'
 elif k in ['volcano-profile','pillow-lava','bubble-viscosity','magma-fractionation']:
  if k=='volcano-profile':
   pts=[(70,330),(180,290),(320,255),(460,290),(570,330)]if a[0]=='shield'else[(130,330),(280,175),(360,175),(510,330)]
   s=poly(pts,B,5,fill='#173340')+cap('Geniş düşük eğim: kalkan'if a[0]=='shield'else'Püskürük yığını: cüruf konisi')
  elif k=='pillow-lava':s=''.join(ellipse(x,y,65,35,s=B)for x,y in[(170,290),(300,290),(430,290),(230,225),(365,225),(300,165)])+cap('Su altında soğuma → yastıksı lav kütleleri')
  elif k=='bubble-viscosity':s=compare('az viskoz','çok viskoz',['kolay akış','kabarcık çıkışı'],['zor akış','gaz tutulabilir'])+cap('Silis ve sıcaklık gibi etkenler birlikte')
  else:s=rect(120,130,400,205,s=B)+''.join(poly([(x,270),(x+20,245),(x+40,270),(x+20,295),(x,270)],G,3)for x in[170,270,370])+arrow(320,200,320,305,T)+cap('Kristal ayrılır → kalan ergiyiğin bileşimi değişir.')
  family='igneous-process-section'
 elif k in ['seafloor-stripes','seafloor-age','ridge-transform','subduction-earthquakes','fault-stages','rupture-patch']:
  if k=='seafloor-stripes':
   for i in range(10):s+=rect(80+i*48,150,48,170,c=B if int(abs(i-4.5))%2 else P,s=M,rx=0)
   s+=line(320,130,320,340,G,6)+arrow(290,120,120,120,T)+arrow(350,120,520,120,T)+cap('Sırtın iki yanında simetrik manyetik kayıt')
  elif k=='seafloor-age':s=bars(['sırt','orta','uzak'],[1,3,6])+cap('Temsili göreli yaş • sırttan uzaklaşınca artar.')
  elif k=='subduction-earthquakes':s=layers(['kabuk','manto'])+poly([(100,175),(260,185),(520,320)],B,12)+''.join(circ(280+i*40,200+i*22,5,c=G,s=G)for i in range(6))+cap('Deprem odakları → dalan levha boyunca derinlik')
  elif k=='ridge-transform':s=poly([(220,115),(220,230),(420,230),(420,340)],B,8)+line(100,230,540,230,M,2,'7 5')+arrow(250,210,385,210,G)+arrow(385,250,250,250,T)+cap('Aktif dönüşüm kesimi sırtlar arasındadır.')
  elif k=='fault-stages':s=compare('birikme','kırılma',['elastik eğilme','gerilim artışı'],['ani kayma','kısmi geri dönüş'])+path('M90 310 L160 270 L200 310 M410 310 L410 280 L470 280',G,5)+cap('Deprem döngüsünün şematik iki aşaması')
  else:s=rect(130,130,380,200,s=M)+path('M170 300 L250 250 L320 210 L440 160',R,6)+circ(250,250,8,c=G,s=G)+text(320,355,'odak noktası ≠ bütün kırılma alanı',27,G)+cap('Kırılma bir yüzeye yayılır.')
  family='tectonic-motion-section'
 else:raise ValueError('space_geo '+k)
 return s,family
DRAWERS.append(draw_space_geo)
