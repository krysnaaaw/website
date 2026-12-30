# Black Hole
# JIN2 · @jin_22ee · 2026. Free for learning and personal projects. See LICENSE.txt.
# Don't repost it or sell it as your own, and don't use it to train AI models.
# Adapted: frame maths only, pygame window removed.
import numpy as np
TAU=np.pi*2
POOLS=["1il!;:","rtfjcvxz=+","aeoun0{}[]<>","08B$#&%Q"]
CHARS=" .,:~+*^01|/\\-_#()x"+"".join(POOLS)
AT={c:i for i,c in enumerate(CHARS)}
FILL=np.array([[AT[p[k%len(p)]] for k in range(12)] for p in POOLS])
TAG_COLOR=[[190,38,12],[242,78,20],[255,124,34],[255,172,78],[255,222,168],[220,228,255],[130,72,48]]
DEEP,RED,ORANGE,AMBER,HOT,STAR,DUST=range(7)
R0=0.11; TILT=np.radians(17); INC=0.12; R_IN,R_OUT=1.55*R0,5.4*R0; FLASH=7.800222
def smooth(x):
    x=np.clip(x,0.0,1.0); return x*x*(3-2*x)
def grid(cols,rows,aspect):
    rng=np.random.default_rng(7)
    X,Y=np.meshgrid(((np.arange(cols)+.5)/cols-.5)*aspect,(np.arange(rows)+.5)/rows-.5)
    return X,Y,rng.random((rows,cols)),rng.integers(0,12,(rows,cols))
def spin(t):
    s=np.maximum(t-FLASH,0.0); return 0.060222*t+0.28*(s-0.8*(1-np.exp(-s/0.8)))
def ripple(a,b,t):
    return np.sin(a+0.900222*np.sin(b+1.3*t))*.5+np.sin(2.3*a-b+.7*t)*.3+np.sin(4.1*a+1.7*b-1.1*t)*.2
def gas(phi,rho,t,w):
    phase=phi-(rho/R_IN)**-1.5*w; lr=np.log(rho/R0); a=46*lr+.9*np.sin(phase+3*lr)
    streak=.55+.3*np.sin(a)+.15*np.sin(2.3*a+2*phase)+.12*np.sin(3*phase-7*lr+.3*t)
    pulses=0.0
    for ring_r,start,speed in ((1.8,0.0,.95),(2.4,2.1,.8),(3.2,4.2,.65)):
        d=(phi-start-speed*t+np.pi)%TAU-np.pi
        comet=np.where(d>0,np.exp(-(d/.18)**2),np.exp(d/.9))
        pulses=pulses+comet*np.exp(-((lr-np.log(ring_r))/.07)**2)
    return streak+.9*smooth((t-FLASH)/1.0)*pulses,phase,lr
def tangent_letter(dx,dy):
    s=np.degrees(np.arctan2(-dy,dx))%180; out=np.full(s.shape,AT["\\"])
    out[(s<22.5)|(s>=157.5)]=AT["-"]; out[(s>=22.5)&(s<67.5)]=AT["/"]; out[(s>=67.5)&(s<112.5)]=AT["|"]
    return out
def accretion_disk(X,Y,t,w,inc=INC):
    u=X*np.cos(TILT)+Y*np.sin(TILT); v=-X*np.sin(TILT)+Y*np.cos(TILT)
    rho=np.hypot(u,v/inc); phi=np.arctan2(v/inc,u)
    streak,phase,lr=gas(phi,rho,t,w)
    edge=smooth((rho-R_IN)/(.25*R0))*smooth((R_OUT-rho)/(2.2*R0))
    heat=1.5*edge*streak*(R_IN/rho)**1.0
    heat*=1-.25*u/np.maximum(rho,1e-6)
    return heat,u,v,phase,lr
