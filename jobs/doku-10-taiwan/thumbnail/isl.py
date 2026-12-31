import json,numpy as np,cv2
w=json.load(open('/home/claude/geofy-studio/data/world.json')); S=2200; rng=np.random.default_rng(4)
lo0,lo1,la0,la1=117.6,125.2,20.2,27.4; k=S/(lo1-lo0); ky=k/np.cos(np.radians(23.8)); M=int((la1-la0)*ky)
def nz(f): return cv2.resize(rng.random((int(M/f)+3,int(S/f)+3)).astype(np.float32),(S,M),interpolation=cv2.INTER_CUBIC)
def mask(i,big=False):
    m=np.zeros((M,S),np.uint8); f=[f for f in w['features'] if f['id']==i][0]['geometry']; P=f['coordinates'] if f['type']=='MultiPolygon' else [f['coordinates']]
    P=sorted(P,key=lambda p:-len(p[0]))
    for p in (P[:1] if big else P):
        r=np.array(p[0]); 
        # weiche Kuestenlinie
        q=np.stack([(r[:,0]-lo0)*k,(la1-r[:,1])*ky],1); cv2.fillPoly(m,[np.round(q*16).astype(np.int32)],255,cv2.LINE_AA,4)
    return m
T=mask('TWN',True); 
b=cv2.GaussianBlur(T.astype(np.float32)/255,(0,0),13)+(nz(26)-.5)*.16+(nz(9)-.5)*.10; land=(b>.5).astype(np.uint8)
np.save('mask.npy',land); C=(cv2.GaussianBlur(mask('CHN').astype(np.float32)/255,(0,0),7)+(nz(16)-.5)*.25>.5).astype(np.uint8)
di=cv2.distanceTransform(land,cv2.DIST_L2,5); do=cv2.distanceTransform(1-np.maximum(land,C),cv2.DIST_L2,5)
X,Y=np.meshgrid(np.arange(S),np.arange(M)); lon=X/k+lo0; lat=la1-Y/ky
axis=121.15+(lat-23.5)*.24; rel=np.exp(-((lon-axis)/.36)**2)*np.clip(di/60,0,1)
rd=1-np.abs(2*(.5*nz(90)+.27*nz(40)+.15*nz(18)+.08*nz(8))-1)*2; h=rel*(1.0+.9*rd)*1.0+.02*nz(12); h=cv2.GaussianBlur(h.astype(np.float32),(0,0),1.6)
gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)*7; gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)*7; n=1/np.sqrt(gx**2+gy**2+1); L=np.array([-.62,-.42,.66]); L/=np.linalg.norm(L); sh=np.clip((-gx*L[0]-gy*L[1]+L[2])*n,0,1)
plain=np.array([.42,.52,.28]); forest=np.array([.13,.30,.15]); rock=np.array([.46,.44,.38]); m1=np.clip(rel*2.2,0,1)[...,None]; m2=np.clip((h-1.05)*1.6,0,1)[...,None]
col=plain*(1-m1)+forest*m1; col=col*(1-m2)+rock*m2; col=col*(.72+.55*nz(5)[...,None]*.6+.2*nz(40)[...,None]); fields=(nz(7)-.5)[...,None]*(1-m1)*np.array([.18,.12,.05]); col=np.clip(col+fields,0,1)*(.30+1.05*sh[...,None])
beach=np.exp(-(di/3.2)**2)[...,None]*.6; col=col*(1-beach)+np.array([.86,.80,.64])*beach
sea=np.array([.018,.115,.235])*(.86+.28*nz(300)[...,None]+.05*nz(4)[...,None]); s1=np.exp(-do/9)[...,None]; s2=np.exp(-do/70)[...,None]*.30; sea=sea*(1-s2)+np.array([.05,.33,.44])*s2; sea=sea*(1-s1)+np.array([.25,.63,.64])*s1; foam=np.exp(-((do-2.5)/2.2)**2)*(nz(11)>.42); sea=sea+foam[...,None]*.28
cl=np.array([.30,.34,.24])*(.8+.4*nz(20)[...,None]); img=np.where(land[...,None]>0,col,np.where(C[...,None]>0,cl,sea))
# Schiffe mit Kielwasser
ships=[(119.35,25.05,60),(118.9,23.95,78),(119.2,22.85,100),(120.2,21.75,150),(121.65,21.45,195),(122.65,22.55,245),(122.95,23.8,265),(122.85,24.95,290),(121.9,25.95,330),(120.5,25.95,20)]
ov=np.zeros((M,S),np.float32); hull=np.zeros((M,S),np.float32); dark=np.zeros((M,S),np.float32)
for lo,la,an in ships:
    x,y=(lo-lo0)*k,(la1-la)*ky; a=np.radians(an+90); d=np.array([np.cos(a),np.sin(a)]); p=np.array([-d[1],d[0]]); c=np.array([x,y])
    U=(X-x)*d[0]+(Y-y)*d[1]; V=(X-x)*p[0]+(Y-y)*p[1]; Lg,B=27,5.4; t=U/Lg; wd=B*1.0*np.where(t>.2,np.sqrt(np.clip(1-((t-.2)/.8)**2,0,1)),np.where(t>-1,1,0)); hh=np.clip(wd-np.abs(V)+.5,0,1)*(np.abs(t)<=1); hull=np.maximum(hull,hh)
    dark=np.maximum(dark,np.clip(wd*.55-np.abs(V)+.5,0,1)*(t>-.55)*(t<.15)); bk=np.clip(-(U+Lg*.6),0,None); fade=np.exp(-bk/110)*(U<-Lg*.6); w1=np.exp(-(V/(3+bk*.03))**2)*.75; w2=np.exp(-((np.abs(V)-4-bk*.20)/2.6)**2)*.55*np.exp(-bk/60); ov=np.maximum(ov,fade*(w1+w2)*(.6+.6*nz(4)))
    ov=np.maximum(ov,np.exp(-((np.abs(V)-wd-1.6)/1.8)**2)*(np.abs(t)<1)*.5)
