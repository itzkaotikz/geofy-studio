import numpy as np, cv2
z0=np.load('z.npy'); m0=np.load('mk.npy')
def rock(name,seed,W,H,stone,foss,puts,discs,stems=(),dark=.62,rough=1.,amb=(.38,.41,.47)):
    rng=np.random.default_rng(seed)
    def nz(f):
        g=rng.random((int(H/f)+3,int(W/f)+3)).astype(np.float32); return cv2.resize(g,(W,H),interpolation=cv2.INTER_CUBIC)
    fb=.42*nz(430)+.26*nz(170)+.17*nz(66)+.10*nz(28)+.05*nz(11)
    h=(.30*(fb-.5)+.008*(nz(6)-.5)+.005*(nz(3)-.5))*rough
    c1=np.abs(.65*nz(520)+.27*nz(160)+.08*nz(40)-.5); crack=np.exp(-(c1/.0028)**2); h-=.02*crack
    T=np.zeros((H,W),np.float32); yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    for cx,cy,ht,rot,dep,cut,tone in puts:
        s=ht/z0.shape[0]; M=cv2.getRotationMatrix2D((z0.shape[1]/2,z0.shape[0]/2),rot,s); M[0,2]+=cx-z0.shape[1]/2; M[1,2]+=cy-z0.shape[0]/2
        zz=cv2.warpAffine(cv2.GaussianBlur(z0,(0,0),.5/s),M,(W,H)); mm=cv2.warpAffine(m0,M,(W,H)); er=.5*nz(max(20,ht*.2))+.35*nz(max(12,ht*.07))+.15*nz(12); mm=mm*np.clip((er-cut)/.06,0,1)
        halo=cv2.GaussianBlur(mm,(0,0),ht*.02); h=h*(1-.72*mm)-.09*halo*(1-mm)+mm*(zz*dep-.02); T=np.maximum(T,mm*tone)
    for x,y,r in discs:
        d=np.hypot(xx-x,yy-y)/r; a=np.clip((1-d)*9,0,1); h=h*(1-a*.6)+a*(.05+.016*np.cos(d*19)-.06*(d<.24)); T=np.maximum(T,a*.65)
    for x,y,L,an,r in stems:
        u=(xx-x)*np.cos(an)+(yy-y)*np.sin(an); v=-(xx-x)*np.sin(an)+(yy-y)*np.cos(an)+np.sin(u/L*2.4)*r*.8; a=np.clip((1-np.abs(v)/r)*6,0,1)*np.clip((L/2-np.abs(u))/4,0,1)
        h=h*(1-a*.6)+a*(.075*np.sqrt(np.clip(1-(v/r)**2,0,1))+.016*np.cos(u/r*4.6)); T=np.maximum(T,a*.7)
    h=h.astype(np.float32); S=235; gx=cv2.Sobel(h,cv2.CV_32F,1,0)/8*S; gy=cv2.Sobel(h,cv2.CV_32F,0,1)/8*S
    N=np.dstack([-gx,-gy,np.ones_like(gx)]); N/=np.linalg.norm(N,axis=2,keepdims=True); L=np.array([-.60,-.56,.60]);L/=np.linalg.norm(L); d=np.clip(N@L,0,1)
    ao=np.clip(1-(cv2.GaussianBlur(h,(0,0),14)-h)*3.2,.45,1.15); t=T[...,None]
    st=np.array(stone)*(.80+.40*fb[...,None])*(1-.12*crack[...,None]); fo=np.array(foss)*(.86+.28*fb[...,None])
    c=(st*(1-t)+fo*t)*ao[...,None]*(np.array(amb)+1.06*d[...,None]*np.array([1,.96,.90]))
    c=c*np.clip(1.05-dark*np.clip((W*.52-xx)/(W*.52),0,1)**1.1,0,1)[...,None]
    im=(np.clip(c[...,::-1],0,1)**.92*255).astype(np.uint8); cv2.imwrite(name,im); return im
# G: Schiefer, enger Ausschnitt
rock('r1.png',5,1920,1080,(.50,.57,.65),(.72,.56,.40),[(1430,630,1220,-14,.60,-.2,1)],[(960,190,26),(905,880,30),(1015,960,20)],dark=.70)
# H: warmer Kalkstein, viele Funde
rock('r2.png',21,1920,1080,(.88,.79,.64),(.50,.33,.21),[(1180,330,440,-32,.46,.10,1),(1590,700,560,24,.52,.10,1),(1120,850,250,70,.42,.18,.9),(1700,210,230,150,.42,.18,.9)],[(1400,430,30),(1330,560,22),(960,600,26),(1840,430,28),(1330,980,28),(880,140,22)],[(1480,170,260,.5,15),(1010,1010,220,-.4,14)],dark=.60)
# I: Platte vor dem Gipfel
W,H=2400,1500; im=rock('r3s.png',9,W,H,(.74,.72,.68),(.55,.38,.24),[(1560,760,980,68,.60,.07,1)],[(900,560,34),(980,650,26),(2180,1050,34),(2080,420,30),(420,560,28)],[(760,860,300,.3,18)],dark=.42)
src=np.float32([[0,0],[W,0],[W,H],[0,H]]); dst=np.float32([[60,560],[1880,560],[2560,1230],[-640,1230]]); M=cv2.getPerspectiveTransform(src,dst)
p=cv2.warpPerspective(im,M,(1920,1080),flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REFLECT)
rng=np.random.default_rng(4); xs=np.arange(1920); e=np.zeros(1920)
for f,a in ((400,60),(130,24),(46,10),(15,4)): e+=a*(np.interp(xs/f,np.arange(200),rng.random(200))-.5)
edge=640+e; yy=np.arange(1080)[:,None]; a=np.clip((yy-edge[None])/2.5,0,1); hl=np.exp(-((yy-edge[None]-6)/7)**2)*.35
p=np.clip(p*(1+hl[...,None])*(.80+.25*np.clip((yy-edge[None])/300,0,1))[...,None],0,255); cv2.imwrite('r3.png',np.dstack([p,a*255]).astype(np.uint8))
