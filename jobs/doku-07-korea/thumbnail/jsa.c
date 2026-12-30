#include <stdio.h>
#include <stdlib.h>
#include <math.h>
typedef struct{float x,y,z;}V;
static V v(float a,float b,float c){V r={a,b,c};return r;}static V ad(V a,V b,float t){return v(a.x+b.x*t,a.y+b.y*t,a.z+b.z*t);}static float dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}static V no(V a){float l=1/sqrtf(dt(a,a));return v(a.x*l,a.y*l,a.z*l);}
static float hs(int x,int y){unsigned h=x*374761393u+y*668265263u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777215.f;}
static float ns(float x,float y){int a=floorf(x),b=floorf(y);float u=x-a,w=y-b;u=u*u*(3-2*u);w=w*w*(3-2*w);float p=hs(a,b),q=hs(a+1,b),r=hs(a,b+1),s=hs(a+1,b+1);return p+(q-p)*u+(r-p)*w+(p-q-r+s)*u*w;}
static float fb(float x,float y,int o){float s=0,a=.5;for(int i=0;i<o;i++){s+=a*ns(x,y);a*=.5;float t=x*1.6f+y*1.2f;y=-x*1.2f+y*1.6f;x=t+5.3f;}return s;}
static float bx(V p,V c,V h,float r){float x=fabsf(p.x-c.x)-h.x+r,y=fabsf(p.y-c.y)-h.y+r,z=fabsf(p.z-c.z)-h.z+r;float X=fmaxf(x,0),Y=fmaxf(y,0),Z=fmaxf(z,0);return sqrtf(X*X+Y*Y+Z*Z)+fminf(fmaxf(x,fmaxf(y,z)),0)-r;}
static float mod3(float y,float P){return y-P*roundf(y/P);}
#define HX 5.0f
#define HW 2.9f
static float map(V p,int*m){float d=p.z,e;*m=0;
 #define U(E,M) e=E;if(e<d){d=e;*m=M;}
 U(bx(p,v(0,0,.05f),v(2.15f,.27f,.09f),.02f),1)
 float sx=p.x<0?-1:1;V q=v(p.x*sx-HX,p.y,p.z);
 float hb=bx(q,v(0,0,1.4f),v(HW,9,1.4f),.02f);
 if(hb<.6f){float wy=mod3(q.y-1.1f,3.0f);float w=bx(v(q.x,wy,q.z),v(-HW,0,1.55f),v(.09f,.62f,.52f),.01f);if(fabsf(q.y)<8.2f&&(p.x>0))hb=fmaxf(hb,-w);}
 U(hb,2)
 {float wy=mod3(q.y-1.1f,3.0f);if(fabsf(q.y)<8.2f&&(p.x>0)){U(bx(v(q.x,wy,q.z),v(-HW+.07f,0,1.55f),v(.01f,.62f,.52f),0),3)
  float fr=bx(v(q.x,wy,q.z),v(-HW+.0f,0,1.55f),v(.045f,.68f,.58f),.01f);fr=fmaxf(fr,-bx(v(q.x,wy,q.z),v(-HW,0,1.55f),v(.3f,.61f,.51f),0));float cr=fminf(bx(v(q.x,wy,q.z),v(-HW+.03f,0,1.55f),v(.025f,.022f,.52f),0),bx(v(q.x,wy,q.z),v(-HW+.03f,0,1.72f),v(.025f,.62f,.02f),0));U(fminf(fr,cr),4)}}
 U(bx(q,v(0,0,.14f),v(HW+.04f,9.03f,.15f),.02f),5)
 {float ax=fabsf(q.x);float rf=fmaxf((q.z-(2.8f+(HW+.45f-ax)*.32f))*.952f,fmaxf(ax-HW-.45f,fabsf(q.y)-9.4f));rf=fmaxf(rf,-((q.z-(2.68f+(HW+.45f-ax)*.32f))*.952f));U(rf,6) float gb=fmaxf((q.z-(2.7f+(HW+.45f-ax)*.32f))*.952f,fmaxf(ax-HW,fabsf(q.y)-9));U(fmaxf(gb,2.7f-q.z),2)}
 U(bx(v(q.x,q.y,q.z),v(-HW-.42f,0,2.74f),v(.06f,9.4f,.06f),.03f),4)
 if(p.y>20){V b=v(p.x+1.f,p.y-62,p.z);float g=bx(b,v(0,0,5),v(19,6,5.2f),.05f);if(g<1.5f){float cx=mod3(b.x,3.2f),cz=mod3(b.z-2.2f,3.3f);if(fabsf(b.x)<17.5f&&b.z<10)g=fmaxf(g,-bx(v(cx,b.y,cz),v(0,-6,0),v(1.15f,.7f,1.05f),.0f));}U(g,7) U(bx(b,v(0,0,10.6f),v(20,7,.35f),.05f),7) U(bx(b,v(0,-9,.7f),v(12,3.f,.7f),.02f),7)}
 return d;}
