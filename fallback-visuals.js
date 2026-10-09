/* Fotoğraf yüklenemezse konuya göre üretilen hafif DOM şeması. Dosya ve kalıcı medya kaydı yok. */
(() => {
    const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
    const palettes = {
        Tarih:['#ffb668','#774829'],Coğrafya:['#48d9b1','#155c64'],Vatandaşlık:['#e9be71','#565148'],
        Müzecilik:['#d8c690','#6a544a'],Edebiyat:['#f4b398','#753b62'],Psikoloji:['#bca5ff','#503b83'],
        Astronomi:['#97b8ff','#3b469a'],Biyoloji:['#85e98f','#236746'],Sanat:['#f598c6','#833a76'],
        Felsefe:['#d9bbfa','#644c86'],Fizik:['#78ddf3','#226179'],Kimya:['#a5ede2','#277966'],
        Matematik:['#99c9ff','#395f98'],Tıp:['#f59d9d','#805162'],Müzik:['#fdca88','#7a4878'],
        Mimari:['#edbc81','#79623e'],Teknoloji:['#84dcef','#3a567a'],İngilizce:['#99e5bb','#2d6e5a']
    };
    const circle = (x,y,r,fill,extra='') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
    const line = (x1,y1,x2,y2,c,w=4,extra='') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
    const text = (x,y,s,size=30,c='#fff',extra='') => `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="650" font-family="Arial, sans-serif" ${extra}>${esc(s)}</text>`;
    function wrap(value,max=30,maxLines=2) {
        const words=String(value || '').split(/\s+/),lines=[]; let cur='';
        for(const word of words){if(cur && (cur+' '+word).length>max){lines.push(cur);cur=word;}else cur+=(cur?' ':'')+word;}
        if(cur)lines.push(cur);
        return lines.slice(0,maxLines).map((s,i)=>i===maxLines-1 && lines.length>maxLines?s+'…':s);
    }
    function chemistry(kind,c,seed,t) {
        const pale='#e1edf4',dim='#8196aa';
        const dot=(x,y,r=16,col=c)=>circle(x,y,r,col);
        const beaker=()=>`<path d="M300 317v343q0 58 58 58h184q58 0 58-58V317M280 317h340" fill="none" stroke="${pale}" stroke-width="7"/><path d="M305 500v153q0 59 56 59h178q56 0 56-59V500Z" fill="${c}" opacity=".12"/>`;
        if(/periyodik|periyot/.test(t)) {
            const row=/periyot|yatay/.test(t),col=/grup|dikey/.test(t);
            return Array.from({length:7},(_,y)=>Array.from({length:18},(_,x)=>{
                if(y===0&&x!==0&&x!==17)return '';
                if(y>0&&y<3&&x>1&&x<12)return '';
                const selected=row?y===3:col?x===16:(x+y)%7===0;
                return `<rect x="${146+x*34}" y="${325+y*50}" width="28" height="41" rx="4" fill="${selected?c:pale}" opacity="${selected?.9:.18}"/>`;
            }).join('')).join('')+Array.from({length:2},(_,y)=>Array.from({length:14},(_,x)=>`<rect x="${248+x*34}" y="${695+y*43}" width="28" height="34" rx="4" fill="${c}" opacity=".25"/>`).join('')).join('');
        }
        if(/orbital|olasılık bulutu/.test(t)) {
            return circle(450,520,195,c,'opacity=".035"')+Array.from({length:125},(_,i)=>{
                const a=i*2.39996,r=185*Math.sqrt(((Math.imul(seed+i,7919)>>>0)%997)/997);
                return dot(450+Math.cos(a)*r,520+Math.sin(a)*r,2+i%4,i%3?c:pale);
            }).join('')+dot(450,520,22,pale);
        }
        if(/izotop|farklı nötron/.test(t)) {
            return [300,600].map((x,k)=>circle(x,520,135,c,'opacity=".06"')+Array.from({length:12+k*2},(_,i)=>{
                const a=i*2.4,r=20*Math.sqrt(i);
                return dot(x+Math.cos(a)*r,520+Math.sin(a)*r,16,i<6?c:dim);
            }).join('')).join('');
        }
        if(/iyonik|kristal örgü/.test(t))return Array.from({length:5},(_,y)=>Array.from({length:5},(_,x)=>dot(270+x*90,335+y*90,25,(x+y)%2?c:pale)).join('')).join('');
        if(/metalik|metal bağı|elektron denizi/.test(t))return Array.from({length:4},(_,y)=>Array.from({length:4},(_,x)=>dot(300+x*100,350+y*100,33,pale)+dot(340+x*100,398+y*100,7,c)).join('')).join('');
        if(/polimer|monomer/.test(t))return Array.from({length:8},(_,i)=>{
            const x=200+i*72,y=490+(i%2)*85;
            return (i?line(x-72,490+((i-1)%2)*85,x,y,dim,10):'')+dot(x,y,30,i%2?c:pale);
        }).join('');
        if(/kromatografi/.test(t))return `<rect x="260" y="310" width="380" height="430" rx="20" fill="${pale}" opacity=".12"/>${[390,475,605,670].map((y,i)=>`<rect x="350" y="${y}" width="200" height="${i===3?12:34}" rx="9" fill="${['#fdca88','#84d8c6','#c5a3ef',c][i]}" opacity=".85"/>`).join('')}`;
        if(/damıt|damit/.test(t))return `<circle cx="300" cy="563" r="96" fill="${c}" fill-opacity=".12" stroke="${pale}" stroke-width="6"/><path d="M275 474V347h50v91l289 115v74M602 618v101h112V618M277 684h51" fill="none" stroke="${pale}" stroke-width="7"/><path d="M373 461l192 78" stroke="${c}" stroke-width="26" opacity=".25"/><path d="M227 606q73 30 146 0M628 680h72" fill="none" stroke="${c}" stroke-width="8"/>`;
        if(/kataliz|aktivasyon/.test(t))return `<path d="M210 328v392h500" fill="none" stroke="${dim}" stroke-width="4"/><path d="M241 650C315 649 302 343 439 339S546 644 691 644" fill="none" stroke="${pale}" stroke-width="6" opacity=".6"/><path d="M241 650C315 649 334 496 439 494S546 644 691 644" fill="none" stroke="${c}" stroke-width="9"/>`;
        if(/ph|asit|baz|nötr çözelti/.test(t))return beaker()+Array.from({length:9},(_,i)=>`<rect x="${242+i*47}" y="750" width="39" height="35" rx="7" fill="${['#e77d87','#e79b7d','#edbc81','#d8cf91','#95d8ab','#70c9ce','#8ca9e0','#a499dc','#c08ec9'][i]}"/>`).join('')+[...Array(14)].map((_,i)=>dot(340+(i%5)*53,545+Math.floor(i/5)*52,9,i%2?c:pale)).join('');
        if(/çözelti|çözün|çözücü|elektrolit|derişim|molalite|molarite/.test(t))return beaker()+Array.from({length:24},(_,i)=>dot(340+(i%6)*45,545+Math.floor(i/6)*40,7,i%3?c:pale)).join('');
        if(/süblim|sublim|buhar|kaynama|erime|katı|gaz/.test(t)&&kind!=='atom')return [0,1,2].map(k=>`<rect x="${165+k*200}" y="382" width="170" height="282" rx="20" fill="${c}" fill-opacity=".04" stroke="${dim}" stroke-width="3"/>`+Array.from({length:9},(_,i)=>{
            const x=192+k*200+(i%3)*(k===2?52:40),y=(k===0?520:k===1?497:425)+Math.floor(i/3)*(k===2?78:40)+(k===1?(i%2)*13:0);
            return dot(x,y,10,k===2?pale:c);
        }).join('')).join('');
        if(/su molekül|suyun|h2o/.test(t))return line(450,470,296,612,dim,17)+line(450,470,604,612,dim,17)+dot(450,470,92,c)+dot(296,612,51,pale)+dot(604,612,51,pale);
        if(/karbondioksit|co2/.test(t))return line(300,507,450,507,dim,9)+line(300,531,450,531,dim,9)+line(450,507,600,507,dim,9)+line(450,531,600,531,dim,9)+dot(260,520,68,c)+dot(450,520,58,pale)+dot(640,520,68,c);
        if(/oksijen molekül|o2/.test(t))return line(370,504,530,504,dim,9)+line(370,529,530,529,dim,9)+dot(330,517,87,c)+dot(570,517,87,c);
        if(/kovalent|elektron çift/.test(t))return circle(365,520,140,c,'fill-opacity=".1" stroke="'+c+'" stroke-width="4"')+circle(535,520,140,pale,'fill-opacity=".07" stroke="'+pale+'" stroke-width="4"')+dot(345,520,40,c)+dot(555,520,40,pale)+dot(449,494,8,c)+dot(449,546,8,pale);
        if(/metan|ch4|amonyak|nh3/.test(t)) {
            const count=/amonyak|nh3/.test(t)?3:4;
            return Array.from({length:count},(_,i)=>{const a=-Math.PI/2+i*Math.PI*2/count,x=450+205*Math.cos(a),y=520+205*Math.sin(a);return line(450,520,x,y,dim,13)+dot(x,y,43,pale);}).join('')+dot(450,520,70,c);
        }
        return '';
    }
    function englishLesson(v,f,c) {
        const centered='text-anchor="middle"',pale='#edf8f2';
        const model=wrap(v.model || f.example || f.text,35,3);
        const translation=wrap(v.translation || f.translation || '',43,2);
        const pattern=wrap(v.pattern || v.labels?.[0] || '',39,2);
        return `<rect x="135" y="277" width="630" height="472" rx="32" fill="#102826" fill-opacity=".82" stroke="${c}" stroke-opacity=".55" stroke-width="3"/>`
            +text(176,324,'ENGLISH · '+(f.level || 'A1'),22,c,'letter-spacing="3"')
            +`<path d="M176 352h548" fill="none" stroke="${c}" stroke-opacity=".3" stroke-width="2"/>`
            +pattern.map((s,i)=>text(450,396+i*32,s,25,c,centered)).join('')
            +model.map((s,i)=>text(450,488+i*41,s,34,pale,centered+' lang="en"')).join('')
            +`<path d="M416 611h68m-11-8 11 8-11 8" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
            +translation.map((s,i)=>text(450,657+i*33,s,26,'#cae4d7',centered)).join('');
    }
    function drawing(kind,c,seed,topic,course) {
        const chemical = course === 'Kimya' && chemistry(kind,c,seed,topic);
        if (chemical) return chemical;
        const scene = window.StudyScenes && StudyScenes.draw(kind,course,topic,c,seed);
        if (scene) return scene;
        const pale='#e1edf4',dim='#8d9cab';
        if(kind==='orbit') {
            const isSaturn=/satürn|saturn/.test(topic),isMars=/mars/.test(topic),isMoon=/ay\b|moon/.test(topic);
            const planet=isMars?'#e39a80':isMoon?'#bfccd6':c;
            return `<ellipse cx="450" cy="520" rx="310" ry="150" fill="none" stroke="${c}" stroke-width="2" opacity=".35" transform="rotate(-22 450 520)"/><ellipse cx="450" cy="520" rx="260" ry="230" fill="none" stroke="${c}" stroke-width="2" opacity=".23"/>${circle(450,520,135,'url(#planet)')}${isSaturn?'<ellipse cx="450" cy="520" rx="228" ry="48" fill="none" stroke="'+c+'" stroke-width="24" opacity=".65" transform="rotate(-20 450 520)"/>':''}${circle(224,604,27,planet)}${circle(704,364,14,pale)}${circle(655,680,9,c)}<path d="M400 408q-70 100 0 216" fill="none" stroke="${pale}" stroke-width="18" opacity=".13"/><path d="M472 414q85 130 6 213" fill="none" stroke="#071426" stroke-width="45" opacity=".3"/>`;
        }
        if(kind==='atom')return [0,60,120].map(a=>`<ellipse cx="450" cy="520" rx="235" ry="86" transform="rotate(${a} 450 520)" fill="none" stroke="${c}" stroke-width="5" opacity=".8"/>`).join('')+circle(450,520,48,'url(#planet)')+circle(232,491,14,pale)+circle(592,706,14,c)+circle(514,288,14,pale);
        if(kind==='molecule') {
            const p=[[450,510,74,c],[260,380,45,pale],[660,380,45,pale],[624,684,36,c],[275,678,36,c]];
            return p.slice(1).map(a=>line(450,510,a[0],a[1],dim,18)).join('')+p.map(a=>circle(a[0],a[1],a[2],a[3], 'stroke="#fff" stroke-opacity=".24" stroke-width="3"')).join('');
        }
        if(kind==='dna')return Array.from({length:12},(_,i)=>{const y=290+i*40,x=450+130*Math.sin(i*.62),b=900-x;return line(x,y,b,y,c,7, 'opacity=".5"')+circle(x,y,13,c)+circle(b,y,13,pale);}).join('');
        if(kind==='cell')return `<path d="M225 382C269 276 565 255 683 358C802 471 710 716 538 752C373 809 178 650 190 479Z" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="10"/><path d="M256 409C308 332 533 318 633 392C720 487 643 678 527 699C402 737 246 617 245 493" fill="none" stroke="${pale}" stroke-width="2" opacity=".25"/>${circle(480,523,99,'url(#planet)')}${circle(505,514,31,pale,'opacity=".65"')}<g fill="${c}" opacity=".8"><ellipse cx="320" cy="480" rx="45" ry="19" transform="rotate(-25 320 480)"/><ellipse cx="624" cy="561" rx="45" ry="19" transform="rotate(35 624 561)"/><ellipse cx="355" cy="647" rx="36" ry="14"/></g>`;
        if(kind==='body')return `<path d="M386 429c-115 22-162 76-180 184l-13 125h132l20-198v234h210V540l20 198h132l-13-125c-18-108-65-162-180-184Z" fill="${c}" fill-opacity=".14" stroke="${c}" stroke-width="5"/>${circle(450,342,75,'url(#planet)')}<path d="M453 474c-65-63-130 10-85 62l85 72 85-72c45-52-20-125-85-62Z" fill="${c}" opacity=".7"/>${line(450,627,450,739,pale,8)}<path d="M394 688q56-42 112 0" fill="none" stroke="${pale}" stroke-width="6" opacity=".5"/>`;
        if(kind==='wave')return `<path d="M140 520H760" fill="none" stroke="${dim}" stroke-width="2" opacity=".5"/>${[0,1,2].map(i=>{let d='';for(let x=140;x<=760;x+=5){const y=520+Math.sin((x-140)/62+i*.6)*(115-i*30);d+=(x===140?'M':'L')+x+' '+y;}return '<path d="'+d+'" fill="none" stroke="'+(i===0?c:pale)+'" opacity="'+(i===0?1:.2)+'" stroke-width="'+(i===0?8:3)+'"/>';}).join('')}${line(170,725,730,725,dim,2)}${circle(450,725,8,c)}`;
        if(kind==='geometry') {
            if(/daire|çember|pi\b|çap|yarıçap/.test(topic))return `<circle cx="450" cy="510" r="200" fill="${c}" fill-opacity=".08" stroke="${c}" stroke-width="7"/>${line(250,510,650,510,pale,4)}${line(450,310,450,710,pale,2,'stroke-dasharray="10 12"')}${circle(450,510,10,c)}`;
            if(!/üçgen|aci|açı|kenar|pisagor|sinüs|sinus|geometri/.test(topic))return line(175,525,725,525,pale,5)+Array.from({length:11},(_,i)=>line(200+i*50,508,200+i*50,542,c,5)).join('')+circle(450,525,17,c)+`<path d="M175 525l20-15v30ZM725 525l-20-15v30Z" fill="${pale}"/>`;
            return `<path d="M450 302 210 716H690Z" fill="${c}" fill-opacity=".09" stroke="${c}" stroke-width="8" stroke-linejoin="round"/>${line(450,302,450,716,pale,3,'stroke-dasharray="12 12"')}<path d="M415 716v-35h35M260 629q43 18 45 65M595 690q1-42 42-61" fill="none" stroke="${pale}" stroke-width="4"/>${circle(450,302,10,c)}${circle(210,716,10,c)}${circle(690,716,10,c)}`;
        }
        if(kind==='chart')return `<path d="M220 300v430h470" fill="none" stroke="${dim}" stroke-width="4"/>${[395,455,555,645].map((y,i)=>`<rect x="${280+i*100}" y="${y}" width="64" height="${730-y}" rx="12" fill="${c}" opacity="${.35+i*.2}"/>`).join('')}<path d="M270 392 400 334 525 290 660 251" fill="none" stroke="${pale}" stroke-width="4"/>`;
        if(kind==='timeline')return line(180,533,720,533,c,7)+[210,370,530,690].map((x,i)=>circle(x,533,22,i===seed%4?pale:c)+line(x,533,x,i%2?645:403,dim,3)+`<rect x="${x-46}" y="${i%2?656:331}" width="92" height="60" rx="13" fill="${c}" opacity=".17"/>`).join('');
        if(kind==='map')return `<circle cx="450" cy="518" r="224" fill="${c}" fill-opacity=".08" stroke="${c}" stroke-width="5"/><ellipse cx="450" cy="518" rx="104" ry="224" fill="none" stroke="${c}" stroke-width="3" opacity=".6"/><ellipse cx="450" cy="518" rx="224" ry="84" fill="none" stroke="${c}" stroke-width="3" opacity=".6"/>${line(227,518,673,518,pale,2,'opacity=".4"')}${line(450,294,450,742,pale,2,'opacity=".4"')}<path d="M299 395l72-43 49 17-16 52 50 45-37 61-44-15-20 82-54-22-27-88ZM519 482l85-21 28 38-42 51 16 55-58 68-31-74-36-48Z" fill="${c}" opacity=".4"/>`;
        if(kind==='document')return `<rect x="290" y="281" width="321" height="480" rx="27" fill="${c}" fill-opacity=".13" stroke="${c}" stroke-width="5"/><path d="M509 281v97h102" fill="none" stroke="${c}" stroke-width="5"/>${[429,474,519,564,609].map((y,i)=>line(338,y,i===4?453:560,y,pale,9,'opacity=".5"')).join('')}${circle(518,681,40,c,'opacity=".65"')}<path d="M499 681l13 13 28-30" fill="none" stroke="#0c1727" stroke-width="8"/>`;
        if(kind==='book')return `<path d="M450 361q-125-86-262-27v361q135-40 262 32 125-72 262-32V334q-138-59-262 27Z" fill="${c}" fill-opacity=".13" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>${line(450,366,450,720,pale,5)}${[415,465,515,565,615].map(y=>`<path d="M231 ${y}q80-21 178 24M493 ${y+24}q86-40 174-24" fill="none" stroke="${pale}" stroke-width="7" opacity=".4"/>`).join('')}<path d="M570 340v171l34-33 34 17V325" fill="${c}" opacity=".75"/>`;
        if(kind==='portrait')return `<path d="M266 757l27-138 95-33v-74c-44-27-54-60-54-123 0-107 51-142 115-142 77 0 132 46 122 149-4 56-24 93-55 117v73l96 33 26 138Z" fill="${c}" fill-opacity=".2" stroke="${c}" stroke-width="5"/><path d="M360 389q46-96 179-42M390 446h26m75 0h25M456 453l-11 48h26m-48 36q30 20 60 0" fill="none" stroke="${pale}" stroke-width="8" opacity=".5"/><path d="M392 615l54 65 66-66" fill="none" stroke="${pale}" stroke-width="4" opacity=".5"/>`;
        if(kind==='art')return `<rect x="214" y="299" width="472" height="419" rx="13" fill="${c}" fill-opacity=".09" stroke="${c}" stroke-width="5"/><path d="M257 623l122-160 126 92 109-185 29 270Z" fill="${c}" opacity=".5"/>${circle(377,408,51,pale,'opacity=".7"')}<path d="M280 702 217 798m405-95 70 95M450 719v96" fill="none" stroke="${c}" stroke-width="8"/><path d="M681 512l51-158q9-20 22-8l-43 166-15 37Z" fill="${pale}"/>`;
        if(kind==='music')return [370,425,480,535,590].map(y=>line(187,y,723,y,dim,3,'opacity=".65"')).join('')+`<path d="M359 610V329l239-41v274" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/>${circle(315,611,46,c,'transform="rotate(-18 315 611)"')}${circle(554,566,46,c,'transform="rotate(-18 554 566)"')}<path d="M414 300v56l184-37v-57Z" fill="${c}"/>`;
        if(kind==='architecture')return `<path d="M187 438l263-169 263 169Z" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="6"/><path d="M230 464h440v265H230Z" fill="${c}" fill-opacity=".06"/>${[270,390,510,630].map(x=>`<rect x="${x-20}" y="454" width="40" height="283" rx="7" fill="${c}" opacity=".55"/><path d="M${x-37} 446h74m-73 299h72" stroke="${pale}" stroke-width="10" stroke-linecap="round"/>`).join('')}<path d="M167 772h566M187 791h526" stroke="${c}" stroke-width="9" stroke-linecap="round"/>`;
        if(kind==='museum')return `<rect x="230" y="680" width="440" height="93" rx="15" fill="${c}" fill-opacity=".22" stroke="${c}" stroke-width="3"/><path d="M272 660V307h356v353" fill="${c}" fill-opacity=".05" stroke="${pale}" stroke-opacity=".4" stroke-width="4"/><path d="M386 367h128l-27 79q62 53 73 134 5 65-110 71-114-6-110-71 11-81 73-134Z" fill="${c}" fill-opacity=".45" stroke="${c}" stroke-width="5"/><path d="M343 539q107 54 214 0" fill="none" stroke="${pale}" stroke-width="7" opacity=".6"/>`;
        if(kind==='mind')return `<path d="M282 741v-163l-64-21 55-85c-7-149 73-210 184-210 144 0 220 94 212 208-3 81-46 145-111 181v90" fill="${c}" fill-opacity=".1" stroke="${c}" stroke-width="6"/>${[[384,390],[510,353],[578,455],[474,504],[365,518],[533,607]].map((p,i,a)=>line(p[0],p[1],a[(i+2)%a.length][0],a[(i+2)%a.length][1],c,4,'opacity=".55"')+circle(p[0],p[1],i%2?17:23,i%2?pale:c)).join('')}`;
        return `<g>${[[245,340],[655,340],[245,700],[655,700]].map(([x,y],i)=>line(x,y,450,520,c,5)+circle(x,y,58,i%2?c:pale,'fill-opacity=".12" stroke="'+(i%2?c:pale)+'" stroke-width="4"')+circle(x,y,12,i%2?c:pale)).join('')}${circle(450,520,83,c,'fill-opacity=".2" stroke="'+c+'" stroke-width="5"')}${circle(450,520,26,pale,'opacity=".75"')}</g>`;
    }
    const byKey = new Map(StudyBank.facts.map(f=>[f.key,f]));
    const byId = new Map(StudyBank.facts.map(f=>[f.id,f]));
    function svg(note,opts={}) {
        const f=byKey.get(note.contentKey || note.key) || byId.get(note.id) || note;
        const entry=window.StudyMediaCatalog?.[f.key || f.contentKey];
        const v={...(f.visual || {kind:'document',focus:f.blank || f.topic || f.course,labels:[]})};
        v.title=entry?.topic || f.topic || v.title || f.course;
        if(v.kind==='portrait')v.kind=f.course==='Felsefe'?'mind':'document';
        const [c,b]=palettes[f.course] || ['#9eccff','#3e5b7e'],seed=StudyBank.hash(f.key || f.contentKey || f.id || f.text);
        const topic=StudyBank.normalize([f.text,v.title,v.focus].join(' '));
        const title=v.title || f.topic || f.course;
        const view=opts.landscape?'0 230 900 610':'0 0 900 1500';
        const heading=wrap(title,33,2).map((s,i)=>text(450,815+i*40,s,29,'#eff7ff','text-anchor="middle"')).join('');
        const scene=v.kind==='english'?englishLesson(v,f,c):drawing(v.kind,c,seed,topic,f.course);
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" aria-hidden="true"><defs><radialGradient id="planet" cx=".3" cy=".2"><stop stop-color="#eef8ff"/><stop offset=".35" stop-color="${c}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs><g>${scene}</g>${!opts.landscape?heading:''}</svg>`;
    }
    let counter=0;
    function mount(container,note,options={}) {
        const prefix='lg-schema-'+(++counter)+'-';
        const markup=svg(note,options).replace(/id="([^"]+)"/g,(_,id)=>'id="'+prefix+id+'"')
            .replace(/url\(#([^)]+)\)/g,(_,id)=>'url(#'+prefix+id+')');
        const doc=new DOMParser().parseFromString(markup,'image/svg+xml');
        if(doc.querySelector('parsererror'))return;
        container.replaceChildren(document.importNode(doc.documentElement,true));
    }
    window.StudyFallback={mount};
})();
