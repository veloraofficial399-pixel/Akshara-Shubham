"""Client round 1 art and story photos. Run after the sources are in assets-src/: python3 scripts/prepare-round1.py"""
from PIL import Image
import os, cv2, numpy as np
S='assets-src/art/'; O='public/art/'; os.makedirs('public/story',exist_ok=True)
def rgba(n): return Image.open(S+n+'.png').convert('RGBA')
def trim(im):
    # drop stray specks around the cut-out
    a=np.array(im); k,l,st,_=cv2.connectedComponentsWithStats((a[...,3]>20).astype('uint8')); keep=[i for i in range(1,k) if st[i,4]>900]
    a[...,3]*=cv2.dilate(np.isin(l,keep).astype('uint8'),np.ones((5,5),'uint8')); im=Image.fromarray(a)
    return im.crop(im.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox())
def save(im,n,w,q=84):
    if im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(O+n+'.webp',quality=q,method=6,alpha_quality=90); print(n,im.size)
save(Image.open(S+'sangeet2-bg.png').convert('RGB'),'sangeet-night',864,80)
save(trim(rgba('sangeet2-couple')),'cocktail-couple',860)
save(trim(rgba('carnival-couple')),'carnival-couple',760)
save(trim(rgba('seal2')),'seal-lotus',420)
for f,names in (('outfits1',['bhog','baarat','varmala']),('outfits2',['sangeet','carnival','gala'])):
    im=rgba(f)
    for i,n in enumerate(names):
        x=[0,470,985,1536]; save(trim(im.crop((x[i],0,x[i+1],1024))),'wear-'+n,420)
# story photos: cropped and resized only
for n,(f,box) in {'1a':(10,(0,100,720,1000)),'1b':(21,(100,60,760,885)),'2a':(16,(150,200,604,768)),'2b':(19,(0,150,918,1297)),
  '3a':(18,(130,330,800,1168)),'3b':(11,(0,60,560,760)),'3c':(14,(60,150,790,1062)),'4a':(15,(200,340,760,1040)),
  '5a':(17,(110,480,640,1142)),'5b':(13,(200,290,700,915))}.items():
    im=Image.open(f'assets-src/photos-story/{f}.png').convert('RGB').crop(box).resize((720,900),Image.LANCZOS); im.save(f'public/story/{n}.webp',quality=82,method=6)
