// Grenz-Kuriositäten #10 – Diomedes-Inseln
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
const BIG=[-169.06,65.78], LIT=[-168.93,65.76], VIL=[-168.95,65.755];
const vIsl=VW(-169.0,65.77,1.6), vStr=VW(-170,65.6,22), vWide=VW(-170,64,60), vG=vStr; const CYc=1180;
const IDL=[[-168.977,69.5],[-168.977,65.4],[-169.8,64.6],[-172.5,63.4],[-176,61],[-180,58]];
const SWIM=[[-168.96,65.765],[-168.99,65.77],[-169.02,65.775],[-169.04,65.778]];
function poly(e,pts,col,a){if(a<=0) return; const {ctx}=e; ctx.save(); ctx.globalAlpha=a; ctx.beginPath(); pts.forEach((p,i)=>{const q=P(e,p); i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}); ctx.closePath(); ctx.fillStyle=col; ctx.fill(); ctx.restore();}
function clock(ctx,x,y,h,m,day,col,a){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; rr(ctx,x-190,y-170,380,400,30); ctx.fillStyle='rgba(6,20,40,0.9)'; ctx.fill(); ctx.strokeStyle=col; ctx.lineWidth=4; ctx.stroke();
 ctx.beginPath(); ctx.arc(x,y,120,0,7); ctx.strokeStyle='#fff'; ctx.lineWidth=6; ctx.stroke(); for(let i=0;i<12;i++){const an=i/12*6.283; ctx.beginPath(); ctx.moveTo(x+Math.sin(an)*100,y-Math.cos(an)*100); ctx.lineTo(x+Math.sin(an)*112,y-Math.cos(an)*112); ctx.lineWidth=4; ctx.stroke();}
 const ah=((h%12)+m/60)/12*6.283, am=m/60*6.283; ctx.lineCap='round'; ctx.lineWidth=10; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+Math.sin(ah)*60,y-Math.cos(ah)*60); ctx.stroke(); ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+Math.sin(am)*92,y-Math.cos(am)*92); ctx.stroke();
 ctx.fillStyle=col; ctx.font=`800 44px ${FD}`; ctx.textAlign='center'; ctx.fillText(day,x,y+185); ctx.restore();}

