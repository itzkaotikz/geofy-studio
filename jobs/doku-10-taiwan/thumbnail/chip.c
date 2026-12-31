#include <stdio.h>
#include <stdlib.h>
#include <math.h>
typedef struct{float x,y,z;}V;static unsigned char*TM;static int TW=512,TH;
static V v(float a,float b,float c){V r={a,b,c};return r;}static V ad(V a,V b,float t){return v(a.x+b.x*t,a.y+b.y*t,a.z+b.z*t);}static float dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}static V no(V a){float l=1/sqrtf(dt(a,a));return v(a.x*l,a.y*l,a.z*l);}static V cr(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static float hs(int x,int y){unsigned h=x*374761393u+y*668265263u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777215.f;}
static float ns(float x,float y){int a=floorf(x),b=floorf(y);float u=x-a,w=y-b;u=u*u*(3-2*u);w=w*w*(3-2*w);float p=hs(a,b),q=hs(a+1,b),r=hs(a,b+1),s=hs(a+1,b+1);return p+(q-p)*u+(r-p)*w+(p-q-r+s)*u*w;}
static float fb(float x,float y,int o){float s=0,a=.5;for(int i=0;i<o;i++){s+=a*ns(x,y);a*=.5;x=x*2+5.3f;y=y*2+1.7f;}return s;}
static float bx(V p,float hx,float hy,float hz,float r){float x=fabsf(p.x)-hx+r,y=fabsf(p.y)-hy+r,z=fabsf(p.z)-hz+r;float X=fmaxf(x,0),Y=fmaxf(y,0),Z=fmaxf(z,0);return sqrtf(X*X+Y*Y+Z*Z)+fminf(fmaxf(x,fmaxf(y,z)),0)-r;}
static float tex(float x,float y){/*Insel auf dem Deckel*/float s=.88f;float u=(x/(s*TW/(float)TH)+.5f)*TW,w=(.5f-y/s)*TH;if(u<1||w<1||u>TW-2||w>TH-2)return 0;int a=u,b=w;float f=u-a,g=w-b;return ((TM[b*TW+a]*(1-f)+TM[b*TW+a+1]*f)*(1-g)+(TM[(b+1)*TW+a]*(1-f)+TM[(b+1)*TW+a+1]*f)*g)/255.f;}
static V loc(V p){float c=cosf(.42f),s=sinf(.42f);p.x-=.72f;return v(p.x*c+p.y*s,-p.x*s+p.y*c,p.z);}
static float map(V q,int*m){V p=loc(q);float d=q.z,e;*m=0;e=bx(v(p.x,p.y,p.z-.05f),.86f,.86f,.045f,.012f);if(e<d){d=e;*m=1;}e=bx(v(p.x,p.y,p.z-.125f),.70f,.70f,.05f,.02f);if(e<d){d=e;*m=2;}e=bx(v(p.x,p.y,p.z-.185f),.60f,.60f,.03f,.014f);if(e<d){if(p.z>.18f)e+=.007f*tex((q.x-.72f)*.86f+.02f,q.y*.86f);d=e;*m=2;}
 return d;}
static float D(V p){int m;return map(p,&m);}
static void env(V d,float*c){float t=d.z<0?0:d.z;c[0]=.55f+.35f*t;c[1]=.62f+.34f*t;c[2]=.70f+.32f*t;float s=expf(-powf((d.x*.8f+d.y*.35f-.35f)/.20f,2))*1.3f*(t>.1f);c[0]+=s;c[1]+=s*.93f;c[2]+=s*.8f;if(d.z<0){c[0]=.60f;c[1]=.57f;c[2]=.50f;}}
int main(int ac,char**av){TH=atoi(av[1]);TM=malloc(TW*TH);FILE*f_=fopen("m.raw","rb");fread(TM,1,TW*TH,f_);V cam=v(-.12f,-2.75f,2.0f),ta=v(-.02f,.02f,.10f);V f=no(v(ta.x-cam.x,ta.y-cam.y,ta.z-cam.z)),r=no(cr(f,v(0,0,1))),up=cr(r,f),sun=no(v(.70f,.42f,.72f));int W=1920,H=1080;unsigned char*im=malloc(W*H*3);
 #pragma omp parallel for schedule(dynamic,8)
 for(int py=0;py<H;py++)for(int px=0;px<W;px++){float R[3]={0,0,0};for(int s=0;s<6;s++){float u=(px+hs(px*3+s,py)-W/2.f)/H*.74f,w=-(py+hs(px,py*3+s)-H/2.f)/H*.74f;V d=no(ad(ad(f,r,u),up,w));float t=1.2f;int m=0,hit=0;for(int k=0;k<260&&t<30;k++){float e=map(ad(cam,d,t),&m);if(e<.00025f*t){hit=1;break;}t+=e*.92f;}float c[3]={.80f,.78f,.72f};if(hit){V p=ad(cam,d,t);float e=.0011f;V n=no(v(D(v(p.x+e,p.y,p.z))-D(v(p.x-e,p.y,p.z)),D(v(p.x,p.y+e,p.z))-D(v(p.x,p.y-e,p.z)),D(v(p.x,p.y,p.z+e))-D(v(p.x,p.y,p.z-e))));V q=loc(p);float sh=1,z=.004f;V o=ad(p,n,.002f);for(int k=0;k<70&&z<3;k++){float g=D(ad(o,sun,z));if(g<.0002f){sh=0;break;}sh=fminf(sh,16*g/z);z+=fmaxf(.004f,g*.8f);}float ao=0,sc=1;for(int k=1;k<=5;k++){float h=.04f*k;ao+=(h-D(ad(p,n,h)))*sc;sc*=.6f;}ao=1-3.2f*ao;ao=ao<.1f?.1f:ao>1?1:ao;float nl=fmaxf(0,dt(n,sun))*sh;V rf=ad(d,n,-2*dt(d,n));float ev[3];
   if(m==0){float g=.92f+.10f*fb(p.x*1.4f,p.y*9,4)+.05f*ns(p.x*160,p.y*160);float a[3]={.60f*g,.575f*g,.52f*g};for(int k=0;k<3;k++)c[k]=a[k]*(.95f*nl+ao*.42f);}
   else if(m==1){float ax=fabsf(q.x),ay=fabsf(q.y);float a[3]={.05f,.23f,.17f};float sp=.12f;float mx=fmaxf(ax,ay),mn=fminf(ax,ay);float gp=fabsf(mn-.052f*roundf(mn/.052f));if(mx>.755f&&mx<.83f&&gp<.017f&&n.z>.7f){a[0]=.86f;a[1]=.62f;a[2]=.24f;sp=.55f;}else{float tr=fabsf(sinf(q.x*60)*.5f+sinf(q.y*60)*.5f);if(tr<.05f){a[1]*=1.35f;a[2]*=1.3f;}}env(rf,ev);for(int k=0;k<3;k++)c[k]=a[k]*(1.25f*nl+ao*.6f)+sp*ev[k]*(sp>.3f?a[k]:.35f)*ao;}
   else{float br=.02f*(ns(q.x*7,q.y*420)-.5f);V n2=no(v(n.x+br*2,n.y+br,n.z));rf=ad(d,n2,-2*dt(d,n2));env(rf,ev);float tx=(q.z>.18f)?tex((p.x-.72f)*.86f+.02f,p.y*.86f):0;float a[3]={.62f,.65f,.69f};if(tx>.5f){a[0]=.10f;a[1]=.36f;a[2]=.20f;}V hv=no(v(sun.x-d.x,sun.y-d.y,sun.z-d.z));float sp=powf(fmaxf(0,dt(n2,hv)),60)*.9f*sh;for(int k=0;k<3;k++)c[k]=a[k]*(ev[k]*.62f*ao+.38f*nl)+sp*a[k];}
  }for(int k=0;k<3;k++)R[k]+=c[k];}
  for(int k=0;k<3;k++){float q=R[k]/6;q=q*(2.51f*q+.03f)/(q*(2.43f*q+.59f)+.14f);q=q>1?1:q;im[3*(py*W+px)+k]=powf(q,1/1.55f)*255;}}
 fwrite(im,1,W*H*3,stdout);}
