// Wow #15 – Salda-See und Mars
function makeStory(){
const {C,FD,FB,L,clamp,ease,eout,lerp,viewBox,label,rr,fit,hl}=KV;
const S_say=document.getElementById('script').textContent.trim().split(/\n\s*\n/).map(s=>s.replace(/\s+/g,' ').trim());
const wt=(sc,frag)=>{const i=Math.max(0,sc.say.indexOf(frag));
 if(sc.wordsT){let pos=0; for(const w of sc.wordsT){const j=sc.say.indexOf(w.w,pos); if(j+w.w.length>i) return w.t0; pos=j+w.w.length;} return sc.wordsT[sc.wordsT.length-1].t0;}
 return 0.25+i/sc.say.length*sc.speak;};
const P=(e,ll)=>e.proj(ll);
const GOLD='#FFE066', OR='#FF7A3D', WA='#7FD0FF', BL='#4D9BFF', RED='#E5484D';
function chip(ctx,txt,y,a,col='#0B1C2A',bg='rgba(255,224,102,0.96)',size=38){size=Math.max(size,44); if(a<=0||window.NO_CHIPS) return; label(ctx,txt,L+20,y,{color:col,bg,alpha:a,font:`800 ${size}px ${FD}`});}
const tag=(e,ll,txt,a,dx=0,dy=0,col='#fff',size=30)=>{const q=P(e,ll); if(!q||a<=0) return; label(e.ctx,txt,q[0]+dx,q[1]+dy,{color:col,alpha:a,font:`800 ${size}px ${FD}`});};
function big(ctx,txt,a,y=700,col='#fff',size=120){if(a<=0||window.NO_CHIPS) return; if(KV.LOOK==='v3') return KV.bigText(ctx,txt,a,y,col,size); ctx.save(); ctx.globalAlpha=a; ctx.font=`800 ${size}px ${FD}`; ctx.textAlign='center'; ctx.lineWidth=12; ctx.strokeStyle='rgba(5,14,24,0.85)'; ctx.lineJoin='round'; ctx.strokeText(txt,540,y); ctx.fillStyle=col; ctx.fillText(txt,540,y); ctx.restore();}
const cs=(e,ids,col,a)=>ids.forEach(k=>hl(e,k,col,a,{outline:false}));
function pulse(e,ll,t,a,col=C.target,r0=11){if(a<=0) return; const {ctx}=e; const q=P(e,ll); ctx.save(); for(let r=0;r<2;r++){const ph=((t*0.8)+r/2)%1; ctx.beginPath(); ctx.arc(q[0],q[1],r0+ph*50,0,7); ctx.strokeStyle=col; ctx.globalAlpha=a*(1-ph); ctx.lineWidth=5; ctx.stroke();} ctx.globalAlpha=a; ctx.beginPath(); ctx.arc(q[0],q[1],r0,0,7); ctx.fillStyle=col; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle='#fff'; ctx.stroke(); ctx.restore();}
function line(e,pts,col,prog,w=10,dash=null){if(prog<=0) return; const {ctx}=e; const q=pts.map(p=>P(e,p)); const n=Math.max(2,Math.floor(q.length*Math.min(1,prog))+(prog>=1?0:1)); ctx.save(); ctx.lineCap='round'; ctx.lineJoin='round'; ctx.strokeStyle='rgba(5,14,24,0.7)'; ctx.lineWidth=w+7; ctx.beginPath(); q.slice(0,n).forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.stroke(); ctx.strokeStyle=col; ctx.lineWidth=w; if(dash) ctx.setLineDash(dash); ctx.stroke(); ctx.restore();}
function arrow(ctx,x0,y0,x1,y1,a,col,w=12){if(a<=0) return; const k=eout(a); const x=x0+(x1-x0)*k, y=y0+(y1-y0)*k; ctx.save(); ctx.globalAlpha=Math.min(1,a*1.5); ctx.strokeStyle=col; ctx.fillStyle=col; ctx.lineWidth=w; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x,y); ctx.stroke(); const an=Math.atan2(y1-y0,x1-x0); ctx.beginPath(); ctx.moveTo(x+Math.cos(an)*22,y+Math.sin(an)*22); ctx.lineTo(x+Math.cos(an+2.4)*26,y+Math.sin(an+2.4)*26); ctx.lineTo(x+Math.cos(an-2.4)*26,y+Math.sin(an-2.4)*26); ctx.closePath(); ctx.fill(); ctx.restore();}


