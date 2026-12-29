import math,random
from arte import *
from arte import W,H
NV=['#FFFFFF','#BDEBFF','#5FD3FF']
def fondo(seed,y,cs,hs,luz,sk=.45,ws=(74,92,110)):
    rd=random.Random(seed);o='';x=-20
    while x<W:
        w=rd.choice(ws);h=rd.randint(*hs);o+=tono(x,y-h,w,h+120,*cs)
        if luz:o+=luces(x+6,y-h+14,w-12,h*.8,4,max(2,int(h/46)),8,13,luz,int(x)+30,sk)
        x+=w
    return o
def arbol(x,b,r,c,d): return g(d,rect(x-6,b-r*1.1,12,r*1.2))+g(d,circ(x,b-r*1.9,r),circ(x-r*.7,b-r*1.4,r*.75),circ(x+r*.7,b-r*1.4,r*.75))+g(c,circ(x-r*.25,b-r*2.05,r*.72),circ(x-r*.8,b-r*1.5,r*.5))
def portal(top,x0,x1,sp,c1,c2,c3,deco): # muro con arco de medio punto; sp = arranque del arco
    r=(x1-x0)/2;P=path(f'M{x0} 3000V{sp}A{r} {r} 0 0 1 {x1} {sp}V3000Z')
    m=g(c1,rect(-500,top,2400,3200))+deco+g(c2,path(f'M{x0-44} 3000V{sp}A{r+44} {r+44} 0 0 1 {x1+44} {sp}V3000Z'))+g(c3,*[line(700+math.cos(t)*(r+2),sp-math.sin(t)*(r+2),700+math.cos(t)*(r+44),sp-math.sin(t)*(r+44),5) for t in [math.pi*k/14 for k in range(15)]])
    return ('P',(m,P,''))
# ============ PARIS ============
def paris():
    L=[(0,cielo('#0A2F9E',['#0E3DB6','#1550D0','#2467E4','#4287F2','#74AEFA','#AFD6FF'],'#FFFFFF',cx=960,cy=1180,est=11))]
    o=g('#2C6BE6',path(f'M-20 {H}V1960Q160 1760 330 1750Q520 1780 700 1960T1420 1980V{H}Z'));m=330 # Sacre Coeur
    o+=g('#9CCBFD',rect(m-130,1640,260,140))+g('#74AEFA',rect(m+30,1640,100,140))
    for dx,k in((-104,.5),(104,.5),(-52,.62),(52,.62),(0,1)):
        w=54*k+16;b=1650-(70 if k==1 else 0);o+=g('#9CCBFD',rect(m+dx-w,b-70*k,2*w,90*k+20),path(f'M{m+dx-w} {b-68*k}C{m+dx-w} {b-190*k} {m+dx-w*.3} {b-230*k} {m+dx} {b-270*k}C{m+dx+w*.3} {b-230*k} {m+dx+w} {b-190*k} {m+dx+w} {b-68*k}Z'),rect(m+dx-3,b-300*k,6,40*k))+g('#74AEFA',path(f'M{m+dx+w*.2} {b-240*k}C{m+dx+w*.5} {b-215*k} {m+dx+w} {b-190*k} {m+dx+w} {b+20}H{m+dx+w*.3}Z'))
    o+=g('#2C6BE6',arco(m-20,1700,40,80),arco(m-100,1710,28,70),arco(m+72,1710,28,70))
    L.append((.12,o+fondo(21,2240,('#2C6BE6','#235DD6'),(180,330),['#AFD6FF'],.5)))
    o='' # Haussmann
    def hau(x,w,h,c,d,sd):
        y=2300-h;s=tono(x,y,w,h+60,c,d)+g('#0A2C93',path(f'M{x-4} {y}L{x+16} {y-92}H{x+w-16}L{x+w+4} {y}Z'))+g('#123FB6',path(f'M{x-4} {y}L{x+16} {y-92}H{x+w*.6}V{y}Z'))+g('#0A2C93',*[rect(x+w*f,y-140,26,54) for f in(.14,.74)])+g('#8FC0FC',rect(x-6,y-4,w+12,9),rect(x-6,y+134,w+12,7),rect(x-6,y+h-96,w+12,8))
        n=max(3,int(w/52));gg=(w-20)/n;rd=random.Random(sd)
        for i in range(n):
            X=x+10+i*gg+gg*.22;s+=g('#CFEFFF' if rd.random()<.7 else '#0A2C93',arco(X+2,y-74,gg*.46,52))
            for r in range(int((h-110)/116)): s+=g(rd.choice(NV) if rd.random()<.62 else '#0A2C93',rect(X,y+26+r*116,gg*.56,78))+g('#8FC0FC',rect(X-4,y+92+r*116,gg*.56+8,5),*[rect(X+k*gg*.14,y+92+r*116,3,14) for k in range(5)])
            s+=g('#5FD3FF' if rd.random()<.6 else '#fff'+'fff',arco(X-3,y+h-78,gg*.64,84))
        return s
    for k,(x,w,h) in enumerate(((-50,250,560),(200,210,470),(1010,220,500),(1230,240,580))): o+=hau(x,w,h,*(('#1E57D8','#184BC4') if k%2 else ('#2A68E6','#1F5AD8')),k+3)
    L.append((.34,o))
    m=700;B=2290;T=1390;f=lambda t:250*math.exp(-3.3*t)+9  # Eiffel
    pt=lambda q,s,ts:[(m+s*q(t),B-T*t) for t in ts];fr=lambda a,b,n:[a+(b-a)*i/n for i in range(n+1)];pl=lambda p:'L'.join(f'{x:.1f} {y:.1f}' for x,y in p)
    inn=lambda t:155-95*(t/.2)**.8 if t<.2 else 72-56*((t-.2)/.2)**.7
    o=''
    for s,c in((-1,'#0F43C0'),(1,'#0B339E')):
        for a,b in((0,.2),(.2,.4)): o+=g(c,path('M'+pl(pt(f,s,fr(a,b,10)))+'L'+pl(pt(inn,s,fr(b-.001,a,10)))+'Z'))
        o+=g(c,path('M'+pl(pt(f,s,fr(.4,1,24)))+f'L{m} {B-T}V{B-T*.4}Z'))
    o+=g('#0F43C0',path(f'M{m-152} {B}Q{m-140} {B-226} {m} {B-232}Q{m+140} {B-226} {m+152} {B}L{m+128} {B}Q{m+112} {B-196} {m} {B-202}Q{m-112} {B-196} {m-128} {B}Z'))
    X=''
    for a,b,n in((.01,.195,4),(.215,.395,4)):
        for i in range(n):
            t0=a+(b-a)*i/n;t1=a+(b-a)*(i+1)/n
            for s in(-1,1): X+=line(m+s*f(t0),B-T*t0,m+s*inn(t1),B-T*t1,4.5)+line(m+s*inn(t0),B-T*t0,m+s*f(t1),B-T*t1,4.5)
    t=.42
    while t<.93: u=t+.028+.03*(1-t);X+=line(m-f(t),B-T*t,m+f(u),B-T*u,3.6)+line(m+f(t),B-T*t,m-f(u),B-T*u,3.6);t=u
    o+=g('#6FB1FB',X)+g('#8FC0FC',rect(m-f(.2)-26,B-T*.2-14,2*f(.2)+52,26),rect(m-f(.4)-18,B-T*.4-10,2*f(.4)+36,20),rect(m-22,B-T*.955,44,22))+g('#0B339E',rect(m-f(.2)-20,B-T*.2+12,2*f(.2)+40,16))+g('#CFEFFF',rect(m-3,B-T-110,6,130),circ(m,B-T-112,8),*[rect(m-f(.2)-14+i*15.6,B-T*.2-9,6,12) for i in range(int((2*f(.2)+30)/15.6))])
    o+=g('#0B339E',*[rect(m+s*203-60,B-26,120,40) for s in(-1,1)])
    L.append((.5,o))
    o=g('#0B339E',rect(-20,2290,W+40,300))+''.join(arbol(x,2320,r,'#1D5BDA','#0D3AAE') for x,r in((40,62),(150,54),(255,66),(360,46),(1050,48),(1150,64),(1260,56),(1370,66)))+g('#8FC0FC',rect(-20,2322,W+40,12))+g('#0A2C93',rect(-20,2334,W+40,200))+g('#CFEFFF',*[circ(x,2246,11) for x in(210,480,930,1210)])+g('#07247C',*[rect(x-3,2256,6,70) for x in(210,480,930,1210)])
    L.append((.7,o))
    rd=random.Random(5);o=ola(2430,'#0B37B0',9,130)+g('#8FDCFF',*[rect(rd.uniform(0,1380),rd.uniform(2450,2640),rd.uniform(24,90),6,3) for _ in range(40)],o=.7)+g('#FFFFFF',*[rect(rd.uniform(560,820),rd.uniform(2450,2640),rd.uniform(30,100),6,3) for _ in range(18)],o=.8)+ola(2670,'#082A90',12,190,40);L.append((.86,o))
    d=g('#5C9DF8',rect(-500,560,2400,26),rect(-500,620,2400,70),rect(-500,900,2400,24))+g('#1748BE',*[rect(x,724,150,150,6) for x in range(-420,1800,200)])+g('#3B7DEE',*[circ(x+75,799,48) for x in range(-420,1800,200)])+g('#3B7DEE',rect(150,980,190,620,8),rect(1060,980,190,620,8))+g('#1748BE',rect(170,1000,150,580,6),rect(1080,1000,150,580,6))
    L.append(portal(420,440,960,1330,'#2560DC','#5C9DF8','#1748BE',d));return L
