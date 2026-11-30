// Grenz-Kuriositäten #9 – Ceuta und Melilla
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
const CEU=[-5.32,35.89], MEL=[-2.94,35.29], PVG=[-4.30,35.172];
const vEur=VW(-3.5,38,22), vStr=VW(-4.0,35.6,5), vCeu=VW(-5.32,35.88,1.6), vMel=VW(-2.94,35.29,1.6), vPvg=VW(-4.3,35.18,1.5), vG=vStr; const CYc=1180;
const PROT=[[-6.2,35.8],[-5.9,35.0],[-5.3,34.9],[-4.3,34.8],[-3.3,34.9],[-2.2,35.1],[-1.9,35.1],[-2.2,35.4],[-3.0,35.45],[-4.0,35.25],[-4.8,35.4],[-5.4,35.95],[-6.2,35.8]];
function poly(e,pts,col,a){if(a<=0) return; const {ctx}=e; ctx.save(); ctx.globalAlpha=a; ctx.beginPath(); pts.forEach((p,i)=>{const q=P(e,p); i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}); ctx.closePath(); ctx.fillStyle=col; ctx.fill(); ctx.setLineDash([12,8]); ctx.strokeStyle='#fff'; ctx.lineWidth=3; ctx.stroke(); ctx.restore();}
function timeline(ctx,a,u,items){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; rr(ctx,110,760,860,330,30); ctx.fillStyle='rgba(6,20,40,0.88)'; ctx.fill(); ctx.strokeStyle='rgba(255,255,255,0.3)'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(170,930); ctx.lineTo(910,930); ctx.stroke();
 items.forEach(([x,yr,txt,t0,col])=>{const k=clamp((u-t0)/0.35); if(k<=0) return; ctx.globalAlpha=a*k; ctx.fillStyle=col; ctx.beginPath(); ctx.arc(x,930,16,0,7); ctx.fill(); ctx.font=`800 66px ${FD}`; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.fillText(yr,x,880); ctx.font=`800 38px ${FB}`; ctx.fillStyle='rgba(255,255,255,0.9)'; txt.split('|').forEach((l,i)=>ctx.fillText(l,x,1005+i*44));}); ctx.restore();}
