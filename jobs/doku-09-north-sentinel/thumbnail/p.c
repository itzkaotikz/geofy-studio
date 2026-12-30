#include <stdio.h>
#include <stdlib.h>
#include <math.h>
typedef struct{float x,y,z;}V;
static V v(float a,float b,float c){V r={a,b,c};return r;}static V ad(V a,V b,float t){return v(a.x+b.x*t,a.y+b.y*t,a.z+b.z*t);}static float dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}static V no(V a){float l=1/sqrtf(dt(a,a));return v(a.x*l,a.y*l,a.z*l);}static V cr(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static float hs(int x,int y){unsigned h=x*374761393u+y*668265263u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777215.f;}
static float ns(float x,float y){int a=floorf(x),b=floorf(y);float u=x-a,w=y-b;u=u*u*(3-2*u);w=w*w*(3-2*w);float p=hs(a,b),q=hs(a+1,b),r=hs(a,b+1),s=hs(a+1,b+1);return p+(q-p)*u+(r-p)*w+(p-q-r+s)*u*w;}
static float fb(float x,float y,int o){float s=0,a=.5;for(int i=0;i<o;i++){s+=a*ns(x,y);a*=.5;float t=x*1.6f+y*1.2f;y=-x*1.2f+y*1.6f;x=t+5.3f;}return s;}
static V A={.62f,0,-.05f},AX,U1,U2;static float LN=1.25f;
static float sand(float x,float y){float h=.05f*fb(x*1.5f,y*1.5f,3)+.012f*sinf(y*17+3*fb(x*2,y*2,3)*2+x*3)*(.4f+fb(x*1.7f,y*1.7f,2))+.004f*ns(x*30,y*30);float dx=x-A.x,dy=y-A.y,r=sqrtf(dx*dx+dy*dy);h+=.045f*expf(-powf((r-.075f)/.045f,2))-.035f*expf(-powf(r/.045f,2));return h-.045f;}
static float map(V p,int*m){float d=(p.z-sand(p.x,p.y))*.75f;*m=0;V q=v(p.x-A.x,p.y-A.y,p.z-A.z);float t=dt(q,AX);float a=dt(q,U1),b=dt(q,U2);float tt=t<0?0:t>LN?LN:t;float rr=.0125f+.0006f*sinf(t*60)+.0012f*ns(t*9,2);float e=sqrtf(a*a+b*b+(t-tt)*(t-tt))-rr;if(e<d){d=e;*m=1;}
 for(int k=0;k<2;k++){float c=k?LN-.36f:LN-.05f;float w=sqrtf(a*a+b*b)-.0165f-.0012f*fabsf(sinf(t*260));float g=fmaxf(w,fabsf(t-c)-.03f);if(g<d){d=g*.8f;*m=2;}}
 float c0=LN-.33f,c1=LN-.08f;for(int k=0;k<3;k++){float an=k*2.0944f+.5f;float pr=a*cosf(an)+b*sinf(an),pe=-a*sinf(an)+b*cosf(an);float s=(t-c0)/(c1-c0);float hh=.085f*(s<0?0:s>1?1:powf(s<0?0:s,.55f))*(1-.12f*ns(t*60,k));if(s>1)hh=0;float g=fmaxf(fmaxf(fabsf(pe+.012f*sinf(pr*30))-.0022f,pr-hh),fmaxf(-pr,fmaxf(c0-t,t-c1-.02f*(pr/.085f))));if(g<d){d=g*.6f;*m=3+k;}}return d;}
static float D(V p){int m;return map(p,&m);}
int main(){AX=no(v(.42f,-.10f,1));U1=no(cr(AX,v(0,1,0)));U2=cr(AX,U1);V cam=v(-.02f,-2.5f,.55f),ta=v(0,0,.50f);V f=no(v(ta.x-cam.x,ta.y-cam.y,ta.z-cam.z)),r=no(cr(f,v(0,0,1))),up=cr(r,f),sun=no(v(.75f,.25f,.62f));int W=1920,H=1080;unsigned char*im=malloc(W*H*4);
 #pragma omp parallel for schedule(dynamic,8)
 for(int py=0;py<H;py++)for(int px=0;px<W;px++){float R=0,G=0,B=0,A_=0;for(int s=0;s<9;s++){float u=(px+(s%3+.5f)/3-W/2.f)/H*.78f,w=-(py+(s/3+.5f)/3-H/2.f)/H*.78f;V d=no(ad(ad(f,r,u),up,w));float t=.5f;int m=0,hit=0;for(int k=0;k<420&&t<9;k++){float e=map(ad(cam,d,t),&m);if(e<.0004f*t){hit=1;break;}t+=e*.85f;}if(!hit)continue;V p=ad(cam,d,t);if(m==0&&p.y>3.2f)continue;float e=.0007f*t;V n=no(v(D(v(p.x+e,p.y,p.z))-D(v(p.x-e,p.y,p.z)),D(v(p.x,p.y+e,p.z))-D(v(p.x,p.y-e,p.z)),D(v(p.x,p.y,p.z+e))-D(v(p.x,p.y,p.z-e))));float c0,c1,c2;V q=v(p.x-A.x,p.y-A.y,p.z-A.z);float tt=dt(q,AX),a=dt(q,U1),b=dt(q,U2),an=atan2f(b,a);
  if(m==0){float g=.80f+.26f*ns(p.x*260,p.y*260)+.14f*(fb(p.x*5,p.y*5,3)-.5f);float sp=hs((int)floorf(p.x*330),(int)floorf(p.y*330));if(sp>.985f)g*=.62f;c0=.80f*g;c1=.675f*g;c2=.49f*g;}
  else if(m==1){float g=.72f+.5f*fb(tt*5,an*3,4)+.12f*sinf(an*7+tt*2);float nd=fabsf(fmodf(tt+.1f,.29f)-.145f);if(nd<.008f)g*=.55f;c0=.44f*g;c1=.285f*g;c2=.155f*g;}
  else if(m==2){c0=.62f;c1=.52f;c2=.36f;}
  else{float pr=sqrtf(a*a+b*b);float ba=.75f+.25f*sinf((tt*1.0f-pr*.8f)*330);float s=pr/.085f;c0=.86f*ba;c1=.82f*ba;c2=.74f*ba;if(s>.62f){c0=.34f*ba;c1=.22f*ba;c2=.15f*ba;}if(m==4){c0=.62f*ba;c1=.12f*ba;c2=.10f*ba;}}
  float nl=fmaxf(0,dt(n,sun));if(m>=3)nl=.35f+.65f*fabsf(dt(n,sun));float sh=1,q2=.006f;V o=ad(p,n,.002f);for(int k=0;k<80&&q2<4;k++){float g=D(ad(o,sun,q2));if(g<.0003f){sh=0;break;}sh=fminf(sh,40*g/q2);q2+=fmaxf(.004f,g*.85f);}
  float am=.32f+.25f*n.z;float l=1.45f*nl*sh;c0*=l*1.12f+am*.85f;c1*=l*1.0f+am*1.0f;c2*=l*.84f+am*1.25f;R+=c0;G+=c1;B+=c2;A_++;}
  unsigned char*o=im+4*(py*W+px);float q[3]={0,0,0};if(A_>0){q[0]=R/A_;q[1]=G/A_;q[2]=B/A_;}for(int k=0;k<3;k++){float z=q[k];z=z*(2.51f*z+.03f)/(z*(2.43f*z+.59f)+.14f);z=z>1?1:z;o[k]=powf(z,1/1.7f)*255;}o[3]=255*A_/9;}
 fwrite(im,1,W*H*4,stdout);}
