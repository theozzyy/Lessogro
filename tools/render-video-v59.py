from pathlib import Path
import sys,os,json,subprocess,math,hashlib
sys.dont_write_bytecode=True
import argparse
parser=argparse.ArgumentParser(description='Lessogro V59: bu derse özel yerel Türkçe ses ve özgün video üretimi')
parser.add_argument('--model-dir',type=Path,required=True,help='Resmî Coqui Türkçe glow-tts ve hifigan alt klasörlerini içeren dizin')
parser.add_argument('--work-dir',type=Path,default=Path('video-build-work'))
args=parser.parse_args()
HERE=args.work_dir.resolve();HERE.mkdir(parents=True,exist_ok=True)
MODELS=args.model_dir.resolve()
for k in ['TTS_HOME','TORCH_HOME','HF_HOME','MPLCONFIGDIR']:os.environ[k]=str(HERE/'video-cache'/k)
os.environ['PYTHONDONTWRITEBYTECODE']='1'
import numpy as np, soundfile as sf, torch,imageio_ffmpeg
from TTS.api import TTS
from PIL import Image,ImageDraw,ImageFont
torch.set_num_threads(4)
OUT=Path(__file__).resolve().parent.parent/'assets/video-v59';OUT.mkdir(parents=True,exist_ok=True)
parts=HERE/'narration-v59';parts.mkdir(exist_ok=True)
source='https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy'
captions=[
 'Suda serbestçe yüzen bir cisim düşün. Dengedeyken yukarı yönlü kaldırma kuvveti, aşağı yönlü ağırlığa eşittir.',
 'Arşimet ilkesine göre kaldırma kuvveti, yer değiştiren sıvının ağırlığı kadardır. Hesapta cismin yalnızca sıvı içinde kalan hacmini kullanırız.',
 'Homojen cismin batan hacim oranı, cismin yoğunluğunun sıvı yoğunluğuna oranıdır. Cismin yoğunluğu suyun yoğunluğunun onda yedisi ise hacminin yüzde yetmişi batar.',
 'Cismin tamamı batmışsa, aynı sıvıda derine indirmek tek başına kaldırma kuvvetini artırmaz. Burada hacmin değişmediğini ve sıvının sıkıştırılamaz olduğunu varsayıyoruz.',
 'Son kontrol: ip gerilmesi veya taban teması var mı? Varsa yalnız ağırlık ve kaldırma kuvvetini eşitleme; diğer kuvvetleri de dengeye kat.'
]
model=MODELS
api=TTS(model_path=str(next((model/'glow-tts').rglob('*.pth*'))),config_path=str(next((model/'glow-tts').rglob('config.json'))),vocoder_path=str(next((model/'hifigan').rglob('*.pth*'))),vocoder_config_path=str(next((model/'hifigan').rglob('config.json'))),progress_bar=False).to('cpu')
sr=api.synthesizer.output_sample_rate;arrays=[];segments=[];cursor=.35
for i,caption in enumerate(captions):
 p=parts/f'kaldirma-{i}.wav'
 if not p.exists():api.tts_to_file(text=caption.lower(),file_path=str(p),split_sentences=True)
 a,rate=sf.read(p);assert rate==sr
 if a.ndim>1:a=a.mean(axis=1)
 nz=np.flatnonzero(np.abs(a)>.008)
 if len(nz):a=a[max(0,nz[0]-int(sr*.06)):min(len(a),nz[-1]+int(sr*.12))]
 a=a.astype(np.float32);a*=.85/max(.01,float(np.max(np.abs(a))))
 arrays.append(a)
 print('SPEECH',i,len(a)/sr,flush=True)
ff=imageio_ffmpeg.get_ffmpeg_exe();tempo=max(1,sum(len(a) for a in arrays)/sr/47)
if tempo>1.4:raise RuntimeError('Narration too long')
if tempo>1.005:
 for i,a in enumerate(arrays):
  raw=parts/f'{i}-raw.wav';sped=parts/f'{i}-sped.wav';sf.write(raw,a,sr)
  subprocess.run([ff,'-y','-loglevel','error','-i',str(raw),'-af',f'atempo={tempo}',str(sped)],check=True);arrays[i]=sf.read(sped)[0]
