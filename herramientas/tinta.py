# prueba: el mismo dibujo de Tokio, en tinta gruesa sobre papel y un solo rojo
import re,asyncio,os,sys
from arte2 import CIU2
from dibb import *
import arte
from arte import svg
from playwright.async_api import async_playwright
PAP='#F3EEE2';INK='#141210';RED='#DD2C26'
def tin(hx,i):
    h=hx[1:];h=''.join(c*2 for c in h) if len(h)==3 else h
    R,G,B=[int(h[k:k+2],16) for k in(0,2,4)];L=(R*.2126+G*.7152+B*.0722)/255
    if B>200 and R<150 and G>150 and G-R>(B-R)*.62: return RED
    if i==6: return RED if L<.6 else PAP
    if i==0: return RED if L>.985 else PAP
    if i==4 and L<.2: return INK
    return PAP
LW=[5,8,4,6,7,7,10]
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();g=await b.new_page(viewport={'width':1400,'height':2800})
        for i,(z,s) in enumerate(CIU2['tokio']()):
            t=svg(s);ms=re.findall(r'<mask.*?</mask>',t,flags=re.S);t=re.sub(r'<mask.*?</mask>','@@M@@',t,flags=re.S)
            t=re.sub(r'#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3}\b',lambda q:tin(q.group(),i),t)
            for q in ms: t=t.replace('@@M@@',q,1)
            for k in range(3):
                f=f'<svg width="0" height="0" style="position:absolute"><filter id="w" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="2" seed="{k*7+3}"/><feDisplacementMap in="SourceGraphic" scale="13" xChannelSelector="R" yChannelSelector="G"/></filter></svg>'
                await g.set_content(f'<style>body{{margin:0}}body>svg:last-child{{display:block;filter:url(#w)}}path,rect,circle,polygon,ellipse,line{{stroke:{INK};stroke-width:{LW[i]}px;stroke-linejoin:round;stroke-linecap:round}}mask *{{stroke:none}}</style>{f}{t}')
                await g.screenshot(path=f'tin/{i}-{k}.png',omit_background=True)
        await b.close()
os.makedirs('tin',exist_ok=True);asyncio.run(m())
from PIL import Image
o=Image.new('RGB',(1400*2,2800),PAP);s=Image.new('RGBA',(1400,2800),PAP)
for i in range(6): s=Image.alpha_composite(s,Image.open(f'tin/{i}-0.png').convert('RGBA'))
o.paste(s.convert('RGB'),(0,0));s=Image.alpha_composite(s,Image.open('tin/6-0.png').convert('RGBA'));o.paste(s.convert('RGB'),(1400,0));o.resize((1000,1000)).save('w.png')
