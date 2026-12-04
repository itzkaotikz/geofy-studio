// Geofy Doku 4 – Warum ist Russland so leer? (16:9) – Länder, die es nicht mehr gibt
function makeStory(){
const {C,FD,FB,L,clamp,ease,eout,lerp,viewBox,label,rr,fit,hl}=KV;
const S_say=document.getElementById('script').textContent.trim().split(/\n\s*\n/).map(s=>s.replace(/\s+/g,' ').trim());
const wt=(sc,frag)=>{const i=Math.max(0,sc.say.indexOf(frag));
 if(sc.wordsT){let pos=0; for(const w of sc.wordsT){const j=sc.say.indexOf(w.w,pos); if(j+w.w.length>i) return w.t0; pos=j+w.w.length;} return sc.wordsT[sc.wordsT.length-1].t0;}
 return 0.25+i/sc.say.length*sc.speak;};
const P=(e,ll)=>e.proj(ll);
const GOLD='#FFE066', OR='#FF7A3D', WA='#7FD0FF', BL='#4D9BFF', RED='#E5484D';
function chip(ctx,txt,y,a,col='#0B1C2A',bg='rgba(255,224,102,0.96)',size=38){if(a<=0||window.NO_CHIPS) return; label(ctx,txt,L+20,y,{color:col,bg,alpha:a,font:`800 ${size}px ${FD}`});}
const tag=(e,ll,txt,a,dx=0,dy=0,col='#fff',size=30)=>{const q=P(e,ll); if(!q||a<=0) return; label(e.ctx,txt,q[0]+dx,q[1]+dy,{color:col,alpha:a,font:`800 ${size}px ${FD}`});};
function big(ctx,txt,a,y=700,col='#fff',size=120){if(a<=0||window.NO_CHIPS) return; if(KV.LOOK==='v3') return KV.bigText(ctx,txt,a,y,col,size); ctx.save(); ctx.globalAlpha=a; ctx.font=`800 ${size}px ${FD}`; ctx.textAlign='center'; ctx.lineWidth=12; ctx.strokeStyle='rgba(5,14,24,0.85)'; ctx.lineJoin='round'; ctx.strokeText(txt,540,y); ctx.fillStyle=col; ctx.fillText(txt,540,y); ctx.restore();}
const cs=(e,ids,col,a)=>ids.forEach(k=>hl(e,k,col,a,{outline:false}));
function pulse(e,ll,t,a,col=C.target,r0=11){if(a<=0) return; const {ctx}=e; const q=P(e,ll); ctx.save(); for(let r=0;r<2;r++){const ph=((t*0.8)+r/2)%1; ctx.beginPath(); ctx.arc(q[0],q[1],r0+ph*50,0,7); ctx.strokeStyle=col; ctx.globalAlpha=a*(1-ph); ctx.lineWidth=5; ctx.stroke();} ctx.globalAlpha=a; ctx.beginPath(); ctx.arc(q[0],q[1],r0,0,7); ctx.fillStyle=col; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle='#fff'; ctx.stroke(); ctx.restore();}
function line(e,pts,col,prog,w=10,dash=null){if(prog<=0) return; const {ctx}=e; const q=pts.map(p=>P(e,p)); const n=Math.max(2,Math.floor(q.length*Math.min(1,prog))+(prog>=1?0:1)); ctx.save(); ctx.lineCap='round'; ctx.lineJoin='round'; ctx.strokeStyle='rgba(5,14,24,0.7)'; ctx.lineWidth=w+7; ctx.beginPath(); q.slice(0,n).forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.stroke(); ctx.strokeStyle=col; ctx.lineWidth=w; if(dash) ctx.setLineDash(dash); ctx.stroke(); ctx.restore();}
function arrow(ctx,x0,y0,x1,y1,a,col,w=12){if(a<=0) return; const k=eout(a); const x=x0+(x1-x0)*k, y=y0+(y1-y0)*k; ctx.save(); ctx.globalAlpha=Math.min(1,a*1.5); ctx.strokeStyle=col; ctx.fillStyle=col; ctx.lineWidth=w; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x,y); ctx.stroke(); const an=Math.atan2(y1-y0,x1-x0); ctx.beginPath(); ctx.moveTo(x+Math.cos(an)*22,y+Math.sin(an)*22); ctx.lineTo(x+Math.cos(an+2.4)*26,y+Math.sin(an+2.4)*26); ctx.lineTo(x+Math.cos(an-2.4)*26,y+Math.sin(an-2.4)*26); ctx.closePath(); ctx.fill(); ctx.restore();}


const G10=window.G10; const F=k=>G10[k]?{type:'Feature',geometry:G10[k]}:KV.byId().get(k);
function fill(e,k,col,a,lw=3){if(a<=0) return; const {ctx,path}=e; ctx.save(); ctx.beginPath(); path(F(k)); ctx.globalAlpha=a*0.4; ctx.fillStyle=col; ctx.fill(); ctx.globalAlpha=Math.min(1,a*1.5); ctx.strokeStyle=col; ctx.lineWidth=lw; ctx.lineJoin='round'; ctx.stroke(); ctx.restore();}



