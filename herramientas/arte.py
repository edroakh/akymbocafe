import math,random
from dibb import rect,path,circ,poly,line,curva,wins,arco,ogiva,techo,pino
W,H=1400,2800
def g(c,*e,o=1): return f'<g fill="{c}" color="{c}"'+(f' opacity="{o}"' if o!=1 else '')+'>'+''.join(e)+'</g>'
def nube(x,y,k): return path(f'M{x} {y}a{40*k} {40*k} 0 0 1 {8*k} {-79*k}a{70*k} {70*k} 0 0 1 {128*k} {-34*k}a{56*k} {56*k} 0 0 1 {96*k} {28*k}a{43*k} {43*k} 0 0 1 {6*k} {85*k}z')
def ola(y,c,a=16,l=140,off=0,h=None):
    d=f'M{-l+off} {H+40}V{y}';x=-l+off
    while x<W+l: d+=f'q{l*.25} {-a} {l*.5} 0t{l*.5} 0';x+=l
    return g(c,path(d+f'V{H+40}Z'))
def tono(x,y,w,h,c,d,f=.62): return g(c,rect(x,y,w,h))+g(d,rect(x+w*f,y,w*(1-f),h))
def luces(x,y,w,h,nx,ny,ww,wh,cs,seed=1,skip=.35):
    rd=random.Random(seed);o={c:'' for c in cs};gx=(w-nx*ww)/(nx+1);gy=(h-ny*wh)/(ny+1)
    for j in range(ny):
        for i in range(nx):
            if rd.random()>skip: o[rd.choice(cs)]+=rect(x+gx+i*(ww+gx),y+gy+j*(wh+gy),ww,wh)
    return ''.join(g(c,s) for c,s in o.items() if s)
def cielo(top,cols,sol,cx=700,cy=1330,est=0,nub=None):
    o=g(top,rect(-20,-20,W+40,H+40))
    for r,c in zip((1500,1180,900,660,460,300),cols): o+=g(c,circ(cx,cy,r))
    if est:
        rd=random.Random(est);s=''
        for _ in range(90):
            x,y,k=rd.uniform(0,W),rd.uniform(60,1500),rd.choice([3,4,5,9]);s+=poly((x,y-k*1.6),(x+k*.36,y-k*.36),(x+k*1.6,y),(x+k*.36,y+k*.36),(x,y+k*1.6),(x-k*.36,y+k*.36),(x-k*1.6,y),(x-k*.36,y-k*.36))
        o+=g('#CFEFFF',s)
    o+=g(sol,circ(cx,cy,168))
    if est: o+=g('#D9EEFF',circ(cx-50,cy-40,34),circ(cx+60,cy+30,22),circ(cx-10,cy+78,16))
    return o