const G10=window.G10; const F=k=>G10[k]?{type:'Feature',geometry:G10[k]}:KV.byId().get(k);
function fill(e,k,col,a,lw=3){if(a<=0) return; const {ctx,path}=e; ctx.save(); ctx.beginPath(); path(F(k)); ctx.globalAlpha=a*0.4; ctx.fillStyle=col; ctx.fill(); ctx.globalAlpha=Math.min(1,a*1.5); ctx.strokeStyle=col; ctx.lineWidth=lw; ctx.lineJoin='round'; ctx.stroke(); ctx.restore();}



const fx=FX.make({big,chip,fill,P}); const {A,win,VW}=fx; const {PK,GO,CY,TE,RD}=fx.COL;
// Kamera-Ansichten
const TQ='#37D3D6', MARS='#D9683C', GR='#7FCB6A';
const SAL=[29.68,37.55];
const vEur=VW(26,41,40), vTR=VW(33,39.8,21), vSW=VW(30,38.2,8); const vG=vTR; const CYc=1180;
const rnd=i=>{const x=Math.sin(i*127.1+3.7)*43758.5453; return x-Math.floor(x);};
// Weltraum-Hintergrund
function space(e,a){if(a<=0) return; const {ctx,t}=e; ctx.save(); ctx.globalAlpha=a; const g=ctx.createLinearGradient(0,0,0,KV.H); g.addColorStop(0,'#070A18'); g.addColorStop(1,'#1A0D14'); ctx.fillStyle=g; ctx.fillRect(0,0,KV.W,KV.H); ctx.fillStyle='#fff'; for(let i=0;i<120;i++){ctx.globalAlpha=a*(0.25+0.45*Math.abs(Math.sin(t*0.8+i))); ctx.beginPath(); ctx.arc(rnd(i)*KV.W,rnd(i+500)*KV.H,1+2*rnd(i+900),0,7); ctx.fill();} ctx.restore();}
// Mars-Kugel mit Kratern, dreht sich so, dass Jezero (77°O, 18°N) vorne steht
function mars(ctx,cx,cy,R,lon0,a,jez=0,t=0){if(a<=0) return; const pr=d3.geoOrthographic().rotate([-lon0,-12]).translate([cx,cy]).scale(R).clipAngle(90), pa=d3.geoPath(pr,ctx); ctx.save(); ctx.globalAlpha=a; ctx.beginPath(); ctx.arc(cx,cy,R,0,7); ctx.fillStyle=MARS; ctx.fill(); ctx.save(); ctx.clip();
 for(let i=0;i<34;i++){const c=d3.geoCircle().center([rnd(i)*360-180,rnd(i+50)*130-65]).radius(5+rnd(i+90)*19)(); ctx.beginPath(); pa(c); ctx.fillStyle=i%3?'rgba(120,48,28,0.28)':'rgba(255,190,130,0.22)'; ctx.fill();}
 for(let i=0;i<46;i++){const c=d3.geoCircle().center([rnd(i+200)*360-180,rnd(i+260)*150-75]).radius(1.2+rnd(i+300)*2.6)(); ctx.beginPath(); pa(c); ctx.fillStyle='rgba(90,34,20,0.45)'; ctx.fill(); ctx.strokeStyle='rgba(255,205,160,0.35)'; ctx.lineWidth=2; ctx.stroke();}
 [90,-90].forEach(l=>{ctx.beginPath(); pa(d3.geoCircle().center([0,l]).radius(l>0?11:8)()); ctx.fillStyle='rgba(255,245,238,0.9)'; ctx.fill();});
 const g=ctx.createRadialGradient(cx-R*0.35,cy-R*0.35,R*0.2,cx,cy,R*1.05); g.addColorStop(0,'rgba(255,220,180,0.18)'); g.addColorStop(0.6,'rgba(0,0,0,0)'); g.addColorStop(1,'rgba(10,2,8,0.72)'); ctx.fillStyle=g; ctx.fillRect(cx-R,cy-R,2*R,2*R); ctx.restore();
 if(jez>0){const q=pr([77.5,18.4]); ctx.globalAlpha=a*jez; for(let r=0;r<2;r++){const ph=((t*0.8)+r/2)%1; ctx.globalAlpha=a*jez*(1-ph); ctx.beginPath(); ctx.arc(q[0],q[1],14+ph*46,0,7); ctx.strokeStyle=GO; ctx.lineWidth=5; ctx.stroke();} ctx.globalAlpha=a*jez; ctx.beginPath(); ctx.arc(q[0],q[1],12,0,7); ctx.fillStyle=GO; ctx.fill(); ctx.strokeStyle='#fff'; ctx.lineWidth=4; ctx.stroke();} ctx.restore();}