# ============ LONDRES ============
def londres():
    L=[(0,cielo('#1C62DA',['#2A72E6','#3D86F0','#5B9FF6','#82BAFA','#ABD3FC','#D2E9FE'],'#FFFFFF',cx=690,cy=1230))]
    o=fondo(31,2200,('#6FADF7','#5F9FF0'),(240,430),['#D2E9FE'],.55)
    o+=g('#7FB8F9',poly((1010,2200),(1090,980),(1116,1040),(1200,2200)))+g('#5F9FF0',poly((1116,1040),(1200,2200),(1110,2200)))+g('#A9D2FD',*[line(1086-k*12,1040+k*160,1116+k*13,1040+k*160,4) for k in range(7)]) # Shard
    o+=g('#5F9FF0',path('M500 2200V1560Q500 1360 565 1300Q630 1360 630 1560V2200Z'))+g('#A9D2FD',*[curva(f'M{500+k*20} {1400+abs(k-3)*26}Q{565+(k-3)*34} 1700 {500+(6-k)*20+4} 2160',4) for k in range(7)]) # Gherkin
    L.append((.12,o))
    o=g('#2E76E8',rect(-20,1990,W+40,400));m=270 # Eye: el aro gira aparte
    o+=g('#D2E9FE',poly((m-12,1590),(m+12,1590),(m+110,2200),(m+84,2200)),poly((m-12,1590),(m+12,1590),(m-84,2200),(m-110,2200)),circ(m,1590,26))
    o+=fondo(33,2230,('#3F86F0','#3379E6'),(180,300),['#D2E9FE'],.4,(120,150))
    L.append((.3,o))
    A,D,K='#1450CC','#0F41B0','#BFE0FF';o='' # Parlamento + Big Ben
    o+=tono(-40,1930,960,420,A,D,.7)+g(K,*[rect(-40,y,960,8) for y in(1930,2030,2130)],*[rect(x,1880,9,460) for x in range(-30,920,56)],*[poly((x-9,1884),(x+4,1836),(x+18,1884)) for x in range(-30,920,56)])
    rd=random.Random(3);o+=''.join(g('#0A2F9E' if rd.random()<.35 else '#D8F0FF',ogiva(x+17,y,28,72)) for x in range(-30,900,56) for y in(1946,2046,2146))
    o+=tono(70,1700,170,260,A,D)+g(K,*[poly((x-10,1704),(x,1620),(x+10,1704)) for x in(76,155,234)],rect(64,1698,182,10))+g('#D8F0FF',*[ogiva(88+i*50,1740,30,130) for i in range(3)])
    par,o=o,'';b=1010;o+=tono(b-92,1290,184,1060,'#1A5AD8',A)+g(K,*[rect(b-100,y,200,10) for y in(1286,1540,1700,1860,2020,2180)],*[rect(b-94+i*36,1290,7,1050) for i in range(6)])+g('#0A2F9E',*[ogiva(b-80+i*36,y,18,104) for i in range(5) for y in(1576,1736,1896,2056,2206)])
    o+=tono(b-112,1080,224,212,'#2A6BEA','#1A5AD8')+g(K,rect(b-122,1070,244,16),rect(b-122,1284,244,12))+g('#FFFFFF',circ(b,1184,84))+g('#0A2F9E',path(f'M{b-84} 1184a84 84 0 1 0 168 0a84 84 0 1 0 -168 0zM{b-74} 1184a74 74 0 1 1 148 0a74 74 0 1 1 -148 0z'),*[line(b+math.cos(t)*58,1184+math.sin(t)*58,b+math.cos(t)*70,1184+math.sin(t)*70,6) for t in [k*math.pi/6 for k in range(12)]])
    o+=g('#0F41B0',poly((b-112,1072),(b-84,960),(b+84,960),(b+112,1072)))+g('#D8F0FF',*[ogiva(b-72+i*31,976,20,86) for i in range(5)])+g(K,rect(b-94,948,188,14))+g('#1A5AD8',poly((b-88,950),(b-10,690),(b+10,690),(b+88,950)))+g('#0F41B0',poly((b,690),(b+10,690),(b+88,950),(b+10,950)))+g(K,rect(b-4,600,8,96),circ(b,598,11),*[poly((b+s*112-9,1074),(b+s*112,990),(b+s*112+9,1074)) for s in(-1,1)])
    o=par+f'<g transform="translate(31.5 352.5) scale(.85)">{o}</g>'
    o+=tono(1180,1960,260,400,'#1A5AD8',A)+luces(1184,1980,240,300,5,5,18,34,['#FFFFFF','#BDEBFF'],4,.3)
    L.append((.5,o))
    o=g('#0C3AA8',rect(-20,2290,W+40,56))+g('#3F86F0',rect(-20,2278,W+40,14),*[rect(x,2240,8,44) for x in range(0,1400,38)],rect(-20,2232,W+40,9))
    for x in range(-60,1500,330): o+=g('#0C3AA8',path(f'M{x} 2340H{x+60}V2560H{x}Z'),path(f'M{x+60} 2344H{x+330}V2430A135 80 0 0 0 {x+60} 2430Z'))+g('#07247C',rect(x+26,2150,7,90))+g('#FFFFFF',circ(x+30,2142,15),circ(x+8,2162,11),circ(x+52,2162,11))
    L.append((.72,o))
    o=ola(2470,'#0D43BE',10,140)+g('#8FDCFF',*[rect(rd.uniform(0,1380),rd.uniform(2490,2680),rd.uniform(24,90),6,3) for _ in range(44)],o=.65)+ola(2690,'#0A36A4',13,200,30);L.append((.88,o))
    P=ogiva(440,900,520,2200) # Tower Bridge
    w=g('#2F78E8',rect(-500,-100,2400,3200))+g('#1C5BD4',*[rect(x+(70 if (y//80)%2 else 0),y,124,4) for y in range(0,2900,80) for x in range(-500,1800,150)],*[rect(x+(70 if (y//80)%2 else 0),y,4,80) for y in range(0,2900,80) for x in range(-500,1800,150)])
    w+=g('#9CCBFD',path('M400 3000V2550Q400 1300 700 850Q1000 1300 1000 2550V3000Z'),rect(-500,640,2400,34),rect(-500,560,2400,18))+g('#1448BC',*[ogiva(x,250,90,280) for x in range(-400,1800,170)])
    for x in(210,1190): w+=g('#5C9DF8',rect(x-60,-100,120,3200))+g('#9CCBFD',*[rect(x-72,y,144,24) for y in(700,1240,1780,2320)])+g('#1448BC',*[ogiva(x-26,y,52,250) for y in(860,1400,1940,2480)])
    L.append(('P',(w,P,'')));return L
# ============ TOKIO ============
def tokio():
    L=[(0,cielo('#071C74',['#0A2688','#0E33A2','#1444C0','#215DDC','#4A8BF2','#8FC4FD'],'#FFFFFF',cx=1010,cy=1130,est=17))]
    fj=lambda s:f'<g transform="translate(-255 -330) scale(1.12)">{s}</g>'
    L.append((.1,g('#3A78EA',rect(-20,1940,W+40,900))+fj(g('#3A78EA',path(f'M-120 {H}V2120Q360 1900 560 1560Q620 1470 700 1466H800Q880 1470 940 1560Q1140 1900 1620 2120V{H}Z'))+g('#2A63D6',path(f'M800 1466Q880 1470 940 1560Q1140 1900 1420 2020V{H}H900Q940 1700 800 1466Z'))+g('#FFFFFF',path('M560 1560Q620 1470 700 1466H800Q880 1470 940 1560L976 1622L910 1600L872 1680L820 1610L760 1720L706 1620L640 1690L606 1610L520 1628Z')))))
    s=1180;o=g('#6FB1FB',path(f'M{s-60} 2300L{s-26} 1180H{s+26}L{s+60} 2300Z'),rect(s-9,740,18,300),rect(s-3,640,6,120),path(f'M{s-62} 1130H{s+62}L{s+44} 1200H{s-44}Z'),rect(s-56,1086,112,46,8),path(f'M{s-42} 990H{s+42}L{s+30} 1040H{s-30}Z'))+g('#3A78EA',path(f'M{s+8} 1200H{s+26}L{s+60} 2300H{s+14}Z'),*[line(s-28-k*4.4,1240+k*140,s+34+k*4.4,1310+k*140,4) for k in range(7)],*[line(s+28+k*4.4,1240+k*140,s-34-k*4.4,1310+k*140,4) for k in range(7)])+g('#FFFFFF',*[rect(s-50+i*13,1100,8,20) for i in range(8)])
    o+=fondo(41,2280,('#1B4FD0','#1643BC'),(330,640),NV,.35)
    L.append((.28,o))
    m=830;B=2300;T=1300;f=lambda t:215*math.exp(-3.1*t)+8;o='';X=Y='' # Torre de Tokio
    pts=[(m-f(k/30),B-T*k/30) for k in range(31)]+[(m+f(k/30),B-T*k/30) for k in range(30,-1,-1)]
    o+=g('#FFFFFF',poly(*pts))
    bs=[0,.1,.2,.29,.37,.44,.5,.56,.62,.68,.74,.8,.86,.92,1]
    for i in range(0,len(bs)-1,2): a,b=bs[i],bs[i+1];o+=g('#00A9F4',poly((m-f(a),B-T*a),(m-f(b),B-T*b),(m+f(b),B-T*b),(m+f(a),B-T*a)))
    o+=g('#0A3FB4',poly(*[(m+f(k/30)*.25,B-T*k/30) for k in range(31)],*[(m+f(k/30),B-T*k/30) for k in range(30,-1,-1)]),o=.32)
    for a,b in zip(bs[:9],bs[1:10]): X+=line(m-f(a),B-T*a,m+f(b),B-T*b,5)+line(m+f(a),B-T*a,m-f(b),B-T*b,5)
    o+=g('#0A3FB4',X)+g('#0A2F9E',path(f'M{m-120} {B}Q{m} {B-260} {m+120} {B}Z'))+g('#EAF7FF',path(f'M{m-92} {B-T*.46}H{m+92}L{m+76} {B-T*.40}H{m-76}Z'),rect(m-96,B-T*.5,192,56,8),rect(m-34,B-T*.76,68,34,6))+g('#0A3FB4',*[rect(m-86+i*22,B-T*.5+14,14,26) for i in range(8)])+g('#00BFFF',rect(m-4,B-T-120,8,130))
    rd=random.Random(6)
    for X0,w,h in((-30,190,760),(170,150,560),(330,130,380),(470,120,300),(1040,160,560),(1190,230,680)):
        o+=tono(X0,2320-h,w,h+80,'#0F3DB2','#0B319A')+luces(X0,2334-h,w,h*.9,int(w/32),int(h/50),15,22,NV,X0+9,.4)
        c=rd.choice(['#00BFFF','#FFFFFF','#5FD3FF']);k=2380-h;o+=g(c,rect(X0+w-26,k,44,230,6))+g('#0A2F9E',*[rect(X0+w-16,k+16+j*42,24,26,4) for j in range(5)])
    L.append((.5,o))
    m=330;o='' # pagoda
    for i in range(5):
        w=470-i*62;y=2230-i*150;o+=g('#8FC4FD',rect(m-w*.29,y-74,w*.58,110))+g('#0F3DB2',*[rect(m-w*.25+j*w*.13,y-60,w*.07,80) for j in range(4)])+g('#6FB1FB',techo(m,y-140,w,70,22))+g('#082A90',techo(m,y-152,w,64,22))
    o+=g('#8FC4FD',rect(m-5,1300,10,180),*[rect(m-20+i*2,1330+i*24,40-i*4,8) for i in range(5)],circ(m,1296,10))
    o+=g('#082A90',rect(-20,2290,W+40,400))+''.join(arbol(x,2330,r,'#D9EEFF','#8FC4FD') for x,r in((40,74),(640,62),(1120,66),(1240,56),(1360,74)))
    L.append((.66,o))
    o=g('#0B37A8',rect(-20,2470,W+40,64),*[path(f'M{x} 2530H{x+90}L{x+74} 2900H{x+16}Z') for x in range(-40,1500,290)])+g('#5C9DF8',rect(-20,2460,W+40,12))+g('#06206F',rect(-20,2640,W+40,300))+g('#0B37A8',*[path(f'M{x} 2530H{x+90}L{x+78} 2800H{x+12}Z') for x in range(-40,1500,290)]);L.append((.88,o))
    up=g('#0D43C6',path('M250 3100L300 900H400L390 3100Z'),path('M1010 3100L1000 900H1100L1150 3100Z'))+g('#0A35A4',path('M340 3100L356 900H400L390 3100Z'),path('M1090 3100L1062 900H1100L1150 3100Z'))+g('#0D43C6',rect(120,1090,1160,84))+g('#0A35A4',rect(120,1150,1160,24))+g('#082A90',path('M-60 760Q700 860 1460 760L1480 640Q700 760 -80 640Z'))+g('#1F62E6',path('M-20 850Q700 940 1420 850V780Q700 880 -20 780Z'))+g('#FFFFFF',rect(640,890,120,210,8))+g('#0D43C6',rect(656,906,88,178,4))+g('#FFFFFF',rect(690,930,20,130),rect(670,960,60,14),rect(670,1010,60,14))
    L.append(('P',(up,'','')));return L
# ============ MADRID ============
def madrid():
    L=[(0,cielo('#2B95F6',['#46A6F8','#66B7FA','#8ACAFC','#ADDBFD','#CFEAFF','#E9F7FF'],'#FFFFFF',cx=420,cy=1100))]
    o=g('#8CC8FA',path(f'M-20 {H}V1900L160 1800L340 1870L560 1740L780 1850L1000 1770L1200 1860L1420 1790V{H}Z'))
    for x,h,t in((930,760,0),(1040,840,1),(1150,800,2),(1260,700,3)): o+=tono(x,2200-h,74,h+60,'#6CB2F8','#589FF0')+(g('#6CB2F8',poly((x,2202-h),(x+74,2202-h),(x+74,2150-h))) if t%2 else g('#6CB2F8',rect(x+10,2170-h,54,34)))+g('#CFEAFF',*[rect(x+8,2230-h+k*38,58,5) for k in range(int(h/42))])
    L.append((.12,o+fondo(51,2220,('#74B8F9','#62A8F3'),(200,320),['#E3F4FF'],.5,(110,140))))
    def gv(x,w,h,c,d,sd): # Gran Via
        y=2330-h;n=max(3,int(w/54));gg=(w-20)/n;s=tono(x,y,w,h+60,c,d)+g('#DDF1FF',rect(x-8,y-8,w+16,16),*[rect(x-4,y+q,w+8,7) for q in range(150,int(h)-60,150)],*[rect(x+6+i*gg*.98,y-44,8,38) for i in range(n+1)],rect(x,y-48,w,7))
        for i in range(n):
            for r in range(int((h-110)/150)+1): s+=g('#1757C4' if (i*3+r*5+sd)%4 else '#EAF7FF',(arco if r%2==0 else rect)(x+10+i*gg+gg*.22,y+30+r*150,gg*.56,96))+g('#DDF1FF',rect(x+10+i*gg+gg*.12,y+124+r*150,gg*.76,6))
        return s
    L.append((.32,gv(-60,270,640,'#4A9BF3','#3A8BEA',1)+gv(210,190,520,'#5BA8F6','#4A9BF3',2)+gv(1060,200,600,'#4A9BF3','#3A8BEA',3)+gv(1260,220,700,'#5BA8F6','#4A9BF3',1)))
    m=730;o='' # Metropolis
    o+=tono(m-300,1760,600,600,'#2A7BE6','#1F69D6',.72)+g('#DDF1FF',*[rect(m-312,y,624,q) for y,q in((1752,18),(1960,10),(2140,14))])
    for i in range(8): o+=g('#0F4AB6',arco(m-272+i*70,1790,44,150),rect(m-272+i*70,1984,44,140),arco(m-276+i*70,2176,52,170))+g('#DDF1FF',rect(m-287+i*70,1766,9,590))
    o+=g('#DDF1FF',rect(m+274,1766,9,590),*[rect(m-296+i*31,1712,10,42) for i in range(20)],rect(m-300,1704,600,9))
    o+=tono(m-150,1480,300,276,'#3A8BF0','#2A7BE6')+g('#DDF1FF',rect(m-166,1470,332,16),rect(m-166,1744,332,14),*[rect(m-150+i*46,1486,14,260) for i in range(7)])+g('#0F4AB6',*[arco(m-130+i*46,1530,24,190) for i in range(6)])
    o+=g('#0C3FA6',path(f'M{m-150} 1474C{m-150} 1300 {m-80} 1206 {m} 1190C{m+80} 1206 {m+150} 1300 {m+150} 1474Z'))+g('#0A3390',path(f'M{m+30} 1196C{m+90} 1220 {m+150} 1310 {m+150} 1474H{m+50}C{m+66} 1360 {m+56} 1270 {m+30} 1196Z'))+g('#FFFFFF',*[path(f'M{m+t*138-5} 1466Q{m+t*128-4} 1300 {m+t*44-2} 1214L{m+t*44+3} 1214Q{m+t*128+5} 1300 {m+t*138+6} 1466Z') for t in(-.82,-.42,0,.42,.82)],*[circ(m+t*112,1420,13) for t in(-.75,-.25,.25,.75)])
    o+=g('#DDF1FF',rect(m-44,1120,88,76),rect(m-54,1112,108,12))+g('#0F4AB6',*[rect(m-32+i*24,1132,12,52) for i in range(3)])
    o+=g('#FFFFFF',path(f'M{m-16} 1114L{m-12} 1010Q{m-16} 960 {m} 950Q{m+16} 960 {m+12} 1010L{m+18} 1114Z'),circ(m,934,17),path(f'M{m-6} 990Q{m-90} 930 {m-150} 850Q{m-140} 960 {m-96} 1010Q{m-50} 1040 {m-8} 1030Z'),path(f'M{m+6} 990Q{m+90} 930 {m+150} 850Q{m+140} 960 {m+96} 1010Q{m+50} 1040 {m+8} 1030Z'),line(m+6,976,m+56,900,9))+g('#BFE0FF',path(f'M{m+6} 1030Q{m+50} 1040 {m+96} 1010Q{m+130} 970 {m+146} 890Q{m+100} 980 {m+6} 1010Z'))
    L.append((.52,o))
    o=g('#1C66D8',path(f'M-20 {H}V2400Q700 2330 1420 2400V{H}Z'))+''.join(arbol(x,2400,r,'#2F82EE','#1556C2') for x,r in((50,74),(200,60),(1190,64),(1350,78)))
    c=700;o+=g('#BFE0FF',path(f'M{c-330} 2470H{c+330}L{c+290} 2540H{c-290}Z'),rect(c-350,2452,700,22,8),rect(c-120,2380,240,74,8),circ(c-92,2390,40),circ(c+92,2390,40))+g('#6CB2F8',circ(c-92,2390,22),circ(c+92,2390,22))+g('#FFFFFF',path(f'M{c-34} 2384Q{c-40} 2310 {c-14} 2280H{c+14}Q{c+40} 2310 {c+34} 2384Z'),circ(c,2262,18),poly((c-18,2250),(c-20,2230),(c-8,2240),(c,2224),(c+8,2240),(c+20,2230),(c+18,2250)))
    L.append((.72,o))
    L.append((.9,g('#124FBE',path(f'M-20 {H}V2590Q700 2520 1420 2590V{H}Z'))+g('#DDF1FF',*[rect(x,2690+18*((x-700)/700)**2,90,10,4) for x in range(-20,1420,170)])))
    d=g('#9CCDFC',rect(-500,640,2400,30),rect(-500,560,2400,16),rect(-500,960,2400,22))+g('#3E8DEE',rect(400,250,600,300,6))+g('#DDF1FF',*[rect(440,300+k*56,520,18) for k in range(4)])
    for x in(80,290,1010,1220): d+=g('#7DBBFA',rect(x,1060,90,2200))+g('#3E8DEE',rect(x+58,1060,32,2200))+g('#DDF1FF',rect(x-18,1000,126,34,6),rect(x-10,1034,110,28,10))
    d+=g('#DDF1FF',poly((652,1060),(748,1060),(730,1150),(670,1150)),circ(700,1090,34))
    L.append(portal(-100,440,960,1420,'#5AA6F5','#9CCDFC','#3E8DEE',d));return L
# ============ CDMX ============
def cdmx():
    L=[(0,cielo('#1583F2',['#2C93F5','#48A5F8','#6BB8FA','#92CCFC','#BAE0FE','#DDF2FF'],'#FFFFFF',cx=1010,cy=1090))]
    o=g('#6FB2F7',path(f'M-20 {H}V1840L120 1700Q250 1480 330 1420H380Q470 1480 600 1720L760 1800L860 1700L960 1610L1040 1640L1130 1580L1250 1700L1420 1790V{H}Z'))+g('#559DF0',path(f'M380 1420Q470 1480 600 1720L760 1800V{H}H520Q540 1700 380 1420Z'),path(f'M1130 1580L1250 1700L1420 1790V{H}H1180Z'))+g('#FFFFFF',path('M330 1420H380Q430 1454 486 1530L450 1520L420 1580L380 1524L340 1600L306 1520L246 1536Q290 1454 330 1420Z'),path('M860 1700L960 1610L1040 1640L1130 1580L1200 1650L1140 1650L1100 1690L1030 1680L980 1720L930 1690Z'))
    L.append((.1,o))
    o=fondo(61,2220,('#3E8EF0','#3080E6'),(240,430),['#CDE9FF'],.45)
    for x,w,h,t in((980,110,900,0),(1100,96,1010,1),(1240,120,860,2)): o+=tono(x,2220-h,w,h+90,'#3E8EF0','#2A78E0')+(g('#3E8EF0',poly((x,2222-h),(x+w,2222-h),(x+w,2130-h))) if t==1 else g('#3E8EF0',rect(x+w*.2,2180-h,w*.6,44)))+g('#CDE9FF',*[rect(x+10,2250-h+k*36,w-20,6) for k in range(int(h/38))])
    x=210;o+=tono(x-90,1700,180,700,'#2A78E0','#1F69D2')+tono(x-72,1420,144,290,'#2A78E0','#1F69D2')+tono(x-52,1250,104,180,'#2A78E0','#1F69D2')+tono(x-30,1190,60,70,'#2A78E0','#1F69D2')+g('#EAF7FF',poly((x-14,1194),(x-4,900),(x+4,900),(x+14,1194)),*[rect(x-20,1010+k*60,40,6) for k in range(3)])+luces(x-52,1262,104,150,4,4,13,22,['#EAF7FF'],1,.1)+luces(x-72,1432,144,260,5,7,14,22,['#EAF7FF','#9CD4FF'],2,.15)+luces(x-90,1712,180,560,6,14,15,22,['#EAF7FF','#9CD4FF'],3,.2) # Latino
    L.append((.3,o))
    m=1080;o='' # Bellas Artes
    o+=tono(m-330,1960,660,420,'#CDE9FF','#A9D6FD',.7)+g('#FFFFFF',rect(m-346,1944,692,20),rect(m-150,1850,300,110),path(f'M{m-150} 1852Q{m} 1740 {m+150} 1852Z'))+g('#1F69D2',arco(m-46,2060,92,310),*[arco(m-300+i*62,2060,36,240) for i in range(3)],*[arco(m+140+i*62,2060,36,240) for i in range(3)])+g('#FFFFFF',*[rect(m-140+i*50,1966,16,400) for i in range(2)],*[rect(m+74+i*50,1966,16,400) for i in range(2)])
    for dx,k in((-210,.52),(210,.52),(0,1)):
        r=132*k;b=1856 if k==1 else 1948;o+=g('#00A9F4' ,path(f'M{m+dx-r} {b}C{m+dx-r} {b-r*1.1} {m+dx-r*.5} {b-r*1.5} {m+dx} {b-r*1.56}C{m+dx+r*.5} {b-r*1.5} {m+dx+r} {b-r*1.1} {m+dx+r} {b}Z'))+g('#0B7FE0',path(f'M{m+dx+r*.2} {b-r*1.54}C{m+dx+r*.7} {b-r*1.4} {m+dx+r} {b-r} {m+dx+r} {b}H{m+dx+r*.4}Z'))+g('#EAF7FF',*[path(f'M{m+dx+t*r-4} {b}Q{m+dx+t*r*.94-3} {b-r} {m+dx+t*r*.3} {b-r*1.5}Q{m+dx+t*r*.94+4} {b-r} {m+dx+t*r+5} {b}Z') for t in(-.7,-.3,.3,.7)],rect(m+dx-5,b-r*1.56-46*k,10,50*k),circ(m+dx,b-r*1.56-50*k,11*k+3))
    o+=g('#1F69D2',rect(-20,2330,W+40,200))+''.join(arbol(x,2350,r,'#2F82EE','#1556C2') for x,r in((40,80),(190,64),(340,84),(1330,70)))
    L.append((.46,o))
    m=640;o='' # Angel
    o+=g('#EAF7FF',rect(m-34,1190,68,900))+g('#A9D2FC',rect(m+8,1190,26,900))+g('#5CA6F6',*[rect(m-26+i*14,1200,4,880) for i in range(4)],*[rect(m-40,y,80,16) for y in(1430,1650,1870)])+g('#FFFFFF',path(f'M{m-64} 1194L{m-40} 1140H{m+40}L{m+64} 1194Z'),rect(m-74,1120,148,22,4),rect(m-46,1088,92,34))
    o+=g('#FFFFFF',path(f'M{m-20} 1090Q{m-30} 1020 {m-14} 960Q{m-18} 926 {m} 918Q{m+18} 926 {m+14} 960Q{m+34} 1020 {m+26} 1090Z'),circ(m,898,19),path(f'M{m-8} 968Q{m-70} 930 {m-110} 800Q{m-150} 760 {m-168} 690Q{m-206} 860 {m-130} 960Q{m-74} 1020 {m-10} 1010Z'),path(f'M{m+8} 968Q{m+70} 930 {m+110} 800Q{m+150} 760 {m+168} 690Q{m+206} 860 {m+130} 960Q{m+74} 1020 {m+10} 1010Z'),line(m+8,944,m+46,836,13))+g('#9CD0FD',*[curva(f'M{m+s*30} {984-k*4}Q{m+s*(80+k*14)} {960-k*34} {m+s*(108+k*18)} {870-k*42}',5) for s in(-1,1) for k in range(4)])+g('#00BFFF',path(f'M{m+30} 838a17 17 0 1 1 34 0a17 17 0 1 1 -34 0zM{m+37} 838a10 10 0 1 0 20 0a10 10 0 1 0 -20 0z'))
    o+=g('#CDE9FF',rect(m-90,2080,180,120),rect(m-130,2196,260,60),rect(m-190,2250,380,60),rect(m-260,2304,520,50))+g('#8FC6FC',rect(m+30,2080,60,120),rect(m+50,2196,80,60),rect(m+80,2250,110,60),rect(m+110,2304,150,50))+g('#FFFFFF',*[path(f'M{m+s*150-24} 2250Q{m+s*150-30} 2190 {m+s*150} 2170Q{m+s*150+30} 2190 {m+s*150+24} 2250Z')+circ(m+s*150,2156,15) for s in(-1,1)])
    o=f'<g transform="translate(174 575) scale(.76)">{o}</g>'
    L.append((.6,o))
    o=g('#0F52C4',path(f'M-20 {H}V2400Q700 2350 1420 2400V{H}Z'))+g('#DDF2FF',*[rect(x,2520+14*((x-700)/700)**2,100,11,4) for x in range(-20,1420,190)])+g('#0B41A6',path(f'M-20 {H}V2640Q700 2580 1420 2640V{H}Z'))
    rd=random.Random(8)
    for x in range(-10,1420,58): o+=g('#2F82EE',circ(x,2640-50*(1-((x-700)/720)**2)+10,34))+g('#FFFFFF' if (x//58)%2 else '#00BFFF',*[circ(x+rd.uniform(-22,22),2622-50*(1-((x-700)/720)**2)+rd.uniform(-10,24),8) for _ in range(4)])
    L.append((.88,o))
    d=g('#2A78E0',rect(-500,-100,2400,500))+g('#8FC6FC',rect(-500,620,2400,34),rect(-500,560,2400,14),rect(-500,760,2400,16))+g('#2A78E0',*[rect(x,676,90,66,4) for x in range(-450,1800,140)])
    for x in(120,1080): d+=g('#5CA6F6',rect(x,860,200,2400))+g('#2A78E0',rect(x+140,860,60,2400))+g('#CDE9FF',rect(x-14,840,228,28),*[rect(x+30,960+k*230,90,150,6) for k in range(9)])
    L.append(portal(-100,400,1000,1260,'#3F90F0','#CDE9FF','#5CA6F6',d));return L
# ============ LISBOA ============
def lisboa():
    L=[(0,cielo('#0F7CF0',['#2A90F4','#4AA4F7','#70BAFA','#9AD0FC','#C3E4FE','#E4F5FF'],'#FFFFFF',cx=380,cy=1160))]
    rd=random.Random(7);o=g('#3F95F2',rect(-20,1890,W+40,900))+g('#BFE2FE',*[rect(rd.uniform(0,1380),rd.uniform(1905,2080),rd.uniform(30,110),5,2) for _ in range(40)])+g('#7DBBF8',path('M-20 1892Q200 1800 420 1850T900 1892Z'))
    o+=g('#0F5BCB',rect(-20,1800,W+40,12)) # puente 25 de abril
    for x in(300,860): o+=g('#0F5BCB',rect(x-30,1440,16,480),rect(x+14,1440,16,480),*[rect(x-30,y,60,12) for y in(1440,1540,1640,1740)],*[line(x-22,y+12,x+22,y+98,6)+line(x+22,y+12,x-22,y+98,6) for y in(1440,1540,1640)])
    o+=g('#0F5BCB',curva('M300 1442Q580 1880 860 1442',8),curva('M300 1442Q160 1720 -20 1790',8),curva('M860 1442Q1000 1720 1420 1800',8),*[rect(x,1442+(1-((x-580)/280)**2)*219,3,358-(1-((x-580)/280)**2)*219) for x in range(330,850,28)])
    L.append((.12,o))
    def casa(x,b,w,h,c,d,t,sd):
        r=random.Random(sd);y=b-h;s=tono(x,y,w,h+90,c,d,.7);n=max(2,int(w/62));gg=(w-16)/n
        s+=g('#0B4DBE',poly((x-10,y+4),(x+16,y-52),(x+w-16,y-52),(x+w+10,y+4)))+g('#083F9F',poly((x+w*.62,y+4),(x+w*.62,y-52),(x+w-16,y-52),(x+w+10,y+4)))+g('#FFFFFF',rect(x-10,y+2,w+20,9))
        if t: s+=g('#FFFFFF',rect(x+w*.3,y-104,w*.34,60))+g('#0B4DBE',poly((x+w*.27,y-102),(x+w*.47,y-138),(x+w*.67,y-102)),rect(x+w*.41,y-92,w*.12,42))
        if sd%3==0: s+=g('#FFFFFF' if c!='#FFFFFF' else '#8FC8FC',*[poly((x+a+9,y+q),(x+a+18,y+q+9),(x+a+9,y+q+18),(x+a,y+q+9)) for a in range(6,int(w*.96),26) for q in range(16,int(h),26)],o=.38)
        for i in range(n):
            for k in range(int(h/112)): X=x+8+i*gg+gg*.24;Y=y+30+k*112;s+=g('#FFFFFF',rect(X-6,Y-6,gg*.52+12,76,4))+g('#0B4DBE' if r.random()<.6 else '#00BFFF',rect(X,Y,gg*.52,64))+g('#FFFFFF',rect(X+gg*.26-2,Y,4,64))+(g('#0B4DBE',rect(X-9,Y+64,gg*.52+18,6),*[rect(X-8+j*8,Y+44,3,22) for j in range(int(gg*.52/8)+3)]) if r.random()<.4 else '')
        return s
    CS=[('#FFFFFF','#CDE7FE'),('#6DB4F8','#58A3F0'),('#BFE0FE','#A2D0FC'),('#2F86EC','#2477DC'),('#8FC8FC','#78B8F8')]
    o=g('#1E70DC',path(f'M-20 {H}V2180Q300 2100 620 2000Q900 1760 1100 1700T1420 1660V{H}Z')) # colina y castillo
    o+=g('#D9EEFF',rect(980,1560,460,170),*[rect(x,1530,26,34) for x in range(980,1430,46)],rect(1030,1450,96,120),*[rect(1030+i*37,1424,22,30) for i in range(3)],rect(1230,1410,110,160),*[rect(1230+i*42,1382,26,32) for i in range(3)])+g('#A9D2FC',rect(1090,1450,36,120),rect(1296,1410,44,160),*[ogiva(x,1620,30,80) for x in(1050,1170,1290)])+g('#0B4DBE',rect(1282,1270,5,120),path('M1287 1272Q1330 1286 1376 1270V1318Q1330 1334 1287 1320Z'))
    k=0
    for x,b,w,h in((650,2060,130,230),(780,1980,140,250),(920,1900,130,220),(1050,1860,150,220),(1200,1830,130,190),(1320,1810,130,210)): o+=casa(x,b,w,h,*CS[k%5],k%2,k+20);k+=1
    L.append((.34,o))
    o=g('#1562CE',path(f'M-20 {H}V2300Q400 2260 800 2150T1420 2010V{H}Z'));k=2
    for x,b,w,h in((-30,2330,170,360),(140,2310,150,420),(290,2290,170,330),(460,2260,150,390),(610,2230,170,320),(780,2190,160,400),(940,2150,150,330),(1090,2110,170,390),(1260,2070,170,340)): o+=casa(x,b,w,h,*CS[k%5],(k+1)%2,k+40);k+=1
    L.append((.55,o))
    o=g('#0B4DBE',path(f'M-20 {H}V2620L1420 2300V{H}Z'))+g('#5CA6F6',path('M-20 2596L1420 2276V2300L-20 2620Z'))+g('#D9EEFF',path('M-20 2660L1420 2340V2347L-20 2667Z'),path('M-20 2720L1420 2400V2407L-20 2727Z'))
    for x in range(20,1420,330): y=2600-x*.2222;o+=g('#083F9F',rect(x-5,y-300,10,310))+g('#FFFFFF',circ(x,y-312,18))
    o+=g('#083F9F',path('M-20 2292L1420 1972V1977L-20 2297Z'))
    L.append((.75,o))
    L.append((.92,g('#083F9F',path(f'M-20 {H}V2790L1420 2560V{H}Z'))))
    az=''
    for y in range(0,3000,120):
        for x in range(-480,1900,120): az+=circ(x+60,y+60,20)+''.join(f'<ellipse cx="{x+60}" cy="{y+26}" rx="13" ry="24" transform="rotate({a} {x+60} {y+60})"/>' for a in(45,135,225,315))+''.join(circ(x+a,y+b,15) for a,b in((0,0),))
    d=g('#FFFFFF',rect(-500,-100,2400,3300))+g('#2F86EC',az)+g('#8FC8FC',*[rect(-500,y-1,2400,3) for y in range(0,3000,120)],*[rect(x-1,-100,3,3300) for x in range(-480,1900,120)])+g('#0F5BCB',rect(-500,740,2400,60),rect(-500,560,2400,24))+g('#FFFFFF',rect(-500,732,2400,10))
    L.append(portal(-100,420,980,1360,'#FFFFFF','#0F5BCB','#8FC8FC',d));return L
CIU2=dict(paris=paris,londres=londres,tokio=tokio,madrid=madrid,cdmx=cdmx,lisboa=lisboa)
