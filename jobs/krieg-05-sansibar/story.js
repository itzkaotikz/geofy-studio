// Krieg auf der Karte #5 – Sansibar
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
const ZAN=[39.3,-6.1], PAL=[39.19,-6.16], HEL=[7.88,54.18];
const vWide=VW(32,0,40), vEA=VW(38,-5,16), vZnz=VW(39.35,-6.25,2.4), vRoute=VW(24,25,72); const vG=vEA; const CYc=1180;
const SHIPS=[[39.02,-6.02],[39.10,-6.10],[39.165,-6.155]];
function plane0(ctx,x,y,a){ctx.save(); ctx.globalAlpha=a; ctx.translate(x,y); ctx.scale(1.6,1.6); ctx.fillStyle='#d9dde3'; ctx.strokeStyle='rgba(5,14,24,0.85)'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-34,-6); ctx.lineTo(26,-6); ctx.lineTo(38,0); ctx.lineTo(26,8); ctx.lineTo(-30,8); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillRect(-12,-18,16,12); ctx.fillStyle='#555'; ctx.fillRect(-6,-28,6,10); ctx.restore();}
const scenes=[
 {head:'Der kürzeste Krieg', headInstant:true, say:S_say[0], cams:[{at:0,view:vWide},{at:0.3,view:vEA,fly:2.6}], swish:[0.3], pops:[sc=>wt(sc,'Stunde'),sc=>wt(sc,'38')],
  under:[e=>{fill(e,'ZNZ',GO,A(e.u,0.4,0.5)*0.8,2.5);}],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'Stunde'), t3=wt(sc,'38'); pulse(e,ZAN,t,A(u,0.3,0.3),GO,10);
   fx.pop(ctx,'nicht mal 1 Stunde',win(u,0.2,t3-0.6,0.15),u,0.2,600,'#fff',110); fx.counter(ctx,0,38,A(u,t3-0.4,0.2),u,t3-0.4,600,170,' Min.');
   fx.stamp(ctx,'KÜRZESTER KRIEG',A(u,t3+0.5,0.2),u,t3+0.5,1180,RED);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'38'))]},
 {head:'Sansibar', say:S_say[1], cams:[{at:0,view:vEA,fly:0.6},{at:sc=>wt(sc,'Insel')-0.3,view:vZnz,fly:2.0},{at:sc=>wt(sc,'Tansania')-0.4,view:vEA,fly:1.6}], swish:[sc=>wt(sc,'Insel')-0.3,sc=>wt(sc,'Tansania')-0.4], pops:[sc=>wt(sc,'1896'),sc=>wt(sc,'Tansania')],
  under:[e=>{const {u,sc}=e; fill(e,'TZA',NB,A(u,wt(sc,'Tansania'),0.4)*0.5,2); fill(e,'ZNZ',GO,0.8,2.5);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t8=wt(sc,'1896'), ti=wt(sc,'Insel'), tt=wt(sc,'Tansania'), ts=wt(sc,'Schutz');
   fx.pop(ctx,'1896',win(u,t8-0.3,tt-0.3,0.15),u,t8-0.3,600,'#fff',170); tag(e,[39.35,-5.9],'Sansibar',A(u,ti+0.6,0.3),0,0,'#0B1C2A',44);
   tag(e,[35,-6.5],'Tansania',A(u,tt+0.2,0.3),0,0,'#fff',44); fx.pop(ctx,'heute: Tansania',win(u,tt,ts-0.3,0.15),u,tt,600,NB,110);
   chip(ctx,'damals: britisches Schutzgebiet',CYc,A(u,ts-0.3,0.25),'#fff','rgba(229,72,77,0.95)'); pulse(e,ZAN,t,A(u,tt+0.6,0.3),GO,9);}]},
 {head:'Helgoland gegen Sansibar', say:S_say[2], cams:[{at:0,view:vEA,fly:0.6},{at:0.2,view:vRoute,fly:2.4}], swish:[0.2], pops:[sc=>wt(sc,'1890'),sc=>wt(sc,'Helgoland')],
  under:[e=>{const {u,sc}=e; fill(e,'DEU','#ffffff',A(u,wt(sc,'Deutschland'),0.4)*0.45,2); fill(e,'GBR',RED,A(u,wt(sc,'Deutschland'),0.4)*0.35,2); fill(e,'TZA',NB,0.3,1.5);}],
  over:[e=>{const {u,sc,ctx,t}=e; const td=wt(sc,'Deutschland'), t9=wt(sc,'1890'), th=wt(sc,'Helgoland');
   pulse(e,ZAN,t,1,GO,10); tag(e,ZAN,'Sansibar',1,0,52,'#fff',36); fx.pop(ctx,'1890',win(u,t9-0.3,th-0.3,0.15),u,t9-0.3,1000,'#fff',170);
   line(e,[ZAN,[25,20],HEL],GO,A(u,t9,1.2),9,[16,10]); pulse(e,HEL,t,A(u,th-0.2,0.3),RED,10); tag(e,HEL,'Helgoland',A(u,th-0.2,0.3),-120,-20,'#fff',36);
   fx.pop(ctx,'⇄ Tausch',A(u,th,0.15),u,th,1000,GO,140);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Helgoland'))]},
 {head:'Ein neuer Sultan', say:S_say[3], cams:[{at:0,view:vRoute,fly:0.6},{at:0.1,view:vZnz,fly:2.4}], swish:[0.1], pops:[sc=>wt(sc,'starb'),sc=>wt(sc,'Zustimmung')],
  under:[e=>{fill(e,'ZNZ',GO,0.45,2.5);}],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'starb'), tp=wt(sc,'Palast'), tz=wt(sc,'Zustimmung');
   fx.pop(ctx,'August 1896',win(u,0.3,ts-0.1,0.15),u,0.3,600,'#fff',130); fx.pop(ctx,'der Sultan stirbt',win(u,ts-0.1,tp-0.3,0.15),u,ts-0.1,600,'#fff',110);
   pulse(e,PAL,t,A(u,tp-0.3,0.3),RED,10); tag(e,PAL,'Palast, Stone Town',A(u,tp-0.3,0.3),-170,0,'#fff',34);
   fx.pop(ctx,'neuer Sultan',win(u,tp,tz-0.2,0.15),u,tp,600,GO,130); fx.stamp(ctx,'OHNE ZUSTIMMUNG',A(u,tz-0.1,0.2),u,tz-0.1,600,RED);}]},
 {head:'Das Ultimatum', say:S_say[4], cams:[{at:0,view:vZnz,fly:0.6}], pops:[sc=>wt(sc,'Ultimatum'),sc=>wt(sc,'Feuer')],
  under:[e=>{fill(e,'ZNZ',GO,0.45,2.5);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tu=wt(sc,'Ultimatum'), tn=wt(sc,'neun'), tb=wt(sc,'blieb'), tk=wt(sc,'Kriegsschiffe'), tf=wt(sc,'Feuer');
   pulse(e,PAL,t,1,RED,10); fx.pop(ctx,'Ultimatum',win(u,tu-0.3,tn-0.2,0.15),u,tu-0.3,600,'#fff',140); fx.pop(ctx,'bis 9:00 Uhr',win(u,tn-0.2,tb-0.1,0.15),u,tn-0.2,600,GO,130);
   fx.pop(ctx,'Er bleibt.',win(u,tb-0.1,tk-0.3,0.15),u,tb-0.1,600,'#fff',130); const k=eout(clamp((u-tk+0.4)/1.6));
   if(k>0) [0,1,2].forEach(i=>{const p0=[38.85+i*0.02,-5.95-i*0.05], q=P(e,[p0[0]+(SHIPS[i][0]-p0[0])*k,p0[1]+(SHIPS[i][1]-p0[1])*k]); if(q) plane0(ctx,q[0],q[1],k);});
   fx.pop(ctx,'9:00 Feuer',A(u,tf-0.1,0.15),u,tf-0.1,600,RED,130);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Feuer'),'rgba(229,72,77,')]},
 {head:'Nach 38 Minuten', say:S_say[5], cams:[{at:0,view:vZnz,fly:0.6}], pops:[sc=>wt(sc,'38'),sc=>wt(sc,'Flagge'),sc=>wt(sc,'500')],
  under:[e=>{fill(e,'ZNZ',GO,0.4,2.5);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t3=wt(sc,'38'), tf=wt(sc,'Flagge'), t5=wt(sc,'500'), tm=wt(sc,'Matrose');
   pulse(e,PAL,t,1,RED,10); fx.counter(ctx,0,38,win(u,t3-0.4,tf-0.2,0.2),u,t3-0.4,600,170,' Min.'); fx.pop(ctx,'die Flagge fällt',win(u,tf-0.2,t5-0.6,0.15),u,tf-0.2,600,'#fff',110);
   fx.bars(ctx,A(u,t5-0.5,0.3),u,t5-0.4,[['Sansibar: ≈ 500 Tote und Verletzte',1,RED],['Großbritannien: 1 Verletzter',0.01,NB]],'Opfer',820);}]},
 {say:S_say[6], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vEA,fly:4.5}],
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
return {tag:'GEOFY · KRIEG AUF DER KARTE #5', scenes, wt};
}
