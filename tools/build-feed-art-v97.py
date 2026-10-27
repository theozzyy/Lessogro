"""V97 independent per-topic code drawings; no downloaded/AI media."""
from pathlib import Path
import json,hashlib,html,math
r=Path(__file__).resolve().parents[1]
cards=json.loads((r/'content-v97-authored.json').read_text(encoding='utf-8'))
out=r/'assets/lessons-v97';out.mkdir(exist_ok=True,parents=True)
G='#ffd166';B='#5bd2ff';T='#49dec7';R='#ff9386';W='#edf6ff';M='#b9d4e9';P='#102237'
esc=lambda s:html.escape(str(s),quote=True)
def txt(x,y,s,z=28,c=W,a='middle'):return f'<text x="{x}" y="{y}" font-size="{z}" fill="{c}" text-anchor="{a}" font-weight="600">{esc(s)}</text>'
def line(x,y,u,v,c=B,w=4,dash=''):return f'<line x1="{x}" y1="{y}" x2="{u}" y2="{v}" stroke="{c}" stroke-width="{w}"'+(f' stroke-dasharray="{dash}"' if dash else '')+'/>'
def rect(x,y,w,h,c=P,s=B,rx=12):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{c}" stroke="{s}" stroke-width="3"/>'
def circ(x,y,rad,c=P,s=B,w=3):return f'<circle cx="{x}" cy="{y}" r="{rad}" fill="{c}" stroke="{s}" stroke-width="{w}"/>'
def path(d,c=B,w=4,fill='none'):return f'<path d="{d}" fill="{fill}" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def arrow(x,y,u,v,c=G):
 a=math.atan2(v-y,u-x);return line(x,y,u,v,c)+path(f'M{u-12*math.cos(a-.5)} {v-12*math.sin(a-.5)} L{u} {v} L{u-12*math.cos(a+.5)} {v-12*math.sin(a+.5)}',c)
def box(x,y,w,s,c=B):return rect(x,y,w,60,s=c)+txt(x+w/2,y+40,s,29,c)

def tr_unlu_daralmasi():
 return box(45,125,220,'bekle + yor')+arrow(285,155,350,155)+box(370,125,230,'bekliyor',G)+box(45,255,220,'bekle + yecek')+arrow(285,285,350,285,T)+box(370,255,230,'bekleyecek',T)+txt(320,375,'Ek değişince yazım kararı da değişebilir.',26)
def tr_buyuk_unlu():
 return rect(35,105,275,225,s=G)+rect(330,105,275,225,s=B)+txt(172,150,'KALIN',30,G)+txt(468,150,'İNCE',30,B)+txt(172,210,'a · ı · o · u',32,G)+txt(468,210,'e · i · ö · ü',32,B)+txt(172,285,'uzaklık → u a ı',26)+txt(468,285,'incelik → i e i',26)+txt(320,380,'İstisna: elma → e + a',28,R)
def hi_quipu():
 s=path('M75 110 Q320 145 565 110',G,9)
 for i,x in enumerate([150,320,490]):
  color=[B,T,R][i];s+=path(f'M{x} 125 Q{x-20} 220 {x} 330',color,6)
  for j in range(i+1):s+=path(f'M{x-5} {205+j*32} q-17 -12 -17 2 q0 14 20 3',color,5)
 return s+txt(320,375,'Düğüm • konum • renk — temsili kayıt',26)
def hi_penny_post():
 return rect(60,120,220,150,s=B)+path('M65 130 L170 210 L275 130',B)+rect(215,128,50,65,s=G,rx=0)+txt(240,171,'1d',26,G)+txt(430,150,'1840',45,G)+txt(430,206,'Penny Black',30)+arrow(90,325,540,325,T)+txt(140,300,'ön ödeme',27,T)+txt(460,300,'gönderim',27,T)+txt(320,382,'Pul: posta ücreti ödenmiş.',28)
def co_ekman():
 return txt(320,103,'Kuzey Yarımküre • ideal model',26)+arrow(150,180,500,180,G)+txt(330,155,'rüzgâr',31,G)+arrow(230,200,230,325,T)+txt(410,280,'net taşınım',31,T)+path('M230 215 h35 v-35',M,3)+txt(282,243,'90°',27)+txt(320,379,'Derinlik boyunca toplam; tek yüzey oku değil.',24)