// Umriss Salda-See (vereinfacht, eigene Zeichnung), Einheitskoordinaten -1..1
const LK=[[-0.62,-0.62],[-0.2,-0.86],[0.28,-0.84],[0.66,-0.6],[0.86,-0.2],[0.8,0.2],[0.92,0.46],[0.62,0.74],[0.2,0.84],[-0.16,0.7],[-0.5,0.78],[-0.8,0.5],[-0.92,0.08],[-0.8,-0.34]];
function lakePath(ctx,cx,cy,s){const p=LK.map(q=>[cx+q[0]*s,cy+q[1]*s]); ctx.beginPath(); for(let i=0;i<p.length;i++){const a=p[i], b=p[(i+1)%p.length], m=[(a[0]+b[0])/2,(a[1]+b[1])/2]; i?ctx.quadraticCurveTo(a[0],a[1],m[0],m[1]):ctx.moveTo(m[0],m[1]);} const a=p[0],b=p[1]; ctx.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2); ctx.closePath();}
function lake(ctx,cx,cy,s,a,t,beach=1){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.lineJoin='round'; lakePath(ctx,cx,cy,s*1.06); ctx.fillStyle=`rgba(255,255,250,${beach})`; ctx.fill(); lakePath(ctx,cx,cy,s*0.97); const g=ctx.createRadialGradient(cx,cy,s*0.1,cx,cy,s); g.addColorStop(0,'#0C4F8E'); g.addColorStop(0.55,'#1796BC'); g.addColorStop(0.85,'#46DAD8'); g.addColorStop(1,'#B9F5EC'); ctx.fillStyle=g; ctx.fill(); ctx.clip(); ctx.strokeStyle='rgba(255,255,255,0.22)'; ctx.lineWidth=3; for(let i=0;i<9;i++){const y=cy-s*0.8+i*s*0.2; ctx.beginPath(); for(let x=-s;x<=s;x+=14) ctx.lineTo(cx+x,y+Math.sin(x*0.03+t*1.6+i)*5); ctx.stroke();}
 [[0.42,0.62,0.07],[0.56,0.52,0.05],[0.32,0.7,0.045],[0.66,0.4,0.04]].forEach(([x,y,r])=>{ctx.beginPath(); ctx.ellipse(cx+x*s,cy+y*s,r*s*1.5,r*s,0.3,0,7); ctx.fillStyle=`rgba(255,255,250,${beach})`; ctx.fill();}); ctx.restore();}
// Krater Jezero von oben; w = Wasserstand 0..1
function crater(ctx,cx,cy,s,a,w,t){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.beginPath(); for(let i=0;i<=72;i++){const f=i/72*Math.PI*2, r=s*(1.06+0.035*Math.sin(f*7)+0.02*Math.sin(f*13+1)); ctx.lineTo(cx+Math.cos(f)*r,cy+Math.sin(f)*r);} ctx.fillStyle='#E08A58'; ctx.fill(); ctx.beginPath(); ctx.arc(cx,cy,s*0.93,0,7); const g=ctx.createRadialGradient(cx-s*0.2,cy-s*0.2,s*0.1,cx,cy,s); g.addColorStop(0,'#B8583A'); g.addColorStop(1,'#7C321F'); ctx.fillStyle=g; ctx.fill(); ctx.clip();
 for(let i=0;i<12;i++){ctx.beginPath(); ctx.arc(cx+(rnd(i+20)-0.5)*1.5*s,cy+(rnd(i+40)-0.5)*1.5*s,s*(0.03+0.05*rnd(i+60)),0,7); ctx.fillStyle='rgba(60,20,12,0.45)'; ctx.fill();}
 if(w>0){ctx.globalAlpha=a*0.9*Math.min(1,w*2); ctx.beginPath(); ctx.arc(cx,cy,s*0.86*Math.sqrt(w),0,7); const h=ctx.createRadialGradient(cx,cy,0,cx,cy,s); h.addColorStop(0,'#0C4F8E'); h.addColorStop(1,'#46DAD8'); ctx.fillStyle=h; ctx.fill();}
 ctx.globalAlpha=a; ctx.beginPath(); ctx.moveTo(cx-s*0.95,cy-s*0.22); for(let i=0;i<=10;i++){const f=-0.75+i*0.15; ctx.lineTo(cx-s*0.95+Math.cos(f)*s*(0.55+0.05*Math.sin(i*2.3)),cy-s*0.22+Math.sin(f)*s*0.5);} ctx.closePath(); ctx.fillStyle='#F0C08E'; ctx.fill(); ctx.restore();}
