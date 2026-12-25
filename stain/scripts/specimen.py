"""Finds every cell in the scikit-image lily micrograph and writes the files the site draws from.
Run in an empty folder with scikit-image, scipy, pooch and Pillow, then copy the results to src/assets/."""
import skimage.data as d, numpy as np
from scipy import ndimage as nd
from skimage import transform, filters, segmentation, measure, morphology
from PIL import Image
l=d.lily().astype('f4')
S=2048
def nm(a,lo,hi):
    x,y=np.percentile(a,[lo,hi]); return np.clip((a-x)/(y-x),0,1)
up=lambda a: transform.resize(a,(S,S),order=3,anti_aliasing=False)
walls=nm(l[...,3],2,99); w0=nm(l[...,0],2,99.3); sheath=nm(l[...,1],5,97)
# local contrast normalise walls
W=up(np.maximum(walls,w0*.9)); bg=nd.gaussian_filter(W,40); W=np.clip(W/(bg*2.6+.12),0,1)
g=nd.gaussian_filter(W,1.6)
loc=filters.threshold_local(g,61,offset=-0.01); wall=g>loc
dist=nd.distance_transform_edt(~wall); dist=nd.gaussian_filter(dist,1.2)
pk=measure.label(morphology.h_maxima(dist,1.0))
lab=segmentation.watershed(g*30-dist*.6,pk)
print(lab.max())
np.savez_compressed('seg.npz',lab=lab.astype('i4'),W=W.astype('f4'),sh=up(sheath).astype('f4'))

import base64
from scipy import ndimage as nd, optimize as op
from PIL import Image
z=np.load('seg.npz');lab=z['lab'];W=z['W'];S=2048
n=lab.max()+1;one=np.ones_like(W);idx=np.arange(1,n)
cy,cx=np.array(nd.center_of_mass(one,lab,idx)).T;cy=np.r_[0,cy];cx=np.r_[0,cx]
sh=np.r_[0,nd.mean(z['sh'],lab,idx)];area=np.r_[0,nd.sum(one,lab,idx)]
rng=np.random.default_rng(3)
# fit the ring through the outermost bright band, one radius per direction
ang=np.arctan2(cy,cx);rad=np.hypot(cx,cy);P=[]
SH=nd.gaussian_filter(z['sh'],5);T=np.linspace(0,np.pi/2,91);r=np.arange(1500,2300)
B=[]
for t in T:
    x=r*np.cos(t);y=r*np.sin(t);v=nd.map_coordinates(SH,[y,x],order=1,cval=0)
    k=np.where(v>.62)[0];B.append(r[k[-1]] if len(k) else np.nan)
B=np.array(B,float);ok=~np.isnan(B);co=np.polyfit(T[ok],B[ok],4)
for _ in range(4):
    e=B-np.polyval(co,T);ok=~np.isnan(B)&(abs(e)<30);co=np.polyfit(T[ok],B[ok],4)
print(np.round(np.polyval(co,T[::10])),ok.sum())
R=rad/np.polyval(co,np.clip(ang,0,np.pi/2))
s=np.clip((sh-.26)/.25,0,1)
bund=(s>.6)&(R<.9)
from scipy.spatial import cKDTree
d,_=cKDTree(np.c_[cx,cy][s>.6]).query(np.c_[cx,cy])
order=np.clip(d/420+rng.random(n)*.18,0,1)
# clean faint debris inside cells
W2=np.clip((W-.16)/.62,0,1)
Image.fromarray((W2*255).astype('u1')).save('walls.webp',quality=58,method=6)
im=np.asarray(lab)[1::2,1::2]
o=np.zeros(im.shape+(3,),'u1');o[...,0]=im&255;o[...,1]=im>>8
Image.fromarray(o).save('ids.webp',lossless=True,method=6,quality=100)
rec=np.zeros((n,8),'u1')
x=np.clip(cx*32,0,65535).astype('u2');y=np.clip(cy*32,0,65535).astype('u2')
rec[:,0]=x>>8;rec[:,1]=x&255;rec[:,2]=y>>8;rec[:,3]=y&255
rec[:,4]=s*255;rec[:,5]=order*255;rec[:,6]=np.clip(R*160,0,255);rec[:,7]=np.clip(np.sqrt(area)*2,0,255)
open('cells.ts','w').write("export const packed = '"+base64.b64encode(rec.tobytes()).decode()+"';\n")
