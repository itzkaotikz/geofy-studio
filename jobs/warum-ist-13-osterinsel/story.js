// Warum ist #13 – Osterinsel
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
const GR='#7FCB6A', WOOL='#E8E2D6';
const RAPA=[-109.35,-27.12], VAL=[-71.62,-33.05], HGR=[-109.43,-27.15], MARQ=[-140.0,-9.0], MANG=[-134.95,-23.12], TAHI=[-149.4,-17.65];
const vPac=VW(-92,-26,62), vPoly=VW(-128,-18,52), vG=vPac; const CYc=1180;
const MOAI=[[-109.27,-27.13],[-109.24,-27.1],[-109.36,-27.07],[-109.39,-27.09],[-109.42,-27.13],[-109.3,-27.17],[-109.21,-27.08],[-109.33,-27.19],[-109.4,-27.18],[-109.25,-27.15],[-109.35,-27.1],[-109.29,-27.06]];
function ip(e,a,o={}){if(a<=0) return; const {ctx,t}=e; const x=110,y=690,w=860,h=460; ctx.save(); ctx.globalAlpha=a; rr(ctx,x,y,w,h,30); ctx.fillStyle='rgba(10,38,70,0.95)'; ctx.fill(); ctx.strokeStyle='rgba(255,255,255,0.25)'; ctx.lineWidth=3; ctx.stroke(); ctx.save(); rr(ctx,x,y,w,h,30); ctx.clip();
 const pr=d3.geoMercator().fitExtent([[x+120,y+50],[x+w-120,y+h-50]],F('RAP')); const path=d3.geoPath(pr,ctx);
 ctx.beginPath(); path(F('RAP')); ctx.fillStyle=o.col||'#6E8F5A'; ctx.fill(); ctx.strokeStyle='#fff'; ctx.lineWidth=3; ctx.stroke();
 if(o.wool>0){ctx.globalAlpha=a*0.75*o.wool; ctx.beginPath(); path(F('RAP')); ctx.fillStyle=WOOL; ctx.fill(); ctx.globalAlpha=a; ctx.save(); ctx.beginPath(); path(F('RAP')); ctx.clip(); for(let i=0;i<28;i++){const ll=[-109.42+(i%7)*0.05,-27.07-Math.floor(i/7)*0.03]; const q=pr(ll); const k=clamp(o.wool*3-i/14); if(k<=0) continue; ctx.globalAlpha=a*k; ctx.fillStyle='#fff'; ctx.beginPath(); ctx.ellipse(q[0],q[1],13,9,0,0,7); ctx.fill(); ctx.fillStyle='#333'; ctx.beginPath(); ctx.arc(q[0]+11,q[1]-2,4,0,7); ctx.fill();} ctx.restore(); ctx.globalAlpha=a;}
 if(o.town>0){const q=pr(HGR); ctx.globalAlpha=a*o.town; ctx.fillStyle=GO; ctx.beginPath(); ctx.arc(q[0],q[1],34,0,7); ctx.fill(); ctx.fillStyle='#fff'; ctx.font=`800 32px ${FD}`; ctx.textAlign='left'; ctx.fillText('Hanga Roa',q[0]+44,q[1]+10); ctx.globalAlpha=a;}
 if(o.moai>0){MOAI.forEach((ll,i)=>{const k=clamp(o.moai*MOAI.length-i); if(k<=0) return; const q=pr(ll); ctx.globalAlpha=a*k; ctx.fillStyle='#4A4036'; ctx.fillRect(q[0]-8,q[1]-30,16,30); ctx.beginPath(); ctx.arc(q[0],q[1]-34,10,0,7); ctx.fill(); ctx.fillStyle='#2A241F'; ctx.fillRect(q[0]-12,q[1]-42,24,6);}); ctx.globalAlpha=a;}
 if(o.lab){ctx.fillStyle='#fff'; ctx.font=`800 40px ${FD}`; ctx.textAlign='center'; ctx.globalAlpha=a*(o.labA==null?1:o.labA); ctx.fillText(o.lab,x+w/2,y+h-26); ctx.globalAlpha=a;}
 ctx.restore(); ctx.restore();}
