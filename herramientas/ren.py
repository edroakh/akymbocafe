import asyncio,sys,os,glob
from arte import *
from arte2 import CIU2
from color import pinta
CIU.update(CIU2)
from playwright.async_api import async_playwright
from PIL import Image
cs=sys.argv[1:] or list(CIU)
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();q=await b.new_page(viewport={'width':W,'height':H})
        for c in cs:
            for i,(z,s) in enumerate(CIU[c]()):
                await q.set_content('<style>body{margin:0}svg{display:block}</style>'+pinta(svg(s),c,i));await q.screenshot(path=f'o/{c}-{i}.png',omit_background=True)
        await b.close()
asyncio.run(m())
o=Image.new('RGB',(len(cs)*760,820))
for k,c in enumerate(cs):
    n=len(CIU[c]());s=None
    for i in range(n):
        im=Image.open(f'o/{c}-{i}.png').convert('RGBA')
        if i==n-1: a=s.copy();s=Image.alpha_composite(s,im)
        else: s=im if s is None else Image.alpha_composite(s,im)
    for j,x in enumerate((a,s)): o.paste(x.crop((200,636,1200,2800)).convert('RGB').resize((375,811),Image.LANCZOS),(k*760+j*379,0))
o.save('ver.png')
