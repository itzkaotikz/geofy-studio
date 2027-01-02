#include <stdio.h>
#include <stdlib.h>
#include <math.h>
typedef struct{float x,y,z;}V;
static V v(float x,float y,float z){V r={x,y,z};return r;}static V ad(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);}static V sb(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}static V ml(V a,float s){return v(a.x*s,a.y*s,a.z*s);}static float dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}static float ln(V a){return sqrtf(dt(a,a));}static V nm(V a){return ml(a,1/ln(a));}static float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
static float hs(int x,int y){unsigned h=x*374761393u+y*668265263u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777215.f;}
static float ns(float x,float y){int a=floorf(x),b=floorf(y);float u=x-a,w=y-b;u=u*u*(3-2*u);w=w*w*(3-2*w);float p=hs(a,b),q=hs(a+1,b),r=hs(a,b+1),s=hs(a+1,b+1);return p+(q-p)*u+(r-p)*w+(p-q-r+s)*u*w;}
static int S;static int mt;static V lp;
#pragma omp threadprivate(mt,lp)
static float fb(float x,float y){return .5f*ns(x,y)+.25f*ns(x*2.1f+5,y*2.1f)+.125f*ns(x*4.3f,y*4.3f+9)+.0625f*ns(x*8.7f,y*8.7f);}
#define M(d,m,q) {float _d=d;if(_d<D){D=_d;mt=m;lp=q;}}
static float cap(V p,V a,V b,float r){V pa=sb(p,a),ba=sb(b,a);float h=cl(dt(pa,ba)/dt(ba,ba),0,1);return ln(sb(pa,ml(ba,h)))-r;}
static float bx(V p,float x,float y,float z){float a=fabsf(p.x)-x,b=fabsf(p.y)-y,c=fabsf(p.z)-z;float m=fmaxf(a,fmaxf(b,c));if(m<0)return m;a=fmaxf(a,0);b=fmaxf(b,0);c=fmaxf(c,0);return sqrtf(a*a+b*b+c*c);}
static V ry(V p,float a){float c=cosf(a),s=sinf(a);return v(c*p.x-s*p.z,p.y,s*p.x+c*p.z);}
static float rdg(float x,float y){return 1-fabsf(2*ns(x,y)-1);}
static float mh(float x,float z){/* Bergkette */float k=cl((z-16)/16,0,1);float h=0,a=1,f=.085f,w=1;for(int i=0;i<5;i++){float r=rdg(x*f+7.3f+(S==1?4:0),z*f+1.7f);r*=r;h+=a*r*w;w=cl(r*1.4f,0,1);a*=.36f;f*=2.07f;}return k*(h*(S==1?6.5f:11.f)-1.0f)+(1-k)*-.5f;}
static float gr(float x,float z){if(S==1){float ax=fabsf(x-1.3f+.25f*sinf(z*.3f))-4.6f;float b=ax>0?1.05f*(1-expf(-ax*1.6f)):-1.2f*(1-expf(ax*1.2f));return b+.10f*ns(x*.9f,z*.9f)+.02f*z;}return .5f*ns(x*.16f+1,z*.16f)+.05f*ns(x*1.3f,z*1.3f)-.25f+.02f*fmaxf(z,0);}
static float tree(V p,float h){float r=sqrtf(p.x*p.x+p.z*p.z);if(r>h)return r-h*.6f;float y=cl(p.y/h,0,1);float an=atan2f(p.z,p.x);float w=h*.27f*(1-y)*(1-.28f*fmodf(y*7,1))+.03f*sinf(an*9+y*40)*(1-y);float d=(r-w)*.45f;float yy=fmaxf(p.y-h,.12f*h-p.y);return fmaxf(d,yy);}
static const float TR0[9][3]={{-2.6f,9,2.4f},{-1.5f,10.5f,2.7f},{6.6f,8,2.9f},{7.7f,9.5f,2.5f},{5.6f,11,2.3f},{-4.1f,11,2.6f},{-.4f,12,2.2f},{9.0f,9,3.0f},{-6.3f,10,2.9f}};
static float mp(V p){float D=(p.y-gr(p.x,p.z))*.8f;mt=0;lp=p;
 if(p.z>13){float d=(p.y-mh(p.x,p.z))*.15f;M(d,1,p)}else{float d=13.2f-p.z;if(d<D)D=D<d?D:fmaxf(d,.05f)>D?D:d+.05f;}
 if(S==0){ for(int i=0;i<9;i++){V q=sb(p,v(TR0[i][0],gr(TR0[i][0],TR0[i][1]),TR0[i][1]));M(tree(q,TR0[i][2]),12,q)}
  V q=ry(sb(p,v(2.15f,.0f,2.6f)),.42f);float sl=.52f,n=1/sqrtf(1+sl*sl),top=2.72f;
  float e=(q.y+fabsf(q.x)*sl-top)*n;float wall=fmaxf(fmaxf(fabsf(q.x)-1.75f,e+.02f),fmaxf(fabsf(q.z)-1.5f,-q.y-1));
  /* Schiessscharte links */ float ho=bx(sb(q,v(-.86f,1.02f,-1.5f)),.36f,.27f,.55f); wall=fmaxf(wall,-ho); M(wall,2,q)
  float roof=fmaxf(fabsf(e-.09f)-.07f,fmaxf(fabsf(q.x)-2.2f,fabsf(q.z)-1.95f));M(roof*.95f,3,q)
  M(bx(sb(q,v(.85f,2.75f,.3f)),.17f,.42f,.17f),8,q)
  M(bx(sb(q,v(0,.06f,-1.58f)),1.85f,.14f,.14f),8,q)
  {V a=v(-.80f,1.00f,-.9f),b=v(-1.75f,1.22f,-3.05f),b0=v(-1.60f,1.185f,-2.72f);M(cap(q,a,b0,.085f),4,q) V c1=v(-1.66f,1.20f,-2.85f);{V ax=nm(sb(b,a));V w=sb(q,b);float al=dt(w,ax);float ra=ln(sb(w,ml(ax,al)));float m=fmaxf(ra-.125f,fmaxf(al,-al-.34f));m=fmaxf(m,-fmaxf(ra-.075f,-al-.22f));M(m,4,q)} (void)c1;}
  for(int k=-1;k<2;k+=2){V w=sb(q,v(.72f*1+ (k>0?.62f:-.62f),1.0f,-1.53f));M(bx(w,.17f,.42f,.03f)-.01f,15,w)}
  for(int k=-1;k<2;k+=2){V w=sb(q,v(-.86f+k*.56f,1.0f,-1.53f));M(bx(w,.17f,.42f,.03f)-.01f,15,w)}
  {V w=sb(q,v(.72f,.52f,-1.62f));M(bx(w,.46f,.07f,.09f),5,w) for(int i=0;i<8;i++){V g=sb(w,v(-.40f+i*.115f,.13f+.03f*(i%2),-.02f));M(ln(g)-.075f,16+i%2,g)}}
 }
 if(S==1){ M((p.y)*1.f,7,p)
  V q=ry(sb(p,v(1.3f,0,3.2f)),-.30f);
  for(int i=-1;i<2;i++){V w=sb(q,v(i*3.1f,.4f,0));float tp=.055f*(w.y);V w2=v(w.x*(1+tp),w.y,w.z*(1+tp*.6f));float nose=fmaxf(fabsf(w2.x)*.9f+fmaxf(-w2.z-.75f,0)*.9f-.5f,fmaxf(-w2.z-1.3f,fmaxf(w2.z-.95f,fabsf(w2.y)-1.05f)));M(nose*.75f,6,w)
   V b=sb(w,v(0,.42f,-1.30f));M(bx(b,.26f,.30f,.16f),4,b) for(int k=0;k<6;k++){V g=sb(b,v(-.13f+.13f*(k%3),-.13f+.26f*(k/3),-.17f));M(bx(g,.052f,.11f,.05f)-.008f,10,g)}}
  V w=sb(q,v(0,2.05f,0));M(bx(w,7.2f,.62f,.72f),5,w)
  float sl=.75f,n=1/sqrtf(1+sl*sl);float e=(q.y+fabsf(q.z)*sl-3.38f)*n;M(fmaxf(fabsf(e)-.06f,fmaxf(fabsf(q.x)-7.5f,fabsf(q.z)-1.15f)),3,q) M(fmaxf(e,fmaxf(fabsf(q.x)-7.2f,2.6f-q.y)),5,w)
  M(bx(sb(q,v(0,1.40f,0)),7.3f,.07f,.82f),13,q)
  static const float T1[8][3]={{-6.5f,8,2.6f},{-7.6f,10,3.0f},{-5.6f,11,2.5f},{8.2f,9,2.8f},{9.3f,10.5f,3.0f},{-9.2f,9,2.8f},{7.4f,11.5f,2.4f},{10.6f,9.5f,2.7f}};for(int i=0;i<8;i++){V t=sb(p,v(T1[i][0],gr(T1[i][0],T1[i][1]),T1[i][1]));M(tree(t,T1[i][2]),12,t)}}
 if(S==2){ /* Felswand mit Tor */ float ro=4.4f-.45f*p.y+1.5f*fb(p.x*.55f,p.y*.55f+p.z*.2f)+.35f*rdg(p.x*1.1f,p.y*1.1f)-.13f*(p.x-2)*(p.x-2)*.18f;ro=ro+.0f;float d=(ro-p.z)*.5f;V q=sb(p,v(2.3f,1.45f,3.2f));float ho=fmaxf(fmaxf(fabsf(q.x)-1.12f,fabsf(q.y)-1.5f),fabsf(q.z-.9f)-2.2f);d=fmaxf(d,-ho);d=fmaxf(d,p.y-13);M(d,1,p)
  float fr=fmaxf(bx(sb(q,v(0,0,.35f)),1.62f,1.95f,1.0f),-bx(q,1.12f,1.5f,3));M(fr,8,q)
  M(bx(sb(q,v(0,0,2.9f)),1.15f,1.6f,.05f),9,q) M(bx(sb(q,v(0,-1.5f,1.5f)),1.15f,.05f,1.5f),8,q)
  {V h=ry(sb(q,v(1.10f,-.03f,-.62f)),-1.25f);h.x+=1.08f;M(bx(h,1.08f,1.44f,.11f),14,h) M(bx(sb(h,v(-.1f,.55f,-.14f)),.75f,.045f,.05f),4,h) M(bx(sb(h,v(-.1f,-.55f,-.14f)),.75f,.045f,.05f),4,h)}
  {V h=sb(p,v(1.28f,gr(1.28f,.9f),.9f));float b=cap(h,v(0,.85f,0),v(0,1.28f,0),.20f);b=fminf(b,cap(h,v(-.1f,.08f,0),v(-.07f,.8f,0),.095f));b=fminf(b,cap(h,v(.11f,.08f,.06f),v(.07f,.8f,0),.095f));b=fminf(b,ln(sb(h,v(0,1.68f,0)))-.155f);b=fminf(b,cap(h,v(-.25f,1.28f,0),v(-.30f,.78f,0),.065f));b=fminf(b,cap(h,v(.25f,1.28f,0),v(.30f,.78f,0),.065f));M(b,11,h)}
 }
 return D;}