const scenes=[
 {head:'Mitten im Pazifik', headInstant:true, say:S_say[0], cams:[{at:0,view:VW(-80,-28,110)},{at:0.3,view:vPac,fly:2.2}], swish:[0.3], pops:[sc=>wt(sc,'3.500'),sc=>wt(sc,'Chile'),sc=>wt(sc,'Warum')],
  under:[e=>{const {u,sc}=e; fill(e,'CHL',PK,A(u,wt(sc,'Chile'),0.4),3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t35=wt(sc,'3.500'), tc=wt(sc,'Chile'), tw=wt(sc,'Warum'); pulse(e,RAPA,t,A(u,0.4,0.3),GO,12); tag(e,RAPA,'?',A(u,0.4,0.3)*(1-A(u,tc,0.3)),0,-56,'#fff',44);
   line(e,[RAPA,VAL],'#fff',A(u,t35-0.6,1.2),5,[16,10]); fx.pop(ctx,'mitten im Pazifik',win(u,0.2,t35-0.3,0.15),u,0.2,600,'#fff',110); fx.counter(ctx,0,3500,win(u,t35-0.3,tc,0.2),u,t35-0.3,600,150,' km');
   tag(e,RAPA,'gehört zu Chile',A(u,tc,0.3),0,-60,'#fff',34); fx.pop(ctx,'… und gehört zu Chile',win(u,tc,tw,0.15),u,tc,600,PK,96); fx.pop(ctx,'Warum?',A(u,tw,0.15),u,tw,600,'#fff',160);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Warum'))]},
 {head:'Rapa Nui', say:S_say[1], cams:[{at:0,view:vPac,fly:0.6}], pops:[sc=>wt(sc,'Osterinsel'),sc=>wt(sc,'900')],
  under:[e=>{fill(e,'CHL',PK,0.4,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const to=wt(sc,'Osterinsel'), tr=wt(sc,'Rapa Nui'), t9=wt(sc,'900'); pulse(e,RAPA,t,1,GO,11);
   ip(e,A(u,to-0.2,0.3),{moai:A(u,t9-0.4,1.6),lab:'≈ 164 km², kleiner als Köln',labA:win(u,to,t9,0.3)});
   fx.pop(ctx,'die Osterinsel',win(u,to-0.2,tr,0.15),u,to-0.2,600,'#fff',120); fx.pop(ctx,'Rapa Nui',win(u,tr,t9-0.3,0.15),u,tr,600,GO,140); fx.counter(ctx,0,900,A(u,t9-0.3,0.2),u,t9-0.3,600,150,' Moai');}]},
 {head:'Von Polynesien aus', say:S_say[2], cams:[{at:0,view:vPac,fly:0.6},{at:0.2,view:vPoly,fly:2.0}], swish:[0.2], pops:[sc=>wt(sc,'Polynesiern'),sc=>wt(sc,'Kanus'),sc=>wt(sc,'Südamerika')],
  over:[e=>{const {u,sc,ctx,t}=e; const tp=wt(sc,'Polynesiern'), tk=wt(sc,'Kanus'), ts=wt(sc,'Südamerika');
   [[MARQ,'Marquesas'],[MANG,'Mangareva'],[TAHI,'Tahiti']].forEach(([ll,n],i)=>{pulse(e,ll,t,A(u,tp+i*0.2,0.3),TE,9); tag(e,ll,n,A(u,tp+i*0.2,0.3),0,-46,'#fff',28);});
   pulse(e,RAPA,t,1,GO,11); tag(e,RAPA,'Rapa Nui',1,0,-50,'#fff',32);
   [MARQ,MANG].forEach((s0,i)=>{const q0=P(e,s0), q1=P(e,RAPA); if(q0&&q1) arrow(ctx,q0[0],q0[1],q1[0],q1[1],A(u,tk+i*0.3,1.2),TE,9);});
   fx.pop(ctx,'Polynesier',win(u,tp-0.3,tk,0.15),u,tp-0.3,600,TE,130); fx.pop(ctx,'in Kanus, tausende km',win(u,tk,ts,0.15),u,tk,600,'#fff',96);
   fx.pop(ctx,'nicht aus Südamerika',A(u,ts,0.15),u,ts,600,GO,100);}]},
 {head:'Fast ausgelöscht', say:S_say[3], cams:[{at:0,view:vPoly,fly:0.6},{at:0.4,view:vPac,fly:1.8}], swish:[0.4], pops:[sc=>wt(sc,'Sklavenjäger'),sc=>wt(sc,'1877'),sc=>wt(sc,'110')],
  over:[e=>{const {u,sc,ctx,t}=e; const t19=wt(sc,'19.'), ts=wt(sc,'Sklavenjäger'), t77=wt(sc,'1877'), t11=wt(sc,'110'); pulse(e,RAPA,t,1,RED,11);
   fx.pop(ctx,'19. Jahrhundert',win(u,t19-0.3,ts,0.15),u,t19-0.3,600,'#fff',110); fx.pop(ctx,'Sklavenjäger, Krankheiten',win(u,ts,t77,0.15),u,ts,600,RED,90);
   ip(e,A(u,ts,0.3),{col:'#5A4A40',lab:'1877',labA:A(u,t77,0.3)}); fx.pop(ctx,'nur noch ≈ 110',A(u,t11-0.4,0.15),u,t11-0.4,600,RED,130);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'1877'))]},
 {head:'Dann kam Chile', say:S_say[4], cams:[{at:0,view:vPac,fly:0.6}], swish:[sc=>wt(sc,'1888')-0.3], pops:[sc=>wt(sc,'1888'),sc=>wt(sc,'Vertrag'),sc=>wt(sc,'Pazifik')],
  under:[e=>{fill(e,'CHL',PK,0.55,3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t88=wt(sc,'1888'), tv=wt(sc,'Vertrag'), tp=wt(sc,'Pazifik');
   fx.pop(ctx,'1888',win(u,t88-0.3,tv,0.15),u,t88-0.3,600,'#fff',170); fx.badge(ctx,'Marineoffizier Policarpo Toro',win(u,t88,tp,0.3),'rgba(6,20,40,0.85)');
   const q0=P(e,VAL), q1=P(e,RAPA); if(q0&&q1) arrow(ctx,q0[0],q0[1],q1[0]+20,q1[1],A(u,t88,1.6),PK,10); pulse(e,RAPA,t,1,PK,11);
   fx.pop(ctx,'ein Vertrag',win(u,tv,tp,0.15),u,tv,600,GO,130); fx.pop(ctx,'Chile will in den Pazifik',A(u,tp-0.4,0.15),u,tp-0.4,600,PK,84);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'1888'))]},
 {head:'Der Haken', say:S_say[5], cams:[{at:0,view:vPac,fly:0.6}], pops:[sc=>wt(sc,'Haken'),sc=>wt(sc,'Schafzucht'),sc=>wt(sc,'Dorf')],
  under:[e=>{fill(e,'CHL',PK,0.4,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const th=wt(sc,'Haken'), ts=wt(sc,'Schafzucht'), td=wt(sc,'Dorf'); pulse(e,RAPA,t,1,GO,11);
   fx.pop(ctx,'Der Haken',win(u,th-0.3,ts-0.6,0.15),u,th-0.3,600,GO,130); ip(e,A(u,ts-0.8,0.3),{wool:A(u,ts-0.4,1.4),town:A(u,td-0.4,0.4)});
   fx.pop(ctx,'eine riesige Schaffarm',win(u,ts-0.4,td-0.4,0.15),u,ts-0.4,600,'#fff',96); fx.pop(ctx,'Menschen: nur hier',A(u,td-0.4,0.15),u,td-0.4,600,GO,110);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Haken'))]},
 {head:'Erst 1966', say:S_say[6], cams:[{at:0,view:vPac,fly:0.6}], pops:[sc=>wt(sc,'1966'),sc=>wt(sc,'Bürger'),sc=>wt(sc,'umstritten')],
  under:[e=>{fill(e,'CHL',PK,0.5,3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t66=wt(sc,'1966'), tb=wt(sc,'Bürger'), tu=wt(sc,'umstritten'); pulse(e,RAPA,t,1,PK,11);
   ip(e,A(u,0.1,0.3),{town:1,moai:1,lab:'Rapa Nui',labA:1});
   fx.pop(ctx,'erst 1966',win(u,t66-0.3,tb,0.15),u,t66-0.3,600,'#fff',150); fx.pop(ctx,'volle Bürgerrechte',win(u,tb,tu,0.15),u,tb,600,GR,110);
   fx.stamp(ctx,'BIS HEUTE UMSTRITTEN',A(u,tu,0.2),u,tu,560,RED);}]},
 {say:S_say[7], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vPac,fly:4.5}],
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
return {tag:'GEOFY · WARUM IST #13', scenes, wt};
}
