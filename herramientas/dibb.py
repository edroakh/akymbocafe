import math,random,json,sys
W,H=1200,1700
C=['#A9DBFA','#6FBDF3','#3796E8','#0F68DC','#083FD0','#0A2C93','#0B2169']
def rect(x,y,w,h,r=0): return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{r}"/>'
def path(d): return f'<path d="{d}"/>'
def circ(x,y,r): return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}"/>'
def poly(*p): return '<polygon points="'+' '.join(f'{a:.1f},{b:.1f}' for a,b in p)+'"/>'
def line(x1,y1,x2,y2,s): return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="currentColor" stroke-width="{s}" stroke-linecap="round"/>'
def curva(d,s): return f'<path d="{d}" fill="none" stroke="currentColor" stroke-width="{s}" stroke-linecap="round"/>'
def wins(x,y,w,h,nx,ny,ww,wh,skip=0,seed=1,r=0):
    rd=random.Random(seed);o='';gx=(w-nx*ww)/(nx+1);gy=(h-ny*wh)/(ny+1)
    for j in range(ny):
        for i in range(nx):
            if rd.random()>=skip: o+=rect(x+gx+i*(ww+gx),y+gy+j*(wh+gy),ww,wh,r)
    return o
def arco(x,y,w,h): return path(f'M{x} {y+h}V{y+w/2}A{w/2} {w/2} 0 0 1 {x+w} {y+w/2}V{y+h}Z')
def ogiva(x,y,w,h): return path(f'M{x} {y+h}V{y+w*.75}Q{x} {y+w*.2} {x+w/2} {y}Q{x+w} {y+w*.2} {x+w} {y+w*.75}V{y+h}Z')
def olas(y,a=34,l=170,off=0):
    d=f'M{-l+off} {H+20}V{y}'; x=-l+off
    while x<W+l: d+=f'q{l*.25} {-a} {l*.5} 0t{l*.5} 0'; x+=l
    return path(d+f'V{H+20}Z')
def nube(x,y,k):
    return path(f'M{x} {y}a{38*k} {38*k} 0 0 1 {10*k} {-75*k}a{62*k} {62*k} 0 0 1 {112*k} {-40*k}a{80*k} {80*k} 0 0 1 {150*k} {28*k}a{52*k} {52*k} 0 0 1 {78*k} {50*k}a{20*k} {20*k} 0 0 1 {-6*k} {37*k}z')
def pino(x,b,h,w=None):
    w=w or h*.44;o=rect(x-h*.03,b-h*.12,h*.06,h*.14)
    for k in range(4):
        t=b-h+k*h*.2;ww=w*(.36+.215*k)/1.0;y2=b-h*(.60-.17*k)
        o+=path(f'M{x} {t}Q{x-ww*.2} {y2-h*.05} {x-ww/2} {y2}Q{x} {y2+h*.035} {x+ww/2} {y2}Q{x+ww*.2} {y2-h*.05} {x} {t}Z')
    return o
def techo(cx,y,w,h,lift):  # techo coreano de aleros curvos
    a=w/2;t=w*.27
    return path(f'M{cx-t} {y}Q{cx} {y+h*.13} {cx+t} {y}Q{cx+t+ (a-t)*.42} {y+h*.70} {cx+a} {y+h-lift}Q{cx+a+10} {y+h-lift+6} {cx+a-4} {y+h-lift+24}Q{cx+a*.55} {y+h+18} {cx} {y+h+20}Q{cx-a*.55} {y+h+18} {cx-a+4} {y+h-lift+24}Q{cx-a-10} {y+h-lift+6} {cx-a} {y+h-lift}Q{cx-t-(a-t)*.42} {y+h*.70} {cx-t} {y}Z')
class Capa:
    def __init__(s,color): s.c=color;s.a='';s.h='';s.x=''
    def mas(s,*e): s.a+=''.join(e);return s
    def hueco(s,*e): s.h+=''.join(e);return s
    def tinta(s,color,*e): s.x+=f'<g fill="{color}" color="{color}">'+''.join(e)+'</g>';return s