static void sky(V rd,float*c){float k=cl(rd.y*1.9f,0,1);if(S==2){c[0]=.20f-.13f*k;c[1]=.33f-.17f*k;c[2]=.50f-.20f*k;}else{c[0]=.80f-.55f*k;c[1]=.91f-.37f*k;c[2]=1.0f-.15f*k;float cw=cl((fb(rd.x/(rd.y+.15f)*1.1f+3,1.2f/(rd.y+.15f))-.50f)*4.0f,0,1)*cl(rd.y*6,0,1);c[0]+=(1-c[0])*cw*.85f;c[1]+=(1-c[1])*cw*.85f;c[2]+=(1-c[2])*cw*.8f;}}
static void tr(V ro,V rd,int dep,float*c){sky(rd,c);float t=.05f;int m=-1;V p;for(int i=0;i<(dep?160:800)&&t<75;i++){p=ad(ro,ml(rd,t));float d=mp(p);if(d<.00035f*t+.0002f){m=mt;break;}t+=d;if(p.y>16&&rd.y>0)break;}
 if(m<0)return;V q=lp;float e=.0011f*t+.0006f;V n=nm(v(mp(v(p.x+e,p.y,p.z))-mp(v(p.x-e,p.y,p.z)),mp(v(p.x,p.y+e,p.z))-mp(v(p.x,p.y-e,p.z)),mp(v(p.x,p.y,p.z+e))-mp(v(p.x,p.y,p.z-e))));mp(p);q=lp;
 float bg[3];sky(rd,bg);
 if(m==7){float a=.035f*(ns(p.x*3.2f,p.z*6)-.5f)+.05f*(ns(p.x*1.1f+4,p.z*2.3f)-.5f);V nn=nm(v(a,1,a*1.6f));float k=-2*dt(rd,nn);V rr=nm(ad(rd,ml(nn,k)));if(rr.y<.01f)rr.y=.01f;float rc[3];if(dep==0)tr(ad(p,v(0,.01f,0)),rr,1,rc);else sky(rr,rc);float fr=.22f+.6f*powf(1-cl(-rd.y,0,1),4);c[0]=.06f*(1-fr)+rc[0]*fr;c[1]=.27f*(1-fr)+rc[1]*fr;c[2]=.33f*(1-fr)+rc[2]*fr;return;}
 V L=S==2?nm(v(-.6f,.75f,-.55f)):nm(v(-.62f,.72f,-.62f));float df=fmaxf(0,dt(n,L)),sh=1,s=(m==1&&S!=2)?.35f:.03f;if(m==1&&S!=2){V nn=nm(ad(n,v(0,.45f,0)));df=fmaxf(0,dt(nn,L));}if(df>0)for(int i=0;i<(dep?24:60)&&s<14;i++){float d=mp(ad(p,ml(L,s)));sh=fminf(sh,9*d/s);if(sh<.02f)break;s+=cl(d,.03f,.8f);}sh=cl(sh,0,1);if(m==1&&S!=2)sh=.45f+.55f*sh;float ao=1;for(int i=1;i<5;i++){float h=.09f*i;ao-=(h-mp(ad(p,ml(n,h))))*(.75f/i);}ao=cl(ao,.2f,1);
 float al[3]={.5f,.5f,.5f},ks=.04f,em[3]={0,0,0};float no=fb(q.x*6,q.y*6+q.z*5);
 #define A3(a,b,d) al[0]=a;al[1]=b;al[2]=d;
 if(m==0){float k=.70f+.55f*fb(p.x*2.2f,p.z*2.2f)+.25f*ns(p.x*22,p.z*22);A3(.27f*k,.44f*k,.12f*k) if(hs((int)floorf(p.x*26),(int)floorf(p.z*26))>.988f&&S==0){A3(.95f,.90f,.55f)} if(S==2){float w=.85f+.15f*ns(p.x*3,p.z*3);A3(.80f*w,.85f*w,.92f*w)} if(S==1&&p.y<.35f){A3(.45f*k,.42f*k,.34f*k)}}
 if(m==1&&S!=2)ks=0;if(m==1){float k=.65f+.6f*fb(p.x*1.1f,p.y*1.6f+p.z);A3(.40f*k,.41f*k,.43f*k) if(S!=2){float sn=cl((p.y-(S==1?3.2f:3.6f)+2.2f*(fb(p.x*.5f,p.z*.5f)-.45f)*2)*1.1f,0,1)*cl((n.y-.38f)*6,0,1);for(int z=0;z<3;z++)al[z]+=(.96f-al[z])*sn;float g=cl((2.0f-p.y)*.9f,0,1)*cl((n.y-.3f)*4,0,1);al[0]+=(.22f*k-al[0])*g;al[1]+=(.34f*k-al[1])*g;al[2]+=(.16f*k-al[2])*g;}else{float sn=cl((n.y-.42f)*5,0,1);for(int z=0;z<3;z++)al[z]+=(.86f-al[z])*sn;}}
 if(m==2){float k=.93f+.12f*no;A3(.90f*k,.50f*k,.47f*k) float fx=q.x,fy=q.y;if(q.z<-1.46f){/* Vorderseite */
   float pe=fb(q.x*1.7f+9,q.y*1.7f+2)+.10f*(q.x+1.5f)*0;float cr=q.x*-.35f+(1.0f-q.y)*.42f;if(pe+cr*.55f>.72f&&q.y<2.2f){float kk=.8f+.3f*no;A3(.50f*kk,.51f*kk,.51f*kk)}
   float wx=fx-.72f,wy=fy-1.0f;if(fabsf(wx)<.42f&&fabsf(wy)<.42f){A3(.95f,.94f,.90f) if(fabsf(wx)<.36f&&fabsf(wy)<.36f&&fabsf(wx)>.025f&&fabsf(wy-.05f)>.022f){float g=.5f+.5f*(wy+wx*.4f);A3(.42f+.2f*g,.62f+.15f*g,.74f+.1f*g) float cu=.36f-.20f*(1-cosf((wy+.36f)*3.4f))*.5f-.02f;if(fabsf(wx)>.17f+.14f*cl(1-(wy+.36f)*1.4f,0,1)*1.f){float f=.88f+.10f*sinf(wx*80);A3(f,f,f*.97f)}(void)cu;}}
   float ux=fabsf(fx)-.42f,uy=fy-1.92f;for(int kk=0;kk<1;kk++){if(fabsf(ux)<.20f&&fabsf(uy)<.20f){A3(.95f,.94f,.90f) if(fabsf(ux)<.155f&&fabsf(uy)<.155f&&fabsf(ux)>.014f&&fabsf(uy)>.014f){A3(.46f,.64f,.76f)}}}
  }else{float pe=fb(q.z*1.3f+4,q.y*1.5f);if(pe>.60f){A3(.50f,.51f,.51f)}} if(fabsf(q.x+.86f)<.40f&&fabsf(q.y-1.02f)<.31f&&q.z>-1.45f){A3(.10f,.10f,.11f)}}
 if(m==3){float k=.8f+.4f*no;float ss=S==1?q.z:q.x,tt=S==1?q.x:q.z;float ro=fabsf(ss)*7.5f;float r=fmodf(ro,1);float tc=hs((int)floorf(tt*6+.5f*((int)ro&1)),(int)ro);k*=.62f+.38f*r+.25f*tc;A3(.50f*k,.22f*k,.15f*k)}
 if(m==4){A3(.12f,.14f,.16f) ks=.6f;}
 if(m==5){float pl=q.x*(S==1?3.6f:5);float fr=pl-floorf(pl);float k=.65f+.45f*hs((int)floorf(pl)+50,3)+.25f*fb(q.x*20,q.y*2);if(fr<.06f)k*=.45f;A3(.46f*k,.27f*k,.14f*k) if(S==1&&fabsf(q.y-.12f)<.20f){float wq=q.x/1.15f;float ff=wq-floorf(wq);if(ff>.25f&&ff<.75f&&q.y+2.05f<2.6f){A3(.05f,.035f,.03f)}}}
 if(m==6){float by=q.y*4.2f,bx2=q.x*2.2f+q.z*2.2f+.5f*((int)floorf(by+40)&1);float k=.75f+.35f*hs((int)floorf(bx2+60),(int)floorf(by+40));float a=by-floorf(by),b=bx2-floorf(bx2);if(a<.09f||b<.06f)k*=.62f;k*=.85f+.3f*no;A3(.56f*k,.54f*k,.49f*k) if(q.y<-.28f){al[0]*=.6f;al[1]*=.68f;al[2]*=.55f;}}
 if(m==8){float k=.8f+.35f*no;A3(.55f*k,.55f*k,.54f*k)}
 if(m==9){em[0]=1.25f;em[1]=.88f;em[2]=.42f;}
 if(m==10){A3(.80f,.10f,.08f) em[0]=.30f;em[1]=.02f;em[2]=.015f;ks=.3f;}
 if(m==11){A3(.05f,.06f,.08f)} if(m==12){float k=.6f+.8f*ns(q.x*14,q.y*14+q.z*9);A3(.10f*k,.24f*k,.11f*k) if(S==2)al[1]*=.8f;if(q.y<.3f){A3(.25f,.17f,.10f)}} if(m==13){A3(.24f,.15f,.08f)}
 if(m==14){float k=.8f+.3f*no;A3(.22f*k,.28f*k,.27f*k) ks=.35f;} if(m==15){float l=fmodf((q.y+2)*17,1);float k=.7f+.35f*l;A3(.13f*k,.38f*k,.24f*k)} if(m==16){A3(.85f,.10f,.14f)} if(m==17){A3(.95f,.45f,.60f)}
 float li[3],am[3];if(S==2){li[0]=.16f;li[1]=.22f;li[2]=.36f;am[0]=.15f;am[1]=.21f;am[2]=.34f;}else{li[0]=1.22f;li[1]=1.10f;li[2]=.90f;am[0]=.36f;am[1]=.44f;am[2]=.55f;}
 V hv=nm(sb(L,rd));float sp=powf(fmaxf(0,dt(n,hv)),36);
 for(int z=0;z<3;z++)c[z]=al[z]*(am[z]*ao*(.7f+.3f*n.y)+li[z]*df*sh)+ks*sp*sh*li[z]+em[z];
 if(S==2&&m!=9){static const float W3[3]={1.9f,1.18f,.48f};float ss=0;for(int k=0;k<3;k++){V lp2=v(2.3f+(k-1)*.5f,1.5f,4.6f);V d=sb(lp2,p);float dd=ln(d);d=ml(d,1/dd);float g=fmaxf(0,dt(n,d));if(g<=0)continue;float s2=.03f,vis=1;for(int i=0;i<50&&s2<dd-.3f;i++){float h=mp(ad(p,ml(d,s2)));vis=fminf(vis,12*h/s2);if(vis<.02f)break;s2+=cl(h,.03f,.5f);}ss+=g*cl(vis,0,1)*9.f/(1+dd*dd*.42f)/3;}for(int z=0;z<3;z++)c[z]+=al[z]*W3[z]*ss*.55f;}
 float fo=1-expf(-powf(t*(S==2?.030f:.0135f),1.5f));if(m!=9)for(int z=0;z<3;z++)c[z]+=(bg[z]*.98f-c[z])*fo;}
