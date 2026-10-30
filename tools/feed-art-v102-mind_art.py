def psychology(k):
 if k=='blocking':return text(90,130,'önce',28,M)+box(170,95,90,'A',B)+arrow(285,125,370,125)+box(395,95,190,'sonuç',G)+text(90,240,'sonra',28,M)+box(170,205,150,'A + B',B)+arrow(345,235,380,235)+box(395,205,190,'sonuç',G)+text(320,330,'B tek başına zayıf beklenti oluşturabilir.',28,T)+caption('Önceden öğrenilen A, B öğrenmesini engelleyebilir.')
 if k=='algisal-hazirlama':return text(180,150,'PENCERE',38,B)+arrow(320,190,320,240,G)+text(180,300,'P_NC_RE',38,T)+text(490,150,'önceki sunum',26,M)+text(490,300,'kolaylaşan işlem',26,T)+caption('Örnek alıştırma; bilinçli hatırlama şart değildir.')
 if k=='bystander':
  s=node(320,220,'?',G,35)
  for x,y in[(110,140),(530,140),(110,320),(530,320)]:s+=node(x,y,'kişi',B,40)+arrow(x,y,285 if x<320 else 355,200 if y<220 else 240,M)
  return s+caption('“Başkası yapar” beklentisi sorumluluğu dağıtabilir.')
 if k=='overjust':return circ(170,210,65,s=T)+text(170,220,'ilgi',34,T)+circ(470,210,65,s=G)+text(470,220,'ödül',34,G)+arrow(255,210,380,210,G)+text(320,330,'Dış gerekçe içsel ilgiyi azaltabilir.',29)+caption('Koşula bağlı etki • her ödül için evrensel kural değil')
 if k=='serial':return axes()+path('M110 160 Q185 305 300 280 Q420 305 535 150',T,6)+text(135,125,'ilkler',29,G)+text(520,115,'sonlar',29,G)+text(320,350,'listedeki konum →',29)+caption('Şematik seri konum eğrisi • gerçek deney verisi değil')
 if k=='wm-loop':return ellipse(320,220,190,95,c='none',s=T)+arrow(225,135,430,135,B)+arrow(430,305,225,305,B)+text(320,205,'kısa ses izi',32,G)+text(320,255,'içten yineleme',30,T)+caption('Çalışma belleği modeli • fiziksel beyin kutusu değil')
 if k=='prototip-ornek':
  s=circ(175,220,60,s=B)+text(175,230,'özet',32,B)
  for x,y,n in[(410,130,'1'),(535,220,'2'),(410,310,'3')]:s+=node(x,y,n,T,30)
  return s+text(170,120,'prototip',30,B)+text(485,360,'saklı örnekler',27,T)+caption('Kategori merkezi / tek tek üyelerle karşılaştırma')
 if k=='temel-duzey':return box(190,95,260,'taşıt',M)+arrow(320,165,320,200)+box(175,215,290,'bisiklet',G)+arrow(320,285,320,305)+text(320,345,'dağ bisikleti',32,T)+caption('Temel düzey örneği • uzmanlıkla değişebilir')
 if k=='cogulcu-cehalet':return ''.join(node(x,190,'?',B,35)+text(x,285,'sakin görünüm',24,M)for x in[120,320,520])+arrow(170,190,270,190,G)+arrow(470,190,370,190,G)+text(320,120,'Herkes diğerine bakıyor.',31)+caption('Görünüşten yanlış ortak kanaat çıkarılabilir.')
 if k=='yardim-maliyeti':return path('M320 135 V330 M150 210 L490 210',M,6)+path('M150 210 L90 285 H210 Z',B,3)+path('M490 210 L430 285 H550 Z',G,3)+text(150,170,'çaba / risk',28,B)+text(490,170,'yarar',28,G)+text(320,350,'durumun değerlendirilmesi',28,T)+caption('Temsili tartı • kişinin sabit puanı değil')
 raise ValueError(k)

