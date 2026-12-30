import json,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
w=json.load(open('/home/claude/geofy-studio/data/world.json')); S=2; N,M=2800*S//2,2600*S//2; N,M=2800,2700
lo0,la1=118.6,44.0; k=2800/15.2; ky=k/np.cos(np.radians(38))
P=lambda lo,la:((np.asarray(lo)-lo0)*k,(la1-np.asarray(la))*ky)
rng=np.random.default_rng(5)
def nz(f): return cv2.resize(rng.random((int(M/f)+3,int(N/f)+3)).astype(np.float32),(N,M),interpolation=cv2.INTER_CUBIC)
def mask(ids):
    m=np.zeros((M,N),np.uint8)
    for f in w['features']:
        if f['id'] in ids:
            g=f['geometry']
            for p in (g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]):
                r=np.array(p[0]); X,Y=P(r[:,0],r[:,1]); cv2.fillPoly(m,[np.round(np.stack([X,Y],1)*16).astype(np.int32)],255,cv2.LINE_AA,4)
    return m/255.
K=mask(['KOR','PRK']); K=cv2.morphologyEx(K.astype(np.float32),cv2.MORPH_CLOSE,np.ones((7,7))); O=mask(['CHN','RUS','JPN']).astype(np.float32); L=np.maximum(K,O)
sea=np.array([.70,.80,.79]);kc=np.array([.90,.82,.64]);oc=np.array([.90,.87,.77])
c=np.ones((M,N,3))*sea; c=c*(1-O[...,None])+oc*O[...,None]; c=c*(1-K[...,None])+kc*K[...,None]
# Küstenlinien
dist=cv2.distanceTransform((L<.5).astype(np.uint8),cv2.DIST_L2,5)
for i,d in enumerate((10,22,37,55,77)): c-=(np.exp(-((dist-d)/1.4)**2)*(.17-.025*i)*(L<.5))[...,None]*np.array([1,.7,.6])
e=np.clip(cv2.morphologyEx(L,cv2.MORPH_GRADIENT,np.ones((3,3))),0,1); c-=e[...,None]*np.array([.55,.45,.35])
# Relief
h=.5*nz(150)+.27*nz(62)+.15*nz(27)+.08*nz(12); r=1-np.abs(2*h-1)*2.2; X,Y=np.meshgrid(np.arange(N),np.arange(M)); lon=X/k+lo0; lat=la1-Y/ky
amt=np.clip((lon-(126.6+.0*(lat-36)))/1.6,.12,1)*np.clip(1+(lat-38)*.08,.7,1.4); sh=(cv2.Sobel(cv2.GaussianBlur(r,(0,0),3),cv2.CV_32F,1,0)+cv2.Sobel(cv2.GaussianBlur(r,(0,0),3),cv2.CV_32F,0,1))
sh=np.clip(sh*7,-1,1)*L*np.where(K>.5,amt,.6); c+=sh[...,None]*np.array([.06,.06,.06]); c-=np.clip(-sh,0,1)[...,None]*np.array([.07,.10,.10])
im=Image.fromarray((np.clip(c,0,1)*255).astype(np.uint8)); d=ImageDraw.Draw(im)
F=lambda n,s:ImageFont.truetype(n,s); sb='/usr/share/fonts/truetype/dejavu/DejaVuSerifCondensed-BoldItalic.ttf'; sf='/usr/share/fonts/truetype/dejavu/DejaVuSerifCondensed.ttf'; si='/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf'
ink=(70,56,48)
for a in range(119,134): x=float(P(a,38)[0]); d.line([(x,0),(x,M)],fill=(120,128,122),width=2)
for a in range(31,45): y=float(P(125,a)[1]); d.line([(0,y),(N,y)],fill=(120,128,122),width=2)
def sp(t,lo,la,s,f,col=ink,gap=0):
    x,y=map(float,P(lo,la)); q=F(f,s)
    for ch in t: d.text((x,y),ch,font=q,fill=col,anchor='lm'); x+=d.textlength(ch,font=q)+gap
