import numpy as np, cv2
W,H=1920,1080; rng=np.random.default_rng(11)
def nz(f,fy=None):
    fy=fy or f; g=rng.random((int(H/fy)+3,int(W/f)+3)).astype(np.float32); return cv2.resize(g,(W,H),interpolation=cv2.INTER_CUBIC)
fb=.45*nz(420)+.25*nz(170)+.15*nz(70)+.09*nz(26)+.06*nz(9)
h=.36*(fb-.5)+.014*(nz(7)-.5)+.008*(nz(3)-.5)
# Schichtkanten
lay=.5*nz(700)+.35*nz(230)+.15*nz(60); k=lay*5; fr=k-np.floor(k); h+=.05*(np.floor(k)/5+np.clip((fr-.93)/.07,0,1)/5)
# Risse
c1=np.abs(.6*nz(380)+.3*nz(120)+.1*nz(30)-.5); crack=np.exp(-(c1/.0035)**2); h-=.025*crack
z=np.load('z.npy'); m=np.load('mk.npy')
def put(cx,cy,ht,rot,depth,cut=0,tone=1):
    global h,tint
    s=ht/z.shape[0]; M=cv2.getRotationMatrix2D((z.shape[1]/2,z.shape[0]/2),rot,s); M[0,2]+=cx-z.shape[1]/2; M[1,2]+=cy-z.shape[0]/2
    zz=cv2.warpAffine(cv2.GaussianBlur(z,(0,0),.5/s),M,(W,H)); mm=cv2.warpAffine(m,M,(W,H))
    er=.5*nz(150)+.3*nz(50)+.2*nz(14); keep=np.clip((er-cut)/.05,0,1); mm=mm*keep
    halo=cv2.GaussianBlur(mm,(0,0),ht*.018)
    h=h*(1-.75*mm)-.10*(halo-mm*.0)*(1-mm)+mm*(zz*depth-.02); tint=np.maximum(tint,mm*tone)
tint=np.zeros((H,W),np.float32)
put(1300,560,860,-24,.66,.10)
put(690,905,210,60,.42,.30,.8); put(1770,930,170,130,.40,.30,.8)
yy,xx=np.mgrid[0:H,0:W]
for x,y,r in [(860,250,30),(905,300,22),(1735,180,34),(1800,470,24),(520,640,20),(780,700,26),(1010,985,22),(250,930,24)]:
    d=np.hypot(xx-x,yy-y)/r; a=np.clip((1-d)*8,0,1); h=h*(1-a*.6)+a*(.055+.02*np.cos(d*16)-.07*(d<.25)); tint=np.maximum(tint,a*.6)
S=230; gx=cv2.Sobel(h.astype(np.float32),cv2.CV_32F,1,0)/8*S; gy=cv2.Sobel(h.astype(np.float32),cv2.CV_32F,0,1)/8*S
N=np.dstack([-gx,-gy,np.ones_like(gx)]); N/=np.linalg.norm(N,axis=2,keepdims=True); L=np.array([-.62,-.55,.56]);L/=np.linalg.norm(L); d=np.clip(N@L,0,1)
ao=np.clip(1-(cv2.GaussianBlur(h.astype(np.float32),(0,0),14)-h)*3.2,.45,1.15)
st=np.array([.76,.73,.68])*(.80+.40*fb[...,None])*(1-.12*crack[...,None]); fo=np.array([.50,.37,.26])*(.85+.3*fb[...,None])
col=st*(1-tint[...,None])+fo*tint[...,None]
c=col*ao[...,None]*(np.array([.36,.39,.45])+1.10*d[...,None]*np.array([1,.96,.90]))
g=np.clip(1.06-.62*np.clip((900-xx)/900,0,1)**1.2,0,1)[...,None]; c=c*g
cv2.imwrite('rock.png',(np.clip(c[...,::-1],0,1)**.92*255).astype(np.uint8))
