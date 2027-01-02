#include <stdio.h>
#include <stdlib.h>
#include <math.h>
typedef struct{float x,y,z;}V;
static V v(float x,float y,float z){V r={x,y,z};return r;}static V ad(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);}static V sb(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}static V ml(V a,float s){return v(a.x*s,a.y*s,a.z*s);}static float dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}static float ln(V a){return sqrtf(dt(a,a));}static V nm(V a){return ml(a,1/ln(a));}static float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
static float hs(int x,int y){unsigned h=x*374761393u+y*668265263u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777215.f;}
static float ns(float x,float y){int a=floorf(x),b=floorf(y);float u=x-a,w=y-b;u=u*u*(3-2*u);w=w*w*(3-2*w);float p=hs(a,b),q=hs(a+1,b),r=hs(a,b+1),s=hs(a+1,b+1);return p+(q-p)*u+(r-p)*w+(p-q-r+s)*u*w;}
static float fb(float x,float y){return .5f*ns(x,y)+.25f*ns(x*2.1f+5,y*2.1f)+.125f*ns(x*4.3f,y*4.3f+9)+.0625f*ns(x*8.7f,y*8.7f);}
static int S;static int mt;static float ang;
#pragma omp threadprivate(mt,ang)

static float sand(float x,float z){return .22f*ns(x*.35f+3,z*.35f)+.035f*sinf(z*7+ns(x*.8f,z*.8f)*7)*.6f+.02f*ns(x*6,z*6)-.1f;}
static float cap(V p,V a,V b,float r){V pa=sb(p,a),ba=sb(b,a);float h=cl(dt(pa,ba)/dt(ba,ba),0,1);return ln(sb(pa,ml(ba,h)))-r;}
static float cyl(float dx,float q,float r){/* entlang x: q Radialabstand, dx<0 innen */float a=q-r,b=dx;float m=fmaxf(a,b);return m<0?m:sqrtf(fmaxf(a,0)*fmaxf(a,0)+fmaxf(b,0)*fmaxf(b,0));}
#define M(d,m) {float _d=d;if(_d<D){D=_d;mt=m;}}
static V fib[2][9][7];
static float lift(float x){return S==0?(x<1.2f?.10f*expf(-(x-.8f)*(x-.8f)*2):.34f*expf(-(x-2.9f)*(x-2.9f)*1.2f)):0;}
static float cable(V p,float x0,float x1){float cz=.16f*sinf(p.x*.55f),cy=.25f+lift(p.x)+.05f*sinf(p.x*.8f);float y=p.y-cy,z=p.z-cz,q=sqrtf(y*y+z*z);ang=atan2f(y,z);float g=.010f*sinf((ang*9+p.x*9));float dx=fmaxf(x0-p.x,p.x-x1);return cyl(dx,q,.34f+g)*.8f;}
static float mp(V p){float D=p.y-sand(p.x,p.z);D*=.8f;mt=0;
 if(S==0){ for(int s=0;s<2;s++){float e=s?2.75f:.95f,dir=s?-1:1;float a=s?e:-40,b=s?40:e;M(cable(p,a,b),1)
   float cz=.16f*sinf(p.x*.55f),cy=.25f+lift(p.x)+.05f*sinf(p.x*.8f);float q=sqrtf((p.y-cy)*(p.y-cy)+(p.z-cz)*(p.z-cz));
   float o=(p.x-e)*dir; M(cyl(fmaxf(-o-1,o-.14f),q,.235f+.008f*sinf(atan2f(p.y-cy,p.z-cz)*16))*.9f,2) M(cyl(fmaxf(-o-1,o-.30f),q,.13f),3)
   if(fabsf(p.x-e)<1.5f)for(int i=0;i<9;i++)for(int k=0;k<6;k++)M(cap(p,fib[s][i][k],fib[s][i][k+1],.017f),10+i)}}
 if(S==1){M(cable(p,-40,40),1)
  float c=cosf(.30f),s=sinf(.30f);V q=sb(p,v(1.75f,.02f,-.35f));q=v(c*q.x-s*q.y,s*q.x+c*q.y,q.z);/* Anker lokal, y = Schaft */
  M(cap(q,v(0,0,0),v(0,3.0f,0),.13f),4) M(cap(q,v(-.1f,2.55f,-.85f),v(.1f,2.55f,.85f),.075f),4) {V r=sb(q,v(0,3.27f,0));float t=sqrtf(r.x*r.x+r.y*r.y)-.24f;M(sqrtf(t*t+r.z*r.z)-.06f,4)}
  {V r=sb(q,v(0,1.25f,0));float an=atan2f(r.x,-r.y);float ac=cl(an,-1.12f,1.12f);V e=v(sinf(ac)*1.25f,-cosf(ac)*1.25f,0);float w=.15f-.05f*fabsf(ac);M(ln(sb(r,e))-w,4)
   for(int k=-1;k<2;k+=2){V f=v(sinf(1.1f)*1.25f*k,-cosf(1.1f)*1.25f,0);V u=sb(r,f);float a=.62f*k;V w2=v(cosf(a)*u.x+sinf(a)*u.y,-sinf(a)*u.x+cosf(a)*u.y,u.z);float wy=cl((w2.y+.42f)/.9f,0,1);float bx=fabsf(w2.x+.05f*k)-.05f,by=fabsf(w2.y-.02f)-.42f,bz=fabsf(w2.z)-(.34f*(1-wy)+.02f);float m=fmaxf(bx,fmaxf(by,bz));M(m*.7f-.015f,4)}}
  V top=v(0,3.55f,0);for(int i=0;i<16;i++){V r=sb(q,v(top.x-.16f*i*.35f,top.y+.36f*i,0));if(i&1){float t=r.x;r.x=r.z;r.z=t;}float ly=fabsf(r.y)-.13f;ly=ly>0?ly:0;float t=sqrtf(r.x*r.x+ly*ly)-.13f;M(sqrtf(t*t+r.z*r.z)-.05f,4)}}
 return D;}