E_={}
# ================= NUEVA YORK =================
def ny():
    L=[];rd=random.Random(5)
    a=Capa(C[0]);x=-20
    while x<W: 
        w=rd.choice([70,90,110,130]);h=rd.randint(560,930);a.mas(rect(x,H-h,w+2,h+20));
        if rd.random()<.5:a.mas(rect(x+w*.25,H-h-34,w*.5,40))
        if rd.random()<.3:a.mas(rect(x+w*.48,H-h-110,6,110))
        x+=w
    L.append(a)
    b=Capa(C[1]);x0=170 # Chrysler
    b.mas(rect(x0,900,190,900),rect(x0+22,700,146,300),rect(x0+36,640,118,80))
    b.mas(path(f'M{x0+36} 645Q{x0+44} 520 {x0+95} 440Q{x0+146} 520 {x0+154} 645Z'),poly((x0+88,470),(x0+95,250),(x0+102,470)))
    for k in range(4):
        r=48-k*9;y=632-k*42;b.hueco(''.join(poly((x0+95+math.cos(t)*r-5,y-math.sin(t)*r*.9),(x0+95+math.cos(t)*(r+0)+5,y-math.sin(t)*r*.9),(x0+95+math.cos(t)*(r-13),y-math.sin(t)*(r-13)*.9-9)) for t in [math.pi*f for f in((.18,.34,.5,.66,.82) if k<2 else (.25,.5,.75))]))
    b.hueco(wins(x0+22,710,146,190,5,6,13,20),wins(x0,910,190,520,7,15,13,21,.12))
    for X,w,h,n in((-30,150,760,5),(400,130,820,4),(1010,120,900,4),(1130,110,700,3)): b.mas(rect(X,H-h,w,h+20)).hueco(wins(X,H-h+14,w,h*.7,n,int(h/52),14,20,.25,X))
    b.mas(rect(1040,H-960,60,70),poly((1050,H-955),(1070,H-1050),(1090,H-955)))
    L.append(b)
    c=Capa(C[2]);m=720 # Empire State
    c.mas(rect(m-135,980,270,800),rect(m-108,820,216,200),rect(m-82,520,164,340),rect(m-60,440,120,100),rect(m-38,385,76,70),rect(m-22,320,44,80),poly((m-12,330),(m-5,120),(m+5,120),(m+12,330)))
    for X in(m-52,m-16,m+20): c.hueco(rect(X,545,9,430),rect(X+22,545,9,430))
    c.hueco(wins(m-135,1000,270,420,9,11,13,22,.08,3),wins(m-60,452,120,60,5,2,10,16))
    for X,w,h,n in((330,150,560,5),(480,90,640,3),(900,130,620,4),(1040,180,500,6),(-20,180,430,6)): c.mas(rect(X,H-h,w,h+20)).hueco(wins(X,H-h+12,w,h*.62,n,int(h/56),14,20,.3,X))
    c.mas(rect(364,H-640,8,90),rect(420,H-640,8,90),rect(356,H-690,80,60),poly((350,H-688),(396,H-730),(442,H-688)))
    L.append(c)
    d=Capa(C[3]) # puente de Brooklyn
    def torre(x,k=1):
        w=190*k;d.mas(rect(x-w/2,900,w,820),rect(x-w/2-12,890,w+24,30),rect(x-w/2-8,1290,w+16,36)).hueco(ogiva(x-w*.36,960,w*.29,330),ogiva(x+w*.07,960,w*.29,330),arco(x-w*.3,1400,w*.6,400))
    torre(250);torre(1090)
    d.mas(rect(-20,1330,W+40,34),rect(-20,1376,W+40,10));
    for x in range(-10,W+20,34): d.mas(line(x,1362,x+17,1378,5),line(x+17,1378,x+34,1362,5))
    f=lambda x:905+ (1300-905)*(1-((x-670)/420)**2) if 250<=x<=1090 else (905+(x-1090)*1.5 if x>1090 else 905+(250-x)*1.35)
    d.mas(curva('M'+' L'.join(f'{x} {f(x):.0f}' for x in range(-20,W+21,10)),11))
    for x in range(-10,W+10,30):
        if abs(x-250)>95 and abs(x-1090)>95 and f(x)<1328: d.mas(line(x,f(x),x,1332,3.4))
    for x0 in(250,1090):
        for q in(1,2,3,4,5,6,7):
            for sg in(-1,1): d.mas(line(x0+sg*92,915,x0+sg*(92+q*30),1332,2.6))
    L.append(d)
    e=Capa(C[4]).mas(olas(1500,26,190,40));X=520
    e.mas(path(f'M{X} 1440h230l-26 60h-178z'),rect(X+40,1404,140,40,6),rect(X+64,1374,92,34,6),rect(X+98,1330,24,50)).hueco(wins(X+40,1410,140,30,6,1,14,14))
    L.append(e);L.append(Capa(C[5]).mas(olas(1590,24,230,0)));return L
