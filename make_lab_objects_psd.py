"""Objek lab kaca pembesar: PSD berlapis (psdwrite.py) + PNG untuk game."""
import numpy as np, os
from PIL import Image, ImageDraw, ImageFilter
from psdwrite import write_psd
rng=np.random.default_rng(7); W,H=640,240; OUT='public/assets/lab_lup'; os.makedirs(OUT,exist_ok=True); os.makedirs('assets/psd',exist_ok=True)
def noise(s): 
    a=rng.random((H//s+1,W//s+1))*255
    return np.array(Image.fromarray(a.astype('uint8')).resize((W,H),Image.BICUBIC),float)/255-.5
def layer(): return Image.new('RGBA',(W,H),(0,0,0,0))
def textured(pts,col,amp):
    m=Image.new('L',(W,H),0); ImageDraw.Draw(m).polygon(pts,fill=255)
    t=noise(1)*amp+noise(6)*amp+noise(40)*amp*1.4+np.linspace(10,-18,H)[:,None]
    a=np.clip(np.array(col,float)+t[...,None],0,255).astype('uint8')
    return Image.fromarray(np.dstack([a,np.array(m)]),'RGBA'),m
def shadow(m):
    s=layer(); s.paste((60,40,20,95),(8,12),m); return s.filter(ImageFilter.GaussianBlur(7))
def save(name,layers):
    comp=layer()
    for _,im in layers: comp.alpha_composite(im)
    write_psd(f'assets/psd/{name}.psd',(W,H),[dict(type='layer',name=n,visible=True,image=im,left=0,top=0) for n,im in layers],comp)
    comp.save(f'{OUT}/{name}.png')
def paper(name,col,line):
    j=lambda:int(rng.integers(-4,5))
    pts=[(x+j(),40+j()) for x in range(60,581,40)]+[(x+j(),200+j()) for x in range(580,59,-40)]
    base,m=textured(pts,col,26); f=layer(); d=ImageDraw.Draw(f)
    for y in range(68,190,24): d.line([(72,y),(568,y+j()//2)],fill=line,width=2)
    d.polygon([(540,40),(582,82),(540,80)],fill=tuple(max(0,c-25) for c in col)+(255,))
    save(name,[('bayangan',shadow(m)),('kertas',base),('garis dan lipatan',f)])
paper('kertas_hitam',(48,45,54),(92,88,100,150)); paper('kertas_putih',(244,240,229),(120,160,200,120))
t=np.linspace(0,1,40); half=np.sin(np.pi*t)**.8*(1-t*.25)*88; x=80+t*470
pts=[(a,120-b+rng.integers(-5,6)) for a,b in zip(x,half)]+[(a,120+b+rng.integers(-5,6)) for a,b in zip(x[::-1],half[::-1])]
base,m=textured(pts,(176,122,52),60); v=layer(); d=ImageDraw.Draw(v)
d.line([(30,132),(80,120),(548,118)],fill=(104,66,28,255),width=7)
for i in range(130,500,55):
    for s in (-1,1):
        h=np.sin(np.pi*(i-80)/470)*70
        d.line([(i,120),(i+30,120+s*h*.5),(i+62,120+s*h*.85)],fill=(112,72,30,210),width=3,joint='curve')
for _ in range(45):
    cx,cy,r=rng.integers(130,500),rng.integers(70,170),rng.integers(2,8); d.ellipse([cx-r,cy-r,cx+r,cy+r],fill=(96,56,24,90))
v.putalpha(Image.fromarray(np.minimum(np.array(v.split()[3]),np.maximum(np.array(m),(np.arange(W)<90)*255)).astype('uint8')))
save('daun_kering',[('bayangan',shadow(m)),('daun',base),('tulang daun',v)])
