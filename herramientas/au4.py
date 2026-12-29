import json
src=open('au.py').read();exec(src[:src.index("SEG=dict")].split("R='/tmp")[0]);import numpy as np,subprocess,glob,os
SR=32000;rng=np.random.default_rng(2);exec(src[src.index("def filt"):src.index("SEG=dict")])
V=json.load(open('voz.json'));x3=load('c3.mp3')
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

C={'tokio':(0,2.55,"Aquí el tren siempre llega a tiempo.",[.16,.48,.64,1.04,1.6,1.9,2.0]),'paris':(3.2,6.2,"El barco no lleva prisa. Usted tampoco.",[3.28,3.44,3.92,4.08,4.32,5.2,5.6]),'londres':(6.8,9.8,"Siga al autobús rojo, él conoce el camino.",[6.96,7.2,7.36,7.76,8.48,8.76,9.12,9.32]),'madrid':(10.45,12.55,"Aquí la noche empieza tarde.",[10.56,11.04,11.2,11.52,12.0]),'cdmx':(13.05,15.6,"Siga al vocho, él sabe dónde hay café.",[13.2,13.4,13.52,14.24,14.48,14.76,15,15.12]),'lisboa':(16.1,18.55,"Suba en tranvía, y baje caminando.",[16.24,16.48,16.64,17.44,17.56,17.84]),'italia':(19.05,21.0,"En moto, todo queda cerca.",[19.26,19.4,20.06,20.28,20.48]),'nyc':(21.44,24.15,"Esta ciudad no duerme. Por algo será.",[21.52,21.84,22.32,22.48,23.28,23.44,23.76]),'japon':(24.68,26.98,"Pida un deseo, y suelte su farol.",[24.79,25,25.08,25.84,26,26.4,26.56]),'chamonix':(27.45,30.15,"Se sube en teleférico, y se baja en esquís.",[27.66,27.76,27.96,28.08,28.94,29.04,29.2,29.48,29.6]),'belgica':(30.6,33.12,"En bicicleta, se llega con más hambre.",[30.78,30.88,31.66,31.76,32.2,32.36,32.6])}
for k,v in C.items(): pon(k+'-calle',x3,*v)
pon('mesa',x3,33.57,36.72,"Su mesa ya está lista. Disfrute su café.",[33.84,34.12,34.4,34.6,34.8,35.52,36.08,36.24])
json.dump(V,open('voz.json','w'),ensure_ascii=False,separators=(',',':'));print({k:v[0] for k,v in V.items() if 'calle' in k or k=='mesa'})