# ================= ROMA =================
def roma():
    L=[];a=Capa(C[0]).mas(path(f'M-20 {H+20}V1010Q150 900 330 980T720 930T1220 990V{H+20}Z'))
    for x,k in((140,1),(1010,.9)): a.mas(rect(x-60*k,880,120*k,200),path(f'M{x-55*k} 885a{55*k} {62*k} 0 0 1 {110*k} 0z'),rect(x-9,790,18,40),rect(x-2,765,4,30))
    a.mas(rect(300,800,60,300),poly((292,802),(330,740),(368,802)));L.append(a)
    b=Capa(C[1]);m=610 # San Pedro
    b.mas(rect(m-330,1120,660,700),poly((m-150,1122),(m,1050),(m+150,1122)),rect(m-345,1105,690,22),rect(m-150,850,300,280),rect(m-168,836,336,24),rect(m-168,985,336,18))
    b.mas(path(f'M{m-146} 840C{m-146} 640 {m-70} 545 {m} 535C{m+70} 545 {m+146} 640 {m+146} 840Z'),rect(m-32,455,64,95),rect(m-40,448,80,14),path(f'M{m-30} 450Q{m-24} 405 {m} 392Q{m+24} 405 {m+30} 450Z'),circ(m,380,13),rect(m-4,315,8,60),rect(m-20,330,40,8))
    for k in(-104,-66,-24,16+8,66-10,104-14): pass
    for i in range(7): b.hueco(rect(m-136+i*42,880,20,90))
    for t in(-.72,-.38,0,.38,.72):
        b.hueco(path(f'M{m+t*128-5} 815Q{m+t*118-4} 660 {m+t*42-2} 585L{m+t*42+2} 585Q{m+t*118+4} 660 {m+t*128+5} 815Z'))
    b.hueco(''.join(rect(m-26+i*21,470,10,66) for i in range(3)),''.join(arco(m-300+i*76,1180,36,120) for i in range(8)))
    for s in(-1,1): b.mas(rect(m+s*245-42,1000,84,130),path(f'M{m+s*245-46} 1003a46 52 0 0 1 92 0z'),rect(m+s*245-3,915,6,40)).hueco(arco(m+s*245-15,1030,30,62))
    L.append(b)
    c=Capa(C[2]) # Coliseo
    x0,x1=170,1130
    c.mas(path(f'M{x0} {H+20}V1080Q{x0+40} 1060 {x0+120} 1052L{x0+150} 1010L{x0+230} 1002L{x0+252} 905Q{(x0+x1)/2+90} 850 {x1} 912V{H+20}Z'))
    def fila(y,h,n,desde,w=46):
        for i in range(n):
            x=x0+34+i*((x1-x0-68)/(n-1))-w/2
            if x>=desde: c.hueco(arco(x,y+10*math.cos((i/(n-1)-.5)*3),w,h))
    fila(1130,120,13,0);fila(1290,130,13,0);fila(1460,190,13,0);
    for i in range(16): 
        x=x0+290+i*42
        if x<x1-30: c.hueco(rect(x,950+6*math.cos((x-650)/170),16,34))
    for y in(1098,1262,1432): c.tinta('#2E88DB',path(f'M{x0} {y+8}Q650 {y-14} {x1} {y+8}v12Q650 {y-2} {x0} {y+20}Z'))
    L.append(c)
    d=Capa(C[3]) # pinos romanos
    def pr(x,b,h,w): d.mas(path(f'M{x-9} {b}Q{x-4} {b-h*.5} {x-w*.02} {b-h+30}L{x+8} {b-h+30}Q{x+10} {b-h*.5} {x+12} {b}Z'),curva(f'M{x+2} {b-h*.62}Q{x-w*.2} {b-h*.8} {x-w*.28} {b-h+20}',9),curva(f'M{x+4} {b-h*.55}Q{x+w*.2} {b-h*.78} {x+w*.3} {b-h+24}',9),path(f'M{x-w/2} {b-h+36}a{w*.13} {w*.12} 0 0 1 {w*.1} {-w*.16}a{w*.18} {w*.16} 0 0 1 {w*.27} {-w*.12}a{w*.19} {w*.16} 0 0 1 {w*.3} {w*.05}a{w*.14} {w*.12} 0 0 1 {w*.33} {w*.2}Q{x+w*.2} {b-h+62} {x} {b-h+50}Q{x-w*.3} {b-h+60} {x-w/2} {b-h+36}z'))
    pr(105,1640,900,400);pr(1085,1640,760,360);pr(960,1640,480,230)
    d.mas(path(f'M-20 {H+20}V1500Q300 1430 600 1490T1220 1460V{H+20}Z'));
    for x,h in((300,230),(345,290),(392,210),(800,220)): d.mas(path(f'M{x} {1510-h}Q{x+26} {1510-h*.4} {x+16} 1520H{x-16}Q{x-26} {1510-h*.4} {x} {1510-h}Z'))
    L.append(d)
    e=Capa(C[4]).mas(path(f'M-20 {H+20}V1480Q600 1420 1220 1480V{H+20}Z'),path('M-20 1452Q600 1392 1220 1452v18Q600 1412 -20 1470Z'))
    for x in(90,430,770,1110): e.hueco(path(f'M{x-125} {H+30}V1625A125 105 0 0 1 {x+125} 1625V{H+30}Z'))
    for x in range(-10,1220,34): e.mas(rect(x,1450-32*(1-((x-600)/620)**2)+4,9,42))
    for x in(260,600,940):
        y=1420-(22 if x==600 else 14); e.mas(rect(x-20,y-18,40,60),path(f'M{x-14} {y-16}Q{x-20} {y-72} {x-4} {y-92}a13 13 0 1 1 10 0Q{x+20} {y-72} {x+14} {y-16}Z'),path(f'M{x-8} {y-78}Q{x-50} {y-120} {x-46} {y-52}Q{x-30} {y-62} {x-10} {y-50}Z'),path(f'M{x+8} {y-78}Q{x+50} {y-120} {x+46} {y-52}Q{x+30} {y-62} {x+10} {y-50}Z'))
    L.append(e);L.append(Capa(C[5]).mas(olas(1610,22,210,0)));return L
