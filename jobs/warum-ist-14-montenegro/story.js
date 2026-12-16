// Warum ist #14 – Montenegro: Euro ohne EU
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
const CY2_='#7FD0FF', EUB='#3D6BFF';
const EZ=['AUT','BEL','HRV','CYP','EST','FIN','FRA','DEU','GRC','IRL','ITA','LVA','LTU','LUX','MLT','NLD','PRT','SVK','SVN','ESP','BGR'], EUX=['CZE','DNK','HUN','POL','ROU','SWE'];
const YU=['SVN','HRV','BIH','SRB','MNE','MKD','KOS'], YUC=['#7FD0FF','#FFE066','#7FCB6A','#FF7A3D','#FF4FA3','#C9A7FF','#E8CF96'];
const POD=[19.26,42.44], FFM=[8.68,50.11], ADR=[17.6,42.1];
const vEur=VW(14,48,32), vMNE=VW(19.3,42.75,4.2), vBal=VW(19.5,43.6,11), vMid=VW(14,46.5,18); const vG=vBal; const CYc=1180;
function curve(ctx,a,u,t0){if(a<=0) return; const x=140,y=820,w=800,h=380; const k=eout(clamp((u-t0)/1.6)); ctx.save(); ctx.globalAlpha=a; rr(ctx,x,y,w,h,30); ctx.fillStyle='rgba(6,20,40,0.9)'; ctx.fill();
 ctx.fillStyle='#fff'; ctx.font=`800 34px ${FD}`; ctx.fillText('Wert des Dinars',x+36,y+56); ctx.strokeStyle='rgba(255,255,255,0.2)'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(x+40,y+h-40); ctx.lineTo(x+w-40,y+h-40); ctx.stroke();
 const N=40; ctx.strokeStyle=RED; ctx.lineWidth=9; ctx.lineCap='round'; ctx.beginPath(); for(let i=0;i<=N*k;i++){const f=i/N; const yy=y+100+(h-150)*(1-Math.exp(-f*f*6)*(1+0.05*Math.sin(i*1.7))); const xx=x+40+(w-80)*f; i?ctx.lineTo(xx,Math.min(yy,y+h-44)):ctx.moveTo(xx,yy);} ctx.stroke(); ctx.restore();}