function panel(ctx,a,x,y,w,h,col='rgba(6,20,40,0.94)'){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; rr(ctx,x,y,w,h,32); ctx.fillStyle=col; ctx.fill(); ctx.restore();}
function lab(ctx,txt,x,y,a,size=38,col='#fff'){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.textAlign='center'; ctx.font=`800 ${size}px ${FD}`; ctx.fillStyle=col; ctx.fillText(txt,x,y); ctx.restore();}
// Querschnitt: Mikroben bauen weiße Mineral-Kuppeln
function microbes(ctx,a,k,m,t){if(a<=0) return; const x=130,y=690,w=820,h=560; panel(ctx,a,x,y,w,h); ctx.save(); ctx.globalAlpha=a; rr(ctx,x+20,y+20,w-40,h-40,22); ctx.clip(); const g=ctx.createLinearGradient(0,y,0,y+h); g.addColorStop(0,'#5FE0DC'); g.addColorStop(1,'#0E5C93'); ctx.fillStyle=g; ctx.fillRect(x,y,w,h); ctx.fillStyle='#C9B48C'; ctx.fillRect(x,y+h-95,w,95);
 [[0.17,130],[0.4,190],[0.63,150],[0.84,205]].forEach(([fx0,r],i)=>{const cx=x+w*fx0, by=y+h-90; for(let l=6;l>=0;l--){const kk=clamp(k*1.6-(6-l)*0.1-i*0.08); const rad=r*(1-l*0.13)*0.55*eout(kk); if(rad<=0) continue; ctx.beginPath(); ctx.ellipse(cx,by,rad,rad*1.45*(1),0,Math.PI,0); ctx.fillStyle=l%2?'#E9E6DA':'#FFFFFB'; ctx.fill();}
  if(m>0) for(let j=0;j<14;j++){const f=Math.PI*(1+j/13), rr0=r*0.55*eout(clamp(k*1.6-i*0.08))+10+6*Math.sin(t*4+j); ctx.globalAlpha=a*m; ctx.beginPath(); ctx.arc(cx+Math.cos(f)*rr0,by+Math.sin(f)*rr0*1.45,7,0,7); ctx.fillStyle='#4FBF5A'; ctx.fill(); ctx.globalAlpha=a;}}); ctx.restore();}