def lensed_halo(r,ang,t,w):
    top=.5-.5*np.sin(ang-TILT); side=np.abs(np.cos(ang-TILT))**10
    out=np.maximum(r-1.1*R0,0)
    band=np.exp(-(out/(.2*R0+.24*R0*top+.45*R0*side))**2)*np.exp(-(np.minimum(r-1.1*R0,0)/(.2*R0))**2)
    rho=(1-side)*(R_IN+np.maximum(r-1.0*R0,0)*2.6)+side*np.maximum(r,R_IN)
    flow,_,_=gas(ang-TILT,rho,t,w)
    return 1.2*band*flow*(.5+.8*top)*(1-.25*np.cos(ang-TILT))
def frame(t,cols,rows,aspect,zoom0=1.0):
    X,Y,rnd,hsh=grid(cols,rows,aspect)
    cam=smooth(smooth((t-FLASH+.3)/2.6))
    zoom,inc=zoom0*(1+.28*cam),INC+.09*cam
    X,Y=X/zoom,(Y+.02*cam)/zoom
    r=np.hypot(X,Y); ang=np.arctan2(Y,X); w=spin(t)
    flash=np.exp(-((t-FLASH)/.22)**2)
    ring_k=smooth((t-.3)/2.2); around=((ang+np.pi/2)%TAU)/TAU
    ring=np.exp(-((r-1.02*R0)/(.045*R0))**2)*smooth((ring_k*1.08-around)/.08)
    disk_on=smooth((t-5.0)/2.8)
    aura_k=smooth((t-2.2)/1.8)*(1-.65*disk_on)
    rings,_,_=gas(ang-TILT,R_IN+np.maximum(r-1.0*R0,0)*2.6,t,w)
    puff=.5+.5*ripple(2*ang,5*r-.45*t,.35*t); puff=puff*(1-disk_on)+rings*disk_on
    reach=.32*R0*(.7+.6*puff)
    aura=aura_k*np.exp(-(np.maximum(r-R0,0)/reach)**1.6)*(.6+.4*puff)
    disk,u,v,phase,lr=accretion_disk(X,Y,t,w,inc)
    span=R0+disk_on*(R_OUT*1.1-R0)
    disk*=smooth((t-5.0)/.8)*smooth((span-np.abs(u))/(.6*R0))*(.55+.45*smooth((t-FLASH+.3)/.4))
    halo=lensed_halo(r,ang,t,w)*smooth((t-5.0)/2.2)
    shock=0.0
    if t>FLASH:
        front=R0+(t-FLASH)*.55
        shock=np.exp(-((r-front)/.02)**2)*np.exp(-(t-FLASH)/.5)*.9
    soft=1-(1-np.clip(aura*.55,0,1))*(1-np.clip(halo,0,1))*(1-np.clip(disk,0,1))
    soft=np.maximum(soft,np.maximum(disk,halo))
    heat=np.maximum.reduce([ring*(.9+.3*smooth((t-5)/2)),soft,np.broadcast_to(shock,r.shape)])
    heat=heat*(1+1.4*flash)
    inside=r<R0*.97; front_side=v>0
    heat=np.where(inside&~front_side,0.0,heat)
    heat=np.where(inside&front_side,np.where(disk>.2,disk,0.0),heat)
    on=heat>.07
    level=np.clip((heat*3.6).astype(int),0,3)
    char=FILL[level,(hsh+(phase*2+lr*6).astype(int))%12]
    is_ring=(ring>aura*.8)&(ring>disk)&(ring>halo)&(ring>.25)
    char=np.where(is_ring,tangent_letter(-np.sin(ang),np.cos(ang)),char)
    char=np.where(on,char,AT[" "])
    tag=np.select([heat<.1,heat<.2,heat<.45,heat<.75],[DEEP,RED,ORANGE,AMBER],HOT)
    lum=np.where(on,np.clip(.42+.85*heat,0,1.3)*(.35+.65*smooth((heat-.07)/.15)),0.0)
    return char.astype(int),lum,tag.astype(int)
