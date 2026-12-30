import numpy as np, cv2
Hh,Ww=1560,1120
yy,xx=np.mgrid[0:Hh,0:Ww].astype(np.float32)
x=(xx-Ww/2)/(Ww*0.44); y=(yy-40)/(Hh-80)
ax=np.abs(x)
def ell(v): return np.sqrt(np.clip(v,0,1))
hd,te=.27,.78
W=np.where(y<hd, ell(1-((hd-y)/hd)**2), np.where(y<te, .95-(y-hd)/(te-hd)*.25, .70*ell(1-((y-te)/(1-te))**2)))
W=np.where((y<0)|(y>1),0,W)
q=np.clip(ax/np.maximum(W,1e-3),0,1.2)
n=11; s=(y-hd-.055*q**2.2)/(te-hd)*n; fr=s-np.floor(s); th=(y>=hd-.0)&(y<te+.03)&(s>=0)&(s<n)
W2=np.where(th,W*(1.0-.10*np.clip((fr-.55)/.45,0,1)*1.0),W)
ins=ax<W2
z=.42*ell(1-(ax/np.maximum(W2,1e-3))**2)
a=np.where(y<hd,.30+.10*np.clip((hd-y)/hd,0,1), np.where(y<te,.29-(y-hd)/(te-hd)*.10,.19-.12*np.clip((y-te)/(1-te),0,1)))
gl=(y>.035)&(y<.93); a2=np.where(y<hd,a*ell(1-np.clip((.13-y)/.095,0,1)**2),a)
ab=np.where(gl,ell(1-(ax/np.maximum(a2,1e-3))**2),0)*(ax<a2)
z+=.24*ab
seg=np.where(th,np.sin(np.pi*np.clip(fr,0,1))**.45,0); z+=.085*seg*(1-.35*(q>.97))
z-=.05*th*np.exp(-((fr-.62)/.07)**2)*(ax>a)*(q<.9)
# Kopf: Furchen, Augen, Rand
for k,yc in enumerate((.115,.16,.205)): z-=.06*np.exp(-((y-yc-.03*(ax/.3))/.008)**2)*(ax<a2*.95)*(ax>.10)*(y<hd)
z-=.09*np.exp(-((y-.243)/.007)**2)*(q<.93)*(y<hd)
z-=.07*np.exp(-((q-.86)/.025)**2)*(y<hd)
ex=(ax-.50)/.13; ey=(y-.155-.03*(ax-.5)**2*30)/.043; e=np.clip(1-ex**2-ey**2,0,1); z+=.30*np.sqrt(e)
eyem=e>.05
# Schwanzrippen
py=(y>=te); ang=np.arctan2(ax-.0,(y-te)*1.55+.12); z+=.045*np.sin(ang*17)*py*(ax>a)*(q<.92); z+=.05*np.sin((y-te)/(1-te)*np.pi*12)*py*(ax<a)
# Wangenstacheln
sp=np.zeros_like(z)
cx=.90+.12*np.sin(np.clip((y-.12)/.48,0,1)*np.pi*.8); w=.085*(1-np.clip((y-.24)/.36,0,1))*np.clip((y-.10)/.08,0,1)
m=(y>.12)&(y<.60)&(np.abs(ax-cx)<w); sp=np.where(m,.22*ell(1-((ax-cx)/np.maximum(w,1e-3))**2),0)
mask=(ins|m).astype(np.float32); z=np.where(ins,z,0); z=np.where(ins,z,sp)
rng=np.random.default_rng(3)
def nz(f):
    g=rng.random((int(Hh/f)+2,int(Ww/f)+2)).astype(np.float32); return cv2.resize(g,(Ww,Hh),interpolation=cv2.INTER_CUBIC)
no=.5*nz(60)+.3*nz(20)+.2*nz(7); z+=.035*(nz(60)-.5)+.012*(nz(22)-.5)+.003*(nz(6)-.5)
z=cv2.GaussianBlur(z,(0,0),2.0)
S=Ww*.44; gx=cv2.Sobel(z,cv2.CV_32F,1,0,ksize=3)/8*S; gy=cv2.Sobel(z,cv2.CV_32F,0,1,ksize=3)/8*S
N=np.dstack([-gx,-gy,np.ones_like(z)*.85]); N/=np.linalg.norm(N,axis=2,keepdims=True)
L=np.array([-.55,-.62,.56]); L/=np.linalg.norm(L); d=np.clip(N@L,0,1); R=np.array([.7,.3,.45]);R/=np.linalg.norm(R); rim=np.clip(N@R,0,1)**2
Hv=L+np.array([0,0,1]);Hv/=np.linalg.norm(Hv); spc=np.clip(N@Hv,0,1)**42
ao=np.clip(1-(cv2.GaussianBlur(z,(0,0),16)-z)*5.5,.25,1.15)
base=np.array([.98,.60,.24])*(.72+.5*no[...,None]); base=np.where(eyem[...,None],np.array([.24,.13,.10]),base)
c=base*(ao[...,None])*(np.array([.34,.30,.36])+1.25*d[...,None]*np.array([1,.95,.85])+.32*rim[...,None]*np.array([.6,.8,1.]))+  .42*spc[...,None]
al=cv2.GaussianBlur(mask,(0,0),1.3); out=np.dstack([np.clip(c[...,::-1],0,1)**.85*255,al*255]).astype(np.uint8); cv2.imwrite('tri.png',out)
bg=np.full((Hh,Ww,3),(200,140,70),np.uint8).astype(np.float32); A=al[...,None]; cv2.imwrite('tt.png',cv2.resize((out[...,:3]*A+bg*(1-A)).astype(np.uint8),None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA))
np.save('z.npy',z.astype(np.float32)); np.save('mk.npy',al.astype(np.float32))
