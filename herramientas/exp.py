import json,os,glob
from arte import CIU
from arte2 import CIU2
CIU.update(CIU2)
from PIL import Image
os.makedirs('viaje',exist_ok=True)
Z={}
for c,f in CIU.items():
    L=f();Z[c]=[z for z,_ in L]
    for i in range(len(L)):
        im=Image.open(f'o/{c}-{i}.png');w=1260 if i<len(L)-1 else 1000
        im=im.resize((w,w*2),Image.LANCZOS)
        if i==0: im.convert('RGB').resize((1000,2000),Image.LANCZOS).save(f'viaje/{c}-{i}.webp',quality=84,method=6)
        else: im.save(f'viaje/{c}-{i}.webp',quality=84,alpha_quality=90,method=6)
for k,n in dict(belgica='belgica',chamonix='chamonix',italia='italia',japon='japon',newyork='nyc').items():
    im=Image.open(f'b/{k}.webp');im.thumbnail((620,760));im.save(f'viaje/bebida-{n}.webp',quality=86,method=6)
print(json.dumps(Z));os.system('du -ch viaje/* | tail -1; ls viaje | wc -l')