img=img*(1-ov[...,None])+np.array([.86,.93,.95])*ov[...,None]; img=img*(1-hull[...,None])+np.array([.66,.70,.74])*hull[...,None]; img=img*(1-dark[...,None]*.7)+np.array([.25,.29,.34])*dark[...,None]*.7
# Wolken
cn=.5*nz(230)+.27*nz(95)+.14*nz(38)+.09*nz(14); far=np.clip(np.maximum(np.abs(lon-121.0)/2.3,np.abs(lat-23.7)/2.6)-.75,0,1); ca=np.clip((cn-.60+far*.22)*5,0,.85)*np.clip(far*3,0,1); ca=ca*np.clip((lon-118.9)*1.2,0,1)*np.clip((lat-20.9)*2,0,1); csh=cv2.warpAffine(ca.astype(np.float32),np.float32([[1,0,14],[0,1,11]]),(S,M)); img=img*(1-.35*csh[...,None])*(1-ca[...,None])+np.array([.95,.96,.97])*ca[...,None]
W,H=1920,1080; pt=lambda lo,la:[(lo-lo0)*k,(la1-la)*ky]
src=np.float32([pt(117.75,26.75),pt(124.6,26.75),pt(123.55,21.1),pt(118.75,21.1)]); dst=np.float32([[420,-10],[2180,-10],[2240,1120],[370,1120]])
o=cv2.warpPerspective(img.astype(np.float32),cv2.getPerspectiveTransform(src,dst),(W,H),flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REFLECT)
yy=np.arange(H)[:,None,None]/H; hz=np.clip(.30-yy*.6,0,1); o=o*(1-hz)+np.array([.62,.78,.88])*hz; cv2.imwrite('a.png',(np.clip(o*1.12,0,1)[...,::-1]**.80*255).astype(np.uint8))
m=land[int((la1-25.5)*ky):int((la1-21.7)*ky),int((119.4)*0+(119.6-lo0)*k):int((122.4-lo0)*k)]; m=cv2.resize(m*255,(512,int(512*m.shape[0]/m.shape[1])),interpolation=cv2.INTER_AREA); print(m.shape); cv2.imwrite('m.png',m); m.tofile('m.raw')
