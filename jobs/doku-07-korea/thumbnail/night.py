import json,re,numpy as np,cv2
w=json.load(open('/home/claude/geofy-studio/data/world.json')); st=open('/home/claude/geofy-studio/jobs/doku-07-korea/story.js').read()
C=json.loads(re.search(r'const CITY=(\[\[.*?\]\]);',st).group(1))
N=6200; lo0,lo1,la0,la1=106,144,30,47; my=lambda a:np.log(np.tan(np.pi/4+np.radians(a)/2)); sx=N/np.radians(lo1-lo0); M=int((my(la1)-my(la0))*sx)
xy=lambda lo,la:(np.radians(np.asarray(lo)-lo0)*sx,(my(la1)-my(np.asarray(la)))*sx)
def mask(ids):
    m=np.zeros((M,N),np.uint8)
    for f in w['features']:
        if f['id'] in ids:
            g=f['geometry']; ps=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
            for p in ps: r=np.array(p[0]); X,Y=xy(r[:,0],r[:,1]); cv2.fillPoly(m,[np.stack([X,Y],1).astype(np.int32)],255,cv2.LINE_AA)
    return m
rng=np.random.default_rng(2)
def nz(f): return cv2.resize(rng.random((int(M/f)+3,int(N/f)+3)).astype(np.float32),(N,M),interpolation=cv2.INTER_CUBIC)
K,P,O=mask(['KOR']),mask(['PRK']),mask(['CHN','JPN','RUS']); land=np.maximum(np.maximum(K,P),O)/255.
h=.5*nz(160)+.28*nz(60)+.14*nz(24)+.08*nz(9); gx=cv2.Sobel(h,cv2.CV_32F,1,0); rel=np.clip(.5-gx*9,0,1)
img=np.zeros((M,N,3),np.float32); sea=np.array([.020,.050,.105]); la=np.array([.060,.095,.135]); img[:]=sea; img=img*(1-land[...,None])+(la*(.55+.9*rel[...,None]))*land[...,None]
coast=np.clip(cv2.GaussianBlur(land.astype(np.float32),(0,0),7)-land,0,1); img+=coast[...,None]*np.array([.05,.10,.16])
L=np.zeros((M,N),np.float32); yy,xx=np.mgrid[0:M,0:N]
def add(lo,la_,p,spread,n,m):
    X,Y=xy(lo,la_); r=np.abs(rng.normal(0,1,n))**1.35*spread; t=rng.random(n)*2*np.pi; x=(X+r*np.cos(t)*1.05).astype(int); y=(Y+r*np.sin(t)).astype(int); ok=(x>0)&(x<N)&(y>0)&(y<M); x,y=x[ok],y[ok]; ok=m[y,x]>120; np.add.at(L,(y[ok],x[ok]),p*rng.random(ok.sum())**2.2*3)
for lo,la_,s in C: add(lo,la_,1.0,s*1.15,int(s*s*3.4),K)
for a in C:
    d=sorted(C,key=lambda b:(b[0]-a[0])**2+(b[1]-a[1])**2)[1:4]
    for b in d:
        n=420; t=rng.random(n); j=.05*np.sin(t*9+a[0]*7); lo=a[0]+(b[0]-a[0])*t+j*(b[1]-a[1])+rng.normal(0,.012,n); l2=a[1]+(b[1]-a[1])*t-j*(b[0]-a[0])+rng.normal(0,.012,n); X,Y=xy(lo,l2); X,Y=X.astype(int),Y.astype(int); ok=K[Y,X]>120; np.add.at(L,(Y[ok],X[ok]),.55*rng.random(ok.sum())**2*2)
ys,xs=np.where(K>120); i=rng.integers(0,len(ys),9000); np.add.at(L,(ys[i],xs[i]),.45*rng.random(9000)**3*2)
add(125.75,39.03,1.0,13,700,P)
for lo,la_ in ((125.6,38.75),(127.44,39.15),(129.77,41.78),(124.4,40.08),(127.54,39.83)): add(lo,la_,.35,5,26,P)
for lo,la_,s in ((121.6,38.95,34),(123.43,41.8,48),(120.35,36.1,40),(121.4,31.3,70),(125.32,43.88,40),(126.6,45.75,36),(124.35,40.15,14),(121.4,37.5,22),(118.8,32.05,40),(117.2,39.1,48),(130.4,33.55,38),(131.6,34.0,18),(132.45,34.4,28),(135.5,34.7,60),(136.9,35.15,46),(133.9,34.65,22),(131.9,43.12,16),(130.55,31.6,18),(119.0,36.7,26),(118.1,39.6,24),(129.5,42.9,14)): add(lo,la_,.8,s*1.2,int(s*s*2.2),O)
i0=np.where(O>120); i=rng.integers(0,len(i0[0]),9000); np.add.at(L,(i0[0][i],i0[1][i]),.4*rng.random(9000)**3*2)
b=lambda s,k:cv2.GaussianBlur(L,(0,0),s)*k
core=b(1.4,2.6); g1=b(6,5.2); g2=b(26,15); 
img+=core[...,None]*np.array([1,.90,.66])+g1[...,None]*np.array([1,.72,.36])*.55+g2[...,None]*np.array([.95,.55,.22])*.32
img=1-np.exp(-img*1.25)
# Kamera: Blick aus dem Orbit von Süden nach Norden
W,H=1920,1080; pt=lambda lo,la_:[float(v) for v in xy(lo,la_)]
src=np.float32([pt(119.4,33.5),pt(131.6,33.5),pt(138.6,44.8),pt(115.2,44.8)]); dst=np.float32([[-80,1130],[2290,1130],[1960,215],[330,215]])
T=cv2.getPerspectiveTransform(src,dst); o=cv2.warpPerspective(img.astype(np.float32),T,(W,H),flags=cv2.INTER_AREA,borderValue=(.02,.045,.09))
Y=np.arange(H)[:,None]; X=np.arange(W)[None]; hor=205+((X-1000)/1000.)**2*70; d=Y-hor; a=np.clip(d/3+.5,0,1)[...,None]; haze=np.exp(-np.clip(d,0,None)/75)[...,None]
sky=np.array([.012,.020,.045])+np.exp(-np.clip(-d,0,None)/26)[...,None]*np.array([.20,.46,.72])*.9+np.exp(-np.clip(-d,0,None)/80)[...,None]*np.array([.05,.14,.28])
stars=(rng.random((H,W))>.9994)*rng.random((H,W)); sky=sky+(cv2.GaussianBlur(stars.astype(np.float32),(0,0),.9)*3)[...,None]*(d<-70)[...,None]
o=o*(1-.85*haze)+np.array([.20,.44,.68])*.85*haze; o=o*a+sky*(1-a); cv2.imwrite('bg3.png',(np.clip(o,0,1)[...,::-1]**.86*255).astype(np.uint8))
print(cv2.perspectiveTransform(np.float32([[pt(125.75,39.03),pt(126.98,37.56),pt(127,38.3)]]),T))
