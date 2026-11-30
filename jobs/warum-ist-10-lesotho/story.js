// Warum ist #10 – Lesotho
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
const LSO=[28.25,-29.6], TB=[27.73,-29.35], KAT=[28.5,-29.34], JNB=[28.05,-26.2], MSU=[27.48,-29.31];
const vAfr=VW(22,-5,75), vSA=VW(25.5,-29,20), vLs=VW(28.2,-29.5,7), vNear=VW(27.9,-29.4,3.5), vWater=VW(28.2,-27.2,6), vG=vSA; const CYc=1180;
const OFS=[[24.3,-28.5],[25.0,-26.8],[27.0,-26.5],[29.4,-27.2],[29.2,-28.6],[27.0,-30.4],[25.8,-30.5],[24.6,-29.8]];
const moved=(geom,from,to)=>{const r1=d3.geoRotation([-from[0],-from[1]]), r2=d3.geoRotation([-to[0],-to[1]]); const mp=x=>typeof x[0]==='number'?r2.invert(r1(x)):x.map(mp); return {type:'Feature',geometry:{type:geom.type,coordinates:mp(geom.coordinates)}};};
let BEL_M=null; function belgium(){if(!BEL_M){const f=F('BEL'); BEL_M=moved(f.geometry,d3.geoCentroid(f),LSO);} return BEL_M;}
function poly(e,pts,col,a,dash=true){if(a<=0) return; const {ctx}=e; ctx.save(); ctx.globalAlpha=a; ctx.beginPath(); pts.forEach((p,i)=>{const q=P(e,p); i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}); ctx.closePath(); ctx.fillStyle=col; ctx.fill(); if(dash){ctx.setLineDash([12,8]); ctx.strokeStyle='#fff'; ctx.lineWidth=3; ctx.stroke();} ctx.restore();}
function timeline(ctx,a,u,items){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; rr(ctx,110,760,860,330,30); ctx.fillStyle='rgba(6,20,40,0.88)'; ctx.fill(); ctx.strokeStyle='rgba(255,255,255,0.3)'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(170,930); ctx.lineTo(910,930); ctx.stroke();
 items.forEach(([x,yr,txt,t0,col])=>{const k=clamp((u-t0)/0.35); if(k<=0) return; ctx.globalAlpha=a*k; ctx.fillStyle=col; ctx.beginPath(); ctx.arc(x,930,16,0,7); ctx.fill(); ctx.font=`800 66px ${FD}`; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.fillText(yr,x,880); ctx.font=`800 38px ${FB}`; ctx.fillStyle='rgba(255,255,255,0.9)'; txt.split('|').forEach((l,i)=>ctx.fillText(l,x,1005+i*44));}); ctx.restore();}
function mesa(ctx,a,u,t0){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; rr(ctx,110,780,860,360,30); ctx.fillStyle='rgba(6,20,40,0.85)'; ctx.fill(); const k=eout(clamp((u-t0)/0.8));
 ctx.fillStyle='#6E6152'; ctx.beginPath(); ctx.moveTo(150,1100); ctx.lineTo(330,1100-150*k); ctx.lineTo(380,1100-260*k); ctx.lineTo(700,1100-260*k); ctx.lineTo(760,1100-150*k); ctx.lineTo(930,1100); ctx.closePath(); ctx.fill(); ctx.fillStyle='#8A7B68'; ctx.fillRect(380,1100-262*k,320,14*k);
 ctx.fillStyle=PK; ctx.fillRect(540,1100-262*k-70*k,5,70*k); ctx.fillStyle='#fff'; ctx.font=`800 38px ${FB}`; ctx.textAlign='center'; ctx.globalAlpha=a*k; ctx.fillText('Thaba Bosiu',540,1135); ctx.restore();}