# ================= SEUL =================
def seul():
    L=[Capa(C[0]).mas(path(f'M-20 {H+20}V880L90 760L150 800L270 610L330 690L400 640L520 800L610 740L720 830L860 640L930 700L1010 590L1110 730L1220 690V{H+20}Z')).tinta('#C9EAFD',path('M270 610L330 690L300 700L276 672L250 712L222 686Z'),path('M1010 590L1070 674L1036 668L1012 700L985 660L960 672Z'))]
    b=Capa(C[1]);x=225 # Lotte
    b.mas(path(f'M{x-78} {H}Q{x-74} 760 {x-26} 330Q{x-14} 270 {x-8} 330L{x} 400L{x+8} 330Q{x+14} 270 {x+26} 330Q{x+74} 760 {x+78} {H}Z')).hueco(''.join(rect(x-60+max(0,(1100-y))*.045,y,120-max(0,(1100-y))*.09,7) for y in range(470,1300,34)))
    m=850 # Namsan
    b.mas(path(f'M430 {H+20}Q560 1130 720 1010Q850 940 980 1010Q1120 1090 1240 1180V{H+20}Z'),rect(m-15,520,30,460),path(f'M{m-22} 980L{m-15} 700H{m+15}L{m+22} 980Z'),path(f'M{m-62} 640H{m+62}L{m+50} 700H{m-50}Z'),rect(m-72,612,144,32,8),rect(m-56,580,112,36,8),rect(m-40,548,80,34,6),rect(m-9,360,18,200),rect(m-4,215,8,160),rect(m-16,400,32,12),rect(m-14,450,28,12)).hueco(wins(m-56,586,112,24,8,1,8,16),wins(m-72,617,144,22,10,1,8,14))
    for X,w,h in((-20,90,760),(60,80,600),(330,90,700),(420,70,560)): b.mas(rect(X,H-h,w,h+20)).hueco(wins(X,H-h+10,w,h*.6,3,int(h/50),13,18,.2,X))
    L.append(b)
    c=Capa(C[2]).mas(path(f'M-20 {H+20}V1330Q300 1250 600 1290T1220 1240V{H+20}Z'))
    for x,h in((60,260),(150,330),(1080,330),(1165,260),(985,230)): c.mas(circ(x,1330-h*.6,h*.3),circ(x-h*.2,1330-h*.42,h*.25),circ(x+h*.2,1330-h*.42,h*.25),rect(x-7,1330-h*.4,14,h*.5))
    L.append(c)
    d=Capa(C[3]);m=600 # palacio
    d.mas(techo(m,880,720,160,46),rect(m-235,1050,470,90),techo(m,1110,1010,170,54),rect(m-385,1290,770,190),rect(m-450,1470,900,40),rect(m-520,1506,1040,220))
    d.mas(path(f'M{m-200} 884q-22 -40 4 -52q12 22 24 48z'),path(f'M{m+200} 884q22 -40 -4 -52q-12 22 -24 48z'))
    for i in range(9): d.hueco(rect(m-222+i*50,1072,38,46))
    for i in range(8):
        X=m-372+i*94.5; d.hueco(rect(X+8,1322,68,130)); 
    d.tinta('#0C5BCB',''.join(line(m-372+i*94.5+8+k*17,1322,m-372+i*94.5+8+k*17,1452,3) for i in range(8) for k in(1,2,3)),''.join(line(m-372+i*94.5+8,1322+k*26,m-372+i*94.5+76,1322+k*26,3) for i in range(8) for k in(1,2,3,4)))
    d.tinta('#0B57C6',curva(f'M{m-330} 1016Q{m} 1072 {m+330} 1016',7),curva(f'M{m-470} 1256Q{m} 1312 {m+470} 1256',7),''.join(curva(f'M{m+t*170} {905}Q{m+t*225} {985} {m+t*320} {1030-abs(t)*10}',3.5) for t in(-.9,-.7,-.5,-.3,-.1,.1,.3,.5,.7,.9)),''.join(curva(f'M{m+t*250} {1140}Q{m+t*310} {1225} {m+t*455} {1272-abs(t)*12}',3.5) for t in(-.95,-.8,-.65,-.5,-.35,-.2,-.07,.07,.2,.35,.5,.65,.8,.95)))
    d.hueco(''.join(rect(m-500+i*74,1540,50,9) for i in range(14)),''.join(rect(m-470+i*74,1570,50,9) for i in range(13)))
    L.append(d)
    e=Capa(C[4])
    for cx,y,w in((130,1380,470),(1090,1400,480)): e.mas(techo(cx,y,w,110,34),rect(cx-w*.34,y+105,w*.68,240)).hueco(''.join(rect(cx-w*.3+i*w*.155,y+150,w*.1,76) for i in range(4)))
    e.mas(rect(-20,1590,W+40,140),''.join(path(f'M{x} 1592a20 20 0 0 1 40 0z') for x in range(-20,1220,40)));L.append(e)
    f=Capa(C[5]) # ramas de cerezo
    f.mas(curva('M1230 760Q1090 830 1010 960Q960 1040 900 1060',20),curva('M1090 850Q1060 780 980 760',11),curva('M1010 960Q1020 1060 980 1130',10),curva('M-30 900Q80 960 130 1080Q150 1130 210 1150',18),curva('M90 1010Q150 990 180 940',9),olas(1640,18,150,30))
    rd=random.Random(4);fl=''
    for cx,cy,n,s in((1160,800,7,70),(1060,900,8,70),(960,1030,9,62),(985,765,6,50),(980,1125,6,46),(40,950,7,60),(130,1080,8,56),(205,1150,6,44),(180,940,5,38)):
        for _ in range(n):
            x=cx+rd.uniform(-s,s);y=cy+rd.uniform(-s,s)*.8;r=rd.uniform(11,18);t=rd.random()*6
            fl+=''.join(circ(x+math.cos(t+k*1.2566)*r*.72,y+math.sin(t+k*1.2566)*r*.72,r*.56) for k in range(5))
    f.tinta('#EAF7FF',fl);L.append(f);return L
