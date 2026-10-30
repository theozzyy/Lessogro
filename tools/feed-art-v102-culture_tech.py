def museum(k):
 if k=='datalogger':return axes()+poly([(105,240),(155,235),(205,240),(255,150),(305,260),(355,255),(405,240),(455,245),(525,240)],B,5)+line(255,145,255,320,G,2,dash='6 5')+text(385,125,'kısa dalgalanma',28,G)+text(320,350,'zaman →',28)+caption('Temsili kayıt • tek ölçüm aradaki değişimi kaçırır.')
 if k=='raking':return line(60,280,590,280,M,5)+path('M260 280 L300 240 L340 280',B,5)+arrow(75,225,265,260,G)+path('M340 280 L495 280',P,13)+text(160,170,'alçak açılı ışık',28,G)+text(475,330,'yüzey izi / gölge',27,B)+caption('Yanal ışık kabartıyı vurgular • tek başına tanı değil')
 if k=='box':return box(60,135,220,'asitsiz',B)+box(360,135,220,'tamponlu',T)+text(170,245,'nötr pH ölçümü',27,B)+text(470,245,'alkali rezerv',27,T)+line(90,280,550,280,M,2)+text(320,335,'Aynı özellik iddiası değildir.',30,G)+caption('Saklama kâğıdında etiketlerin anlamı')
 if k=='ct':
  s=''
  for i in range(5):s+=rect(120+i*26,140-i*9,210,170,c=P,s=B,rx=1)+circ(225+i*26,220-i*9,40,c='none',s=T)
  return s+arrow(425,200,500,200,G)+text(520,265,'3B',40,G)+text(320,350,'sayısal kesitler → iç yapı modeli',29)+caption('Fiziksel olarak kesme işlemi değil')
 if k=='airchange':return rect(75,120,250,210,s=B)+circ(175,215,45,c='none',s=T)+arrow(285,160,385,160,G)+path('M415 300 Q455 210 540 165',T,5)+text(460,125,'iz gazı kaydı',27,G)+text(460,345,'sızıntı oranı',28,T)+caption('Kapak kapalı görünse de hava değişimi ölçülür.')
 if k=='uv-fluo':return arrow(75,120,280,240,B)+rect(260,245,180,30,c='#31464b',s=M)+arrow(360,240,520,120,G)+text(140,100,'UV uyarımı',28,B)+text(490,100,'görünür ışık',27,G)+text(320,335,'floresans',35,T)+caption('Işınımın uyarımı / yayılan ışık • ayna yansıması değil')
 if k=='specular':return line(60,300,590,300,M,6)+line(320,110,320,300,M,2,dash='5 5')+arrow(125,110,310,290,G)+arrow(330,290,515,110,B)+path('M245 230 Q320 180 395 230',T,3)+text(100,345,'kaynak',28,G)+text(540,345,'bakış',28,B)+caption('Aynasal parlaklık ışık ve bakış yönüyle değişir.')
 raise ValueError(k)

