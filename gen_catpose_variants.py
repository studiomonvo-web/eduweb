import numpy as np, os, glob
from PIL import Image
R=r'C:\Users\rahmi\Downloads\eduweb\assets\spr'
BASES=['idle','jalan_kanan','lari_kanan','lompat','mikir','hore','gagal','berhasil','tidur','makan','minum','joget']
def coat(arr,name):
    a=arr.astype(np.float32); r,g,b,al=a[...,0],a[...,1],a[...,2],a[...,3]
    lum=0.299*r+0.587*g+0.114*b
    sat=(a[...,:3].max(-1)-a[...,:3].min(-1))
    warm=(r>g+8)&(g>b)&(sat>18)&(al>10)
    out=a.copy()
    if name=='abu':
        t=lum*0.92; out[...,0]=np.where(warm,t*1.02,out[...,0]); out[...,1]=np.where(warm,t,out[...,1]); out[...,2]=np.where(warm,t*0.98,out[...,2])
    elif name=='hitam':
        f=np.where(lum>200,0.55,0.34); out[...,:3]=np.where(warm[...,None], a[...,:3]*f[...,None]*np.array([1.05,0.9,0.8],np.float32), out[...,:3])
    elif name=='krem':
        out[...,0]=np.where(warm, np.clip(r*0.75+lum*0.45,0,255), out[...,0]); out[...,1]=np.where(warm, np.clip(g*0.82+lum*0.38,0,255), out[...,1]); out[...,2]=np.where(warm, np.clip(b*0.9+lum*0.3,0,255), out[...,2])
    elif name=='coklat':
        out[...,0]=np.where(warm, np.clip(r*1.02,0,255), out[...,0]); out[...,1]=np.where(warm, g*0.62, out[...,1]); out[...,2]=np.where(warm, b*0.45, out[...,2])
    elif name=='belang':
        h,w=r.shape; yy,xx=np.mgrid[0:h,0:w]
        blob=np.sin(xx*0.011+2.0)*np.cos(yy*0.009-1.0)+np.sin((xx+yy)*0.006)
        m1=warm&(blob>0.55); m2=warm&(blob<-0.65)
        out[...,0]=np.where(m1,235,out[...,0]); out[...,1]=np.where(m1,222,out[...,1]); out[...,2]=np.where(m1,205,out[...,2])
        out[...,0]=np.where(m2,70,out[...,0]); out[...,1]=np.where(m2,52,out[...,1]); out[...,2]=np.where(m2,44,out[...,2])
    return np.clip(out,0,255).astype(np.uint8)
total=0
for base in BASES:
    fs=sorted(glob.glob(os.path.join(R,base,'*.png')))
    for coatname in ['abu','hitam','krem','coklat','belang']:
        dst=os.path.join(R,f'{base}__{coatname}'); os.makedirs(dst,exist_ok=True)
        for f in fs:
            im=Image.open(f).convert('RGBA')
            small=im.resize((512,512),Image.LANCZOS)
            out=coat(np.asarray(small),coatname)
            Image.fromarray(out).save(os.path.join(dst,os.path.basename(f)),optimize=True)
            total+=1
print('generated',total)
