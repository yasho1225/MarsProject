# Traces one 1882 zoetrope strip into 12 to 14 paths. Needs: opencv-python-headless, numpy, pillow, potracer.
# Scans: https://tile.loc.gov/storage-services/master/pnp/ppmsca/44100/{44146,44147,44148,44149}u.tif saved as z44146.tif and so on.
# Paths were then halved in scale and written to src/animals.ts as relative curves.
import cv2,numpy as np,json,sys
from PIL import Image
import potrace
Image.MAX_IMAGE_PIXELS=None
# name,file,(y0,y1) band holding one strip, flip
R=dict(walk=('z44146.tif',200,850,1),steer=('z44146.tif',1000,1480,0),hound=('z44147.tif',1740,2180,0),ox=('z44147.tif',180,740,0),
 gallop=('z44148.tif',120,700,0),deer=('z44148.tif',860,1480,0),leap=('z44149.tif',110,760,0),trot=('z44149.tif',850,1390,0))
name=sys.argv[1]; f,y0,y1,flip=R[name]
im=np.array(Image.open(f).convert('L'))[y0:y1]; im=cv2.GaussianBlur(im,(0,0),1.6)
H,W=im.shape; b=(im<112).astype(np.uint8)
# ground line: longest horizontal component after horizontal opening
hl=cv2.morphologyEx(b,cv2.MORPH_OPEN,np.ones((1,121),np.uint8))
hl[:int(H*.6)]=0
ys=np.full(W,np.nan)
for x in range(W):
    c=np.flatnonzero(hl[:,x])
    if len(c):
        # run thickness must be thin
        g=np.split(c,np.flatnonzero(np.diff(c)>1)+1); g=[r for r in g if len(r)<=16]
        if g: ys[x]=max(g,key=len)[0]
ok=~np.isnan(ys); med=np.nanmedian(ys)
ok&=abs(ys-med)<90
xs=np.arange(W); 
p=np.polyfit(xs[ok],ys[ok],3)
for _ in range(6):
    r=abs(np.polyval(p,xs)-ys); k=ok&(np.nan_to_num(r,nan=99)<8); p=np.polyfit(xs[k],ys[k],5)
line=np.polyval(p,xs)
ln=np.where(k,ys,line); 
import numpy as _n
ln=cv2.blur(ln.reshape(1,-1).astype(np.float32),(41,1))[0]
b2=np.zeros((H+200,W),np.uint8); base=H+160
for x in range(W):
    l=int(round(ln[x])); top=b[:max(l,0),x]; b2[base-len(top):base,x]=top
b2=cv2.morphologyEx(b2,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)))
n,l,s,c=cv2.connectedComponentsWithStats(b2)
big=[i for i in range(1,n) if s[i][4]>18000 and s[i][2]<1500 and s[i][0]>60 and s[i][0]<W-200 and s[i][3]>120]
big.sort(key=lambda i:s[i][0])
print(name,len(big),'line med',med,[tuple(int(v) for v in s[i][:5]) for i in big])
out=[]
for i in big:
    x,y,w,h,a=s[i]; m=np.zeros((base+4,w+120),np.uint8)
    reg=(l[:base,max(0,x-60):x+w+60]==i).astype(np.uint8); m[:base,:reg.shape[1]]=reg
    # fill specks
    inv=1-m; nn,ll,ss,_=cv2.connectedComponentsWithStats(inv)
    for j in range(1,nn):
        if ss[j][4]<150: m[ll==j]=1
    if flip: m=m[:,::-1]
    # torso centre: columns weighted by thick rows (erode legs/tails away)
    core=cv2.erode(m,np.ones((61,61),np.uint8)); cx=np.nonzero(core)[1].mean()
    pl=potrace.Bitmap(m==0).trace(turdsize=60,alphamax=1.1,opttolerance=0.6)
    d=''; q=lambda P:f'{round(P.x-cx)} {round(P.y-base)}'
    for cu in pl:
        d+='M'+q(cu.start_point)
        for sg in cu.segments:
            d+=('L'+q(sg.c)+'L'+q(sg.end_point)) if sg.is_corner else ('C'+q(sg.c1)+' '+q(sg.c2)+' '+q(sg.end_point))
        d+='Z'
    ys_,xs_=np.nonzero(m); out.append(dict(d=d,box=[int(xs_.min()-cx),int(ys_.min()-base),int(xs_.max()-cx),int(ys_.max()-base)]))
json.dump(out,open(f'an_{name}.json','w')); print(name,sum(len(o['d']) for o in out),[o['box'] for o in out])