# ================= CHAMONIX =================
def chamonix():
    a=Capa(C[0]).mas(path(f'M-20 {H+20}V900L120 700L210 780L330 520L420 610L600 230L690 330L745 290L900 560L980 480L1110 690L1220 610V{H+20}Z'))
    a.tinta('#FFFFFF',path('M600 230L690 330L745 290L842 460L790 440L760 500L715 420L680 520L640 430L600 560L560 440L520 500L470 505Z'),path('M330 520L420 610L396 640L352 604L322 660L292 612L286 616Z'),path('M980 480L1052 600L1010 590L985 630L955 570L928 542Z'),path('M120 700L176 750L140 766L112 742L92 742Z'));L=[a]
    b=Capa(C[1]).mas(path(f'M-20 {H+20}V1060L60 980L110 860L140 940L190 760L225 890L270 820L330 1010L440 950L560 1090L700 1000L820 1070L900 900L935 960L985 730L1020 850L1060 780L1110 930L1220 860V{H+20}Z'))
    b.tinta('#DDF2FE',path('M190 760L225 890L204 880L188 920L172 832Z'),path('M985 730L1020 850L1000 840L982 890L962 814Z'),path('M110 860L140 940L120 930L104 950L98 888Z'),path('M900 900L935 960L914 956L898 990L886 928Z'))
    b.mas(line(-20,640,1220,1120,5)) 
    L.append(b)
    c=Capa(C[2]);c.mas(path(f'M-20 {H+20}V1200Q200 1090 420 1190T860 1170T1220 1100V{H+20}Z'));rd=random.Random(2)
    for i in range(34):
        x=i*37-10;b0=1210-40*math.sin(x/170)+(-60 if x>950 else 0)+30;c.mas(pino(x,b0+40,rd.randint(130,230)))
    L.append(c)
    g=Capa(C[3]);m=780
    def chalet(x,b,w,h,al=1):
        r=h*.55;g.mas(rect(x-w/2,b-h,w,h+200),poly((x-w*.66,b-h+22),(x,b-h-r),(x+w*.66,b-h+22),(x+w*.6,b-h+44),(x,b-h-r+34),(x-w*.6,b-h+44)),poly((x-w/2,b-h+20),(x,b-h-r+24),(x+w/2,b-h+20)),rect(x+w*.2,b-h-r*.98,w*.1,r*.7))
        n=3;g.hueco(''.join(rect(x-w*.36+i*w*.27,b-h*.72,w*.17,h*.3,3) for i in range(n)),rect(x-w*.09,b-h-r*.32,w*.18,h*.2,3)).tinta('#FFFFFF',poly((x-w*.68,b-h+20),(x,b-h-r-6),(x+w*.68,b-h+20),(x+w*.62,b-h+12),(x,b-h-r+22),(x-w*.62,b-h+12)))
        g.tinta('#0B57C6',rect(x-w*.55,b-h*.34,w*1.1,8),''.join(rect(x-w*.53+i*w*.0706,b-h*.34,5,34) for i in range(16)))
    g.mas(path(f'M-20 {H+20}V1500Q300 1420 640 1480T1220 1420V{H+20}Z'))
    chalet(180,1500,280,170);chalet(1050,1470,300,190);chalet(490,1490,230,140)
    g.mas(rect(m-52,1060,104,460),poly((m-66,1064),(m-40,1000),(m-22,960),(m-10,820),(m,690),(m+10,820),(m+22,960),(m+40,1000),(m+66,1064)),rect(m-3,640,6,60),rect(m-16,656,32,6)).hueco(arco(m-22,1096,44,90),circ(m,1240,26),arco(m-14,1310,28,70))
    L.append(g)
    e=Capa(C[4]).mas(path(f'M-20 {H+20}V1590Q260 1500 560 1580T1220 1540V{H+20}Z'))
    for x,h in((30,430),(130,300),(232,200),(1170,480),(1060,320),(960,210),(640,150),(560,190)): e.mas(pino(x,1620,h))
    L.append(e)
    f=Capa('#EAF7FF').mas(path(f'M-20 {H+20}V1660Q200 1590 520 1640T1220 1610V{H+20}Z'));L.append(f);return L
