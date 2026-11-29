// Wow #9 – Sealand
function makeStory(){
const {C,FD,FB,L,clamp,ease,eout,lerp,viewBox,label,rr,fit,hl}=KV;
const S_say=document.getElementById('script').textContent.trim().split(/\n\s*\n/).map(s=>s.replace(/\s+/g,' ').trim());
const wt=(sc,frag)=>{const i=Math.max(0,sc.say.indexOf(frag));
 if(sc.wordsT){let pos=0; for(const w of sc.wordsT){const j=sc.say.indexOf(w.w,pos); if(j+w.w.length>i) return w.t0; pos=j+w.w.length;} return sc.wordsT[sc.wordsT.length-1].t0;}
 return 0.25+i/sc.say.length*sc.speak;};
const P=(e,ll)=>e.proj(ll);
const GOLD='#FFE066', OR='#FF7A3D', WA='#7FD0FF', BL='#4D9BFF', RED='#E5484D';
function chip(ctx,txt,y,a,col='#0B1C2A',bg='rgba(255,224,102,0.96)',size=38){size=Math.max(size,46); if(a<=0||window.NO_CHIPS) return; label(ctx,txt,L+20,y,{color:col,bg,alpha:a,font:`800 ${size}px ${FD}`});}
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
const SEA=[1.4817,51.8944], FEL=[1.35,51.96];
const vSea=VW(2.6,52.6,9), vCoast=VW(1.45,51.92,2.2), vNear=VW(1.5,51.9,1.6), vG=VW(1.6,52.2,4);
const COAST=[[1.75,52.55],[1.62,52.2],[1.5,52.06],[1.36,51.97],[1.29,51.94],[1.22,51.88],[1.05,51.8],[0.95,51.78],[0.9,51.6]];
const CYc=1180;
function zone(e,km,col,a){if(a<=0) return; const {ctx}=e; const p0=P(e,[1.4,51.9]), p1=P(e,[1.4,52.9]); if(!p0||!p1) return; const pxkm=Math.abs(p1[1]-p0[1])/111; const q=COAST.map(c=>P(e,c)); ctx.save(); ctx.globalAlpha=a*0.35; ctx.strokeStyle=col; ctx.lineWidth=2*km*pxkm; ctx.lineJoin='round'; ctx.lineCap='round'; ctx.beginPath(); q.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.stroke(); ctx.restore();}
function fort(ctx,a,x=540,y=880,s=1){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle='rgba(6,20,40,0.85)'; rr(ctx,-330,-260,660,470,30); ctx.fill();
 ctx.fillStyle='#3FA9FF'; ctx.globalAlpha=a*0.5; ctx.fillRect(-300,120,600,60); ctx.globalAlpha=a;
 ctx.fillStyle='#9AA7B4'; ctx.fillRect(-170,-20,70,190); ctx.fillRect(100,-20,70,190); ctx.fillStyle='#C9D3DC'; ctx.fillRect(-230,-80,460,60); ctx.fillStyle='#7E8A96'; ctx.fillRect(-150,-150,140,70); ctx.fillRect(40,-130,60,50);
 ctx.fillStyle='#C8102E'; ctx.fillRect(160,-200,4,120); ctx.fillStyle='#fff'; ctx.fillRect(164,-200,70,46); ctx.fillStyle='#C8102E'; ctx.beginPath(); ctx.moveTo(164,-200); ctx.lineTo(234,-200); ctx.lineTo(164,-154); ctx.fill(); ctx.fillStyle='#111'; ctx.beginPath(); ctx.moveTo(234,-200); ctx.lineTo(234,-154); ctx.lineTo(164,-154); ctx.fill();
 ctx.restore();}
function courts(ctx,a,u,t0){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; const k=eout(clamp((u-t0)/0.5)); const x=150,y=720,w=780,h=430; rr(ctx,x,y,w,h,30); ctx.fillStyle='rgba(6,20,40,0.85)'; ctx.fill();
 for(let i=0;i<2;i++){const cx=x+60+i*350, cy=y+60; ctx.globalAlpha=a*k; ctx.fillStyle='#2E7D5B'; ctx.fillRect(cx,cy,310,250); ctx.strokeStyle='#fff'; ctx.lineWidth=4; ctx.strokeRect(cx+15,cy+15,280,220); ctx.beginPath(); ctx.moveTo(cx+155,cy+15); ctx.lineTo(cx+155,cy+235); ctx.stroke(); ctx.strokeRect(cx+60,cy+60,190,130);}
 const k2=eout(clamp((u-t0-0.6)/0.5)); ctx.globalAlpha=a*k2; ctx.strokeStyle=GO; ctx.lineWidth=7; ctx.setLineDash([16,10]); ctx.strokeRect(x+50,y+50,680,270); ctx.setLineDash([]);
 ctx.fillStyle='#fff'; ctx.font=`800 40px ${FD}`; ctx.textAlign='center'; ctx.fillText('Sealand ≈ 2 Tennisplätze',x+w/2,y+380); ctx.restore();}
const scenes=[
 {head:'Das kleinste Land?', headInstant:true, say:S_say[0], cams:[{at:0,view:vSea},{at:sc=>wt(sc,'Prinzen')-0.3,view:vCoast,fly:2.2}], swish:[sc=>wt(sc,'Prinzen')-0.3], pops:[0.2,sc=>wt(sc,'Prinzen'),sc=>wt(sc,'Flagge'),sc=>wt(sc,'Briefmarken'),sc=>wt(sc,'niemand')],
  over:[e=>{const {u,sc,ctx,t}=e; const tp=wt(sc,'Prinzen'), tf=wt(sc,'Flagge'), tb=wt(sc,'Briefmarken'), tn=wt(sc,'Nur'), tx=wt(sc,'niemand');
   pulse(e,SEA,t,A(u,0.1,0.3),PK,10); courts(ctx,win(u,0.3,tp,0.25),u,0.3); fx.pop(ctx,'kleiner als 2 Tennisplätze',win(u,0.2,tp,0.15),u,0.2,600,'#fff',84);
   [['👑 ein Prinz',tp,tf],['🏳️ eine Flagge',tf,tb],['✉️ eigene Briefmarken',tb,tn]].forEach(([s,a0,a1],i)=>chip(ctx,s.slice(s.indexOf(' ')+1),CYc-200+i*100,A(u,a0,0.2)*(1-A(u,tn,0.3))));
   fx.pop(ctx,'Ein eigenes Land?',win(u,tp,tn,0.15),u,tp,600,'#fff',100); fx.stamp(ctx,'NICHT ANERKANNT',A(u,tx-0.3,0.2),u,tx-0.3,760,PK);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'niemand')-0.3)]},
 {head:'Sealand', say:S_say[1], cams:[{at:0,view:vCoast,fly:0.6},{at:sc=>wt(sc,'zwölf')-0.4,view:vNear,fly:1.6}], swish:[sc=>wt(sc,'Seefestung')], pops:[sc=>wt(sc,'Sealand'),sc=>wt(sc,'Zweiten'),sc=>wt(sc,'Nordsee'),sc=>wt(sc,'zwölf')],
  under:[e=>{const {u}=e; fill(e,'GBR',CY,0.35*A(u,0.2,0.4),2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'Seefestung'), tw=wt(sc,'Zweiten'), tz=wt(sc,'zwölf'); pulse(e,SEA,t,1,PK,10); tag(e,SEA,'Sealand',A(u,0.3,0.3),0,-60,'#fff',36); tag(e,[1.0,52.1],'England',A(u,0.3,0.3),0,0,'#fff',38);
   fort(ctx,win(u,ts,tz-0.3,0.3),540,880,0.95); fx.pop(ctx,'Seefestung',win(u,ts,tw,0.15),u,ts,600,'#fff',120); fx.pop(ctx,'2. Weltkrieg',win(u,tw,tz-0.3,0.15),u,tw,600,'#fff',120);
   const q0=P(e,FEL), q1=P(e,SEA); if(q0&&q1){const k=A(u,tz-0.3,0.8); if(k>0){ctx.save(); ctx.setLineDash([14,10]); ctx.strokeStyle='#fff'; ctx.lineWidth=5; ctx.globalAlpha=k; ctx.beginPath(); ctx.moveTo(q0[0],q0[1]); ctx.lineTo(q0[0]+(q1[0]-q0[0])*eout(k),q0[1]+(q1[1]-q0[1])*eout(k)); ctx.stroke(); ctx.restore();}}
   fx.counter(ctx,0,12,A(u,tz-0.3,0.2),u,tz-0.3,600,160,' km'); chip(ctx,'vor der Küste Englands',CYc,A(u,tz,0.25));}]},
 {head:'1967', say:S_say[2], cams:[{at:0,view:vNear,fly:0.6}], swish:[sc=>wt(sc,'Piratensender'),sc=>wt(sc,'Fürstentum')], pops:[sc=>wt(sc,'1967'),sc=>wt(sc,'Roy'),sc=>wt(sc,'Piratensender'),sc=>wt(sc,'Fürstentum')],
  over:[e=>{const {u,sc,ctx,t}=e; const t67=wt(sc,'1967'), tr=wt(sc,'Roy'), tp=wt(sc,'Piratensender'), tf=wt(sc,'Fürstentum'); pulse(e,SEA,t,1,PK,10);
   fx.pop(ctx,'1967',win(u,t67,tr,0.15),u,t67,600,'#fff',170); fx.pop(ctx,'Roy Bates besetzt sie',win(u,tr,tp,0.15),u,tr,600,'#fff',96);
   fort(ctx,A(u,tr,0.3)*(1-A(u,tf,0.3)),540,880,0.95); fx.ripple(e,SEA,win(u,tp,tf,0.3),GO); fx.pop(ctx,'📻 Piratensender?'.slice(3),win(u,tp,tf,0.15),u,tp,600,GO,110);
   fx.pop(ctx,'Fürstentum Sealand',A(u,tf,0.15),u,tf,600,'#fff',100); fx.badge(ctx,'„unabhängig“ seit 1967',A(u,tf+0.4,0.3),'rgba(6,20,40,0.85)');}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Fürstentum'))]},
 {head:'Der Trick', say:S_say[3], cams:[{at:0,view:vCoast,fly:1.4}], swish:[0,sc=>wt(sc,'Gericht')], pops:[sc=>wt(sc,'außerhalb'),sc=>wt(sc,'Gericht'),sc=>wt(sc,'nicht zuständig')],
  under:[e=>{fill(e,'GBR',CY,0.3,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const ta=wt(sc,'außerhalb'), tg=wt(sc,'Gericht'), tn=wt(sc,'nicht zuständig'); zone(e,5.56,CY,A(u,ta-0.6,0.8)); pulse(e,SEA,t,1,PK,10); tag(e,SEA,'Sealand',1,0,-60,'#fff',34);
   chip(ctx,'damals: 3 Seemeilen (≈ 5,6 km) Hoheitsgewässer',CYc,A(u,ta-0.4,0.25),'#0B1C2A','rgba(127,208,255,0.96)',34); fx.pop(ctx,'außerhalb!',win(u,ta,tg,0.15),u,ta,600,GO,140);
   fx.pop(ctx,'⚖️ Britisches Gericht'.slice(3),win(u,tg,tn,0.15),u,tg,600,'#fff',100); fx.stamp(ctx,'NICHT ZUSTÄNDIG',A(u,tn,0.2),u,tn,760,PK);}]},
 {head:'1978', say:S_say[4], cams:[{at:0,view:vNear,fly:1.2}], swish:[0,sc=>wt(sc,'Familie')], pops:[sc=>wt(sc,'1978'),sc=>wt(sc,'Söldner'),sc=>wt(sc,'zurück')],
  over:[e=>{const {u,sc,ctx,t}=e; const t78=wt(sc,'1978'), ts=wt(sc,'Söldner'), tf=wt(sc,'Familie'); pulse(e,SEA,t,1,A(u,tf,0.3)>0.5?TE:RD,10);
   fort(ctx,1,540,880,0.95); fx.pop(ctx,'1978',win(u,t78,ts,0.15),u,t78,600,'#fff',170); fx.pop(ctx,'Söldner greifen an',win(u,ts,tf,0.15),u,ts,600,RD,100); if(u>ts&&u<tf) fx.xmark(ctx,540,880,A(u,ts+0.3,0.25),1.3);
   fx.pop(ctx,'zurückerobert',A(u,tf,0.15),u,tf,600,TE,120); chip(ctx,'Familie Bates holt die Plattform zurück',CYc,A(u,tf+0.3,0.25),'#0B1C2A','rgba(51,209,176,0.96)',34);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Söldner'),'rgba(229,72,77,',0.25)]},
 {head:'Sealand heute', say:S_say[5], cams:[{at:0,view:vNear,fly:0.6}], swish:[sc=>wt(sc,'Dauerhaft'),sc=>wt(sc,'Internet')], pops:[sc=>wt(sc,'Michael'),sc=>wt(sc,'einziger'),sc=>wt(sc,'Adelstitel'),sc=>wt(sc,'Lord')],
  over:[e=>{const {u,sc,ctx,t}=e; const tm=wt(sc,'Michael'), td=wt(sc,'Dauerhaft'), ti=wt(sc,'Internet'), tl=wt(sc,'Lord'); pulse(e,SEA,t,1,PK,10);
   fx.pop(ctx,'Prinz Michael Bates',win(u,tm-0.3,td,0.15),u,tm-0.3,600,'#fff',96); fort(ctx,win(u,0.2,ti,0.3),540,880,0.95);
   fx.counter(ctx,0,1,win(u,td,ti,0.2),u,td,600,180,' Bewohner',0.5); chip(ctx,'meist nur ein Mensch dauerhaft vor Ort',CYc,win(u,wt(sc,'einziger'),ti,0.25));
   fx.pop(ctx,'Adelstitel online',win(u,wt(sc,'Adelstitel'),tl,0.15),u,wt(sc,'Adelstitel'),600,GO,110); fx.pop(ctx,'Lord oder Lady',A(u,tl,0.15),u,tl,600,'#fff',120); chip(ctx,'für ein paar Pfund',CYc,A(u,wt(sc,'Pfund'),0.25),'#0B1C2A','rgba(255,224,102,0.96)',40);}]},
 {head:'Der Haken', say:S_say[6], cams:[{at:0,view:vCoast,fly:1.0},{at:sc=>wt(sc,'Zwölf')-0.3,view:vG,fly:1.6}], swish:[0,sc=>wt(sc,'mittendrin')], pops:[sc=>wt(sc,'1987'),sc=>wt(sc,'Zwölf'),sc=>wt(sc,'mittendrin')],
  under:[e=>{fill(e,'GBR',CY,0.3,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t87=wt(sc,'1987'), tz=wt(sc,'Zwölf'), tm=wt(sc,'mittendrin'); zone(e,5.56+(22.2-5.56)*eout(A(u,tz-0.2,1.4)),CY,1); pulse(e,SEA,t,1,PK,10); tag(e,SEA,'Sealand',1,0,-60,'#fff',34);
   fx.pop(ctx,'Haken!',win(u,0.1,t87,0.15),u,0.1,600,GO,140); fx.pop(ctx,'1987',win(u,t87,tz,0.15),u,t87,600,'#fff',170); fx.pop(ctx,'12-Meilen-Zone',win(u,tz,tm,0.15),u,tz,600,'#fff',110);
   chip(ctx,'12 Seemeilen ≈ 22 km Hoheitsgewässer',CYc,A(u,tz,0.25),'#0B1C2A','rgba(127,208,255,0.96)',36); fx.stamp(ctx,'MITTENDRIN',A(u,tm,0.2),u,tm,760,PK);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'mittendrin'))]},
 {say:S_say[7], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vSea,fly:4.5}],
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
return {tag:'GEOFY · WOW #9', scenes, wt};
}
