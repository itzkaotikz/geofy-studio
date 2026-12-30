#include <stdio.h>
#include <stdlib.h>
#include <math.h>
static float hs(int x,int y){unsigned h=x*374761393u+y*668265263u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777215.f;}
static float ns(float x,float y){int a=floorf(x),b=floorf(y);float u=x-a,v=y-b;u=u*u*u*(u*(u*6-15)+10);v=v*v*v*(v*(v*6-15)+10);float p=hs(a,b),q=hs(a+1,b),r=hs(a,b+1),s=hs(a+1,b+1);return p+(q-p)*u+(r-p)*v+(p-q-r+s)*u*v;}
static float fb(float x,float y,int o){float s=0,a=.5;for(int i=0;i<o;i++){s+=a*ns(x,y);a*=.5;float t=x*1.6f+y*1.2f;y=-x*1.2f+y*1.6f;x=t+5.3f;}return s;}
static int mode;static float ox;
static float H0(float x,float y){float r=1-fabsf(2*fb(x*.10f+ox,y*.13f+2.7f,5)-1);float up=(y-(mode?16:9))/14;up=up<0?0:up>1?1:up;up=up*up*(3-2*up);float near=mode?.10f*fb(x*.35f,y*.35f,3):.25f*fb(x*.3f,y*.3f,3);return near+up*(r*r*5.2f+.6f)*(1+.012f*y);}
static float H(float x,float y,float t){float h=H0(x,y);float up=(y-(mode?15:7))/4;up=up<0?0:up>1?1:up;float c=0;if(t<60)c=.20f*up*fb(x*3.1f,y*3.1f,3)+.05f*up*ns(x*11,y*11);return h+c;}
int main(int c,char**a){mode=atoi(a[1]);ox=atof(a[2]);float cz=atof(a[3]),lz=atof(a[4]),fov=atof(a[5]);float sx=atof(a[6]),sy=atof(a[7]),sz=atof(a[8]);float l=sqrtf(sx*sx+sy*sy+sz*sz);sx/=l;sy/=l;sz/=l;int W=1920,HH=1080;unsigned char*im=malloc(W*HH*4);
 #pragma omp parallel for schedule(dynamic,8)
 for(int py=0;py<HH;py++)for(int px=0;px<W;px++){float R=0,G=0,B=0,A=0;for(int s=0;s<4;s++){float u=(px+(s%2+.5f)/2-W/2.f)/HH*fov,v=-(py+(s/2+.5f)/2-HH/2.f)/HH*fov;float dx=u,dy=1,dz=v+lz;float n=sqrtf(dx*dx+dy*dy+dz*dz);dx/=n;dy/=n;dz/=n;float t=.3f,pt=t;int hit=0;float x,y,z,h;for(int k=0;k<700&&t<75;k++){x=dx*t;y=dy*t;z=cz+dz*t;h=H(x,y,t);if(z<h){hit=1;break;}pt=t;t+=fmaxf(.004f*t+.002f,(z-h)*.4f);}
  if(!hit)continue;for(int k=0;k<9;k++){float q=(pt+t)/2;x=dx*q;y=dy*q;z=cz+dz*q;if(z<H(x,y,t))t=q;else pt=q;}
  float e=.004f*t+.003f;float nx=H(x-e,y,t)-H(x+e,y,t),ny=H(x,y-e,t)-H(x,y+e,t),nz=2*e;n=sqrtf(nx*nx+ny*ny+nz*nz);nx/=n;ny/=n;nz/=n;float d=nx*sx+ny*sy+nz*sz;if(d<0)d=0;float sh=1,q=.3f;for(int k=0;k<40&&q<16;k++){float g=z+sz*q-H0(x+sx*q,y+sy*q);if(g<0){sh=.15f;break;}q+=fmaxf(.15f,g*.5f);}d*=sh;
  float m=fb(x*1.3f,y*1.3f,4);float up=(y-(mode?15:7))/4;up=up<0?0:up>1?1:up;float f1=.75f+.5f*ns(x*7,y*7);float cr=.20f+.10f*m,cg=.27f+.10f*m,cb=.11f+.05f*m;cr*=f1;cg*=f1;cb*=f1;
  if(up<1){float gr=.7f+.6f*fb(x*26,y*7,3)*(.6f+.8f*ns(x*90,y*22));float ar=(.42f+.16f*m)*gr,ag=(.44f+.10f*m)*gr,ab=(.19f+.06f*m)*gr;cr=ar+(cr-ar)*up;cg=ag+(cg-ag)*up;cb=ab+(cb-ab)*up;}
  float amb=.55f+.35f*nz;float r=cr*(.62f*amb+1.75f*d),g=cg*(.72f*amb+1.45f*d),b=cb*(.95f*amb+1.0f*d);
  float fo=1-expf(-fmaxf(0,t-6)*.030f);float mist=expf(-fmaxf(0,z-.25f)*1.1f)*(1-expf(-fmaxf(0,t-9)*.09f));fo=1-(1-fo)*(1-.80f*mist);r+=(.86f-r)*fo;g+=(.87f-g)*fo;b+=(.86f-b)*fo;R+=r;G+=g;B+=b;A+=1;}
  unsigned char*o=im+4*(py*W+px);float v[3]={0,0,0};if(A>0){v[0]=R/A;v[1]=G/A;v[2]=B/A;}for(int k=0;k<3;k++){float q=v[k];q=q>1?1:q;o[k]=powf(q,.82f)*255;}o[3]=255*A/4;}
 fwrite(im,1,W*HH*4,stdout);}