def co_saltasyon():
 s=arrow(60,105,570,105,B)+txt(320,89,'rüzgâr',25,B)+line(45,310,595,310,M)
 for x,h in [(65,175),(225,195),(385,165)]:s+=path(f'M{x} 310 Q{x+80} {h} {x+160} 310',G)+circ(x+80,(310+h)/2,7,G,G)
 return s+txt(320,360,'kısa sıçrama → çarpma → yeni sıçrama',26)+txt(320,395,'İzler ve yükseklikler temsili.',22,M)
def mu_anoksi():
 s=rect(90,110,460,210,s=T)+txt(320,153,'KAPALI KONTROLLÜ HACİM',26,T)+txt(320,217,'O₂ ↓',48,B)+rect(230,260,180,28,s=G)
 for x,y in [(122,183),(155,274),(500,180),(505,282)]:s+=circ(x,y,6,B,B)
 return s+txt(320,369,'Düşük oksijen • esere göre koşullar',27)
def mu_oddy():
 s=''
 for x,label,sample in [(55,'malzeme ile',True),(340,'kontrol',False)]:
  s+=rect(x,120,245,210,s=B)+txt(x+122,105,label,29,B)
  for j,(metal,col) in enumerate([('Cu',R),('Ag',W),('Pb',M)]):s+=rect(x+20+j*75,162,58,64,s=col)+txt(x+49+j*75,205,metal,26,col)
  if sample:s+=rect(x+55,270,135,30,s=G)+txt(x+122,260,'örnek',25,G)
  else:s+=txt(x+122,287,'örnek yok',25,M)
 return s+txt(320,380,'Metal kuponları kontrolle karşılaştır.',27)
def ed_palimpsest():
 s=rect(110,100,340,220,s=B,rx=3)
 for y in [145,190,235,280]:s+=path(f'M145 {y} q35 -12 75 0 t75 0 t75 0',B,3)
 s+=rect(220,145,315,205,c='#172432',s=G,rx=3)
 for y in [195,240,285]:s+=line(255,y,495,y,G,5)
 return s+txt(130,365,'eski katman',26,B)+txt(460,385,'yeni katman',26,G)
def ed_anadiplosis():
 return txt(215,130,'Tek çıkış bu',34)+txt(450,130,'kapı.',34,G)+line(415,145,485,145,G,5)+path('M450 155 C450 200 150 190 150 235',G)+txt(150,285,'Kapı,',34,G)+txt(400,285,'avluya açılıyor.',34)+txt(320,375,'Önceki birimin sonu → sonrakinin başı',26,T)
def ps_dilin_ucunda():
 return box(65,130,220,'tanıdık bilgi',B)+path('M295 160 h25 m35 0 h25',R,5)+box(395,130,180,'ad: ... ?',G)+txt(320,250,'erişim boşluğu',32,R)+txt(320,321,'parçalı ipucu: “ilk sesi...”',27,T)+txt(320,380,'Anlık erişememek ≠ hiç öğrenmemek',27)
def ps_kodlama_ozgullugu():
 s=rect(55,110,235,220,s=B)+rect(350,110,235,220,s=T)+txt(173,150,'ÖĞRENME',28,B)+txt(468,150,'HATIRLAMA',28,T)
 for x,y,col,shape in [(120,205,G,0),(210,265,B,1),(410,205,G,0),(500,265,R,1)]:s+=circ(x,y,20,col,col) if not shape else rect(x-20,y-20,40,40,s=col)
 return s+arrow(148,205,382,205,G)+txt(320,375,'Örtüşen ipucu erişimi destekleyebilir.',26)
def as_librasyon():
 s=''
 for x,shift in [(140,-16),(320,0),(500,16)]:
  s+=circ(x,175,57,s=B)+path(f'M{x+shift} 119 Q{x+shift-50} 175 {x+shift} 231',T,3)+circ(x+shift+13,178,8,G,G)
 s+=txt(320,272,'değişen bakış • temsili',27)
 s+=rect(120,305,400,32,s=M,rx=0)+rect(120,305,200,32,c=G,s=G,rx=0)+rect(320,305,36,32,c=T,s=T,rx=0)
 return s+txt(320,380,'Tek anda ~yarı; zaman içinde ~%59',28)