all_audio=[np.zeros(int(sr*cursor))]
for i,(caption,a) in enumerate(zip(captions,arrays)):
 start=cursor;end=start+len(a)/sr;cursor=end+.45
 segments.append(dict(caption=caption,start=start,end=end,sceneEnd=cursor));all_audio.extend([a,np.zeros(int(sr*.45))])
wav=OUT/'kaldirma.wav';sf.write(wav,np.concatenate(all_audio),sr,subtype='PCM_16')
duration=len(np.concatenate(all_audio))/sr
W,H,FPS=540,960,24
def ft(n,b=False):return ImageFont.truetype('C:/Windows/Fonts/'+('arialbd.ttf' if b else 'arial.ttf'),n)
def tx(d,xy,s,n=26,c='#f5f3e9',b=False):d.text(xy,s,font=ft(n,b),fill=c)
def wrap(d,s,x,y,width,n=25,c='#f5f3e9'):
 line=''
 for word in s.split():
  q=(line+' '+word).strip()
  if d.textlength(q,font=ft(n))>width and line:tx(d,(x,y),line,n,c);y+=n*1.32;line=word
  else:line=q
 if line:tx(d,(x,y),line,n,c)
def arrow(d,x,y,dy,c):
 d.line((x,y,x,y+dy),fill=c,width=7);k=1 if dy>0 else -1;d.polygon([(x,y+dy),(x-12,y+dy-18*k),(x+12,y+dy-18*k)],fill=c)
titles=['Yüzmek: kuvvet dengesi','Batan hacim önemlidir','Yoğunluktan hacim oranına','Derinlik tek başına yetmez','Dengeyi doğru kur']
def frame(t):
 i=next((j for j,s in enumerate(segments) if t<s['sceneEnd']),4);local=t-segments[i]['start']
 im=Image.new('RGB',(W,H),'#101b1d');d=ImageDraw.Draw(im)
 tx(d,(32,42),'LESSOGRO  /  FİZİK',20,'#eac978',True);tx(d,(32,88),titles[i],29,b=True)
 tx(d,(32,134),'Özgün hareketli şema · gerçek deney değildir',17,'#a4bcb7')
 d.rounded_rectangle((24,205,516,695),20,fill='#192d30')
 # Görsel sabit bir kapta serbest yüzen cismin şematik kesitidir.
 water=395;left,right=75,465;top,bottom=water-42,water+98
 if i==3:top=water+65;bottom=top+140
 d.rectangle((left,water,right,650),fill='#265e72')
 for x in range(left,right,5):
  yy=water+math.sin((x/30)+t*1.4)*3;d.line((x,yy,x+5,yy),fill='#74cbd6',width=3)
 d.line((left,265,left,650,right,650,right,265),fill='#9dbab5',width=3)
 d.rounded_rectangle((209,top,331,bottom),8,fill='#e4bb69',outline='#ffe0a0',width=3)
 if i in [0,4]:
  arrow(d,176,top+65,-97,'#70d9bd');arrow(d,365,top+65,97,'#f29683');tx(d,(88,top-42),'F kaldırma',19,'#70d9bd');tx(d,(352,top+165),'Ağırlık',19,'#f29683')
 if i==1:
  d.rectangle((210,water,330,bottom),fill='#b5904c');tx(d,(95,557),'V batan',25,'#f9db97',True);d.line((198,570,263,water+50),fill='#f9db97',width=3)
 if i==2:
  tx(d,(102,265),'ρ cisim / ρ sıvı = 0,70',27,b=True);tx(d,(102,575),'V batan / V toplam = %70',25,'#f9db97',True)
 if i==3:
  arrow(d,383,440,110,'#70d9bd');tx(d,(100,275),'Aynı sıvı, aynı batan hacim',23);tx(d,(105,588),'F kaldırma değişmez',26,'#70d9bd',True)
 formulas=['F kaldırma = Ağırlık','F kaldırma = ρ sıvı × g × V batan','Batan oran = ρ cisim / ρ sıvı','F kaldırma = ρ sıvı × g × V batan','Tüm dış kuvvetleri hesaba kat']
 tx(d,(34,718),formulas[i],24,'#eac978',True)
 # Altyazı ekranda yakılmaz; VTT ile açılıp kapanır. Bu alanda kısa sahne ipucu var.
 hints=['Serbestçe yüzen cisim dengededir.','Sıvıyı yer değiştiren kısım: batan hacim.','Örnek: yoğunluk oranı 0,70.','Varsayım: sıkıştırılamaz sıvı, sabit hacim.','İp ve taban da kuvvet uygulayabilir.']
 wrap(d,hints[i],34,780,466,24)
 tx(d,(34,884),'Türkçe yapay ses · Lessogro ders anlatımı',18,'#a4bcb7');d.rectangle((34,930,34+472*t/duration,934),fill='#eac978')
 return im
