"""Makes the invitation arch taller by repeating a pillar band, joined along the least visible seam."""
from PIL import Image
import numpy as np, cv2
a=cv2.imread('assets-src/art/invite-bg.png').astype(np.float32); h,w=a.shape[:2]; ov=70; best=None
for ext in range(384,409,3):
    for y1 in range(400,760,4):
        y2=y1+ext
        if y2+ov>900: continue
        e=((a[y2:y2+ov]-a[y1:y1+ov])**2).sum(2)
        c=e.copy()
        for x in range(1,w): # cheapest left-to-right path
            p=c[:,x-1]; c[:,x]+=np.minimum(p,np.minimum(np.r_[1e12,p[:-1]],np.r_[p[1:],1e12]))
        s=c[:,-1].min()
        if best is None or s<best[0]: best=(s,ext,y1,c)
s,ext,y1,c=best; y2=y1+ext; print('extend',ext,'from',y1,s)
path=[int(c[:,-1].argmin())]
for x in range(w-2,-1,-1):
    y=path[-1]; lo=max(0,y-1); path.append(lo+int(c[lo:y+2,x].argmin()))
path=path[::-1]
m=np.zeros((ov,w),np.float32)
for x,y in enumerate(path): m[y:,x]=1
m=cv2.GaussianBlur(m,(9,9),0)[...,None]
out=np.vstack([a[:y2],a[y2:y2+ov]*(1-m)+a[y1:y1+ov]*m,a[y1+ov:]]).clip(0,255).astype('uint8'); print(out.shape)
Image.fromarray(out[...,::-1]).save('public/art/invite-tall.webp',quality=82,method=6)
Image.fromarray(out[...,::-1]).save('/private/tmp/claude-501/s/208160885227/scratchpad/tall.png')
