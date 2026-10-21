"""Karta özgü dil ilişkileri; dış medya/font veya görüntü üretim modeli yok."""
from html import escape
import textwrap,math
def render(card,unit,index):
    v=card['visual']; level=unit['level']; no=unit['number']; parts=[]
    ink='#eaf0f3'; muted='#aebcca'; gold='#f6c64f'; blue='#8abaf4'; mint='#82d4c0'
    def rect(x,y,w,h,fill='#152b37',stroke='#416071',r=18):
        parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}"/>')
    def line(x,y,a,b,color=gold,dash=False):
        parts.append(f'<path d="M{x} {y} L{a} {b}" stroke="{color}" stroke-width="3" fill="none"'+(' stroke-dasharray="8 7"' if dash else '')+'/>')
    def text(value,x,y,size=25,color=ink,width=34,anchor='middle',bold=False):
        for j,s in enumerate(textwrap.wrap(str(value),width=width,break_long_words=False,break_on_hyphens=False) or ['']):
            parts.append(f'<text x="{x}" y="{y+j*(size+8)}" fill="{color}" font-size="{size}" text-anchor="{anchor}" font-weight="{700 if bold else 500}">{escape(s)}</text>')
    def box(value,x,y,w=270,h=94,accent=blue):
        rect(x,y,w,h,stroke=accent);text(value,x+w/2,y+39,width=max(10,int(w/14)),size=24)
    def arrow(x,y,a,b,color=gold):
        line(x,y,a,b,color);angle=math.atan2(b-y,a-x);d=13
        for offset in [-.55,.55]:line(a,b,a-d*math.cos(angle+offset),b-d*math.sin(angle+offset),color)
    def circle(value,x,y,r=78,color=gold):
        parts.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#10242e" stroke="{color}" stroke-width="3"/>');text(value,x,y-6,size=23,width=11)
    # Layout follows the relation being taught, rather than one universal card.
    layouts={
      'B2':[[0,8,9,8,3],[1,6,7,6,9],[2,6,7,8,1],[3,1,3,3,3],[11,4,9,8,1],
            [3,5,6,0,6],[6,1,9,6,7],[6,1,3,9,0],[8,8,8,3,6],[9,11,0,9,8]],
      'C1':[[9,8,11,3,4],[2,7,9,8,11],[11,8,2,8,3],[4,11,4,5,0],
            [6,6,1,3,7],[10,10,6,8,5],[0,1,5,1,6],[9,8,3,11,3],[0,6,9,8,1],[11,9,8,7,3]]}
    kind=layouts[level][no-1][index]
    parts.append('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 800" font-family="system-ui, sans-serif" role="img" aria-labelledby="title desc">')
    parts.append(f'<title id="title">{escape(card["title"])}</title><desc id="desc">{escape(" · ".join(v)+". "+card["example"])} Özgün dil öğrenme şeması; fotoğraf veya ölçümlenmiş veri değildir.</desc>')
    parts.append('<defs><linearGradient id="bg" x2="0.8" y2="1"><stop stop-color="#102d43"/><stop offset="1" stop-color="#071217"/></linearGradient></defs>')
    rect(0,0,720,800,'url(#bg)','none',0)
    text(f'ENGLISH / {level} / {no:02d}.{index+1}',48,52,17,gold,width=60,anchor='start')
    text(card['title'],360,102,29,width=36,bold=True)
    if kind==0: # A relationship bridge with distinct conceptual endpoints.
        box(v[0],38,187,263,120);box(v[2],419,187,263,120,mint)
        parts.append('<path d="M290 222 Q360 132 430 222" fill="none" stroke="#f6c64f" stroke-width="4"/>')
        text(v[1],360,367,29,gold,width=28,bold=True);line(360,310,360,338)
        text('fikirler arasındaki ilişki',360,421,19,muted,width=42)
    elif kind==1: # Chronological or inferential itinerary.
        line(87,224,626,224,muted)
        for j,s in enumerate(v):
            x=99+j*260;parts.append(f'<circle cx="{x}" cy="224" r="13" fill="{[blue,gold,mint][j]}"/>')
            text(s,x,281,22,width=13)
        text('bağlamı sırayla oku',360,415,20,gold,width=40)
    elif kind==2: # Dialogue with a relation tag.
        box(v[0],50,168,445,110);parts.append('<path d="M85 278v22l30-22" fill="#152b37" stroke="#8abaf4"/>')
        box(v[2],225,332,445,110,mint);parts.append('<path d="M630 442v22l-30-22" fill="#152b37" stroke="#82d4c0"/>')
        text(v[1],485,309,22,gold,width=29)
    elif kind==3: # A conditional branch, not a numerical probability chart.
        box(v[1],205,175,310,105,gold)
        arrow(280,286,170,352,blue);arrow(440,286,548,352,mint)
        box(v[0],35,369,293,112);box(v[2],394,369,293,112,mint)
    elif kind==4: # Boundary of an inference; deliberately not a probability gauge.
        parts.append('<ellipse cx="360" cy="320" rx="270" ry="155" fill="none" stroke="#416071" stroke-width="3" stroke-dasharray="9 8"/>')
        circle(v[1],360,298,83)
        text(v[0],168,432,22,blue,width=16);text(v[2],556,432,22,mint,width=16)
        text('iddianın kapsamını koru',360,519,19,muted,width=60)
    elif kind==5: # Nested clause / contextual annotation.
        rect(61,173,598,285,'#10232c',blue)
        text(v[0],95,222,24,blue,width=35,anchor='start')
        rect(106,259,507,112,'#1f3442',gold)
        text(v[1],360,306,26,gold,width=30,bold=True)
        text(v[2],360,411,23,mint,width=38)
        parts.append('<path d="M88 244h-13v145h13M631 244h13v145h-13" stroke="#8abaf4" stroke-width="3" fill="none"/>')
    elif kind==6: # Tokens and their connection; unique example is added below.
        for j,s in enumerate(v):
            x=40+j*232;rect(x,233,210,124,'#173241',[blue,gold,mint][j]);text(s,x+105,276,24,width=12,bold=True)
        parts.append('<path d="M143 201 Q360 139 606 201" stroke="#f6c64f" stroke-width="3" fill="none" stroke-dasharray="6 5"/>')
        text('biçim + anlam + bağlam',360,427,22,gold,width=40)
    elif kind==7: # Occasionally a scrapbook note, inspired by the requested mood.
        rect(77,161,566,326,'#e8e8dc','#e8e8dc',9);rect(286,146,148,33,'#b2bca7','none',2)
        for yy in range(214,480,39):line(89,yy,630,yy,'#c4ced0')
        line(125,178,125,475,'#d8b4ac')
        for j,s in enumerate(v):text(s,165,230+j*83,25,'#233d51',width=29,anchor='start',bold=j==1)
        for yy in [211,312,413]:parts.append(f'<circle cx="91" cy="{yy}" r="10" fill="#102d43"/>')
    elif kind==8: # Comparative cards, not the flow layout.
        box(v[0],44,191,302,147);box(v[2],374,191,302,147,mint)
        text('↔',360,405,42,gold,width=4)
        text(v[1],360,465,25,gold,width=40,bold=True)
    elif kind==9: # Argument scaffold with evidence and conclusion.
        box(v[0],53,177,415,94)
        arrow(256,280,366,331)
        box(v[1],225,348,440,99,gold)
        text(v[2],81,495,22,mint,width=43,anchor='start')
        line(79,302,79,456,muted,True)
    elif kind==10: # Spotlight / focus without a new flow card.
        parts.append('<path d="M292 164 88 448H632L428 164Z" fill="#f6c64f" opacity=".09"/>')
        circle(v[1],360,295,109)
        text(v[0],142,470,23,blue,width=16);text(v[2],558,470,23,mint,width=16)
    else: # Reading magnifier, observation and constrained interpretation.
        rect(52,183,356,250,'#18303d',blue)
        for yy,w in [(218,271),(253,285),(288,220),(323,282),(358,194)]:line(83,yy,83+w,yy,'#456071')
        parts.append('<circle cx="463" cy="299" r="97" fill="#10242e" stroke="#f6c64f" stroke-width="4"/><path d="m533 369 87 87" stroke="#f6c64f" stroke-width="13"/>')
        text(v[1],463,284,22,gold,width=13,bold=True)
        text(v[0],95,472,22,blue,width=23,anchor='start');text(v[2],95,519,22,mint,width=43,anchor='start')
    # Each original example is part of its own visual, not a stock illustration.
    text(card['example'],360,586,25,width=47)
    text(f'{level} · {unit["title"]}',360,742,16,muted,width=70)
    text('KonuPik · ÖZGÜN DİL ŞEMASI · FOTOĞRAF DEĞİL',360,775,14,gold,width=80)
    parts.append('</svg>')
    return '\n'.join(parts),['bridge','timeline','dialogue','branch','scope-boundary','clause-frame','word-tiles','notebook','comparison','argument','spotlight','reading-lens'][kind]
