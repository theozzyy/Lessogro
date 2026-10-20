"""AAB'nin kendi protobuf manifestini ve paketlenmiş web dosyalarını okur.
İmza bloklarının varlığını kontrol eder; kriptografik doğrulama jarsigner ile ayrıca yapılır.
Kullanım: python tools/inspect-aab.py [bundle] [report.json]
"""
import sys,json,zipfile,hashlib
from pathlib import Path
root=Path(__file__).resolve().parent.parent
bundle=Path(sys.argv[1]) if len(sys.argv)>1 else root/'android/app/build/outputs/bundle/release/app-release.aab'
def varint(b,i):
    value=shift=0
    while True:
        byte=b[i];i+=1;value|=(byte&127)<<shift
        if byte<128:return value,i
        shift+=7
        if shift>70:raise ValueError('Invalid protobuf varint')
def fields(b):
    out=[];i=0
    while i<len(b):
        tag,i=varint(b,i);number,wire=tag>>3,tag&7
        if wire==0:value,i=varint(b,i)
        elif wire==2:n,i=varint(b,i);value=b[i:i+n];i+=n
        elif wire in (1,5):n=8 if wire==1 else 4;value=b[i:i+n];i+=n
        else:raise ValueError('Unexpected protobuf wire type')
        out.append((number,value))
    return out
def values(b,n):return[v for k,v in fields(b) if k==n]
def string(b,n):return next((v.decode('utf-8') for k,v in fields(b) if k==n),'')
def attribute(b):
    name=string(b,2);value=string(b,3)
    if not value:
        item=values(b,5)
        if item:
            prim=values(item[0],7)
            if prim:
                p=fields(prim[0]);value=str(p[0][1]).lower() if p else ''
    return name,value
def element(node):
    e=values(node,1)[0]
    return {'name':string(e,3),'attributes':dict(attribute(v) for v in values(e,4)),'children':[element(v) for v in values(e,5) if values(v,1)]}
with zipfile.ZipFile(bundle) as z:
    assert z.testzip() is None,'Invalid ZIP CRC'
    names=z.namelist();manifest=element(z.read('base/manifest/AndroidManifest.xml'))
    attrs=manifest['attributes'];sdk=next(e['attributes'] for e in manifest['children'] if e['name']=='uses-sdk')
    permissions=[e['attributes']['name'] for e in manifest['children'] if e['name']=='uses-permission']
    app=next(e['attributes'] for e in manifest['children'] if e['name']=='application')
    assert app['usesCleartextTraffic']=='false' and app['allowBackup']=='false'
    assert set(permissions)=={'android.permission.INTERNET','com.konupik.app.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION'}
    assert attrs['package']=='com.konupik.app'
    assert int(sdk['targetSdkVersion'])>=36
    assert 'android.permission.AD_ID' not in permissions and 'com.google.android.gms.permission.AD_ID' not in permissions
    signed=any(n.startswith('META-INF/') and n.upper().endswith(('.RSA','.DSA','.EC')) for n in names)
    checked=0
    for p in (root/'www').rglob('*'):
        rel=p.relative_to(root/'www')
        if p.is_file() and not any(part.startswith('.') for part in rel.parts):
            assert z.read('base/assets/public/'+rel.as_posix())==p.read_bytes(),str(rel)
            checked+=1
    adfiles=[n for n in names if n.startswith('base/assets/public/') and Path(n).name in ['ads-config.js','ads-screen.js','ads-site.js','feed-ads.js','ads-consent.js','sw.js']]
    assert not adfiles,adfiles
    config=json.loads(z.read('base/assets/capacitor.config.json'))
    assert not config.get('server',{}).get('url')
    assert config['android']['zoomEnabled'] is True
    assert all('base/assets/public/'+n in names for n in ['facts.js','cloze.js','learning-path.js','feed-reading.js','account-deletion.js','safety.js','information-sources-v70.js'])
    reward=z.read('base/assets/public/rewarded-ad-config.js').decode('utf-8')
    assert 'enabled:false' in reward and 'rewardCoins:5' in reward
    native_ad_tokens=[b'com/google/android/gms/ads',b'com.google.android.gms.ads',b'com/google/ads/mediation']
    ad_dex=[n for n in names if n.endswith('.dex') and any(t in z.read(n) for t in native_ad_tokens)]
    assert not ad_dex,ad_dex
    assert not any(n.endswith('.so') for n in names),'Native ELF libraries need a separate ABI/page-size audit'
    report={'date':'2026-10-20','status':'PASS','scope':'Actual AAB ZIP, protobuf manifest, exact bundled assets and DEX token scan; not device/traffic/Console verification','sha256':hashlib.sha256(bundle.read_bytes()).hexdigest(),'bytes':bundle.stat().st_size,'applicationId':attrs['package'],'versionCode':int(attrs['versionCode']),'versionName':attrs['versionName'],'targetSdk':int(sdk['targetSdkVersion']),'minSdk':int(sdk['minSdkVersion']),'permissions':permissions,'signatureBlocksPresent':signed,'signed':signed,'cryptographicSignatureVerified':False,'bundledFilesVerified':checked,'allBundledAssetsMatch':True,'webAdScripts':adfiles,'adSdkDexMatches':ad_dex,'remoteShell':False,'physicalDeviceTested':False,'manifest':manifest}
    destination=Path(sys.argv[2]) if len(sys.argv)>2 else root/'V70-AAB-DOGRULAMA.json'
    destination.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(json.dumps({k:v for k,v in report.items() if k!='manifest'},ensure_ascii=False))
