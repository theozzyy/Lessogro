def membrane(y=220):return line(60,y-10,580,y-10,B,4)+line(60,y+10,580,y+10,B,4)+''.join(line(x,y-10,x,y+10,M,2)for x in range(70,580,16))
def cell(x=320,y=230,rx=120,ry=95):return ellipse(x,y,rx,ry,c='#0e2b3a',s=B)
def yantibody(x,y,col=B):return poly([(x-25,y-40),(x,y-10),(x+25,y-40),(x,y-10),(x,y+35)],col,6)
def draw_life(k,a,c):
 if c['course']not in ['Biyoloji','Tıp']:return None
 s='';family='cellular-section'
 if k=='membrane-topology':s=membrane(185)+circ(320,285,40,s=T)+text(320,295,'iç',28,T)+arrow(320,240,320,165,G)+text(320,130,'hücre dışı',30,G)+cap('Vezikül lümeni → dış yüzeyle aynı taraf')
 elif k=='golgi-polarity':s=''.join(path(f'M{200-i*8} {160+i*30} Q320 {195+i*30} {440+i*8} {160+i*30}',B,10)for i in range(5))+arrow(120,135,215,150,T)+arrow(435,305,530,325,G)+text(100,180,'cis',29,T)+text(540,280,'trans',29,G)+cap('ER’den kabul → işleme → dağıtım')
 elif k=='organelle-section':s=cell()+''.join(path(f'M190 {160+i*28} q70 -45 120 0 t120 0',T,9)for i in range(5))+cap('Düz ER • ribozomsuz tüpsü ağ')
 elif k in ['filament-mesh','microtubule-track']:
  if k=='filament-mesh':
   s=cell(320,230,240,110)
   for i in range(7):s+=line(100+i*65,150,165+i*53,310,T,3)+line(100+i*65,310,165+i*53,150,B,3)
   s+=cap('Ara filament ağı • mekanik dayanım')
  else:s=rect(80,215,480,35,s=B,rx=15)+''.join(ellipse(x,232,10,17,c='none',s=M)for x in range(100,550,25))+node(350,165,'yük',G,33)+line(350,195,350,215,T)+arrow(220,125,460,125,T)+cap('Mikrotübül → motor proteine taşıma yolu')
 elif k=='cell-junction':
  s=rect(70,135,215,200,s=B)+rect(355,135,215,200,s=T)
  mode=a[0]
  if mode=='tight':s+=''.join(line(285,y,355,y,G,7)for y in[160,180,200])+arrow(320,115,320,150,R)+line(305,145,335,145,R,4)
  elif mode=='gap':s= s+rect(270,215,100,35,s=G)+arrow(235,232,405,232,G)
  else:s+=rect(275,205,20,60,s=G)+rect(345,205,20,60,s=G)+line(295,220,345,220,G)+line(295,250,345,250,G)+line(160,170,275,230,M)+line(365,230,480,300,M)
  s+=cap({'tight':'Hücreler arası yolu sınırlar.','gap':'Küçük moleküller için komşu kanal','desmosome':'Mekanik bağ → hücre iskeletine tutunma'}[mode])
 elif k=='integrin-bridge':s=membrane()+rect(295,180,50,100,s=G)+''.join(line(90,130+i*16,550,130+i*16,T,3)for i in range(3))+''.join(line(320,280,x,335,B,3)for x in[130,220,430,520])+text(480,195,'dış ağ',28,T)+text(470,325,'iskelet',28,B)+cap('İntegrin → dış matriks / iç iskelet bağlantısı')
 elif k in ['molecular-switch','phosphate-cycle','photo-switch']:
  labs=a if k!='phosphate-cycle'else['protein','protein–P'];s=box(70,185,185,labs[0],B,80)+box(385,185,185,labs[1],T,80)+arrow(270,205,370,205,G)+arrow(370,255,270,255,T)
  s+=cap({'molecular-switch':'GDP / GTP • G-protein anahtarı','phosphate-cycle':'Fosforilasyon ≠ her zaman etkinleştirme','photo-switch':'Kırmızı / uzak kırmızı ışıkla dönüşüm'}[k]);family='reversible-molecular-switch'
 elif k in ['receptor-dimer','membrane-gate','receptor-location']:
  s=membrane()
  if k=='receptor-dimer':s+=rect(245,155,35,130,s=T)+rect(330,155,35,130,s=T)+circ(305,145,25,s=G)+text(320,330,'dimerleşme → işaret',28,G)
  elif k=='membrane-gate':s+=rect(260,175,45,90,s=T)+rect(335,175,45,90,s=T)+circ(245,150,18,s=G)+arrow(320,125,320,325,T)
  else:s+=circ(170,145,15,s=G)+arrow(185,160,360,290,G)+ellipse(430,290,75,35,s=T)+text(430,300,'reseptör',26,T)
  s+=cap('Ligandın türü ve reseptörün yeri önemlidir.');family='signal-membrane-section'
 elif k=='signal-fanout':
  s=node(320,135,'1',G)
  n=5 if a[0]=='cAMP'else 9
  for i in range(n):
   x=75+490*i/(n-1);s+=arrow(320,165,x,265,B,2)+circ(x,285,10,c=T,s=T)
  s+=text(320,335,a[0],30,G)+cap('Temsili çoğalma • sabit biyolojik oran değil');family='biochemical-amplification'
 elif k in ['nucleosome-chain','dna-marks','chromatin-open-close']:
  if k=='dna-marks':s=line(85,225,550,225,B,6)+line(85,255,550,255,T,6)+''.join(line(x,225,x,255,M,3)for x in range(100,550,28))+''.join(line(x,225,x,170,G)+text(x,145,'CH₃',26,G)for x in[160,320,480])+cap('Baz dizisi korunurken kimyasal işaret eklenir.')
  else:
   positions=[(130,240),(250,240),(370,240),(490,240)]if k=='nucleosome-chain'else[(130,200),(210,240),(130,290),(440,175),(500,250),(440,320)]
   s=poly(positions,B,4)+''.join(circ(x,y,30,s=G)+path(f'M{x-35} {y} q35 -50 70 0 q-35 50 -70 0',T,3)for x,y in positions)+cap('DNA histon çevresinde paketlenir.'if k=='nucleosome-chain'else'Sık / açık paketlenme • erişim değişebilir.')
  family='chromatin-organization'
 elif k in ['trna-loading','ribosome-sites','translation-stop','translation-initiation']:
  if k=='trna-loading':s=path('M180 300 L180 235 L145 210 L180 185 L180 145 L220 145 L220 185 L255 210 L220 235 L220 300 Z',B)+circ(350,150,25,s=G)+arrow(335,170,230,160,G)+text(440,240,'aminoasil–tRNA',28,T)+text(445,280,'sentetaz',28,T)
  elif k=='ribosome-sites':s=ellipse(320,235,235,85,s=B)+''.join(box(150+i*115,205,100,v,[G,T,B][i],60)for i,v in enumerate(['E','P','A']))+arrow(490,330,160,330,G)+text(320,135,'tRNA geçişi',30,T)
  elif k=='translation-stop':s=rect(90,245,460,50,s=B)+text(320,280,'… UAA …',32,G)+path('M280 235 L280 160 L360 160 L360 235',T,6)+text(320,130,'salıverme faktörü',28,T)
  else:s=flow(['eIF2','başlatma kompleksi','çeviri hızı'])+text(320,135,'Düzenlenen basamak: başlangıç',28,G)
  s+=cap('Protein sentezinde ayrı görevler');family='translation-machinery'
 elif k=='dna-repair':
  mode=a[0];s=line(80,185,560,185,B,5)+line(80,265,560,265,T,5)
  for i in range(12):s+=line(95+i*40,185,95+i*40,265,R if i==6 else M,3)
  s+=rect(315,175,60,100,c='none',s=G)+arrow(345,150,345,115,G)+text(220,335,{'proofread':'polimeraz geri kontrolü','mismatch':'eşleşme hatası onarımı','excision':'hasarlı parçayı çıkarma'}[mode],28,G)+cap('İşaretlenen bölge → doğru kopyayla tamamlama');family='dna-repair-section'
 elif k=='protein-recycling':s=flow(['protein–Ub','proteazom','peptitler'])+text(320,135,'Ub: ubikuitin etiketi',29,G)+cap('Protein miktarı kontrollü yıkımla da düzenlenir.');family='protein-turnover'
 elif k=='message-decay':s=axes()+curve(lambda x:math.exp(-3*x),c=B)+curve(lambda x:math.exp(-x),c=G)+cap('mRNA kararlılığı → üretim süresini etkiler');family='message-survival-graph'
 elif k=='day-night-strips':s=strips([('8 saat',[('ışık',110),('gece',220)]),('12 saat',[('ışık',165),('gece',165)]),('16 saat',[('ışık',220),('gece',110)])])+cap('Gece süresi • türler aynı yanıtı vermez.');family='photoperiod-strips'
 elif k in ['plant-orientation','root-nodule-exchange','plant-nutrient-arrows','mycorrhiza-section']:
  if k=='plant-orientation':
   s=line(320,180,320,300,T,6)+ellipse(270,190,50,20,s=T)+ellipse(370,165,50,20,s=T)
   if a[0]=='gravity':s+=path('M320 300 Q350 320 350 350',B,6)+arrow(500,150,500,320,G)+text(500,125,'g',30,G)
   else:s+=line(430,125,430,340,M,8)+path('M320 270 Q480 270 420 230 Q370 190 445 180 Q475 150 430 130',T,6)
  elif k=='root-nodule-exchange':s=path('M200 125 L200 320 M200 210 L110 270 M200 260 L285 315',B,6)+circ(240,290,27,s=G)+arrow(290,190,520,190,T)+arrow(520,270,290,270,G)+text(435,155,'karbon',28,T)+text(435,315,'bağlı azot',28,G)
  elif k=='plant-nutrient-arrows':s=path('M290 335 L290 170 M290 245 Q180 200 220 145 M290 230 Q390 210 415 135',T,7)+arrow(95,120,270,170,G)+arrow(500,285,330,285,B)+text(140,325,'ışık → enerji',27,G)+text(485,335,'mineral / konak',26,B)
  else:
   s=rect(120,140,400,190,s=B)
   if a[0]=='ecto':s=rect(100,120,440,230,c='none',s=T)+s+''.join(line(x,120,x-30,90,T,3)for x in range(140,530,60))
   else:s+=path('M320 330 L320 190 M320 220 L240 170 M320 220 L400 170 M320 265 L245 225 M320 265 L395 225',T,5)
   s+=text(320,365,'dış kılıf'if a[0]=='ecto'else'hücre içinde dallanma',29,T)
  s+=cap('Temsili bitki / kök ilişkisi');family='plant-functional-section'
 elif k in ['thin-filament-gate','crossbridge-cycle']:
  if k=='thin-filament-gate':s=''.join(circ(110+i*48,245,22,s=B)for i in range(10))+path('M90 220 Q320 180 560 220',T,6)+circ(320,185,25,s=G)+text(320,145,'Ca²⁺ → troponin',29,G)+cap('Tropomiyozin konumu → bağlanma yeri açılır.')
  else:s=flow(['ATP bağlanır','köprü ayrılır','yeni çevrim'])+cap('ATP’nin bağlanması ile hidrolizi aynı olay değil');family='muscle-molecular-cycle'
 elif k in ['antigen-presentation','selection-funnel','immune-contact']:
  if k=='antigen-presentation':s=cell(170,245,100,75)+cell(470,245,100,75)+box(260,200,120,'MHC',G,70)+text(320,160,'antijen parçası',28,T)+cap('T hücresi → sunulan antijen / MHC bağlamı')
  elif k=='selection-funnel':s=poly([(115,130),(525,130),(375,300),(265,300),(115,130)],B)+''.join(circ(170+i*60,155,10,s=T)for i in range(6))+arrow(320,310,320,345,G)+cap('Timus seçimi • uygun yanıt / öz tolerans')
  else:s=cell(175,230,95,80)+cell(470,230,95,80)+arrow(280,230,360,230,R)+cap('Sitotoksik yanıt • antikor salgısı değil')
  family='immune-cell-interaction'
 elif k in ['antibody-shape','antibody-regions']:
  if k=='antibody-regions':s=yantibody(320,250,B)+text(150,170,'değişken uç',28,T)+arrow(230,185,290,205,T)+text(485,315,'sabit bölge',28,G)+arrow(425,300,330,280,G)
  else:
   n=a[1]
   for i in range(n):
    ang=2*math.pi*i/n;x=320+75*math.cos(ang);y=235+65*math.sin(ang);s+=f'<g transform="rotate({i*360/n} {x} {y})">{yantibody(x,y,T)}</g>'
   if n==2:s+=path('M395 270 Q320 285 245 200',G,3)+text(320,325,'bağlayıcı J zinciri',26,G)
   s+=text(320,125,a[0],33,G)+cap('Şematik antikor düzeni • ölçekli yapı değil')
  family='antibody-topology'
 elif k=='spleen-section':s=ellipse(320,230,200,100,c='#382d31',s=R)+''.join(circ(x,y,25,s=W)for x,y in[(220,210),(330,260),(420,200)])+text(320,125,'kırmızı / beyaz pulpa',29,G)+cap('Kan süzme / bağışıklık bölgeleri');family='organ-functional-section'
 elif k in ['villus-routes','tubule-exchange','redcell-exchange']:
  if k=='villus-routes':s=path('M160 340 L160 215 Q160 115 320 115 Q480 115 480 215 L480 340',B)+line(320,160,320,340,T,10)+line(260,185,260,340,R,6)+line(380,185,380,340,R,6)+text(320,385,'merkezde lenf kılcalı',28,T)
  elif k=='tubule-exchange':s=rect(260,120,120,220,s=B)+arrow(290,185,110,185,G)+arrow(110,275,290,275,T)+text(110,155,'Na⁺ geri',28,G)+text(115,320,'K⁺ lümene',28,T)+cap('Aldosteron → geç distal nefron etkileri')
  else:s=cell(320,235,130,90)+arrow(190,195,80,195,B)+arrow(80,280,190,280,T)+text(110,160,'HCO₃⁻',29,B)+text(110,325,'Cl⁻',29,T)+text(340,245,'alyuvar',30,G)+cap('Dokuda bikarbonat çıkışı ↔ klor girişi')
  family='physiological-exchange'
 elif k in ['fibrin-net','mesh-breakdown']:
  for i in range(6):s+=line(90+i*80,130,140+i*75,330,B,3)+line(90+i*80,330,140+i*75,130,T,3)
  if k=='mesh-breakdown':s+=rect(270,180,110,100,c='#07111D',s='#07111D')+arrow(310,145,310,190,R)+text(490,150,'plazmin',29,G)
  s+=cap('Fibrinojen → fibrin ağı'if k=='fibrin-net'else'Fibrin ağı düzenlenmiş biçimde parçalanır.');family='clot-network'
 elif k in ['hormone-targets','neuroendocrine']:
  if k=='hormone-targets':
   s=node(320,140,'PTH',G,40)
   for i,v in enumerate(a[1]):x=120+i*200;s+=arrow(320,185,x,255,T)+box(x-85,275,170,v,B)
   s+=cap('Bağırsak etkisi etkin D vitamini üzerinden')
  else:s=flow(['sempatik uyarı','adrenal medulla','katekolamin'])+cap('Sinir uyarısı → kana hormon salımı')
  family='endocrine-target-network'
 elif k=='gland-layers':
  for i,(r,col)in enumerate([(115,B),(90,T),(65,G),(35,R)]):s+=circ(220,235,r,c=P,s=col)
  for i,v in enumerate(a[0]):s+=text(465,145+i*58,v,26,[B,T,G,R][i])
  s+=cap('Korteksin üç zonu / içte medulla');family='concentric-gland-section'
 elif k in ['molecule-split','activation-cascade','lipid-packaging','digestive-route','buffer-stream']:
  if k=='molecule-split':s=node(160,230,'laktoz',G,60)+arrow(230,220,370,160,B)+arrow(230,245,370,300,T)+box(390,130,190,'glukoz',B)+box(390,275,190,'galaktoz',T)
  elif k=='activation-cascade':s=flow(['enteropeptidaz','tripsinojen','tripsin'])
  elif k=='lipid-packaging':s=flow(['yağ emilimi','yeniden paket','şilomikron'])+circ(495,325,20,s=G)
  elif k=='digestive-route':s=flow(['mide: iç faktör','B12 ile kompleks','ileum: emilim'])
  else:s=flow(['pankreas','bikarbonat','duodenum'])+text(320,135,'Asidik içerik tamponlanır.',29,G)
  s+=cap('Sindirim / emilim basamakları');family='digestive-process'
 elif k=='mucosal-layer':s=rect(70,260,500,80,s=B)+rect(70,215,500,40,c='#153d40',s=T)+text(320,160,'mukus + bikarbonat',30,T)+arrow(320,125,320,200,R)+cap('Asit üretimi ve yüzey korunması birlikte');family='epithelial-barrier'
 elif k=='binding-curves':s=axes(xlabel='O₂ basıncı')+curve(lambda x:x*x/(.12+x*x),c=B)+curve(lambda x:x*x/(.055+x*x),c=G)+cap('Fetal Hb: bağlanma eğrisi sola kayar.');family='oxygen-affinity-curves'
 elif k in ['conduction-timeline','conduction-tree']:
  if k=='conduction-timeline':s=timeline(['SA','AV: gecikme','ventrikül'])+cap('Elektriksel gecikme → doluş için zaman')
  else:s=path('M320 125 L320 215 L215 305 M320 215 L425 305 M215 305 L165 265 M215 305 L240 340 M425 305 L475 265 M425 305 L400 340',B,6)+text(320,365,'His–Purkinje ağı',29,G)+cap('Hızlı yayılım → düzenli ventrikül uyarısı')
  family='cardiac-conduction'
 else:raise ValueError('life '+k)
 return s,family
DRAWERS.append(draw_life)