function ipanel(e,a,o={}){if(a<=0) return; const {ctx,u,t}=e; const x=110,y=690,w=860,h=520; ctx.save(); ctx.globalAlpha=a; rr(ctx,x,y,w,h,30); ctx.fillStyle='rgba(10,38,70,0.95)'; ctx.fill(); ctx.strokeStyle='rgba(255,255,255,0.25)'; ctx.lineWidth=3; ctx.stroke(); ctx.save(); rr(ctx,x,y,w,h,30); ctx.clip();
 const fc={type:'FeatureCollection',features:[F('BIG'),F('LIT')]}; const pr=d3.geoMercator().fitExtent([[x+90,y+70],[x+w-90,y+h-70]],fc); const path=d3.geoPath(pr,ctx); const Pp=ll=>pr(ll);
 if(o.ice>0){ctx.globalAlpha=a*0.55*o.ice; ctx.fillStyle='#EAF6FF'; ctx.fillRect(x,y,w,h); ctx.globalAlpha=a;}
 ctx.beginPath(); path(F('BIG')); ctx.fillStyle=RED; ctx.fill(); ctx.beginPath(); path(F('LIT')); ctx.fillStyle=BL; ctx.fill();
 if(o.idl>0){const p0=Pp([-168.977,66.0]), p1=Pp([-168.977,65.5]); ctx.globalAlpha=a*o.idl; ctx.strokeStyle=GO; ctx.lineWidth=6; ctx.setLineDash([18,12]); ctx.beginPath(); ctx.moveTo(p0[0],y); ctx.lineTo(p1[0],y+h); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle=GO; ctx.font=`800 30px ${FB}`; ctx.textAlign='left'; ctx.fillText('Datumsgrenze',p0[0]+14,y+50); ctx.globalAlpha=a;}
 if(o.dist>0){const p0=Pp([-169.0,65.776]), p1=Pp([-168.966,65.768]); const k=eout(o.dist); ctx.strokeStyle='#fff'; ctx.lineWidth=5; ctx.setLineDash([12,8]); ctx.beginPath(); ctx.moveTo(p0[0],p0[1]); ctx.lineTo(p0[0]+(p1[0]-p0[0])*k,p0[1]+(p1[1]-p0[1])*k); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha=a*o.dist; ctx.fillStyle='#fff'; ctx.font=`800 40px ${FD}`; ctx.textAlign='center'; ctx.fillText('≈ 3,8 km',(p0[0]+p1[0])/2,(p0[1]+p1[1])/2-24); ctx.globalAlpha=a;}
 if(o.foot>0){const p0=Pp([-168.955,65.765]), p1=Pp([-169.01,65.774]); for(let i=0;i<10;i++){const f=i/10; if(f>o.foot) break; const xx=p0[0]+(p1[0]-p0[0])*f, yy=p0[1]+(p1[1]-p0[1])*f+(i%2?9:-9); ctx.fillStyle='#0B1C2A'; ctx.beginPath(); ctx.ellipse(xx,yy,7,11,0.3,0,7); ctx.fill();}}
 if(o.swim>0){const p0=Pp([-168.955,65.765]), p1=Pp([-169.01,65.776]); const k=Math.min(1,o.swim); ctx.strokeStyle=GO; ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(p0[0],p0[1]); const xx=p0[0]+(p1[0]-p0[0])*k, yy=p0[1]+(p1[1]-p0[1])*k; ctx.lineTo(xx,yy); ctx.stroke(); ctx.fillStyle=GO; ctx.beginPath(); ctx.arc(xx,yy,12+3*Math.sin(t*8),0,7); ctx.fill();}
 if(o.vill>0){const q=Pp(VIL); ctx.globalAlpha=a*o.vill; ctx.fillStyle=GO; ctx.beginPath(); ctx.arc(q[0],q[1],12,0,7); ctx.fill(); ctx.fillStyle='#fff'; ctx.font=`800 30px ${FB}`; ctx.textAlign='left'; ctx.fillText('Dorf Diomede',q[0]+18,q[1]+10); ctx.globalAlpha=a;}
 const lab=(ll,txt,al,dy)=>{if(!txt||al<=0) return; const q=Pp(ll); ctx.globalAlpha=a*al; ctx.fillStyle='#fff'; ctx.font=`800 38px ${FD}`; ctx.textAlign='center'; ctx.fillText(txt,q[0],q[1]+dy); ctx.globalAlpha=a;};
 lab([-169.06,65.80],o.big,o.bigA==null?1:o.bigA,-110); lab([-168.93,65.75],o.lit,o.litA==null?1:o.litA,110);
 ctx.restore(); ctx.restore();}