def music(k):
 if k=='neighbor':return poly([(100,235),(320,145),(540,235)],B,4)+node(100,235,'Do',T,34)+node(320,145,'Re',G,34)+node(540,235,'Do',T,34)+text(320,310,'adımla uzaklaş → geri dön',30)+caption('İşleme notası • Do–Re–Mi geçişinden farklı')
 if k=='tessitura':return line(105,120,105,330,M,5)+line(90,120,120,120,M)+line(90,330,120,330,M)+rect(160,180,280,85,c='#214a50',s=T)+text(300,230,'yoğun kullanılan',28,T)+text(300,265,'bölge',28,T)+text(490,130,'üst sınır',28,M)+text(490,330,'alt sınır',28,M)+caption('Toplam aralık ile tessitura aynı bilgi değildir.')
 if k=='tuplet':
  s=line(80,290,560,290,M,3)+line(80,125,560,125,G,3)+text(320,110,'bir vuruşta 5 eşit parça',30,G)
  for x in[120,220,320,420,520]:s+=ellipse(x,270,16,12,c=B,s=B)+line(x+16,270,x+16,190,B,4)
  return s+text(320,350,'Beşleme, 5 zamanlı ölçü demek değildir.',28,T)
 if k=='polymeter':
  s=''
  for y,n,col in[(160,2,B),(285,3,T)]:
   for i in range(7):s+=line(80+i*80,y-25,80+i*80,y+25,col,7 if i%n==0 else 2)
   for i in range(0,6,n):s+=line(90+i*80,y-50,70+(i+n)*80,y-50,col,3)
  return s+text(320,335,'2 ve 3 birimlik gruplar → 6’da buluşur',27,G)+caption('Ortak birim süresi • ayrı metrik gruplanma')
 if k=='ametrik':return ''.join(ellipse(x,215,17,12,c=B,s=B)+line(x+17,215,x+17,140,B,3)for x in[75,155,300,360,530])+path('M65 275 Q200 210 315 295 Q420 330 570 245',G,3)+text(320,350,'süreler var; düzenli ölçü vurgusu şart değil',27,T)+caption('Ametrik örnek • rastgelelik iddiası yok')
 if k=='metrik-gecis':return text(320,115,'♩.  =  ♩',48,G)+rect(85,165,470,50,s=B,rx=0)+line(242,165,242,215,B,3)+line(398,165,398,215,B,3)+text(320,250,'aynı toplam süre',29,G)+rect(85,280,470,50,s=T,rx=0)+line(320,280,320,330,T,3)+caption('Üst: eski 3 alt birim • alt: yeni 2 alt birim')
 raise ValueError(k)

def architecture(k):
 if k=='squinch':return poly([(90,325),(90,130),(300,130),(300,325)],M,5)+path('M100 265 Q200 90 290 265',B,7)+path('M100 265 L290 265 L290 325 L100 325 Z',T,3,fill='#1c3c48')+text(470,180,'köşe üstünde',29,B)+text(470,235,'kemerli geçiş',29,T)+caption('Tromp ilkesi • küresel pandantif yüzeyi değil')
 if k=='triforium':
  s=rect(100,105,230,235,s=M,rx=0)
  for y,h,c in[(270,65,B),(200,40,G),(120,55,T)]:
   for x in[125,195,265]:s+=path(f'M{x} {y+h} V{y+20} Q{x+18} {y-10} {x+36} {y+20} V{y+h}',c,4)
  return s+text(480,150,'üst pencere',27,T)+text(480,235,'triforyum',29,G)+text(480,315,'ana kemer',28,B)+caption('Şematik iç duvar • triforyum her zaman açık değil')
 if k=='entasis':return path('M270 115 Q240 225 270 335 H370 Q400 225 370 115 Z',B,5,fill=P)+line(270,115,270,335,M,2,dash='6 5')+line(370,115,370,335,M,2,dash='6 5')+text(500,200,'hafif dışbükey',27,G)+text(500,245,'gövde',28,G)+caption('Entasis • fark okunabilsin diye abartılı kesit')
 if k=='corbelling':
  s=''
  for i in range(5):s+=rect(75+i*24,300-i*38,125,35,s=B,rx=0)+rect(440-i*24,300-i*38,125,35,s=T,rx=0)
  return s+line(280,125,360,125,G,9)+text(320,350,'yatay sıralar içeri taşar',30,G)+caption('Bindirme • radyal kama taşlı kemerle aynı değil')
 if k=='spandrel':return rect(100,110,440,220,s=M,rx=0)+path('M100 330 V110 H320 Q150 110 100 330 Z',G,3,fill='#594a2e')+path('M100 330 Q100 110 320 110 Q540 110 540 330',B,6)+text(160,160,'köşelik',27,G)+text(320,300,'açıklık',31,B)+caption('Kemer eğrisi ile çerçeve arasındaki alan')
 if k=='hypostyle':
  s=rect(90,105,460,235,s=M,rx=0)
  for x in[145,260,375,490]:
   for y in[155,225,295]:s+=circ(x,y,15,c='#214a56',s=B)
  return s+text(320,350,'çatı taşıyan sütun sıraları',30,G)+caption('Özgün temsili plan • Karnak kazı planı değil')
 if k=='pise':
  s=line(100,100,100,335,B,6)+line(540,100,540,335,B,6)
  for i in range(5):s+=rect(110,160+i*33,420,30,c=['#3d3d30','#4c4530'][i%2],s=G,rx=0)
  return s+arrow(320,85,320,145,T)+text(465,125,'sıkıştırma',28,T)+caption('Kalıp içinde tabakalar • ayrı kerpiç bloklar değil')
 if k=='hyperboloid':
  s=ellipse(320,130,130,35,c='none',s=G)+ellipse(320,320,130,35,c='none',s=G)
  for i in range(16):
   a=i*math.pi/8;b=a+2.0;s+=line(320+130*math.cos(a),130+35*math.sin(a),320+130*math.cos(b),320+35*math.sin(b),B,2)
  return s+caption('Eğri yüzey düz doğrularla üretilebilir • temsili')
 raise ValueError(k)

