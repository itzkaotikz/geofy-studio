// Warum ist #15 – Grönland und Dänemark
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
const NB='#4D9BFF', GR='#7FCB6A', DKR='#F0626A', SWB='#5FA8FF';
const NUUK=[-51.72,64.18], KOP=[12.57,55.68], BERG=[5.32,60.39], WASH=[-77.04,38.9], STO=[18.07,59.33];
const vNA=VW(-27,66,85), vNO=VW(-22,65.5,80), vSk=VW(10,62,34), vUS=VW(-52,60,92), vTri=VW(-32,60.5,104), vGr=VW(-42,69.5,72); const vG=vNA; const CYc=1180;
const arc=(a,b,h=8,n=24)=>d3.range(n+1).map(i=>{const f=i/n; return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f+Math.sin(f*Math.PI)*h];});
const SEA=[BERG,[0,61],[-10,60.5],[-22,59.5],[-34,58.6],[-44,58.6],[-50,60.2],[-53,62.5],NUUK];
function pathPt(e,pts,f){const q=pts.map(p=>P(e,p)); const L0=[0]; for(let i=1;i<q.length;i++) L0.push(L0[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1])); const d=clamp(f)*L0[L0.length-1]; let i=1; while(i<L0.length-1&&L0[i]<d) i++; const r=(d-L0[i-1])/Math.max(1,L0[i]-L0[i-1]); return [lerp(q[i-1][0],q[i][0],r),lerp(q[i-1][1],q[i][1],r),Math.atan2(q[i][1]-q[i-1][1],q[i][0]-q[i-1][0])];}
// Flächentreuer Vergleich: Grönland, Dänemark im selben Maßstab
function sizePanel(ctx,a,k,pop){if(a<=0) return; const x=130,y=690,w=820,h=620; ctx.save(); ctx.globalAlpha=a; rr(ctx,x,y,w,h,32); ctx.fillStyle='rgba(6,20,40,0.95)'; ctx.fill(); ctx.clip();
 const g=F('GRL'), d=F('DNK'); const pr=d3.geoAzimuthalEqualArea().rotate([42,-72]).fitExtent([[x+60,y+30],[x+470,y+h-30]],g); const pa=d3.geoPath(pr,ctx); ctx.beginPath(); pa(g); ctx.fillStyle='#EAF6FF'; ctx.fill(); ctx.strokeStyle=GO; ctx.lineWidth=4; ctx.stroke();
 const pd=d3.geoAzimuthalEqualArea().rotate([-10.5,-56]).scale(pr.scale()).translate([x+640,y+250]); const pb=d3.geoPath(pd,ctx); ctx.beginPath(); pb(d); ctx.fillStyle=DKR; ctx.fill();
 ctx.font=`800 38px ${FD}`; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.fillText('Dänemark',x+640,y+345); ctx.fillStyle='#0B1C2A'; ctx.fillText('Grönland',x+262,y+290);
 if(k>0){ctx.globalAlpha=a*0.9; const b=pa.bounds(g); let n=0; const N=Math.floor(50*k); for(let r=0;r<10&&n<N;r++) for(let c=0;c<5&&n<N;c++,n++){ctx.fillStyle=DKR; rr(ctx,x+520+c*52,y+385+r*20,46,15,4); ctx.fill();}}
 ctx.restore();}
