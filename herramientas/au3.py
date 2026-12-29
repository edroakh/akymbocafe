import json
src=open('au.py').read();exec(src[:src.index("SEG=dict")].split("R='/tmp")[0]);import numpy as np,subprocess,glob,os
SR=32000;rng=np.random.default_rng(2);exec(src[src.index("def filt"):src.index("SEG=dict")])
A={'hola':(0,3.1,"Bienvenidos, viajeros. Les habla su capitán.",[.16,.88,1.84,2.08,2.4,2.56]),'bordo':(3.68,5.65,"Están a bordo de Akymbo Café.",[3.76,4.04,4.12,4.48,4.68,5.12]),'trip':(6.08,8.65,"Tripulación, listos para el despegue.",[6.29,7.2,7.68,7.88,8.04]),'fin':(35.45,36.85,"Disfruten su café.",[35.52,36.05,36.2])}
for k,n,a,e,w in(('tokio','Tokio.',9.33,11.28,10.72),('paris','París.',11.78,13.8,13.12),('londres','Londres.',14.2,16.35,15.6),('madrid','Madrid.',16.68,18.62,18.0),('cdmx','Ciudad de México.',19,21.42,20.24),('lisboa','Lisboa.',21.8,23.8,23.04),('italia','Roma.',24.12,25.98,25.44),('nyc','Nueva York.',26.28,28.4,27.52),('japon','Seúl.',28.71,30.62,30.0),('chamonix','Chamonix.',30.92,32.8,32.16),('belgica','Bélgica.',33.11,35.12,34.35)):
    q=n.split();A[k]=(a,e,'Próxima parada: '+n,[a+.08,a+.42]+[w+i*.3 for i in range(len(q))])
B={'tokio':(0,2.15,"Al fondo, el monte Fuji.",[.1,.34,1.06,1.22,1.62]),'paris':(2.76,4.85,"Al frente, la torre Eiffel.",[2.89,2.98,3.78,3.94,4.26]),'londres':(5.5,7.47,"A su derecha, el Big Ben.",[5.6,5.7,5.9,6.58,6.74,6.98]),'madrid':(8.12,10.08,"Al frente, la Gran Vía.",[8.3,8.42,9.14,9.3,9.62]),'cdmx':(10.77,14.25,"Al frente, el Ángel. Bienvenidos a casa.",[10.97,11.06,11.78,11.94,12.98,13.66,13.78]),'lisboa':(14.99,17.56,"Cuesta arriba, el tranvía veintiocho.",[15.3,15.46,16.1,16.26,16.74]),'italia':(18.21,20.06,"Al frente, el Coliseo.",[18.4,18.5,19.14,19.38]),'nyc':(20.73,22.95,"Al frente, el Empire State.",[20.82,21.02,21.78,21.98,22.42]),'japon':(23.65,26.27,"Abajo, los cerezos ya florecieron.",[23.78,24.58,24.78,25.3,25.46]),'chamonix':(26.9,28.83,"Al fondo, el Mont Blanc.",[27.1,27.22,27.91,28.02,28.26]),'belgica':(29.44,31.7,"A su derecha, el Atomium.",[29.6,29.62,29.78,30.55,30.66])}
V={};x1,x2=load('c1.mp3'),load('c2.mp3')
for f in glob.glob('viaje/[mh]-*.mp3')+glob.glob('viaje/c-*.mp3'): os.remove(f)
# eco corto de cabina
n=int(.16*SR);ir=rng.normal(size=n)*np.exp(-np.arange(n)/(.03*SR));ir=filt(ir,500,3200);ir/=np.sqrt((ir**2).sum())
def pon(name,x,a,e,txt,ws):
    y=x[int(a*SR):int(e*SR)].copy();f=int(.02*SR);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
    pre=.12;y=np.concatenate([np.zeros(int(pre*SR)),y,np.zeros(int(.2*SR))]);y=filt(y,300,3700);y/=np.abs(y).max()
    c=np.sign(y)*np.abs(y)**.72;y=np.tanh(c*1.7)/np.tanh(1.7);y=filt(y,290,3900)
    y=y+.22*np.convolve(y,ir)[:len(y)];y/=np.abs(y).max()
    ns=filt(rng.normal(size=len(y)),600,3800);y+=ns/np.abs(ns).max()*.035
    for q in(int(.012*SR),len(y)-int(.09*SR)):
        k=int(.04*SR);s=filt(rng.normal(size=k*4),800,2600)[:k]*np.exp(-np.arange(k)/(.007*SR));y[q:q+k]+=s/np.abs(s).max()*.26
    g=int(.012*SR);y[:g]*=np.linspace(0,1,g);y[-g:]*=np.linspace(1,0,g);out(f'viaje/c-{name}.mp3',y,'48k')
    T=txt.split();assert len(T)==len(ws),name;V[name]=[round(len(y)/SR,2),[[w,round(max(.02,s-a+pre-.05),2)] for w,s in zip(T,ws)]]
for k,v in A.items(): pon(k,x1,*v)
for k,v in B.items(): pon(k+'-llega',x2,*v)
json.dump(V,open('voz.json','w'),ensure_ascii=False,separators=(',',':'));print({k:v[0] for k,v in V.items()})