static float D(V p){int m;return map(p,&m);}
int main(){int W=1920,H=1080;unsigned char*im=malloc(W*H*4);V cam=v(.55f,-5.3f,1.62f),sun=no(v(.62f,-.62f,.80f));float yaw=.10f*-1,fov=1.02f;
 #pragma omp parallel for schedule(dynamic,8)
 for(int py=0;py<H;py++)for(int px=0;px<W;px++){float R=0,G=0,B=0,A=0;for(int s=0;s<4;s++){float u=(px+(s%2+.5f)/2-W/2.f)/H*fov,w=-(py+(s/2+.5f)/2-H*.40f)/H*fov;V d=no(v(u*cosf(yaw)-sinf(yaw)*-1.f*0+sinf(yaw),cosf(yaw)-u*sinf(yaw),w));
  float t=.05f;int m=0,hit=0;for(int k=0;k<260&&t<130;k++){float e=map(ad(cam,d,t),&m);if(e<.0006f*t){hit=1;break;}t+=e*.9f;}
  if(!hit)continue;V p=ad(cam,d,t);float e=.0012f*t+.0008f;V n=no(v(D(v(p.x+e,p.y,p.z))-D(v(p.x-e,p.y,p.z)),D(v(p.x,p.y+e,p.z))-D(v(p.x,p.y-e,p.z)),D(v(p.x,p.y,p.z+e))-D(v(p.x,p.y,p.z-e))));
  float sx=p.x<0?-1:1,rx=p.x*sx-HX;float cr=.5,cg=.5,cb=.5;
  if(m==0){float in=fabsf(p.x)<2.1f&&fabsf(p.y)<9.f;float a=fb(p.x*2,p.y*2,4),g=ns(p.x*70,p.y*70)*.6f+ns(p.x*33,p.y*33)*.4f;float f=fminf(1,9/t);g=.5f+(g-.5f)*f;if(in&&p.y<0){cr=.40f;cg=.385f;cb=.36f;}else if(in){cr=.62f;cg=.55f;cb=.43f;}else{cr=.55f;cg=.52f;cb=.46f;}float k=(.80f+.3f*a)*(.62f+.76f*g);cr*=k;cg*=k;cb*=k;if(t<14){float ee=.006f;float h0=ns(p.x*45,p.y*45),h1=ns((p.x+ee)*45,p.y*45),h2=ns(p.x*45,(p.y+ee)*45);n=no(v(-(h1-h0)*1.1f*f,-(h2-h0)*1.1f*f,1));}}
  if(m==1){float a=fb(p.x*5,p.y*5,5);float k=.74f+.34f*a+.05f*ns(p.x*90,p.y*90);cr=.74f*k;cg=.72f*k;cb=.67f*k;}
  if(m==2){float a=fb(p.y*1.3f,p.z*1.3f,4),st=fb(p.y*9,p.z*.7f,3);float k=.86f+.18f*a-.10f*st;cr=.115f*k;cg=.335f*k;cb=.60f*k;float g=mod3(p.y,1.f);if(fabsf(g)<.008f){cr*=.6f;cg*=.6f;cb*=.6f;}float dirt=expf(-(p.z-.3f)*2.8f)*.35f*(.5f+a);cr+=(.42f-cr)*dirt;cg+=(.42f-cg)*dirt;cb+=(.40f-cb)*dirt;}
  if(m==3){cr=.05f;cg=.07f;cb=.09f;}
  if(m==4){cr=.80f;cg=.82f;cb=.82f;}
  if(m==5){float a=fb(p.y*3,p.z*6,4);cr=cg=.50f*(.8f+.4f*a);cb=.47f*(.8f+.4f*a);}
  if(m==6){float g=fabsf(mod3(p.y,.35f));cr=.30f;cg=.36f;cb=.42f;if(g<.03f){cr*=.7f;cg*=.7f;cb*=.7f;}}
  if(m==7){cr=.52f;cg=.50f;cb=.46f;if(p.y<56.8f+0&&p.y>56.55f){cr=.18f;cg=.22f;cb=.26f;}}
  float nl=dt(n,sun);if(nl<0)nl=0;float sh=1,q=.02f;V o=ad(p,n,.004f*t+.004f);if(nl>0)for(int k=0;k<70&&q<25;k++){float g=D(ad(o,sun,q));if(g<.0008f){sh=0;break;}sh=fminf(sh,28*g/q);q+=fmaxf(.012f,g*.9f);}
  float ao=0,sc=1;for(int k=1;k<=5;k++){float h=.13f*k;ao+=(h-D(ad(p,n,h)))*sc;sc*=.6f;}ao=1-1.25f*ao;ao=ao<.12f?.12f:ao>1?1:ao;
  float sk=.55f+.45f*n.z,bo=fmaxf(0,.35f-.35f*n.z);float r=cr*(1.75f*nl*sh+ao*(.42f*sk+.30f*bo)),g=cg*(1.60f*nl*sh+ao*(.52f*sk+.26f*bo)),b=cb*(1.32f*nl*sh+ao*(.68f*sk+.20f*bo));
  if(m==3||m==2){V rf=ad(d,n,-2*dt(d,n));float f=powf(1+fminf(0,dt(d,n)),4)*(m==3?.9f:.16f)+(m==3?.12f:0);r+=f*.68f;g+=f*.76f;b+=f*.84f;(void)rf;}
  float fo=1-expf(-fmaxf(0,t-12)*.0085f);r+=(.88f-r)*fo;g+=(.87f-g)*fo;b+=(.84f-b)*fo;R+=r;G+=g;B+=b;A++;}
  unsigned char*o=im+4*(py*W+px);float c[3]={0,0,0};if(A>0){c[0]=R/A;c[1]=G/A;c[2]=B/A;}for(int k=0;k<3;k++){float q=c[k];q=q*(2.51f*q+.03f)/(q*(2.43f*q+.59f)+.14f);q=q>1?1:q;o[k]=powf(q,1/1.75f)*255;}o[3]=255*A/4;}
 fwrite(im,1,W*H*4,stdout);}
