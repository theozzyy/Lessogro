"""Forty independently composed SVG teaching drawings; no network or AI assets.
Shared primitives ensure consistent strokes; each draw_* body specifies its own
geometry, numerical values, labels and reading path. Never redraw old batches.
"""
from pathlib import Path
import json,hashlib,html,math,textwrap
r=Path(__file__).resolve().parent.parent
cards=json.loads((r/'content-v96-authored.json').read_text(encoding='utf-8'))
out=r/'assets/lessons-v96';out.mkdir(parents=True,exist_ok=True)
gold='#ffd166';blue='#5bd2ff';teal='#49dec7';coral='#ff9386';ink='#edf6ff';muted='#b9d4e9';panel='#102237'
esc=lambda s:html.escape(str(s),quote=True)
def t(x,y,s,size=30,c=ink,anchor='middle',weight=600):
 return f'<text x="{x}" y="{y}" font-size="{size}" fill="{c}" text-anchor="{anchor}" font-weight="{weight}">{esc(s)}</text>'
def lines(x,y,s,width=27,size=28,c=ink,anchor='middle'):
 return ''.join(t(x,y+i*(size+15),line,size,c,anchor) for i,line in enumerate(textwrap.wrap(s,width=width)))
def line(x1,y1,x2,y2,c=blue,w=4,dash=''):
 return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}"'+(f' stroke-dasharray="{dash}"' if dash else '')+'/>'
def rect(x,y,w,h,fill=panel,stroke=blue,rx=12):
 return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="3"/>'
def circle(x,y,rad,fill=panel,stroke=blue,w=4):
 return f'<circle cx="{x}" cy="{y}" r="{rad}" fill="{fill}" stroke="{stroke}" stroke-width="{w}"/>'
def path(d,c=blue,w=4,fill='none'):
 return f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="{fill}" stroke-linecap="round" stroke-linejoin="round"/>'
def arrow(x1,y1,x2,y2,c=gold):
 a=math.atan2(y2-y1,x2-x1);d=12
 return line(x1,y1,x2,y2,c)+path(f'M {x2-d*math.cos(a-.5):.2f} {y2-d*math.sin(a-.5):.2f} L {x2} {y2} L {x2-d*math.cos(a+.5):.2f} {y2-d*math.sin(a+.5):.2f}',c)
def labelbox(x,y,w,s,c=blue):return rect(x,y,w,62,panel,c)+t(x+w/2,y+40,s,30,c)

def draw_tr_soru_ekinde_sinir():
 return labelbox(40,130,290,'katılacak',blue)+labelbox(350,130,250,'mısınız?',gold)+t(340,237,'boşluk',26,coral)+line(350,264,600,264,gold)+t(475,308,'mı + sınız',30,gold)+t(175,308,'sözcük',28,blue)
def draw_tr_pekistirme():
 return t(170,135,'PEKİŞTİRME',27,gold)+t(170,200,'sap + sarı',34)+line(60,227,280,227,gold)+t(170,280,'sapsarı',38,gold)+t(480,135,'İKİLEME',27,blue)+t(480,200,'sarı   sarı',34)+path('M380 230 v20 h200 v-20',blue)+t(480,300,'ayrı iki sözcük',27,blue)+line(325,110,325,330,muted,2)
def draw_tr_sira_sayisi():
 return t(145,165,'8.',72,gold)+t(320,165,'veya',28,muted)+t(480,165,'8’inci',55,teal)+line(75,210,565,210,muted,2)+t(320,277,'8.’inci',45,coral)+line(230,247,410,290,coral,4)+t(320,335,'İki işaret birlikte kullanılmaz.',27)
def draw_tr_kurum_kesme():
 return t(180,128,'KİŞİ',28,gold)+t(490,128,'KURUM',28,blue)+t(180,195,'Ece’ye',43)+lines(490,185,'Türk Dil Kurumuna',16,31)+path('M120 223 h120 M400 263 h180',teal)+t(180,315,'kesmeyle',29,gold)+t(490,315,'bitişik',29,blue)+line(325,115,325,340,muted,2)
