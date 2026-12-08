# Model-drawn isometric scene: a tiny factory line that turns notes into slides.
import math, os
S=52; OX=168; OY=108
C=math.cos(math.radians(30)); Sn=math.sin(math.radians(30))
def P(x,y,z): return ((x-y)*C*S+OX, (x+y)*Sn*S - z*S + OY)
def poly(pts,fill): return '<polygon points="'+' '.join(f'{a:.1f},{b:.1f}' for a,b in pts)+f'" fill="{fill}"/>'
def block(x,y,z,w,d,h,top,left,right):
    t=[P(x,y,z+h),P(x+w,y,z+h),P(x+w,y+d,z+h),P(x,y+d,z+h)]
    l=[P(x,y+d,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x,y+d,z+h)]
    r=[P(x+w,y,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x+w,y,z+h)]
    return (x+y+z, poly(l,left)+poly(r,right)+poly(t,top))
INK='#1d1533'
COL={'paper':('#fffdf7','#e9e2d4','#d4cbb8'),'mint':('#b8f5d4','#7fdcab','#5cc493'),'pink':('#ffc2dd','#ff8fbf','#ea6ea6'),
     'yellow':('#ffe48a','#ffd043','#e8b520'),'sky':('#c4e4ff','#8cc8ff','#64aef0'),'ink':('#4a3d70','#2e2450','#1d1533'),
     'coral':('#ffb39c','#ff8a69','#ea6c4c')}
items=[]
def add(x,y,z,w,d,h,c): items.append(block(x,y,z,w,d,h,*COL[c]))
# floor slab and belt
add(-0.5,-0.6,-0.25,11.4,2.4,0.25,'paper')
add(-0.3,0.1,0.0,11.0,1.0,0.28,'ink')
# notes waiting on the belt
for i,c in enumerate(['paper','yellow','paper','sky']):
    add(0.1+0.08*i,0.25,0.28+i*0.12,0.9,0.7,0.1,c)
add(1.6,0.3,0.28,0.7,0.6,0.1,'paper'); add(1.62,0.32,0.38,0.7,0.6,0.1,'pink')
# the machine with a hopper and a chimney
add(3.0,-0.3,0.28,2.6,1.6,2.0,'mint')
add(3.5,0.0,2.28,1.4,1.0,0.5,'yellow')
add(4.95,0.95,2.28,0.35,0.35,0.9,'coral')
# slides coming out, standing on the belt
for i,c in enumerate(['coral','paper','yellow','paper','sky','paper','pink']):
    add(6.2+i*0.62,0.2,0.28,0.12,0.8,0.62,c)
items.sort(key=lambda t:t[0])
svg=(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 744 520" width="1488" height="1040">'
     f'<rect width="744" height="520" fill="#e7defc"/>'
     f'<g stroke="{INK}" stroke-width="2.2" stroke-linejoin="round">'+''.join(s for _,s in items)+'</g>'
     # machine window lights
     +''.join(f'<circle cx="{P(3.0+0.55+i*0.6,1.3,1.4)[0]:.1f}" cy="{P(3.0+0.55+i*0.6,1.3,1.4)[1]:.1f}" r="9" fill="{f}" stroke="{INK}" stroke-width="2"/>' for i,f in enumerate(['#ff8fbf','#ffd043','#8cc8ff']))
     +'</svg>')
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'factory.svg'),'w').write(svg)
# where things landed (page labels are placed from these)
for name,pt in {'notes':P(0.5,0.6,0.8),'machine-top':P(4.2,0.5,2.8),'slides':P(8.0,0.6,1.0),'belt-end':P(10.7,0.6,0.28)}.items(): print(name,[round(v) for v in pt])