# ================= BELGICA =================
def belgica():
    a=Capa(C[0]);rd=random.Random(8);x=-20
    while x<W:
        w=rd.choice([80,100,120]);h=rd.randint(560,760);a.mas(rect(x,H-h,w+2,h+20),poly((x,H-h+1),(x+w/2,H-h-w*.75),(x+w+2,H-h+1)));x+=w
    P={};cx,cy,R=930,560,1 # Atomium
    v=[(0,-250),(-165,-150),(165,-150),(0,-60),(0,0+10),(-165,55),(165,55),(0,150),(0,-0)]
    v=[(0,-240),(-170,-140),(170,-140),(0,-50),(-170,50),(170,50),(0,140),(0,240)]
    ed=[(0,1),(0,2),(1,3),(2,3),(1,4),(2,5),(3,7),(4,6),(5,6),(4,7),(5,7),(0,6)]
    a.mas(''.join(line(cx+v[i][0],cy+v[i][1],cx+v[j][0],cy+v[j][1],13) for i,j in ed),''.join(circ(cx+x,cy+y,46) for x,y in v),rect(cx-9,cy+240,18,300),line(cx-150,cy+80,cx-190,1200,10),line(cx+150,cy+80,cx+190,1200,10))
    a.tinta('#D3EEFD',''.join(circ(cx+x-14,cy+y-14,13) for x,y in v));L=[a]
    b=Capa(C[1]);m=430 # Ayuntamiento
    b.mas(rect(m-330,1080,660,700),poly((m-345,1084),(m-300,960),(m+300,960),(m+345,1084)),rect(m-70,640,140,500),rect(m-82,820,164,16),rect(m-82,632,164,18))
    b.mas(rect(m-50,520,100,130),rect(m-60,512,120,14),poly((m-46,516),(m-14,330),(m+14,330),(m+46,516)),poly((m-13,340),(m,140),(m+13,340)),circ(m,138,9))
    for s in(-1,1):
        for y,o in((632,72),(512,52)): b.mas(poly((m+s*o-11,y+4),(m+s*o,y-96),(m+s*o+11,y+4)))
        b.mas(rect(m+s*320-14,940,28,150),poly((m+s*320-18,942),(m+s*320,840),(m+s*320+18,942)))
    b.hueco(''.join(ogiva(m-54+i*39,665,28,140) for i in range(3)),''.join(ogiva(m-54+i*39,850,28,190) for i in range(3)),''.join(ogiva(m-38+i*29,540,20,95) for i in range(3)),''.join(ogiva(m-316+i*49.5,1110,30,130) for i in range(13)),''.join(rect(m-280+i*62,995,18,34) for i in range(10)))
    L.append(b)
    c=Capa(C[2]) # casas gremiales
    def casa(x,w,h,t,n):
        y=H-h;c.mas(rect(x,y,w,h+20))
        if t==0:
            k=5
            for i in range(k): c.mas(rect(x+w*.1*i,y-38*(i+1)+2,w-w*.2*i,40))
            c.mas(rect(x+w/2-5,y-38*k-44,10,50))
            top=y-150
        elif t==1: c.mas(path(f'M{x} {y+2}Q{x+w*.06} {y-70} {x+w*.24} {y-78}Q{x+w*.2} {y-150} {x+w*.36} {y-160}Q{x+w*.38} {y-206} {x+w/2} {y-214}Q{x+w*.62} {y-206} {x+w*.64} {y-160}Q{x+w*.8} {y-150} {x+w*.76} {y-78}Q{x+w*.94} {y-70} {x+w} {y+2}Z'),circ(x+w/2,y-228,13));top=y-110
        else: c.mas(poly((x-6,y+2),(x+w/2,y-170),(x+w+6,y+2)),rect(x+w*.7,y-150,18,90));top=y-80
        c.hueco(circ(x+w/2,top+18,w*.09)) if t==1 else c.hueco(arco(x+w/2-w*.08,top,w*.16,54))
        g=(w-24)/n
        for r,(yy,hh) in enumerate(((26,86),(146,86),(266,86),(386,80))): c.hueco(''.join((arco if r==0 else rect)(x+12+i*g+g*.16,y+yy,g*.68,hh) for i in range(n)))
        c.tinta('#2C84D6',''.join(rect(x-3,y+yy,w+6,9) for yy in(124,244,364)))
    for x,w,h,t,n in((-30,170,700,0,3),(142,150,770,1,3),(294,180,690,0,4),(476,150,740,2,3),(628,170,800,1,3),(800,150,700,0,3),(952,160,760,2,3),(1114,130,710,1,3)): casa(x,w,h,t,n)
    L.append(c)
    d=Capa(C[3]).mas(path(f'M-20 {H+20}V1500Q600 1330 1220 1500V{H+20}Z')).hueco(path('M330 1740V1660A270 190 0 0 1 870 1660V1740Z'))
    q=lambda x:1500-128*(1-((x-600)/620)**2)*1.0+ 42*(1-((x-600)/620)**2)
    for x in range(-10,1221,38): d.mas(rect(x,q(x)-54,8,62))
    d.mas(curva('M'+' L'.join(f'{x} {q(x)-54:.0f}' for x in range(-20,1221,20)),11))
    for x in(110,600,1090): y=q(x);d.mas(rect(x-6,y-240,12,240),poly((x-26,y-240),(x+26,y-240),(x+18,y-300),(x-18,y-300)),poly((x-26,y-298),(x,y-334),(x+26,y-298)),rect(x-16,y-60,32,60)).hueco(poly((x-15,y-248),(x+15,y-248),(x+10,y-290),(x-10,y-290)))
    L.append(d);L.append(Capa(C[4]).mas(olas(1590,20,200,0)));L.append(Capa(C[5]).mas(olas(1640,18,170,60)));return L