function profile(ctx,a,u,t0){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; rr(ctx,110,760,860,400,30); ctx.fillStyle='rgba(6,20,40,0.88)'; ctx.fill(); const k=eout(clamp((u-t0)/1.0)); const base=1100, s=0.09;
 const pts=[[160,1400],[220,1700],[290,2400],[350,3100],[420,2600],[480,3482],[550,2900],[620,2300],[700,1900],[780,1600],[860,1400],[920,1400]];
 ctx.beginPath(); ctx.moveTo(160,base); pts.forEach(([x,h])=>ctx.lineTo(x,base-h*s*k)); ctx.lineTo(920,base); ctx.closePath(); ctx.fillStyle='#5E7F5A'; ctx.fill();
 const y14=base-1400*s; ctx.setLineDash([14,10]); ctx.strokeStyle=GO; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(150,y14); ctx.lineTo(930,y14); ctx.stroke(); ctx.setLineDash([]);
 ctx.fillStyle=GO; ctx.font=`800 36px ${FB}`; ctx.textAlign='left'; ctx.fillText('tiefster Punkt ≈ 1.400 m',170,y14-14); ctx.fillStyle='#fff'; ctx.textAlign='center'; ctx.fillText('höchster: 3.482 m',480,base-3482*s*k-16); ctx.restore();}
