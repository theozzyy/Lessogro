def draw_technology(k,a,c):
 if c['course']!='Teknoloji':return None
 s='';family='algorithm-data-layout'
 if k in ['segment-tree','lazy-tree','ancestor-jumps','lca-tree']:
  if k in ['segment-tree','lazy-tree']:
   vals=a[0];s=network([str(sum(vals)),str(sum(vals[:2])),str(sum(vals[2:]))]+list(map(str,vals)),[(0,1),(0,2),(1,3),(1,4),(2,5),(2,6)],[(320,135),(180,225),(460,225),(100,325),(245,325),(395,325),(540,325)])
   if k=='lazy-tree':s+=text(475,125,'bekleyen +5',27,G)
   s+=cap('Aralık toplamları'if k=='segment-tree'else'Çocuklara gerektiğinde aktarılacak etiket')
  elif k=='ancestor-jumps':
   s=timeline(['v','2¹ ata','2² ata','2³ ata'])+path('M85 220 Q320 70 550 220',T)+cap('Atlama tablosu • 2ᵏ uzaklıklar')
  else:s=network(['A','B','C','D','E','F'],[(0,1),(0,2),(1,3),(1,4),(2,5)],[(320,125),(180,210),(460,210),(100,315),(250,315),(500,315)])+path('M100 315 Q180 255 250 315',G)+cap('D ve E için en yakın ortak ata B')
  family='rooted-tree'
 elif k in ['prefix-impact','fenwick-intervals','range-difference','sparse-blocks','overlap-blocks','dp-direction','dp-reachability']:
  n=8;s=''.join(box(55+i*66,150,60,str(i+1),B,50)for i in range(n))
  if k=='prefix-impact':s+=arrow(220,245,550,245,G)+text(320,300,'Tek değişim → sonraki önekler',28,T)
  elif k=='fenwick-intervals':
   for i,(l,r)in enumerate([(1,2),(1,4),(5,6),(1,8)]):s+=rect(55+(l-1)*66,225+i*30,(r-l+1)*66-6,20,c='none',s=T)
  elif k=='range-difference':s+=rect(55,230,6*66-6,28,c='none',s=G)+rect(55,285,2*66-6,28,c='none',s=R)+text(420,325,'P[6] − P[2]',30,T)
  elif k=='sparse-blocks':s+=rect(55,230,4*66-6,30,c='none',s=T)+rect(55+4*66,285,4*66-6,30,c='none',s=G)
  elif k=='overlap-blocks':s+=rect(55+66,230,4*66-6,30,c='none',s=T)+rect(55+3*66,285,4*66-6,30,c='none',s=G)+text(320,335,'min(x,x) = x',30,G)
  elif k=='dp-direction':s+=arrow(550,255,95,255,G)+text(320,320,'0/1 çanta: kapasiteyi geriye tara',28,T)
  else:s+=text(320,245,'Erişilebilen ağırlıklar: 0, 3, 5',28,T)+text(320,310,'Kapasite sınırı 7 ≠ kullanılan ağırlık',27,G)
  s+=cap({'prefix-impact':'Sorgu / güncelleme maliyeti birlikte','fenwick-intervals':'Fenwick: i, en düşük açık bit kadar kapsar.','range-difference':'[3,6] aralığı için iki önek farkı','sparse-blocks':'Durağan dizide 2ᵏ uzunluklu bloklar','overlap-blocks':'Örtüşme toplamda değil, min’de güvenli','dp-direction':'Aynı nesnenin yeniden kullanımını önler.','dp-reachability':'State tanımı cevap türünü değiştirir.'}[k]);family='indexed-array-ranges'
 elif k in ['suffix-list','lcp-strips','prefix-suffix','period-blocks','z-match','rolling-window']:
  if k=='suffix-list':s=table([['dizin','sonek'],['3','a'],['1','aka'],['2','ka'],['0','kaka']])
  elif k=='lcp-strips':s=table([['sonek','öncekiyle LCP'],['a','—'],['ama','1'],['ma','0'],['mama','2']])
  elif k=='prefix-suffix':s=text(320,165,'a b a b a',42,B)+line(220,195,350,195,G,7)+line(290,215,420,215,T,7)+text(320,295,'önek aba = sonek aba',31,G)
  elif k=='period-blocks':s=strips([('dizi',[('abc',110),('abc',110),('abc',110)]),('periyot',[('3',110)])])
  elif k=='z-match':s=table([['dizi','a b a c a b a'],['Z[4]','3'],['eşleşen','a b a']])
  else:s=strips([('önce',[('abc',180),('de',110)]),('sonra',[('a',55),('bcd',180),('e',55)])])+text(320,335,'Çıkar → kaydır → yeni karakteri ekle',27,G)
  s+=cap('Dizi örnekleri özgün; karşılaştırma konumu önemlidir.');family='string-alignment'
 elif k in ['aho-trie','failure-links']:
  labels=['∅','a','t','t','a']if k=='aho-trie'else['∅','b','a','a','b'];s=network(labels,[(0,1),(0,2),(1,3),(2,4)],[(320,125),(190,225),(450,225),(130,325),(510,325)])
  if k=='failure-links':s+=arrow(130,325,450,225,G)
  s+=cap('Birçok deseni ortak önekle izle'if k=='aho-trie'else'Başarısız geçiş → uygun sonek durumuna dön');family='automaton-trie'
 elif k in ['storage-timeline','recovery-pages','version-timeline','transaction-schedule','two-phase-votes']:
  if k=='storage-timeline':s=timeline(['WAL yaz','WAL kalıcı','sayfa yaz'])+cap('Kalıcı günlük, veri sayfasından önce')
  elif k=='recovery-pages':s=flow(['kalıcı günlük','REDO','eksik sayfa'])+cap('Çökme sonrası günlükten yeniden uygulama')
  elif k=='version-timeline':s=strips([('T1 görünümü',[('v1',100),('v1',100)]),('T2 yazar',[('v1',100),('v2',100),('commit',100)])])+cap('MVCC: uygun sürüm / görünüm seçimi')
  elif k=='transaction-schedule':
   mode=a[0]
   rows={'read-committed':[['an','T1','T2'],['1','oku: 4',''],['2','','yaz: 5 ✓'],['3','oku: 5','']], 'write-skew':[['işlem','okuma','yazma'],['T1','A=1, B=1','A=0'],['T2','A=1, B=1','B=0']], 'serializable':[['çalışma','garanti'],['eşzamanlı','seri sırayla eşdeğer'],['çatışma','yeniden deneme olabilir']]}[mode]
   s=table(rows)+cap('Yalıtım düzeyinin sağladığı davranış')
  else:s=flow(['hazırla','oyları topla','commit / abort'])+text(320,135,'Hazır ≠ kesin commit',31,G)+cap('İki aşamalı kesinleştirme')
  family='transaction-time-schedule'
 elif k in ['quorum-sets','term-timeline','replicated-logs']:
  if k=='quorum-sets':
   s=''.join(node(110+i*105,230,str(i+1),B)for i in range(5))+rect(70,180,290,100,c='none',s=G)+rect(280,165,290,130,c='none',s=T)+cap('5 düğümde iki 3’lü çoğunluk kesişir.')
  elif k=='term-timeline':s=timeline(['dönem 3','dönem 4','dönem 5'])+cap('Eski dönem bilgisi yeni liderliği geçersiz kılamaz.')
  else:s=table([['dizin','1','2','3'],['lider dönemi','2','3','3'],['takipçi dönemi','2','3','—']])+cap('Dizin ve dönem birlikte günlük eşleştirir.')
  family='consensus-log-layout'
 elif k in ['page-map','address-bits','page-fragment','page-sizes']:
  if k=='page-map':
   for i,v in enumerate(a[0]):y=135+i*55;s+=box(90,y,140,'sanal '+str(i),B,42)+arrow(240,y+20,390,135+v*32,T)+box(400,135+v*32,160,'çerçeve '+str(v),G,42)
  elif k=='address-bits':s=strips([('sanal',[('sayfa no',220),('ofset',110)]),('fiziksel',[('çerçeve',220),('ofset',110)])])+text(320,335,'Ofsetin 12 biti korunur.',29,T)
  elif k=='page-fragment':s=rect(180,130,280,210,s=B)+rect(180,260,280,80,c='#35414d',s=G)+text(320,205,'kullanılan',29,B)+text(320,310,'iç boşluk',29,G)
  else:s=rect(80,175,480,130,s=G)+''.join(line(80+i*30,175,80+i*30,305,B,2)for i in range(1,16))+text(320,140,'Çok küçük sayfa ↔ bir büyük sayfa',28,T)
  s+=cap('Sanal bellek • adres / alan düzeni');family='memory-page-layout'
 elif k in ['cpu-gantt','job-metrics','ticket-queue']:
  if k=='cpu-gantt':s=strips([('CPU',[(v,80)for v in(['A','B','C','A']if a[0]=='round-robin'else['B','C','A'])])])+text(320,300,'zaman dilimleri'if a[0]=='round-robin'else'Bilinen iş süreleri: kısa önce',28,G)
  elif k=='job-metrics':s=timeline(['geliş: 0','ilk CPU: 2','bitiş: 9'])+text(320,335,'yanıt: 2 • dönüş: 9',31,G)
  else:s=strips([('sıra',[(str(v),100)for v in a[0]])])+text(320,315,'servis verilen: 12',32,G)
  s+=cap('Zamanlama ölçütleri / kuyruk sırası');family='scheduling-gantt'
 elif k in ['cas-switch','spin-vs-sleep']:
  if k=='cas-switch':s=flow(['beklenen: 7','değer = 7 mi?','evetse → 8'])+cap('Karşılaştır ve değiştir: atomik koşullu işlem')
  else:s=compare('spin','uyku',['tekrar dene','CPU kullanır'],['beklemeye al','uyandırılınca dön'])+cap('Tercih bekleme süresi ve sisteme bağlıdır.')
  family='synchronization-state'
 elif k in ['multiplex-streams','flow-credit']:
  if k=='multiplex-streams':s=strips([('akış A',[('A1',80),('A2',80),('A3',80)]),('akış B',[('B1',80),('B2',80)])])+cap('Ayrı akışlar kendi sıralarını korur.')
  else:s=rect(110,170,420,110,s=B)+''.join(rect(120+i*65,180,55,90,c=T if i<4 else P,s=T)for i in range(6))+text(320,140,'alıcı kredisi: 6 • kullanılan: 4',28,G)+cap('Akış kontrolü alıcının tamponunu korur.')
  family='network-stream-layout'
 elif k in ['scc-condensation','weighted-graph','relaxation','floyd-path','distance-matrix']:
  if k=='scc-condensation':s=network(['A','B','C','D'],[(0,1),(1,0),(1,2),(2,3),(3,2)],[(150,175),(150,295),(470,175),(470,295)],directed=True)+ellipse(150,235,65,105,c='none',s=G)+ellipse(470,235,65,105,c='none',s=T)+cap('Karşılıklı erişilenler → tek bileşen')
  elif k=='distance-matrix':s=table([['D','A','B','C'],['A','0','2','5'],['B','1','−1','3'],['C','4','1','0']])+cap('Ara adım örneği: negatif köşegen → çevrim')
  else:
   s=network(['A','B','C'],[(0,1),(1,2),(0,2)],[(100,285),(320,140),(550,285)],directed=True)
   labs=([4,-2,5]if k=='relaxation'else[2,3,7]if k=='floyd-path'else[4,-2,6])
   for x,y,v in[(195,180,labs[0]),(450,180,labs[1]),(320,320,labs[2])]:s+=text(x,y,str(v),30,G)
   s+=cap('Ara yol: '+str(labs[0]+labs[1])+' < '+str(labs[2]))
  family='graph-shortest-path'
 else:raise ValueError('technology '+k)
 return s,family
DRAWERS.append(draw_technology)