DEF='''<filter id="p" x="-10%" y="-10%" width="120%" height="125%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency=".035 .05" numOctaves="4" seed="7" result="n"/><feDiffuseLighting in="n" surfaceScale="1.15" lighting-color="#fff" result="l"><feDistantLight azimuth="60" elevation="58"/></feDiffuseLighting>
<feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1="1.12" k2=".05" k3="0" k4="0" result="g"/><feComposite in="g" in2="SourceAlpha" operator="in" result="papel"/>
<feOffset in="SourceAlpha" dy="3.2" dx="-1" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="b"/><feFlood flood-color="#fff" flood-opacity=".5"/><feComposite in2="b" operator="in" result="canto"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="15" result="s1"/><feOffset in="s1" dx="7" dy="17" result="s1"/><feFlood flood-color="#04195c" flood-opacity=".5"/><feComposite in2="s1" operator="in" result="S1"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="3" result="s2"/><feOffset in="s2" dx="2" dy="4" result="s2"/><feFlood flood-color="#04195c" flood-opacity=".42"/><feComposite in2="s2" operator="in" result="S2"/>
<feMerge><feMergeNode in="S1"/><feMergeNode in="S2"/><feMergeNode in="papel"/><feMergeNode in="canto"/></feMerge></filter>'''
def svg(c,w=W,h=H,i=0): return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><defs>{DEF}<mask id="m" maskUnits="userSpaceOnUse" x="-100" y="-100" width="{w+200}" height="{h+200}"><rect x="-100" y="-100" width="{w+200}" height="{h+200}" fill="#fff"/><g fill="#000" color="#000">{c.h}</g></mask></defs><g filter="url(#p)"><g mask="url(#m)"><g fill="{c.c}" color="{c.c}">{c.a}</g>{c.x}</g></g></svg>'
CIU=dict(ny=ny,roma=roma,seul=seul,chamonix=chamonix,belgica=belgica)