sp('SEA OF',130.2,40.35,62,si,(70,100,110),22); sp('JAPAN',130.4,39.8,62,si,(70,100,110),22); sp('KOREA',126.55,40.15,105,sf,(110,60,40),60)
sp('MANCHURIA',122.4,42.6,80,sf,(100,86,70),40)
for t,lo,la,s in (('Seoul',126.98,37.56,52),('Pyongyang',125.75,39.03,46),('Busan',129.05,35.18,40),('Wonsan',127.44,39.15,36),('Daegu',128.6,35.87,36),('Gwangju',126.9,35.15,34),('Hamhung',127.54,39.9,34)):
    x,y=map(float,P(lo,la)); r=9 if s>40 else 6; d.ellipse([x-r,y-r,x+r,y+r],fill=(170,40,35) if s>44 else ink)
    if s: d.text((x+18,y+4 if t!='Seoul' else y+22),t,font=F(sb if s>44 else sf,s),fill=ink,anchor='lm')
for a in (36,37,39,40): 
    x,y=map(float,P(119.4,a)); d.text((x,y-6),f'{a}°',font=F(sf,34),fill=(90,96,92),anchor='lb')
c=np.asarray(im).astype(np.float32)/255
# roter Stift
yl=float(P(125,38)[1]); red=np.zeros((M,N),np.float32); x0,x1=float(P(123.7,38)[0]),float(P(129.35,38)[0]); xs=np.arange(int(x0),int(x1)); g=np.interp(xs/60,np.arange(200),rng.random(200)-.5)*5+np.interp(xs/400,np.arange(20),rng.random(20)-.5)*9
for x,q in zip(xs,g): yy=yl+q; th=7.5+1.5*np.sin(x/90); a=int(yy-14); b=int(yy+15); red[a:b,x]=np.clip(th-np.abs(np.arange(a,b)-yy)+.5,0,1)
gr=np.clip((nz(2.2)*.6+nz(5)*.4-.22)*2.6,0,1); red=cv2.GaussianBlur(red*(.55+.45*gr),(0,0),1.0)
c=c*(1-.93*red[...,None])+np.array([.80,.07,.11])*.93*red[...,None]
# Papier
pap=.5*nz(400)+.3*nz(90)+.2*nz(3); c*=(.90+.17*pap)[...,None]; c*=np.array([1,.972,.90]); st=np.clip(nz(260)-.62,0,1)*.7; c*=1-st[...,None]*np.array([.12,.25,.45])
for fx in (N*.27,N*.60,N*.93): s=X-fx; f=np.exp(-np.abs(s)/75)*np.sign(s)*.085+np.exp(-(s/2.6)**2)*.22; c*=(1-f)[...,None]
for fy in (M*.27,M*.70): s=Y-fy; f=np.exp(-np.abs(s)/75)*np.sign(s)*.075+np.exp(-(s/2.6)**2)*.20; c*=(1-f)[...,None]
W,H=1920,1080; pt=lambda lo,la:[float(v) for v in P(lo,la)]
src=np.float32([pt(123.35,40.55),pt(130.65,40.55),pt(130.0,35.75),pt(124.35,35.75)]); dst=np.float32([[520,-20],[1840,60],[1960,1130],[560,1090]])
T=cv2.getPerspectiveTransform(src,dst); o=cv2.warpPerspective(c.astype(np.float32),T,(W,H),flags=cv2.INTER_AREA if False else cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
X,Y=np.meshgrid(np.arange(W),np.arange(H)); foc=cv2.perspectiveTransform(np.float32([[pt(127,38)]]),T)[0,0][1]
b1=cv2.GaussianBlur(o,(0,0),3.2); b2=cv2.GaussianBlur(o,(0,0),7); a=np.clip((np.abs(Y-foc)-210)/330,0,1)[...,None]; o=o*(1-a)+b1*a; a=np.clip((foc-300-Y)/300,0,1)[...,None]; o=o*(1-a)+b2*a
lg=.92*np.exp(-(((X-1330)/900.)**2+((Y-430)/640.)**2))+.27; o*=lg[...,None]*np.array([1.05,1.0,.92]); cv2.imwrite('bg4.png',(np.clip(o,0,1)[...,::-1]*255).astype(np.uint8))
print(cv2.perspectiveTransform(np.float32([[pt(129.35,38),pt(127,38),pt(123.7,38)]]),T))