static float mp2(V p){/* Szene 2: Kabelquerschnitt im Studio */float D=p.y+1.30f;mt=5;
 float c=cosf(.62f),s=sinf(.62f);V q=v(c*(p.x-1.25f)+s*p.z,p.y,-s*(p.x-1.25f)+c*p.z);/* Achse z */
 float r=sqrtf(q.x*q.x+q.y*q.y);ang=atan2f(q.y,q.x);
 #define CY(z0,rad,m) M(cyl(-(q.z-(z0)),r,(rad))*.9f,m)
 CY(.0f,1.28f+.012f*sinf(ang*40),6)
 {float a2=fmodf(ang+6.2831853f*2+q.z*.25f,6.2831853f/26)-6.2831853f/52;float rr=1.02f;V w=v(r*cosf(a2)-rr,r*sinf(a2),0);float d=sqrtf(w.x*w.x+w.y*w.y);M(cyl(-(q.z+.42f),d,.118f)*.8f,7)}
 CY(-.55f,.86f,6) CY(-.95f,.60f,2) CY(-1.35f,.40f,3)
 for(int i=0;i<12;i++){float a=i/12.f*6.2832f,ra=i%2?.25f:.15f;V e=v(cosf(a)*ra,sinf(a)*ra,-1.2f),f=v(cosf(a)*(ra*2.6f),sinf(a)*(ra*2.6f)+.05f,-2.25f-.25f*(i%3));V m=v(cosf(a)*ra*1.3f,sinf(a)*ra*1.3f,-1.75f);M(cap(q,e,m,.032f),10+i) M(cap(q,m,f,.032f),10+i)}
 return D;}
