def astronomy(k):
 if k=='aberasyon':return arrow(150,105,350,300,B)+arrow(410,105,350,300,G)+arrow(280,325,520,325,T)+text(490,355,'gözlemci hızı',27,T)+text(120,235,'gelen ışık',27,B)+text(480,185,'görünen yön',27,G)+caption('Hareketten doğan açısal fark • paralaks değil')
 if k=='nutation':
  ps=[]
  for i in range(241):
   a=i*math.pi/120;r=110+8*math.sin(12*a);ps.append((320+r*math.cos(a),175+.40*r*math.sin(a)))
  return ellipse(320,175,110,44,c='none',s=M)+poly(ps,G,4)+line(320,320,400,180,B,5)+circ(320,320,23,s=B)+text(320,110,'yalpalama + küçük salınım',29)+caption('Hareket abartılı; zaman ve açı ölçekli değil')
 if k=='limb':return '<defs><radialGradient id="sun"><stop offset="0" stop-color="#ffe99d"/><stop offset=".7" stop-color="#ddb454"/><stop offset="1" stop-color="#6f512b"/></radialGradient></defs>'+circ(240,220,120,c='url(#sun)',s=G)+text(480,170,'merkez:',28,G)+text(480,210,'daha derin',27)+text(480,285,'kenar:',28,M)+text(480,325,'daha serin',27)+caption('Fotosfer derinliği • temsili parlaklık')
 if k=='sarz':return line(70,180,570,180,M)+node(110,180,'1',B)+node(530,180,'2',T)+text(320,130,'18 yıl 11 gün ≈ 8 saat ek',29,G)+circ(320,290,57,s=B)+path('M320 233 A57 57 0 0 1 369 319',G,6)+text(490,300,'≈120°',30,G)+caption('Ek saatler → Dünya’nın dönmesi → farklı bölge')
 if k=='oksi':return circ(100,220,12,c=G,s=G)+circ(330,220,65,c='#24434c',s=B)+path('M397 150 L580 110 L580 330 L397 290',M,2,fill='#172631')+line(110,220,260,220,G,3)+text(105,150,'yıldız',28,G)+text(330,115,'ön cisim',29,B)+text(505,350,'gözlem doğrultusu',26,M)+caption('Kaynak sönmez; ışığın yolu örtülür.')
 if k=='kirkwood':
  s=axes()
  for i,h in enumerate([70,115,135,90,12,105,140,120,15,115,90]):s+=rect(115+i*36,320-h,25,h,c=B,s=B,rx=0)
  return s+text(320,110,'asteroit sayısı',28,M)+text(320,350,'yörünge büyük yarı ekseni →',28)+caption('Temsili histogram • anlık boş halka fotoğrafı değil')
 if k=='magnetar':
  s=circ(320,220,44,c='#1d6372',s=B)
  for rx,ry in[(95,130),(160,100),(210,65)]:s+=ellipse(320,220,rx,ry,c='none',s=G)
  return s+text(320,110,'yoğun nötron yıldızı',29,B)+caption('Güçlü manyetik alan çizgileri • ölçekli değil')
 if k=='helioseis':
  s=circ(270,220,117,c='#44392b',s=G)
  for d in[0,45,90]:s+=path(f'M{170+d} 155 Q{270+d/3} 300 {370-d} 155',B,3)
  return s+text(515,170,'yüzey',29,G)+arrow(450,195,385,205,G)+text(515,300,'iç dalga',27,B)+caption('Yüzey salınımı ölçülür • uzayda ses dinlenmez')
 raise ValueError(k)

def geography(k):
 if k=='barchan':return path('M470 120 Q160 105 160 225 Q160 345 470 330 Q295 225 470 120 Z',G,4,fill='#4b462d')+arrow(70,190,155,190,B)+arrow(70,255,155,255,B)+text(110,125,'rüzgâr',28,B)+text(500,110,'uçlar',28,G)+arrow(530,150,475,320,G)+caption('Barkan: uçlar rüzgârın ilerlediği yöne uzanır.')
 if k=='loess':
  s=path('M50 265 Q180 195 320 245 T590 250 L590 335 L50 335 Z',G,4,fill='#454332')
  for i in range(30):s+=circ(90+(i*47)%460,130+(i*31)%95,2,c=B,s=B,w=1)
  return s+arrow(80,100,530,100,B)+text(320,300,'rüzgârın biriktirdiği silt',29,G)+caption('İnce taneli örtü • kaba kum tepesi değil')
 if k=='pingo':return path('M40 310 Q200 310 235 185 Q320 85 405 185 Q440 310 600 310 L600 350 L40 350 Z',B,4,fill='#263d45')+path('M220 305 Q320 150 420 305 Z',T,3,fill='#265f69')+text(320,280,'buz çekirdeği',28,T)+text(320,115,'yükselen yüzey',29,B)+caption('Kesit • donmuş zeminde buzla yükselen tepe')
 if k=='thermo':return path('M50 150 Q180 140 235 230 Q320 300 400 230 Q470 140 590 150 L590 330 L50 330 Z',M,4,fill='#273d44')+path('M230 235 Q320 270 410 225',B,5)+text(320,120,'çöken yüzey',29,G)+arrow(320,155,320,220,G)+text(320,320,'zemin buzunun kaybı',28,T)+caption('Termokarst: çözünme değil, buz çözülmesi')
 if k=='polynya':return rect(55,110,530,235,c='#24414e',s=B)+path('M185 155 Q290 120 410 180 Q500 225 410 295 Q290 330 175 250 Q125 195 185 155 Z',T,4,fill='#0c2639')+text(320,230,'açık su',34,T)+text(320,330,'çevresi deniz buzu',27,B)+caption('Polinya • temsili plan, gerçek uydu görüntüsü değil')
 if k=='katabatic':return path('M55 130 L230 130 L520 325 L590 325',B,6)+path('M70 110 L230 110 L530 305',T,5)+arrow(260,115,470,260,G)+text(440,130,'soğuk, yoğun hava',28,G)+text(160,250,'buz yüzeyi',29,T)+caption('Yerçekimi etkisiyle yamaç aşağı akış')
 if k=='solif':return path('M50 130 L590 300 L590 350 L50 180 Z',T,3,fill='#21434b')+path('M50 100 Q190 100 240 185 Q310 155 365 230 Q430 210 490 285 L590 270 L590 300 L50 130 Z',G,4,fill='#4c4634')+arrow(140,155,300,215,G)+text(430,150,'ıslak üst tabaka',28,G)+text(180,315,'donmuş alt zemin',28,T)+caption('Yavaş yamaç akışı • büyütülmüş loblu kesit')
 if k=='dendritic':
  s=line(195,135,195,330,B,6)+line(455,135,455,330,T,6)
  for y in[180,245,310]:s+=line(110,y-45,195,y,B)+line(265,y-40,195,y,B)+line(370,y,455,y,T)+line(540,y,455,y,T)
  return s+text(190,110,'dendritik',30,B)+text(455,110,'kafes',30,T)+caption('Dal benzeri birleşim / yapıya bağlı paralel kollar')
 if k=='esker':return path('M60 220 Q170 100 280 225 T590 225',M,80)+path('M60 220 Q170 100 280 225 T590 225',G,35)+path('M60 220 Q170 100 280 225 T590 225',B,8)+text(320,110,'buz altı akarsu kanalı',29,B)+text(320,345,'buz çekilince kıvrımlı tortul sırt',28,G)+caption('Şematik kanal • morenle aynı birikim değil')
 raise ValueError(k)
DISPATCH.update({'as':astronomy,'co':geography})
