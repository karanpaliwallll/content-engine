# Model-drawn picture for the example: writes how-it-works.svg from the prompt's style lock.
import os, re
INK='#1b1b1b'; PAPER='#fffdf7'; TEAL='#3fb6a8'; TOMATO='#ff5a36'; MUSTARD='#ffc43d'; GREY='#c9c2b0'; LINE='#e8e2d2'
OFF=6
def item(body, deco='', tf=''):
    g=f'<g transform="{tf}">' if tf else '<g>'
    sh=re.sub(r'fill="[^"]*"','',body)
    return g+f'<g transform="translate({OFF},{OFF})" style="fill:{TEAL};stroke:none">{sh}</g>'+body+deco+'</g>'
def lines(x,y,w,n,step=12,h=5):
    return ''.join(f'<rect x="{x}" y="{y+i*step}" width="{w*(.92 if i%2==0 else .64):.0f}" height="{h}" rx="2" fill="{GREY}" stroke="none"/>' for i in range(n))
W,H=1312,300
o=[]
o.append(f'<rect x="0" y="262" width="{W}" height="40" fill="{LINE}" stroke="none"/><path d="M0 262 H{W}" fill="none" stroke-width="2"/>')
# --- notes tumbling in (left) ---
o.append(item(f'<path d="M60 120 H126 L144 138 V232 H60 Z" fill="{PAPER}"/>',
              f'<path d="M126 120 V138 H144" fill="none"/><rect x="72" y="134" width="40" height="9" rx="2" fill="{TOMATO}"/>'+lines(72,156,60,5), 'rotate(-8 102 176)'))   # README sheet
o.append(item(f'<rect x="176" y="150" width="86" height="104" rx="6" fill="{MUSTARD}"/>',
              f'<rect x="190" y="164" width="60" height="76" rx="3" fill="{PAPER}"/>'+''.join(f'<circle cx="183" cy="{176+i*26}" r="4" fill="{PAPER}"/>' for i in range(3))+lines(200,178,44,4,13), 'rotate(6 219 202)'))  # binder
o.append(item(f'<rect x="232" y="44" width="96" height="104" rx="4" fill="{PAPER}"/>',
              f'<rect x="242" y="54" width="76" height="62" rx="2" fill="{TEAL}"/><rect x="250" y="62" width="60" height="10" rx="2" fill="{PAPER}" stroke="none"/><rect x="250" y="80" width="28" height="28" rx="2" fill="{MUSTARD}" stroke="none"/><rect x="284" y="80" width="26" height="12" rx="2" fill="{PAPER}" stroke="none"/>', 'rotate(10 280 96)'))   # photo of a screen
o.append(item(f'<rect x="156" y="54" width="62" height="58" rx="3" fill="{TOMATO}"/>', lines(166,72,40,2,14), 'rotate(-12 187 83)'))   # sticky note
o.append('<path d="M352 92 q22 -4 40 6 M346 118 q24 -2 44 10" fill="none" stroke-width="2.5"/>')
# --- the press (centre) ---
o.append(item(f'<path d="M520 40 H700 L660 96 H560 Z" fill="{MUSTARD}"/>'))                          # hopper
o.append(item(f'<rect x="490" y="96" width="240" height="160" rx="12" fill="{PAPER}"/>',
              f'<rect x="512" y="118" width="196" height="56" rx="6" fill="{LINE}"/>'
              f'<circle cx="560" cy="146" r="14" fill="{TOMATO}"/><circle cx="610" cy="146" r="14" fill="{MUSTARD}"/><circle cx="660" cy="146" r="14" fill="{TEAL}"/>'
              f'<rect x="512" y="196" width="120" height="12" rx="6" fill="{LINE}"/><rect x="512" y="222" width="90" height="12" rx="6" fill="{LINE}"/>'
              f'<rect x="724" y="196" width="18" height="44" rx="3" fill="{INK}"/>'))
o.append(item(f'<circle cx="470" cy="176" r="30" fill="{PAPER}"/>',
              '<path d="M470 146 V206 M440 176 H500" fill="none" stroke-width="2.5"/><circle cx="470" cy="176" r="7" fill="#1b1b1b"/>'))   # crank wheel
# --- output tray + fanned slide cards (right) ---
o.append(item(f'<rect x="742" y="214" width="150" height="20" rx="6" fill="{LINE}"/>'))
cols=[TOMATO,PAPER,MUSTARD,PAPER,TEAL,PAPER,TOMATO]
for i,c in enumerate(cols):
    x=916+i*32; y=150-i*12; r=-14+i*4.5
    bar=INK if i==6 else (PAPER if c!=PAPER else TOMATO)
    o.append(item(f'<rect x="{x}" y="{y}" width="150" height="86" rx="6" fill="{c}"/>',
                  f'<rect x="{x+14}" y="{y+16}" width="64" height="12" rx="3" fill="{bar}" stroke="none"/>'+lines(x+14,y+42,100,2,14),
                  f'rotate({r:.1f} {x+75} {y+43})'))
o.append('<path d="M846 122 q22 -10 42 -2 M840 152 q24 -6 44 4" fill="none" stroke-width="2.5"/>')
svg=(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W*2}" height="{H*2}">'
     f'<rect width="{W}" height="{H}" fill="{PAPER}"/>'
     f'<g stroke="{INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">{"".join(o)}</g></svg>')
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'how-it-works.svg'),'w').write(svg)
print('ok')