const fx=FX.make({big,chip,fill,P}); const {A,win,VW}=fx; const {PK,GO,CY,TE,RD}=fx.COL;
function riv(e,pts,prog,col=WAT,w=7){if(prog<=0) return; const {ctx}=e; ctx.save(); ctx.shadowColor=col; ctx.shadowBlur=14; line(e,pts,col,prog,w); ctx.restore();}
function card(ctx,u,n,title){const a=clamp(u/0.25)*(1-clamp((u-2.1)/0.4)); if(a<=0||window.NO_CHIPS) return; ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='rgba(6,16,26,0.78)'; ctx.fillRect(0,0,W,H); ctx.textAlign='center'; ctx.fillStyle=PK; ctx.font=`700 34px ${KV.FM}`; ctx.fillText('KAPITEL '+n,W/2,H/2-70); const k=1+0.08*(1-eout(clamp(u/0.6))); ctx.translate(W/2,H/2+30); ctx.scale(k,k); ctx.fillStyle='#fff'; ctx.font=`800 104px ${FD}`; ctx.fillText(title,0,0); ctx.restore();}
function sides(ctx,a,u,tl,tr,l,r){if(a<=0) return; const y=360,w=760,h=110+Math.max(l.length,r.length)*72; [[110+0,l,tl,GO],[W-110-w,r,tr,PK]].forEach(([x,txt,t0,col])=>{const k=clamp((u-t0)/0.4); if(k<=0) return; ctx.save(); ctx.globalAlpha=a*k; rr(ctx,x,y+(1-eout(k))*30,w,h,32); ctx.fillStyle='rgba(6,20,40,0.86)'; ctx.fill(); ctx.strokeStyle=col; ctx.lineWidth=3; ctx.stroke(); ctx.fillStyle=col; ctx.font=`700 30px ${KV.FM}`; ctx.fillText(txt[0],x+40,y+70); ctx.fillStyle='#fff'; ctx.font=`800 54px ${FD}`; txt.slice(1).forEach((l,i)=>ctx.fillText(l,x+40,y+160+i*72)); ctx.restore();});}
function subscribe(ctx,a){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='rgba(6,16,26,0.7)'; ctx.fillRect(0,0,W,H); ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.font=`800 140px ${FD}`; ctx.fillText('geofy',W/2-14,H/2-20); ctx.fillStyle=PK; ctx.fillText('.',W/2+188,H/2-20); rr(ctx,W/2-200,H/2+50,400,96,48); ctx.fillStyle=PK; ctx.fill(); ctx.fillStyle='#fff'; ctx.font=`800 44px ${FB}`; ctx.fillText('Abonnieren',W/2,H/2+113); ctx.restore();}
function poly(e,pts,col,a,stroke){if(a<=0) return; const {ctx}=e; ctx.save(); ctx.globalAlpha=a; ctx.beginPath(); pts.forEach((p,i)=>{const q=P(e,p); i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}); ctx.closePath(); ctx.fillStyle=col; ctx.fill(); if(stroke){ctx.setLineDash([12,8]); ctx.strokeStyle=stroke; ctx.lineWidth=3; ctx.stroke();} ctx.restore();}
const {pop,counter,flash,badge,stamp,xmark,bars,gauge,ripple}=fx;
const W=KV.W, H=KV.H, Y=330, CY_=930;
const VL=(lon,lat,w)=>({lon,lat,scale:1700/(w*Math.PI/180)});
const WAT='#3FA9FF', CY2='#7FD0FF', GR='#7FCB6A', ICE='#BFE6FF', LT='#FFD76A';
const MOS=[37.62,55.75], SPB=[30.32,59.94], KGD=[20.5,54.7], KAM=[158.65,53.02], OYM=[143.15,63.46], VER=[133.39,67.55], YAK=[129.73,62.03], NOR=[88.2,69.35], MAG=[150.8,59.56], ANA=[177.5,64.73], VLA=[131.9,43.12], OKH=[141.5,59.4], QAS=[68.25,58.2], NSK=[82.92,55.03], OMS=[73.37,54.98], KRA=[92.87,56.01], IRK=[104.3,52.29];
const URAL=[[66,68.5],[60.5,66],[59.3,63],[59,60],[59.5,57],[59.2,54],[58.5,51.5]];
const TRANS=[MOS,[44,56.3],[56.25,58.0],[60.6,56.84],[65.5,57.15],OMS,NSK,KRA,[98,55.9],IRK,[107.6,51.83],[113.5,52.03],[123.9,54],[128.5,50.9],[135.07,48.48],VLA];
const OB=[[84,53],[83,55],[82,57],[78,59.5],[75,61],[69,61],[66,64],[66,66.5],[72,67.5],[73,71]], YEN=[[92,56],[93,58],[90,60],[88,63],[87,66],[86,69],[82,71.5]], LENA=[[106,54],[108,57],[114,59.5],[121,60.5],[128,62],[129.7,62.5],[127,66],[124,70],[127,72.5]];
const YAKP=[[114,57],[120,56.2],[128,56],[136,57.5],[141,60],[147,62],[152,64],[158,66],[162,68],[160,70],[150,72],[135,72],[125,74],[112,73.5],[107,70],[105,66],[108,61],[106,57]];
const PERMA=[[30,69],[45,67.5],[55,66],[60,64],[70,62],[80,60],[88,57],[95,54],[102,51],[110,50],[118,50],[125,52],[130,53],[135,55],[140,58],[150,59],[160,59],[163,62],[175,64],[190,66],[190,72],[140,78],[105,80],[90,78],[70,75],[55,73],[45,70],[30,70]];
const ALASKA=[[-141,69.6],[-156,71.3],[-166,68.8],[-165,62],[-162,59.5],[-158,58.5],[-152,57.5],[-150,61],[-145,60],[-141,60.3]];
const CANB=[[-123,49],[-110,49],[-95,49],[-89,48],[-84,46.5],[-82.5,43],[-79,43.3],[-74.5,45],[-71,45],[-67.8,47]];
const vWorld=VL(60,40,200), vRus=VL(100,62,150), vWest=VL(42,56,40), vYak=VL(132,64,50), vOym=VL(140,64,22), vSib=VL(95,58,80), vRiv=VL(95,63,75), vEast=VL(145,58,70), vTrans=VL(95,55,120), vNor=VL(88,70.5,30), vMag=VL(160,62,45), vCan=VL(-95,55,80), vArc=VL(100,70,130), vYakC=VL(129.7,62.0,8);
const vG=vRus;
function rng(i){const x=Math.sin(i*127.1+311.7)*43758.5453; return x-Math.floor(x);}
const LIGHTS=(()=>{const o=[]; const g=i=>{let a=0; for(let k=0;k<4;k++) a+=rng(i*7+k*131); return (a-2)/1.15;};
 const C=[[37.6,55.75,4],[30.3,59.9,2.5],[44,56.3,1.2],[49.1,55.8,1.2],[50.1,53.2,1.1],[44.5,48.7,1],[39.7,47.2,1.2],[39,45,1.2],[39.2,51.7,1],[46,51.5,0.9],[56,54.7,1],[56.25,58,0.9],[60.6,56.8,1.2],[61.4,55.2,1],[39.9,57.6,0.8],[37.6,54.2,0.9],[33,68.9,0.4],[40.5,64.5,0.4],[36,52,0.8],[42,54,0.7],[48,46.3,0.6],[45,43,0.9]];
 let n=0; C.forEach(([x,y,w])=>{for(let j=0;j<Math.round(26*w);j++,n++) o.push([x+g(n)*1.1*Math.sqrt(w),y+g(n+5000)*0.7*Math.sqrt(w),0]);});
 for(let i=0;i<90;i++) o.push([32+rng(i+7000)*26,48+rng(i+8000)*10,0]);
 TRANS.forEach((p,k)=>{if(k<TRANS.length-1){const q=TRANS[k+1]; for(let j=0;j<8;j++){const f=j/8; o.push([p[0]+(q[0]-p[0])*f+(rng(k*50+j)-0.5)*1.2,p[1]+(q[1]-p[1])*f+(rng(k*70+j)-0.5)*1.0,1]);}}});
 [NOR,MAG,YAK,ANA,[76.6,66.1],[64,67.5],[73.4,61.25],[76.5,61],[158.65,53.02]].forEach(p=>o.push([p[0],p[1],2])); return o;})();