def draw_tr_noktali_virgul():
 return t(145,135,'ÇANTADA',29,blue)+t(495,135,'RAFTA',29,teal)+labelbox(25,165,260,'kalem, silgi',blue)+labelbox(355,165,260,'sözlük, atlas',teal)+t(320,220,';',65,gold)+path('M35 260 v22 h570 v-22',gold)+t(320,333,'Grup içi: ,    Gruplar arası: ;',29)
def draw_tr_alinti_isareti():
 return rect(50,115,540,140,panel,gold,25)+path('M105 255 l-20 40 70-40',gold)+t(320,172,'“Taslak hazır mı?”',41)+t(320,220,'soru işareti içeride',27,gold)+t(390,325,'diye sordu.',35,blue)
def draw_tr_kisaltma_sesi():
 return labelbox(30,105,230,'TBMM',blue)+arrow(260,136,340,136)+t(490,146,'te-be-me-me',29)+t(480,205,'TBMM’ye',38,gold)+labelbox(30,250,230,'TÜBİTAK',teal)+arrow(260,281,340,281)+t(490,292,'sözcük gibi',29)+t(480,345,'TÜBİTAK’a',35,gold)
def draw_tr_hece_satir():
 return labelbox(45,112,135,'de',blue)+labelbox(190,112,180,'niz',teal)+labelbox(380,112,135,'ci',gold)+t(320,225,'Hece sınırları',29)+rect(65,250,480,97,panel,muted)+t(90,288,'de-',31,blue,'start')+t(90,330,'nizci',31,teal,'start')+t(390,310,'satır sonu',28,muted)

def draw_mat_euler_iz():
 nodes={'A':(260,145),'B':(465,145),'C':(365,290),'D':(80,290)}
 s=''.join(line(*nodes[a],*nodes[b],teal,5) for a,b in [('A','B'),('B','C'),('C','A'),('A','D')])
 for n,(x,y) in nodes.items():s+=circle(x,y,29,panel,gold if n in 'AD' else blue)+t(x,y+10,n,30)
 return s+t(90,230,'1',30,gold)+t(260,102,'3',30,gold)+t(465,103,'2',30,blue)+t(420,330,'2',30,blue)+t(490,245,'D → A',28)+t(490,283,'→ B → C',28)+t(490,321,'→ A',28)