const scenes=[
 {head:'4 km, 21 Stunden', headInstant:true, say:S_say[0], cams:[{at:0,view:vIsl},{at:sc=>wt(sc,'Grenze')-0.3,view:VW(-169,65.75,3),fly:1.6}], swish:[sc=>wt(sc,'21')], pops:[0.2,sc=>wt(sc,'21'),sc=>wt(sc,'Russland')],
  under:[e=>{const {u,sc}=e; fill(e,'BIG',RED,0.9*A(u,0.1,0.4),4); fill(e,'LIT',BL,0.9*A(u,0.1,0.4),4);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t21=wt(sc,'21'), tg=wt(sc,'Grenze'), tr=wt(sc,'Russland');
   ipanel(e,win(u,0.1,t21,0.3),{dist:A(u,0.4,0.8),big:'Russland',lit:'USA'});
   fx.pop(ctx,'≈ 4 km',win(u,0.2,t21,0.15),u,0.2,600,'#fff',170); fx.pop(ctx,'21 Stunden',win(u,t21,tg,0.15),u,t21,600,GO,150);
   clock(ctx,300,1030,10,0,'Dienstag',RED,win(u,t21,tg,0.3)); clock(ctx,780,1030,13,0,'Montag',BL,win(u,t21+0.3,tg,0.3));
   line(e,IDL,'#fff',A(u,tg,0.8),5,[14,10]); fx.pop(ctx,'Russland | USA',A(u,tr,0.15),u,tr,600,'#fff',110);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'21'))]},
 {head:'Die Diomedes-Inseln', say:S_say[1], cams:[{at:0,view:vWide,fly:1.8},{at:sc=>wt(sc,'große')-0.3,view:vStr,fly:1.6}], swish:[0,sc=>wt(sc,'große')-0.3], pops:[sc=>wt(sc,'Beringstraße'),sc=>wt(sc,'Sibirien'),sc=>wt(sc,'Alaska'),sc=>wt(sc,'große')],
  under:[e=>{const {u,sc}=e; fill(e,'RUS',RED,0.35*A(u,wt(sc,'Sibirien'),0.4),2); fill(e,'USA',BL,0.35*A(u,wt(sc,'Alaska'),0.4),2); fill(e,'BIG',RED,1,4); fill(e,'LIT',BL,1,4);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tb=wt(sc,'Beringstraße'), ts=wt(sc,'Sibirien'), ta=wt(sc,'Alaska'), tg=wt(sc,'große');
   pulse(e,[-169,65.77],t,1,PK,10); tag(e,[-176,66.5],'Sibirien',A(u,ts,0.3),0,0,'#fff',40); tag(e,[-160,66],'Alaska',A(u,ta,0.3),0,0,'#fff',40);
   fx.pop(ctx,'Beringstraße',win(u,tb,tg,0.15),u,tb,600,'#fff',120); chip(ctx,'große Insel → Russland',CYc,A(u,tg,0.25),'#fff','rgba(229,72,77,0.95)'); chip(ctx,'kleine Insel → USA',CYc+100,A(u,wt(sc,'kleine'),0.25),'#fff','rgba(77,155,255,0.95)');}]},
 {head:'Morgen und gestern', say:S_say[2], cams:[{at:0,view:VW(-169,65.75,3),fly:1.6}], swish:[0,sc=>wt(sc,'Spitznamen')], pops:[sc=>wt(sc,'Datumsgrenze'),sc=>wt(sc,'morgen'),sc=>wt(sc,'heute'),sc=>wt(sc,'Spitznamen')],
  under:[e=>{fill(e,'BIG',RED,0.9,4); fill(e,'LIT',BL,0.9,4);}],
  over:[e=>{const {u,sc,ctx}=e; const td=wt(sc,'Datumsgrenze'), tm=wt(sc,'morgen'), th=wt(sc,'heute'), tsp=wt(sc,'Spitznamen');
   line(e,IDL,GO,A(u,td-0.3,1.0),7,[16,10]); fx.pop(ctx,'Datumsgrenze',win(u,td,tm,0.15),u,td,600,GO,120);
   ipanel(e,A(u,td-0.2,0.3),{idl:A(u,td,0.6),big:u<tsp?'MORGEN':'„Insel von morgen“',bigA:A(u,tm,0.3),lit:u<tsp?'HEUTE':'„Insel von gestern“',litA:A(u,th,0.3)}); fx.pop(ctx,'Spitznamen:',A(u,tsp,0.15),u,tsp,600,'#fff',110);}]},
 {head:'1867', say:S_say[3], cams:[{at:0,view:vWide,fly:1.8},{at:sc=>wt(sc,'Linie')-0.3,view:vStr,fly:1.4}], swish:[0,sc=>wt(sc,'Linie')-0.3], pops:[sc=>wt(sc,'1867'),sc=>wt(sc,'Alaska'),sc=>wt(sc,'Linie')],
  under:[e=>{const {u,sc}=e; fill(e,'USA',BL,0.25+0.35*A(u,wt(sc,'Alaska'),0.4),2); fill(e,'RUS',RED,0.25,2); fill(e,'BIG',RED,1,4); fill(e,'LIT',BL,1,4);}],
  over:[e=>{const {u,sc,ctx}=e; const t67=wt(sc,'1867'), ta=wt(sc,'Alaska'), tl=wt(sc,'Linie');
   fx.pop(ctx,'1867',win(u,t67,ta,0.15),u,t67,600,'#fff',170); fx.stamp(ctx,'ALASKA-KAUF',win(u,ta,tl,0.2),u,ta,760,GO); tag(e,[-152,64],'Alaska',A(u,ta,0.3),0,0,'#fff',44);
   line(e,[[-168.977,69],[-168.977,65.3]],'#fff',A(u,tl,0.8),6,[14,10]); fx.pop(ctx,'Grenze mittendurch',A(u,tl,0.15),u,tl,600,'#fff',100);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'1867'))]},
 {head:'Wer lebt dort?', say:S_say[4], cams:[{at:0,view:vIsl,fly:1.6}], swish:[0,sc=>wt(sc,'großen')], pops:[sc=>wt(sc,'80'),sc=>wt(sc,'Kalten'),sc=>wt(sc,'Grenzschützer')],
  under:[e=>{fill(e,'BIG',RED,0.85,4); fill(e,'LIT',BL,0.85,4);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t8=wt(sc,'80'), tg=wt(sc,'großen'), tgs=wt(sc,'Grenzschützer'); ipanel(e,A(u,0.2,0.3),{vill:A(u,t8,0.3),big:'nur Grenzschützer',bigA:A(u,tgs,0.3),lit:'≈ 80 Einwohner',litA:A(u,t8,0.3)});
   fx.counter(ctx,0,80,win(u,t8-0.4,tg,0.2),u,t8-0.4,600,170,' Menschen'); fx.pop(ctx,'seit dem Kalten Krieg',win(u,tg,tgs,0.15),u,tg,600,'#fff',96);
   fx.pop(ctx,'nur Grenzschützer',A(u,tgs,0.15),u,tgs,600,RED,110); }]},
 {head:'Ein Weg aus Eis', say:S_say[5], cams:[{at:0,view:vIsl,fly:0.6}], swish:[sc=>wt(sc,'Erlaubt')], pops:[sc=>wt(sc,'Winter'),sc=>wt(sc,'laufen'),sc=>wt(sc,'Erlaubt')],
  under:[e=>{const {u,sc}=e; fill(e,'BIG',RED,0.85,4); fill(e,'LIT',BL,0.85,4); }],
  over:[e=>{const {u,sc,ctx}=e; const tw=wt(sc,'Winter'), tl=wt(sc,'laufen'), te=wt(sc,'Erlaubt');
   fx.pop(ctx,'Im Winter: Eis',win(u,tw,tl,0.15),u,tw,600,'#fff',120);
   ipanel(e,A(u,0.2,0.3),{ice:A(u,tw,1.0),foot:A(u,tl-0.4,1.2),big:'Russland',lit:'USA'});
   fx.pop(ctx,'zu Fuß nach Russland?',win(u,tl,te,0.15),u,tl,600,'#fff',96); if(u>te) fx.xmark(ctx,540,950,A(u,te,0.25),1.3); fx.stamp(ctx,'VERBOTEN',A(u,te,0.2),u,te,760,RED);}]},
 {head:'Der Hammer', say:S_say[6], cams:[{at:0,view:vIsl,fly:0.6}], swish:[sc=>wt(sc,'Reagan')], pops:[sc=>wt(sc,'1987'),sc=>wt(sc,'Lynne'),sc=>wt(sc,'eiskalte'),sc=>wt(sc,'Reagan')],
  under:[e=>{fill(e,'BIG',RED,0.85,4); fill(e,'LIT',BL,0.85,4);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t87=wt(sc,'1987'), tl=wt(sc,'Lynne'), te=wt(sc,'eiskalte'), tr=wt(sc,'Reagan');
   ipanel(e,A(u,0.2,0.3),{swim:A(u,tl,2.4),big:'Russland',lit:'USA'});
   fx.pop(ctx,'Der Hammer:',win(u,0.1,t87,0.15),u,0.1,600,GO,130); fx.pop(ctx,'1987',win(u,t87,tl,0.15),u,t87,600,'#fff',170); fx.pop(ctx,'Lynne Cox schwimmt',win(u,tl,te,0.15),u,tl,600,'#fff',100);
   fx.pop(ctx,'eiskaltes Wasser',win(u,te,tr,0.15),u,te,600,'#9FD8FF',110); chip(ctx,'Glückwünsche von Reagan und Gorbatschow',CYc,A(u,tr,0.25),'#0B1C2A','rgba(255,224,102,0.96)',40);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'1987'))]},
 {say:S_say[7], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vWide,fly:4.5}],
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
return {tag:'GEOFY · GRENZ-KURIOSITÄTEN #10', scenes, wt};
}