function sides2(ctx,a,u,t1,t2){[[t1,'MAROKKO','beansprucht beide Städte',TE,560],[t2,'SPANIEN','fester Teil des Landes',GO,760]].forEach(([t0,k,txt,col,y])=>{const al=a*clamp((u-t0)/0.35); if(al<=0) return; ctx.save(); ctx.globalAlpha=al; rr(ctx,110,y,860,150,26); ctx.fillStyle='rgba(6,20,40,0.88)'; ctx.fill(); ctx.strokeStyle=col; ctx.lineWidth=3; ctx.stroke(); ctx.fillStyle=col; ctx.font=`700 30px ${KV.FM}`; ctx.textAlign='left'; ctx.fillText(k,150,y+55); ctx.fillStyle='#fff'; ctx.font=`800 48px ${FD}`; ctx.fillText(txt,150,y+115); ctx.restore();});}
const scenes=[
 {head:'Spanien in Afrika?', headInstant:true, say:S_say[0], cams:[{at:0,view:vEur},{at:sc=>wt(sc,'Afrika')-0.2,view:vStr,fly:2.2}], swish:[sc=>wt(sc,'Afrika')-0.2,sc=>wt(sc,'Wie')], pops:[0.2,sc=>wt(sc,'Afrika'),sc=>wt(sc,'Euro'),sc=>wt(sc,'Polizei'),sc=>wt(sc,'EU-Grenze'),sc=>wt(sc,'Wie')],
  under:[e=>{const {u,sc}=e; fill(e,'ESP',GO,0.55*A(u,0,0.3),3); fill(e,'MAR',TE,0.4*A(u,wt(sc,'Afrika'),0.4),2); fill(e,'CEU',GO,0.9*A(u,wt(sc,'Afrika'),0.4),3); fill(e,'MEL',GO,0.9*A(u,wt(sc,'Afrika'),0.4),3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const ta=wt(sc,'Afrika'), te=wt(sc,'Euro'), tp=wt(sc,'Polizei'), tg=wt(sc,'EU-Grenze'), tw=wt(sc,'Wie');
   pulse(e,CEU,t,A(u,ta,0.3),PK,9); pulse(e,MEL,t,A(u,ta,0.3),PK,9); tag(e,[-4,40],'Spanien',A(u,0.2,0.3)*(1-A(u,ta,0.3)),0,0,'#fff',40);
   fx.pop(ctx,'2 spanische Städte …',win(u,0.2,ta,0.15),u,0.2,600,'#fff',100); fx.pop(ctx,'… in Afrika',win(u,ta,te,0.15),u,ta,600,GO,130);
   [['€ Euro',te],['spanische Polizei',tp],['EU-Grenze',tg]].forEach(([s,t0],i)=>chip(ctx,s,CYc-220+i*110,A(u,t0,0.2)*(1-A(u,tw,0.3))));
   fx.pop(ctx,'Wie kann das sein?',A(u,tw,0.15),u,tw,600,'#fff',110);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Wie'))]},
 {head:'Ceuta und Melilla', say:S_say[1], cams:[{at:0,view:vStr,fly:0.6}], swish:[sc=>wt(sc,'Ringsherum')], pops:[sc=>wt(sc,'Ceuta'),sc=>wt(sc,'Melilla'),sc=>wt(sc,'Marokko und'),sc=>wt(sc,'Mittelmeer')],
  under:[e=>{const {u,sc}=e; fill(e,'ESP',GO,0.3,2); fill(e,'MAR',TE,0.45+0.2*A(u,wt(sc,'Marokko und'),0.4),3); fill(e,'CEU',GO,1,4); fill(e,'MEL',GO,1,4);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tc=wt(sc,'Ceuta'), tm=wt(sc,'Melilla'), tr=wt(sc,'Ringsherum');
   pulse(e,CEU,t,1,PK,10); pulse(e,MEL,t,1,PK,10); tag(e,CEU,'Ceuta',A(u,tc,0.3),0,-56,'#fff',38); tag(e,MEL,'Melilla',A(u,tm,0.3),0,-56,'#fff',38); tag(e,[-5.2,34.6],'Marokko',A(u,tr,0.3),0,0,'#fff',40); tag(e,[-3.6,36.2],'Mittelmeer',A(u,wt(sc,'Mittelmeer'),0.3),0,0,WA,34);
   fx.pop(ctx,'Nordküste Marokkos',win(u,0.2,tr,0.15),u,0.2,600,'#fff',100); fx.pop(ctx,'nur Marokko + Meer',A(u,tr,0.15),u,tr,600,'#fff',100);}]},
 {head:'Seit über 500 Jahren', say:S_say[2], cams:[{at:0,view:vMel,fly:1.6},{at:sc=>wt(sc,'Ceuta')-0.3,view:vCeu,fly:1.6}], swish:[0,sc=>wt(sc,'Ceuta')-0.3], pops:[sc=>wt(sc,'1497'),sc=>wt(sc,'1415'),sc=>wt(sc,'Portugal'),sc=>wt(sc,'Krone')],
  under:[e=>{fill(e,'MAR',TE,0.35,2); fill(e,'CEU',GO,0.8,4); fill(e,'MEL',GO,0.8,4);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t97=wt(sc,'1497'), t15=wt(sc,'1415'), tk=wt(sc,'Krone');
   tag(e,MEL,'Melilla',A(u,0.2,0.3)*(1-A(u,t15-0.4,0.3)),0,-70,'#fff',40); tag(e,CEU,'Ceuta',A(u,t15,0.3),0,-70,'#fff',40);
   timeline(ctx,A(u,t97-0.3,0.3),u,[[270,'1415','Ceuta:|Portugal',t15,'#2E7D5B'],[540,'1497','Melilla:|Spanien',t97,GO],[810,'später','Ceuta:|Spanien',tk,GO]]);
   fx.pop(ctx,'Melilla: seit 1497',win(u,t97-0.2,t15,0.15),u,t97-0.2,600,'#fff',100); fx.pop(ctx,'Ceuta: zuerst Portugal',win(u,t15,tk,0.15),u,t15,600,'#fff',96); fx.pop(ctx,'dann Spanien',A(u,tk,0.15),u,tk,600,GO,120);}]},
 {head:'1956', say:S_say[3], cams:[{at:0,view:VW(-5.5,33,16),fly:1.6},{at:sc=>wt(sc,'Protektorat')-0.4,view:vStr,fly:1.4}], swish:[0,sc=>wt(sc,'Protektorat')-0.4], pops:[sc=>wt(sc,'1956'),sc=>wt(sc,'spanisch'),sc=>wt(sc,'Protektorat')],
  under:[e=>{const {u,sc}=e; fill(e,'MAR',TE,0.35+0.3*A(u,wt(sc,'1956'),0.4),3); fill(e,'ESP',GO,0.3,2); fill(e,'CEU',GO,1,4); fill(e,'MEL',GO,1,4);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t56=wt(sc,'1956'), tsp=wt(sc,'spanisch'), tp=wt(sc,'Protektorat');
   poly(e,PROT,'rgba(255,255,255,0.18)',A(u,tp,0.5)); tag(e,[-4.2,35.05],'früheres Protektorat',A(u,tp+0.2,0.3),0,0,'#fff',30); pulse(e,CEU,t,1,PK,10); pulse(e,MEL,t,1,PK,10);
   fx.pop(ctx,'1956 unabhängig',win(u,t56,tsp,0.15),u,t56,600,'#fff',110); fx.stamp(ctx,'BLIEBEN SPANISCH',win(u,tsp,tp,0.2),u,tsp,760,GO);
   fx.pop(ctx,'nie im Protektorat',A(u,tp,0.15),u,tp,600,'#fff',100);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'spanisch'))]},
 {head:'Winzige Städte', say:S_say[4], cams:[{at:0,view:vCeu,fly:1.4},{at:sc=>wt(sc,'Melilla')-0.3,view:vMel,fly:1.4}], swish:[0,sc=>wt(sc,'Melilla')-0.3], pops:[sc=>wt(sc,'autonome'),sc=>wt(sc,'85.000'),sc=>wt(sc,'18'),sc=>wt(sc,'12')],
  under:[e=>{fill(e,'MAR',TE,0.3,2); fill(e,'CEU',GO,0.85,4); fill(e,'MEL',GO,0.85,4);}],
  over:[e=>{const {u,sc,ctx}=e; const ta=wt(sc,'autonome'), t85=wt(sc,'85.000'), t18=wt(sc,'18'), t12=wt(sc,'12');
   tag(e,CEU,'Ceuta',A(u,0.2,0.3),0,-90,'#fff',40); tag(e,MEL,'Melilla',A(u,t12-0.6,0.3),0,-90,'#fff',40);
   fx.pop(ctx,'autonome Städte',win(u,ta,t85-0.3,0.15),u,ta,600,'#fff',110); fx.counter(ctx,0,85000,win(u,t85-0.4,t18,0.2),u,t85-0.4,600,150,''); chip(ctx,'Einwohner – jeweils',CYc,win(u,t85,t18,0.25));
   fx.pop(ctx,'Ceuta ≈ 18 km²',win(u,t18,t12,0.15),u,t18,600,GO,120); fx.pop(ctx,'Melilla ≈ 12 km²',A(u,t12,0.15),u,t12,600,GO,120);}]},
 {head:'EU-Grenze in Afrika', say:S_say[5], cams:[{at:0,view:vMel,fly:0.6},{at:sc=>wt(sc,'Marokko')-0.3,view:vStr,fly:1.6}], swish:[sc=>wt(sc,'Marokko')-0.3,sc=>wt(sc,'Spanien')], pops:[sc=>wt(sc,'einzigen'),sc=>wt(sc,'Europäischen'),sc=>wt(sc,'Marokko'),sc=>wt(sc,'Spanien')],
  under:[e=>{fill(e,'MAR',TE,0.4,2); fill(e,'CEU',GO,0.9,4); fill(e,'MEL',GO,0.9,4);}],
  over:[e=>{const {u,sc,ctx,t}=e; const te=wt(sc,'einzigen'), tm=wt(sc,'Marokko'), ts=wt(sc,'Spanien');
   const {path}=e; ctx.save(); ctx.globalAlpha=A(u,te,0.5)*(1-0.6*A(u,tm,0.3)); ctx.strokeStyle='#4D9BFF'; ctx.lineWidth=8; ctx.shadowColor='#4D9BFF'; ctx.shadowBlur=18; ctx.beginPath(); path(F('MEL')); path(F('CEU')); ctx.stroke(); ctx.restore();
   fx.pop(ctx,'einzige Landgrenzen …',win(u,te,wt(sc,'Europäischen'),0.15),u,te,600,'#fff',100); fx.pop(ctx,'… der EU in Afrika',win(u,wt(sc,'Europäischen'),tm,0.15),u,wt(sc,'Europäischen'),600,'#7FB8FF',110);
   sides2(ctx,A(u,tm,0.3),u,tm,ts); fx.badge(ctx,'Status: umstritten',A(u,tm,0.3),'rgba(6,20,40,0.85)');}]},
 {head:'Der Hammer', say:S_say[6], cams:[{at:0,view:vStr,fly:0.8},{at:sc=>wt(sc,'Felsen')-0.4,view:vPvg,fly:1.8}], swish:[sc=>wt(sc,'Felsen')-0.4,sc=>wt(sc,'85')], pops:[sc=>wt(sc,'Hammer'),sc=>wt(sc,'Felsen'),sc=>wt(sc,'85')],
  under:[e=>{fill(e,'MAR',TE,0.4,2); fill(e,'CEU',GO,0.8,3); fill(e,'MEL',GO,0.8,3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tf=wt(sc,'Felsen'), t85=wt(sc,'85'); pulse(e,PVG,t,A(u,tf-0.3,0.3),PK,10); tag(e,PVG,'Peñón de Vélez',A(u,tf+0.8,0.3),0,-70,'#fff',36);
   fx.pop(ctx,'Der Hammer:',win(u,0.1,tf,0.15),u,0.1,600,GO,130); fx.pop(ctx,'noch ein Felsen',win(u,tf,t85-0.3,0.15),u,tf,600,'#fff',120);
   fx.counter(ctx,0,85,A(u,t85-0.4,0.2),u,t85-0.4,600,190,' m'); chip(ctx,'Grenze zu Marokko – eine der kürzesten der Welt',CYc,A(u,t85,0.25),'#fff','rgba(255,59,127,0.95)',40);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'85'))]},
 {say:S_say[7], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vEur,fly:4.5}],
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
return {tag:'GEOFY · GRENZ-KURIOSITÄTEN #9', scenes, wt};
}
