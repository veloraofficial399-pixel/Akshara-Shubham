"""Draws the couple's monogram (Devanagari A + Latin S) and places the botanicals. Run: python3 scripts/monogram.py"""
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import numpy as np, os
K=2; W,H=1000,1060
def curve(p,n=60):
    p=np.array(p,float); q=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]); out=[]
    for i in range(1,len(q)-2):
        a,b,c,d=q[i-1:i+3]
        # centripetal Catmull-Rom: no loops or kinks on uneven points
        t0=0; t1=t0+np.hypot(*(b-a)[:2])**.5; t2=t1+np.hypot(*(c-b)[:2])**.5; t3=t2+np.hypot(*(d-c)[:2])**.5
        for t in np.linspace(t1,t2,n,endpoint=False):
            A1=(t1-t)/(t1-t0)*a+(t-t0)/(t1-t0)*b; A2=(t2-t)/(t2-t1)*b+(t-t1)/(t2-t1)*c; A3=(t3-t)/(t3-t2)*c+(t-t2)/(t3-t2)*d
            B1=(t2-t)/(t2-t0)*A1+(t-t0)/(t2-t0)*A2; B2=(t3-t)/(t3-t1)*A2+(t-t1)/(t3-t1)*A3
            out.append((t2-t)/(t2-t1)*B1+(t-t1)/(t2-t1)*B2)
    return np.array(out+[p[-1]])
# every point is x, y, stroke width
STROKES=[
 # upper bowl of the A
 [(424,588,25),(380,586,27),(338,552,24),(328,498,25),(362,446,33),(430,426,40),(497,456,42),(526,522,41),(512,594,34),(466,652,20),(396,692,3)],
 # lower bowl, sweeping left and up into a tendril
 [(482,642,20),(538,694,38),(572,770,50),(556,860,52),(494,930,48),(400,958,42),(300,936,40),(218,866,38),(172,764,36),(172,650,32),(214,536,28),(280,430,26),(330,330,24),(346,250,20),(318,196,15),(268,192,11),(244,234,6),(256,268,3)],
 # leaf on the tendril
 [(252,470,20),(226,440,24),(206,398,18),(190,356,2)],
 # arm and stem of the A
 [(548,712,18),(596,738,22),(640,728,24),(672,694,20)],
 [(668,668,22),(670,740,27),(674,830,18),(680,906,3)],
 # S, whose lower curve closes the loop above the stem
 [(806,206,10),(790,158,16),(736,122,26),(668,126,46),(616,178,62),(616,256,78),(672,332,86),(748,404,82),(808,488,66),(822,574,48),(782,642,34),(706,668,22),(628,640,18),(580,572,20),(584,494,26),(634,438,36),(702,434,36),(752,480,26),(764,530,12)],
 # serif of the S
 [(806,206,10),(808,236,9)],
]
def mask():
    m=Image.new('L',(W*K,H*K),0); d=ImageDraw.Draw(m)
    for s in STROKES:
        c=curve(s)
        for (x,y,w),(x2,y2,w2) in zip(c,c[1:]):
            for t in (0,.34,.67):
                r=max(1,(w+(w2-w)*t)/2)*K; X=(x+(x2-x)*t)*K; Y=(y+(y2-y)*t)*K; d.ellipse((X-r,Y-r,X+r,Y+r),fill=255)
    return m
def letters(main,shade,dark):
    m=mask(); out=Image.new('RGBA',m.size,(0,0,0,0))
    off=ImageChops.offset(m,14*K,12*K); out.paste(Image.new('RGBA',m.size,shade),(0,0),off)
    body=Image.new('RGBA',m.size,main); edge=ImageChops.subtract(m,m.filter(ImageFilter.GaussianBlur(9*K)).point(lambda v:max(0,(v-128)*2)))
    body.paste(Image.new('RGBA',m.size,dark),(0,0),edge.point(lambda v:v//2)); out.paste(body,(0,0),m); return out
def part(x0,x1):
    im=Image.open('assets-src/art/botanicals.png').convert('RGBA').crop((x0,0,x1,1024)); a=im.getchannel('A').point(lambda v:255 if v>20 else 0); return im.crop(a.getbbox())
def place(base,im,x,y,w,rot=0):
    im=im.resize((int(w*K),int(im.height*w*K/im.width)),Image.LANCZOS).rotate(rot,Image.BICUBIC,expand=True); base.alpha_composite(im,(int(x*K),int(y*K)))
if __name__=='__main__':
    out=letters((203,143,160,255),(236,212,219,255),(160,96,116,255))
    palm,pom,bird,crown=part(0,400),part(430,710),part(770,1120),part(1120,1536)
    place(out,palm,62,560,210,-4)
    place(out,pom,330,770,112,-8)
    place(out,crown,716,330,200,12)
    place(out,bird,700,520,190)
    b=out.getbbox(); out=out.crop(b); print(out.size)
    out.resize((760,round(out.height*760/out.width)),Image.LANCZOS).save('public/art/monogram.webp',quality=88,method=6)
    bg=Image.new('RGBA',out.size,(253,247,238,255)); bg.alpha_composite(out); bg.convert('RGB').resize((760,round(out.height*760/out.width))).save('/private/tmp/claude-501/s/208160885227/scratchpad/mono.png')