def draw_mat_guvercin_yuvasi():
 s=''
 for i in range(12):
  x=30+(i%6)*98;y=110+(i//6)*106
  s+=rect(x,y,84,84,panel,blue)+t(x+42,y+31,i+1,26)
  s+=circle(x+27,y+59,9,gold,gold,2)
  if i==4:s+=circle(x+57,y+59,9,coral,coral,2)
 return s+t(320,350,'13 kişi > 12 ay → en az bir tekrar',28,gold)
def draw_mat_birlesim_sayma():
 return circle(245,200,104,'none',blue)+circle(390,200,104,'none',teal)+t(184,200,'10',42,blue)+t(317,200,'5',42,gold)+t(452,200,'5',42,teal)+t(190,105,'2’nin katları',27,blue)+t(455,105,'3’ün katları',27,teal)+t(320,350,'15 + 10 − 5 = 20',36,gold)
def draw_mat_alan_olasilik():
 return rect(206,110,220,220,panel,blue,0)+circle(316,220,110,'none',teal)+line(316,220,426,220,gold)+t(364,207,'r=1',26,gold)+t(155,232,'2',32,blue)+t(316,375,'P = π / 4',36,gold)+t(490,200,'düzgün',27)+t(490,238,'seçim',27)
def draw_mat_bagil_belirsizlik():
 return t(55,130,'2 ± 0,5 cm',32,ink,'start')+rect(65,154,450,44,'none',muted,6)+rect(65,154,450,44,blue,blue,6)+t(545,187,'%25',29,gold)+t(55,260,'100 ± 0,5 cm',32,ink,'start')+rect(65,284,450,44,'none',muted,6)+rect(65,284,9,44,teal,teal,0)+t(552,316,'%0,5',29,gold)+t(320,377,'Aynı mutlak, farklı göreli belirsizlik',26)
def draw_mat_renklendirme_kaniti():
 s=''
 for y in range(4):
  for x in range(4):
   xx=65+x*54;yy=110+y*54;dark=(x+y)%2==0
   s+=rect(xx,yy,54,54,blue if dark else ink,panel,0)
   if (x,y) in [(0,0),(3,3)]:s+=path(f'M{xx+7} {yy+7} l40 40 M{xx+47} {yy+7} l-40 40',coral,6)
 return s+t(450,150,'6 koyu',34,blue)+t(450,200,'8 açık',34)+rect(370,240,75,40,blue,blue,0)+rect(445,240,75,40,ink,ink,0)+t(450,320,'Her domino: 1 + 1',26,gold)+t(320,375,'Renk sayıları eşit değil → kaplanamaz.',27,gold)
def draw_mat_karmasik_eslenik():
 return arrow(80,300,385,300,muted)+arrow(100,325,100,95,muted)+line(100,290,220,130,gold,5)+line(100,290,220,290,blue)+line(220,290,220,130,teal)+circle(220,130,7,gold,gold)+t(235,110,'3 + 4i',30,gold)+t(155,325,'3',29,blue)+t(250,220,'4i',29,teal)+t(140,210,'5',32,gold)+t(465,170,'z × z̅',40)+t(465,230,'= 25',42,gold)+t(470,295,'|z| = 5',35)+t(385,335,'Re',26,muted)+t(58,115,'Im',26,muted)
def draw_mat_olcek_hacim():
 def cube(x,y,k):
  w=70*k;d=23*k
  return rect(x,y,w,w,panel,blue,0)+path(f'M{x} {y} l{d} {-d} h{w} v{w} l{-d} {d} M{x+w} {y} l{d} {-d}',teal)+path(f'M{x+w} {y+w} l{d} {-d}',teal)
 return cube(65,200,1)+cube(300,150,2)+t(110,325,'kenar a',29)+t(390,350,'kenar 2a',29)+t(210,132,'Alan ×4',34,teal)+t(480,105,'Hacim ×8',34,gold)

def draw_en_future_in_progress():
 return arrow(60,250,595,250,muted)+rect(160,175,320,50,teal,teal,25)+line(330,130,330,280,gold,4,'7 6')+t(330,112,'tomorrow, 6',32,gold)+t(320,210,'rehearsing',32,panel)+t(320,335,'O anda sürüyor olacak.',31)+t(70,290,'şimdi',25,muted)
def draw_en_future_complete():
 return arrow(50,280,590,280,muted)+arrow(150,190,390,190,teal)+circle(390,190,14,teal,teal)+line(470,125,470,310,gold,5)+t(470,115,'noon',32,gold)+t(255,157,'have packed',32,teal)+t(320,350,'Tamamlanma ≤ gelecek sınırı',29)+t(70,318,'şimdi',25,muted)
def draw_en_due_two_uses():
 return labelbox(180,105,280,'be due to',gold)+arrow(320,167,160,220,blue)+arrow(320,167,480,220,teal)+t(160,255,'leave at nine',31,blue)+t(480,255,'fog',37,teal)+t(160,315,'beklenen eylem',27)+t(480,315,'gecikmenin nedeni',26)
def draw_en_rather_subject():
 return t(70,125,'I’d rather',32,gold,'start')+labelbox(290,95,280,'sketch',blue)+t(430,202,'aynı özne → yalın fiil',26)+line(50,230,590,230,muted,2)+t(70,285,'I’d rather',32,gold,'start')+labelbox(290,250,280,'you sketched',teal)+t(430,350,'başka özne → geçmiş biçim',25)
def draw_en_adjective_order():
 return labelbox(60,155,110,'a',muted)+labelbox(180,155,200,'narrow',blue)+labelbox(390,155,200,'wooden',gold)+t(280,280,'boyut',30,blue)+t(490,280,'malzeme',30,gold)+t(320,347,'→ shelf',38,teal)+path('M210 125 h320',muted)
def draw_en_comparison_size():
 return t(70,130,'slightly safer',34,blue,'start')+line(75,165,165,165,blue,15)+t(70,240,'far safer',34,gold,'start')+line(75,275,510,275,gold,15)+t(320,350,'Çizgiler temsili; ölçülmüş risk değil.',25,muted)
def draw_en_fronted_object():
 return labelbox(35,120,280,'the schedule',blue)+labelbox(330,120,270,'we can change',teal)+path('M70 210 Q210 300 315 215',blue)+t(320,302,'Nesne öne, we can aynı sırada.',28)+t(320,355,'the venue we can’t',32,gold)
def draw_en_respectively():
 return labelbox(55,120,220,'kiln',blue)+labelbox(365,120,220,'oven',teal)+arrow(165,190,165,265,blue)+arrow(475,190,475,265,teal)+t(165,315,'900°',46,blue)+t(475,315,'220°',46,teal)+t(320,365,'respectively: ilk ↔ ilk, ikinci ↔ ikinci',25,gold)

def draw_hi_referans_meridyen():
 return circle(215,220,105,'none',blue)+path('M215 115 C145 160 145 280 215 325 C285 280 285 160 215 115',gold)+line(110,220,320,220,teal)+t(470,155,'1884',50,gold)+t(470,220,'Greenwich',32)+t(470,270,'0° boylam',34,gold)+t(215,370,'ortak referans',28)
def draw_hi_seneca_talep():
 return path('M80 110 h200 l40 40 v180 H80 Z',gold,4,panel)+line(280,110,280,150,gold)+line(280,150,320,150,gold)+t(195,180,'1848',46,gold)+t(195,232,'eşit hak',31)+t(195,275,'talebi',31)+t(390,235,'≠',65,coral)+lines(505,183,'otomatik yürürlük',12,32)+t(320,375,'Belgenin amacı ile sonucu ayrı sor.',26)
def draw_hi_suveys_baglanti():
 return rect(60,115,520,65,'#17344b',blue,18)+t(320,159,'AKDENİZ',34,blue)+rect(60,290,520,65,'#17344b',teal,18)+t(320,335,'KIZILDENİZ',34,teal)+rect(300,180,40,110,blue,blue,0)+t(135,232,'1869',40,gold)+t(135,273,'17 Kasım',26)+t(480,226,'kanal',31)+t(480,266,'ölçeksiz',25,muted)
def draw_hi_takvim_atlama():
 return rect(45,125,175,175,panel,blue)+t(132,161,'EKİM',30,blue)+t(132,265,'4',72)+rect(420,125,175,175,panel,teal)+t(507,161,'EKİM',30,teal)+t(507,265,'15',72)+arrow(235,205,405,205,gold)+t(320,150,'1582',34,gold)+t(320,260,'10 etiket',28)+t(320,350,'İlk benimseyen ülkelerde',30)
def draw_hi_catalhoyuk_cati():
 return path('M70 180 h170 m65 0 h265 M70 180 v145 h500 V180',gold,5,panel)+path('M240 180 v-25 h65 v25',teal)+line(250,180,200,300,blue,6)+line(277,180,227,300,blue,6)+''.join(line(250-10*i,180+24*i,277-10*i,180+24*i,blue,4) for i in range(1,5))+t(320,117,'çatıdan giriş',35,teal)+arrow(282,125,272,158,teal)+t(440,265,'bitişik ev',32)+t(320,374,'Temsili kesit; kazı planı değildir.',27)
def draw_hi_kablo_haber():
 return t(320,112,'1866 · Atlantik',35,gold)+path('M50 190 Q90 165 130 190 T210 190 T290 190 T370 190 T450 190 T530 190 T610 190',blue,3)+path('M65 155 C170 300 450 300 575 155',teal,6)+t(320,247,'haber: kabloyla',30,teal)+path('M230 305 h180 l-35 32 h-115 Z',gold,4,panel)+t(320,375,'insan ve eşya: gemiyle',29,gold)

def draw_fi_itme_alani():
 return arrow(90,305,580,305,muted)+arrow(90,305,90,103,muted)+rect(90,130,350,175,'#17344b',teal,0)+t(70,145,'4',29)+t(440,344,'2',29)+t(275,234,'8 N·s',48,gold)+t(55,105,'F (N)',25,blue)+t(565,345,'t (s)',25,blue)+t(110,345,'0',28)+t(320,383,'net kuvvet × süre = Δp',27)
def draw_fi_deligin_genlesmesi():
 return circle(155,225,73,panel,blue)+circle(155,225,39,'#071115',blue)+circle(465,225,91,panel,gold)+circle(465,225,49,'#071115',gold)+arrow(265,225,340,225,teal)+t(155,118,'önce',32,blue)+t(465,105,'sonra',32,gold)+t(320,370,'Serbest, düzgün genleşme • temsili',26)
def draw_bi_direnc_secimi():
 s=t(105,120,'çeşitlilik',28)+t(320,120,'seçilim',28)+t(535,120,'çoğalma',28)
 for i in range(12):s+=circle(65+i%4*27,175+i//4*39,8,gold if i<2 else blue,gold if i<2 else blue,2)
 for i in range(2):s+=circle(305+i*32,220,9,gold,gold,2)
 for i in range(8):s+=circle(490+i%3*31,180+i//3*40,9,gold,gold,2)
 return s+arrow(175,220,260,220,coral)+arrow(360,220,445,220,teal)+t(320,329,'Dirençli varyantın oranı artabilir.',28,gold)+t(320,373,'Temsili popülasyon; tedavi önerisi değil.',24,muted)
def draw_bi_endosimbiyoz():
 return '<ellipse cx="230" cy="220" rx="160" ry="105" fill="none" stroke="'+blue+'" stroke-width="5"/><ellipse cx="230" cy="220" rx="144" ry="88" fill="none" stroke="'+teal+'" stroke-width="4"/>'+path('M140 220 C135 165 270 160 275 220 S140 270 140 220',gold,4)+''.join(circle(x,y,5,ink,ink,2) for x,y in [(180,150),(300,250),(325,205),(145,262)] )+arrow(375,165,450,135,blue)+t(505,130,'çift zar',29,blue)+arrow(280,215,440,225,gold)+t(500,235,'DNA',32,gold)+t(320,369,'Birlikte değerlendirilen köken kanıtları',26)
def draw_co_antipot():
 return circle(320,220,105,'none',blue)+line(229,272.5,411,167.5,gold,4)+line(215,220,425,220,muted,2,'6 6')+circle(411,167.5,8,gold,gold)+circle(229,272.5,8,teal,teal)+t(490,125,'30° K, 40° D',29,gold)+t(140,335,'30° G, 140° B',28,teal)+t(320,383,'Temsili küre • 40° + 180° = 220° D',25)
def draw_co_ruzgar_gulu():
 return line(320,150,320,340,muted,2)+line(150,290,490,290,muted,2)+line(320,290,320,140,blue,28)+line(320,290,410,290,teal,28)+line(320,290,260,290,gold,28)+circle(320,290,12,panel,ink,2)+t(320,116,'K: %50',32,blue)+t(495,300,'D: %30',29,teal)+t(140,300,'B: %20',29,gold)+t(320,378,'10 gözlem • geldiği yön • temsili',26)
def draw_ki_azeotrop():
 return path('M90 110 v210 q0 20 20 20 h100 q20 0 20-20 V110',blue,5)+rect(92,225,136,112,'#17344b',blue,0)+t(160,285,'sıvı',30,blue)+t(160,175,'buhar',29,teal)+t(320,255,'=',60,gold)+t(490,170,'xA = yA',39,gold)+lines(490,235,'bileşim aynı',16,32)+t(320,380,'Aynı sıcaklık ve basınçtaki denge',26)
def draw_ki_ortalama_atom():
 return line(80,310,550,310,muted)+rect(120,130,120,180,blue,blue,0)+rect(350,190,120,120,teal,teal,0)+t(180,115,'%60',32,blue)+t(410,175,'%40',32,teal)+t(180,347,'20 u',30)+t(410,347,'22 u',30)+t(320,387,'ortalama: 20,8 u • varsayımsal',27,gold)
def draw_te_bayt_sirasi():
 return t(320,115,'0x4A2F · 16 bit',38,gold)+t(130,180,'büyük',29,blue)+t(130,297,'küçük',29,teal)+labelbox(240,145,140,'4A',blue)+labelbox(390,145,140,'2F',blue)+labelbox(240,262,140,'2F',teal)+labelbox(390,262,140,'4A',teal)+t(310,235,'düşük adres',23,muted)+t(460,235,'sonraki',23,muted)+t(320,379,'Bayt içindeki bit sırası değişmez.',27)
def draw_te_alfa_katman():
 return rect(60,130,220,190,'#0000ff',blue,0)+f'<rect x="150" y="180" width="220" height="140" fill="#ff0000" opacity="0.25"/>'+path('M150 180 h220 v140',coral,3)+t(480,170,'ön: α = 0,25',29,coral)+t(480,225,'arka: opak',29,blue)+t(480,290,'%25 + %75',35,gold)+t(320,375,'Basit kaynak-üstte bileştirme',28)

short_titles=['Soru ekinin iki sınırı','Pekiştirme ≠ ikileme','Sıra sayısında iki seçenek','Kişi adı ve kurum adı','İç liste ve dış sınır','Alıntının kendi sorusu','Yazıdan okunuşa, okunuştan eke','Hece ile satır sınırı','Kenarları bir kez dolaş','Kapasite tekrar doğurur','Çift sayımı geri al','Kare içinde düzgün seçim','Mutlak ve göreli belirsizlik','Kaplamada renk değişmezi','Eşlenik ve orijine uzaklık','Üç farklı ölçek','Gelecekte devam eden eylem','Gelecekte tamamlanma sınırı','Due to: eylem mi, neden mi?','Tercihin öznesini izle','Sıfatların göreli sırası','Farkın derecesini söyle','Nesne odağa taşınabilir','İki liste, aynı sıra','1884: ortak sıfır referansı','1848: bir eşitlik talebi','İki denizi bağlayan su yolu','Takvim etiketi ve geçen zaman','Erişim çatıdan olabilir','Haber ve yük aynı hızda değil','Grafikte alan = itme','Isınan delik de genişler','Varyantlar seçilir','Organelde köken izleri','Dünyanın karşı noktası','Rüzgâr nereden geliyor?','Bileşimlerin eşit olduğu nokta','Örneğin ağırlıklı ortalaması','İki bayt, iki saklama sırası','Üst katmanın renk katkısı']
assert len(short_titles)==len(cards)
for c,short_title in zip(cards,short_titles):
 fn=globals()['draw_'+c['slug'].replace('-','_')]
 heading=t(320,43,short_title,29,gold)
 svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 410" role="img" aria-labelledby="title desc"><title id="title">{esc(c["title"])}</title><desc id="desc">{esc(c["learningObjective"])}</desc><rect width="640" height="410" fill="#071115"/><g font-family="system-ui, sans-serif">{heading}{fn()}</g></svg>\n'
 file=f'assets/lessons-v96/{c["slug"]}.svg';p=r/file;p.write_text(svg,encoding='utf-8',newline='\n')
 meta=dict(key='v96-'+c['slug'],file=file,title=c['title'],author='DersKaydır · özgün kod çizimi',provider='DersKaydır Stüdyo',source=file,license='LicenseRef-KonuPik-Original',licenseUrl='ORIGINAL-DIAGRAMS-V96.html',checkedAt='2026-10-27',addedAt='2026-10-27',kind='original-diagram',credit='DersKaydır Stüdyo · özgün SVG',usageTerms='Bu uygulama için bağımsız SVG koduyla çizildi; ticari uygulamada kullanma, barındırma, dağıtma ve düzenleme amacıyla teslim edilir. Üçüncü taraf eser/lisans beyanı değildir.',changes='Başka bir görsel kopyalanmadı, izlenmedi, kırpılmadı veya renklendirilmedi.',context=c['media']['context'],composition=c['media']['composition'],informationSource=c['source'],sha256=hashlib.sha256(p.read_bytes()).hexdigest(),provenance={'method':'independent-svg-code','generator':'tools/build-feed-art-v96.py','drawingFunction':fn.__name__,'externalMedia':False,'aiImageGeneration':False})
 meta['compositionFamily']=c['media']['compositionFamily']
 (r/(file+'.json')).write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(json.dumps({'drawings':len(cards),'uniqueSHA256':len({hashlib.sha256((out/(c['slug']+'.svg')).read_bytes()).hexdigest() for c in cards})}))
