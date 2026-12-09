// Warum ist #12 – Deutschland ohne Riesenstadt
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
const GR='#7FCB6A';
const PAR=[2.35,48.86], LON=[-0.12,51.5], BER=[13.4,52.52], MUC=[11.58,48.14], HAM=[9.99,53.55], KOE=[6.96,50.94], FFM=[8.68,50.11], STR=[9.18,48.78], DRE=[13.74,51.05], BONN=[7.1,50.73];
const vEu=VW(6.5,50.5,24), vFra=VW(1.5,48.5,16), vDeu=VW(10.4,51.0,11.5), vG=vDeu; const CYc=1180;
function poly(e,pts,col,a){if(a<=0) return; const {ctx}=e; ctx.save(); ctx.globalAlpha=a; ctx.beginPath(); pts.forEach((p,i)=>{const q=P(e,p); i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}); ctx.closePath(); ctx.fillStyle=col; ctx.fill(); ctx.restore();}
function bubble(e,ll,mio,a,col,lab){if(a<=0) return; const q=P(e,ll); if(!q) return; const {ctx}=e; const r=Math.sqrt(mio)*32*eout(clamp(a)); ctx.save(); ctx.globalAlpha=0.35*a; ctx.fillStyle=col; ctx.beginPath(); ctx.arc(q[0],q[1],r,0,7); ctx.fill(); ctx.globalAlpha=a; ctx.strokeStyle=col; ctx.lineWidth=5; ctx.stroke(); ctx.fillStyle='#fff'; ctx.font=`800 40px ${FD}`; ctx.textAlign='center'; ctx.fillText(lab,q[0],q[1]+14); ctx.restore();}
function person(ctx,x,y,s,col){ctx.fillStyle=col; ctx.beginPath(); ctx.arc(x,y-s*0.55,s*0.28,0,7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x-s*0.38,y+s*0.45); ctx.quadraticCurveTo(x-s*0.38,y-s*0.2,x,y-s*0.2); ctx.quadraticCurveTo(x+s*0.38,y-s*0.2,x+s*0.38,y+s*0.45); ctx.closePath(); ctx.fill();}
function people(ctx,a,u,t0,y,n,lab,col){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; rr(ctx,90,y-120,900,300,28); ctx.fillStyle='rgba(6,20,40,0.9)'; ctx.fill(); ctx.fillStyle='#fff'; ctx.font=`800 40px ${FD}`; ctx.textAlign='left'; ctx.fillText(lab,130,y-60);
 const cols=n===5?5:10, s=n===5?90:58; for(let i=0;i<n;i++){const k=clamp((u-t0-i*0.04)/0.3); if(k<=0) continue; const cx=n===5?200+i*170:150+(i%10)*80, cy=n===5?y+70:y+20+Math.floor(i/10)*100; ctx.globalAlpha=a*k; person(ctx,cx,cy,s,i===0?col:'rgba(255,255,255,0.35)');} ctx.restore();}