def technology(k):
 if k=='merkle':return node(320,105,'K',G)+node(180,210,'H',B)+node(460,210,'H',T)+line(320,130,180,185,G)+line(320,130,460,185,T)+''.join(line(px,235,x,295,B)+node(x,320,n,B)for px,x,n in[(180,90,'1'),(180,240,'2'),(460,400,'3'),(460,550,'4')])+caption('Yaprak 1 için kardeş 2 ve sağ H → güvenilir kök')
 if k=='crc':return text(150,130,'veri bitleri',30,B)+text(470,130,'üreteç polinom',29,T)+arrow(150,175,260,220,B)+arrow(470,175,360,220,T)+box(230,235,180,'kalan',G)+text(320,350,'gönderilen denetim değeriyle karşılaştır',27)+caption('Hata denetimi • anahtarlı kimlik doğrulaması değil')
 if k=='parity':
  s=text(100,120,'veri',28,M)+text(520,120,'P',28,G)
  for y,seq in[(190,'1011'),(300,'0111')]:
   for i,v in enumerate(seq):s+=rect(90+i*85,y-43,60,60,s=R if y==300 and i<2 else B,rx=2)+text(120+i*85,y,v,42,R if y==300 and i<2 else B)
   s+=rect(490,y-43,60,60,s=G,rx=2)+text(520,y,'1',42,G)
  s+=arrow(120,215,120,245,R)+arrow(205,215,205,245,R)+text(405,240,'iki bit ters döner',25,R)
  return s+caption('İki bit değişti • toplam 1 sayısı yine çift')
 if k=='hmac':return box(65,125,200,'ileti',B)+box(375,125,200,'gizli anahtar',G)+arrow(165,200,270,245,B)+arrow(475,200,370,245,G)+box(225,260,190,'etiket',T)+caption('İçeriği gizlemek değil, anahtarla doğrulamak')
 if k=='salt':return text(160,115,'aynı parola',30,B)+text(480,115,'farklı tuzlar',30,G)+''.join(box(55,160+i*105,190,'parola',B)+text(310,200+i*105,'+ tuz '+str(i+1),29,G)+arrow(390,190+i*105,450,190+i*105,T)+text(525,200+i*105,'özet '+str(i+1),28,T)for i in range(2))+caption('Kayıt başına ek girdi • gizli anahtar değildir.')
 if k=='deadlock':return node(140,150,'iş 1',B,40)+node(500,300,'iş 2',T,40)+box(390,110,200,'kaynak A',G)+box(45,265,200,'kaynak B',G)+arrow(185,150,350,150,B)+arrow(500,190,500,245,G)+arrow(455,300,270,300,T)+arrow(140,245,140,205,G)+text(320,225,'döngüsel bekleme',29,R)+caption('Her iş ötekinin tuttuğu kaynağı bekliyor.')
 if k=='backpressure':return box(35,150,160,'üretici',B)+rect(245,140,155,135,s=M)+''.join(rect(265,160+i*25,115,16,c=T,s=T,rx=1)for i in range(4))+box(455,150,160,'tüketici',G)+arrow(205,180,235,180,B)+arrow(410,180,445,180,T)+arrow(455,315,195,315,R)+text(320,350,'kapasiteye göre yavaşlatma',29,R)+caption('Geri bildirim • tamponu sınırsız büyütme değil')
 if k=='debounce':
  s=''
  for y,col in[(135,B),(235,T),(335,G)]:s+=line(180,y,590,y,M,2)
  for x in[210,250,290,450,490]:s+=line(x,115,x,155,B,4)
  for x in[360,560]:s+=circ(x,235,9,c=T,s=T)
  for x in[210,330,450,570]:s+=circ(x,335,9,c=G,s=G)
  return s+text(90,145,'çağrılar',27,B)+text(90,245,'debounce',26,T)+text(90,345,'throttle',27,G)+caption('Sessiz aralık beklemek / belirli hızla çalışmak')
 if k=='css-ozgulluk':return rect(95,145,450,175,s=M,rx=0)+line(245,145,245,320,M,2)+line(395,145,395,320,M,2)+line(95,230,545,230,M,2)+''.join(text(x,115,label,30,M)for x,label in[(170,'ID'),(320,'sınıf'),(470,'tür')])+circ(170,188,34,c='none',s=G)+''.join(text(x,y,val,39,c)for y,vals,c in[(200,['1','0','0'],G),(295,['0','12','0'],B)]for x,val in zip([170,320,470],vals))+text(320,355,'İlk farklı bileşen: 1 > 0',29,G)+caption('Aynı kademede • onluk sayılar gibi toplama yok')
 if k=='html-bool':return text(320,135,'disabled="false"',35,R)+text(320,205,'öznitelik hâlâ var',30,R)+line(100,245,540,245,M,2)+text(320,300,'false durumu → öznitelik yok',30,T)+caption('HTML boole özniteliği • JS boole değeri değil')
 raise ValueError(k)