int main(int ac,char**av){S=atoi(av[1]);int W=ac>2?atoi(av[2]):1920,H=W*9/16,N=W<1000?1:4;unsigned char*im=malloc(W*H*3);
 V ro=S==2?v(-.9f,1.50f,-4.0f):S==1?v(-1.6f,1.25f,-5.6f):v(-.75f,1.38f,-3.75f),ta=S==2?v(.0f,1.95f,0):S==1?v(-.75f,2.15f,0):v(-.20f,1.84f,0);V f=nm(sb(ta,ro)),r=nm(v(f.z,0,-f.x)),u=v(f.y*r.z-f.z*r.y,f.z*r.x-f.x*r.z,f.x*r.y-f.y*r.x);float fl=S==1?1.35f:1.5f;
 #pragma omp parallel for schedule(dynamic,4)
 for(int py=0;py<H;py++)for(int px=0;px<W;px++){float C[3]={0,0,0};for(int s=0;s<N;s++){float a=(px+(s&1)*.5f+.25f-W/2.f)/H*2,b=-(py+(s>>1)*.5f+.25f-H/2.f)/H*2;V rd=nm(ad(ml(f,fl),ad(ml(r,a),ml(u,b))));float c[3];tr(ro,rd,0,c);for(int z=0;z<3;z++)C[z]+=fminf(c[z],1.4f);}
  for(int z=0;z<3;z++){float q=C[z]/N;q=q/(1+q*.20f)*1.18f;q=cl(q,0,1);im[3*(py*W+px)+z]=powf(q,.78f)*255;}}
 fwrite(im,1,W*H*3,stdout);}
