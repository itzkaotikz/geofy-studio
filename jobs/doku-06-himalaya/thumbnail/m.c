#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define N 2048
static float hm[N][N]; typedef struct{float x,y,z;}V;
static float hs(int x,int y){unsigned h=x*374761393u+y*668265263u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777215.f;}
static float ns(float x,float y){int a=floorf(x),b=floorf(y);float u=x-a,v=y-b;u=u*u*u*(u*(u*6-15)+10);v=v*v*v*(v*(v*6-15)+10);float p=hs(a,b),q=hs(a+1,b),r=hs(a,b+1),s=hs(a+1,b+1);return p+(q-p)*u+(r-p)*v+(p-q-r+s)*u*v;}
static float ridge(float x,float y,int o){float s=0,a=.5,w=1;for(int i=0;i<o;i++){float n=1-fabsf(2*ns(x,y)-1);n*=n;n*=w;w=n*1.8f;if(w>1)w=1;s+=n*a;a*=.5;float t=x*1.6f+y*1.2f;y=-x*1.2f+y*1.6f;x=t+3.1f;}return s;}
static float peak(float x,float y,float cx,float cy,float h,float w,float rot,float sh){float dx=x-cx,dy=y-cy,r=sqrtf(dx*dx+dy*dy),t=atan2f(dy,dx)+rot;float k=.80f+.20f*cosf(3*t);k+=.05f*cosf(7*t+1);float d=r/(w*k);float v=h*(1-powf(d,sh));return v;}
static float H(float x,float y){float wx=x+.06f*(ns(x*4,y*4)-.5f),wy=y+.06f*(ns(x*4+9,y*4+5)-.5f);
 float m=peak(wx,wy,0,0,1.0f,1.25f,.2f,.97f);{float q=sqrtf(wx*wx+wy*wy);m-=.05f*expf(-q*q*160);}
 float b=peak(wx,wy,-1.0f,.25f,.56f,.8f,1.6f,.95f),c=peak(wx,wy,1.0f,.2f,.60f,.8f,.2f,.95f),d=peak(wx,wy,-.75f,1.25f,.62f,.9f,2.4f,.95f),e=peak(wx,wy,.8f,1.35f,.64f,.9f,.9f,.95f);
 float v=fmaxf(m,fmaxf(b,fmaxf(c,fmaxf(d,e)))); if(v<0)v=0;
 float r=ridge(x*2.6f+4,y*2.6f+7,8); float am=.27f*(1-.72f*expf(-(x*x+y*y)*14)); 
 return v+am*(r-.45f)+.0f;}
#define X0 -2.2f
#define SP 4.4f
static float S(float x,float y){float u=(x-X0)/SP*(N-1),v=(y-X0)/SP*(N-1);if(u<0||v<0||u>=N-2||v>=N-2)return -1;int a=u,b=v;u-=a;v-=b;return hm[b][a]*(1-u)*(1-v)+hm[b][a+1]*u*(1-v)+hm[b+1][a]*(1-u)*v+hm[b+1][a+1]*u*v;}
int main(int c,char**a){float sx=atof(a[1]),sy=atof(a[2]),sz=atof(a[3]);float lx=atof(a[4]);/*look x*/float lz=atof(a[5]),fov=atof(a[6]);int warm=atoi(a[7]);
 for(int j=0;j<N;j++)for(int i=0;i<N;i++)hm[j][i]=H(X0+SP*i/(N-1),X0+SP*j/(N-1));
 int W=1920,HH=1080,SS=2;unsigned char*im=malloc(W*HH*4);float l=sqrtf(sx*sx+sy*sy+sz*sz);sx/=l;sy/=l;sz/=l;
 float ex=lx*.3f,ey=-2.15f,ez=.78f;
 for(int py=0;py<HH;py++)for(int px=0;px<W;px++){float R=0,G=0,B=0,A=0;for(int s=0;s<SS*SS;s++){float u=(px+(s%SS+.5f)/SS-W/2.f)/HH*fov,v=-(py+(s/SS+.5f)/SS-HH/2.f)/HH*fov;
  float dx=u+lx,dy=2.15f,dz=v*1+lz;float n=sqrtf(dx*dx+dy*dy+dz*dz);dx/=n;dy/=n;dz/=n;float t=.3f;int hit=0;float x,y,z,h=0,pt=t;for(int k=0;k<900&&t<4.6f;k++){x=ex+dx*t;y=ey+dy*t;z=ez+dz*t;h=S(x,y);if(z<h){hit=1;break;}pt=t;t+=fmaxf(.0012f,(z-h)*.35f);}
  if(!hit)continue;for(int k=0;k<8;k++){float q=(pt+t)/2;x=ex+dx*q;y=ey+dy*q;z=ez+dz*q;if(z<S(x,y))t=q;else pt=q;}
  float e=.0032f;float nx=S(x-e,y)-S(x+e,y),ny=S(x,y-e)-S(x,y+e),nz=2*e;n=sqrtf(nx*nx+ny*ny+nz*nz);nx/=n;ny/=n;nz/=n;float E=.02f;float bx=S(x-E,y)-S(x+E,y),by=S(x,y-E)-S(x,y+E),bz=2*E;n=sqrtf(bx*bx+by*by+bz*bz);bz/=n;
  float df=nx*sx+ny*sy+nz*sz;if(df<0)df=0;float sh=1;float q=.012f;for(int k=0;k<120&&q<1.6f;k++){float g=z+sz*q-S(x+sx*q,y+sy*q);if(g<0){sh=0;break;}float w=g*22/q;if(w<sh)sh=w;q+=fmaxf(.005f,g*.5f);}
  df*=sh;float sn=(nz-.47f+.10f*(ns(x*41+z*17,z*47-x*13)-.5f)+.08f*(ns(x*97-z*31,z*89+x*37)-.5f)+.06f*(ns(x*211+z*53,z*197)-.5f)+.10f*(z-.3f))*7;sn=sn<0?0:sn>1?1:sn;float st=.80f+.22f*ns(x*8,z*75+x*9)+.2f*ns(x*130,z*160+x*30);
  float rr=.36f*st,rg=.31f*st,rb=.29f*st; float yb=expf(-powf((z-.80f-.02f*x)/.030f,2));rr+=.26f*yb;rg+=.17f*yb;rb+=.02f*yb;
  float cr=rr+(.95f-rr)*sn,cg=rg+(.97f-rg)*sn,cb=rb+(1.0f-rb)*sn;
  float Lr=warm?1.55f:1.40f,Lg=warm?1.18f:1.34f,Lb=warm?.72f:1.24f;float amb=.42f+.25f*bz;float ar=.42f*amb*1.6f,ag=.58f*amb*1.6f,ab=.92f*amb*1.6f;
  float r=cr*(ar+Lr*df),g=cg*(ag+Lg*df),b=cb*(ab+Lb*df);float f=1-expf(-fmaxf(0,t-1.7f)*.55f);float lo=fmaxf(0,.35f-z)*1.0f;f=fminf(.85f,f+lo);r+=(.62f-r)*f;g+=(.80f-g)*f;b+=(.96f-b)*f;R+=r;G+=g;B+=b;A+=1;}
  unsigned char*o=im+4*(py*W+px);if(A>0){float v[3]={R/A,G/A,B/A};for(int k=0;k<3;k++){float q=v[k];q=q/(1+.18f*q*q);q=powf(q<0?0:q>1?1:q,.88f);o[k]=q*255;}}else o[0]=o[1]=o[2]=0;o[3]=255*A/(SS*SS);}
 fwrite(im,1,W*HH*4,stdout);}