mp4=OUT/'kaldirma.mp4'
p=subprocess.Popen([ff,'-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',str(wav),'-c:v','libx264','-preset','fast','-crf','23','-pix_fmt','yuv420p','-c:a','aac','-b:a','96k','-movflags','+faststart','-shortest',str(mp4)],stdin=subprocess.PIPE)
for idx in range(math.ceil(duration*FPS)):p.stdin.write(frame(idx/FPS).tobytes())
p.stdin.close();assert p.wait()==0
frame(2).save(OUT/'kaldirma-poster.jpg',quality=92)
def stamp(t):
 ms=round(t*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02}.{ms%1000:03}'
vtt=['WEBVTT','']
for seg in segments:
 words=seg['caption'].split();groups=[' '.join(words[j:j+10]) for j in range(0,len(words),10)];n=len(groups)
 for j,g in enumerate(groups):vtt += [f"{stamp(seg['start']+(seg['end']-seg['start'])*j/n)} --> {stamp(seg['start']+(seg['end']-seg['start'])*(j+1)/n)}",g,'']
(OUT/'kaldirma.tr.vtt').write_text('\n'.join(vtt),encoding='utf-8')
(OUT/'kaldirma-transcript.txt').write_text('Kaldırma kuvveti: neden yüzeriz?\nTürkçe yapay ses, özgün şema. Ses yalnız bu Lessogro dersi için üretildi.\n\n'+'\n\n'.join(captions)+'\n\nLessogro içerik kimliği: v56-fizik-t01-q4\nDenetim kaynağı: '+source,encoding='utf-8')
item=dict(id='kaldirma',contentKey='v56-fizik-t01-q4',title='Kaldırma kuvveti: neden yüzeriz?',duration=duration,width=W,height=H,fps=FPS,sampleRate=sr,segments=segments,source=source,voiceModel='Coqui tr/common-voice/glow-tts',vocoder='Coqui tr/common-voice/hifigan',modelLicense='MIT',modelEvidence='https://github.com/coqui-ai/TTS/blob/dev/TTS/.models.json',voiceScope='Yalnız Lessogro v56-fizik-t01-q4 dersi ve ona bağlı bu video; başka proje/içeriğe aktarılmaz.',visualRights='Lessogro için kodla oluşturulmuş özgün hareketli şema. Dış fotoğraf/müzik ve marka kullanılmadı.',fontRights='Arial raster çıktı; font dosyası dağıtılmaz.',createdAt='2026-10-17')
(OUT/'kaldirma.timing.json').write_text(json.dumps(item,ensure_ascii=False,indent=2),encoding='utf-8')
item['files']=[dict(file=p.name,bytes=p.stat().st_size,sha256=hashlib.sha256(p.read_bytes()).hexdigest()) for p in OUT.iterdir() if p.is_file()]
(OUT/'inventory.json').write_text(json.dumps(item,ensure_ascii=False,indent=2),encoding='utf-8')
print('VIDEO DONE',duration,mp4.stat().st_size,flush=True)
