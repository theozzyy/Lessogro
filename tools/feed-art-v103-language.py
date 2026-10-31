def draw_language(k,a,c):
 if c['course']not in ['Edebiyat','İngilizce']:return None
 s='';family='linguistic-structure'
 if k=='narrative-rates':
  s=strips([('olay zamanı',[('duran an',110)])if a[0]=='duraklama'else('olay zamanı',[('yıllar geçer',310)]),('anlatı',[('betimleme sürer',310)])if a[0]=='duraklama'else('anlatı',[('…',80)])])+cap('Duraklama: anlatı sürer, olay ilerlemez.'if a[0]=='duraklama'else'Zaman eksiltisi: dönem anlatılmadan atlanır.');family='narrative-time-strips'
 elif k in ['event-frequency','voice-overlay','thought-report','narration-filter','information-boundary','author-levels','reader-role','annotated-page','emotion-scene']:
  if k=='information-boundary':s=rect(100,135,350,195,s=B)+text(275,180,'kurulmuş bilgi sınırı',27,B)+arrow(350,245,545,245,G)+text(470,310,'sınır aşımı',28,G)+cap('Paralepsis: odak sınırının ötesine bilgi')
  elif k=='author-levels':s=flow(['gerçek yazar','metinsel seçimler','örtük yazar'])+cap('Örtük yazar biyografik kişinin kendisi değildir.')
  elif k=='reader-role':s=compare('örtük okur','gerçek okurlar',['metnin varsaydığı','okuma konumu'],['farklı kişiler','fiilî okumalar'])+cap('Metinsel rol ≠ okur kitlesinin sayımı')
  elif k=='annotated-page':s=rect(170,120,300,225,s=M)+text(320,160,'önsöz / başlık',29,G)+''.join(line(205,y,435,y,B,3)for y in[195,220,245,270])+text(320,320,'dipnot',27,T)+cap('Paratekst: metni çevreleyen yönlendirici öğeler')
  elif k=='emotion-scene':s=flow(['nesneler','durum örgüsü','duygu etkisi'])+cap('Nesnel bağlılaşık: eleştirel bir öneri')
  else:raise ValueError('excluded language '+k)
  family='narrative-information-model'
 elif k in ['word-pattern','crossed-words','syntax-cross','root-tree','word-two-contexts','conjunction-strip','sentence-insertion','missing-word','broken-utterance','negated-opposite']:
  if k=='word-pattern':
   rows={'son':[['yolda','ışık'],['evde','ışık'],['aklımda','ışık']],'çerçeve':[['Yol','bizi çağırdı','yol']],'çift uç':[['Biz','araştırırız','birlikte'],['Biz','tartışırız','birlikte']]}[a[0]]
   for i,row in enumerate(rows):
    w=500/len(row)
    for j,v in enumerate(row):s+=box(70+j*w,145+i*68,w-8,v,G if (a[0]=='son'and j==len(row)-1)or(a[0]!='son'and j in[0,len(row)-1])else B,52)
  elif k=='crossed-words':s=box(100,145,170,'A',B)+box(370,145,170,'B',T)+box(100,285,170,'B',T)+box(370,285,170,'A',B)+line(270,200,370,285,G)+line(370,200,270,285,G)
  elif k=='syntax-cross':s=strips([('1',[('isim',130),('sıfat',130)]),('2',[('sıfat',130),('isim',130)])])+cap('Sözdizimsel A–B / B–A düzeni')
  elif k=='root-tree':s=network(['bil','bilgi','bilmek','bilgin'],[(0,1),(0,2),(0,3)],[(320,140),(120,290),(320,290),(520,290)])
  elif k=='word-two-contexts':s=compare('Bu yol uzak.','Çözüm yolu açık.',['yol: güzergâh'],['yol: yöntem'])
  elif k=='conjunction-strip':s=strips([('sıralama',[(v,w)for v,w in([('koştu',90),('gördü',90),('döndü',90)]if a[0]=='eksik'else[('ve',40),('geldi',70),('ve',40),('gördü',70),('ve',40),('gitti',70)])])])
  elif k=='sentence-insertion':s=strips([('cümle',[('Ece',80),('—sanırım—',160),('döndü.',100)])])+cap('Ana sözdizimi arasına eklenen birim')
  elif k=='broken-utterance':s=box(80,165,480,'Bunu bir daha yaparsan…',B,85)+line(100,300,370,300,T,5)+line(380,300,430,300,M,5,'4 9')
  elif k=='negated-opposite':s=compare('doğrudan','ölçülü ifade',['iyi'],['fena değil'])+cap('Karşıtını olumsuzlama → litotes')
  else:raise ValueError('excluded missing word')
  if k not in ['syntax-cross','sentence-insertion','negated-opposite']:s+=cap('Özgün Türkçe örnek / yapı şeması');family='rhetorical-word-arrangement'
 elif k=='unexpected-discovery':s=flow(['bir şey aranır','beklenmedik bulgu','yararlı sonuç'])+cap('serendipity • tesadüfî iyi keşif');family='lexical-event-process'
 elif k=='claim-caveat':s=box(70,145,500,'Öneri: bu yöntem işe yarayabilir.',B,70)+box(150,270,420,'caveat: veri koşulunu kontrol et',G,70)+path('M120 220 L120 305 L145 305',T)+cap('İddianın yanına sınırlayıcı kayıt');family='claim-qualification'
 elif k=='workflow-neck':s=poly([(80,140),(260,140),(290,205),(350,205),(380,140),(560,140),(560,320),(380,320),(350,255),(290,255),(260,320),(80,320),(80,140)],B)+arrow(100,230,535,230,T)+text(320,180,'bottleneck',29,G)+cap('Akışı sınırlayan dar işlem basamağı');family='process-bottleneck'
 elif k=='work-queue':
  for i in range(5):s+=rect(95+i*25,130+i*30,230,100,s=B)
  s+=text(310,315,'bekleyen işler',28,T)
  s+=arrow(455,230,560,230,G)+cap('backlog • yapılmayı bekleyen birikmiş işler');family='pending-work-stack'
 elif k=='argument-foundation':s=box(90,270,460,'kanıt / ilke / dayanak',G)+box(170,180,300,'sav',B)+arrow(320,255,320,245,T)+cap('underpin • savı alttan desteklemek');family='argument-foundation'
 elif k=='paths-converge':s=poly([(90,130),(320,230),(550,230)],B)+poly([(90,330),(320,230)],T)+arrow(320,230,550,130,G)+arrow(320,230,550,330,G)+text(145,235,'converge',27,B)+text(485,235,'diverge',27,G)+cap('Bir noktaya yaklaşma / yolların ayrılması');family='converging-diverging-paths'
 elif k=='concession-label':s=box(55,160,530,'Useful, albeit expensive.',B,75)+line(280,250,550,250,G,5)+text(320,315,'yararlı — pahalı olsa da',31,G)+cap('albeit • ana yargıya ödünleme ekler');family='concession-clause'
 elif k=='method-result':s=flow(['bir sistem','whereby: bu yolla','işleyen sonuç'])+cap('Yöntem / düzenek ile sonucu ilişkilendirir.');family='method-result-relation'
 elif k=='agreement-contrast':s=compare('tacit','explicit',['söylenmeden anlaşılan'],['açıkça ifade edilen'])+cap('Anlaşmanın nasıl belirtildiği');family='lexical-contrast'
 elif k=='intention-outcome':s=timeline(['niyet','eylem','istenmeyen sonuç'])+text(320,335,'inadvertent → kasıtsız',31,G)+cap('Sonucun varlığı niyet edildiğini göstermez.');family='intention-outcome-timeline'
 elif k=='salient-mark':s=rect(100,120,440,220,s=M)+''.join(circ(135+(i%8)*50,160+(i//8)*55,10,c=B,s=B)for i in range(24))+circ(410,215,24,c=G,s=G)+cap('conspicuous • kolay fark edilen');family='visual-salience-field'
 elif k=='meaning-fork':s=box(220,125,200,'bir ifade',G)+arrow(280,195,145,265,B)+arrow(360,195,495,265,T)+box(65,280,170,'anlam A',B)+box(405,280,170,'anlam B',T)+cap('ambiguous • birden çok okumaya açık');family='semantic-fork'
 elif k=='option-gates':s=strips([('plan A',[('koşullar ✓',180),('işleyebilir',140)]),('plan B',[('engel',180),('işlemez',140)])])+cap('viable • uygulanıp işleyebilecek seçenek');family='feasibility-gates'
 elif k=='distributed-marks':
  for i in range(4):
   for j in range(3):s+=rect(90+i*125,130+j*70,95,50,s=B)+circ(137+i*125,155+j*70,8,c=G,s=G)
  s+=cap('ubiquitous • birçok yerde yaygın bulunma');family='distributed-presence-map'
 elif k=='detail-check':s=rect(155,120,330,220,s=M)+''.join(text(210,165+i*52,'✓',30,T)+line(250,155+i*52,445,155+i*52,B,3)for i in range(4))+cap('meticulous • ayrıntıları özenle kontrol eden');family='detail-checklist'
 elif k=='irregular-events':s=arrow(80,245,565,245,M)+''.join(line(x,215,x,275,G,7)for x in[110,145,280,470,535])+cap('sporadic • düzensiz, ara sıra ortaya çıkan');family='irregular-event-ruler'
 elif k=='prerequisite-path':s=flow(['ön koşul','sağlanırsa geçiş','sonraki adım'])+cap('prerequisite • gereken ön koşul');family='dependency-path'
 elif k=='record-difference':s=table([['kayıt','miktar'],['liste A','18'],['liste B','21'],['fark','3']])+cap('discrepancy • uyuşması beklenen kayıtlarda fark');family='reconciliation-table'
 elif k=='contingency-branch':s=box(230,125,180,'ana plan',B)+arrow(290,195,150,265,T)+arrow(350,195,490,265,G)+box(65,280,170,'olağan yol',T)+box(405,280,170,'yedek hazırlık',G)+cap('contingency • olası duruma hazırlık');family='contingency-branch'
 elif k=='process-boost':s=arrow(80,255,530,255,B)+arrow(320,145,320,245,G,7)+text(320,125,'yeni impetus',29,G)+text(320,325,'sürece itici katkı',29,T)+cap('impetus • hareketi başlatan / artıran etki');family='process-impulse'
 elif k=='signal-threshold':s=axes()+poly([(100,290),(200,275),(270,235),(350,250),(440,165),(540,145)],B)+line(100,200,550,200,G,3,'7 5')+text(430,130,'threshold',31,G)+cap('Eşik: bir durumun başladığı sınır');family='signal-threshold-graph'
 elif k=='weak-link':s=node(130,230,'A',B)+node(510,230,'B',T)+line(165,230,475,230,G,3,'4 12')+cap('tenuous • zayıf, sağlam temeli olmayan bağ');family='weak-evidence-link'
 elif k=='linked-account':s=network(['1','2','3','4'],[(0,1),(1,2),(2,3)],[(110,230),(250,175),(390,285),(530,230)])+cap('coherent • parçaları anlamlı biçimde bağlanan');family='coherent-sequence-map'
 elif k=='coverage-matrix':s=table([['kapsam','A','B','C'],['1','✓','✓','✓'],['2','✓','✓','✓'],['3','✓','✓','✓']])+cap('exhaustive • kapsamı eksiksiz inceleyen');family='coverage-check-matrix'
 elif k=='role-removal':s=compare('önce','yeniden düzenleme',['görev gerekli','çalışan var'],['görev kaldırıldı','rol artık gerekli değil'])+cap('redundant • iş bağlamında kişisel kusur değil');family='organizational-role-change'
 else:raise ValueError('language '+k)
 return s,family
DRAWERS.append(draw_language)
