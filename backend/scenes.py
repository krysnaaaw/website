import os,numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageOps
import eye as E
import black_hole as BH
D=os.path.join(os.path.dirname(__file__),"assets")
CW,CH=5,8
POOL=[".'`,",":;-~","!il+","rcvxz","noaeu","0OQdb","8B#&$","%@WM8"]
TAB=np.array([[ord(p[k%len(p)]) for k in range(12)] for p in POOL],np.uint8)
BHC=np.frombuffer(BH.CHARS.encode(),np.uint8)
RAMP=np.frombuffer(b" .:-=+ocxsX#%&8B@",np.uint8)
STROKE=np.frombuffer(b"-\\|/",np.uint8)
def out(lum,rgb):
    i=(np.clip(lum,0,1)*(len(RAMP)-1)).astype(int)
    return RAMP[i],np.clip(rgb,0,255).astype(np.uint8)
def stars(c,r,t):
    lum=np.zeros((r,c),np.float32); rgb=np.zeros((r,c,3),np.float32)
    n=min(E.NS,c*r//14); z=(E.SD[:n]-t*.004)%1+.06
    x=((E.SX[:n]*.5/z**.35+.5)*c).astype(int); y=((E.SY[:n]*.5/z**.35+.5)*r).astype(int)
    b=E.SB[:n]*(.75+.25*np.sin(t*E.SF[:n]+E.SPH[:n]))
    k=(x>=0)&(x<c)&(y>=0)&(y<r)
    lum[y[k],x[k]]=np.clip(b[k]*.8,.08,.75); rgb[y[k],x[k]]=(E.SCOL[:n]*np.clip(b*1.4,.25,1)[:,None]*255)[k]
    return out(lum,rgb)
def cutout(name,crop=1.0,thresh=234,tone=False):
    im=Image.open(os.path.join(D,name)).convert("RGB"); im=im.crop((0,0,im.width,int(im.height*crop)))
    a=np.asarray(ImageOps.grayscale(im),np.float32)
    m=Image.fromarray(np.where(a>thresh,255,0).astype(np.uint8)).copy(); W,H=m.size
    for p in [(x,y) for x in range(0,W,4) for y in (0,H-1)]+[(x,y) for y in range(0,H,4) for x in (0,W-1)]:
        if m.getpixel(p)==255: ImageDraw.floodfill(m,p,128)
    m=m.point(lambda v:0 if v==128 else 255)
    if tone:
        n=.15+.85*np.clip((a-90)/165,0,1)**1.6; im=Image.fromarray((n*255).astype(np.uint8)).convert("RGB")
    im.putalpha(m); return im.crop(m.getbbox())
HERO=cutout("angel.jpg",.79,234,True)
FALLEN=cutout("fallen.jpg",1.0,240)
CACHE={}
def sample(img,c,r):
    key=(id(img),c,r)
    if key not in CACHE:
        if len(CACHE)>24: CACHE.clear()
        s=min(c*CW/img.width,r*CH/img.height)*.95
        w,h=max(1,int(img.width*s/CW)),max(1,int(img.height*s/CH))
        big=img.resize((w*4,h*4),Image.LANCZOS)
        al=np.asarray(big.getchannel("A"),np.float32)/255
        rgb=np.asarray(big.convert("RGB").filter(ImageFilter.UnsharpMask(3,190,1)),np.float32)/255
        L=rgb@[.3,.59,.11]; gy,gx=np.gradient(L)
        cell=lambda v:v.reshape(h,4,w,4).mean((1,3))
        xx,yy,xy=cell(gx*gx),cell(gy*gy),cell(gx*gy)
        A,Lm,Ed,G=(np.zeros((r,c),np.float32) for _ in range(4)); C=np.zeros((r,c,3),np.float32)
        y,x=(r-h)//2,(c-w)//2; sl=(slice(y,y+h),slice(x,x+w))
        A[sl]=cell(al); Lm[sl]=cell(L); Ed[sl]=np.sqrt(xx+yy)
        G[sl]=(np.degrees(.5*np.arctan2(2*xy,xx-yy))+90)%180; C[sl]=rgb.reshape(h,4,w,4,3).mean((1,3))
        CACHE[key]=(A,Lm,Ed,G,C)
    return CACHE[key]
def draw(img,c,r,t,rim=(150,190,255)):
    A,L,Ed,G,C=sample(img,c,r)
    yy,xx=np.mgrid[0:r,0:c]
    far=np.clip(np.abs(xx/c-.5)*2.4,0,1)**2
    sy=np.clip(np.rint(yy+far*2.2*np.sin(t*1.1-np.abs(xx-c/2)*.05)),0,r-1).astype(int)
    sx=np.clip(np.rint(xx+.8*np.sin(t*.8+yy*.07)*(yy/r)),0,c-1).astype(int)
    A,L,Ed,G,C=A[sy,sx],L[sy,sx],Ed[sy,sx],G[sy,sx],C[sy,sx]
    g=np.random.RandomState(9); h=g.randint(0,12,(r,c)); ph=g.rand(r,c)
    live=(h+int(t*2.5)*(ph>.8))%12
    code=TAB[np.clip((L**.8*8).astype(int),0,7),live]
    code=np.where((Ed>.11)&(ph<.6),STROKE[((G+22.5)//45).astype(int)%4],code)
    inside=A>.3
    sweep=np.exp(-(((xx/c+yy/r)-(t*.22%3))/.09)**2)
    col=(C**.7*.75+.25)*((.62+1.05*L)*(1+.09*np.sin(t*1.4-yy*.09)))[...,None]+sweep[...,None]*np.array([.45,.42,.38])
    edge=inside&~(np.roll(inside,2,1)&np.roll(inside,-2,1)&np.roll(inside,1,0))
    col=np.where(edge[...,None],col*.35+np.array(rim)/255*.85,col)
    code=np.where(inside,code,32).astype(np.uint8); rgb=np.clip(col*255,0,255)
    ys,xs=np.nonzero(edge)
    if len(ys):
        n=min(420,c*r//60); i=g.randint(0,len(ys),n); age=(t*g.uniform(.12,.4,n)+g.rand(n))%1
        px=(xs[i]+age*g.uniform(-14,22,n)+2*np.sin(t*2+i)).astype(int); py=(ys[i]-age*g.uniform(8,34,n)).astype(int)
        k=(px>=0)&(px<c)&(py>=0)&(py<r); k[k]=~inside[py[k],px[k]]
        code[py[k],px[k]]=np.frombuffer(b"*+':.",np.uint8)[(age[k]*5).astype(int)]
        rgb[py[k],px[k]]=np.array(rim)*(1-age[k])[:,None]
    return code,rgb.astype(np.uint8)
def frame_art(c,r,t):
    yy,xx=np.mgrid[0:r,0:c]; fx,fy=xx/c,yy/r
    side=np.stack([fy,(r-1-yy)/r,fx,(c-1-xx)/c]).argmin(0)
    e=np.minimum(np.minimum(xx,c-1-xx),np.minimum(yy*1.6,(r-1-yy)*1.6))
    pp=np.select([side==0,side==1,side==2,side==3],[fx,2+(1-fx),3+(1-fy),1+fy])
    ring=(e<3)|((e>=4)&(e<5)); g=np.random.RandomState(3)
    k=(g.randint(0,12,(r,c))+int(t*3)*(g.rand(r,c)>.88))%12
    code=np.where(e<3,TAB[np.clip((3-e).astype(int)+4,0,7),k],np.where((xx+yy)%2==0,ord('='),ord('-')))
    corner=(np.minimum(xx,c-1-xx)<7)&(np.minimum(yy,r-1-yy)<4)
    code=np.where(corner&(e<5),np.where((xx+yy)%2==0,ord('#'),ord('@')),code); code=np.where(ring,code,32)
    comet=lambda h:np.exp(-(((h-pp)%4)/.35)**2)*(((h-pp)%4)<2)
    cm=np.maximum(comet((t*.18)%4),comet((t*.18+2)%4))
    rgb=np.where(ring[...,None],np.array([95,120,200])*(.45+.25*np.sin(pp*40+t*2))[...,None],0)+cm[...,None]*np.array([160,120,40])*ring[...,None]
    code=np.where(ring&(cm>.5),ord('@'),code)
    inner=e>=6; v=fx*.7+fy*.9
    band=np.exp(-((v-((t*.22)%2.6-.5))/.07)**2)*inner*(g.rand(r,c)>.55)
    code=np.where(band>.3,np.frombuffer(b".:+*",np.uint8)[g.randint(0,4,(r,c))],code); rgb=rgb+band[...,None]*np.array([200,230,255])
    tw=inner&(g.rand(r,c)>.992)&(np.sin(t*3+g.rand(r,c)*20)>.6)
    code=np.where(tw,ord('*'),code); rgb=np.where(tw[...,None],np.array([255,240,200]),rgb)
    ph=(t%5)/1.4
    if ph<1:
        for i in range(14):
            sx,sy=int((-.1+1.2*ph-i*.018)*c),int((-.1+1.2*ph-i*.018)*r)
            if 0<=sx<c and 0<=sy<r and inner[sy,sx]: code[sy,sx]=ord('\\') if i else ord('@'); rgb[sy,sx]=255*(1-i/14)
    return code.astype(np.uint8),np.clip(rgb,0,255).astype(np.uint8)
def hole(c,r,t):
    asp=c*CW/(r*CH)
    ch,lum,tag=BH.frame(t+2,c,r,asp,min(1.5,max(.73*asp,1.1)))
    return BHC[ch],np.clip(np.array(BH.TAG_COLOR)[tag]*lum[...,None]*.8,0,255).astype(np.uint8)
SCENES={"stars":stars,"angel":lambda c,r,t:draw(HERO,c,r,t),"knight":lambda c,r,t:draw(FALLEN,c,r,t,(255,205,120)),"frame":frame_art,"hole":hole}