C={}
# ============ NUEVA YORK (noche) ============
def ny():
    N=['#FFFFFF','#BDEBFF','#5FD3FF'];w=2230;L=[]
    L.append((0,cielo('#061A6B',['#08207C','#0A2A92','#0E37AB','#1547C4','#2660DC','#4C8BF0'],'#FFFFFF',cx=560,cy=1090,est=4)))
    rd=random.Random(9);o='';x=-10
    while x<W:
        ww=rd.choice([74,92,110]);h=rd.randint(420,820);c='#2C5FDB';o+=tono(x,w-h,ww,h+80,c,'#2454CC')
        if rd.random()<.45:o+=g(c,rect(x+ww*.2,w-h-32,ww*.6,34))
        if rd.random()<.3:o+=g(c,rect(x+ww*.47,w-h-120,6,120))
        o+=luces(x+6,w-h+14,ww-12,h*.8,4,int(h/44),8,12,['#9FD8FF','#6FB6FF'],int(x)+20,.62);x+=ww
    L.append((.12,o))
    o='';x0=250 # Chrysler
    o+=tono(x0,1540,200,800,'#1D4FD0','#1743B8')+tono(x0+24,1210,152,340,'#1D4FD0','#1743B8')+g('#8FC6FF',path(f'M{x0+30} 1216Q{x0+38} 1010 {x0+100} 880Q{x0+162} 1010 {x0+170} 1216Z'))+g('#5E9DF2',path(f'M{x0+100} 880Q{x0+162} 1010 {x0+170} 1216H{x0+118}Z'))+g('#D5F1FF',poly((x0+93,910),(x0+100,650),(x0+107,910)))
    for k in range(4):
        r=62-k*12;y=1204-k*66;o+=g('#FFFFFF',''.join(poly((x0+100+math.cos(t)*r-9,y-math.sin(t)*r),(x0+100+math.cos(t)*r+9,y-math.sin(t)*r),(x0+100+math.cos(t)*(r+2),y-math.sin(t)*r-24)) for t in [math.pi*f for f in((.12,.31,.5,.69,.88) if k<3 else(.25,.5,.75))]))
    o+=luces(x0+24,1230,152,310,6,9,12,20,N,3,.3)+luces(x0,1560,200,640,8,17,13,20,N,4,.32)
    wt=1010 # One World Trade
    o+=g('#2A63E6',poly((wt,2300),(wt+20,1100),(wt+170,1100),(wt+190,2300)))+g('#1847C6',poly((wt+95,1100),(wt+170,1100),(wt+190,2300)))+g('#4C8BF0',poly((wt+20,1100),(wt+95,1100),(wt,2300)))+g('#D5F1FF',rect(wt+92,850,6,250),rect(wt+84,1060,22,40))
    for X,ww,h,n in((-40,170,700,5),(110,140,560,4),(860,140,760,4),(1230,190,820,6)): o+=tono(X,w-h,ww,h+90,'#1B4AC8','#153EB0')+luces(X,w-h+20,ww,h*.86,n,int(h/52),14,20,N,X+90,.4)
    o+=g('#1B4AC8',rect(900,w-860,8,110),rect(956,w-860,8,110),rect(890,w-900,84,64),poly((884,w-898),(932,w-946),(980,w-898)))
    L.append((.3,o))
    m=680;o='' # Empire State
    for a,b,y,h in((-160,320,1700,700),(-128,256,1500,260),(-96,192,1040,480),(-70,140,950,110),(-46,92,884,80),(-26,52,810,90)): o+=tono(m+a,y,b,h,'#1440B8','#0E329C')
    o+=g('#8FDCFF',poly((m-14,816),(m-5,560),(m+5,560),(m+14,816)))+g('#FFFFFF',circ(m,552,9))
    o+=g('#BDEBFF',rect(m-46,884,92,12),rect(m-70,950,140,12))+g('#FFFFFF',*[rect(m+q,1070,10,430) for q in(-70,-28,14,56)])+g('#5FD3FF',*[rect(m+q,1070,10,430) for q in(-50,-8,34)])
    o+=luces(m-128,1520,256,170,9,5,13,20,N,5,.2)+luces(m-160,1720,320,500,11,13,13,22,N,6,.25)
    for X,ww,h,n in((330,190,640,6),(520,110,420,3),(850,180,560,5),(1040,150,700,5),(1200,220,480,7),(-30,200,460,6),(170,170,560,5)): o+=tono(X,w-h,ww,h+90,'#103AAE','#0C2F94')+luces(X,w-h+18,ww,h*.88,n,int(h/52),15,21,N,X+7,.36)
    L.append((.5,o))
    o=g('#0A2A8C',rect(-20,2170,W+40,200),*[rect(x,2130-(x*37)%60,86,120) for x in range(-10,1400,96)],*[rect(x,2196,10,120) for x in range(0,1400,40)])
    o+=g('#BDEBFF',*[circ(x,2184,5) for x in range(10,1400,54)])
    L.append((.66,o))
    o=ola(2262,'#0B2E9E',10,120)+g('#5FD3FF',*[rect(rd.uniform(0,1380),rd.uniform(2290,2560),rd.uniform(24,90),6,3) for _ in range(46)],o=.75)+g('#FFFFFF',*[rect(rd.uniform(480,880),rd.uniform(2280,2560),rd.uniform(30,110),6,3) for _ in range(22)],o=.8)+ola(2560,'#08237F',14,170,30)+ola(2680,'#061A6B',16,220,0)
    L.append((.85,o))
    P=''.join([ogiva(490,880,420,2140),ogiva(-130,880,420,2140),ogiva(1110,880,420,2140)]) # puente de Brooklyn
    wall=g('#173FBE',rect(-400,700,2200,2200),rect(-400,560,2200,60))+g('#2456DE',rect(-400,620,2200,84),rect(-400,520,2200,44))+g('#1236A6',*[rect(x+(60 if (y//70)%2 else 0),y,104,5) for y in range(760,2800,70) for x in range(-360,1760,130)],*[rect(x+(60 if (y//70)%2 else 0),y,5,70) for y in range(760,2800,70) for x in range(-360,1760,130)])
    edge=g('#7DB4FF',*[path(f'M{x-26} 2900V{880+2140*.75}Q{x-26} {880+2140*.2-20} {x+210} 846Q{x+446} {880+2140*.2-20} {x+446} {880+2140*.75}V2900Z') for x in(490,-130,1110)])
    up=g('#8FC6FF',*[curva(f'M{sx} 540Q{sx+(700-sx)*.3} 200 {sx+(700-sx)*.2} -80',9) for sx in(60,400,1000,1340)])
    L.append(('P',(wall+edge,P,up)));return L
# ============ ROMA (dia) ============
def roma():
    L=[(0,cielo('#1E8BF5',['#3A9CF8','#58AEFA','#79C0FB','#9AD2FD','#BDE4FE','#DDF3FF'],'#FFFFFF',cx=880,cy=1130))]
    o=g('#8CC8FA',path(f'M-20 {H}V1900Q200 1760 420 1830T900 1780T1420 1850V{H}Z'))
    for x,k in((120,1),(1220,1.15)): o+=g('#9ED3FC',rect(x-80*k,1720,160*k,300),path(f'M{x-74*k} 1722a{74*k} {84*k} 0 0 1 {148*k} 0z'),rect(x-12*k,1600,24*k,44*k),rect(x-3,1560,6,44))+g('#7FBFF7',rect(x+20*k,1720,60*k,300),path(f'M{x+10*k} {1722-84*k}a{74*k} {84*k} 0 0 1 {64*k} {84*k}H{x+30*k}z'))
    L.append((.12,o))
    m=470;o=tono(m-400,1880,800,500,'#5FAAF5','#4C99EC') # San Pedro
    o+=g('#D9F0FF',poly((m-190,1884),(m,1790),(m+190,1884)),rect(m-420,1860,840,26))+tono(m-180,1560,360,320,'#6FB6F8','#569FEE')+g('#D9F0FF',rect(m-204,1540,408,28),rect(m-204,1720,408,20))
    o+=g('#8CC8FA',path(f'M{m-176} 1542C{m-176} 1290 {m-86} 1168 {m} 1156C{m+86} 1168 {m+176} 1290 {m+176} 1542Z'))+g('#6FB3F6',path(f'M{m+30} 1160C{m+100} 1190 {m+176} 1300 {m+176} 1542H{m+70}C{m+80} 1360 {m+60} 1240 {m+30} 1160Z'))
    o+=g('#E8F7FF',*[path(f'M{m+t*158-6} 1520Q{m+t*146-5} 1310 {m+t*50-2} 1200L{m+t*50+3} 1200Q{m+t*146+5} 1310 {m+t*158+6} 1520Z') for t in(-.8,-.42,0,.42,.8)])
    o+=tono(m-40,1046,80,120,'#A9D9FD','#8CC8FA')+g('#D9F0FF',rect(m-50,1036,100,16),circ(m,960,15),rect(m-5,880,10,72),rect(m-24,900,48,10))+g('#A9D9FD',path(f'M{m-38} 1040Q{m-30} 984 {m} 968Q{m+30} 984 {m+38} 1040Z'))
    o+=g('#2F7FDE',*[rect(m-162+i*50,1590,24,112) for i in range(7)],*[arco(m-370+i*92,1950,46,150) for i in range(9)],*[rect(m-28+i*22,1064,12,84) for i in range(3)])
    L.append((.28,o))
    x0,x1=340,1360;o=g('#3E93EE',path(f'M{x0} {H}V1730Q{x0+50} 1704 {x0+140} 1694L{x0+176} 1640L{x0+270} 1630L{x0+296} 1500Q{(x0+x1)/2+110} 1436 {x1} 1512V{H}Z'))
    o+=g('#2A7FE0',path(f'M{x0+660} 1462Q{x0+860} 1462 {x1} 1512V{H}H{x0+740}Z'))
    for y in(1716,1916,2116): o+=g('#CBE9FF',path(f'M{x0} {y+20}Q850 {y-18} {x1} {y+20}v16Q850 {y-2} {x0} {y+36}Z'))
    for y,h in((1766,140),(1966,140),(2166,220)):
        for i in range(12):
            t=i/11;x=x0+36+i*((x1-x0-72)/11)-30;yy=y+14*math.cos((t-.5)*3)-14;o+=g('#1559BF',arco(x,yy,60,h))+g('#7FC0FB',path(f'M{x} {yy+h}V{yy+30}A30 30 0 0 1 {x+18} {yy+3}V{yy+h}Z'))
    o+=g('#1559BF',*[rect(x0+340+i*48,1558+8*math.cos((x0+340+i*48-900)/200),20,42) for i in range(14)])
    L.append((.5,o))
    o='' # pinos
    def pr(x,b,h,w):
        r=g('#0C4BB4',path(f'M{x-13} {b}Q{x-6} {b-h*.5} {x-3} {b-h+40}h14Q{x+14} {b-h*.5} {x+17} {b}Z'),curva(f'M{x+2} {b-h*.6}Q{x-w*.2} {b-h*.8} {x-w*.3} {b-h+26}',12),curva(f'M{x+5} {b-h*.53}Q{x+w*.2} {b-h*.78} {x+w*.32} {b-h+30}',12))
        cop=lambda dy,q:path(f'M{x-w*q/2} {b-h+44+dy}a{w*.13*q} {w*.12} 0 0 1 {w*.1*q} {-w*.17}a{w*.18*q} {w*.17} 0 0 1 {w*.27*q} {-w*.12}a{w*.19*q} {w*.16} 0 0 1 {w*.3*q} {w*.05}a{w*.14*q} {w*.13} 0 0 1 {w*.33*q} {w*.21}Q{x} {b-h+76+dy} {x-w*q/2} {b-h+44+dy}z')
        return r+g('#0E57CC',cop(0,1))+g('#2A7FE8',cop(-22,.82))
    o+=g('#1160D8',path(f'M-20 {H}V2300Q300 2210 700 2270T1420 2230V{H}Z'))+pr(150,2420,1080,430)+pr(1290,2420,880,400)+pr(1120,2420,560,260)
    for x,h in((330,330),(392,410),(456,300),(940,300),(1000,240)): o+=g('#0C4BB4',path(f'M{x} {2330-h}Q{x+34} {2330-h*.35} {x+20} 2340H{x-20}Q{x-34} {2330-h*.35} {x} {2330-h}Z'))+g('#1F70DC',path(f'M{x} {2330-h}Q{x-34} {2330-h*.35} {x-20} 2340H{x-4}Z'))
    L.append((.68,o))
    o=g('#0A45C0',path(f'M-20 {H}V2460Q700 2380 1420 2460V{H}Z'))+g('#2B74E6',path('M-20 2436Q700 2356 1420 2436v22Q700 2378 -20 2458Z'))
    o+=g('#06309A',*[path(f'M{x-150} {H+30}V2700A150 130 0 0 1 {x+150} 2700V{H+30}Z') for x in(160,530,900,1270)])
    L.append((.9,o))
    P=path(f'M450 2900V1300A250 250 0 0 1 950 1300V2900Z') # arco del triunfo
    wall=g('#2468DA',rect(-400,560,2200,2400))+g('#3B82EC',rect(-400,500,2200,120),rect(-400,860,2200,40))+g('#CBE9FF',rect(-400,486,2200,22),rect(-400,846,2200,18))
    for x in(60,300,1000,1240): wall+=g('#4F97F5',rect(x,960,100,2000))+g('#1B55BE',rect(x+66,960,34,2000))+g('#CBE9FF',rect(x-16,920,132,44),rect(x-8,964,116,12))+g('#1B55BE',*[rect(x+14+i*22,990,7,1900) for i in range(3)])
    wall+=g('#1B55BE',circ(230,1120,0.1),*[rect(x,640,190,160,8) for x in(-160,90,340,870,1120,1370)])+g('#3B82EC',*[rect(x+14,654,162,132,6) for x in(-160,90,340,870,1120,1370)],rect(590,640,220,160))
    wall+=g('#7FB8FB',path('M414 2900V1300A286 286 0 0 1 986 1300V2900Z'))+g('#CBE9FF',poly((668,980),(732,980),(722,1060),(678,1060)))
    L.append(('P',(wall,P,'')));return L
# ============ SEUL (atardecer azul) ============
def flor(x,y,r,t=0): return ''.join(circ(x+math.cos(t+k*1.2566)*r*.7,y+math.sin(t+k*1.2566)*r*.7,r*.55) for k in range(5))
def ramas(b,seed,n,s,c1='#EAF7FF',c2='#BFE4FF',cc='#FFFFFF'):
    rd=random.Random(seed);A=B=D=''
    for cx,cy in b:
        for _ in range(n):
            x,y,r=cx+rd.gauss(0,s*.55),cy+rd.gauss(0,s*.42),rd.uniform(15,27);t=rd.random()*6
            if rd.random()<.4: B+=flor(x,y,r,t)
            else: A+=flor(x,y,r,t);D+=circ(x,y,r*.2)
    return g(c2,B)+g(c1,A)+g('#5BAEF5',D)
def seul():
    L=[(0,cielo('#0B50D8',['#1560E4','#2272EE','#3A8AF6','#5CA5FA','#8AC4FD','#BCE1FF'],'#FFFFFF',cx=640,cy=1250))]
    L.append((.1,g('#6FB3FA',path(f'M-20 {H}V1780L120 1610L200 1670L360 1410L440 1520L540 1450L700 1650L820 1570L980 1700L1130 1450L1220 1540L1320 1400L1420 1560V{H}Z'))+g('#DDF3FF',path('M360 1410L440 1520L404 1530L372 1496L336 1550L300 1516Z'),path('M1130 1450L1190 1510L1150 1512L1124 1546L1096 1504Z'),path('M1320 1400L1384 1500L1346 1490L1316 1530L1270 1472Z'))))
    o='';x=300 # Lotte
    o+=g('#4C99F5',path(f'M{x-110} 2500Q{x-100} 1500 {x-36} 1000Q{x-20} 920 {x-12} 1000L{x} 1090L{x+12} 1000Q{x+20} 920 {x+36} 1000Q{x+100} 1500 {x+110} 2500Z'))+g('#2F7DE6',path(f'M{x} 1090L{x+12} 1000Q{x+20} 920 {x+36} 1000Q{x+100} 1500 {x+110} 2500H{x+20}Z'))+g('#CBE9FF',*[rect(x-50-(y-1100)*.045,y,100+(y-1100)*.09,7) for y in range(1150,2000,42)])
    rd=random.Random(3)
    for X,w,h in((-30,130,760),(90,110,640),(430,130,600),(550,100,480)): o+=tono(X,2180-h,w,h+300,'#3D8CF0','#2B78E0')+luces(X,2190-h,w,h*.8,4,int(h/50),13,18,['#CBE9FF','#9AD2FD'],X+60,.25)
    m=1010;o+=g('#2B78E0',path(f'M560 {H}Q700 1830 860 1700Q1010 1620 1160 1700Q1300 1790 1440 1930V{H}Z'),)+g('#3D8CF0',*[circ(600+i*62+rd.uniform(-10,10),1900-150*math.sin(i/12*3.14)+rd.uniform(-10,20),58) for i in range(14)])
    o+=g('#EAF7FF',poly((m-26,1690),(m-17,1240),(m+17,1240),(m+26,1690)),rect(m-10,900,20,260),rect(m-4,700,8,220),rect(m-20,960,40,14),rect(m-17,1020,34,14))+g('#BFE4FF',poly((m+4,1240),(m+17,1240),(m+26,1690),(m+6,1690)))+g('#0E4FC4',path(f'M{m-82} 1170H{m+82}L{m+62} 1256H{m-62}Z'),rect(m-94,1130,188,44,12),rect(m-72,1088,144,46,12))+g('#FFFFFF',*[rect(m-84+i*17.4,1142,10,20) for i in range(10)],*[rect(m-62+i*18,1100,10,22) for i in range(7)])+g('#EAF7FF',rect(m-50,1048,100,44,8))
    L.append((.28,o))
    L.append((.42,g('#1D66D8',*[circ(x,2130-60*math.sin(x/190),78) for x in range(-20,1440,74)],rect(-20,2130,W+40,700))+g('#2A76E6',*[circ(x+30,2090-60*math.sin((x+30)/190),44) for x in range(-20,1440,96)])))
    m=700 # palacio
    T=lambda cx,y,w,h,l,c,d: g(d,techo(cx,y+16,w,h,l))+g(c,techo(cx,y,w,h-6,l))
    o=T(m,1560,880,200,58,'#0C3FB8','#7DB8FA')+g('#CBE9FF',rect(m-290,1776,580,118))+g('#0F4FCB',*[rect(m-280+i*64,1792,48,86) for i in range(9)])+T(m,1850,1230,214,68,'#0C3FB8','#7DB8FA')
    o+=g('#0B3AA8',path(f'M{m-246} 1566q-28 -52 6 -66q14 28 30 62z'),path(f'M{m+246} 1566q28 -52 -6 -66q-14 28 -30 62z'))
    o+=g('#2F6FE0',*[curva(f'M{m+t*210} {1590}Q{m+t*280} {1680} {m+t*400} {1738-abs(t)*14}',5) for t in(-.95,-.75,-.55,-.35,-.15,.15,.35,.55,.75,.95)],*[curva(f'M{m+t*310} {1886}Q{m+t*390} {1980} {m+t*570} {2040-abs(t)*16}',5) for t in(-.96,-.82,-.68,-.54,-.4,-.26,-.12,.12,.26,.4,.54,.68,.82,.96)])
    o+=g('#5BA6F8',rect(m-470,2070,940,250))+g('#CBE9FF',*[rect(m-470+i*134,2060,26,262) for i in range(8)])+''.join(g('#EAF7FF',rect(m-432+i*134,2106,82,196))+g('#2F7DE6',*[rect(m-432+i*134+k*20,2106,4,196) for k in range(1,5)],*[rect(m-432+i*134,2106+k*30,82,4) for k in range(1,7)]) for i in range(7))
    o+=g('#0E4FC4',rect(m-470,2062,940,20))+g('#8AC4FD',rect(m-540,2318,1080,44))+g('#6BAFF9',rect(m-620,2362,1240,60),)+g('#4C99F5',rect(m-700,2420,1400,420))+g('#8AC4FD',*[poly((m-120-k*26,2420+k*46),(m+120+k*26,2420+k*46),(m+128+k*26,2440+k*46),(m-128-k*26,2440+k*46)) for k in range(7)])
    L.append((.55,o))
    o=g('#1350C8',curva('M1440 1240Q1250 1330 1160 1500Q1110 1590 1040 1620',26),curva('M1250 1350Q1210 1250 1110 1220',15),curva('M1160 1500Q1180 1620 1130 1700',14),curva('M-40 1400Q100 1470 170 1620Q200 1690 290 1720',24),curva('M110 1540Q190 1510 220 1440',12))
    o+=ramas([(1330,1290),(1220,1390),(1150,1500),(1120,1230),(1060,1620),(1140,1700),(1260,1260),(40,1430),(130,1540),(180,1640),(280,1715),(215,1440)],7,13,86)
    L.append((.92,o))
    P=path('M340 2900V1080H1060V2900Z') # puerta
    wall=g('#0D3FB4',rect(-400,980,2200,2000))+g('#0A3398',rect(-400,980,2200,60))
    for x in(-140,120,1210,1470): wall+=g('#1450CC',rect(x,1100,230 if x>0 else 200,560,8))+g('#0A3398',*[rect(x+20+k*46,1100,8,560) for k in range(5)],*[rect(x,1160+k*70,230,8) for k in range(8)])
    up=g('#2C74EA',rect(250,1000,96,2000),rect(1054,1000,96,2000))+g('#1450CC',rect(316,1000,30,2000),rect(1120,1000,30,2000))+g('#7DB8FA',rect(-400,900,2200,110))+g('#0E4FC4',*[path(f'M{x} 1010v-60a40 40 0 0 1 80 0v60z') for x in range(-380,1800,110)])
    up+=g('#CBE9FF',path('M-400 470Q200 760 700 790Q1200 760 1800 470V560Q1200 850 700 880Q200 850 -400 560Z'))+g('#0B3AA8',path('M-400 -100H1800V480Q1200 770 700 800Q200 770 -400 480Z'))+g('#2F6FE0',*[curva(f'M{700+t*760} -80Q{700+t*820} 400 {700+t*1040} {790-190*abs(t)**1.6}',9) for t in [k/9 for k in range(-9,10)]])
    for x in(470,930): up+=g('#EAF7FF',rect(x-3,1010,6,70))+g('#0B3AA8',rect(x-34,1080,68,14,4),rect(x-34,1206,68,14,4))+g('#FFFFFF',path(f'M{x-46} 1094h92q22 56 0 112h-92q-22 -56 0 -112z'))+g('#8AC4FD',*[rect(x+k,1094,5,112) for k in(-26,-3,20)])+g('#5BAEF5',rect(x-3,1220,6,70))
    L.append(('P',(wall,P,up)));return L
# ============ CHAMONIX (manana helada) ============
def pin2(x,b,h,c='#0E4FC4',d='#0A3FA6',n='#FFFFFF',w=None):
    w=w or h*.5;o=g('#0A3398',rect(x-h*.025,b-h*.1,h*.05,h*.14));A=B=S=''
    for k in range(5):
        t=b-h+k*h*.165;ww=w*(.34+.165*k);y=t+h*.27
        A+=path(f'M{x} {t}Q{x-ww*.18} {y-h*.05} {x-ww/2} {y}Q{x} {y+h*.03} {x+ww/2} {y}Q{x+ww*.18} {y-h*.05} {x} {t}Z');B+=path(f'M{x} {t}Q{x+ww*.18} {y-h*.05} {x+ww/2} {y}Q{x+ww*.25} {y+h*.016} {x} {y+h*.015}Z')
        S+=path(f'M{x} {t}Q{x-ww*.16} {y-h*.07} {x-ww*.4} {y-h*.022}Q{x-ww*.2} {y-h*.05} {x-ww*.1} {y-h*.02}Q{x} {y-h*.08} {x+ww*.12} {y-h*.05}Z')
    return o+g(c,A)+g(d,B)+(g(n,S) if n else '')
def chamonix():
    L=[(0,cielo('#2C97F7',['#4AA7F9','#6AB8FB','#8CCAFC','#ABD9FD','#CBE8FE','#E8F6FF'],'#FFFFFF',cx=1000,cy=960))]
    o=g('#8FC8FA',path(f'M-20 {H}V1500L150 1230L270 1340L420 1010L540 1130L760 640L880 780L950 720L1150 1080L1250 980L1420 1240V{H}Z'))+g('#5FA9F4',path(f'M760 640L880 780L860 980L960 1160L900 1400L1040 1800V{H}H1420V1240L1250 980L1150 1080L950 720L880 780Z'),path('M420 1010L540 1130L520 1300L600 1500L700 1700H420Z'))
    o+=g('#FFFFFF',path('M760 640L880 780L872 900L826 850L790 980L744 880L690 1030L650 960L604 1010L590 1010Z'),path('M420 1010L540 1130L524 1190L470 1140L430 1230L384 1150L344 1180Z'),path('M950 720L1100 990L1040 960L1010 1050L960 930L910 960L880 900V780Z'),path('M1250 980L1340 1112L1290 1096L1258 1160L1210 1070L1176 1056Z'),path('M150 1230L216 1290L170 1300L140 1350L104 1304Z'))
    L.append((.1,o))
    o=g('#4A9AF2',path(f'M-20 {H}V1690L90 1560L170 1650L290 1430L380 1580L520 1760L700 1690L900 1780L1040 1560L1110 1640L1220 1380L1330 1560L1420 1490V{H}Z'))+g('#2F82E6',path(f'M290 1430L380 1580L520 1760L560 2000H340Z'),path(f'M1220 1380L1330 1560L1420 1490V2100H1260Z'))+g('#EAF7FF',path('M290 1430L356 1540L318 1530L292 1590L252 1500Z'),path('M1220 1380L1286 1488L1246 1476L1214 1550L1172 1492Z'),path('M1040 1560L1084 1610L1048 1620L1024 1650L1008 1624Z'))
    o+=g('#D5F1FF',path(f'M-20 {H}V2030Q200 1900 460 1990T1000 1950T1420 1900V{H}Z'))+g('#B4DFFD',path(f'M700 1986Q860 1920 1000 1950T1420 1900V{H}H900Z'))
    rd=random.Random(2);o+=''.join(pin2(i*50-10+rd.uniform(-9,9),2030-46*math.sin(i*50/230)+rd.uniform(-6,20),rd.randint(120,230),'#1F6FE0','#175CC4',None) for i in range(29) if not 8<i<13)
    L.append((.3,o))
    o=g('#FFFFFF',path(f'M-20 {H}V2240Q300 2140 700 2210T1420 2130V{H}Z'))
    def ch(x,b,w,h,c='#1C62DA',d='#144FBC'):
        r=h*.6;s=tono(x-w/2,b-h,w,h+40,c,d)+g(c,poly((x-w/2,b-h+20),(x,b-h-r+24),(x+w/2,b-h+20)))+g('#0E3FA6',rect(x-w*.56,b-h*.4,w*1.12,10),*[rect(x-w*.54+i*w*.0716,b-h*.4,6,44) for i in range(16)])
        s+=g('#E8F9FF',*[rect(x-w*.38+i*w*.28,b-h*.82,w*.18,h*.3,3) for i in range(3)],*[rect(x-w*.38+i*w*.28,b-h*.2,w*.18,h*.22,3) for i in(0,2)],rect(x-w*.09,b-h-r*.34,w*.18,h*.22,3))+g('#5FD3FF',*[rect(x-w*.38+i*w*.28+w*.09,b-h*.82,w*.09,h*.3,3) for i in range(3)])
        s+=g('#0E3FA6',rect(x+w*.2,b-h-r*1.02,w*.11,r*.8),rect(x-w*.06,b-h*.2,w*.12,h*.24))+g('#FFFFFF',poly((x-w*.7,b-h+30),(x,b-h-r-10),(x+w*.7,b-h+30),(x+w*.7,b-h+4),(x,b-h-r-46),(x-w*.7,b-h+4)),rect(x+w*.19,b-h-r*1.06,w*.13,12,5));return s
    m=900;o+=ch(520,2230,250,150)+ch(1130,2200,270,170,'#2A74EA','#1C62DA')
    o+=tono(m-66,1750,132,500,'#CBE9FF','#A3D3FC')+g('#0E3FA6',poly((m-84,1756),(m-50,1670),(m-26,1610),(m-12,1440),(m,1260),(m+12,1440),(m+26,1610),(m+50,1670),(m+84,1756)))+g('#1C62DA',poly((m-84,1756),(m-50,1670),(m-26,1610),(m-12,1440),(m,1260),(m-6,1756)))+g('#0E3FA6',rect(m-4,1196,8,70),rect(m-20,1216,40,8),arco(m-26,1790,52,110))+g('#FFFFFF',circ(m,1960,36))+g('#0E3FA6',rect(m-2,1934,5,28),rect(m-2,1958,20,5),arco(m-20,2110,40,120))
    o+=ch(220,2290,320,200)+ch(760,2330,240,150)+ch(1250,2330,330,210)
    L.append((.52,o))
    o=g('#EAF7FF',path(f'M-20 {H}V2440Q260 2320 640 2420T1420 2350V{H}Z'))+''.join(pin2(x,2470,h) for x,h in((40,560),(170,400),(300,270),(1370,640),(1230,440),(1110,290),(640,200),(560,240)))+g('#FFFFFF',path(f'M-20 {H}V2560Q360 2440 760 2540T1420 2480V{H}Z'))+g('#CBE9FF',path(f'M-20 {H}V2690Q300 2610 700 2680T1420 2640V{H}Z'))
    L.append((.8,o))
    up='';
    for x,h,b in((-240,2300,2900),(120,1900,2940),(330,1250,2980),(1640,2300,2900),(1290,1980,2940),(1080,1200,2980)): up+=pin2(x,b,h,'#0B43B2','#08348F','#FFFFFF',h*.42)
    L.append(('P',(up+g('#FFFFFF',path(f'M-400 3000V2700Q300 2560 700 2700T1800 2640V3000Z')),'','')));return L
# ============ BELGICA (noche azul) ============
def belgica():
    N=['#FFFFFF','#CFF1FF','#5FD3FF'];L=[(0,cielo('#0A2F9E',['#0D39B2','#1246C6','#1B58DA','#2F70EA','#5292F6','#8ABCFD'],'#FFFFFF',cx=470,cy=1130,est=8))]
    rd=random.Random(8);o='';x=-20
    while x<W:
        w=rd.choice([90,110,130]);h=rd.randint(420,620);o+=g('#2F70EA',rect(x,2300-h,w+1,h+200),poly((x,2301-h),(x+w/2,2300-h-w*.8),(x+w+1,2301-h)))+luces(x,2310-h,w,h*.6,3,5,12,22,['#9AD2FD'],int(x)+40,.4);x+=w
    cx,cy=1070,1120;v=[(0,-300),(-210,-175),(210,-175),(0,-62),(-210,62),(210,62),(0,175),(0,300)];ed=[(0,1),(0,2),(1,3),(2,3),(1,4),(2,5),(3,6),(4,6),(5,6),(4,7),(5,7),(0,3),(6,7)]
    o+=g('#5FA6FA',*[line(cx+v[i][0],cy+v[i][1],cx+v[j][0],cy+v[j][1],16) for i,j in ed],rect(cx-12,cy+300,24,700),line(cx-190,cy+90,cx-250,2100,12),line(cx+190,cy+90,cx+250,2100,12))
    o+=g('#BFE2FF',*[circ(cx+a,cy+b,60) for a,b in v])+g('#7DB8FA',*[path(f'M{cx+a+20} {cy+b-56}A60 60 0 0 1 {cx+a-30} {cy+b+52}A76 76 0 0 0 {cx+a+20} {cy+b-56}Z') for a,b in v])+g('#FFFFFF',*[circ(cx+a-20,cy+b-22,13) for a,b in v])
    L.append((.14,o))
    m=430;o=tono(m-400,1800,800,600,'#1C5AE0','#154ACB')+g('#0E3AAE',poly((m-420,1804),(m-360,1640),(m+360,1640),(m+420,1804)))+tono(m-86,1230,172,640,'#2A6BEE','#1C5AE0')+g('#8ABCFD',rect(m-100,1470,200,20),rect(m-100,1222,200,20),rect(m-410,1796,820,14))
    o+=tono(m-62,1080,124,150,'#2A6BEE','#1C5AE0')+g('#8ABCFD',rect(m-72,1070,144,16))+g('#4C8BF6',poly((m-58,1072),(m-18,830),(m+18,830),(m+58,1072)))+g('#2A6BEE',poly((m,830),(m+18,830),(m+58,1072),(m+10,1072)))+g('#CFF1FF',poly((m-16,846),(m,590),(m+16,846)),circ(m,586,11))
    for s in(-1,1):
        for y,q in((1222,90),(1070,64)): o+=g('#8ABCFD',poly((m+s*q-13,y+4),(m+s*q,y-120),(m+s*q+13,y+4)))
        o+=g('#2A6BEE',rect(m+s*386-18,1620,36,190))+g('#4C8BF6',poly((m+s*386-24,1624),(m+s*386,1490),(m+s*386+24,1624)))
    o+=g('#CFF1FF',*[ogiva(m-66+i*49,1262,34,180) for i in range(3)],*[ogiva(m-46+i*36,1100,22,110) for i in range(3)])+g('#FFFFFF',*[ogiva(m-66+i*49,1510,34,250) for i in range(3)])+g('#8FDCFF',*[ogiva(m-384+i*60,1840,36,160) for i in range(13)])+g('#5292F6',*[rect(m-330+i*75,1690,22,44) for i in range(9)])
    L.append((.32,o))
    cs=[('#0F42BE','#0B359F'),('#1C5AE0','#154ACB'),('#0C39AC','#092E92'),('#2766EA','#1C5AE0')];o=''
    def casa(x,w,h,t,n,k):
        c,d=cs[k%4];y=2330-h;s=tono(x,y,w,h+40,c,d);tr='#8ABCFD'
        if t==0: s+=''.join(g(c,rect(x+w*.1*i,y-44*(i+1)+2,w-w*.2*i,46))+g(tr,rect(x+w*.1*i-4,y-44*(i+1)-3,w-w*.2*i+8,8)) for i in range(5))+g(tr,rect(x+w/2-6,y-280,12,56));top=y-170
        elif t==1: s+=g(c,path(f'M{x} {y+2}Q{x+w*.06} {y-80} {x+w*.24} {y-90}Q{x+w*.2} {y-172} {x+w*.36} {y-184}Q{x+w*.38} {y-236} {x+w/2} {y-246}Q{x+w*.62} {y-236} {x+w*.64} {y-184}Q{x+w*.8} {y-172} {x+w*.76} {y-90}Q{x+w*.94} {y-80} {x+w} {y+2}Z'))+g(tr,circ(x+w/2,y-262,15),rect(x+w*.22,y-94,w*.56,9),rect(x+w*.34,y-188,w*.32,9));top=y-120
        else: s+=g(d,poly((x-8,y+2),(x+w/2,y-200),(x+w+8,y+2)))+g(c,poly((x-8,y+2),(x+w/2,y-200),(x+w/2,y+2)))+g(d,rect(x+w*.7,y-180,22,110));top=y-96
        s+=g('#FFFFFF',circ(x+w/2,top+20,w*.09) if t==1 else arco(x+w/2-w*.08,top,w*.16,64));gg=(w-24)/n
        for r,(yy,hh) in enumerate(((30,104),(172,104),(314,104),(456,104))):
            for i in range(n):
                f=(arco if r==0 else rect)(x+12+i*gg+gg*.16,y+yy,gg*.68,hh);q=random.Random(int(x)*7+r*5+i).random()
                s+=g('#0A2F9E' if q<.24 else N[int(q*30)%3],f)+(g(d,rect(x+12+i*gg+gg*.47,y+yy+gg*.3,gg*.06,hh-gg*.3),rect(x+12+i*gg+gg*.16,y+yy+hh*.45,gg*.68,5)))
        return s+g(tr,*[rect(x-3,y+yy,w+6,9) for yy in(146,288,430)])+g('#07247C',rect(x+w*.38,y+h-90,w*.24,130))+g('#CFF1FF',rect(x+6,y+h-120,w-12,14))
    for k,(x,w,h,t,n) in enumerate(((-40,190,760,0,3),(152,170,840,1,3),(324,200,720,0,4),(526,170,790,2,3),(698,190,880,1,3),(890,170,740,0,3),(1062,180,820,2,3),(1244,190,770,1,3))): o+=casa(x,w,h,t,n,k)
    o+=g('#0A2F9E',rect(-20,2330,W+40,90))+g('#2F70EA',rect(-20,2324,W+40,14))
    L.append((.55,o))
    o=ola(2420,'#0D39B2',9,130)+g('#8FDCFF',*[rect(rd.uniform(0,1380),rd.uniform(2440,2640),rd.uniform(20,80),6,3) for _ in range(44)],o=.75)+g('#FFFFFF',*[rect(rd.uniform(0,1380),rd.uniform(2440,2620),rd.uniform(20,60),6,3) for _ in range(20)],o=.8)+ola(2660,'#0A2F9E',12,190,40)
    L.append((.85,o))
    P=''.join(ogiva(x,820,440,2100) for x in(480,-130,1090))
    wall=g('#0E3FB8',rect(-400,-100,2200,3000))+g('#2A6BEE',*[path(f'M{x-34} 2900V{820+2100*.75}Q{x-34} {820+2100*.2-30} {x+220} 776Q{x+474} {820+2100*.2-30} {x+474} {820+2100*.75}V2900Z') for x in(480,-130,1090)])+g('#8ABCFD',rect(-400,560,2200,26),rect(-400,470,2200,14))+g('#0A2F9E',*[ogiva(x,240,56,220) for x in range(-360,1760,90)])
    wall+=''.join(g('#2A6BEE',rect(x-24,600,48,2300))+g('#8ABCFD',rect(x-36,1580,72,26),poly((x-30,600),(x,470),(x+30,600))) for x in(385,1005))+g('#CFF1FF',*[circ(x,680,40) for x in(700,90,1310)])+g('#0E3FB8',*[circ(x+a,680+b,13) for x in(700,90,1310) for a,b in((0,-18),(18,0),(0,18),(-18,0))])
    L.append(('P',(wall,P,'')));return L
CIU=dict(nyc=ny,italia=roma,japon=seul,chamonix=chamonix,belgica=belgica)
def svg(c,esc=1):
    if isinstance(c,tuple): c=f'<mask id="m" maskUnits="userSpaceOnUse" x="-400" y="-200" width="2300" height="3300"><rect x="-400" y="-200" width="2300" height="3300" fill="#fff"/><g fill="#000">{c[1]}</g></mask><g mask="url(#m)">{c[0]}</g>{c[2]}'
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{c}</svg>'