function check(ctx,txt,y,a){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.translate((1-a)*-40,0); rr(ctx,150,y,780,116,28); ctx.fillStyle='rgba(6,20,40,0.94)'; ctx.fill(); ctx.beginPath(); ctx.arc(222,y+58,32,0,7); ctx.fillStyle=GR; ctx.fill(); ctx.strokeStyle='#0B1C2A'; ctx.lineWidth=9; ctx.lineCap='round'; ctx.lineJoin='round'; ctx.beginPath(); ctx.moveTo(207,y+59); ctx.lineTo(218,y+71); ctx.lineTo(238,y+46); ctx.stroke(); ctx.font=`800 44px ${FD}`; ctx.fillStyle='#fff'; ctx.textAlign='left'; ctx.fillText(txt,280,y+74); ctx.restore();}
function price(ctx,x,y,a){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.translate(x,y); ctx.rotate(-0.06); rr(ctx,-245,-75,490,150,26); ctx.fillStyle=GO; ctx.fill(); ctx.fillStyle='#0B1C2A'; ctx.beginPath(); ctx.arc(-205,0,13,0,7); ctx.fill(); ctx.textAlign='center'; ctx.font=`800 56px ${FD}`; ctx.fillText('100 Mio. $',18,-2); ctx.font=`800 38px ${FD}`; ctx.fillText('in Gold',18,46); ctx.restore();}
const scenes=[
 {head:'Grönland & Dänemark', headInstant:true, say:S_say[0], cams:[{at:0,view:vGr},{at:0.6,view:vNA,fly:3}], pops:[sc=>wt(sc,'Dänemark'),sc=>wt(sc,'Nordamerika')],
  under:[e=>{const {u,sc}=e; fill(e,'GRL',GO,0.8,3); fill(e,'DNK',DKR,A(u,wt(sc,'Dänemark')-0.3,0.3),3); const n=win(u,wt(sc,'geografisch')-0.2,99,0.4); ['CAN','USA'].forEach(k=>fill(e,k,NB,n*0.45,1.5));}],
  over:[e=>{const {u,sc,ctx,t}=e; const td=wt(sc,'Dänemark'), tb=wt(sc,'Dabei'), tn=wt(sc,'Nordamerika'), tw=wt(sc,'Wie kam'); line(e,arc(KOP,NUUK),GO,A(u,td-0.2,1.0),8,[16,10]); pulse(e,KOP,t,A(u,td-0.2,0.3),DKR,10); tag(e,KOP,'Dänemark',A(u,td,0.3),-190,50,'#fff',36); tag(e,[-42,71],'Grönland',win(u,0.8,td-0.5,0.3),-90,0,'#fff',42);
   fx.pop(ctx,'größte Insel der Welt',win(u,0.05,td-0.4,0.15),u,0.05,600,'#fff',92); fx.pop(ctx,'gehört zu Dänemark',win(u,td-0.3,tb-0.05,0.15),u,td-0.3,600,'#fff',100); fx.pop(ctx,'liegt in Nordamerika',win(u,tn-0.5,tw-0.05,0.15),u,tn-0.5,600,'#fff',94); fx.pop(ctx,'Warum?',A(u,tw,0.15),u,tw,600,'#fff',150);}]},
 {head:'Riesig und fast leer', say:S_say[1], cams:[{at:0,view:vNA,fly:0.6},{at:0.2,view:vGr,fly:3}], swish:[0.2], pops:[sc=>wt(sc,'50-mal'),sc=>wt(sc,'57.000'),sc=>wt(sc,'Inuit')],
  under:[e=>fill(e,'GRL',GO,0.5,3)],
  over:[e=>{const {u,sc,ctx}=e; const t5=wt(sc,'50-mal'), tr=wt(sc,'Trotzdem'), t7=wt(sc,'57.000'), ti=wt(sc,'die meisten'); sizePanel(ctx,win(u,0.1,tr+0.1,0.3),clamp((u-t5+0.2)/1.4));
   fx.pop(ctx,'rund 50-mal größer',win(u,t5-0.2,tr,0.15),u,t5-0.2,600,'#fff',100); fx.counter(ctx,0,57,win(u,t7-0.4,ti-0.1,0.2),u,t7-0.4,600,150,'.000'); chip(ctx,'Menschen in ganz Grönland',CYc,A(u,t7,0.25)); fx.pop(ctx,'die meisten: Inuit',A(u,ti,0.15),u,ti,600,'#fff',110);}]},
 {head:'Hans Egede', say:S_say[2], cams:[{at:0,view:vGr,fly:0.6},{at:0.2,view:vNO,fly:2}], swish:[0.2], pops:[sc=>wt(sc,'1721'),sc=>wt(sc,'König'),sc=>wt(sc,'Kolonie')],
  under:[e=>{const {u,sc}=e; const tn=wt(sc,'Norwegen'), tk=wt(sc,'Kolonie'); ['NOR','DNK'].forEach(k=>fill(e,k,DKR,0.35+0.55*A(u,tn-0.1,0.4),3)); fill(e,'GRL',u>tk-0.2?DKR:GO,u>tk-0.2?0.4+0.4*A(u,tk-0.2,0.4):0.4,3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t1=wt(sc,'1721'), te=wt(sc,'Hans'), tn=wt(sc,'Norwegen'), tk=wt(sc,'König'), tg=wt(sc,'Und Grönland'), tc=wt(sc,'Kolonie'); const k=ease(clamp((u-0.7)/(tn+0.6))); line(e,SEA,'rgba(255,255,255,0.65)',1,5,[12,12]); const p=pathPt(e,SEA,k); fx.ship(ctx,p[0],p[1],p[2],2.2,'#fff',A(u,0.4,0.3)); pulse(e,NUUK,t,A(u,tn-0.6,0.3),GO,11); tag(e,NUUK,'heute Nuuk',win(u,tn-0.4,tg,0.3),-260,0,'#fff',34);
   fx.pop(ctx,'1721',win(u,Math.max(0.05,t1-0.2),te,0.15),u,Math.max(0.05,t1-0.2),600,'#fff',170); fx.pop(ctx,'Hans Egede',win(u,te,tn-0.1,0.15),u,te,600,'#fff',130); fx.pop(ctx,'zwei Länder, ein König',win(u,tn+0.6,tg-0.1,0.15),u,tn+0.6,600,'#fff',86); fx.stamp(ctx,'KOLONIE',A(u,tc-0.1,0.2),u,tc-0.1,1180,'#FF8A90');}]},
 {head:'Die Trennung', say:S_say[3], cams:[{at:0,view:vNO,fly:0.6},{at:0.1,view:vSk,fly:2},{at:sc=>wt(sc,'doch')-0.4,view:vNA,fly:2}], swish:[0.1,sc=>wt(sc,'doch')-0.4], pops:[sc=>wt(sc,'1814'),sc=>wt(sc,'Schweden'),sc=>wt(sc,'blieb')],
  under:[e=>{const {u,sc}=e; const ts=wt(sc,'Norwegen ging'); fill(e,'DNK',DKR,0.9,3); fill(e,'GRL',DKR,0.75,3); fill(e,'SWE',SWB,A(u,ts,0.4)*0.8,3); fill(e,'NOR',u>ts+0.5?SWB:DKR,0.8,3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t8=wt(sc,'1814'), tn=wt(sc,'Norwegen ging'), ts=wt(sc,'Schweden'), td=wt(sc,'doch'), tb=wt(sc,'blieb'); const v=u<td-0.2; if(v){tag(e,[9,61.5],'Norwegen',1,-90,0,'#fff',38); tag(e,[15.5,60.5],'Schweden',A(u,tn,0.3),-40,0,'#fff',38); tag(e,[9.5,56],'Dänemark',1,-90,20,'#fff',38);}
   fx.pop(ctx,'1814',win(u,Math.max(0.05,t8-0.2),tn-0.1,0.15),u,Math.max(0.05,t8-0.2),600,'#fff',170); fx.pop(ctx,'Norwegen → Schweden',win(u,ts-0.4,td-0.1,0.15),u,ts-0.4,600,SWB,88); line(e,arc(KOP,NUUK),DKR,A(u,tb-0.5,0.8),9); pulse(e,KOP,t,A(u,td+0.3,0.3),DKR,10); fx.pop(ctx,'Grönland bleibt dänisch',A(u,tb-0.2,0.15),u,tb-0.2,600,'#fff',84);}]},
 {head:'Das Kaufangebot', say:S_say[4], cams:[{at:0,view:vNA,fly:0.6},{at:0.1,view:vUS,fly:2}], swish:[0.1], pops:[sc=>wt(sc,'1946'),sc=>wt(sc,'100'),sc=>wt(sc,'lehnte')],
  under:[e=>{fill(e,'USA',NB,A(e.u,0.4,0.4)*0.8,2.5); fill(e,'GRL',GO,0.6,3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t9=wt(sc,'1946'), t1=wt(sc,'100'), tl=wt(sc,'Dänemark'), ta=wt(sc,'lehnte'); pulse(e,WASH,t,A(u,0.6,0.3),NB,11); tag(e,WASH,'USA',win(u,0.8,ta-0.3,0.25),30,10,'#fff',42); line(e,arc(WASH,[-46,65],3),'#fff',win(u,t9+0.8,ta,0.8),9,[16,10]);
   fx.pop(ctx,'1946',win(u,Math.max(0.05,t9-0.2),t1-0.3,0.15),u,Math.max(0.05,t9-0.2),600,'#fff',170); price(ctx,540,830,win(u,t1-0.2,ta-0.1,0.2)); fx.pop(ctx,'Angebot der USA',win(u,t1-0.2,ta-0.1,0.15),u,t1-0.2,600,'#fff',110); fx.stamp(ctx,'ABGELEHNT',A(u,ta-0.05,0.2),u,ta-0.05,1180,'#FF6A6F');}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'100')-0.2)]},
 {head:'Selbstverwaltung', say:S_say[5], cams:[{at:0,view:vUS,fly:0.6},{at:0.2,view:vGr,fly:2.4}], swish:[0.2], pops:[sc=>wt(sc,'selbst'),sc=>wt(sc,'2009'),sc=>wt(sc,'Volksabstimmung')],
  under:[e=>fill(e,'GRL',GR,0.65,3)],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'weitgehend'), t9=wt(sc,'2009'), tu=wt(sc,'unabhängig'), tv=wt(sc,'Volksabstimmung'), tz=wt(sc,'Zustimmung'); pulse(e,NUUK,t,win(u,0.6,tv-0.3,0.3),GO,11); tag(e,NUUK,'Nuuk',win(u,0.8,tv-0.3,0.3),30,0,'#fff',38);
   fx.pop(ctx,'regiert sich selbst',win(u,ts-0.2,t9-0.3,0.15),u,ts-0.2,600,'#fff',110); fx.pop(ctx,'seit 2009',win(u,t9-0.2,tu-0.2,0.15),u,t9-0.2,600,'#fff',150); fx.pop(ctx,'Unabhängigkeit möglich',A(u,tu-0.1,0.15),u,tu-0.1,600,'#fff',84); check(ctx,'Volksabstimmung',760,A(u,tv-0.2,0.3)); check(ctx,'Dänisches Parlament',900,A(u,tz-0.1,0.3));}]},
 {head:'Und heute?', say:S_say[6], cams:[{at:0,view:vGr,fly:0.6},{at:0.1,view:vTri,fly:2.2}], swish:[0.1], pops:[sc=>wt(sc,'2026'),sc=>wt(sc,'Sicherheitsabkommen'),sc=>wt(sc,'gehört')],
  under:[e=>{const {u,sc}=e; const tg=wt(sc,'Und Grönland'); fill(e,'USA',NB,0.55,2); fill(e,'DNK',DKR,0.9,3); fill(e,'GRL',u>tg?DKR:GO,0.65,3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t6=wt(sc,'2026'), ta=wt(sc,'Am Ende'), ts=wt(sc,'Sicherheitsabkommen'), tg=wt(sc,'Und Grönland'), tw=wt(sc,'weiter'); [[WASH,'Washington',NB,-20,62],[KOP,'Kopenhagen',DKR,-230,74],[NUUK,'Nuuk',GO,-140,0]].forEach(([p,n,c,dx,dy],i)=>{const a=A(u,0.6+i*0.25,0.3); pulse(e,p,t,a,c,11); tag(e,p,n,a,dx,dy,'#fff',36);});
   const b=win(u,ta+0.3,tg,0.9); line(e,[WASH,NUUK],GR,b,8); line(e,[NUUK,KOP],u>tg?DKR:GR,u>tg?1:b,8); line(e,[WASH,KOP],GR,b,8);
   fx.pop(ctx,'2026: neuer Streit',win(u,Math.max(0.05,t6-0.2),ta-0.1,0.15),u,Math.max(0.05,t6-0.2),600,'#fff',110); fx.pop(ctx,'Sicherheitsabkommen',win(u,ts-0.6,tg-0.05,0.15),u,ts-0.6,600,'#fff',90); fx.pop(ctx,'weiter bei Dänemark',A(u,tw-0.4,0.15),u,tw-0.4,600,'#fff',96);}]},
 {say:S_say[7], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vNA,fly:4.5}],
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
return {tag:'GEOFY · WARUM IST #15', scenes, wt};
}