function rover(ctx,x,y,s,a){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle='#EDEFF3'; rr(ctx,-62,-42,112,34,8); ctx.fill(); ctx.fillStyle='#8E99AB'; rr(ctx,-86,-58,30,34,6); ctx.fill(); ctx.strokeStyle='#C7CEDA'; ctx.lineWidth=7; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(26,-42); ctx.lineTo(26,-96); ctx.stroke(); ctx.fillStyle='#EDEFF3'; rr(ctx,8,-118,40,24,6); ctx.fill(); ctx.fillStyle='#1B2A40'; ctx.beginPath(); ctx.arc(39,-106,6,0,7); ctx.fill(); ctx.strokeStyle='#C7CEDA'; ctx.beginPath(); ctx.moveTo(50,-30); ctx.lineTo(84,-48); ctx.lineTo(104,-14); ctx.stroke(); [-60,-8,46].forEach(w=>{ctx.beginPath(); ctx.arc(w,10,19,0,7); ctx.fillStyle='#2A3346'; ctx.fill(); ctx.strokeStyle='#AEB8C8'; ctx.lineWidth=5; ctx.stroke();}); ctx.restore();}
const tur=(e,a)=>fill(e,'TUR','#ffffff',a,2.5);
const scenes=[
 {head:'Ein See für die NASA', headInstant:true, say:S_say[0], cams:[{at:0,view:vEur},{at:0.2,view:vTR,fly:4}], pops:[sc=>wt(sc,'Mars'),sc=>wt(sc,'Türkei')],
  under:[e=>tur(e,A(e.u,wt(e.sc,'liegt')-0.3,0.4)*0.7)],
  over:[e=>{const {u,sc,ctx,t}=e; const tm=wt(sc,'Mars'), tu=wt(sc,'Und er'), tt=wt(sc,'Türkei'); const am=win(u,0,tu+0.1,0.25); mars(ctx,790,1010,190,60+t*9,am,0,t); lake(ctx,300,1010,170,am,t); arrow(ctx,490,1010,570,1010,Math.min(am,A(u,0.7,0.4)),GO,14);
   fx.pop(ctx,'See erklärt Mars?',win(u,0.05,tu,0.15),u,0.05,600,'#fff',110); pulse(e,SAL,t,A(u,tu+0.1,0.3),TQ,12); fx.pop(ctx,'in der Türkei',A(u,tt-0.4,0.15),u,tt-0.4,600,GO,130);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Türkei')-0.4)]},
 {head:'Der Salda-See', say:S_say[1], cams:[{at:0,view:vTR,fly:0.6},{at:0.2,view:vSW,fly:2.4}], swish:[0.2], pops:[sc=>wt(sc,'Salda'),sc=>wt(sc,'Malediven')],
  under:[e=>tur(e,0.3)],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'Salda'), tt=wt(sc,'Türkises'), tw=wt(sc,'strahlend'), tm=wt(sc,'Malediven'), tv=wt(sc,'Viele'); pulse(e,SAL,t,win(u,0,tt,0.3),TQ,12); tag(e,SAL,'Salda-See',win(u,ts,tt-0.2,0.3),34,0,'#fff',44); tag(e,[30.7,36.89],'Antalya',win(u,ts+0.8,tt-0.2,0.3),20,0,'#fff',32);
   const al=A(u,tt-0.2,0.4); panel(ctx,al,130,680,820,600,'rgba(92,74,48,0.97)'); lake(ctx,540,975,255,al,t,A(u,tw-0.1,0.4));
   fx.pop(ctx,'türkises Wasser',win(u,tt,tw-0.1,0.15),u,tt,600,TQ,110); fx.pop(ctx,'weiße Strände',win(u,tw,tv-0.1,0.15),u,tw,600,'#fff',120); fx.pop(ctx,'„türkische Malediven“',A(u,tv+0.3,0.15),u,tv+0.3,600,GO,92);}]},
 {head:'Kein normaler Sand', say:S_say[2], cams:[{at:0,view:vSW,fly:0.6}], pops:[sc=>wt(sc,'kein'),sc=>wt(sc,'Hydromagnesit'),sc=>wt(sc,'Mikroben')],
  under:[e=>tur(e,0.3)],
  over:[e=>{const {u,sc,ctx,t}=e; const tk=wt(sc,'kein'), th=wt(sc,'Hydromagnesit'), tm=wt(sc,'Mikroben'), tb=wt(sc,'bilden'); microbes(ctx,A(u,0.1,0.3),clamp((u-0.4)/6.5),A(u,tm-0.3,0.4),t);
   fx.pop(ctx,'kein normaler Sand',win(u,tk-0.1,th-0.2,0.15),u,tk-0.1,600,'#fff',98); fx.pop(ctx,'Hydromagnesit',win(u,th-0.1,tm-0.2,0.15),u,th-0.1,600,GO,120); fx.pop(ctx,'gebaut mit Mikroben',A(u,tm-0.1,0.15),u,tm-0.1,600,GR,94);}]},
 {head:'Der Mars', say:S_say[3], cams:[{at:0,view:vSW,fly:0.6}], swish:[0.05], pops:[sc=>wt(sc,'Mars'),sc=>wt(sc,'Jezero'),sc=>wt(sc,'See')],
  under:[],
  over:[e=>space(e,A(e.u,0,0.4)),e=>{const {u,sc,ctx,t}=e; const tm=wt(sc,'Mars'), tr=wt(sc,'riesigen'), tj=wt(sc,'Jezero'), tv=wt(sc,'Vor'), ts=wt(sc,'ein See'), tn=wt(sc,'Minerale'), td=wt(sc,'Und dort'); const z=ease(clamp((u-tv+0.4)/0.8));
   mars(ctx,540,970,lerp(300,520,z),lerp(-20,77,ease(clamp(u/(tr+0.6)))),A(u,0.05,0.4)*(1-z),A(u,tr,0.3),t); if(z>0){crater(ctx,540,970,lerp(60,290,z),z,ease(clamp((u-tv-0.2)/2)),t);}
   lab(ctx,'Jezero-Krater',540,1322,win(u,tj-0.1,tv-0.4,0.3),44); lab(ctx,'Jezero, Durchmesser ≈ 45 km',540,1342,A(u,tv+0.5,0.3),38);
   fx.pop(ctx,'Der Mars',win(u,tm-0.2,tj-0.2,0.15),u,tm-0.2,600,'#fff',140); fx.pop(ctx,'Jezero',win(u,tj-0.1,tv-0.1,0.15),u,tj-0.1,600,GO,150); fx.pop(ctx,'war einmal ein See',win(u,ts-0.5,td-0.1,0.15),u,ts-0.5,600,TQ,100); fx.pop(ctx,'ähnliche Minerale',A(u,tn-0.6,0.15),u,tn-0.6,600,GO,100);}]},
 {head:'Einzigartig auf der Erde', say:S_say[4], cams:[{at:0,view:vSW,fly:0.6},{at:sc=>wt(sc,'Deshalb')-0.2,view:vTR,fly:3}], pops:[sc=>wt(sc,'einzige'),sc=>wt(sc,'2019')],
  under:[e=>tur(e,0.35*A(e.u,wt(e.sc,'Deshalb')-0.3,0.5))],
  over:[e=>space(e,1-A(e.u,wt(e.sc,'Deshalb')-0.3,0.5)),e=>{const {u,sc,ctx,t}=e; const te=wt(sc,'einzige'), ta=wt(sc,'ähnelt'), td=wt(sc,'Deshalb'), t9=wt(sc,'2019'), tu=wt(sc,'Ufer'); const a=win(u,0.05,td-0.2,0.3); lake(ctx,300,960,185,a,t); crater(ctx,780,960,185,a,1,t); lab(ctx,'Salda-See, Erde',300,1215,a,38); lab(ctx,'Jezero, Mars',780,1215,a,38); lab(ctx,'≈',540,985,Math.min(a,A(u,ta-0.4,0.3)),130,GO);
   fx.pop(ctx,'einziger See dieser Art',win(u,te-0.2,td-0.2,0.15),u,te-0.2,600,GO,84); pulse(e,SAL,t,A(u,td-0.1,0.3),TQ,12); tag(e,SAL,'Salda-See',A(u,td,0.3),30,0,'#fff',38);
   fx.pop(ctx,'2019',win(u,t9-0.3,tu-0.1,0.15),u,t9-0.3,600,'#fff',170); fx.pop(ctx,'Forscher am Ufer',A(u,tu-0.1,0.15),u,tu-0.1,600,GO,110);}]},
 {head:'Landung auf dem Mars', say:S_say[5], cams:[{at:0,view:vTR,fly:0.6}], swish:[0.05], pops:[sc=>wt(sc,'2021'),sc=>wt(sc,'Perseverance'),sc=>wt(sc,'Spuren')],
  under:[],
  over:[e=>space(e,A(e.u,0,0.35)),e=>{const {u,sc,ctx,t}=e; const t2=wt(sc,'2021'), tp=wt(sc,'Perseverance'), tk=wt(sc,'Krater'), ts=wt(sc,'Spuren'); const k=ease(clamp((u-0.4)/(tp+0.5))); crater(ctx,540,1000,300,A(u,0.05,0.4),0,t); const ry=lerp(640,1030,k), rx=540+(u>ts-0.4?Math.sin((u-ts)*0.7)*90:0);
   if(k<1){ctx.save(); ctx.strokeStyle='rgba(255,255,255,0.7)'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(rx-70,ry-190); ctx.lineTo(rx-40,ry-50); ctx.moveTo(rx+70,ry-190); ctx.lineTo(rx+40,ry-50); ctx.stroke(); ctx.fillStyle='#FF8A4C'; ctx.beginPath(); ctx.ellipse(rx,ry-195,125,62,0,Math.PI,0); ctx.fill(); ctx.restore();}
   rover(ctx,rx,ry,1.35,A(u,0.2,0.3)); lab(ctx,'Jezero-Krater',540,1362,A(u,tk-0.5,0.3),40);
   if(u<t2+1.2) lab(ctx,'2021',860,700,win(u,0,t2+1.2,0.2),90); fx.pop(ctx,'Perseverance',win(u,tp-0.1,ts-0.5,0.15),u,tp-0.1,560,GO,120); fx.pop(ctx,'Spuren von Leben?',A(u,ts-0.1,0.15),u,ts-0.1,560,GR,104);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Perseverance')+0.6)]},
 {head:'Unter Schutz', say:S_say[6], cams:[{at:0,view:vTR,fly:0.6},{at:0.1,view:vSW,fly:3}], swish:[0.05], pops:[sc=>wt(sc,'Schutz'),sc=>wt(sc,'verboten')],
  under:[e=>tur(e,0.3)],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'Schutz'), tw=wt(sc,'weißen'), tv=wt(sc,'verboten'); const a=A(u,0.1,0.3); panel(ctx,a,130,700,820,600,'rgba(92,74,48,0.97)'); lake(ctx,540,995,255,a,t);
   fx.pop(ctx,'unter Schutz',win(u,ts-0.4,tw-0.1,0.15),u,ts-0.4,600,GR,130); fx.pop(ctx,'Sand mitnehmen?',win(u,tw-0.05,tv-0.15,0.15),u,tw-0.05,600,'#fff',110); fx.stamp(ctx,'VERBOTEN',A(u,tv-0.1,0.2),u,tv-0.1,600,RED);}]},
 {say:S_say[7], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vTR,fly:4.5}],
  under:[],
  over:[],
  top:[e=>{const {ctx,u,sc}=e; const a=eout(clamp((u-0.2)/0.6)); ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='rgba(11,28,42,0.92)'; rr(ctx,L,560,780,470,32); ctx.fill();
   const q='Wusstest du das schon?'; const z=fit(ctx,q,800,76,52,700,FD); ctx.font=`800 ${z}px ${FD}`; ctx.fillStyle=C.ink; ctx.fillText(q,L+40,670);
   const rows=[['heart','Like da lassen','Like'],['follow','Folgen für mehr','folg'],['share','Teilen mit jemandem','schick']];
   rows.forEach(([ic,txt,f],i)=>{const ai=clamp((u-wt(sc,f)+0.2)/0.35); if(ai<=0) return; const y=790+i*105, x=L+70; ctx.save(); ctx.globalAlpha=a*ai; ctx.translate(x,y-14); const s=1+0.25*Math.max(0,1-(u-wt(sc,f))/0.4);
    ctx.scale(s,s); ctx.fillStyle=C.target; ctx.strokeStyle=C.target; ctx.lineWidth=5; ctx.lineJoin='round'; ctx.lineCap='round';
    if(ic==='heart'){ctx.beginPath(); ctx.moveTo(0,16); ctx.bezierCurveTo(-30,-4,-18,-28,0,-12); ctx.bezierCurveTo(18,-28,30,-4,0,16); ctx.fill();}
    if(ic==='follow'){ctx.beginPath(); ctx.arc(0,-4,22,0,7); ctx.fill(); ctx.globalCompositeOperation='destination-out'; ctx.fillRect(-3,-16,6,26); ctx.fillRect(-13,-6,26,6); ctx.globalCompositeOperation='source-over';}
    if(ic==='bubble'){rr(ctx,-24,-20,48,34,10); ctx.fill(); ctx.beginPath(); ctx.moveTo(-10,12); ctx.lineTo(-16,26); ctx.lineTo(4,13); ctx.fill();}
    if(ic==='share'){ctx.beginPath(); ctx.moveTo(-20,18); ctx.quadraticCurveTo(-18,-8,14,-8); ctx.stroke(); ctx.beginPath(); ctx.moveTo(10,-22); ctx.lineTo(26,-8); ctx.lineTo(10,6); ctx.closePath(); ctx.fill();}
    ctx.restore(); ctx.save(); ctx.globalAlpha=a*ai; ctx.font=`800 42px ${FD}`; ctx.fillStyle=C.ink; ctx.fillText(txt,x+60,y,620); ctx.restore();});
   ctx.restore();}]}
];
return {tag:'GEOFY · WOW #15', scenes, wt};
}