function crown(ctx,x,y,a,s=1){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle=GO; ctx.beginPath(); ctx.moveTo(-30,14); ctx.lineTo(-34,-18); ctx.lineTo(-15,-2); ctx.lineTo(0,-26); ctx.lineTo(15,-2); ctx.lineTo(34,-18); ctx.lineTo(30,14); ctx.closePath(); ctx.fill(); ctx.strokeStyle='rgba(5,14,24,0.8)'; ctx.lineWidth=3; ctx.stroke(); ctx.restore();}
function rng(i){const x=Math.sin(i*127.1+311.7)*43758.5453; return x-Math.floor(x);}
const PCOL=['#FF4F9A','#FFE066','#7FD0FF','#7FCB6A','#FF7A3D','#B48CFF','#4D9BFF','#E8E2D6'];
function patch(e,a){if(a<=0) return; const {ctx,path}=e; ctx.save(); ctx.beginPath(); path(F('DEU')); ctx.clip(); let i=0; for(let lon=5.5;lon<15.5;lon+=0.55){for(let lat=47.2;lat<55.2;lat+=0.42,i++){const k=clamp(a*1.6-rng(i)*0.6); if(k<=0) continue; const jx=(rng(i+500)-0.5)*0.3, jy=(rng(i+900)-0.5)*0.2; const pts=[[lon+jx,lat+jy],[lon+0.6+jx*0.5,lat+jy*0.4],[lon+0.6,lat+0.45],[lon-0.05,lat+0.45+jy*0.5]]; ctx.globalAlpha=0.55*k; ctx.fillStyle=PCOL[Math.floor(rng(i+77)*PCOL.length)]; ctx.beginPath(); pts.forEach((p,j)=>{const q=P(e,p); j?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}); ctx.closePath(); ctx.fill(); ctx.globalAlpha=0.8*k; ctx.strokeStyle='rgba(5,14,24,0.7)'; ctx.lineWidth=2; ctx.stroke();}} ctx.restore();}
const CITIES=[[MUC,'München'],[HAM,'Hamburg'],[KOE,'Köln'],[FFM,'Frankfurt'],[STR,'Stuttgart'],[DRE,'Dresden']];
const scenes=[
 {head:'Keine Riesenstadt?', headInstant:true, say:S_say[0], cams:[{at:0,view:vEu}], pops:[sc=>wt(sc,'Paris'),sc=>wt(sc,'London'),sc=>wt(sc,'Berlin'),sc=>wt(sc,'Warum')], swish:[sc=>wt(sc,'Warum')],
  under:[e=>{const {u,sc}=e; fill(e,'FRA',OR,0.3*A(u,wt(sc,'Paris'),0.4),2); fill(e,'GBR',BL,0.3*A(u,wt(sc,'London'),0.4),2); fill(e,'DEU',PK,0.35*A(u,wt(sc,'Berlin'),0.4),2);}],
  over:[e=>{const {u,sc,ctx}=e; const tp=wt(sc,'Paris'), tl=wt(sc,'London'), tb=wt(sc,'Berlin'), tw=wt(sc,'Warum');
   bubble(e,PAR,12.6,A(u,tp,0.6),OR,'12,6'); bubble(e,LON,9,A(u,tl,0.6),BL,'9'); bubble(e,BER,3.7,A(u,tb+0.6,0.6),PK,'3,7');
   fx.pop(ctx,'Großraum Paris',win(u,tp,tl,0.15),u,tp,600,OR,110); fx.pop(ctx,'London',win(u,tl,tb,0.15),u,tl,600,BL,130); fx.pop(ctx,'Berlin?',win(u,tb,tw,0.15),u,tb,600,PK,140);
   fx.pop(ctx,'Warum?',A(u,tw,0.15),u,tw,600,'#fff',160); chip(ctx,'Einwohner in Millionen',CYc,A(u,tp+0.6,0.25));}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Warum'))]},
 {head:'Jeder Fünfte', say:S_say[1], cams:[{at:0,view:vEu,fly:0.6}], pops:[sc=>wt(sc,'Fünfte'),sc=>wt(sc,'Zwanzigste')],
  under:[e=>{fill(e,'FRA',OR,0.25,2); fill(e,'DEU',PK,0.25,2);}],
  over:[e=>{const {u,sc,ctx}=e; const tf=wt(sc,'Fünfte'), tz=wt(sc,'Zwanzigste');
   people(ctx,A(u,tf-0.6,0.3),u,tf-0.5,640,5,'Frankreich: 1 von 5 im Großraum Paris',OR); people(ctx,A(u,tz-0.8,0.3),u,tz-0.7,1010,20,'Deutschland: nicht mal 1 von 20 in Berlin',PK);}]},
 {head:'Ein König, eine Hauptstadt', say:S_say[2], cams:[{at:0,view:vEu,fly:0.6},{at:sc=>wt(sc,'Alles')-0.6,view:vFra,fly:1.6}], swish:[sc=>wt(sc,'Alles')-0.6], pops:[sc=>wt(sc,'Jahrhunderte'),sc=>wt(sc,'König'),sc=>wt(sc,'Alles')],
  under:[e=>{fill(e,'FRA',OR,0.4,3); fill(e,'GBR',BL,0.4,3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tj=wt(sc,'Jahrhunderte'), tk=wt(sc,'König'), ta=wt(sc,'Alles');
   fx.pop(ctx,'Jahrhunderte alt',win(u,tj-0.4,tk,0.15),u,tj-0.4,600,'#fff',110); pulse(e,PAR,t,A(u,tk,0.3),OR,12); pulse(e,LON,t,A(u,tk,0.3),BL,12);
   const qp=P(e,PAR), ql=P(e,LON); if(qp) crown(ctx,qp[0],qp[1]-60,A(u,tk,0.3),1.2); if(ql) crown(ctx,ql[0],ql[1]-60,A(u,tk+0.2,0.3),1.2);
   fx.pop(ctx,'ein König, eine Hauptstadt',win(u,tk,ta,0.15),u,tk,600,GO,84);
   [[-1.5,47.2],[4.8,45.7],[5.4,43.3],[-0.6,44.8],[7.7,48.6],[3.0,50.6],[-4.5,48.4],[1.4,43.6]].forEach((s,i)=>{const q0=P(e,s); if(q0&&qp) arrow(ctx,q0[0],q0[1],qp[0],qp[1],A(u,ta+i*0.08,0.8),'rgba(255,122,61,0.9)',8);});
   fx.pop(ctx,'alles zieht nach Paris',A(u,ta,0.15),u,ta,600,OR,100);}]},
 {head:'Ein Flickenteppich', say:S_say[3], cams:[{at:0,view:vDeu,fly:1.8}], swish:[0], pops:[sc=>wt(sc,'Flickenteppich'),sc=>wt(sc,'300'),sc=>wt(sc,'Residenz')],
  under:[e=>{const {u,sc}=e; fill(e,'DEU',PK,0.25,3); patch(e,A(u,wt(sc,'Flickenteppich')-0.3,1.2));}],
  over:[e=>{const {u,sc,ctx}=e; const tf=wt(sc,'Flickenteppich'), t3=wt(sc,'300'), tr=wt(sc,'Residenz');
   fx.pop(ctx,'ein Flickenteppich',win(u,tf-0.3,t3-0.3,0.15),u,tf-0.3,600,'#fff',110); fx.counter(ctx,0,300,win(u,t3-0.3,tr,0.2),u,t3-0.3,600,160,' Staaten');
   chip(ctx,'im 18. Jahrhundert, vereinfachte Darstellung',CYc,win(u,t3,tr+1,0.25)); fx.pop(ctx,'jeder mit eigenem Hof',A(u,tr-0.4,0.15),u,tr-0.4,600,GO,96);}]},
 {head:'Viele starke Städte', say:S_say[4], cams:[{at:0,view:vDeu,fly:0.6}], pops:[sc=>wt(sc,'München'),sc=>wt(sc,'Dresden'),sc=>wt(sc,'Hauptstädte')],
  under:[e=>{fill(e,'DEU',PK,0.3,3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const th=wt(sc,'Hauptstädte');
   CITIES.forEach(([ll,n])=>{const t0=wt(sc,n); pulse(e,ll,t,A(u,t0,0.3),GO,11); tag(e,ll,n,A(u,t0,0.3),0,-54,'#fff',34);});
   [MUC,DRE,STR].forEach((ll,i)=>{const q=P(e,ll); if(q) crown(ctx,q[0]+58,q[1]-10,A(u,th+i*0.2,0.3),0.9);});
   pulse(e,BER,t,1,PK,12); tag(e,BER,'Berlin',1,0,-54,'#fff',34);
   fx.pop(ctx,'viele starke Städte',win(u,0.2,th,0.15),u,0.2,600,GO,110); fx.pop(ctx,'früher Hauptstädte',A(u,th,0.15),u,th,600,'#fff',110);
   chip(ctx,'Bayern · Sachsen · Württemberg',CYc,A(u,th+0.4,0.25));}]},
 {head:'Der Haken', say:S_say[5], cams:[{at:0,view:vDeu,fly:0.6}], swish:[sc=>wt(sc,'Bonn')-0.3], pops:[sc=>wt(sc,'Haken'),sc=>wt(sc,'1871'),sc=>wt(sc,'Bonn')],
  under:[e=>{const {u,sc}=e; fill(e,'DEU',PK,0.25+0.35*A(u,wt(sc,'1871'),0.6),4);}],
  over:[e=>{const {u,sc,ctx,t}=e; const th=wt(sc,'Haken'), t71=wt(sc,'1871'), tl=wt(sc,'längst'), tk=wt(sc,'Weltkrieg'), tb=wt(sc,'Bonn');
   fx.pop(ctx,'Der Haken',win(u,th-0.3,t71-0.3,0.15),u,th-0.3,600,GO,130); fx.pop(ctx,'1871',win(u,t71-0.3,tl,0.15),u,t71-0.3,600,'#fff',170); fx.badge(ctx,'Deutschland wird vereint',win(u,t71,tk,0.3),'rgba(6,20,40,0.85)');
   CITIES.forEach(([ll],i)=>pulse(e,ll,t,win(u,tl,tk,0.3),GO,9)); fx.pop(ctx,'die anderen: längst stark',win(u,tl,tk,0.15),u,tl,600,GO,84);
   pulse(e,BONN,t,A(u,tb,0.3),BL,13); tag(e,BONN,'Bonn',A(u,tb,0.3),-80,0,'#fff',38); fx.pop(ctx,'Regierung in Bonn',A(u,tb,0.15),u,tb,600,BL,110); chip(ctx,'Regierungssitz 1949 bis 1999',CYc,A(u,tb+0.4,0.25));}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'1871'))]},
 {head:'Ein Vorteil', say:S_say[6], cams:[{at:0,view:vDeu,fly:0.6}], pops:[sc=>wt(sc,'Vorteil'),sc=>wt(sc,'Hamburg'),sc=>wt(sc,'viele starke')],
  under:[e=>{fill(e,'DEU',PK,0.3,3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tv=wt(sc,'Vorteil'), tb=wt(sc,'Banken'), ta=wt(sc,'Autos'), th=wt(sc,'Hafen'), tm=wt(sc,'viele starke');
   fx.pop(ctx,'sogar ein Vorteil',win(u,tv-0.3,tb,0.15),u,tv-0.3,600,GR,110);
   [[FFM,'Banken',tb],[STR,'Autos',ta],[MUC,'Autos',ta+0.3],[HAM,'Hafen',th]].forEach(([ll,n,t0])=>{pulse(e,ll,t,A(u,t0,0.3),GO,11); tag(e,ll,n,A(u,t0,0.3),0,-54,'#0B1C2A',34);});
   const net=[HAM,BER,DRE,MUC,STR,FFM,KOE,HAM]; line(e,net,'rgba(255,224,102,0.85)',A(u,tm-0.6,1.4),5);
   pulse(e,BER,t,1,PK,11); pulse(e,KOE,t,A(u,tm-0.6,0.3),GO,9); pulse(e,DRE,t,A(u,tm-0.6,0.3),GO,9);
   fx.stamp(ctx,'VIELE STARKE STÄDTE',A(u,tm,0.2),u,tm,700,GO);}]},
 {say:S_say[7], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vEu,fly:4.5}],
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
return {tag:'GEOFY · WARUM IST #12', scenes, wt};
}