static float F(V p){return S==2?mp2(p):mp(p);}
static const float FC[6][3]={{.25f,.80f,1.f},{1.f,.55f,.30f},{.45f,.95f,.55f},{1.f,.85f,.35f},{1.f,.45f,.65f},{.75f,.65f,1.f}};
int main(int ac,char**av){S=atoi(av[1]);int W=ac>2?atoi(av[2]):1920,H=W*9/16,N=ac>2?1:4;unsigned char*im=malloc(W*H*3);
 for(int s=0;s<2;s++)for(int i=0;i<9;i++){float e=s?2.75f:.95f,d=s?-1:1;float a=i/9.f*6.283f+.3f,x=e+d*.25f;float cz=.16f*sinf(x*.55f),cy=.25f+lift(x)+.05f*sinf(x*.8f);for(int k=0;k<7;k++){float t=k/6.f;float sp=.07f+t*t*(.34f+.22f*hs(i,s));fib[s][i][k]=v(x+d*(t*(.52f+.30f*hs(i+3,s))),cy+sinf(a)*sp+.18f*t-.16f*t*t*t,cz+cosf(a)*sp);}}
 V ro=S==2?v(-.3f,1.25f,-6.4f):S==1?v(.15f,1.5f,-5.6f):v(.9f,1.15f,-3.7f),ta=S==2?v(.10f,.52f,0):S==1?v(.1f,1.62f,0):v(.9f,.72f,0);V f=nm(sb(ta,ro)),r=nm(v(f.z,0,-f.x)),u=v(f.y*r.z-f.z*r.y,f.z*r.x-f.x*r.z,f.x*r.y-f.y*r.x);float fl=S==2?1.75f:1.5f;
 #pragma omp parallel for schedule(dynamic,4)
 for(int py=0;py<H;py++)for(int px=0;px<W;px++){float C[3]={0,0,0};for(int s=0;s<N;s++){float a=(px+(s&1)*.5f+.25f-W/2.f)/H*2,b=-(py+(s>>1)*.5f+.25f-H/2.f)/H*2;V rd=nm(ad(ml(f,fl),ad(ml(r,a),ml(u,b))));float t=.5f,gl[3]={0,0,0};int m=-1;V p;
   for(int i=0;i<190&&t<40;i++){p=ad(ro,ml(rd,t));float d=F(p);int q=mt;if(q>=10){const float*k=FC[(q-10)%6];float g=.0016f/(.0025f+d*d*1.4f)*fminf(d,.2f);for(int z=0;z<3;z++)gl[z]+=g*k[z];}if(d<.0012f*t){m=q;break;}t+=d;}
   float sky=cl((rd.y+.25f)*.9f,0,1);float bg[3];if(S==2){float g=.80f-.20f*cl(b*.4f+.3f,0,1)+.08f*a*.4f;bg[0]=g*.90f;bg[1]=g*.97f;bg[2]=g*1.02f;}else{bg[0]=.05f+.28f*sky;bg[1]=.27f+.46f*sky;bg[2]=.38f+.44f*sky;}
   float c[3]={bg[0],bg[1],bg[2]};
   if(m>=0){float e=.0015f*t+.0008f;V n=nm(v(F(v(p.x+e,p.y,p.z))-F(v(p.x-e,p.y,p.z)),F(v(p.x,p.y+e,p.z))-F(v(p.x,p.y-e,p.z)),F(v(p.x,p.y,p.z+e))-F(v(p.x,p.y,p.z-e))));F(p);
    V L=S==2?nm(v(-.55f,.85f,-.6f)):nm(v(-.35f,1,-.45f));float df=fmaxf(0,dt(n,L)),sh=1;float q=.03f;for(int i=0;i<40&&q<6;i++){float d=F(ad(p,ml(L,q)));if(mt>=10)d=fmaxf(d,.05f);sh=fminf(sh,7*d/q);if(sh<.02f)break;q+=cl(d,.03f,.3f);}sh=cl(sh,0,1);float ao=1;for(int i=1;i<5;i++){float h=.07f*i;ao-=(h-F(ad(p,ml(n,h))))*(.9f/i);}ao=cl(ao,.15f,1);
    V hv=nm(sb(L,rd));float sp=powf(fmaxf(0,dt(n,hv)),40);float al[3]={.6f,.55f,.42f},ks=.1f;float no=fb(p.x*9+p.z*3,p.y*9);
    if(m==0){float k=.75f+.45f*fb(p.x*3,p.z*3);al[0]=.70f*k;al[1]=.64f*k;al[2]=.47f*k;ks=.02f;}
    if(m==1){F(p);float st=fabsf(fmodf(ang/6.2832f*2+p.x*.35f+40,1)-.5f);float k=.7f+.6f*no;al[0]=.055f*k;al[1]=.062f*k;al[2]=.07f*k;if(st<.07f){al[0]=.85f*k;al[1]=.62f*k;al[2]=.12f*k;}ks=.35f;}
    if(m==2){al[0]=.86f;al[1]=.47f;al[2]=.22f;ks=.7f;}if(m==3){al[0]=.88f;al[1]=.90f;al[2]=.90f;ks=.3f;}
    if(m==4){float k=fb(p.x*4+p.z*5,p.y*4);float w=cl((k-.42f)*6,0,1);al[0]=.23f+.20f*w;al[1]=.25f-.02f*w;al[2]=.27f-.13f*w;ks=.3f*(1-w);}
    if(m==5){float k=.80f;al[0]=k*.92f;al[1]=k*.98f;al[2]=k*1.02f;ks=0;}if(m==6){al[0]=.05f;al[1]=.06f;al[2]=.075f;ks=.45f;}if(m==7){al[0]=.60f;al[1]=.64f;al[2]=.69f;ks=.9f;}
    float ca=1;if(S!=2){float a1=ns(p.x*1.9f+p.z*.6f,p.z*1.9f+2),a2=ns(p.x*3.1f-4,p.z*3.1f+p.x);float w=1-fabsf(a1+a2*.55f-.78f)*3.2f;w=cl(w,0,1);ca=.80f+1.05f*w*w*w*fmaxf(0,n.y);}
    float li[3],am[3];if(S==2){li[0]=li[1]=li[2]=.95f;am[0]=.42f;am[1]=.45f;am[2]=.48f;}else{li[0]=1.05f;li[1]=1.15f;li[2]=1.05f;am[0]=.13f;am[1]=.33f;am[2]=.42f;}
    for(int z=0;z<3;z++){c[z]=al[z]*(am[z]*ao*(.65f+.35f*n.y)+li[z]*df*sh*ca)+ks*sp*sh*li[z];if(m>=10)c[z]=FC[(m-10)%6][z]*1.05f+.10f;}
    if(S!=2){float fo=1-expf(-powf(t*.072f,1.7f));for(int z=0;z<3;z++)c[z]+=(bg[z]-c[z])*fo;}else if(m==5){float fo=cl((t-7)/9,0,1);for(int z=0;z<3;z++)c[z]+=(bg[z]-c[z])*fo;}}
   for(int z=0;z<3;z++)C[z]+=fminf(c[z]+gl[z]*(S==2?.25f:.9f),1.3f);}
  for(int z=0;z<3;z++){float q=C[z]/N;q=q/(1+q*.18f)*1.14f;q=cl(q,0,1);im[3*(py*W+px)+z]=powf(q,.80f)*255;}}
 fwrite(im,1,W*H*3,stdout);}