def as_ozdevinim():
 s=rect(65,105,510,230,s=M,rx=0)
 for x,y in [(110,140),(250,290),(495,155),(530,300)]:s+=circ(x,y,4,M,M)
 s+=circ(185,210,12,G,G)+circ(410,250,12,T,T)+arrow(205,214,389,246,B)+txt(165,185,'1. konum',26,G)+txt(430,292,'2. konum',26,T)
 return s+txt(320,380,'Açısal yer değiştirme / geçen yıl',27)
def bi_quorum():
 s=''
 for x,label,n in [(45,'seyrek sinyal',2),(355,'yoğun sinyal',6)]:
  s+=rect(x,130,240,180,s=T)+txt(x+120,112,label,28,T)
  for k in range(n):s+=circ(x+48+(k%3)*70,180+(k//3)*75,14,P,B)
  for k in range(n*2):s+=circ(x+25+(k*41)%195,155+(k*31)%135,3,G,G)
 return s+txt(320,370,'Sinyal birikimi → gen etkinliğinde yanıt',26)
def bi_isi_degisimi():
 s=txt(320,95,'GÖVDE',26)+txt(320,354,'AYAK',26)
 for y,color,cool in [(125,R,G),(175,G,T),(225,T,B),(275,B,'#4e6e9c')]:s+=rect(155,y,70,50,c=color,s=color,rx=0)+rect(415,y,70,50,c=cool,s=cool,rx=0)
 s+=arrow(120,135,120,310,R)+arrow(520,310,520,135,B)
 for y in [155,205,255,305]:s+=arrow(245,y,395,y,G)
 return s+txt(320,387,'Zıt kan akışı • arada ısı aktarımı',26)
def sa_anamorfoz():
 return f'<ellipse cx="190" cy="225" rx="140" ry="47" fill="{P}" stroke="{B}" stroke-width="4"/>'+line(70,225,310,225,T)+arrow(350,225,405,225,G)+circ(510,225,58,s=T)+txt(185,130,'yüzeyde uzamış',27,B)+txt(505,130,'uygun bakış',26,T)+txt(320,365,'Bakış açısına bağlı dönüşüm — temsili',25)
def sa_monotip():
 s=rect(40,120,235,200,s=B,rx=0)+rect(365,120,235,200,s=T,rx=0)+path('M95 265 V165 H185',G,14)+path('M550 265 V165 H460',G,14)+arrow(292,220,347,220,R)
 return s+txt(157,105,'boyalı yüzey',28,B)+txt(482,105,'ilk baskı',28,T)+txt(320,375,'Boya kâğıda aktarılır; yön tersine döner.',25)
def fe_sorites():
 s=''
 for x,n in [(110,15),(315,6),(525,1)]:
  for j in range(n):s+=circ(x-35+(j%5)*17,240-(j//5)*20,6,G,G)
 s+=arrow(170,205,250,205,T)+arrow(375,205,455,205,T)+txt(320,133,'“Bir tanecik fark etmez” adımı',28)+txt(320,330,'Adımı sınırsız taşımak sorun doğurur.',26,R)
 return s+txt(320,383,'Belirsiz sözcük: yığın',27)
def fe_cifte_etki():
 return box(35,190,170,'eylem',B)+arrow(220,210,375,135,G)+arrow(220,230,375,300,R)+box(390,102,215,'iyi amaç',G)+box(390,270,215,'yan etki',R)+txt(320,185,'amaçlanan',24,G)+txt(320,280,'öngörülen',24,R)+txt(320,385,'Niyet ayrımı tek başına izin değildir.',26)
def fi_arago():
 return circ(130,220,50,c='#05090c',s=M)+txt(130,125,'opak disk',29,M)+arrow(200,220,285,220,T)+circ(450,220,105,c='#05090c',s=B)+circ(450,220,8,c=G,s=G)+txt(450,95,'ekrandaki gölge',29,B)+txt(450,370,'merkezde ışık noktası',26,G)
def fi_barkhausen():
 s=rect(45,125,230,180,s=B)
 for x,y,dx,dy in [(100,170,30,0),(190,170,0,30),(100,250,-25,0),(190,250,30,0)]:s+=arrow(x,y,x+dx,y+dy,G)
 s+=arrow(295,215,340,215,T)+line(365,300,590,300,M)+path('M370 295 h25 l4 -50 l4 50 h35 l4 -100 l4 100 h35 l4 -70 l4 70 h60',R,4)
 return s+txt(155,105,'alan bölgeleri',28,B)+txt(475,105,'bobin sinyali',28,R)+txt(320,380,'Mikrosıçramalar • temsili sinyal',27)
def ki_misel():
 s=txt(160,110,'düşük derişim',28,B)+txt(480,110,'kümelenme',28,T)
 for x,y in [(90,190),(190,170),(140,285)]:s+=line(x,y,x+35,y+15,G)+circ(x,y,9,B,B)
 for i in range(10):
  a=2*math.pi*i/10;x=480+80*math.cos(a);y=225+80*math.sin(a);s+=line(x,y,480+35*math.cos(a),225+35*math.sin(a),G)+circ(x,y,9,B,B)
 return s+arrow(255,225,345,225,T)+txt(320,380,'Kritik aralık koşullara bağlıdır.',28)
def ki_zeolit():
 s=rect(225,110,190,220,s=T,rx=0)+rect(225,190,190,50,c='#071115',s=T,rx=0)+circ(105,215,12,B,B)+arrow(135,215,300,215,B)+circ(105,305,32,R,R)+line(150,305,205,305,R)+path('M190 290 l20 30 m0 -30 l-20 30',R)
 return s+txt(320,90,'giriş penceresi',29,T)+txt(505,215,'geçebilir',25,B)+txt(320,380,'Yalnız boşluk hacmi değil, giriş de belirler.',24)
def mz_akort():
 s=txt(320,100,'2f işareti ile gerçek kısmi ses',27)
 for y,label,color,xx in [(205,'ideal',B,[115,280,445]),(320,'gerçek tel',G,[115,295,480])]:
  s+=line(80,y,550,y,M)
  for j,x in enumerate(xx):s+=line(x,y,x,y-55,color,6)
  s+=txt(80,y+28,label,23,color,a='start')
 s+=line(280,118,280,323,M,2,'5 7')+txt(280,142,'2f',24,M)+txt(320,382,'Kayma gösterim için büyütüldü.',27)
 return s
def mz_hocket():
 s=txt(90,155,'ses 1',26,B)+txt(90,245,'ses 2',26,T)
 for i,note in enumerate(['do','re','mi','fa']):
  x=220+i*100;first=i%2==0
  s+=box(x-38,110,76,note if first else '—',B)+box(x-38,200,76,'—' if first else note,T)+txt(x,342,note,30,G)
 return s+txt(90,342,'bütün',26,G)+txt(320,390,'Sıra korunur; sesler birbirini tamamlar.',25)
def mi_ters_cati():
 s=''
 for y,h,label,color in [(110,45,'koruma tabakası',M),(155,85,'ısı yalıtımı',G),(240,40,'su yalıtımı',B),(280,50,'taşıyıcı',T)]:
  s+=rect(100,y,440,h,c=P,s=color,rx=0)+txt(320,y+h/2+9,label,27,color)
 return s+txt(320,381,'Isı yalıtımı örtünün üstündedir.',28)
def mi_kapiler():
 s=txt(165,110,'ince gözenek',28,B)+txt(475,110,'iri boşluk',28,T)+rect(55,140,220,170,s=B,rx=0)
 for x in range(80,260,28):s+=line(x,305,x,150,B,3)
 for i in range(3):
  for j in range(3):s+=circ(390+j*66,170+i*62,22,c=P,s=T)
 s+=arrow(165,340,165,170,G)+arrow(475,340,475,305,G)+line(435,297,515,297,R,5)
 return s+txt(320,392,'Kılcal yol kesilebilir; buhar ayrı değerlendirilir.',23)
def te_bloom():
 s='';bits=[1,0,0,1,0,1,0,0]
 for i,v in enumerate(bits):s+=rect(48+i*69,120,60,60,c=P,s=T if v else M,rx=0)+txt(78+i*69,161,v,30,T if v else M)
 return s+box(60,245,235,'bir bit 0 → yok',B)+box(345,245,235,'hepsi 1 → olabilir',G)+txt(320,380,'“Olabilir” için asıl kaydı kontrol et.',27)
def te_lamport():
 s=line(85,155,570,155,B)+line(85,300,570,300,T)+txt(60,165,'A',30,B)+txt(60,310,'B',30,T)
 for x,y,n,c in [(120,155,1,B),(250,155,2,B),(500,155,3,B),(120,300,1,T),(390,300,3,T),(540,300,4,T)]:s+=circ(x,y,20,P,c)+txt(x,y+9,n,25,c)
 return s+arrow(265,172,375,281,G)+txt(380,215,'mesaj: 2',26,G)+txt(320,375,'Alıcı: max(1, 2) + 1 = 3',28)

heads=['-yor ile daralma','Kalın ve ince ünlüler','Düğümlerle sayısal kayıt','1840: ön ödemeli posta','Ekman taşınımının yönü','Kumun sıçrayarak ilerlemesi','Oksijen azaltılarak müdahale','Oddy: örnek ve kontrol','Yazı yüzeyinde iki katman','Sondan başa sözcük köprüsü','Bilgi ile erişim arasındaki boşluk','Öğrenmeyle örtüşen ipucu','Ay’ın kenarlarının görünürlüğü','Gökyüzünde uzun dönem hareket','Kimyasal sinyalin birikimi','Karşı akımlı ısı değişimi','Bakışa göre toparlanan görüntü','Düz yüzeyden kâğıda aktarım','Küçük farkın belirsiz sınırı','Niyet ile öngörünün ayrılması','Gölgenin merkezindeki aydınlık','Mıknatıslanmada küçük sıçramalar','Misel oluşturma eşiği','Kristalin giriş penceresi','Piyano telinde inharmoniklik','Ezginin sesler arasında paylaşımı','Ters çatıda katman sırası','Kılcal su yolunu kesmek','Yaklaşık küme üyeliği','Lamport mantıksal zamanı']
assert len(cards)==len(heads)==30
for c,h in zip(cards,heads):
 fn=globals()[c['slug'].replace('-','_')]
 svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 410" role="img" aria-labelledby="title desc"><title id="title">{esc(c["concept"])}</title><desc id="desc">{esc(c["learningObjective"])}</desc><rect width="640" height="410" fill="#071115"/><g font-family="system-ui,sans-serif">{txt(320,42,h,29,G)}{fn()}</g></svg>\n'
 p=out/(c['slug']+'.svg');p.write_text(svg,encoding='utf-8',newline='\n')
 f=p.relative_to(r).as_posix()
 meta=dict(key='v97-'+c['slug'],file=f,title=c['title'],author='DersKaydır · özgün kod çizimi',provider='DersKaydır Stüdyo',source=f,license='LicenseRef-KonuPik-Original',licenseUrl='ORIGINAL-DIAGRAMS-V97.html',checkedAt='2026-10-27',addedAt='2026-10-27',kind='original-diagram',credit='DersKaydır Stüdyo · özgün SVG',usageTerms='Bu uygulama için bağımsız SVG koduyla çizildi; ticari uygulamada kullanma, barındırma, dağıtma ve düzenleme amacıyla teslim edilir. Üçüncü taraf lisans beyanı değildir.',changes='Dış görsel, ders kitabı şekli veya başka kartın çizimi kopyalanmadı; AI görseli kullanılmadı.',context=c['media']['context'],composition=c['media']['composition'],compositionFamily=c['media']['compositionFamily'],informationSource=c['source'],sha256=hashlib.sha256(p.read_bytes()).hexdigest(),provenance=dict(method='independent-svg-code',generator='tools/build-feed-art-v97.py',drawingFunction=fn.__name__,externalMedia=False,aiImageGeneration=False))
 (r/(f+'.json')).write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(json.dumps({'drawings':len(cards),'uniqueHashes':len({hashlib.sha256(p.read_bytes()).hexdigest() for p in out.glob('*.svg')})}))
