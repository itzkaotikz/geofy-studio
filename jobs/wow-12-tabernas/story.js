// Wow #12 – Tabernas, einzige Wüste Europas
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
const GR='#7FCB6A', SAND='#E8CF96', CY2_='#7FD0FF', BRN='#C98A4B';
const TAB=[-2.39,37.05], ALM=[-2.46,36.84], SN=[-3.15,37.07], FIL=[-2.45,37.26], ALH=[-2.33,36.95], ROM=[12.5,41.9], BER=[13.4,52.5];
const vEur=VW(8,47,34), vSpain=VW(-3.5,39.5,12), vAlm=VW(-2.42,37.0,1.7), vMtn=VW(-2.75,36.95,2.9), vMed=VW(3,43,24); const vG=vAlm; const CYc=1180;
const DESERT=[[-2.58,37.02],[-2.52,36.99],[-2.42,36.985],[-2.32,37.0],[-2.26,37.04],[-2.29,37.09],[-2.38,37.11],[-2.5,37.1],[-2.57,37.07]];
const SETS=[[[-2.445,37.0],'Mini Hollywood'],[[-2.405,37.035],'Fort Bravo'],[[-2.5,37.075],'Western Leone']];
const GULLY=[[[-2.52,37.06],[-2.5,37.04],[-2.51,37.02],[-2.49,37.0]],[[-2.45,37.09],[-2.44,37.06],[-2.46,37.04],[-2.44,37.01]],[[-2.37,37.08],[-2.36,37.06],[-2.38,37.04],[-2.35,37.02]],[[-2.31,37.06],[-2.33,37.04],[-2.31,37.02]]];
function poly(e,pts,col,a,stroke){if(a<=0) return; const {ctx}=e; ctx.save(); ctx.globalAlpha=a; ctx.beginPath(); pts.forEach((p,i)=>{const q=P(e,p); i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}); ctx.closePath(); ctx.fillStyle=col; ctx.fill(); if(stroke){ctx.globalAlpha=Math.min(1,a*1.6); ctx.strokeStyle=stroke; ctx.lineWidth=4; ctx.setLineDash([14,9]); ctx.stroke();} ctx.restore();}
const desert=(e,a)=>poly(e,DESERT,'rgba(232,180,100,0.45)',a,GO);
function rainDrops(ctx,u,t0,a){if(a<=0) return; ctx.save(); ctx.globalAlpha=a*0.8; ctx.strokeStyle='#9FD8FF'; ctx.lineWidth=4; ctx.lineCap='round'; for(let i=0;i<70;i++){const x=(i*137)%1080, y=((i*263)+(u-t0)*1400)%1500+200; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-10,y+40); ctx.stroke();} ctx.restore();}
const scenes=[
 {head:'Eine Wüste in Europa', headInstant:true, say:S_say[0], cams:[{at:0,view:vEur},{at:0.4,view:vSpain,fly:2.4}], swish:[0.4], pops:[sc=>wt(sc,'Wüste'),sc=>wt(sc,'Kino')],
  under:[e=>{const {u,sc}=e; fill(e,'ESP',SAND,A(u,0.3,0.5)*0.5,2.5);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tw=wt(sc,'Wüste'), tk=wt(sc,'Kino'); pulse(e,TAB,t,A(u,tw-0.3,0.3),GO);
   fx.pop(ctx,'echte Wüste',win(u,tw-0.2,tk-0.2,0.15),u,tw-0.2,600,GO,130); fx.pop(ctx,'im Kino',A(u,tk,0.15),u,tk,600,'#fff',140);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Kino'))]},
 {head:'Tabernas, Spanien', say:S_say[1], cams:[{at:0,view:vSpain,fly:0.6},{at:sc=>wt(sc,'Tabernas')-0.4,view:vAlm,fly:2.2}], swish:[sc=>wt(sc,'Tabernas')-0.4], pops:[sc=>wt(sc,'280'),sc=>wt(sc,'einzige')],
  under:[e=>{const {u,sc}=e; desert(e,A(u,wt(sc,'Tabernas')+1.2,0.8));}],
  over:[e=>{const {u,sc,ctx,t}=e; const tt=wt(sc,'Tabernas'), ta=wt(sc,'Almería'), t2=wt(sc,'280'), te=wt(sc,'einzige');
   tag(e,TAB,'Wüste von Tabernas',A(u,tt+1.2,0.3),0,-70,'#fff',36); tag(e,ALM,'Almería',A(u,ta,0.3),90,0,'#fff',34); pulse(e,ALM,t,A(u,ta,0.3),'#fff',8);
   fx.counter(ctx,0,280,win(u,t2-0.3,te-0.2,0.2),u,t2-0.3,600,150,' km²'); fx.pop(ctx,'einzige Wüste Europas',A(u,te,0.15),u,te,600,GO,96);}]},
 {head:'Kaum Regen', say:S_say[2], cams:[{at:0,view:vAlm,fly:0.6},{at:sc=>wt(sc,'Grund')-0.3,view:vMtn,fly:1.8}], swish:[sc=>wt(sc,'Grund')-0.3], pops:[sc=>wt(sc,'250'),sc=>wt(sc,'Berge')],
  under:[e=>desert(e,0.8)],
  over:[e=>{const {u,sc,ctx}=e; const t2=wt(sc,'250'), tg=wt(sc,'Grund'), tb=wt(sc,'Berge'), ts=wt(sc,'Sierra'), tm=wt(sc,'Mittelmeer');
   fx.bars(ctx,win(u,t2-0.3,tg,0.3),u,t2-0.3,[['Tabernas: unter 250 mm',0.3,GO],['Deutschland: ≈ 800 mm',1,CY2_]],'Regen pro Jahr',820);
   [[SN,'Sierra Nevada',0,-30],[FIL,'Sierra de los Filabres',0,-40],[ALH,'Sierra Alhamilla',60,40]].forEach(([ll,n,dx,dy],i)=>{tag(e,ll,'▲ '+n,A(u,(i?tb+0.3*i:ts),0.3),dx,dy,'#fff',34);});
   tag(e,[-2.2,36.62],'Mittelmeer',A(u,tm-0.4,0.3),0,0,CY2_,34);
   [[[-2.9,36.55],[-2.95,36.88]],[[-2.45,36.5],[-2.42,36.8]],[[-1.95,36.6],[-2.1,36.88]]].forEach(([a0,b0],i)=>{const q0=P(e,a0), q1=P(e,b0); if(q0&&q1) arrow(ctx,q0[0],q0[1],q1[0],q1[1],A(u,tm-0.2+i*0.2,0.7),CY2_,10); if(q1) fx.xmark(ctx,q1[0],q1[1]-30,A(u,tm+0.9+i*0.15,0.25),0.8);});
   fx.pop(ctx,'Berge als Schild',win(u,tb,tm-0.3,0.15),u,tb,600,'#fff',110);}]},
 {head:'Wilder Westen', say:S_say[3], cams:[{at:0,view:vMtn,fly:0.6},{at:0.2,view:vAlm,fly:2.0}], swish:[0.2], pops:[sc=>wt(sc,'heftig'),sc=>wt(sc,'Wilden')],
  under:[e=>desert(e,0.7)],
  over:[e=>{const {u,sc,ctx}=e; const th=wt(sc,'heftig'), ts=wt(sc,'Schluchten'), tw=wt(sc,'Wilden'); rainDrops(ctx,u,th-0.6,win(u,th-0.6,ts+0.6,0.3));
   GULLY.forEach((g,i)=>line(e,g,BRN,A(u,ts-0.2+i*0.25,0.9),9));
   fx.pop(ctx,'dann heftig',win(u,th-0.2,ts,0.15),u,th-0.2,600,CY2_,130); fx.pop(ctx,'tiefe Schluchten',win(u,ts,tw-0.2,0.15),u,ts,600,BRN,110);
   fx.stamp(ctx,'WILDER WESTEN',A(u,tw,0.2),u,tw,600,GO);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'heftig'),'rgba(159,216,255,')]},
 {head:'Sergio Leone', say:S_say[4], cams:[{at:0,view:vAlm,fly:0.6},{at:0.2,view:vMed,fly:2.2}], swish:[0.2], pops:[sc=>wt(sc,'1960er'),sc=>wt(sc,'Clint'),sc=>wt(sc,'günstiger')],
  under:[e=>{const {u,sc}=e; fill(e,'ITA',GR,A(u,wt(sc,'italienische')-0.2,0.4)*0.6,2.5); fill(e,'ESP',SAND,0.45,2.5);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t6=wt(sc,'1960er'), ti=wt(sc,'italienische'), tl=wt(sc,'Sergio'), tc=wt(sc,'Clint'), tg=wt(sc,'günstiger');
   fx.pop(ctx,'1960er',win(u,t6-0.3,tl,0.15),u,t6-0.3,600,'#fff',160); fx.badge(ctx,'Sergio Leone, Regisseur aus Italien',win(u,tl-0.3,tg+2,0.3),'rgba(6,20,40,0.85)');
   line(e,[ROM,[6,40.5],[0,38.5],TAB],GO,A(u,ti,1.4),9,[16,10]); pulse(e,TAB,t,A(u,ti+1.2,0.3),GO);
   fx.pop(ctx,'mit Clint Eastwood',win(u,tc-0.2,tg-0.2,0.15),u,tc-0.2,600,GO,96); fx.pop(ctx,'günstiger als in den USA',A(u,tg,0.15),u,tg,600,'#fff',80);}]},
 {head:'Die Westernstädte', say:S_say[5], cams:[{at:0,view:vMed,fly:0.6},{at:0.2,view:vAlm,fly:2.0}], swish:[0.2], pops:[sc=>wt(sc,'heute'),sc=>wt(sc,'300'),sc=>wt(sc,'Game')],
  under:[e=>desert(e,0.7)],
  over:[e=>{const {u,sc,ctx,t}=e; const tv=wt(sc,'Verrückteste'), th=wt(sc,'heute'), t3=wt(sc,'300'), tL=wt(sc,'Lawrence'), tI=wt(sc,'Indiana'), tG=wt(sc,'Game');
   fx.pop(ctx,'Das Verrückteste',win(u,tv-0.3,th-0.2,0.15),u,tv-0.3,600,GO,110);
   SETS.forEach(([ll,n],i)=>{const a=A(u,th-0.3+i*0.3,0.3); pulse(e,ll,t,a,PK,9); const [dx,dy]=[[-30,90],[200,-10],[-160,-80]][i]; tag(e,ll,n,a,dx,dy,'#fff',32);});
   fx.pop(ctx,'stehen noch heute',win(u,th,t3-0.3,0.15),u,th,600,'#fff',104); fx.counter(ctx,0,300,win(u,t3-0.3,tG+1.6,0.2),u,t3-0.3,600,150,'+ Filme');
   chip(ctx,'Lawrence von Arabien',CYc-40,A(u,tL,0.25)); chip(ctx,'Indiana Jones',CYc+80,A(u,tI,0.25)); chip(ctx,'Game of Thrones',CYc+200,A(u,tG,0.25));}]},
 {head:'Auch aus Deutschland', say:S_say[6], cams:[{at:0,view:vAlm,fly:0.6},{at:0.2,view:vEur,fly:2.0}], swish:[0.2], pops:[sc=>wt(sc,'deutscher'),sc=>wt(sc,'Schuh')],
  under:[e=>{const {u,sc}=e; fill(e,'DEU','#ffffff',A(u,wt(sc,'deutscher'),0.4)*0.6,3); fill(e,'ESP',SAND,0.45,2.5);}],
  over:[e=>{const {u,sc,ctx,t}=e; const td=wt(sc,'deutscher'), ts=wt(sc,'Schuh'); line(e,[BER,[6,47],TAB],GO,A(u,td,1.2),9,[16,10]); pulse(e,TAB,t,A(u,td+1,0.3),GO);
   fx.pop(ctx,'ein deutscher Kinohit',win(u,td-0.2,ts-0.2,0.15),u,td-0.2,600,'#fff',100); fx.pop(ctx,'Der Schuh des Manitu',A(u,ts,0.15),u,ts,600,GO,96);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Schuh'))]},
 {say:S_say[7], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vSpain,fly:4.5}],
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
return {tag:'GEOFY · WOW #12', scenes, wt};
}
