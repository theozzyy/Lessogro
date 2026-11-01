def draw_mind(k,a,c):
 if c['course']not in ['Psikoloji','Felsefe']:return None
 s='';family='conceptual-model'
 if k=='framing-pair':s=compare('kazanım çerçevesi','kayıp çerçevesi',['100 içinde','80 kazanım'],['100 içinde','20 kayıp'])+cap('Aynı sonuç farklı sunulur.');family='framing-comparison'
 elif k=='calibration-plot':
  s=axes(xlabel='güven →',ylabel='doğruluk')+line(85,330,550,125,M,2,'7 5')
  for x,y in zip(*a):s+=circ(85+470*x,330-205*y,8,c=G,s=G)
  s+=cap('Özgün örnek noktalar • köşegen: uyum');family='calibration-scatter'
 elif k in ['dual-channel-listening','filter-pipelines']:
  s=box(60,140,170,'mesaj A',B)+box(60,270,170,'mesaj B',T)+arrow(245,170,350,170,B)+arrow(245,300,350,300,T)
  if k=='dual-channel-listening':s+=ellipse(430,235,65,110,s=M)+text(430,240,'dinle',29,G)
  else:s+=rect(360,120,45,215,s=G)+arrow(420,170,565,170,B)+arrow(420,300,565,300,T,2 if a[0]=='attenuation'else 4)+text(490,235,'seçim',29,G)
  s+=cap('İki kanala ayrı mesaj'if k=='dual-channel-listening'else'Zayıflatma'if a[0]=='attenuation'else'Anlamdan sonra seçime ilişkin kuram');family='attention-channel-model'
 elif k in ['attention-display','attention-allocation','viewpoint-occlusion','looking-preference','possible-impossible']:
  if k=='attention-display':
   s=rect(100,120,440,220,s=M)+''.join(circ(x,y,13,s=B)for x,y in[(160,170),(260,280),(430,180),(480,280)])+poly([(300,190),(330,245),(270,245),(300,190)],G,4)+cap('Bir göreve odaklanırken beklenmedik öğe kaçabilir.')
  elif k=='attention-allocation':s=ellipse(220,230,100,80,s=B)+arrow(320,230,490,230,G,7)+rect(490,180,50,100,s=G)+text(220,335,'diğer ayrıntılar',28,M)+cap('Dikkat dağılımı • olayın tümü eşit kodlanmaz.')
  elif k=='viewpoint-occlusion':s=node(100,235,'A',B)+rect(280,140,45,195,s=M)+circ(450,235,25,s=G)+line(130,235,280,235,B)+text(450,335,'A’dan gizli',29,T)+cap('Benim gördüğüm ≠ herkesin gördüğü')
  elif k=='looking-preference':s=rect(90,150,170,130,s=B)+circ(470,215,65,s=G)+text(180,335,'bakış süresi A',27,B)+text(470,335,'bakış süresi B',27,G)+cap('Tercih göstergesi • sözel yanıt değildir.')
  else:s=compare('beklenen','beklenmedik',['nesne yolunda','engel var'],['sonuç şaşırtır','uzun bakış'])+cap('Bakış farkı kuramsal yorum gerektirir.')
  family='perceptual-scene'
 elif k in ['learning-curve','delayed-association','outcome-devaluation','context-rooms']:
  if k=='learning-curve':s=axes()+poly([(100,160),(230,300),(330,315),(420,315),(465,225),(550,270)],B)+line(405,130,405,330,G,3,'5 5')+cap('Sönme → zaman arası → kısmi tepki dönüşü')
  elif k=='context-rooms':s=''.join(rect(60+i*195,150,175,170,s=[B,T,G][i])+text(147+i*195,245,v,50,[B,T,G][i])for i,v in enumerate(a[0]))+cap('A’da edinim → B’de sönme → A’da yenilenme')
  elif k=='delayed-association':s=timeline(['tat','gecikme','rahatsızlık'])+cap('Bağ kurulması her zaman anlık yakınlık istemez.')
  else:s=flow(['eylem → ödül','ödül değeri düşer','eylemi yeniden ölç'])+cap('Sonuç değerine duyarlılık ayrı bir sınamadır.')
  family='learning-experiment-timeline'
 elif k in ['memory-interference','confidence-timeline','belief-boxes','shared-knowledge','audience-dialogue','situation-map','mental-state-map']:
  if k=='memory-interference':s=flow(['olay','sonradan bilgi','hatırlama'])+path('M130 285 Q320 345 510 285',R)+cap('Sonraki bilgi belleğe karışabilir.')
  elif k=='confidence-timeline':s=timeline(['teşhis','övgü / geri bildirim','güven raporu'])+cap('Sonraki güven, ilk andaki güvenle aynı olmayabilir.')
  elif k=='belief-boxes':s=compare('gerçek konum','karakter inancı',['nesne B’de','taşınmayı gördük'],['nesne A’da','taşınmayı görmedi'])+cap('Bilgi farkını izlemek → yanlış inanç görevi')
  elif k=='shared-knowledge':s=circ(245,235,100,c='none',s=B)+circ(395,235,100,c='none',s=T)+text(320,245,'ortak',28,G)+text(180,125,'A bilgisi',28,B)+text(460,125,'B bilgisi',28,T)+cap('Konuşma ortak zemin varsayımlarını kullanır.')
  elif k=='audience-dialogue':s=box(50,135,250,'uzmana: kısa terim',B,85)+box(335,250,255,'yeni öğrenene: açıklama',T,85)+arrow(250,240,390,190,G)+cap('Dinleyiciye göre ifade seçimi')
  elif k=='situation-map':s=network(['kişi','yer','amaç','zaman'],[(0,1),(0,2),(0,3)],[(320,235),(130,150),(510,150),(320,330)])+cap('Sözcük dizisinin ötesinde olay modeli')
  else:s=compare('istek','niyet',['olmasını arzulamak'],['yapmaya yönelmek'])+cap('Zihinsel durum türleri aynı değildir.')
  family='social-cognitive-information-model'
 elif k in ['research-timeline','discovery-validation','experience-sampling','report-windows','multimethod-record','cohort-attrition','quasi-design','decision-bottleneck']:
  if k=='research-timeline':s=timeline(['plan / yöntem','veri topla','sonuç'])+text(320,335,'önkayıt'if a[0]=='preregister'else'sonuçtan önce yöntem hakemliği',28,G)
  elif k=='discovery-validation':s=flow(['veri A: keşif','yeni hipotez','veri B: sınama'])
  elif k=='experience-sampling':s=timeline(['09:10','12:45','18:20'])+text(320,335,'gün içinde kısa deneyim kayıtları',28,G)
  elif k=='report-windows':s=strips([('anlık',[('şimdi',80),('şimdi',80),('şimdi',80)]),('günlük',[('günün geriye dönük özeti',310)])])
  elif k=='multimethod-record':s=compare('özbildirim','aygıt',['yaşanan deneyim','kişinin anlatımı'],['ölçülen sinyal','kayıt koşulları'])
  elif k=='cohort-attrition':s=bars(['başlangıç','ara izlem','son izlem'],a[0])+cap('Ayrılanların özellikleri sonuçları etkileyebilir.')
  elif k=='quasi-design':s=compare('deney','yarı deney',['rastgele atama','koşul denetimi'],['doğal gruplar','atama sınırlı'])
  else:s=flow(['bilgi / zaman','kısıtlar','yeterli seçenek'])+text(320,135,'Sınırlı akılcılık',31,G)
  if k!='cohort-attrition':s+=cap('Yöntem tasarımı ile sonuç iddiasını ayır.');family='research-design-layout'
 elif k in ['belief-process','nested-categories','support-pyramid','certainty-foundation','belief-network','two-level-claims','regress-branches','knowledge-implication']:
  if k=='belief-process':s=flow(['girdi','inanç üreten süreç','inanç'])+text(320,135,'Sürecin doğruya götürme eğilimi',28,G)
  elif k=='nested-categories':s=rect(90,125,460,215,s=B)+rect(150,175,340,140,s=T)+rect(225,225,190,65,s=G)+text(320,160,'geniş süreç türü',27,B)+text(320,210,'daha dar tür',27,T)+text(320,265,'tek örnek',27,G)
  elif k=='support-pyramid':s=box(70,280,500,'temel inançlar',G)+box(165,200,310,'türemiş gerekçeler',B)+box(240,120,160,'iddia',T)
  elif k=='certainty-foundation':s=compare('temel olma','kesinlik',['çıkarımsız dayanak'],['yanılmazlık savı'])
  elif k=='belief-network':s=network(['p','q','r','s','t'],[(0,1),(1,2),(2,3),(3,4),(4,0),(0,2),(1,4)])
  elif k=='two-level-claims':s=compare('gerekçe kuramı','doğruluk kuramı',['inanç desteği'],['doğrunun ne olduğu'])
  elif k=='regress-branches':s=flow(['gerekçe','yeni gerekçe','yeni gerekçe…'])+text(320,140,'Durma / döngü / sonsuzluk',29,G)
  else:s=flow(['p biliniyor','p → q yetkin çıkarım','q bilgisi'])+text(320,135,'Epistemik kapanış ilkesi',29,G)
  s+=cap('Epistemoloji: ayrı iddia türleri / tartışmalar');family='epistemic-support-structure'
 elif k in ['observable-hidden','explanation-fork','theory-history','models-to-data','test-bundle']:
  if k=='observable-hidden':s=compare('gözlenen','kuramsal',['ölçüm izleri','gözlemler'],['elektron vb.','açıklayıcı varlıklar'])
  elif k=='explanation-fork':s=box(215,125,210,'bilimsel başarı',G)+arrow(260,190,160,265,B)+arrow(380,190,480,265,T)+box(55,280,220,'yaklaşık doğruluk',B)+box(365,280,220,'rakip açıklamalar',T)
  elif k=='theory-history':s=timeline(['başarılı kuram','terk edilen öğeler','korunan öğeler'])
  elif k=='models-to-data':s=box(70,125,175,'model A',B)+box(390,125,175,'model B',T)+arrow(160,195,290,275,B)+arrow(480,195,350,275,T)+box(230,280,180,'aynı veri',G)
  else:s=flow(['ana kuram','yardımcı koşullar','öngörü'])
  s+=cap('Sav / itiraz / kanıt ilişkisinin temsili');family='philosophy-of-science-model'
 elif k in ['property-layers','many-to-one','causal-levels','counterfactual-path','causal-backup','parallel-causes']:
  if k=='property-layers':s=compare('B düzeyi','A düzeyi',['B aynı'],['A farklı olamaz'])+text(320,325,'Üstbelirim: B eşitliği → A eşitliği',28,G)
  elif k=='many-to-one':s=box(60,130,170,'alt yapı X',B)+box(410,130,170,'alt yapı Y',T)+arrow(145,195,290,265,B)+arrow(495,195,350,265,T)+box(205,280,230,'aynı üst özellik',G)
  elif k=='causal-levels':s=strips([('fiziksel',[('P₁',130),('P₂',130)]),('zihinsel',[('M₁',130),('M₂',130)])])+arrow(250,195,250,220,G)+text(490,335,'ters nedensellik yok',26,R)
  elif k=='counterfactual-path':s=compare('olay var','olay yok',['C → E'],['E olur muydu?'])
  elif k=='causal-backup':s=network(['A','B','E'],[(0,2)],[(120,150),(120,310),(520,230)])+line(150,310,490,230,M,3,'6 5')+text(300,325,'B yedekte',28,T)
  else:s=network(['A','B','E'],[(0,2),(1,2)],[(120,150),(120,310),(520,230)])+text(320,135,'iki yeterli yol',28,G)
  s+=cap('Yapısal düşünce modeli • deney verisi değil');family='dependence-causal-graph'
 elif k in ['moral-fork','choice-backup','ethical-regions','reason-context']:
  if k=='moral-fork':s=box(200,125,240,'benzer denetim',G)+arrow(260,195,145,265,B)+arrow(380,195,495,265,T)+box(55,280,180,'koşul / sonuç A',B)+box(405,280,180,'koşul / sonuç B',T)+cap('Sonuçsal şans'if a[0]=='result'else'Durumsal şans')
  elif k=='choice-backup':s=flow(['kendi gerekçesi','seçilen eylem'])+text(320,135,'Yedek müdahaleci fiilen devrede değil',27,G)+cap('Alternatif olanak / sorumluluk tartışması')
  elif k=='ethical-regions':s=compare('zorunlu','ödev üstü',['yapılmalı'],['övgüye değer','zorunlu değil'])+cap('Yalnız izin verilebilir olandan da farklı')
  else:s=compare('bağlam A','bağlam B',['özellik → lehte'],['aynı özellik → aleyhte'])+cap('Tikelcilik: gerekçenin yönü bağlama duyarlı')
  family='ethical-case-comparison'
 else:raise ValueError('mind '+k)
 return s,family
DRAWERS.append(draw_mind)