function clipRus(e){const {ctx,path}=e; ctx.beginPath(); path(F('RUS')); ctx.clip();}
function lights(e,a,t){if(a<=0) return; const {ctx}=e; ctx.save(); clipRus(e); ctx.globalCompositeOperation='lighter'; LIGHTS.forEach((p,i)=>{const q=P(e,p); if(!q) return; const ai=a*(p[2]===0?0.9:p[2]===1?1:0.6)*(0.75+0.25*Math.sin(t*2+i)); const r=p[2]===0?3.2:4; const g=ctx.createRadialGradient(q[0],q[1],0,q[0],q[1],r*3); g.addColorStop(0,`rgba(255,215,106,${ai})`); g.addColorStop(1,'rgba(255,215,106,0)'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(q[0],q[1],r*3,0,7); ctx.fill();}); ctx.restore();}
function dark(ctx,a){if(a<=0) return; ctx.save(); ctx.globalAlpha=a*0.55; ctx.fillStyle='#02060C'; ctx.fillRect(0,0,W,H); ctx.restore();}
function fillF(e,feat,col,a){if(a<=0) return; const {ctx,path}=e; ctx.save(); ctx.beginPath(); path(feat); ctx.globalAlpha=a*0.45; ctx.fillStyle=col; ctx.fill(); ctx.globalAlpha=Math.min(1,a*1.5); ctx.strokeStyle=col; ctx.lineWidth=3; ctx.stroke(); ctx.restore();}
const moved=(geom,from,to)=>{const r1=d3.geoRotation([-from[0],-from[1]]), r2=d3.geoRotation([-to[0],-to[1]]); const mp=x=>typeof x[0]==='number'?r2.invert(r1(x)):x.map(mp); return {type:'Feature',geometry:{type:geom.type,coordinates:mp(geom.coordinates)}};};
let INDm=null; function indMoved(){if(!INDm){const f=F('IND'); INDm=moved(f.geometry,[79,22],[128,64]);} return INDm;}
function zones(e,a){if(a<=0) return; const {ctx}=e; ctx.save(); clipRus(e); for(let i=0;i<11;i++){const ai=clamp(a*11-i); if(ai<=0) continue; const x0=P(e,[20+i*15.5,60])[0], x1=P(e,[20+(i+1)*15.5,60])[0]; ctx.globalAlpha=ai*0.32; ctx.fillStyle=i%2?'#7FD0FF':'#FFE066'; ctx.fillRect(x0,0,x1-x0,H);} ctx.restore();}
function expand(e,k,col){if(k<=0) return; const {ctx,path}=e; const x=P(e,[58+k*135,60])[0]; ctx.save(); ctx.beginPath(); ctx.rect(0,0,x,H); ctx.clip(); ctx.beginPath(); path(F('RUS')); ctx.globalAlpha=0.45; ctx.fillStyle=col; ctx.fill(); ctx.restore();}
function thermo(ctx,a,u,t0,val,lab){if(a<=0) return; const x=1620,y0=250,h=500; const k=eout(clamp((u-t0)/1.4)); const v=lerp(0,val,k); const fy=v2y=>y0+h*(40-v2y)/110; ctx.save(); ctx.globalAlpha=a; rr(ctx,x-150,y0-50,300,h+250,40); ctx.fillStyle='rgba(6,20,40,0.88)'; ctx.fill(); rr(ctx,x-18,y0,36,h,18); ctx.fillStyle='rgba(255,255,255,0.15)'; ctx.fill();
 const yz=fy(0), yv=fy(v); ctx.fillStyle=v<0?'#5AB8FF':'#FF5A3D'; ctx.fillRect(x-14,Math.min(yz,yv),28,Math.abs(yv-yz)); ctx.beginPath(); ctx.arc(x,y0+h+40,36,0,7); ctx.fill(); ctx.strokeStyle='rgba(255,255,255,0.6)'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(x-30,yz); ctx.lineTo(x+30,yz); ctx.stroke();
 ctx.fillStyle='#fff'; ctx.font=`800 44px ${FD}`; ctx.textAlign='center'; ctx.fillText((v>0?'+':'')+v.toFixed(1).replace('.',',')+' °C',x,y0+h+130); ctx.font=`700 24px ${KV.FM}`; ctx.fillText(lab,x,y0+h+168); ctx.restore();}
function stilts(ctx,a,u,t0){if(a<=0) return; const x=260,y=300,w=1400,h=600; ctx.save(); ctx.globalAlpha=a; rr(ctx,x,y,w,h,30); ctx.fillStyle='rgba(6,20,40,0.9)'; ctx.fill(); const g=y+430; ctx.fillStyle='#5E5346'; ctx.fillRect(x+40,g,w-80,h-470); ctx.fillStyle='rgba(191,230,255,0.35)'; ctx.fillRect(x+40,g+40,w-80,h-500);
 ctx.fillStyle=ICE; ctx.font=`700 26px ${KV.FM}`; ctx.textAlign='left'; ctx.fillText('PERMAFROST',x+60,g+80);
 const k=eout(clamp((u-t0)/1.2)); const hx=x+w*0.55; ctx.fillStyle='#9AA7B4'; ctx.fillRect(hx,g-190,420,140); ctx.fillStyle='#C9D3DC'; ctx.beginPath(); ctx.moveTo(hx-20,g-190); ctx.lineTo(hx+210,g-260); ctx.lineTo(hx+440,g-190); ctx.fill();
 ctx.fillStyle='#8A8F96'; for(let i=0;i<5;i++) ctx.fillRect(hx+20+i*92,g-50,16,50+110*k);
 ctx.strokeStyle='rgba(127,208,255,0.9)'; ctx.lineWidth=4; for(let i=0;i<3;i++){const xx=hx-80+((u*120+i*160)%600); ctx.beginPath(); ctx.moveTo(xx,g-25); ctx.lineTo(xx+60,g-25); ctx.stroke();}
 const ox=x+120; ctx.fillStyle='#9AA7B4'; ctx.fillRect(ox,g-140+40*k,360,140); ctx.fillStyle='rgba(255,90,61,0.5)'; ctx.beginPath(); ctx.ellipse(ox+180,g+30,240,50*k+10,0,0,7); ctx.fill();
 ctx.fillStyle='#fff'; ctx.font=`800 34px ${FD}`; ctx.textAlign='center'; ctx.fillText('ohne Pfähle: Boden taut, Haus sackt',ox+180,y+70); ctx.fillText('auf Pfählen: kalte Luft darunter',hx+210,y+70); ctx.restore();}
function tl(ctx,a,u,items){if(a<=0) return; const y=900,x0=300,x1=1620; ctx.save(); ctx.globalAlpha=a; ctx.strokeStyle='rgba(255,255,255,0.7)'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(x0,y); ctx.lineTo(x1,y); ctx.stroke();
 items.forEach(([yr,lab,t0],i)=>{const ai=A(u,t0,0.3); if(ai<=0) return; const x=x0+(x1-x0)*(yr-1560)/(1900-1560); ctx.globalAlpha=a*ai; ctx.fillStyle=GO; ctx.beginPath(); ctx.arc(x,y,12,0,7); ctx.fill(); ctx.fillStyle='#fff'; ctx.font=`800 38px ${FD}`; ctx.textAlign='center'; ctx.fillText(String(yr),x,y-30); ctx.font=`700 26px ${FD}`; ctx.fillText(lab,x,y+50);}); ctx.restore();}
function dots(e,pts,a,col,t){pts.forEach(([ll,n],i)=>{const ai=clamp(a*pts.length-i); if(ai>0){pulse(e,ll,t,ai,col,9); tag(e,ll,n,ai,0,-46,'#fff',28);}});}
const S=(o)=>Object.assign({noSubs:true,swish:[],pops:[]},o);
const scenes=[
 // Kapitel 1
 S({head:'Warum ist Russland so leer?', headInstant:true, say:S_say[0], cams:[{at:0,view:vWorld},{at:0.2,view:vRus,fly:2.4}], pops:[sc=>wt(sc,'17 Millionen'),sc=>wt(sc,'Zeitzonen'),sc=>wt(sc,'Kamtschatka')], swish:[0.2],
  under:[e=>{const {u,sc}=e; fill(e,'RUS',OR,A(u,0.4,1.0),2); zones(e,A(u,wt(sc,'Zeitzonen')-0.2,1.6)*(1-A(u,wt(sc,'Kaliningrad')-0.3,0.4)));}],
  over:[e=>{const {u,sc,ctx,t}=e; const t17=wt(sc,'17 Millionen'), tz=wt(sc,'Zeitzonen'), tk=wt(sc,'Kaliningrad'), tm=wt(sc,'Kamtschatka');
   pop(ctx,'Das größte Land der Erde',win(u,0.3,t17-0.3,0.15),u,0.3,Y,'#fff',100); counter(ctx,0,17,win(u,t17-0.3,tz,0.2),u,t17-0.3,Y,140,' Mio. km²'); pop(ctx,'11 Zeitzonen',win(u,tz,tk,0.15),u,tz,Y,GO,130);
   pulse(e,KGD,t,A(u,tk,0.3),CY2,10); tag(e,KGD,'Kaliningrad · 22 Uhr',A(u,tk,0.3),0,-48,'#fff',30); pulse(e,KAM,t,A(u,tm,0.3),GO,10); tag(e,KAM,'Kamtschatka · 8 Uhr',A(u,tm,0.3),-60,-48,'#fff',30);}]}),
 S({head:'Warum ist Russland so leer?', say:S_say[1], cams:[{at:0,view:vRus,fly:0.6}], pops:[sc=>wt(sc,'140'),sc=>wt(sc,'Bangladesch'),sc=>wt(sc,'acht')],
  under:[e=>{fill(e,'RUS',OR,1-A(e.u,wt(e.sc,'acht'),0.6)*0.6,2); fill(e,'BGD',GO,A(e.u,wt(e.sc,'Bangladesch'),0.4),2);}],
  over:[e=>{const {u,sc,ctx}=e; const t1=wt(sc,'140'), tb=wt(sc,'Bangladesch'), ta=wt(sc,'acht'), td=wt(sc,'Deutschland');
   counter(ctx,0,140,win(u,t1-0.3,tb,0.2),u,t1-0.3,Y,140,' Mio.+'); bars(ctx,win(u,tb,ta,0.3),u,tb,[['Bangladesch: ≈ 175 Mio.',1,GO],['Russland: gut 140 Mio.',0.81,OR]],'Einwohner',560);
   bars(ctx,A(u,ta,0.3),u,ta,[['Deutschland: ≈ 235',1,CY2],['Russland: ≈ 8',0.034,OR]].filter((r,i)=>i==1||u>td),'Menschen pro km²',560);}]}),
 S({head:'Warum ist Russland so leer?', say:S_say[2], cams:[{at:0,view:vRus,fly:0.6},{at:sc=>wt(sc,'Kälte')-0.3,view:vArc,fly:2.0}], pops:[sc=>wt(sc,'so leer'),sc=>wt(sc,'Kälte'),sc=>wt(sc,'Flüssen'),sc=>wt(sc,'Tier')],
  under:[e=>{const {u,sc}=e; fill(e,'RUS',OR,0.4,2);}],
  over:[e=>{const {u,sc,ctx}=e; const tl0=wt(sc,'so leer'), tk=wt(sc,'Kälte'), tf=wt(sc,'Flüssen'), tt=wt(sc,'Tier');
   pop(ctx,'Warum so leer?',win(u,tl0-0.3,tk,0.15),u,tl0-0.3,Y,'#fff',140); chip(ctx,'1 · Kälte',560,A(u,tk,0.25),'#0B1C2A','rgba(127,208,255,0.96)'); chip(ctx,'2 · Flüsse in die falsche Richtung',660,A(u,tf,0.25),'#0B1C2A','rgba(127,208,255,0.96)'); chip(ctx,'3 · ein kleines Tier, so wertvoll wie Gold',760,A(u,tt,0.25),'#0B1C2A','rgba(255,224,102,0.96)');
   line(e,OB,WAT,A(u,tf,1.2),6); line(e,YEN,WAT,A(u,tf+0.2,1.2),6); line(e,LENA,WAT,A(u,tf+0.4,1.2),6);}]}),
 // Kapitel 2
 S({head:'Wo die Menschen wirklich leben', say:S_say[3], cams:[{at:0,view:vRus,fly:1.6}], pops:[sc=>wt(sc,'Ural'),sc=>wt(sc,'drei von vier'),sc=>wt(sc,'Moskau')], swish:[0],
  under:[e=>{const {u,sc,ctx}=e; const tv=wt(sc,'Viertel'); const a=A(u,tv,0.5); if(a>0){ctx.save(); clipRus(e); const xu=P(e,[59.5,60])[0]; ctx.globalAlpha=a*0.45; ctx.fillStyle=GO; ctx.fillRect(0,0,xu,H); ctx.restore();}}],
  over:[e=>{const {u,sc,ctx,t}=e; const tu=wt(sc,'Ural'), tv=wt(sc,'Viertel'), td=wt(sc,'drei von vier'), tm=wt(sc,'Moskau');
   line(e,URAL,'#fff',A(u,tu-0.3,1.0),7); tag(e,[60,62],'Ural',A(u,tu,0.3),70,0,'#fff',32);
   pop(ctx,'Europa: nur ≈ ¼ der Fläche',win(u,tv,td,0.15),u,tv,Y,GO,90); pop(ctx,'aber ≈ ¾ der Menschen',win(u,td,tm,0.15),u,td,Y,OR,100);
   dots(e,[[MOS,'Moskau'],[SPB,'St. Petersburg']],A(u,tm,0.5),GO,t); chip(ctx,'zusammen rund 18 Mio. Einwohner',CY_,A(u,tm+0.6,0.25));}],
  top:[e=>card(e.ctx,e.u,2,'Wo die Menschen wirklich leben')]}),
 S({head:'Wo die Menschen wirklich leben', say:S_say[4], cams:[{at:0,view:vRus,fly:0.6},{at:1.0,view:vSib,fly:2.0}], pops:[sc=>wt(sc,'Sibirien'),sc=>wt(sc,'Drei Viertel'),sc=>wt(sc,'gleichmäßig')], swish:[1.0],
  under:[e=>{const {u,sc,ctx}=e; const a=A(u,wt(sc,'Sibirien'),0.5); if(a>0){ctx.save(); clipRus(e); const xu=P(e,[59.5,60])[0]; ctx.globalAlpha=a*0.4; ctx.fillStyle=CY2; ctx.fillRect(xu,0,W,H); ctx.restore();}}],
  over:[e=>{const {u,sc,ctx}=e; const ts=wt(sc,'Sibirien'), td=wt(sc,'Drei Viertel'), tg=wt(sc,'gleichmäßig');
   tag(e,[90,62],'Sibirien',A(u,ts,0.3),0,0,'#fff',40); tag(e,[140,58],'Ferner Osten',A(u,ts+0.5,0.3),0,0,'#fff',36);
   bars(ctx,A(u,td,0.3),u,td,[['Fläche östlich des Urals: ≈ 75 %',1,CY2],['Menschen östlich des Urals: ≈ 25 %',0.33,OR]],'Asiatischer Teil Russlands',560); pop(ctx,'… und ungleich verteilt',A(u,tg,0.15),u,tg,Y,'#fff',96);}]}),
 S({head:'Wo die Menschen wirklich leben', say:S_say[5], cams:[{at:0,view:vRus,fly:1.8}], pops:[sc=>wt(sc,'Satellitenbildern'),sc=>wt(sc,'Östlich'),sc=>wt(sc,'Dunkelheit')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const tsb=wt(sc,'Satellitenbildern'), tw=wt(sc,'Westen'), to=wt(sc,'Östlich'), td=wt(sc,'Dunkelheit');
   dark(ctx,A(u,tsb-0.4,0.8)); lights(e,A(u,tw-0.2,0.6),t); pop(ctx,'Russland bei Nacht',win(u,tsb-0.3,tw,0.15),u,tsb-0.3,Y,'#fff',110);
   pop(ctx,'Westen: ein Lichtermeer',win(u,tw,to,0.15),u,tw,Y,LT,100); pop(ctx,'eine dünne Kette nach Osten',win(u,to,td,0.15),u,to,Y,LT,90); pop(ctx,'Norden: fast nur Dunkel',A(u,td,0.15),u,td,Y,'#fff',100);
   chip(ctx,'vereinfachte Darstellung',CY_,A(u,tw,0.25),'#fff','rgba(6,20,40,0.88)',28);}]}),
 S({head:'Wo die Menschen wirklich leben', say:S_say[6], cams:[{at:0,view:vYak,fly:2.0}], pops:[sc=>wt(sc,'Jakutien'),sc=>wt(sc,'Indien'),sc=>wt(sc,'eine Million')], swish:[0],
  under:[e=>{const {u,sc}=e; poly(e,YAKP,'rgba(255,224,102,0.35)',A(u,wt(sc,'Jakutien'),0.6),GO); fillF(e,indMoved(),OR,A(u,wt(sc,'Indien'),0.6)*(1-A(u,wt(sc,'eine Million')+0.5,0.6)));}],
  over:[e=>{const {u,sc,ctx}=e; const tj=wt(sc,'Jakutien'), ti=wt(sc,'Indien'), t14=wt(sc,'1,4 Milliarden'), tm=wt(sc,'eine Million'), td=wt(sc,'drei Menschen');
   tag(e,[128,66],'Jakutien',A(u,tj,0.3)*(1-A(u,ti,0.3)),0,0,'#fff',40); pop(ctx,'Jakutien: > 3 Mio. km²',win(u,tj,ti,0.15),u,tj,Y,GO,100); pop(ctx,'fast so groß wie Indien',win(u,ti,t14,0.15),u,ti,Y,OR,100); chip(ctx,'Indien in echter Größe verschoben',CY_,win(u,ti,tm,0.25),'#fff','rgba(255,122,61,0.95)',30);
   bars(ctx,A(u,t14,0.3),u,t14,[['Indien: > 1,4 Mrd. Menschen',1,OR],['Jakutien: ≈ 1 Mio.',0.004,GO]].filter((r,i)=>i==0||u>tm),'Einwohner',560); pop(ctx,'≈ 3 Menschen auf 10 km²',A(u,td,0.15),u,td,Y,'#fff',100);}]}),
 // Kapitel 3
 S({head:'Die Kälte', say:S_say[7], cams:[{at:0,view:vYak,fly:1.4},{at:sc=>wt(sc,'Oimjakon')-0.4,view:vOym,fly:1.8}], pops:[sc=>wt(sc,'Klima'),sc=>wt(sc,'Oimjakon'),sc=>wt(sc,'67,7')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const tk=wt(sc,'Klima'), to=wt(sc,'Oimjakon'), t67=wt(sc,'67,7'), tc=wt(sc,'kältesten');
   pop(ctx,'Grund 1: das Klima',win(u,tk-0.3,to,0.15),u,tk-0.3,Y,CY2,110); pulse(e,OYM,t,A(u,to,0.3),CY2,11); tag(e,OYM,'Oimjakon',A(u,to,0.3),0,-50,'#fff',34);
   thermo(ctx,A(u,t67-0.6,0.3),u,t67-0.4,-67.7,'Oimjakon, 1933'); pop(ctx,'einer der kältesten bewohnten Orte',A(u,tc,0.15),u,tc,Y,'#fff',76);}],
  top:[e=>card(e.ctx,e.u,3,'Die Kälte')]}),
 S({head:'Die Kälte', say:S_say[8], cams:[{at:0,view:VL(60,55,150),fly:2.0}], pops:[sc=>wt(sc,'Atlantik'),sc=>wt(sc,'Gebirge'),sc=>wt(sc,'Eismeer')], swish:[0],
  over:[e=>{const {u,sc,ctx}=e; const tl0=wt(sc,'Landmasse'), ta=wt(sc,'Atlantik'), tg=wt(sc,'Gebirge'), te=wt(sc,'Eismeer');
   pop(ctx,'riesig, weit im Norden, weit vom Meer',win(u,tl0,ta,0.15),u,tl0,Y,'#fff',76);
   const p0=P(e,[-20,50]), p1=P(e,[35,55]); arrow(ctx,p0[0],p0[1],p1[0],p1[1],A(u,ta,1.0),'#FF9A6A',14); tag(e,[-15,46],'milde Atlantikluft',A(u,ta,0.3),0,0,'#fff',30); pop(ctx,'Atlantikluft kommt kaum an',win(u,ta+0.6,tg,0.15),u,ta+0.6,Y,OR,90);
   [[85,49],[105,50],[125,52],[150,58]].forEach((m,i)=>{const q=P(e,m); const a=A(u,tg+i*0.15,0.3); if(a>0&&q){ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='#E8E2D6'; ctx.beginPath(); ctx.moveTo(q[0]-40,q[1]+25); ctx.lineTo(q[0],q[1]-35); ctx.lineTo(q[0]+40,q[1]+25); ctx.fill(); ctx.restore();}});
   const n0=P(e,[95,82]), n1=P(e,[95,64]); arrow(ctx,n0[0],n0[1]+10,n1[0],n1[1],A(u,te,1.0),ICE,16); pop(ctx,'nach Norden: alles offen',A(u,te,0.15),u,te,Y,ICE,96);}]}),
 S({head:'Die Kälte', say:S_say[9], cams:[{at:0,view:vYak,fly:1.6}], pops:[sc=>wt(sc,'Werchojansk'),sc=>wt(sc,'minus 60'),sc=>wt(sc,'hundert'),sc=>wt(sc,'Landwirtschaft')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const tw=wt(sc,'Werchojansk'), t38=wt(sc,'38 Grad'), tm=wt(sc,'minus 60'), th=wt(sc,'hundert'), tl0=wt(sc,'Landwirtschaft');
   pulse(e,VER,t,A(u,tw,0.3),OR,11); tag(e,VER,'Werchojansk',A(u,tw,0.3),0,-50,'#fff',34);
   thermo(ctx,win(u,t38-0.4,tm,0.3),u,t38-0.3,38,'Sommer 2020'); thermo(ctx,win(u,tm-0.2,th+0.6,0.3),u,tm-0.1,-60,'Winter'); pop(ctx,'Arktis-Rekord (WMO)',win(u,t38,tm,0.15),u,t38,Y,OR,100);
   pop(ctx,'fast 100 Grad Unterschied',win(u,th,tl0,0.15),u,th,Y,'#fff',100); pop(ctx,'nur 3–4 Monate für Ackerbau',A(u,tl0,0.15),u,tl0,Y,GR,90);}]}),
 // Kapitel 4
 S({head:'Gefrorener Boden', say:S_say[10], cams:[{at:0,view:vRus,fly:2.0}], pops:[sc=>wt(sc,'65 Prozent'),sc=>wt(sc,'warmes Haus'),sc=>wt(sc,'sackt')], swish:[0],
  under:[e=>{const {u,sc,ctx}=e; const a=A(u,wt(sc,'65 Prozent')-0.3,1.0); if(a>0){ctx.save(); clipRus(e); poly(e,PERMA,'rgba(191,230,255,0.55)',a); ctx.restore();} fill(e,'RUS','#ffffff',0.15,1.5);}],
  over:[e=>{const {u,sc,ctx}=e; const t65=wt(sc,'65 Prozent'), th=wt(sc,'warmes Haus');
   pop(ctx,'Grund 2: der Boden',win(u,0.2,t65-0.3,0.15),u,0.2,Y,ICE,110); counter(ctx,0,65,win(u,t65-0.3,th,0.2),u,t65-0.3,Y,150,' %'); chip(ctx,'Permafrost: das ganze Jahr gefroren',CY_,win(u,t65,th,0.25),'#0B1C2A','rgba(191,230,255,0.96)');
   stilts(ctx,A(u,th-0.2,0.3),u,th+0.5);}],
  top:[e=>card(e.ctx,e.u,4,'Gefrorener Boden, falsche Flüsse')]}),
 S({head:'Gefrorener Boden', say:S_say[11], cams:[{at:0,view:vYak,fly:1.6},{at:1.2,view:vYakC,fly:2.0}], pops:[sc=>wt(sc,'Jakutsk'),sc=>wt(sc,'Betonpfählen'),sc=>wt(sc,'Vielfaches')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const tj=wt(sc,'Jakutsk'), tb=wt(sc,'Betonpfählen'), tv=wt(sc,'Vielfaches'); pulse(e,YAK,t,A(u,tj,0.3),ICE,11); tag(e,YAK,'Jakutsk',A(u,tj,0.3)*(1-A(u,tb-0.4,0.3)),0,-50,'#fff',36);
   pop(ctx,'größte Stadt auf Dauerfrost',win(u,tj,tb-0.4,0.15),u,tj,Y,'#fff',90); stilts(ctx,win(u,tb-0.4,tv,0.3),u,tb); stamp(ctx,'BAUEN KOSTET EIN VIELFACHES',A(u,tv,0.2),u,tv,Y+40,OR);}]}),
 S({head:'Falsche Flüsse', say:S_say[12], cams:[{at:0,view:vRiv,fly:2.0}], pops:[sc=>wt(sc,'Ob,'),sc=>wt(sc,'Norden'),sc=>wt(sc,'ins Eis')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const to=wt(sc,'Ob,'), tn=wt(sc,'Norden'), th=wt(sc,'Handelshäfen'), ti=wt(sc,'ins Eis');
   line(e,OB,WAT,A(u,to,2.0),8); line(e,YEN,WAT,A(u,to+0.5,2.0),8); line(e,LENA,WAT,A(u,to+1.0,2.0),8);
   tag(e,[70,63],'Ob',A(u,to,0.3),0,0,'#fff',34); tag(e,[89,64],'Jenissei',A(u,to+0.5,0.3),0,0,'#fff',34); tag(e,[121,64],'Lena',A(u,to+1.0,0.3),0,0,'#fff',34);
   pop(ctx,'Riesenflüsse',win(u,0.3,tn,0.15),u,0.3,Y,'#fff',120); pop(ctx,'alle fließen nach Norden',win(u,tn,th,0.15),u,tn,Y,WAT,100); pop(ctx,'keine Handelshäfen',win(u,th,ti,0.15),u,th,Y,'#fff',100);
   [[73,72],[82,72.5],[127,73.5]].forEach((m,i)=>{const q=P(e,m); const a=A(u,ti+i*0.15,0.3); if(a>0&&q){ctx.save(); ctx.globalAlpha=a; ctx.fillStyle=ICE; ctx.beginPath(); ctx.arc(q[0],q[1],26,0,7); ctx.fill(); ctx.restore();}}); stamp(ctx,'… SONDERN INS EIS',A(u,ti,0.2),u,ti,Y,ICE);}]}),
 S({head:'Falsche Flüsse', say:S_say[13], cams:[{at:0,view:VL(122,63,30),fly:1.8}], pops:[sc=>wt(sc,'Frühling'),sc=>wt(sc,'staut'),sc=>wt(sc,'gesprengt')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const tf=wt(sc,'Frühling'), ts=wt(sc,'Süden taut'), tst=wt(sc,'staut'), tg=wt(sc,'gesprengt');
   line(e,LENA,WAT,1,9); const lower=LENA.slice(5); line(e,lower,ICE,A(u,ts,0.6),12); tag(e,[108,57],'taut schon',A(u,ts,0.3),110,0,'#fff',30); tag(e,[126,69],'noch gefroren',A(u,ts+0.5,0.3),120,0,ICE,30);
   const q=P(e,[129,63]); const a=A(u,tst,0.5); if(a>0&&q){ctx.save(); ctx.globalAlpha=a*0.55; ctx.fillStyle=WAT; ctx.beginPath(); ctx.ellipse(q[0],q[1],80+140*A(u,tst,2.0),50+80*A(u,tst,2.0),0.3,0,7); ctx.fill(); ctx.restore();}
   pop(ctx,'Frühling: gefährlich',win(u,tf-0.3,tst,0.15),u,tf-0.3,Y,'#fff',110); pop(ctx,'Eisstau → Hochwasser',win(u,tst,tg,0.15),u,tst,Y,WAT,110); stamp(ctx,'EIS WIRD GESPRENGT',A(u,tg,0.2),u,tg,Y,OR); if(u>tg) flash(ctx,u,tg);}]}),
 // Kapitel 5
 S({head:'Wie Russland so groß wurde', say:S_say[14], cams:[{at:0,view:vRus,fly:2.0}], pops:[sc=>wt(sc,'unwirtlich'),sc=>wt(sc,'Zobel')], swish:[0],
  under:[e=>{fill(e,'RUS',OR,0.35,2);}],
  over:[e=>{const {u,sc,ctx}=e; const tz=wt(sc,'Zobel'); pop(ctx,'Warum gehört Sibirien zu Russland?',win(u,0.3,tz-0.2,0.15),u,0.3,Y,'#fff',80); pop(ctx,'Der Zobel',A(u,tz-0.2,0.15),u,tz-0.2,Y,GO,150); chip(ctx,'ein marderartiges Raubtier mit sehr wertvollem Fell',CY_,A(u,tz+0.4,0.25));}],
  top:[e=>card(e.ctx,e.u,5,'Wie Russland so groß wurde')]}),
 S({head:'Wie Russland so groß wurde', say:S_say[15], cams:[{at:0,view:vRus,fly:0.6}], pops:[sc=>wt(sc,'weiches Gold'),sc=>wt(sc,'1582'),sc=>wt(sc,'Osten')],
  under:[e=>{const {u,sc}=e; fill(e,'RUS','#ffffff',0.12,1.5); expand(e,A(u,wt(sc,'Osten')-0.3,4.0)*0.35,GO);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tg=wt(sc,'weiches Gold'), t15=wt(sc,'1582'), to=wt(sc,'Osten');
   pop(ctx,'Pelz = „weiches Gold“',win(u,tg-0.3,t15,0.15),u,tg-0.3,Y,GO,110); pulse(e,QAS,t,A(u,t15,0.3),GO,10); tag(e,QAS,'Khanat Sibir',A(u,t15+0.3,0.3),0,-48,'#fff',30);
   line(e,URAL,'#fff',1,5); pop(ctx,'1582: Jermak überquert den Ural',win(u,t15,to,0.15),u,t15,Y,'#fff',84); pop(ctx,'von Fluss zu Fluss nach Osten',A(u,to,0.15),u,to,Y,GO,90);
   tl(ctx,A(u,t15,0.3),u,[[1582,'Jermak',t15]]);}]}),
 S({head:'Wie Russland so groß wurde', say:S_say[16], cams:[{at:0,view:vRus,fly:0.6},{at:sc=>wt(sc,'Alaska')-0.6,view:VL(-175,62,110),fly:2.0}], pops:[sc=>wt(sc,'1639'),sc=>wt(sc,'60 Jahren'),sc=>wt(sc,'Alaska'),sc=>wt(sc,'1867')], swish:[sc=>wt(sc,'Alaska')-0.6],
  under:[e=>{const {u,sc}=e; expand(e,0.35+0.65*A(u,0.2,1.5),GO); poly(e,ALASKA,'rgba(255,224,102,0.4)',A(u,wt(sc,'Alaska'),0.4)*(1-A(u,wt(sc,'1867'),0.6)),GO);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t39=wt(sc,'1639'), t60=wt(sc,'60 Jahren'), tt=wt(sc,'Tribut'), ta=wt(sc,'Alaska'), t67=wt(sc,'1867');
   pulse(e,OKH,t,A(u,t39,0.3)*(1-A(u,ta-0.6,0.3)),GO,10); tag(e,OKH,'Pazifik 1639',A(u,t39,0.3)*(1-A(u,ta-0.6,0.3)),0,-48,'#fff',30);
   tl(ctx,win(u,0,ta-0.6,0.3),u,[[1582,'Jermak',-1],[1639,'Pazifik',t39]]); pop(ctx,'in rund 60 Jahren quer durch Asien',win(u,t60,tt,0.15),u,t60,Y,GO,80);
   chip(ctx,'Einheimische Völker mussten Tribut zahlen, oft in Pelzen',CY_,win(u,tt,ta-0.6,0.25),'#fff','rgba(6,20,40,0.9)',32);
   pop(ctx,'später sogar Alaska',win(u,ta,t67,0.15),u,ta,Y,GO,110); pop(ctx,'1867 an die USA verkauft',A(u,t67,0.15),u,t67,Y,'#fff',100);}]}),
 S({head:'Wie Russland so groß wurde', say:S_say[17], cams:[{at:0,view:vRus,fly:2.0}], pops:[sc=>wt(sc,'Städte'),sc=>wt(sc,'riesig')], swish:[0],
  under:[e=>{fill(e,'RUS',GO,0.35,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'Städte'), tj=wt(sc,'Jäger'), tr=wt(sc,'riesig');
   pop(ctx,'Pelze brauchen keine Städte',win(u,ts-0.4,tj,0.15),u,ts-0.4,Y,'#fff',100); [[68.25,58.2],[84.9,56.5],[92.9,56],[104.3,52.3],[129.7,62],[143.3,59.4]].forEach((p,i)=>{const a=A(u,tj+i*0.15,0.3); pulse(e,p,t,a,GO,7);}); chip(ctx,'nur Jäger, Festungen, Handelswege',CY_,win(u,tj,tr,0.25));
   stamp(ctx,'RIESIG, ABER LEER',A(u,tr,0.2),u,tr,Y,OR);}]}),
 // Kapitel 6
 S({head:'Ein Band aus Stahl', say:S_say[18], cams:[{at:0,view:vTrans,fly:2.0}], pops:[sc=>wt(sc,'1891'),sc=>wt(sc,'9.000'),sc=>wt(sc,'1916')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const t91=wt(sc,'1891'), tw=wt(sc,'Wladiwostok'), t9=wt(sc,'9.000'), t16=wt(sc,'1916');
   line(e,TRANS,'#FFD76A',A(u,t91,t16-t91+0.5),8); pulse(e,MOS,t,A(u,t91,0.3),GO,10); tag(e,MOS,'Moskau',A(u,t91,0.3),0,-48,'#fff',30); pulse(e,VLA,t,A(u,tw,0.3),GO,10); tag(e,VLA,'Wladiwostok',A(u,tw,0.3),0,-48,'#fff',30);
   pop(ctx,'die Transsibirische Eisenbahn',win(u,0.2,t9-0.3,0.15),u,0.2,Y,'#fff',84); counter(ctx,0,9289,win(u,t9-0.3,t16,0.2),u,t9-0.3,Y,140,' km'); pop(ctx,'1891 bis 1916',A(u,t16,0.15),u,t16,Y,GO,120);}],
  top:[e=>card(e.ctx,e.u,6,'Ein Band aus Stahl')]}),
 S({head:'Ein Band aus Stahl', say:S_say[19], cams:[{at:0,view:vTrans,fly:0.6}], pops:[sc=>wt(sc,'Nowosibirsk'),sc=>wt(sc,'schmalen Band'),sc=>wt(sc,'Getreide')],
  over:[e=>{const {u,sc,ctx,t}=e; const tn=wt(sc,'Nowosibirsk'), tb=wt(sc,'schmalen Band'), tk=wt(sc,'Kasachstan'), tg=wt(sc,'Getreide');
   line(e,TRANS,'#FFD76A',1,8); dots(e,[[NSK,'Nowosibirsk'],[OMS,'Omsk'],[KRA,'Krasnojarsk'],[IRK,'Irkutsk']],A(u,tn-0.2,1.6),GO,t);
   line(e,TRANS.slice(4,13),'rgba(255,215,106,0.25)',A(u,tb,0.8),70); pop(ctx,'ein schmales Band im Süden',win(u,tb,tk,0.15),u,tb,Y,GO,96);
   fill(e,'KAZ','#ffffff',A(u,tk,0.3)*0.6,1.5); fill(e,'MNG','#ffffff',A(u,tk+0.4,0.3)*0.6,1.5); fill(e,'CHN','#ffffff',A(u,tk+0.8,0.3)*0.6,1.5);
   pop(ctx,'am wärmsten, hier wächst Getreide',A(u,tg-0.6,0.15),u,tg-0.6,Y,GR,80);}]}),
 S({head:'Ein Band aus Stahl', say:S_say[20], cams:[{at:0,view:vArc,fly:2.0}], pops:[sc=>wt(sc,'Sowjetzeit'),sc=>wt(sc,'Gulag'),sc=>wt(sc,'Löhnen')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'Sowjetzeit'), tn=wt(sc,'Nickel'), tg=wt(sc,'Gulag'), tl0=wt(sc,'Löhnen');
   pop(ctx,'Sowjetzeit: Städte im hohen Norden',win(u,ts-0.3,tn,0.15),u,ts-0.3,Y,'#fff',84);
   [[NOR,'Nickel'],[[150.8,59.6],'Gold'],[[76.6,66.1],'Öl & Gas'],[[64,67.5],'Kohle']].forEach(([p,n],i)=>{const a=A(u,tn+i*0.3,0.3); pulse(e,p,t,a,OR,9); tag(e,p,n,a,0,i>=2?(i==2?-46:46):-46,'#fff',30);});
   chip(ctx,'Viele Städte bauten Häftlinge in Zwangsarbeitslagern (Gulag)',CY_,win(u,tg,tl0,0.25),'#fff','rgba(6,20,40,0.92)',32); pop(ctx,'später: hohe Löhne, Nordzuschläge',A(u,tl0,0.15),u,tl0,Y,GO,84);}]}),
 S({head:'Ein Band aus Stahl', say:S_say[21], cams:[{at:0,view:vNor,fly:2.0}], pops:[sc=>wt(sc,'Norilsk'),sc=>wt(sc,'175.000'),sc=>wt(sc,'Keine Straße')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const tn=wt(sc,'Norilsk'), t17=wt(sc,'175.000'), ts=wt(sc,'Keine Straße'), tf=wt(sc,'Flugzeug');
   pulse(e,NOR,t,1,OR,12); tag(e,NOR,'Norilsk',A(u,tn,0.3),0,-52,'#fff',38); const q=P(e,NOR), pc=P(e,[88.2,66.56]); if(q&&pc){const a=A(u,tn+0.3,0.4); ctx.save(); ctx.globalAlpha=a; ctx.setLineDash([14,10]); ctx.strokeStyle=CY2; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(0,pc[1]); ctx.lineTo(W,pc[1]); ctx.stroke(); ctx.restore(); label(ctx,'Polarkreis',120,pc[1]-24,{color:CY2,alpha:a,font:`700 28px ${FD}`});}
   counter(ctx,0,175000,win(u,t17-0.3,ts,0.2),u,t17-0.3,Y,130,''); chip(ctx,'Einwohner · nördlichste Großstadt der Welt',CY_,win(u,t17,ts,0.25));
   xmark(ctx,W/2,640,A(u,ts,0.3),3); pop(ctx,'keine Straße, keine Bahn',win(u,ts,tf,0.15),u,ts,Y,OR,100); pop(ctx,'nur Flugzeug oder Schiff',A(u,tf,0.15),u,tf,Y,'#fff',100);}]}),
 // Kapitel 7
 S({head:'Die große Abwanderung', say:S_say[22], cams:[{at:0,view:vEast,fly:2.0},{at:sc=>wt(sc,'Tschukotka')-0.6,view:VL(172,64,40),fly:1.6}], pops:[sc=>wt(sc,'1991'),sc=>wt(sc,'Magadan'),sc=>wt(sc,'130.000'),sc=>wt(sc,'50.000')], swish:[0,sc=>wt(sc,'Tschukotka')-0.6],
  over:[e=>{const {u,sc,ctx,t}=e; const t91=wt(sc,'1991'), tg=wt(sc,'gingen'), tm=wt(sc,'Magadan'), t4=wt(sc,'400.000'), t13=wt(sc,'130.000'), tc=wt(sc,'Tschukotka'), t16=wt(sc,'160.000'), t5=wt(sc,'50.000');
   pop(ctx,'1991: Die Sowjetunion zerfällt',win(u,t91-0.3,tg,0.15),u,t91-0.3,Y,'#fff',90); pop(ctx,'die Menschen gehen',win(u,tg,tm,0.15),u,tg,Y,OR,110);
   pulse(e,MAG,t,A(u,tm,0.3)*(1-A(u,tc-0.6,0.3)),OR,10); tag(e,MAG,'Region Magadan',A(u,tm,0.3)*(1-A(u,tc-0.6,0.3)),0,-48,'#fff',30);
   bars(ctx,win(u,t4,tc-0.3,0.3),u,t4,[['1989: fast 400.000',1,'#9AA7B4'],['heute: ≈ 130.000',0.33,OR]].filter((r,i)=>i==0||u>t13),'Region Magadan',560);
   pulse(e,ANA,t,A(u,tc,0.3),OR,10); tag(e,ANA,'Tschukotka',A(u,tc,0.3),0,-48,'#fff',30);
   bars(ctx,A(u,t16,0.3),u,t16,[['Anfang 1990er: > 160.000',1,'#9AA7B4'],['heute: < 50.000',0.3,OR]].filter((r,i)=>i==0||u>t5),'Tschukotka',560);}],
  top:[e=>card(e.ctx,e.u,7,'Die große Abwanderung')]}),
 S({head:'Die große Abwanderung', say:S_say[23], cams:[{at:0,view:vRus,fly:2.0}], pops:[sc=>wt(sc,'Siedlungen'),sc=>wt(sc,'Westen oder Süden'),sc=>wt(sc,'Fernen Osten')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'Siedlungen'), tw=wt(sc,'Westen oder Süden'), tf=wt(sc,'Fernen Osten');
   pop(ctx,'Siedlungen fast leer',win(u,ts-0.3,tw,0.15),u,ts-0.3,Y,'#fff',110);
   [[[150,62],[110,53]],[[130,66],[95,56.5]],[[88,69],[83,57]],[[165,64],[135,50]],[[105,65],[62,56.5]],[[60,66],[42,56.5]]].forEach(([a0,b0],i)=>{const a=A(u,tw+i*0.2,0.8); const q0=P(e,a0), q1=P(e,b0); if(q0&&q1) arrow(ctx,q0[0],q0[1],q1[0],q1[1],a,'rgba(255,122,61,0.9)',8);});
   pop(ctx,'nach Westen oder Süden',win(u,tw,tf,0.15),u,tw,Y,OR,100); pop(ctx,'Ferner Osten: deutlich weniger Menschen',A(u,tf,0.15),u,tf,Y,'#fff',76);}]}),
 S({head:'Kein Einzelfall', say:S_say[24], cams:[{at:0,view:vWorld},{at:0.2,view:vCan,fly:2.4}], pops:[sc=>wt(sc,'Kanada'),sc=>wt(sc,'zwei Drittel'),sc=>wt(sc,'Kälte')], swish:[0.2],
  under:[e=>{fill(e,'CAN',CY2,A(e.u,wt(e.sc,'Kanada'),0.5),2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tk=wt(sc,'Kanada'), tz=wt(sc,'zwei Drittel'), th=wt(sc,'hundert Kilometer'), tc=wt(sc,'Kälte');
   pop(ctx,'Kanada: zweitgrößtes Land',win(u,tk,tz,0.15),u,tk,Y,'#fff',100); line(e,CANB,'rgba(255,215,106,0.45)',A(u,tz,1.2),40); line(e,CANB,'#FFD76A',A(u,tz,1.2),5);
   dots(e,[[[-79.38,43.65],'Toronto'],[[-73.57,45.5],'Montreal'],[[-123.1,49.28],'Vancouver']],A(u,tz,1.2),GO,t);
   counter(ctx,0,66,win(u,tz-0.3,tc,0.2),u,tz-0.3,Y,150,' %'); chip(ctx,'leben höchstens 100 km von der Grenze zu den USA entfernt (2021)',CY_,win(u,th,tc+1,0.25),'#0B1C2A','rgba(255,224,102,0.96)',32);
   pop(ctx,'gleiche Gründe: Kälte, Frost, Distanz',A(u,tc,0.15),u,tc,Y,ICE,80);}]}),
 // Kapitel 8
 S({head:'Wird Sibirien einmal voll?', say:S_say[25], cams:[{at:0,view:vWorld},{at:0.2,view:vArc,fly:2.4}], pops:[sc=>wt(sc,'zweieinhalbmal'),sc=>wt(sc,'Äcker'),sc=>wt(sc,'Schiffsrouten')], swish:[0.2],
  under:[e=>{fill(e,'RUS',OR,A(e.u,wt(e.sc,'zweieinhalbmal'),0.5)*0.7,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tz=wt(sc,'zweieinhalbmal'), ta=wt(sc,'Äcker'), ts=wt(sc,'Schiffsrouten');
   pop(ctx,'Es wird wärmer',win(u,0.2,tz,0.15),u,0.2,Y,OR,120); pop(ctx,'≈ 2,5 × schneller als der Schnitt',win(u,tz,ta,0.15),u,tz,Y,OR,90);
   pop(ctx,'neue Äcker im Norden?',win(u,ta,ts,0.15),u,ta,Y,GR,100); line(e,[[33,70],[55,71],[70,73.5],[90,76.5],[105,78],[120,74],[140,74.5],[160,71],[180,69.5],[190,66]],CY2,A(u,ts,1.8),6); pop(ctx,'längere eisfreie Seewege',A(u,ts,0.15),u,ts,Y,CY2,96);}],
  top:[e=>card(e.ctx,e.u,8,'Wird Sibirien einmal voll?')]}),
 S({head:'Wird Sibirien einmal voll?', say:S_say[26], cams:[{at:0,view:vYak,fly:1.8}], pops:[sc=>wt(sc,'Permafrost'),sc=>wt(sc,'Risse'),sc=>wt(sc,'Halt')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const tp=wt(sc,'Permafrost'), tr=wt(sc,'Risse'), th=wt(sc,'Halt');
   [[YAK,'Jakutsk'],[NOR,'Norilsk'],[MAG,'Magadan'],[[64,67.5],'Workuta']].forEach(([p,n],i)=>{const a=A(u,tp+i*0.2,0.3); pulse(e,p,t,a,OR,9); tag(e,p,n,a,0,-46,'#fff',28);});
   pop(ctx,'Permafrost taut',win(u,tp-0.3,tr,0.15),u,tp-0.3,Y,ICE,120); const a=A(u,tr,0.3); if(a>0){ctx.save(); ctx.globalAlpha=a; rr(ctx,660,480,600,360,24); ctx.fillStyle='rgba(6,20,40,0.9)'; ctx.fill(); ctx.fillStyle='#9AA7B4'; ctx.save(); ctx.translate(960,800); ctx.rotate(0.08*A(u,tr,2)); ctx.fillRect(-180,-240,360,240); ctx.strokeStyle='#0B1C2A'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(-40,-240); ctx.lineTo(-10,-170); ctx.lineTo(-50,-110); ctx.lineTo(-20,-40); ctx.stroke(); ctx.restore(); ctx.restore();}
   pop(ctx,'Risse in Häusern, Straßen, Pipelines',win(u,tr,th,0.15),u,tr,Y,'#fff',80); stamp(ctx,'STÄDTE VERLIEREN HALT',A(u,th-0.3,0.2),u,th-0.3,Y,OR);}]}),
 S({head:'Wird Sibirien einmal voll?', say:S_say[27], cams:[{at:0,view:vRus,fly:2.0}], pops:[sc=>wt(sc,'Geografie'),sc=>wt(sc,'Rändern')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const tg=wt(sc,'Geografie'), tk=wt(sc,'Kontinent'), tr=wt(sc,'Rändern');
   dark(ctx,A(u,tk,0.8)); lights(e,A(u,tk,0.8),t); pop(ctx,'Die Geografie entscheidet',win(u,tg-0.3,tk,0.15),u,tg-0.3,Y,'#fff',100); pop(ctx,'so groß wie ein Kontinent',win(u,tk,tr,0.15),u,tk,Y,GO,100); pop(ctx,'bewohnt an den Rändern',A(u,tr,0.15),u,tr,Y,LT,110);}]}),
 S({head:'Was denkst du?', say:S_say[28], cams:[{at:0,view:vRus,fly:0.6}], pops:[sc=>wt(sc,'besiedelt'),sc=>wt(sc,'leere Raum'),sc=>wt(sc,'abonnier')],
  under:[e=>{fill(e,'RUS',OR,0.35*(1-A(e.u,wt(e.sc,'abonnier')-0.5,0.4)),2);}],
  over:[e=>{const {u,sc,ctx}=e; const tb=wt(sc,'besiedelt'), to=wt(sc,'Oder'), ta=wt(sc,'abonnier');
   sides(ctx,1-A(u,ta-0.5,0.4),u,tb-1.2,to,['OPTION 1','Sibirien wird','dichter besiedelt'],['OPTION 2','bleibt der große','leere Raum']);
   chip(ctx,'Schreib es in die Kommentare',CY_,win(u,wt(sc,'Kommentare'),ta,0.25),'#fff','rgba(229,72,77,0.95)'); subscribe(ctx,A(u,ta-0.3,0.4));}]}),
];
return {tag:'GEOFY · DOKU #4', scenes, wt};
}
