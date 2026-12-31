#include <stdio.h>
#include <stdlib.h>
#include <math.h>
static float hs(int x,int y){unsigned h=x*374761393u+y*668265263u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777215.f;}
static float ns(float x,float y){int a=floorf(x),b=floorf(y);float u=x-a,w=y-b;u=u*u*(3-2*u);w=w*w*(3-2*w);float p=hs(a,b),q=hs(a+1,b),r=hs(a,b+1),s=hs(a+1,b+1);return p+(q-p)*u+(r-p)*w+(p-q-r+s)*u*w;}
static float wv(float x,float y,float t){float s=0,a=.5,f=.55;int o=t<40?6:t<120?4:3;for(int i=0;i<o;i++){float n=ns(x*f*.62+i*7,y*f*1.25+i*3);n=1-fabsf(2*n-1);s+=a*n*n;a*=.52f;f*=2.05f;float q=x*.9f+y*.436f;y=-x*.436f+y*.9f;x=q;}return s;}
static void sky(float az,float el,float*c){float e=el<0?0:el;float t=1-expf(-e*5.5f);float a[3]={.98f,.78f,.58f},b[3]={.45f,.60f,.74f};for(int k=0;k<3;k++)c[k]=a[k]+(b[k]-a[k])*t;float d=sqrtf((az-.27f)*(az-.27f)+(el-.045f)*(el-.045f)*1.4f);float g=expf(-d*d*22)*.55f+expf(-d*d*700)*1.6f;c[0]+=g;c[1]+=g*.80f;c[2]+=g*.52f;}
int main(){int W=1920,H=1080;unsigned char*im=malloc(W*H*3);
 #pragma omp parallel for schedule(dynamic,8)
 for(int py=0;py<H;py++)for(int px=0;px<W;px++){float C[3]={0,0,0};for(int s=0;s<6;s++){float u=(px+hs(px*7+s,py)-W/2.f)/H*.72f,v=-(py+hs(px,py*5+s)-600)/H*.72f;float c[3];if(v>0){sky(u,v,c);}else{float t=2.2f/(-v+1e-5f);if(t>900)t=900;float x=u*t,y=t;float e=.02f+.0025f*t;float h0=wv(x,y,t);float am=.42f/(1+t*.012f);float nx=-(wv(x+e,y,t)-h0)/e*am,ny=-(wv(x,y+e,t)-h0)/e*am;float l=1/sqrtf(nx*nx+ny*ny+1);nx*=l;ny*=l;float nz=l;float L=1/sqrtf(u*u+1+v*v);float dx=u*L,dy=L,dz=v*L;float dn=dx*nx+dy*ny+dz*nz;float rx=dx-2*dn*nx,ry=dy-2*dn*ny,rz=dz-2*dn*nz;if(rz<0)rz=-rz*.4f;float r[3];sky(rx/fmaxf(ry,.2f),rz/fmaxf(ry,.2f),r);float f=.03f+.97f*powf(1-fmaxf(0,-dn),5);float d[3]={.035f,.12f,.17f};for(int k=0;k<3;k++)c[k]=d[k]+(fminf(r[k],1.9f)-d[k])*fminf(1,f*1.05f+.05f);float fo=1-expf(-t*.0042f);float z[3];sky(u,0.002f,z);for(int k=0;k<3;k++)c[k]+=(z[k]*.93f-c[k])*fo;}for(int k=0;k<3;k++)C[k]+=c[k];}
  for(int k=0;k<3;k++){float q=C[k]/6;q=q>1.15f?1.15f:q;q=q/1.15f;im[3*(py*W+px)+k]=powf(q,.86f)*255;}}
 fwrite(im,1,W*H*3,stdout);}
