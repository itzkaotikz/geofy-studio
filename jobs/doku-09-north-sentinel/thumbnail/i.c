#include <stdio.h>
#include <stdlib.h>
#include <math.h>
typedef struct{float x,y,z;}V;
static V v(float a,float b,float c){V r={a,b,c};return r;}static V ad(V a,V b,float t){return v(a.x+b.x*t,a.y+b.y*t,a.z+b.z*t);}static float dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}static V no(V a){float l=1/sqrtf(dt(a,a));return v(a.x*l,a.y*l,a.z*l);}static V cr(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static float hs(int x,int y){unsigned h=x*374761393u+y*668265263u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777215.f;}
static float ns(float x,float y){int a=floorf(x),b=floorf(y);float u=x-a,w=y-b;u=u*u*(3-2*u);w=w*w*(3-2*w);float p=hs(a,b),q=hs(a+1,b),r=hs(a,b+1),s=hs(a+1,b+1);return p+(q-p)*u+(r-p)*w+(p-q-r+s)*u*w;}
static float fb(float x,float y,int o){float s=0,a=.5;for(int i=0;i<o;i++){s+=a*ns(x,y);a*=.5;float t=x*1.6f+y*1.2f;y=-x*1.2f+y*1.6f;x=t+5.3f;}return s;}
static float sm(float a,float b,float x){x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x);}
// Entfernung zur Kueste (positiv = Land), Einheit km
static float coast(float x,float y){float a=atan2f(y,x),r=sqrtf(x*x+y*y);float R=3.9f+.35f*cosf(4*a+.6f)+.18f*sinf(3*a+1)+.10f*sinf(7*a);return R-r+.32f*(fb(x*1.1f+3,y*1.1f,4)-.5f)+.05f*(fb(x*7,y*7,3)-.5f);}
static float crown(float x,float y,float f,float*id){x*=f;y*=f;int a=floorf(x),b=floorf(y);float best=0;*id=0;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){float cx=a+i+.15f+.7f*hs(a+i,b+j),cy=b+j+.15f+.7f*hs(a+i+91,b+j+17);float d=(x-cx)*(x-cx)+(y-cy)*(y-cy),R=.55f+.35f*hs(a+i+7,b+j+3);float h=1-d/(R*R);if(h>0){h=sqrtf(h)*(.6f+.6f*hs(a+i+31,b+j+77));if(h>best){best=h;*id=hs(a+i+5,b+j+55);}}}return best;}
static float H(float x,float y,float*id){float c=coast(x,y);if(c<.0f){*id=0;return 0;}float i1;float t=sm(.09f,.17f,c);float h=.012f*sm(0,.1f,c)+t*(.05f+.16f*sm(.2f,2.8f,c)*fb(x*.5f+9,y*.5f,3)*1.6f+.050f*crown(x,y,9.5f,&i1)+.012f*fb(x*40,y*40,2));*id=t>.3f?i1:-1;return h;}
// Schiff: Mitte S, Richtung w
static V SP={-2.62f,-3.62f,0};static float SW=2.45f;
static float ship(float x,float y,int*m){float c=cosf(SW),s=sinf(SW);float u=(x-SP.x)*c+(y-SP.y)*s,w=-(x-SP.x)*s+(y-SP.y)*c;float L=.36f,B=.052f;float t=u/L;if(fabsf(t)>1)return 0;float b=B*(t>.45f?sqrtf(fmaxf(0,1-powf((t-.45f)/.55f,2))):1);if(fabsf(w)>b)return 0;float e=1-fabsf(w)/b;*m=1;float h=.055f+.022f*sm(.5f,1,t)+.02f*sm(-.6f,-1,t)-.012f*sm(.06f,.16f,e);if(t<-.50f&&t>-.86f&&fabsf(w)<b*.8f){h=.135f;*m=2;if(t>-.76f&&t<-.66f&&fabsf(w)<.017f){h=.185f;*m=3;}}else for(int k=0;k<4;k++){float q=-.32f+k*.27f;if(fabsf(t-q)<.085f&&fabsf(w)<b*.55f){h=.055f;*m=4;}if(fabsf(t-q-.135f)<.013f&&fabsf(w)<.006f){h=.15f;*m=2;}}return h*(1-.10f*w/B);}
static int SHP;static float HH(float x,float y,float*id,int*m){*m=0;float h=H(x,y,id);if(SHP){int q=0;float s=ship(x,y,&q);if(s>h){*m=q;return s;}}return h;}
int main(int c,char**a){SHP=atoi(a[1]);V cam=v(atof(a[2]),atof(a[3]),atof(a[4])),ta=v(atof(a[5]),atof(a[6]),0);float fov=atof(a[7]);int W=1920,HT=1080;unsigned char*im=malloc(W*HT*3);V f=no(v(ta.x-cam.x,ta.y-cam.y,ta.z-cam.z)),r=no(cr(f,v(0,0,1))),up=cr(r,f),sun=no(v(-.55f,.35f,.72f));
 #pragma omp parallel for schedule(dynamic,8)
 for(int py=0;py<HT;py++)for(int px=0;px<W;px++){float R=0,G=0,B=0;for(int s=0;s<4;s++){float u=(px+(s%2+.5f)/2-W/2.f)/HT*fov,w=-(py+(s/2+.5f)/2-HT/2.f)/HT*fov;V d=no(ad(ad(f,r,u),up,w));float cr_,cg,cb;
  if(d.z>-.004f){float e=d.z*4;e=e<0?0:e>1?1:e;cr_=.80f-.45f*e;cg=.88f-.30f*e;cb=.93f-.12f*e;goto done;}
  {float t0=(.6f-cam.z)/d.z;if(t0<0)t0=0;float t=t0,pt=t,x,y,z,h,id;int m=0,hit=0;float te=-cam.z/d.z;for(int k=0;k<900&&t<te;k++){x=cam.x+d.x*t;y=cam.y+d.y*t;z=cam.z+d.z*t;h=HH(x,y,&id,&m);if(h>0&&z<h){hit=1;break;}pt=t;float st=(z-h)*.45f;t+=fmaxf(st,.0012f*t+.0006f);}
  if(hit){for(int k=0;k<8;k++){float q=(pt+t)/2;x=cam.x+d.x*q;y=cam.y+d.y*q;z=cam.z+d.z*q;if(z<HH(x,y,&id,&m))t=q;else pt=q;}x=cam.x+d.x*t;y=cam.y+d.y*t;z=cam.z+d.z*t;h=HH(x,y,&id,&m);float i2;int m2;float e=.0025f+.0004f*t;V n=no(v(HH(x-e,y,&i2,&m2)-HH(x+e,y,&i2,&m2),HH(x,y-e,&i2,&m2)-HH(x,y+e,&i2,&m2),2*e));
   float sh=1;for(float q=.01f;q<.9f;q+=fmaxf(.006f,q*.10f)){if(z+sun.z*q+.001f<HH(x+sun.x*q,y+sun.y*q,&i2,&m2)){sh=.22f;break;}}float nl=fmaxf(0,dt(n,sun))*sh,am=.45f+.35f*n.z;
   if(m){float a2=fb(x*60,y*60,3);if(m==1||m==4){cr_=.30f+.14f*a2;cg=.155f+.08f*a2;cb=.10f;if(m==4){cr_*=.55f;cg*=.6f;cb*=.7f;}}else{cr_=.52f+.12f*a2;cg=.44f;cb=.36f;if(m==3){cr_=.42f;cg=.13f;cb=.09f;}}if(m==1&&n.z<.5f){cr_*=.8f;cg*=.8f;}}
   else if(id<0){float g=.9f+.15f*ns(x*90,y*90);cr_=.88f*g;cg=.80f*g;cb=.62f*g;}
   else{float g=.6f+.8f*id;float v2=fb(x*1.2f,y*1.2f,3);cr_=(.075f+.075f*v2)*g;cg=(.17f+.09f*v2)*g;cb=(.062f+.025f*v2)*g;float ao=.45f+.55f*sm(.0f,.045f,h-.05f-.16f*sm(.2f,2.8f,coast(x,y))*fb(x*.5f+9,y*.5f,3)*1.6f);cr_*=ao;cg*=ao;cb*=ao;}
   float l=1.9f*nl;cr_*=l*1.08f+am*.55f;cg*=l+am*.62f;cb*=l*.86f+am*.75f;}
  else{t=te;x=cam.x+d.x*t;y=cam.y+d.y*t;float dp=-coast(x,y);float p=fb(x*2.1f,y*2.1f,4),pp=fb(x*9,y*9,3);float lag=sm(0,.42f,dp),de=sm(.62f+.35f*p,1.5f+.5f*p,dp);cr_=.52f;cg=.80f;cb=.74f;cr_+=(.12f-cr_)*lag;cg+=(.56f-cg)*lag;cb+=(.60f-cb)*lag;float co=sm(.52f,.68f,pp)*sm(.1f,.3f,dp)*(1-de)*.45f;cr_-=.05f*co;cg-=.24f*co;cb-=.22f*co;cr_+=(.012f-cr_)*de;cg+=(.115f-cg)*de;cb+=(.245f-cb)*de;
   float far=fb(x*.6f,y*.6f,4);cg*=.9f+.2f*far;cb*=.92f+.16f*far;
   float rf=.70f+.28f*p+.10f*(ns(x*3,y*3)-.5f);float br=expf(-powf((dp-rf)/(.035f+.05f*ns(x*2.3f,y*2.3f)),2))*sm(.32f,.6f,fb(x*3.4f+7,y*3.4f,3)+.12f)*(.5f+.7f*ns(x*42,y*42));float b2=expf(-powf((dp-.015f)/.014f,2))*.7f*(.4f+.6f*ns(x*14,y*14));float fo=fminf(1,br*1.25f+b2);if(SHP){float cc=cosf(SW),ss=sinf(SW);float uu=(x-SP.x)*cc+(y-SP.y)*ss,ww=-(x-SP.x)*ss+(y-SP.y)*cc;float q=fmaxf(fabsf(uu)-.35f,0),qq=fmaxf(fabsf(ww)-.05f,0);float ds=sqrtf(q*q+qq*qq);fo=fmaxf(fo,expf(-ds/.022f)*(.35f+.75f*ns(x*50,y*50)));}
   float e=.004f+.0006f*t;float sc=26;float n0=fb(x*sc,y*sc,3);float nx=(fb((x+e)*sc,y*sc,3)-n0)/e*.0022f,ny=(fb(x*sc,(y+e)*sc,3)-n0)/e*.0022f;float fd=1/(1+t*.05f);V n=no(v(-nx*fd,-ny*fd,1));V hv=no(v(sun.x-d.x,sun.y-d.y,sun.z-d.z));float sp=powf(fmaxf(0,dt(n,hv)),160)*.35f;float fr=.02f+.6f*powf(1-fmaxf(0,-dt(n,d)),5);float li=.80f+1.2f*(dt(n,sun)-sun.z);float id2;int m2;float shd=1;for(float q=.01f;q<.4f;q+=.012f)if(sun.z*q<HH(x+sun.x*q,y+sun.y*q,&id2,&m2)){shd=.55f;break;}
   cr_*=li*shd;cg*=li*shd;cb*=li*shd;cr_+=(.70f-cr_)*fr+sp;cg+=(.80f-cg)*fr+sp;cb+=(.88f-cb)*fr+sp;cr_+=(.95f-cr_)*fo;cg+=(.97f-cg)*fo;cb+=(.97f-cb)*fo;}
  float ha=1-expf(-fmaxf(0,t-6)*.012f);cr_+=(.74f-cr_)*ha;cg+=(.84f-cg)*ha;cb+=(.90f-cb)*ha;}
  done:R+=cr_;G+=cg;B+=cb;}
  float q[3]={R/4,G/4,B/4};for(int k=0;k<3;k++){float z=q[k]*1.02f;z=z<0?0:z>1?1:z;im[3*(py*W+px)+k]=powf(z,1/1.55f)*255;}}
 fwrite(im,1,W*HT*3,stdout);}
