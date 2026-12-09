// Warum ist #11 – Kroatien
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
const DBV=[18.09,42.65], NEUM=[17.62,42.92], VCE=[12.33,45.44], ZAG=[15.98,45.81], OSI=[18.69,45.55], SPL=[16.44,43.51], N1=[17.56,42.96], N2=[17.69,42.88];
const vEur=VW(15,46,28), vHrv=VW(16.6,45.6,9.5), vAdr=VW(15.2,43.9,9), vSouth=VW(17.8,42.85,3.2), vNeum=VW(17.62,42.9,2.0), vG=vHrv; const CYc=1180;
const VDAL=[[15.2,44.35],[15.9,43.95],[16.4,43.55],[16.9,43.4],[17.45,43.12],[17.55,43.2],[17.05,43.65],[16.3,44.15],[15.6,44.55]];
const RAG=[[17.72,42.97],[17.9,42.86],[18.2,42.72],[18.45,42.55],[18.52,42.45],[18.6,42.52],[18.3,42.78],[17.95,42.95]];
const STRIP=[[17.55,42.98],[17.72,42.97],[17.74,42.86],[17.6,42.88]];
const OLD=[[17.5,43.05],[17.56,42.96],[17.62,42.92],[17.69,42.88],[17.8,42.82],[18.09,42.65]];
const NEW=[[17.5,43.05],[17.54,42.94],[17.53,42.9],[17.62,42.86],[17.71,42.84],[17.85,42.78],[18.09,42.65]];
const BRIDGE=[[17.54,42.94],[17.53,42.9]];
function poly(e,pts,col,a){if(a<=0) return; const {ctx}=e; ctx.save(); ctx.globalAlpha=a; ctx.beginPath(); pts.forEach((p,i)=>{const q=P(e,p); i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}); ctx.closePath(); ctx.fillStyle=col; ctx.fill(); ctx.setLineDash([12,8]); ctx.strokeStyle='#fff'; ctx.lineWidth=3; ctx.stroke(); ctx.restore();}
function stars(ctx,cx,cy,r,a,t){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; for(let i=0;i<12;i++){const an=i/12*6.283+t*0.2; const x=cx+Math.cos(an)*r, y=cy+Math.sin(an)*r; ctx.fillStyle='#FFE066'; ctx.beginPath(); for(let k=0;k<10;k++){const rr2=k%2?6:15; const b=k/10*6.283-1.57; ctx.lineTo(x+Math.cos(b)*rr2,y+Math.sin(b)*rr2);} ctx.closePath(); ctx.fill();} ctx.restore();}
function gate(e,ll,a,t){if(a<=0) return; const q=P(e,ll); if(!q) return; const {ctx}=e; ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='rgba(6,20,40,0.9)'; rr(ctx,q[0]-34,q[1]-34,68,68,14); ctx.fill(); ctx.strokeStyle=RED; ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(q[0]-22,q[1]); ctx.lineTo(q[0]+22,q[1]); ctx.stroke(); ctx.fillStyle='#fff'; ctx.fillRect(q[0]-26,q[1]-4,6,22); ctx.restore();}
const scenes=[
 {head:'Warum ein Bumerang?', headInstant:true, say:S_say[0], cams:[{at:0,view:vEur},{at:0.3,view:vHrv,fly:2.4}], swish:[0.3], pops:[sc=>wt(sc,'Bumerang'),sc=>wt(sc,'Süden')],
  under:[e=>{const {u,sc}=e; fill(e,'HRV',PK,A(u,0.3,0.5),4); fill(e,'BIH',TE,0.35*A(u,wt(sc,'Süden'),0.4),2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tb=wt(sc,'Bumerang'), ts=wt(sc,'Süden'); tag(e,[16.0,45.3],'Kroatien',A(u,0.6,0.3),0,0,'#fff',44);
   line(e,[[13.9,45.2],[15.5,46.1],[17.5,45.9],[19.0,45.3],[19.2,44.9],[17.3,45.1],[16.0,44.6],[15.6,44.2],[16.5,43.5],[17.6,43.0],[18.5,42.45]],GO,A(u,tb-0.2,1.6),6,[16,10]);
   fx.pop(ctx,'ein Bumerang?',win(u,tb-0.3,ts,0.15),u,tb-0.3,600,GO,120); pulse(e,NEUM,t,A(u,ts,0.3),RED,11); fx.pop(ctx,'durchgeschnitten?',A(u,ts,0.15),u,ts,600,'#fff',110);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Süden'))]},
 {head:'Ragusa gegen Venedig', say:S_say[1], cams:[{at:0,view:vAdr,fly:1.6},{at:sc=>wt(sc,'Venedig')-0.4,view:VW(14.6,44.3,12),fly:1.6}], swish:[0], pops:[sc=>wt(sc,'Ragusa'),sc=>wt(sc,'Venedig')],
  under:[e=>{const {u,sc}=e; fill(e,'HRV','#ffffff',0.12,1.5); poly(e,RAG,'rgba(255,224,102,0.55)',A(u,wt(sc,'Stadtrepublik')-0.3,0.5)); poly(e,VDAL,'rgba(255,122,61,0.5)',A(u,wt(sc,'Küste'),0.6));}],
  over:[e=>{const {u,sc,ctx,t}=e; const t300=wt(sc,'300'), tr=wt(sc,'Ragusa'), tv=wt(sc,'Venedig'), tk=wt(sc,'Küste');
   pulse(e,DBV,t,A(u,0.4,0.3),GO,10); tag(e,DBV,'Dubrovnik',A(u,0.6,0.3),0,48,'#fff',32);
   fx.pop(ctx,'vor über 300 Jahren',win(u,t300-0.4,tr,0.15),u,t300-0.4,600,'#fff',96); fx.pop(ctx,'Republik Ragusa',win(u,tr,tv,0.15),u,tr,600,GO,104);
   pulse(e,VCE,t,A(u,tv,0.3),OR,10); tag(e,VCE,'Venedig',A(u,tv,0.3),0,-50,'#fff',34); fx.pop(ctx,'Rivale: Venedig',win(u,tv,tk,0.15),u,tv,600,OR,110);
   chip(ctx,'Venedig beherrscht die Küste weiter nördlich',CYc,A(u,tk,0.25),'#0B1C2A','rgba(255,122,61,0.96)',40);}]},
 {head:'Der Trick von 1699', say:S_say[2], cams:[{at:0,view:vSouth,fly:1.8},{at:sc=>wt(sc,'Küstenstreifen')-0.4,view:vNeum,fly:1.6}], swish:[0,sc=>wt(sc,'Küstenstreifen')-0.4], pops:[sc=>wt(sc,'1699'),sc=>wt(sc,'Trick'),sc=>wt(sc,'Puffer')],
  under:[e=>{const {u,sc}=e; poly(e,RAG,'rgba(255,224,102,0.5)',1-A(u,wt(sc,'Küstenstreifen'),0.4)*0.5); poly(e,VDAL,'rgba(255,122,61,0.5)',0.35); poly(e,STRIP,'rgba(127,203,106,0.75)',A(u,wt(sc,'Küstenstreifen'),0.6));}],
  over:[e=>{const {u,sc,ctx,t}=e; const t99=wt(sc,'1699'), tt=wt(sc,'Trick'), tk=wt(sc,'Küstenstreifen'), tp=wt(sc,'Puffer');
   fx.pop(ctx,'1699',win(u,t99-0.3,tt,0.15),u,t99-0.3,600,'#fff',170); fx.badge(ctx,'Frieden von Karlowitz',win(u,t99,tk,0.3),'rgba(6,20,40,0.85)');
   fx.pop(ctx,'Ragusas Trick',win(u,tt,tk,0.15),u,tt,600,GO,120); tag(e,[17.64,42.95],'an die Osmanen',A(u,tk+0.3,0.3),0,-70,'#fff',34);
   fx.pop(ctx,'ein Puffer',A(u,tp,0.15),u,tp,600,TE,130); chip(ctx,'zwischen Ragusa und Venedig',CYc,A(u,tp+0.3,0.25));}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'1699'))]},
 {head:'Neum', say:S_say[3], cams:[{at:0,view:vNeum,fly:0.8},{at:sc=>wt(sc,'einzige')-0.6,view:VW(17.9,43.8,7),fly:2.0}], pops:[sc=>wt(sc,'Bosnien'),sc=>wt(sc,'20'),sc=>wt(sc,'einzige')],
  under:[e=>{const {u,sc}=e; fill(e,'BIH',TE,A(u,wt(sc,'Bosnien'),0.5),4); fill(e,'HRV',PK,0.35,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tb=wt(sc,'Bosnien'), t20=wt(sc,'20'), te=wt(sc,'einzige'); pulse(e,NEUM,t,1,TE,11); tag(e,NEUM,'Neum',A(u,0.2,0.3),0,-56,'#fff',38);
   fx.pop(ctx,'heute: Bosnien',win(u,tb-0.2,t20-0.3,0.15),u,tb-0.2,600,TE,110); fx.counter(ctx,0,20,win(u,t20-0.3,te,0.2),u,t20-0.3,600,160,' km Küste');
   fx.pop(ctx,'einziger Weg zum Meer',A(u,te,0.15),u,te,600,'#fff',96);}]},
 {head:'Der Bumerang', say:S_say[4], cams:[{at:0,view:vHrv,fly:1.8}], swish:[0], pops:[sc=>wt(sc,'Osmanen'),sc=>wt(sc,'Osten'),sc=>wt(sc,'Keil')],
  under:[e=>{const {u,sc}=e; fill(e,'HRV',PK,0.6,4); fill(e,'BIH',TE,0.25+0.5*A(u,wt(sc,'Keil'),0.4),3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const to=wt(sc,'Osmanen'), tn=wt(sc,'Norden'), tos=wt(sc,'Osten'), ts=wt(sc,'Süden'), tk=wt(sc,'Keil');
   fx.pop(ctx,'Osmanen verlieren …',win(u,to-0.3,tn+0.6,0.15),u,to-0.3,600,'#fff',100);
   const a0=P(e,[17.0,45.9]), a1=P(e,[18.6,44.6]); if(a0&&a1) arrow(ctx,a0[0],a0[1],a1[0],a1[1],win(u,tn,tk,0.6),OR,12); tag(e,[18.0,45.45],'Slawonien',A(u,tn+0.4,0.3),0,0,'#fff',34);
   fx.pop(ctx,'weit nach Osten',win(u,tos,ts,0.15),u,tos,600,PK,110); tag(e,[16.6,43.4],'Dalmatien',A(u,ts,0.3),-40,0,'#fff',34); fx.pop(ctx,'weit nach Süden',win(u,ts,tk,0.15),u,ts,600,PK,110);
   tag(e,[17.8,44.2],'Bosnien',A(u,tk,0.3),0,0,'#fff',40); fx.stamp(ctx,'WIE EIN KEIL',A(u,tk,0.2),u,tk,700,TE);}]},
 {head:'Der Haken', say:S_say[5], cams:[{at:0,view:vHrv,fly:0.8},{at:sc=>wt(sc,'Dubrovnik')-0.5,view:vSouth,fly:1.6}], swish:[sc=>wt(sc,'Dubrovnik')-0.5], pops:[sc=>wt(sc,'Haken'),sc=>wt(sc,'2013'),sc=>wt(sc,'zweimal')],
  under:[e=>{const {u,sc}=e; fill(e,'HRV',BL,A(u,wt(sc,'2013'),0.5),4); fill(e,'BIH',TE,0.35,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const th=wt(sc,'Haken'), t13=wt(sc,'2013'), td=wt(sc,'Dubrovnik'), tz=wt(sc,'zweimal');
   fx.pop(ctx,'Der Haken',win(u,th-0.3,t13,0.15),u,th-0.3,600,GO,130); stars(ctx,540,700,190,win(u,t13,td-0.5,0.3),t); fx.pop(ctx,'2013: EU',win(u,t13,td,0.15),u,t13,600,'#fff',130);
   chip(ctx,'Bosnien und Herzegowina: nicht in der EU',CYc,win(u,t13+0.6,td,0.25),'#fff','rgba(6,20,40,0.92)',40);
   pulse(e,DBV,t,A(u,td,0.3),GO,10); tag(e,DBV,'Dubrovnik',A(u,td,0.3),0,50,'#fff',32); gate(e,N1,A(u,tz-0.2,0.3),t); gate(e,N2,A(u,tz+0.2,0.3),t); fx.pop(ctx,'2 × Grenze',A(u,tz,0.15),u,tz,600,RED,130);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Haken'))]},
 {head:'Die Lösung', say:S_say[6], cams:[{at:0,view:vNeum,fly:1.4}], swish:[0], pops:[sc=>wt(sc,'2022'),sc=>wt(sc,'Brücke'),sc=>wt(sc,'vorbei')],
  under:[e=>{fill(e,'BIH',TE,0.45,3); fill(e,'HRV',BL,0.35,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t22=wt(sc,'2022'), tb=wt(sc,'Brücke'), tv=wt(sc,'vorbei');
   line(e,OLD,RED,1-A(u,tv,0.4)*0.6,6,[12,10]); gate(e,N1,1-A(u,tv,0.4),t); gate(e,N2,1-A(u,tv,0.4),t);
   fx.pop(ctx,'2022',win(u,t22-0.3,tb,0.15),u,t22-0.3,600,'#fff',170); line(e,BRIDGE,'#FFFFFF',A(u,tb,0.8),14); tag(e,[17.47,42.92],'Brücke 2,4 km',A(u,tb+0.3,0.3),-30,0,'#fff',34);
   fx.pop(ctx,'2,4 km Brücke',win(u,tb,tv,0.15),u,tb,600,GO,120); line(e,NEW,GO,A(u,tv-0.3,1.4),9); fx.pop(ctx,'an Bosnien vorbei',A(u,tv,0.15),u,tv,600,'#fff',104);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'2022'))]},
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
return {tag:'GEOFY · WARUM IST #11', scenes, wt};
}