const scenes=[
 {head:'Euro ohne EU', headInstant:true, say:S_say[0], cams:[{at:0,view:vEur},{at:sc=>wt(sc,'EU')-0.2,view:vMid,fly:2.0}], swish:[sc=>wt(sc,'EU')-0.2], pops:[sc=>wt(sc,'Euro'),sc=>wt(sc,'gefragt')],
  under:[e=>{const {u,sc}=e; const te=wt(sc,'Euro'); EZ.forEach(k=>fill(e,k,GO,A(u,te-0.3,0.5)*0.55,1.5)); EUX.forEach(k=>fill(e,k,EUB,A(u,te-0.3,0.5)*0.45,1.5)); fill(e,'MNE',PK,A(u,0.2,0.4),3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const te=wt(sc,'Euro'), tu=wt(sc,'EU'), tg=wt(sc,'gefragt'); pulse(e,POD,t,A(u,0.2,0.3),PK);
   fx.pop(ctx,'€ Euro',win(u,te-0.2,tu-0.2,0.15),u,te-0.2,600,GO,150); fx.pop(ctx,'aber nicht in der EU',win(u,tu-0.2,tg-0.2,0.15),u,tu-0.2,600,'#fff',96);
   const q=P(e,POD); if(q) fx.xmark(ctx,q[0]+70,q[1]-70,A(u,tu,0.25),1.2); fx.stamp(ctx,'NIEMAND GEFRAGT',A(u,tg,0.2),u,tg,600,RED);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'gefragt'))]},
 {head:'Montenegro', say:S_say[1], cams:[{at:0,view:vMid,fly:0.6},{at:0.2,view:vMNE,fly:2.2}], swish:[0.2], pops:[sc=>wt(sc,'620.000'),sc=>wt(sc,'2002')],
  under:[e=>fill(e,'MNE',PK,0.75,3)],
  over:[e=>{const {u,sc,ctx,t}=e; const tm=wt(sc,'Montenegro'), ta=wt(sc,'Adria'), t6=wt(sc,'620.000'), t2=wt(sc,'2002');
   tag(e,[19.25,42.85],'Montenegro',A(u,tm+1.2,0.3),0,0,'#fff',40); tag(e,ADR,'Adria',A(u,ta,0.3),0,0,CY2_,38); pulse(e,POD,t,A(u,ta,0.3),'#fff',8); tag(e,POD,'Podgorica',A(u,ta+0.3,0.3),0,44,'#fff',28);
   fx.counter(ctx,0,620,win(u,t6-0.3,t2-0.2,0.2),u,t6-0.3,600,140,'.000'); chip(ctx,'Einwohner',CYc,win(u,t6,t2-0.2,0.25));
   fx.pop(ctx,'seit 2002: Euro',A(u,t2,0.15),u,t2,600,GO,110);}]},
 {head:'Jugoslawien zerfällt', say:S_say[2], cams:[{at:0,view:vMNE,fly:0.6},{at:0.2,view:vBal,fly:2.0}], swish:[0.2], pops:[sc=>wt(sc,'zerfiel'),sc=>wt(sc,'rasant')],
  under:[e=>{const {u,sc}=e; const tz=wt(sc,'zerfiel'); YU.forEach((k,i)=>{const b=A(u,tz-0.2+i*0.12,0.4); fill(e,k,b>0?YUC[i]:'#ffffff',0.3+0.35*b,b>0?3:1.5);});}],
  over:[e=>{const {u,sc,ctx}=e; const tj=wt(sc,'Jugoslawien'), tz=wt(sc,'zerfiel'), td=wt(sc,'Dinar'), tr=wt(sc,'rasant');
   fx.pop(ctx,'Jugoslawien',win(u,tj-0.4,tz,0.15),u,tj-0.4,600,'#fff',120); fx.pop(ctx,'zerfällt',win(u,tz,td-0.3,0.15),u,tz,600,PK,140);
   curve(ctx,win(u,td-0.3,9,0.3),u,td-0.1); fx.pop(ctx,'Dinar verliert an Wert',A(u,tr,0.15),u,tr,600,RED,90);}]},
 {head:'Die Deutsche Mark', say:S_say[3], cams:[{at:0,view:vBal,fly:0.6},{at:sc=>wt(sc,'Deutschen')-0.6,view:vMid,fly:2.0}], swish:[sc=>wt(sc,'Deutschen')-0.6], pops:[sc=>wt(sc,'1999'),sc=>wt(sc,'Mark'),sc=>wt(sc,'2001')],
  under:[e=>{const {u,sc}=e; fill(e,'MNE',PK,0.7,3); fill(e,'DEU','#ffffff',A(u,wt(sc,'Deutschen')-0.3,0.4)*0.6,3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t9=wt(sc,'1999'), tv=wt(sc,'vertrauten'), tm=wt(sc,'Deutschen'), t1=wt(sc,'2001');
   fx.pop(ctx,'1999',win(u,t9-0.3,tv,0.15),u,t9-0.3,600,'#fff',170); fx.pop(ctx,'eine Währung mit Vertrauen',win(u,tv-0.1,tm-0.2,0.15),u,tv-0.1,600,'#fff',80);
   line(e,[FFM,[14,47],POD],GO,A(u,tm,1.2),9,[16,10]); pulse(e,POD,t,A(u,tm+1,0.3),PK);
   fx.pop(ctx,'Deutsche Mark',win(u,tm,t1-0.2,0.15),u,tm,600,GO,130); chip(ctx,'2001: einziges Zahlungsmittel',CYc,A(u,t1,0.25)); fx.pop(ctx,'nur noch Mark',A(u,t1,0.15),u,t1,600,GO,120);}]},
 {head:'Der Haken', say:S_say[4], cams:[{at:0,view:vMid,fly:0.6}], pops:[sc=>wt(sc,'Haken'),sc=>wt(sc,'Euro'),sc=>wt(sc,'Vertrag')],
  under:[e=>{const {u,sc}=e; fill(e,'MNE',PK,0.7,3); fill(e,'DEU','#ffffff',0.5,3); EZ.forEach(k=>fill(e,k,GO,A(u,wt(sc,'2002'),0.5)*0.45,1.5));}],
  over:[e=>{const {u,sc,ctx}=e; const th=wt(sc,'Haken'), t2=wt(sc,'2002'), ta=wt(sc,'ab.'), te=wt(sc,'Euro'), tv=wt(sc,'Vertrag');
   fx.pop(ctx,'Der Haken',win(u,th-0.3,t2-0.2,0.15),u,th-0.3,600,GO,130); fx.pop(ctx,'2002: Mark weg',win(u,t2-0.2,te-0.3,0.15),u,t2-0.2,600,'#fff',110);
   const q=P(e,[10.4,51.1]); if(q) fx.xmark(ctx,q[0],q[1],A(u,ta-0.2,0.25),1.4); line(e,[FFM,[14,47],POD],GO,A(u,te-0.4,1.0),9,[16,10]);
   fx.pop(ctx,'€ Euro',win(u,te-0.2,tv-0.2,0.15),u,te-0.2,600,GO,150); fx.stamp(ctx,'OHNE VERTRAG',A(u,tv,0.2),u,tv,600,RED);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Haken'))]},
 {head:'Ohne Mitsprache', say:S_say[5], cams:[{at:0,view:vMid,fly:0.6},{at:sc=>wt(sc,'Zentralbank')-0.6,view:VW(13.5,46.5,15),fly:1.6}], pops:[sc=>wt(sc,'druckt'),sc=>wt(sc,'Zentralbank'),sc=>wt(sc,'ohne Montenegro')],
  under:[e=>{fill(e,'MNE',PK,0.7,3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const td=wt(sc,'druckt'), tz=wt(sc,'Zentralbank'), to=wt(sc,'ohne Montenegro');
   fx.pop(ctx,'kein eigenes Geld',win(u,td-0.2,tz-0.4,0.15),u,td-0.2,600,'#fff',110); const q=P(e,POD); if(q) fx.xmark(ctx,q[0]+60,q[1]-60,win(u,td,tz-0.4,0.25),1.2);
   pulse(e,FFM,t,A(u,tz-0.3,0.3),GO); tag(e,FFM,'EZB, Frankfurt',A(u,tz-0.2,0.3),0,56,'#fff',36); fx.pop(ctx,'Die EZB entscheidet',win(u,tz-0.2,to-0.2,0.15),u,tz-0.2,600,GO,100);
   line(e,[FFM,[14,47],POD],GO,A(u,tz+0.4,1.0),9,[16,10]); fx.pop(ctx,'ohne Mitsprache',A(u,to,0.15),u,to,600,RED,120);}]},
 {head:'Ziel: EU', say:S_say[6], cams:[{at:0,view:vMid,fly:0.6},{at:0.2,view:vBal,fly:2.0}], swish:[0.2], pops:[sc=>wt(sc,'Kosovo'),sc=>wt(sc,'2028')],
  under:[e=>{const {u,sc}=e; fill(e,'MNE',PK,0.7,3); fill(e,'KOS',CY2_,A(u,wt(sc,'Kosovo')-0.2,0.4)*0.75,3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tk=wt(sc,'Kosovo'), tm=wt(sc,'Mitglied'), t8=wt(sc,'2028');
   tag(e,[20.9,42.6],'Kosovo',A(u,tk,0.3),0,0,'#fff',38); tag(e,[19.25,42.85],'Montenegro',A(u,tk+0.3,0.3),-40,30,'#fff',34); fx.pop(ctx,'auch hier: Euro',win(u,tk,tm-0.3,0.15),u,tk,600,GO,110);
   chip(ctx,'Montenegro will in die EU',CYc,A(u,tm-0.2,0.25),'#fff','rgba(61,107,255,0.96)'); fx.pop(ctx,'Ziel: 2028',A(u,t8,0.15),u,t8,600,'#fff',140);}]},
 {say:S_say[7], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vMid,fly:4.5}],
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
return {tag:'GEOFY · WARUM IST #14', scenes, wt};
}