def philosophy(k):
 if k=='grue':return line(80,245,570,245,M)+line(360,125,360,305,G,3,dash='7 5')+text(360,110,'t',30,G)+text(190,180,'yeşil gözlemler',27,T)+text(480,180,'mavi öngörüsü',27,B)+''.join(circ(x,245,13,c=T,s=T)for x in[110,170,230,290])+circ(480,245,15,c=B,s=B)+caption('Aynı eski gözlemler, farklı kurulmuş yüklemler')
 if k=='hume':return rect(45,125,250,200,s=B)+rect(345,125,250,200,s=T)+wrap(170,170,'İdealar arası ilişkiler',width=17,z=29,c=B)+wrap(470,170,'Olgu sorunları',width=17,z=29,c=T)+text(170,290,'mantıksal bağ',26)+text(470,290,'deneyim',26)+caption('Hume’un ayrımı • belirli bir felsefi sınıflandırma')
 if k=='zombie':return circ(175,150,40,s=B)+path('M120 320 V240 Q175 190 230 240 V320',B,5)+circ(465,150,40,s=M)+path('M410 320 V240 Q465 190 520 240 V320',M,5)+text(175,350,'fiziksel eş',28,B)+text(465,350,'deneyim yok?',28,G)+caption('Düşünce deneyi • gerçek canlı bulunduğu iddiası değil')
 if k=='russell':return rect(100,120,440,195,s=B)+text(320,170,'R = {x | x ∉ x}',36,G)+text(320,235,'R ∈ R  ⇒  R ∉ R',30,B)+text(320,285,'R ∉ R  ⇒  R ∈ R',30,T)+caption('Sınırsız küme kurma varsayımının çelişkisi')
 if k=='possible':return ''.join(circ(x,200,60,s=c)+text(x,210,'N',36,c)+text(x,310,l,27,c)for x,c,l in[(120,B,'dünya 1'),(320,T,'dünya 2'),(520,G,'dünya 3')])+line(180,200,260,200,M)+line(380,200,460,200,M)+caption('Katı adlandırmada aynı nesne • dünyalar temsili')
 if k=='knowledge-how':return text(160,135,'kuralı söylemek',28,B)+rect(60,170,210,135,s=B)+text(165,220,'önermeler',30,B)+text(165,270,'açıklama',28,B)+path('M435 160 Q380 200 435 240 Q490 280 435 320',T,6)+text(455,135,'uygulayabilmek',28,T)+caption('Bilgi türleri arasındaki ilişki tartışmalıdır.')
 if k=='teleology':return ellipse(200,220,90,65,c='#3e3532',s=R)+arrow(295,220,410,160,T)+arrow(295,220,410,290,M)+text(500,165,'kan pompalama',27,T)+text(500,295,'ses çıkarma',27,M)+caption('Seçilmiş etki açıklaması / yan etki ayrımı')
 if k=='arrow':return ''.join(text(100,135+i*70,s,29,B)for i,s in enumerate(['A > B > C','B > C > A','C > A > B']))+arrow(245,210,345,210,G)+text(475,185,'ortak sıralama',28,T)+text(475,255,'koşullar bütünü',27,G)+caption('3+ seçenek • teorem belirli aksiyomlara bağlıdır.')
 if k=='temellendirme':return box(60,120,210,'neden → olay',B)+box(370,120,210,'temel → olgu',T)+arrow(165,205,165,270,B)+line(475,205,475,270,T,4)+text(165,315,'zamansal süreç',27,B)+text(475,315,'varlıksal bağlılık',27,T)+caption('Temellendirme, önce gelen neden olmak değildir.')
 if k=='tanisiklik':return circ(160,215,55,s=B)+text(160,225,'nesne',29,B)+arrow(225,215,305,215,T)+text(455,165,'doğrudan tanışıklık',27,T)+text(455,285,'betimleyici bilgi',28,G)+line(330,215,575,215,M,2)+caption('Russell’ın teknik ayrımı • gündelik tanım değil')
 raise ValueError(k)