import re
NOC=dict(zip([c.upper() for c in C],['#3557BE','#2747AE','#1C3A9E','#13308E','#0D267C','#081A60','#06134A']))
NOC.update({'#FFFFFF':'#C4D6FA','#EAF7FF':'#B4C9F6','#C9EAFD':'#6C8BDD','#DDF2FE':'#8FA9EA','#D3EEFD':'#9DB6F0','#0C5BCB':'#0B2475','#0B57C6':'#0B2475','#2E88DB':'#152F8C','#2C84D6':'#152F8C'})
def svgn(c,city,i):
    tr=lambda t:re.sub(r'#[0-9A-Fa-f]{6}',lambda m:NOC.get(m.group().upper(),m.group()),t)
    k=Capa(NOC.get(c.c.upper(),c.c));k.a,k.h,k.x=c.a,c.h,tr(c.x)
    rd=random.Random(i+7);L=''
    if (city,i) not in(('ny',3),('roma',4)):
        for e in re.findall(r'<[^>]+/>',c.h):
            if 'M330 1740' in e or 'height="9.0"' in e: continue
            p=.95 if city=='roma' else .85 if city=='seul' and i==3 else .62
            if rd.random()<p: L+=e.replace('/>',f' fill="{rd.choice(["#FFFFFF","#D6F3FF","#8FDDFF","#8FDDFF","#35C3FF"])}"/>')
    luz=f'<filter id="gl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter><g opacity=".92">{L}</g><g filter="url(#gl)" opacity=".55">{L}</g></svg>'
    return svg(k)[:-6]+luz
