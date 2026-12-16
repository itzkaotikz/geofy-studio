// Wow #13 – Troja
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
const CY2_='#7FD0FF', NB='#4D9BFF', GR='#7FCB6A';
const TRO=[26.239,39.957], CAN=[26.41,40.15], COAST=[26.19,40.0], BER=[13.4,52.5], MOS=[37.6,55.75];
const vTR=VW(29.5,39.5,16), vDar=VW(26.35,40.05,2.0), vTro=VW(26.24,39.98,1.6), vRoute=VW(27,50,50); const vG=vTR; const CYc=1180;
function layers(ctx,a,u,t0,hl){if(a<=0) return; const x=200,y=640,w=680,h=620,n=9,lh=(h-80)/n; ctx.save(); ctx.globalAlpha=a; rr(ctx,x-40,y-20,w+80,h+40,30); ctx.fillStyle='rgba(6,20,40,0.92)'; ctx.fill();
 const R=['I','II','III','IV','V','VI','VII','VIII','IX'];
 for(let i=0;i<n;i++){const k=eout(clamp((u-t0-i*0.18)/0.35)); if(k<=0) continue; const yy=y+h-40-(i+1)*lh; ctx.save(); ctx.globalAlpha=a*k; ctx.translate(0,(1-k)*-40);
  let col=`rgba(${200-i*8},${160-i*6},${110-i*4},0.9)`; if(hl&&hl.II&&i===1) col=GO; if(hl&&hl.VI&&(i===5||i===6)) col=NB;
  rr(ctx,x,yy+4,w,lh-8,10); ctx.fillStyle=col; ctx.fill(); ctx.fillStyle='#0B1C2A'; ctx.font=`800 34px ${FD}`; ctx.textAlign='left'; ctx.fillText('Troja '+R[i],x+24,yy+lh/2+12); ctx.restore();}
 if(hl&&hl.arrow>0){const y2=y+h-40-2*lh+lh/2, y6=y+h-40-6.5*lh; arrow(ctx,x+w-60,y2,x+w-60,y6,hl.arrow,'#fff',10); ctx.globalAlpha=a*Math.min(1,hl.arrow*2); ctx.fillStyle='#fff'; ctx.font=`800 30px ${FD}`; ctx.textAlign='right'; ctx.fillText('Schatz',x+w-90,y2+10); ctx.fillText('Zeit des Priamos',x+w-90,y6+10);}
 ctx.restore();}
