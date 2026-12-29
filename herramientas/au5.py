import json
src=open('au.py').read();exec(src[:src.index("SEG=dict")].split("R='/tmp")[0]);import numpy as np,subprocess,glob,os
SR=32000;rng=np.random.default_rng(2);exec(src[src.index("def filt"):src.index("SEG=dict")])
V=json.load(open('voz.json'));x4=load('c4.mp3')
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


for n,a,e,t,w in (('hola',0,3.75,"Hola, te habla tu capitán. Qué gusto llevarte.",[.17,.73,.97,1.21,1.37,2.25,2.41,2.78]),('trip',3.82,6.55,"Abrocha tu cinturón, ya despegamos.",[3.93,4.33,4.45,5.29,5.45]),('londres-llega',6.62,8.75,"A tu derecha, el Big Ben.",[6.73,6.81,6.97,7.69,7.85,8.09]),('cdmx-llega',8.86,12.45,"Al frente, el Ángel. Ya estás en casa.",[8.97,9.13,9.85,10.01,10.89,11.17,11.45,11.61]),('belgica-llega',12.53,14.62,"A tu derecha, el Atomium.",[12.64,12.69,12.81,13.53,13.77]),('paris-calle',14.7,17.82,"El barco no lleva prisa. Tú tampoco.",[14.81,14.97,15.37,15.53,15.77,16.65,16.81]),('londres-calle',17.89,21.18,"Sigue al autobús rojo, él conoce el camino.",[18,18.25,18.41,18.81,19.53,19.81,20.17,20.25]),('cdmx-calle',21.25,24.15,"Sigue al vocho, él sabe dónde hay café.",[21.36,21.57,21.69,22.41,22.65,22.93,23.21,23.37]),('lisboa-calle',24.33,27.02,"Sube en tranvía, y baja caminando.",[24.46,24.61,24.73,25.53,25.69,26.01]),('japon-calle',27.09,29.85,"Pide un deseo, y suelta tu farol.",[27.2,27.45,27.57,28.33,28.49,28.89,29.05]),('mesa',29.93,32.95,"Tu mesa ya está lista. Disfruta tu café.",[30.08,30.21,30.49,30.65,30.81,31.61,32.05,32.17])): pon(n,x4,a,e,t,w)
json.dump(V,open('voz.json','w'),ensure_ascii=False,separators=(',',':'))