def art(k):
 if k=='drypoint':return rect(65,255,510,70,c='#2b3c48',s=M,rx=1)+path('M65 255 H265 L285 225 L305 285 L325 225 L345 255 H575',G,5)+arrow(310,130,310,215,B)+text(310,110,'sivri uç',29,B)+text(150,210,'çapak',30,G)+arrow(185,220,270,240,G)+caption('Doğrudan çizilen levha • yükselen kenar mürekkep tutar')
 if k=='verre':return rect(85,145,470,25,c='#22566b',s=B,rx=0)+rect(150,175,100,35,c=G,s=G,rx=0)+rect(85,215,470,45,c='#28544f',s=T,rx=0)+arrow(320,80,320,130,B)+text(475,110,'izleyici',28,B)+text(440,195,'ön ayrıntı',28,G)+text(320,315,'Önce ayrıntı, sonra arka katman',29,T)+caption('Cam altı • kesitte ters çalışma sırası')
 if k=='damascene':return rect(70,200,500,125,c='#2b3e46',s=M,rx=1)+path('M250 200 L230 270 H410 L390 200',G,5,fill='#5f4d28')+text(320,170,'kakma metal',31,G)+text(320,350,'geniş tabanlı tutucu oyuk',29,B)+caption('Kaplama değil, farklı metalin yuvaya yerleşmesi')
 if k=='pentimento':return path('M100 300 Q150 100 290 155 L400 300',M,5)+path('M200 310 Q290 80 420 145 L535 310',B,7)+text(120,125,'eski sınır',28,M)+text(500,110,'yeni sınır',28,B)+caption('Temsili düzeltme izi • sahtelik kanıtı değildir.')
 if k=='sinopia':return rect(75,250,490,55,c='#35434a',s=M,rx=0)+rect(75,200,490,40,c='#643e32',s=R,rx=0)+rect(75,145,490,45,c='#2c4a50',s=B,rx=0)+text(320,125,'üst sıva / resim',29,B)+text(320,230,'ön çizimin bulunduğu katman',27,R)+caption('Fresk kesiti • kaynak eserin resmi kopyalanmadı')
 if k=='cartoon':
  s=rect(75,115,210,210,s=M,rx=0)+rect(355,115,210,210,s=B,rx=0)
  for x in[0,280]:
   for i in range(11):
    a=i*math.pi/10;s+=circ(180+x+65*math.cos(a),230-65*math.sin(a),3,c=G,s=G,w=1)
  return s+arrow(300,220,340,220,T)+caption('Delikli çizgi → tozla yüzeye aktarılan iz')
 if k=='gesso':return rect(90,250,460,55,c='#4e4130',s=G,rx=0)+rect(90,200,460,40,c='#7c817b',s=W,rx=0)+rect(90,155,460,30,c='#214c59',s=B,rx=0)+text(320,135,'boya',29,B)+text(320,230,'geleneksel alçı + tutkal zemin',28,W)+text(320,350,'taşıyıcı',29,G)+caption('Hazırlık katmanı • her modern ürün aynı bileşim değil')
 if k=='scumble':return rect(70,135,500,180,c='#173548',s=B)+''.join(path(f'M90 {165+i*30} l70 -12 l35 14 l90 -18 l55 12 l110 -8 l50 10',W,10)for i in range(5))+text(320,350,'Koyu yüzey ince açık sürüşün arasından görünür.',26,T)+caption('Örtücülük ve incelik • saydam lazurla aynı değil')
 if k=='prunt':return path('M190 130 H450 L425 310 Q320 350 215 310 Z',B,5,fill='#1a3c48')+''.join(circ(x,y,15,c='#23635f',s=T)for x,y in[(250,190),(320,190),(390,190),(260,260),(330,260),(400,260)])+text(320,110,'yüzeye eklenen kabartılar',28,T)+caption('Camda prunt • oyuk açma değil')
 if k=='trailing':return path('M240 120 H400 L385 165 Q465 250 400 330 H240 Q175 250 255 165 Z',B,4,fill='#193944')+''.join(path(f'M220 {180+i*33} Q320 {225+i*33} 420 {180+i*33}',G,6)for i in range(4))+text(320,350,'sıcak cam ipliği',29,G)+caption('Eklenen bezeme • sonradan kazıma değil')
 raise ValueError(k)
DISPATCH.update({'ps':psychology,'fe':philosophy,'sa':art})
