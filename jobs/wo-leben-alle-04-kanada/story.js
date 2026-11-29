// Wo leben alle #4 – Kanada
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
const vCan=VW(-96,58,80), vSouth=VW(-88,47,40), vEast=VW(-77,45,16), vNorth=VW(-95,70,60), vWorld=VW(-40,45,170), vNun=VW(-90,68,60);
const vG=vCan; const CYc=1180, GR='#7FCB6A';
const BORDER=[[-123.3,49],[-110,49],[-95.15,49],[-95.15,49.38],[-89.6,48.0],[-84.5,46.5],[-82.4,45.3],[-83.1,42.3],[-79.0,43.2],[-76.4,44.1],[-74.7,45.0],[-71.5,45.0],[-70.0,46.7],[-69.2,47.45],[-67.8,47.07],[-67.8,45.7],[-67.0,44.8]];
const STL=[[-76.4,44.2],[-73.6,45.5],[-71.2,46.8],[-68,48.6],[-64.5,49.5]];
const NUN=[[-102,60],[-102,64.2],[-108,65.5],[-112,67],[-120.7,69.6],[-120.7,71.5],[-110,72],[-110,78],[-120,80],[-125,84],[-60,84],[-62,66.5],[-71,62.8],[-78,62.6],[-79,60],[-94.8,60]];
const CITY={Toronto:[-79.38,43.65],Montreal:[-73.57,45.5],Vancouver:[-123.1,49.28],Ottawa:[-75.7,45.42],Calgary:[-114.07,51.05],Winnipeg:[-97.14,49.9]};
const SEA=[-122.33,47.6], MSP=[-93.27,44.98], TOR=CITY.Toronto;
function clipCAN(e,fn){const {ctx,path}=e; ctx.save(); ctx.beginPath(); path(F('CAN')); ctx.clip(); fn(); ctx.restore();}
function band(e,km,col,a){if(a<=0) return; const {ctx}=e; const p0=P(e,[-90,49]), p1=P(e,[-90,50]); if(!p0||!p1) return; const pxkm=Math.abs(p1[1]-p0[1])/111; clipCAN(e,()=>{const q=BORDER.map(c=>P(e,c)); ctx.globalAlpha=a*0.55; ctx.strokeStyle=col; ctx.lineWidth=2*km*pxkm; ctx.lineJoin='round'; ctx.lineCap='round'; ctx.beginPath(); q.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.stroke();});}
function region(e,pts,col,a){if(a<=0) return; const {ctx}=e; clipCAN(e,()=>{ctx.globalAlpha=a; ctx.fillStyle=col; ctx.beginPath(); pts.forEach((p,i)=>{const q=P(e,p); i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}); ctx.closePath(); ctx.fill();});}
function dots(e,a,t){Object.entries(CITY).forEach(([n,ll],i)=>{const ai=clamp(a*6-i); if(ai>0) pulse(e,ll,t,ai,GO,7);});}
function flakes(ctx,a,t){if(a<=0) return; ctx.save(); ctx.globalAlpha=a*0.85; ctx.fillStyle='#fff'; for(let i=0;i<60;i++){const x=(i*173.3+t*30*(1+(i%3)))%1080, y=(i*97.1+t*60*(1+(i%4)*0.3))%900+300; ctx.beginPath(); ctx.arc(x,y,2+(i%3),0,7); ctx.fill();} ctx.restore();}
const scenes=[
 {head:'Kanada', headInstant:true, say:S_say[0], cams:[{at:0,view:vCan},{at:sc=>wt(sc,'zwei von drei')-0.2,view:vSouth,fly:2.0}], swish:[sc=>wt(sc,'zwei von drei')-0.2,sc=>wt(sc,'Warum')], pops:[0.2,sc=>wt(sc,'zwei von drei'),sc=>wt(sc,'100'),sc=>wt(sc,'Warum')],
  under:[e=>{const {u,sc}=e; fill(e,'CAN',CY,0.55*A(u,0,0.3),3); fill(e,'USA',RD,0.25*A(u,wt(sc,'US-Grenze')-0.3,0.4),2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tz=wt(sc,'zwei von drei'), t1=wt(sc,'100'), tw=wt(sc,'Warum'); band(e,100,GO,A(u,tz+0.4,1.0)); line(e,BORDER,'#fff',A(u,wt(sc,'US-Grenze')-0.3,0.8),4,[12,10]);
   fx.pop(ctx,'Platz 2 der Welt',win(u,0.2,tz,0.15),u,0.2,600,'#fff',120); fx.pop(ctx,'2 von 3 Kanadiern …',win(u,tz,t1,0.15),u,tz,600,'#fff',100);
   fx.pop(ctx,'< 100 km zur USA',win(u,t1,tw,0.15),u,t1,600,GO,110); fx.pop(ctx,'Warum?',A(u,tw,0.15),u,tw,600,'#fff',150);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Warum'))]},
 {head:'Riesig und leer', say:S_say[1], cams:[{at:0,view:vCan,fly:1.6}], swish:[0,sc=>wt(sc,'Trotzdem')], pops:[sc=>wt(sc,'zehn'),sc=>wt(sc,'28'),sc=>wt(sc,'41')],
  under:[e=>{fill(e,'CAN',CY,0.5,3);}],
  over:[e=>{const {u,sc,ctx}=e; const tz=wt(sc,'zehn'), t28=wt(sc,'28'), tt=wt(sc,'Trotzdem'), t41=wt(sc,'41');
   fx.counter(ctx,0,10,win(u,tz-0.3,t28,0.2),u,tz-0.3,600,150,' Mio. km²'); fx.pop(ctx,'≈ 28 × Deutschland',win(u,t28,tt,0.15),u,t28,600,'#fff',110);
   fx.bars(ctx,win(u,t28,tt,0.3),u,t28,[['Kanada: ≈ 9,98 Mio. km²',1,CY],['Deutschland: ≈ 0,36 Mio. km²',0.036,GO]],'Fläche',860);
   fx.counter(ctx,0,41,A(u,t41-0.3,0.2),u,t41-0.3,600,150,' Mio.'); chip(ctx,'Einwohner – weniger als Polen und Ukraine zusammen'.split(' –')[0],CYc,A(u,t41,0.25),'#0B1C2A','rgba(127,208,255,0.96)');}]},
 {head:'Alle im Süden', say:S_say[2], cams:[{at:0,view:vCan,fly:0.4},{at:sc=>wt(sc,'zwei Drittel')-0.3,view:vSouth,fly:1.6}], swish:[sc=>wt(sc,'zwei Drittel')-0.3], pops:[sc=>wt(sc,'Süden'),sc=>wt(sc,'Statistik'),sc=>wt(sc,'zwei Drittel'),sc=>wt(sc,'100')],
  under:[e=>{fill(e,'CAN',CY,0.3,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'Süden'), td=wt(sc,'zwei Drittel'), t1=wt(sc,'100'); band(e,100*eout(A(u,ts,1.2)),GO,1); dots(e,A(u,td,1),t); line(e,BORDER,'#fff',1,4,[12,10]);
   Object.entries(CITY).forEach(([n,ll],i)=>tag(e,ll,n,A(u,td+0.3+i*0.15,0.3),0,-38,'#fff',26));
   fx.pop(ctx,'ganz im Süden',win(u,ts,td,0.15),u,ts,600,'#fff',120); fx.counter(ctx,0,66,win(u,td-0.2,t1,0.2),u,td-0.2,600,170,' %'); fx.pop(ctx,'< 100 km zur Grenze',A(u,t1,0.15),u,t1,600,GO,100);
   chip(ctx,'Quelle: Statistics Canada',CYc,A(u,wt(sc,'Statistik'),0.25),'#fff','rgba(6,20,40,0.85)',36);}]},
 {head:'Weiter südlich als gedacht', say:S_say[3], cams:[{at:0,view:VW(-100,46,62),fly:1.4},{at:sc=>wt(sc,'Florenz')-0.4,view:VW(-35,44,175),fly:1.8}], swish:[0,sc=>wt(sc,'Florenz')-0.4], pops:[sc=>wt(sc,'Toronto'),sc=>wt(sc,'Seattle'),sc=>wt(sc,'Minneapolis'),sc=>wt(sc,'Florenz')],
  under:[e=>{fill(e,'CAN',CY,0.3,2); fill(e,'USA',RD,0.2,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tt=wt(sc,'Toronto'), tse=wt(sc,'Seattle'), tm=wt(sc,'Minneapolis'), tf=wt(sc,'Florenz');
   const lat=e=>{const p0=P(e,[-170,43.65]), p1=P(e,[60,43.65]); if(!p0||!p1) return; const k=A(u,tt+0.3,1.0); ctx.save(); ctx.strokeStyle=GO; ctx.lineWidth=4; ctx.setLineDash([16,10]); ctx.globalAlpha=k; ctx.beginPath(); ctx.moveTo(p0[0],p0[1]); ctx.lineTo(p0[0]+(p1[0]-p0[0])*eout(k),p1[1]); ctx.stroke(); ctx.restore();}; lat(e);
   pulse(e,TOR,t,A(u,tt,0.3),GO,9); tag(e,TOR,'Toronto 43,7° N',A(u,tt,0.3),0,40,'#fff',28); pulse(e,SEA,t,A(u,tse,0.3),RD,8); tag(e,SEA,'Seattle 47,6° N',A(u,tse,0.3),0,-40,'#fff',26); pulse(e,MSP,t,A(u,tm,0.3),RD,8); tag(e,MSP,'Minneapolis 45° N',A(u,tm,0.3),0,-40,'#fff',26);
   pulse(e,[11.25,43.77],t,A(u,tf,0.3),TE,9); tag(e,[11.25,43.77],'Florenz 43,8° N',A(u,tf,0.3),0,-40,'#fff',28);
   fx.pop(ctx,'Toronto liegt …',win(u,tt,tse,0.15),u,tt,600,'#fff',110); fx.pop(ctx,'südlicher als Seattle',win(u,tse,tm,0.15),u,tse,600,'#fff',96); fx.pop(ctx,'… und Minneapolis',win(u,tm,tf,0.15),u,tm,600,'#fff',100); fx.pop(ctx,'≈ Breite von Florenz',A(u,tf,0.15),u,tf,600,TE,100);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Florenz'))]},
 {head:'Der Grund: Klima', say:S_say[4], cams:[{at:0,view:vNorth,fly:1.8}], swish:[0,sc=>wt(sc,'Dauerfrostboden')], pops:[sc=>wt(sc,'Klima'),sc=>wt(sc,'eisig'),sc=>wt(sc,'Dauerfrostboden'),sc=>wt(sc,'Ackerbau')],
  under:[e=>{fill(e,'CAN',CY,0.2,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tk=wt(sc,'Klima'), te=wt(sc,'eisig'), td=wt(sc,'Dauerfrostboden'), ta=wt(sc,'Ackerbau');
   region(e,[[-142,56],[-120,58],[-100,57],[-80,53],[-60,52],[-55,60],[-60,84],[-142,84]],'#EAF6FF',0.4*A(u,te,1.0)); region(e,[[-142,62],[-120,64],[-100,61],[-85,58],[-75,58],[-62,60],[-60,84],[-142,84]],'#9FD8FF',0.35*A(u,td,0.8));
   flakes(ctx,A(u,te,0.6),t); fx.pop(ctx,'Klima',win(u,tk,te,0.15),u,tk,600,'#fff',150); fx.pop(ctx,'monatelang eisig',win(u,te,td,0.15),u,te,600,'#9FD8FF',110);
   fx.pop(ctx,'Dauerfrostboden',win(u,td,ta,0.15),u,td,600,'#fff',110); chip(ctx,'Permafrost: Boden taut nie ganz auf',CYc,win(u,td,ta,0.25),'#0B1C2A','rgba(234,246,255,0.96)'); fx.pop(ctx,'kaum Ackerbau',A(u,ta,0.15),u,ta,600,'#fff',120); fx.xmark(ctx,540,880,A(u,ta+0.3,0.25),1.2);}]},
 {head:'Der Süden hat alles', say:S_say[5], cams:[{at:0,view:vSouth,fly:1.6},{at:sc=>wt(sc,'Sankt')-0.3,view:vEast,fly:1.4}], swish:[0,sc=>wt(sc,'Sankt')-0.3,sc=>wt(sc,'Handelswege')], pops:[sc=>wt(sc,'fruchtbares'),sc=>wt(sc,'Großen Seen'),sc=>wt(sc,'Sankt'),sc=>wt(sc,'Handelswege')],
  under:[e=>{fill(e,'CAN',CY,0.2,2); fill(e,'USA',RD,0.2*A(e.u,wt(e.sc,'Handelswege'),0.4),2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tf=wt(sc,'fruchtbares'), tg=wt(sc,'Großen Seen'), ts=wt(sc,'Sankt'), th=wt(sc,'Handelswege');
   region(e,[[-114,49],[-97,49],[-96.5,50.5],[-99,52.5],[-104,53.5],[-110,53.8],[-114,52.5]],GR,0.45*A(u,tf,0.6)); region(e,[[-83,42],[-79,42.8],[-79.3,43.3],[-76,44],[-74,45.2],[-72,46],[-71,46.8],[-73,46.4],[-76,45.4],[-80,44.6],[-82.5,44.5],[-83,43.2]],GR,0.45*A(u,tf,0.6));
   fx.ripple(e,[-84,45.5],A(u,tg,0.4),WA); line(e,STL,WA,A(u,ts,1.2),9);
   fx.pop(ctx,'fruchtbares Land',win(u,tf,tg,0.15),u,tf,600,GR,110); fx.pop(ctx,'Große Seen',win(u,tg,ts,0.15),u,tg,600,WA,120); fx.pop(ctx,'Sankt-Lorenz-Strom',win(u,ts,th,0.15),u,ts,600,'#fff',100);
   const q0=P(e,TOR), q1=P(e,[-76,40.7]); if(q0&&q1) arrow(ctx,q0[0],q0[1],q1[0],q1[1],A(u,th,0.6),GO,10); const q2=P(e,CITY.Montreal), q3=P(e,[-71.06,42.36]); if(q2&&q3) arrow(ctx,q2[0],q2[1],q3[0],q3[1],A(u,th+0.3,0.6),GO,10);
   fx.pop(ctx,'Handel mit den USA',A(u,th,0.15),u,th,600,GO,100);}]},
 {head:'Der Hammer', say:S_say[6], cams:[{at:0,view:vNun,fly:1.8}], swish:[0,sc=>wt(sc,'Mexiko'),sc=>wt(sc,'42.000')], pops:[sc=>wt(sc,'Hammer'),sc=>wt(sc,'Nunavut'),sc=>wt(sc,'Mexiko'),sc=>wt(sc,'42.000')],
  under:[e=>{fill(e,'CAN',CY,0.15,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tn=wt(sc,'Nunavut'), tm=wt(sc,'Mexiko'), t42=wt(sc,'42.000');
   region(e,NUN,PK,0.5*A(u,tn,0.5)); tag(e,[-92,66],'Nunavut',A(u,tn+0.3,0.3),0,0,'#fff',40); pulse(e,[-68.52,63.75],t,A(u,t42,0.3),GO,8); tag(e,[-68.52,63.75],'Iqaluit',A(u,t42,0.3),0,40,'#fff',26);
   fx.pop(ctx,'Der Hammer:',win(u,0.1,tn,0.15),u,0.1,600,GO,130); fx.pop(ctx,'Nunavut',win(u,tn,tm,0.15),u,tn,600,PK,140);
   fx.bars(ctx,win(u,tm,t42,0.3),u,tm,[['Nunavut: ≈ 2,1 Mio. km²',1,PK],['Mexiko: ≈ 1,96 Mio. km²',0.94,GO]],'Fläche',860); fx.pop(ctx,'größer als Mexiko',win(u,tm,t42,0.15),u,tm,600,'#fff',110);
   fx.counter(ctx,0,42000,A(u,t42-0.4,0.2),u,t42-0.4,600,150,''); chip(ctx,'Menschen leben in Nunavut',CYc,A(u,t42,0.25),'#fff','rgba(255,59,127,0.95)',44);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'42.000'))]},
 {say:S_say[7], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vWorld,fly:4.5}],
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
return {tag:'GEOFY · WO LEBEN ALLE #4', scenes, wt};
}
