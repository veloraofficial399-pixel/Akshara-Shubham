"""Turns assets-src into the web images in public/. Run: python scripts/prepare-art.py"""
from PIL import Image, ImageDraw
import numpy as np, cv2, json, os
S='assets-src/art/'; O='public/art/'; os.makedirs(O,exist_ok=True); meta={}
def save(im,n,w=None,q=84):
    if w and im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(O+n+'.webp',quality=q,method=6,alpha_quality=90); meta[n]=[im.width,im.height]
def rgba(n): return Image.open(S+n+'.png').convert('RGBA')
def trim(im,p=4):
    b=im.getchannel('A').point(lambda v:255 if v>12 else 0).getbbox()
    b=(max(0,b[0]-p),max(0,b[1]-p),min(im.width,b[2]+p),min(im.height,b[3]+p)); return im.crop(b),b
for n in ['hero-bg','opening-bg','invite-bg','sangeet-bg','bhog-bg','carnival-bg','wedding-bg','gala-bg','closing-bg']:
    save(Image.open(S+n+'.png').convert('RGB'),n,q=80)
for n,w in [('envelope',1000),('seal',420),('ganesh',420),('wheel',760),('thali',960),('mukut',760),('phere',900),('gala-couple',800),('toran',1200)]:
    save(trim(rgba(n))[0],n,w)
# swing: the figures plus a mirrored rope piece so the ropes reach the arch
im=rgba('hero-couple'); a=np.array(im); print('swing bbox',trim(im)[1])
ext=im.crop((0,0,864,400)).transpose(Image.FLIP_TOP_BOTTOM)
tall=Image.new('RGBA',(864,1480+400),(0,0,0,0)); tall.paste(ext,(0,0)); tall.paste(im.crop((0,0,864,1480)),(0,400)); save(tall,'swing',864)
def parts(n,names,w):
    im=rgba(n); a=np.array(im); m=(a[...,3]>40).astype('uint8')
    k,l,st,_=cv2.connectedComponentsWithStats(m); big=[i for i in range(1,k) if st[i,4]>6000]; big.sort(key=lambda i:st[i,0]); print(n,[(i,st[i].tolist()) for i in big])
    return im,a,l,big,st
for n in ['baarat','sangeet-couple']: parts(n,None,None)
o=rgba('objects')
for n,(x0,x1) in {'gramophone':(0,520),'letterbox':(520,960),'map':(960,1536)}.items():
    save(trim(o.crop((x0,0,x1,1024)))[0],n,460)
P='assets-src/photos/'
for i,(f,box) in enumerate([('4.png',(0,80,1036,1375)),('2.png',(250,0,1040,988)),('3.png',(230,170,946,1065))],1):
    p=Image.open(P+f).convert('RGB'); c=p.crop(box); c=c.resize((800,1000),Image.LANCZOS); c.save(f'public/photos/photo-{i}.webp',quality=84,method=6); print(f,p.size,c.size,(box[2]-box[0])/(box[3]-box[1]))
json.dump(meta,open('scripts/sizes.json','w'))
print(meta)
# figures that move on their own
im,a,l,big,st=parts('baarat',None,None)
k3=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7))
for i,n in zip(big,['dhol','horse','dancers']):
    m=cv2.dilate((l==i).astype('uint8'),k3); b=a.copy(); b[...,3]=b[...,3]*m; t,box=trim(Image.fromarray(b)); save(t,n,700); print(n,box)
save(trim(rgba('sangeet-couple'))[0],'sangeet-couple',860)
# carnival foreground: everything except the sky
c=cv2.imread(S+'carnival-bg.png'); hsv=cv2.cvtColor(c,cv2.COLOR_BGR2HSV); B,G,R=[c[...,i].astype(int) for i in range(3)]
sky=((hsv[...,0]>85)&(hsv[...,0]<115)&(B>R+14)).astype('uint8')
cloud=((R>205)&(B>205)&(abs(R-B)<28)).astype('uint8')
poss=(sky|cloud); poss[900:]=0
gc=np.full(c.shape[:2],cv2.GC_PR_BGD,'uint8')
n,lab=cv2.connectedComponents(sky*(np.arange(1536)[:,None]<900).astype('uint8')); main=lab[300,430]
bgm=(lab==main).astype('uint8'); gc[:]=cv2.GC_PR_FGD; gc[bgm>0]=cv2.GC_BGD; gc[:600][(cloud[:600]>0)]=cv2.GC_BGD; gc[:450]=cv2.GC_BGD; gc[1000:]=cv2.GC_FGD
cv2.grabCut(c,gc,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK)
fg=((gc==1)|(gc==3)).astype('uint8'); n,lab,st2,_=cv2.connectedComponentsWithStats(fg); keep=lab[1300,430]; fg=(lab==keep).astype('uint8')
al=cv2.GaussianBlur(fg*255,(3,3),0); out=np.dstack([c[...,::-1],al]); save(Image.fromarray(out.astype('uint8')),'carnival-front',q=80)
json.dump(meta,open('scripts/sizes.json','w'))