def history(k):
 if k=='crossdate':
  s=''
  for y,start,ws in[(135,80,[12,25,13,32,15,24,9,30,12]),(255,165.1,[13,32,15,24,9,30,12,27,17])]:
   x=start
   for i,w in enumerate(ws):s+=rect(x,y,w*2.3,65,c='#493c2e',s=G,rx=0);x+=w*2.3
  return s+line(165.1,210,165.1,245,T,3)+line(475.6,210,475.6,245,T,3)+text(320,235,'aynı örüntü',25,T)+text(320,355,'geniş–dar örüntüleri örtüştür',29,T)+caption('Temsili diziler • yalnız toplam halka sayısı değil')
 if k=='varv':
  s=''
  for i,h in enumerate([40,26,50,32]):
   y=105+i*60;s+=rect(155,y,290,38,c='#7b7054',s=G,rx=0)+rect(155,y+38,290,20,c='#253741',s=B,rx=0)
  return s+text(510,160,'yaz',29,G)+text(510,205,'kış',29,B)+caption('Mevsimsel alt katmanlar • yıllıklık ayrıca sınanır')
 if k=='obsidyen':return poly([(75,150),(150,115),(220,210),(150,300),(80,270),(75,150)],M,4,fill='#263641')+arrow(235,210,300,210,G)+axes(330,315,250,175)+poly([(340,275),(380,160),(420,260),(460,195),(500,285),(540,240)],B,4)+text(175,350,'obsidyen',29,M)+caption('Element profili ↔ jeolojik kaynak • yaş ölçümü değil')
 if k=='mum':return rect(90,120,450,180,c='#5b4931',s=G)+rect(120,145,390,125,c='#45452f',s=M)+path('M155 190 h130 m-130 35 h205',G,3)+path('M440 105 L365 220 L354 233 L360 213 Z',B,3,fill=B)+text(320,350,'mum dolu oyuk + uçlu kalem',29,T)+caption('Temsili kesit • koleksiyon fotoğrafı kullanılmadı')
 if k=='luminesans':return axes()+path('M105 300 L250 155 L250 310 L535 150',G,5)+text(150,125,'birikim',28,B)+text(300,135,'sıfırlama',28,R)+text(475,260,'yeniden birikim',27,T)+caption('Son ışık / ısınma olayı • temsili sinyal-zaman çizgisi')
 if k=='manyetik':return rect(100,160,175,160,c='#4a3b31',s=R)+''.join(arrow(x,y,x+25,y-35,G)for x,y in[(135,230),(190,230),(230,270)])+arrow(300,235,370,235,B)+path('M400 290 Q450 120 490 230 T590 170',T,4)+text(190,125,'soğuyan kalıntı',27,R)+text(490,340,'başvuru kaydı',28,T)+caption('Korunan yön / alan kaydı • bağlam ve konum önemlidir.')
 raise ValueError(k)

