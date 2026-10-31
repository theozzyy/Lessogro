def draw_culture(k,a,c):
 if c['course']not in ['Sanat','Müzik','Mimari','Müzecilik','Tarih']:return None
 s='';family='material-section'
 if k=='relief-plate':s=rect(80,240,480,90,c='#394139',s=B)+path('M90 240 L210 240 L210 285 L320 285 L320 240 L550 240',G,6)+line(90,180,550,180,M,5)+arrow(320,195,320,230,T)+cap('Linol: yüksek yüzeye mürekkep; oyuk boş kalır.');family='relief-print-section'
 elif k in ['thread-resist','fold-dye','punched-loom','reversible-weave','textile-section']:
  if k=='thread-resist':
   for i in range(7):
    x=140+i*60;s+=line(x,130,x,330,B,9)+line(x,170+(i%3)*30,x,230+(i%3)*30,G,10)
   s+=cap('İplikte korunan alanlar → dokununca desen')
  elif k=='fold-dye':s=poly([(100,290),(160,150),(220,290),(280,150),(340,290),(400,150),(460,290),(520,150)],B,12)+arrow(510,260,570,260,G)+cap('Katlanan / bağlanan kumaş → boya direnci')
  elif k=='punched-loom':
   s=rect(85,130,200,190,s=M)
   for i,j in[(0,1),(1,3),(2,0),(3,2),(4,1)]:s+=circ(115+j*42,155+i*32,8,c=G,s=G)
   s+=arrow(300,225,365,225,T)+''.join(line(400+i*25,130,400+i*25,325,B,4)for i in range(7))+cap('Delik seçimi → hangi çözgü kaldırılacak?')
  elif k=='reversible-weave':
   for start,reverse in[(100,False),(365,True)]:
    for i in range(4):
     for j in range(4):s+=rect(start+i*40,145+j*40,38,38,c=B if ((i+j)%3==0)^reverse else P,s=M,rx=0)
   s+=cap('Damask: ön / arka yüzde desen-zemin tersliği')
  elif a[0]=='hav':s=line(80,300,560,300,M,8)+''.join(path(f'M{x} 295 q20 -135 40 0',B,5)for x in range(100,540,50))+cap('Kadife: zemin üstünde yükselen hav')
  elif a[0]=='çift kat':s=wave(80,180,480,15,5,B)+wave(80,290,480,15,5,T)+line(200,180,200,290,G,4)+line(440,180,440,290,G,4)+cap('İki dokuma katmanı seçili noktalarda bağlanır.')
  else:s=line(80,280,560,280,M,7)+path('M100 270 L160 270 Q200 135 250 270 L310 270 Q360 135 410 270 L550 270',G,7)+cap('Brokar: ek desen ipliği zeminden ayrışır.')
  family='textile-construction'
 elif k in ['stipple-gradient','hatch-fields','burin-section','soft-ground-section']:
  if k=='stipple-gradient':
   for i in range(3):
    x=90+i*185;s+=rect(x,145,155,170,s=M)
    for j in range(12+i*24):s+=circ(x+10+(j*37)%135,155+(j*53)%150,2,c=B,s=B)
   s+=cap('Nokta yoğunluğu artar → ton koyulaşır.')
  elif k=='hatch-fields':
   for i in range(3):
    x=70+i*190;s+=rect(x,145,165,170,s=M)
    for d in range(10,150,25 if i==0 else 12):s+=line(x+d,155,x+d,305,B,2)
    if i==2:
     for d in range(10,160,18):s+=line(x+10,145+d,x+155,145+d,T,2)
   s+=cap('Sıklık / çapraz tarama → farklı ton örgüsü')
  elif k=='burin-section':s=rect(70,260,500,70,s=M)+path('M240 260 L290 300 L340 260',G,4)+poly([(270,130),(370,130),(295,285),(270,130)],B,3,fill=P)+cap('Burin metalden talaş kaldırarak oluk açar.')
  else:s=rect(70,290,500,40,s=M)+line(70,270,570,270,T,12)+wave(70,245,500,10,14,B)+arrow(320,150,320,225,G)+cap('Kâğıt dokusu → yumuşak vernikte iz')
  family='printmaking-mark-formation'
 elif k in ['metal-inlay','filigree-loops','granule-section','enamel-light','binder-film','imitation-section','paint-opacity']:
  if k=='metal-inlay':s=rect(80,220,480,100,c='#43505b',s=M)+poly([(230,220),(260,275),(340,275),(370,220)],G,4,fill='#07111D')+cap('Niello: oyuk içinde koyu dolgu')
  elif k=='filigree-loops':
   for i in range(4):s+=path(f'M{100+i*130} 310 C{20+i*130} 190 {180+i*130} 140 {140+i*130} 245 C{110+i*130} 310 {70+i*130} 210 {100+i*130} 170',G,5)
   s+=cap('Telkâri: ince metal tellerle açık örgü')
  elif k=='granule-section':s=line(80,300,560,300,M,10)+''.join(circ(120+i*50,275,23,c='#52452c',s=G)for i in range(9))+cap('Granülasyon: yüzeye eklenen metal taneleri')
  elif k=='enamel-light':s=rect(230,120,180,215,c='#1d6172',s=G)+line(320,120,320,335,G,5)+line(230,220,410,220,G,5)+arrow(70,190,550,190,T)+cap('Plique-à-jour: opak metal arkalık yok')
  elif k=='binder-film':s=rect(80,260,480,70,c='#1d404b',s=M)+''.join(circ(x,230,12,s=G)for x in range(100,560,40))+line(80,250,560,250,T,12)+cap('Pigment + kazein bağlayıcı → boya filmi')
  elif k=='imitation-section':s=rect(100,140,440,190,c='#29434b',s=M)+path('M110 290 Q190 175 320 230 T530 170 M150 145 Q280 310 490 320',G,5)+cap('Scagliola: damarlı alçı bileşimi; doğal taş değil')
  else:s=compare('saydam','örtücü',['alt çizgi görünür'],['alt çizgi kapanır'])
  family='decorative-material-technique'
 elif k in ['motif-compare','overlap-score','motif-diverge','parallel-chords','tonal-layers','additive-notes','phase-grid']:
  if k=='motif-compare':s=strips([('konu',[('1',70),('2',70),('3',70),('4',70)]),('cevap',[('aktar',110),('uyarla?',130)])])+cap('Gerçek aktarım / tonal uyarlama ayrımı')
  elif k=='overlap-score':s=strips([('ses 1',[('konu',270)]),('ses 2',[('',60),('konu',270)])])+cap('Stretto: ikinci giriş ilk bitmeden başlar.')
  elif k=='motif-diverge':s=strips([('konu',[('a',70),('b',70),('c',70),('d',70)]),('sahte giriş',[('a',70),('b',70),('başka yol',160)])])+cap('Başlangıç benzer; tam konu tamamlanmaz.')
  elif k=='parallel-chords':
   for i in range(4):
    x=130+i*125
    for j in range(3):s+=ellipse(x,300-i*25-j*35,13,9,c=B,s=B)
   s+=cap('Akor biçimi korunarak paralel yer değiştirir.')
  elif k=='tonal-layers':s=strips([('katman 1',[('Do merkez',280)]),('katman 2',[('Fa♯ merkez',280)])])+cap('Bitonal örnek • eşzamanlı iki tonal merkez')
  elif k=='additive-notes':s=strips([('1',[('a b',130)]),('2',[('a b c',195)]),('3',[('a b c d',260)])])+cap('Her çevrimde motif büyür.')
  else:s=strips([('A',[('1 2 3 4',300)]),('B',[('2 3 4 1',300)]),('B sonra',[('3 4 1 2',300)])])+cap('Aynı çevrimler, göreli faz değişir.')
  family='musical-layer-score'
 elif k in ['form-strip','nested-form','matching-endings','sonata-key-map','form-gap']:
  if k=='form-strip':
   labels,weights=a;total=sum(weights);s=strips([('biçim',[(v,320*w/total)for v,w in zip(labels,weights)])])
  elif k=='nested-form':
   s=rect(60,130,520,200,s=M)+text(320,165,'büyük biçim',29,G)
   if a[0]=='rounded':s+='<g transform="translate(0 65)">'+strips([('ikili',[('A',130),('B → A′',190)])])+'</g>'
   else:s+='<g transform="translate(0 65)">'+strips([('A',[('a b a',120)]),('B',[('c d c',120)])])+'</g>'
  elif k=='matching-endings':s=strips([('bölüm 1',[('başka',200),('son X',100)]),('bölüm 2',[('başka',200),('son X',100)])])
  elif k=='sonata-key-map':s=table([['bölüm','tema 1','tema 2'],['sergi','ana ton','başka ton'],['yeniden sergi','ana ton','ana ton']])
  else:s=strips([('sonat',[('ilk alan',130),('durak',70),('yeni tema',140)])])+line(335,150,335,325,G,3,'7 5')
  s+=cap('Biçim şeması • süreler gerçek eser ölçüsü değil');family='musical-form-layout'
 elif k in ['pitch-clock','interval-line','sequence-to-set','set-transform','set-orbit','interval-tally']:
  if k=='pitch-clock':
   s=circ(320,230,100,c='none',s=M)
   for i in range(12):
    ang=-math.pi/2+2*math.pi*i/12;s+=text(320+125*math.cos(ang),239+105*math.sin(ang),i,26,G if i in a[0]else M)
   p,q=a[0];ang1=-math.pi/2+2*math.pi*p/12;ang2=-math.pi/2+2*math.pi*q/12;s+=line(320+90*math.cos(ang1),230+80*math.sin(ang1),320+90*math.cos(ang2),230+80*math.sin(ang2),T)+cap('Yönlü aralık 5'if a[1]=='yönlü'else'0 ile 9: kısa yol 3 → aralık sınıfı 3')
  elif k=='interval-line':s=timeline(['C = 0','E♭ = 3'])+text(320,330,'yukarı +3 • aşağı −3',32,G)
  elif k=='sequence-to-set':s=flow(['0,5,0,8','tekrarı / sırayı bırak','{0,5,8}'])
  elif k=='set-transform':
   vals,n,mode=a;result=[(v+n)%12 if mode=='T'else(n-v)%12 for v in vals];s=compare(str(vals),mode+str(n),['mod 12 işlem'],[str(result)])
  elif k=='set-orbit':s=flow(['aktarım / çevirim','eşdeğer kümeler','temel biçim'])
  else:s=table([['çift','aralık sınıfı'],['0,2','2'],['0,7','5'],['2,7','5']])+text(320,355,'⟨0 1 0 0 2 0⟩',30,G)
  if k!='pitch-clock':s+=cap('Perde sınıfı aritmetiği • 12’ye göre');family='pitch-class-geometry'
 elif k in ['midi-map','ratio-ladder','cent-ruler','difference-tone','comma-spiral']:
  if k=='midi-map':s=flow(['MIDI 69','f = 440 Hz','A4'])+text(320,140,'Nota numarası ≠ hertz',30,G)
  elif k=='ratio-ladder':s=timeline(['f','f·2¹/¹²','f·2²/¹²'])
  elif k=='cent-ruler':s=line(100,235,550,235,B,6)+''.join(line(100+i*45,220,100+i*45,250,M)for i in range(11))+text(100,195,'0',29,G)+text(550,195,'1200',29,G)+cap('1200 cent = frekans oranı 2 = oktav')
  elif k=='difference-tone':s=wave(70,170,480,20,7,B)+wave(70,270,480,20,9,T)+text(320,335,'900 − 700 = 200 Hz',32,G)+cap('Fark sesi • temsili iki saf frekans')
  else:s=compare('12 saf beşli','7 oktav',['(3/2)¹²'],['2⁷'])+text(320,335,'oran = 531441 / 524288 ≠ 1',29,G)+cap('Küçük kapanmama: Pisagor koması')
  if k in ['midi-map','ratio-ladder']:s+=cap('Logaritmik perde / frekans ilişkisi');family='musical-acoustics'
 elif k in ['arch-thrust','chain-inversion','fan-vault','church-plan']:
  if k=='chain-inversion':s=path('M100 130 Q320 360 540 130',B,6)+path('M100 330 Q320 100 540 330',G,6)+text(320,125,'çekme',27,B)+text(320,340,'basınç',27,G)+cap('Aynı yük düzeninde ters kuvvet biçimi')
  elif k=='fan-vault':
   for start in[150,490]:
    for end in range(100,550,50):s+=path(f'M{start} 330 Q{start} 190 {end} 125',B,3)
   s+=cap('Ortak çıkıştan yayılan yelpaze tonoz çizgileri')
  elif k=='church-plan':
   s=rect(260,120,120,210,s=B)+rect(140,195,360,70,s=T)+path('M260 120 A60 50 0 0 1 380 120',G)+text(320,355,a[0],29,G)+cap('Temsili plan • her kilisede aynı düzen yok')
  else:s=path('M100 330 Q320 60 540 330',B,30)+path('M100 330 Q320 80 540 330',G,4)+cap('Yük yolunun kesitle ilişkisi')
  family='architectural-structural-form'
 elif k=='brick-bond':
  mode=a[0]
  for row in range(4):
   y=140+row*48;x=70;idx=0
   while x<720:
    w=(50 if mode=='english'and row%2==0 else 100)if mode in ['english','stack']else([100,50][idx%2]if mode=='flemish'else[100,100,50][idx%3]);offset=({'english':25,'flemish':75,'monk':125,'stack':0}[mode]if row%2 else 0);x0=x-offset;x1=max(70,x0);x2=min(570,x0+w)
    if x2-x1>3:s+=rect(x1,y,x2-x1-3,44,c=P,s=B,rx=0)
    x+=w;idx+=1
  s+=cap({'english':'İngiliz: baş / uzun yüz sıraları dönüşür.','flemish':'Flaman: aynı sırada baş ve uzun yüz','monk':'Keşiş: iki uzun yüz / bir baş yüz','stack':'Şaşırtmasız: düşey derzler üst üste'}[mode]);family='masonry-bond-pattern'
 elif k in ['earth-structure','tile-wall','mortar-grains','classification-bridge','thermal-bridge','wall-dew','window-reveal','wall-moisture','stone-faces','fragment-reuse','atrium-water','peristyle-plan','dining-plan']:
  if k=='earth-structure':s=compare('masif toprak','iskelet dolgu',['duvarın gövdesi','taşıyıcı kütle'],['ahşap çerçeve','arası dolu'])+cap('Cob / ahşap iskelet dolgusu ayrımı')
  elif k=='tile-wall':
   s=rect(160,120,320,220,s=M)
   for j in range(4):
    for i in range(4):s+=rect(165+i*78,125+j*48,75,70,c=P,s=B,rx=2)
   s+=cap('Cephede düşey kiremit kaplama; çatı değil')
  elif k=='mortar-grains':s=rect(100,145,440,185,s=M)+''.join(circ(x,y,18,s=B)for x,y in[(160,200),(260,270),(370,190),(470,275)])+text(320,125,'kireç + puzolan + su',29,G)+cap('Sertleşme tepkimesine katılan ince bileşen')
  elif k=='classification-bridge':s=compare('tarihsel ad','bugünkü sınıf',['hammadde / üretim'],['standart özellikler'])+cap('Ad benzerliği aynı malzeme garantisi vermez.')
  elif k=='window-reveal':s=rect(170,125,100,210,s=M)+rect(270,125,70,210,s=T)+rect(170,195,170,75,c='#07111D',s=B)+arrow(350,230,500,230,G)+text(470,180,'artan derinlik',27,G)+cap('Dış yalıtım → pencere sövesi ayrıntısı')
  elif k=='wall-moisture':s=rect(240,125,155,210,s=M)+arrow(120,180,235,180,B)+arrow(320,260,480,260,T)+text(120,145,'yağmur',28,B)+text(475,310,'kuruma',28,T)+cap('Islanma ve kuruma birlikte değerlendirilir.')
  elif k in ['wall-dew','thermal-bridge']:s=layers(['dış katman','duvar','iç katman'])+path('M170 140 Q360 230 470 330',B)+circ(365,240,12,s=G)+cap('Duvar içindeki yoğuşma riski • nitel kesit')
  elif k=='stone-faces':
   for row in range(3):
    for col in range(4):x=95+col*115;y=140+row*65;s+=rect(x,y,110,60,s=M,rx=0)+poly([(x+10,y+15),(x+45,y+7),(x+90,y+20),(x+75,y+50),(x+20,y+45),(x+10,y+15)],B,2)
   s+=cap('Rustik yüzey / düzenli taş derzleri')
  elif k=='fragment-reuse':s=flow(['eski yapı öğesi','yeni yapıda kullanım'])+text(320,135,'Maddi süreklilik, değişen bağlam',28,G)+cap('Spolia / devşirme yapı öğesi')
  elif k=='atrium-water':s=poly([(100,160),(270,215),(370,215),(540,160)],B,9)+rect(270,280,100,45,s=T)+arrow(320,225,320,270,T)+cap('Çatı açıklığından impluvium havuzuna su')
  elif k=='peristyle-plan':s=rect(100,120,440,220,s=B)+rect(200,185,240,100,s=T)+''.join(circ(x,y,9,s=G)for x,y in[(150,160),(240,160),(330,160),(420,160),(490,160),(150,300),(240,300),(330,300),(420,300),(490,300)])+cap('Sütunlu çevre / ortada açık avlu')
  else:s=rect(130,135,380,190,s=M)+rect(170,150,300,35,s=B)+rect(150,195,45,95,s=B)+rect(445,195,45,95,s=B)+rect(255,230,130,50,s=G)+cap('Üç sedir / merkezde yemek alanı')
  family='building-detail-section'
 elif k in ['corrosion-spots','galvanic-contact','surface-film','layer-loss','leather-fibres','material-interface','book-cradle','book-pull','book-exploded','ink-halo','film-shrink','film-base-compare','overlapping-periods','glass-crackle','glass-surface-water','pore-crystals','additive-migration','surface-powder','stress-solvent','sorption-release','case-emission','freeze-dryer','drying-curve']:
  if k=='corrosion-spots':s=rect(120,150,400,170,c='#334147',s=M)+''.join(circ(x,y,13,c=T if a[0]=='bronz'else R,s=T if a[0]=='bronz'else R)for x,y in[(170,180),(230,260),(420,210),(465,290)])+cap('Aktif ürün / damla görünümü uzmanlıkla incelenir.')
  elif k=='galvanic-contact':s=rect(100,210,210,90,s=B)+rect(310,210,210,90,s=G)+path('M150 180 Q320 115 470 180',T,7)+text(320,140,'nem / elektrolit',28,T)+cap('Farklı metallerin teması + iletken ortam')
  elif k=='surface-film':s=rect(100,240,440,90,s=M)+line(100,225,540,225,G,12)+text(320,165,'yüzey ürünü: Ag₂S',33,G)+cap('Gümüş kararması çoğunlukla sülfürle ilişkili')
  elif k=='layer-loss':s=rect(100,245,440,85,s=M)+line(100,220,540,220,R,12,'7 5')+arrow(320,205,320,135,R)+cap('Parlatma sırasında özgün yüzey kaybı olabilir.')
  elif k=='leather-fibres':
   for i in range(6):s+=path(f'M90 {145+i*30} Q250 {100+i*30} 360 {170+i*20} M400 {170+i*20} L550 {150+i*30}',R,4)
   s+=cap('Kırmızı çürüme: kimyasal lif zayıflaması')
  elif k=='material-interface':s=rect(80,150,310,170,c='#3f392f',s=G)+rect(350,200,200,70,c='#364b58',s=B)+text(320,125,'deri / metal birleşimi',29,T)+cap('Temas bölgesinin malzeme etkileşimi ayrı incelenir.')
  elif k=='book-pull':s=rect(150,135,130,200,s=B)+rect(295,135,130,200,s=M)+arrow(215,115,150,90,R)+arrow(420,240,530,240,T)+cap('Tepe başlığından çekmek yerine gövdeyi destekle.')
  elif k=='book-exploded':s=rect(100,260,440,50,s=B)+rect(130,205,380,35,s=W)+rect(130,145,380,35,s=G)+text(320,125,'kâğıt / deri / yapıştırıcı / ip',28,T)+cap('Bir kitap birden fazla malzemenin bileşimidir.')
  elif k=='ink-halo':s=rect(100,140,440,190,c='#21313b',s=M)+path('M130 260 q45 -130 90 0 t90 0 t90 0 t90 0',R,12)+path('M130 260 q45 -130 90 0 t90 0 t90 0 t90 0',G,3)+cap('Demir mazı mürekkebi hattında kâğıt zayıflaması')
  elif k=='glass-crackle':s=rect(120,140,400,190,s=B)+path('M180 150 L230 220 L180 320 M230 220 L340 210 L410 145 M340 210 L370 320 M340 210 L480 280',M,2)+cap('Crizzling: yüzeyde ince çatlak ağı')
  elif k=='glass-surface-water':s=rect(120,220,400,100,s=B)+''.join(ellipse(x,195,12,20,s=T)for x in[180,260,340,420])+text(320,140,'yüzeyde su tutan tuzlar',28,T)+cap('Cam terlemesi • dış su dökülmesiyle karıştırma')
  elif k=='additive-migration':s=rect(100,200,440,130,s=B)+''.join(arrow(x,270,x,160,G)for x in[170,270,370,470])+text(320,135,'katkı → yüzey',30,G)+cap('Plastikleştirici göçü yapışkanlık oluşturabilir.')
  elif k=='surface-powder':s=rect(100,250,440,80,s=B)+''.join(circ(120+i*22,220-(i%3)*12,4,c=M,s=M)for i in range(19))+cap('Tozlaşan yüzey • yalnız dış kir olmayabilir.')
  elif k=='stress-solvent':s=rect(150,165,340,140,s=B)+arrow(140,230,70,230,G)+arrow(500,230,570,230,G)+path('M310 170 L330 210 L300 250 L325 300',R,4)+text(320,130,'gerilim + çözücü',30,T)+cap('Birlikte etki → çevresel gerilim çatlağı')
  elif k in ['case-emission','sorption-release']:s=rect(100,135,440,190,s=M)+rect(140,185,65,100,s=G)+arrow(225,230,410,230,T)+circ(470,230,30,s=B)+cap('Bozulan plastik → komşu nesne'if k=='case-emission'else'Emilmiş gaz → daha sonra geri salım')
  elif k=='freeze-dryer':s=flow(['donmuş su','düşük basınç','su buharı'])+text(320,135,'Katı → gaz: süblimleşme',31,G)+cap('Kontrollü konservasyon süreci; ev tipi öneri değil')
  elif k=='drying-curve':s=axes(xlabel='zaman')+curve(lambda x:.25+.65*math.exp(-5*x),c=B)+cap('Tartım kütlesinin platoya yaklaşması')
  else:raise ValueError('excluded or missing conservation '+k)
  family='conservation-material-diagnosis'
 elif k in ['rolling-seal','clay-knot','knotted-cords','split-tally','paper-wire','laid-mesh','material-use-timeline']:
  if k=='rolling-seal':s=rect(240,230,340,80,s=M)+ellipse(180,180,50,20,s=G)+rect(130,180,100,100,s=G)+ellipse(180,280,50,20,s=G)+arrow(250,180,500,180,T)+path('M290 280 l25 -25 l25 25 l25 -25 l25 25',B)+cap('Silindir döner → yüzeyde sürekli iz')
  elif k=='clay-knot':s=ellipse(320,230,110,80,c='#443a2c',s=G)+path('M100 230 L280 230 Q350 160 350 240 Q320 300 290 230 L540 230',B,7)+cap('Kil arka yüzünde ip / düğüm izleri kalabilir.')
  elif k=='knotted-cords':
   s=line(90,130,550,130,G,7)
   for i in range(6):
    x=130+i*75;s+=line(x,130,x,330,B,4)
    for j in range(1+i%3):s+=ellipse(x,220+j*25,10,6,s=T)
   s+=cap('Khipu: kordon, konum ve düğümle kayıt')
  elif k=='split-tally':s=rect(100,170,440,60,s=B)+rect(100,250,440,60,s=T)+''.join(line(x,160,x,320,G,4)for x in[150,200,260,390,430])+cap('İki yarıda aynı çentik dizisi eşleştirilir.')
  elif k=='paper-wire':s=rect(100,135,440,190,s=M)+''.join(line(110,y,530,y,B,2)for y in range(145,320,17))+path('M280 285 L280 180 L320 150 L360 180 L360 285 Z',G,5)+cap('Kalıptaki tel → kâğıtta incelen filigran alanı')
  elif k=='laid-mesh':s=rect(100,135,440,190,s=M)+''.join(line(110,y,530,y,B,2)for y in range(145,320,12))+''.join(line(x,140,x,320,G,5)for x in[180,300,420])+cap('Sık laid çizgileri / seyrek taşıyıcı zincir çizgileri')
  else:s=timeline(['kâğıt üretimi','bekleme / dolaşım','yazı kullanımı'])+cap('Malzemenin tarihi ≠ yazının kesin tarihi')
  family='historical-record-construction'
 elif k in ['matching-regions','tooth-profile','context-movement','sherd-refit','sherd-repurpose','flotation-tank','scatter-sampling','smithing-debris','plant-scale','preservation-branches','bone-mark-map','bone-count','tooth-wear','bone-history','dna-fragments','damaged-base','sample-contamination']:
  if k=='matching-regions':s=poly([(80,180),(200,125),(270,210),(220,315),(100,300),(80,180)],B)+poly([(390,140),(540,190),(500,310),(370,285),(390,140)],T)+text(175,240,'aralık X',28,G)+text(465,240,'aralık X',28,G)+cap('Benzer izotop değeri birden çok bölgeye uyabilir.')
  elif k=='tooth-profile':s=path('M230 145 Q320 110 410 145 L385 330 Q350 365 320 280 Q290 365 255 330 Z',B,5)+''.join(line(240,y,395,y,G,2)for y in range(170,300,26))+cap('Mine boyunca örnekler → oluşum dönemi profili')
  elif k=='context-movement':s=layers(['genç','orta','eski'])+arrow(250,180 if a[0]=='aşağı'else 300,250,300 if a[0]=='aşağı'else 180,G)+cap('Genç parça aşağı: sokulma'if a[0]=='aşağı'else'Eski parça genç dolguya: kalıntısallık')
  elif k=='sherd-refit':s=poly([(100,170),(245,150),(270,240),(200,310),(115,280),(100,170)],B)+poly([(330,150),(475,170),(460,280),(375,310),(305,240),(330,150)],T)+arrow(270,150,315,150,G)+cap('Uyumlu kırık yüzleri → bağlamlar arası ilişki')
  elif k=='sherd-repurpose':s=flow(['kırık kap','ikinci kullanım','yeni bağlam'])+cap('Nesnenin ilk biçimi son işlevini belirlemez.')
  elif k=='flotation-tank':s=rect(140,160,360,175,s=M)+line(140,230,500,230,B,5)+''.join(ellipse(x,210,10,5,s=G)for x in[200,280,360,440])+''.join(circ(x,310,9,s=M)for x in[180,250,320,390,460])+arrow(450,190,540,140,T)+cap('Hafif bitki kalıntıları / ağır çökelti ayrımı')
  elif k=='scatter-sampling':s=rect(100,125,440,210,s=M)+''.join(circ(x,y,10,s=G)for x,y in[(145,160),(320,170),(480,150),(200,280),(430,300)])+cap('Birikintinin farklı konumlarından örnekleme')
  elif k=='smithing-debris':s=rect(230,210,180,70,s=B)+poly([(180,150),(250,115),(320,160),(260,195),(180,150)],G,4,fill=P)+''.join(circ(x,y,4,c=G,s=G)for x,y in[(170,290),(200,320),(450,300),(480,335),(340,330)])+cap('Dövme çevresindeki küçük demir oksit artıkları')
  elif k=='plant-scale':s=compare('makro kalıntı','mikro kalıntı',['tohum / odun'],['polen / fitolit'])+cap('Farklı boyut ve korunma yolları')
  elif k=='preservation-branches':s=box(230,120,180,'bitki kalıntısı',G)+''.join(arrow(320,185,x,260,B)+box(x-85,280,170,v,T)for x,v in[(125,'kömürleşme'),(320,'suya doygun'),(515,'mineralizasyon')])+cap('Korunma yolu bulunan örnekleri seçer.')
  elif k=='bone-mark-map':s=path('M140 165 Q180 125 200 180 L440 180 Q480 125 510 165 Q540 210 490 230 Q475 260 440 225 L200 225 Q150 260 130 220 Q100 185 140 165 Z',B,4)+''.join(line(280+i*17,175,270+i*17,220,R,3)for i in range(4))+cap('Kesik izi + anatomik konum + bağlam')
  elif k=='bone-count':s=compare('parça sayısı','asgari birey',['NISP','her parça sayılır'],['MNI','tekrarlanan taraf / öğe'])+cap('Aynı hayvan çok sayıda parça bırakabilir.')
  elif k=='tooth-wear':s=compare('daha az aşınma','daha çok aşınma',['yüksek çıkıntı'],['düzleşen yüzey'])+path('M100 300 L120 220 L150 280 L180 220 L210 300 M405 300 L425 270 L495 270 L515 300',B,5)+cap('Yaş göstergesi; beslenme / tür de önemlidir.')
  elif k=='bone-history':s=timeline(['ölüm öncesi','yüzeyde kalma','gömülme'])+cap('Kesik, kemirme, kök ve toprak izlerini ayır.')
  elif k=='dna-fragments':s=line(100,175,540,175,B,7)+''.join(line(x,285,x+55,285,T,7)for x in[100,200,330,450])+arrow(320,195,320,255,G)+cap('Uzun molekül → korunmuş kısa parçalar')
  elif k=='damaged-base':s=flow(['C hasarı','U oluşumu','okumada T'])+cap('C→T örüntüsü kalıtsal değişimle karışabilir.')
  else:s=rect(150,160,340,145,s=M)+''.join(line(x,190,x+35,220,B,5)for x in[200,280,360])+line(230,265,350,265,G,5)+text(320,135,'eski + modern DNA',29,G)+cap('Örnekteki her dizi tarihsel kişiye ait değildir.')
  family='archaeological-evidence-model'
 else:raise ValueError('culture '+k)
 return s,family
DRAWERS.append(draw_culture)