const scenes=[
 {head:'Ein Land im Land', headInstant:true, say:S_say[0], cams:[{at:0,view:vAfr},{at:0.4,view:vSA,fly:2.6}], swish:[sc=>wt(sc,'Warum')], pops:[0.2,sc=>wt(sc,'Südafrika'),sc=>wt(sc,'Warum')],
  under:[e=>{const {u,sc}=e; fill(e,'ZAF',TE,0.45*A(u,wt(sc,'Südafrika'),0.4),2); fill(e,'LSO',PK,0.9*A(u,0.6,0.4),4);}],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'Südafrika'), tw=wt(sc,'Warum'); pulse(e,LSO,t,A(u,0.6,0.3),PK,10); tag(e,LSO,'Lesotho',A(u,1.2,0.3),0,-80,'#fff',40); tag(e,[23.5,-30.5],'Südafrika',A(u,ts,0.3),0,0,'#fff',38);
   fx.pop(ctx,'ein Land im Land',win(u,0.2,ts,0.15),u,0.2,600,'#fff',110); fx.pop(ctx,'ringsherum: Südafrika',win(u,ts,tw,0.15),u,ts,600,TE,96); fx.pop(ctx,'Warum?',A(u,tw,0.15),u,tw,600,'#fff',150);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Warum'))]},
 {head:'Lesotho', say:S_say[1], cams:[{at:0,view:vLs,fly:1.6}], swish:[0], pops:[sc=>wt(sc,'30.000'),sc=>wt(sc,'Belgien'),sc=>wt(sc,'zwei Millionen')],
  under:[e=>{const {u,sc}=e; fill(e,'ZAF',TE,0.3,2); fill(e,'LSO',PK,0.7,4); const ab=A(u,wt(sc,'Belgien'),0.5)*(1-A(u,wt(sc,'Dort'),0.4)); if(ab>0){const {ctx,path}=e; ctx.save(); ctx.globalAlpha=ab; ctx.beginPath(); path(belgium()); ctx.strokeStyle=GO; ctx.lineWidth=8; ctx.setLineDash([16,10]); ctx.stroke(); ctx.globalAlpha=ab*0.25; ctx.fillStyle=GO; ctx.fill(); ctx.restore();}}],
  over:[e=>{const {u,sc,ctx,t}=e; const t3=wt(sc,'30.000'), tb=wt(sc,'Belgien'), tm=wt(sc,'zwei Millionen'); pulse(e,MSU,t,A(u,tm,0.3),GO,8); tag(e,MSU,'Maseru',A(u,tm,0.3),-90,0,'#fff',30);
   fx.counter(ctx,0,30000,win(u,t3-0.3,tb,0.2),u,t3-0.3,600,150,' km²'); fx.pop(ctx,'≈ Belgien',win(u,tb,tm,0.15),u,tb,600,GO,130); chip(ctx,'Belgien im gleichen Maßstab',CYc,win(u,tb+0.3,tm,0.25));
   fx.pop(ctx,'gut 2 Mio. Menschen',A(u,tm,0.15),u,tm,600,'#fff',104);}]},
 {head:'Der Bergkönig', say:S_say[2], cams:[{at:0,view:vNear,fly:1.6}], swish:[0,sc=>wt(sc,'Tafelberg')], pops:[sc=>wt(sc,'Moshoeshoe'),sc=>wt(sc,'Bergen'),sc=>wt(sc,'uneinnehmbar')],
  under:[e=>{fill(e,'LSO',PK,0.45,4); fill(e,'ZAF',TE,0.25,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tm=wt(sc,'Moshoeshoe'), tb=wt(sc,'Bergen'), tt=wt(sc,'Tafelberg'), tu=wt(sc,'uneinnehmbar'); pulse(e,TB,t,A(u,tb,0.3),GO,10);
   fx.pop(ctx,'19. Jahrhundert',win(u,0.1,tm,0.15),u,0.1,600,'#fff',110); fx.pop(ctx,'König Moshoeshoe',win(u,tm,tb,0.15),u,tm,600,GO,104); fx.pop(ctx,'Festung in den Bergen',win(u,tb,tu,0.15),u,tb,600,'#fff',90);
   mesa(ctx,A(u,tt-0.3,0.3),u,tt-0.3); fx.stamp(ctx,'UNEINNEHMBAR',A(u,tu,0.2),u,tu,720,PK);}]},
 {head:'Krieg ums Land', say:S_say[3], cams:[{at:0,view:vSA,fly:1.6},{at:sc=>wt(sc,'britische')-0.3,view:vLs,fly:1.4}], swish:[0,sc=>wt(sc,'1868')], pops:[sc=>wt(sc,'Oranje'),sc=>wt(sc,'Kriegen'),sc=>wt(sc,'Schutz'),sc=>wt(sc,'1868')],
  under:[e=>{fill(e,'LSO',PK,0.55,4); fill(e,'ZAF',TE,0.2,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const to=wt(sc,'Oranje'), tk=wt(sc,'Kriegen'), ts=wt(sc,'Schutz'), t68=wt(sc,'1868');
   poly(e,OFS,'rgba(255,122,61,0.35)',A(u,to,0.5)*(1-A(u,t68,0.5))); tag(e,[26.3,-28.2],'Oranje-Freistaat',A(u,to+0.2,0.3)*(1-A(u,t68,0.5)),0,0,'#fff',32);
   const q0=P(e,[26.8,-28.6]), q1=P(e,[27.9,-29.2]); if(q0&&q1) arrow(ctx,q0[0],q0[1],q1[0],q1[1],win(u,tk-0.6,ts,0.4),OR,10);
   fx.pop(ctx,'fruchtbares Land',win(u,to,tk,0.15),u,to,600,'#fff',104); fx.pop(ctx,'mehrere Kriege',win(u,tk,ts,0.15),u,tk,600,OR,110);
   fx.pop(ctx,'Bitte um Schutz',win(u,ts,t68,0.15),u,ts,600,'#fff',110); fx.pop(ctx,'1868',win(u,t68,t68+1.6,0.15),u,t68,600,'#fff',170); fx.badge(ctx,'Basutoland – britisch',A(u,t68+0.3,0.3),'rgba(6,20,40,0.85)'); tag(e,LSO,'Basutoland',A(u,t68+0.5,0.3),0,0,'#fff',40);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'1868'))]},
 {head:'Die Rettung', say:S_say[4], cams:[{at:0,view:vSA,fly:1.4}], swish:[0,sc=>wt(sc,'1966')], pops:[sc=>wt(sc,'rettete'),sc=>wt(sc,'1910'),sc=>wt(sc,'außen'),sc=>wt(sc,'1966')],
  under:[e=>{const {u,sc}=e; fill(e,'ZAF',TE,0.2+0.35*A(u,wt(sc,'1910'),0.5),3); fill(e,'LSO',PK,0.8,4);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tr=wt(sc,'rettete'), t10=wt(sc,'1910'), ta=wt(sc,'außen'), t66=wt(sc,'1966'); pulse(e,LSO,t,A(u,ta,0.3),PK,10);
   timeline(ctx,A(u,tr,0.3),u,[[270,'1868','britisch',tr,PK],[540,'1910','Union ohne|Basutoland',t10,TE],[810,'1966','unabhängig',t66,GO]]);
   fx.pop(ctx,'Das rettete es',win(u,tr,t10,0.15),u,tr,600,'#fff',110); fx.pop(ctx,'Südafrikanische Union',win(u,t10,ta,0.15),u,t10,600,TE,92); fx.stamp(ctx,'AUSSEN VOR',win(u,ta,t66,0.2),u,ta,700,PK);
   fx.pop(ctx,'1966: Lesotho',A(u,t66,0.15),u,t66,600,GO,120);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'1966'))]},
 {head:'Land in der Höhe', say:S_say[5], cams:[{at:0,view:vLs,fly:1.4}], swish:[0], pops:[sc=>wt(sc,'tiefste'),sc=>wt(sc,'1.400'),sc=>wt(sc,'höchste')],
  under:[e=>{fill(e,'LSO',PK,0.5,4); fill(e,'ZAF',TE,0.25,2);}],
  over:[e=>{const {u,sc,ctx}=e; const tt=wt(sc,'tiefste'), t14=wt(sc,'1.400'), th=wt(sc,'höchste');
   fx.pop(ctx,'die Berge',win(u,0.1,tt,0.15),u,0.1,600,'#fff',120); profile(ctx,A(u,tt-0.4,0.3),u,tt-0.4); fx.counter(ctx,0,1400,win(u,t14-0.3,th,0.2),u,t14-0.3,600,160,' m');
   fx.pop(ctx,'Weltrekord',A(u,th,0.15),u,th,600,GO,130); chip(ctx,'höchster tiefster Punkt aller Länder',CYc+40,A(u,th+0.2,0.25),'#0B1C2A','rgba(255,224,102,0.96)',40);}]},
 {head:'Der Hammer', say:S_say[6], cams:[{at:0,view:vLs,fly:0.8},{at:sc=>wt(sc,'Wasser')+0.2,view:vWater,fly:1.8}], swish:[sc=>wt(sc,'Tunnel')-0.3,sc=>wt(sc,'Johannesburg')], pops:[sc=>wt(sc,'Hammer'),sc=>wt(sc,'Wasser'),sc=>wt(sc,'Johannesburg')],
  under:[e=>{fill(e,'LSO',PK,0.5,4); fill(e,'ZAF',TE,0.25,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tw=wt(sc,'Wasser'), tt=wt(sc,'Tunnel'), tj=wt(sc,'Johannesburg');
   fx.ripple(e,KAT,A(u,tw,0.4),WA); tag(e,KAT,'Katse-Stausee',A(u,tw+0.3,0.3),0,60,'#fff',30); line(e,[KAT,[28.4,-28.6],[28.3,-27.6],[28.1,-26.9],JNB],WA,A(u,tt,1.6),9);
   pulse(e,JNB,t,A(u,tj,0.3),GO,10); tag(e,JNB,'Johannesburg',A(u,tj,0.3),0,-56,'#fff',34);
   fx.pop(ctx,'Der Hammer:',win(u,0.1,tw,0.15),u,0.1,600,GO,130); fx.pop(ctx,'Wasser-Export',win(u,tw,tj,0.15),u,tw,600,WA,120);
   chip(ctx,'≈ 60 % des Wassers im Raum Johannesburg',CYc,A(u,tj,0.25),'#0B1C2A','rgba(127,208,255,0.96)',40);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Johannesburg'))]},
 {say:S_say[7], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vAfr,fly:4.5}],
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
return {tag:'GEOFY · WARUM IST #10', scenes, wt};
}