const scenes=[
 {head:'Troja', headInstant:true, say:S_say[0], cams:[{at:0,view:vTR},{at:sc=>wt(sc,'Türkei')-0.3,view:vDar,fly:2.0}], swish:[sc=>wt(sc,'Türkei')-0.3], pops:[sc=>wt(sc,'Sage'),sc=>wt(sc,'wirklich')],
  under:[e=>{const {u,sc}=e; fill(e,'TUR','#ffffff',A(u,wt(sc,'Türkei')-0.4,0.4)*0.35,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'Sage'), tw=wt(sc,'wirklich'), tt=wt(sc,'Türkei'); pulse(e,TRO,t,A(u,0.2,0.3),GO,10);
   fx.pop(ctx,'nur eine Sage?',win(u,ts-0.3,tw-0.2,0.15),u,ts-0.3,600,'#fff',120); fx.stamp(ctx,'ECHT',win(u,tw,tt+1,0.2),u,tw,600,GR);
   tag(e,TRO,'Troja',A(u,tt+1.2,0.3),0,-56,'#fff',40);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'wirklich'))]},
 {head:'Hügel von Hisarlık', say:S_say[1], cams:[{at:0,view:vDar,fly:0.6},{at:sc=>wt(sc,'Früher')-0.4,view:vTro,fly:1.8}], swish:[sc=>wt(sc,'Früher')-0.4], pops:[sc=>wt(sc,'1870'),sc=>wt(sc,'fünf')],
  under:[e=>{fill(e,'TUR','#ffffff',0.2,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tc=wt(sc,'Çanakkale'), td=wt(sc,'Dardanellen'), ts=wt(sc,'Schliemann'), t8=wt(sc,'1870'), tf=wt(sc,'Früher'), t5=wt(sc,'fünf');
   pulse(e,TRO,t,1,GO,10); tag(e,TRO,'Troja',1,-110,0,'#fff',40); pulse(e,CAN,t,A(u,tc,0.3),'#fff',8); tag(e,CAN,'Çanakkale',A(u,tc,0.3),110,0,'#fff',34); tag(e,[26.55,40.3],'Dardanellen',win(u,td,tf,0.3),0,0,CY2_,36);
   chip(ctx,'Heinrich Schliemann',CYc,win(u,ts-0.2,tf,0.25)); fx.pop(ctx,'1870',win(u,t8-0.3,tf,0.15),u,t8-0.3,600,'#fff',170);
   line(e,[TRO,COAST],CY2_,A(u,t5-0.6,0.8),8,[14,9]); fx.counter(ctx,0,5,A(u,t5-0.3,0.2),u,t5-0.3,600,150,' km'); chip(ctx,'bis zum Meer heute',CYc,A(u,t5,0.25)); }]},
 {head:'Neun Städte', say:S_say[2], cams:[{at:0,view:vTro,fly:0.6}], pops:[sc=>wt(sc,'neun'),sc=>wt(sc,'Jahrtausende')],
  under:[e=>{fill(e,'TUR','#ffffff',0.2,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tn=wt(sc,'neun'), tr=wt(sc,'Ruinen'), tj=wt(sc,'Jahrtausende'); pulse(e,TRO,t,1,GO,10);
   fx.pop(ctx,'nicht eine Stadt …',win(u,0.1,tn-0.2,0.15),u,0.1,600,'#fff',110); fx.pop(ctx,'… sondern neun',win(u,tn-0.2,tj,0.15),u,tn-0.2,600,GO,130);
   layers(ctx,A(u,tn-0.2,0.3),u,tn,null); fx.pop(ctx,'über Jahrtausende',A(u,tj,0.15),u,tj,600,'#fff',110);}]},
 {head:'Der Goldschatz', say:S_say[3], cams:[{at:0,view:vTro,fly:0.6}], pops:[sc=>wt(sc,'1873'),sc=>wt(sc,'Priamos')],
  under:[e=>{fill(e,'TUR','#ffffff',0.2,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t3=wt(sc,'1873'), tg=wt(sc,'Goldschatz'), tp=wt(sc,'Priamos'), ti=wt(sc,'Ilias'); pulse(e,TRO,t,1,GO,12);
   fx.pop(ctx,'1873',win(u,t3-0.3,tg,0.15),u,t3-0.3,600,'#fff',170); fx.pop(ctx,'Goldschatz',win(u,tg-0.1,tp-0.3,0.15),u,tg-0.1,600,GO,150);
   fx.pop(ctx,'„Schatz des Priamos“',A(u,tp-0.2,0.15),u,tp-0.2,600,GO,96); chip(ctx,'König aus Homers Ilias',CYc,A(u,ti-0.3,0.25));}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Goldschatz'))]},
 {head:'Der Haken', say:S_say[4], cams:[{at:0,view:vTro,fly:0.6}], pops:[sc=>wt(sc,'Haken'),sc=>wt(sc,'1.000'),sc=>wt(sc,'tief')],
  under:[e=>{fill(e,'TUR','#ffffff',0.2,2);}],
  over:[e=>{const {u,sc,ctx}=e; const th=wt(sc,'Haken'), t1=wt(sc,'1.000'), tt=wt(sc,'tief');
   fx.pop(ctx,'Der Haken',win(u,th-0.3,t1-0.3,0.15),u,th-0.3,600,GO,130); layers(ctx,A(u,t1-0.6,0.3),u,-9,{II:1,VI:u>t1,arrow:clamp((u-t1)/0.8)});
   fx.pop(ctx,'1.000 Jahre älter',win(u,t1-0.2,tt-0.2,0.15),u,t1-0.2,600,'#fff',110); fx.pop(ctx,'zu tief gegraben',A(u,tt-0.2,0.15),u,tt-0.2,600,RED,110);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Haken'))]},
 {head:'Die Reise des Schatzes', say:S_say[5], cams:[{at:0,view:vTro,fly:0.6},{at:0.2,view:vRoute,fly:2.2}], swish:[0.2], pops:[sc=>wt(sc,'heimlich'),sc=>wt(sc,'Berlin'),sc=>wt(sc,'Moskau')],
  under:[e=>{const {u,sc}=e; fill(e,'TUR','#ffffff',0.25,2); fill(e,'DEU',GO,A(u,wt(sc,'Berlin')-0.2,0.4)*0.45,2); fill(e,'RUS',RED,A(u,wt(sc,'Moskau')-0.2,0.4)*0.3,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const th=wt(sc,'heimlich'), tb=wt(sc,'Berlin'), t4=wt(sc,'1945'), tm=wt(sc,'Moskau');
   pulse(e,TRO,t,1,GO,10); tag(e,TRO,'Troja',1,0,50,'#fff',34); fx.pop(ctx,'heimlich außer Landes',win(u,th-0.2,tb-0.3,0.15),u,th-0.2,600,'#fff',90);
   line(e,[TRO,[20,46],BER],GO,A(u,tb-0.6,1.0),9,[16,10]); pulse(e,BER,t,A(u,tb,0.3),GO,10); tag(e,BER,'Berlin',A(u,tb,0.3),0,-50,'#fff',36);
   line(e,[BER,[26,55],MOS],RED,A(u,t4-0.2,1.0),9,[16,10]); pulse(e,MOS,t,A(u,tm,0.3),RED,10); tag(e,MOS,'Moskau',A(u,tm,0.3),0,-50,'#fff',36);
   fx.pop(ctx,'1945 → Moskau',A(u,t4-0.1,0.15),u,t4-0.1,600,'#fff',120);}]},
 {say:S_say[6], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vTR,fly:4.5}],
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
return {tag:'GEOFY · WOW #13', scenes, wt};
}