def literature(k):
 if k=='lipogram':return text(320,135,'Kısıt: e harfi yok',34,G)+''.join(box(95+i*155,195,140,v,B)for i,v in enumerate(['Duru','su','aktı.']))+text(320,330,'Duru su aktı.',37,T)+caption('Özgün kısa örnek • rastlantı değil yazma kuralı')
 if k=='palindrom':return ''.join(box(100+i*160,170,120,v,G if i==1 else B,h=85)for i,v in enumerate(['i','k','i']))+arrow(110,130,530,130,T)+arrow(530,295,110,295,T)+caption('Harfler iki yönde de i–k–i')
 if k=='metalepsis':return rect(65,110,510,225,s=M)+rect(275,175,250,125,s=B)+text(170,160,'anlatma',28,M)+text(400,220,'öykü dünyası',28,B)+arrow(150,235,350,260,G)+text(150,310,'anlatıcı',29,G)+caption('Oklar, anlatı düzeyi sınırını geçişi gösterir.')
 raise ValueError(k)

def english(k):
 if k=='historic':return line(80,250,570,250,M,3)+''.join(line(x,240,x,260,M,2)for x in range(100,571,50))+path('M210 185 L227 220 L265 225 L238 250 L245 290 L210 270 L175 290 L182 250 L155 225 L193 220 Z',G,3,fill='#554728')+text(210,140,'historic',34,G)+text(470,190,'historical',32,B)+text(470,310,'geçmişle ilgili',28,B)+caption('Önemli dönüm noktası / tarihle ilişkili olan')
 if k=='stationery':return rect(60,175,210,90,s=B)+circ(110,280,22,s=B)+circ(220,280,22,s=B)+line(60,330,280,330,M,3)+text(165,135,'stationary',31,B)+rect(405,165,125,150,c='#25404c',s=G,rx=0)+''.join(line(425,y,510,y,M,3)for y in[195,225,255])+text(465,135,'stationery',31,G)+caption('Hareketsiz araç / yazı malzemesi • özgün örnek')
 if k=='complement':return rect(65,160,100,135,s=B)+rect(165,160,100,135,s=T)+text(165,130,'complement',31,T)+path('M390 160 H575 V250 H490 L450 290 V250 H390 Z',G,3)+text(480,205,'övgü',32,G)+text(480,130,'compliment',31,G)+caption('Tamamlayıcı katkı / iltifat etme')
 raise ValueError(k)
DISPATCH.update({'mu':museum,'mz':music,'mi':architecture,'te':technology,'ta':history,'ed':literature,'en':english})
