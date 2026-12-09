// Grenz-Kuriositäten #11 – Borneo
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
const BOR=[114.0,0.6], KCH=[110.35,1.55], BSB=[114.94,4.89], TEM=[115.15,4.6], LIM=[115.0,4.55];
const vSEA=VW(112,0,42), vBor=VW(114.3,2.2,17.5), vNorth=VW(114.2,3.2,8), vBrn=VW(114.8,4.6,2.4), vG=vBor; const CYc=1180;
const BRIDGE=[[115.0,4.96],[115.06,4.9],[115.11,4.84],[115.14,4.79]];
const COAST=[[109.6,1.9],[110.3,1.7],[111.3,2.3],[113.0,3.2],[114.1,4.5],[115.1,5.0],[116.0,6.0],[116.8,7.0],[117.8,6.2],[118.6,5.0],[118.3,4.3]];
const moved=(geom,from,to)=>{const r1=d3.geoRotation([-from[0],-from[1]]), r2=d3.geoRotation([-to[0],-to[1]]); const mp=x=>typeof x[0]==='number'?r2.invert(r1(x)):x.map(mp); return {type:'Feature',geometry:{type:geom.type,coordinates:mp(geom.coordinates)}};};
let DEU_M=null; function deuM(){if(!DEU_M){const f=F('DEU'); DEU_M=moved(f.geometry,d3.geoCentroid(f),BOR);} return DEU_M;}
function bfill(e,k,col,a,lw=3,lonMax=999){if(a<=0) return; const {ctx}=e; const p0=P(e,[108.5,7.6]), p1=P(e,[Math.min(119.3,lonMax),-4.3]); ctx.save(); ctx.beginPath(); ctx.rect(p0[0],p0[1],p1[0]-p0[0],p1[1]-p0[1]); ctx.clip(); fill(e,k,col,a,lw); ctx.restore();}
function ghost(e,feat,col,a){if(a<=0) return; const {ctx,path}=e; ctx.save(); ctx.globalAlpha=a; ctx.beginPath(); path(feat); ctx.setLineDash([16,10]); ctx.strokeStyle=col; ctx.lineWidth=6; ctx.stroke(); ctx.globalAlpha=a*0.18; ctx.fillStyle=col; ctx.fill(); ctx.restore();}
function crown(ctx,x,y,a,s=1){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle=GO; ctx.beginPath(); ctx.moveTo(-30,14); ctx.lineTo(-34,-18); ctx.lineTo(-15,-2); ctx.lineTo(0,-26); ctx.lineTo(15,-2); ctx.lineTo(34,-18); ctx.lineTo(30,14); ctx.closePath(); ctx.fill(); ctx.restore();}
const scenes=[
 {head:'Eine Insel, drei Länder', headInstant:true, say:S_say[0], cams:[{at:0,view:vSEA},{at:0.3,view:vBor,fly:2.2}], swish:[0.3], pops:[sc=>wt(sc,'doppelt'),sc=>wt(sc,'drei Ländern'),sc=>wt(sc,'zerschnitten')],
  under:[e=>{const {u,sc}=e; const td=wt(sc,'doppelt'), t3=wt(sc,'drei Ländern'); bfill(e,'IDN','#ffffff',0.2*(1-A(u,t3,0.3)),2); bfill(e,'MYS','#ffffff',0.2*(1-A(u,t3,0.3)),2); bfill(e,'BRN','#ffffff',0.2*(1-A(u,t3,0.3)),2); ghost(e,deuM(),'#fff',win(u,td-0.2,t3+0.4,0.3)); bfill(e,'IDN',PK,A(u,t3,0.3),2); bfill(e,'MYS',TE,A(u,t3+0.3,0.3),2); bfill(e,'BRN',GO,A(u,t3+0.6,0.3),3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const td=wt(sc,'doppelt'), t3=wt(sc,'drei Ländern'), tz=wt(sc,'zerschnitten');
   tag(e,BOR,'Deutschland',win(u,td,t3,0.3),0,0,'#fff',36); fx.pop(ctx,'2 × Deutschland',win(u,td-0.2,t3,0.15),u,td-0.2,600,'#fff',120);
   fx.pop(ctx,'3 Länder',win(u,t3,tz,0.15),u,t3,600,GO,150); pulse(e,[115.0,4.6],t,A(u,tz,0.3),RED,10); fx.pop(ctx,'eins zerschnitten?',A(u,tz,0.15),u,tz,600,RED,110);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'zerschnitten'))]},
 {head:'Borneo', say:S_say[1], cams:[{at:0,view:vBor,fly:0.6}], pops:[sc=>wt(sc,'drittgrößte'),sc=>wt(sc,'einzige')],
  under:[e=>{bfill(e,'IDN',PK,0.35,2); bfill(e,'MYS',TE,0.35,2); bfill(e,'BRN',GO,0.5,3);}],
  over:[e=>{const {u,sc,ctx}=e; const tb=wt(sc,'Borneo'), tg=wt(sc,'drittgrößte'), te=wt(sc,'einzige');
   tag(e,[114.2,0.2],'Borneo',A(u,tb,0.3),0,0,'#fff',48); fx.pop(ctx,'Platz 3 der größten Inseln',win(u,tg,te,0.15),u,tg,600,'#fff',84);
   fx.badge(ctx,'die einzige Insel mit 3 Staaten',A(u,te,0.3),'rgba(6,20,40,0.85)'); fx.pop(ctx,'einzigartig',A(u,te,0.15),u,te,600,GO,130);}]},
 {head:'Wer hat wie viel?', say:S_say[2], cams:[{at:0,view:vBor,fly:0.6}], pops:[sc=>wt(sc,'Indonesien'),sc=>wt(sc,'Malaysia'),sc=>wt(sc,'Brunei')],
  under:[e=>{const {u,sc}=e; bfill(e,'IDN',PK,0.2+0.6*A(u,wt(sc,'Indonesien'),0.4),3); bfill(e,'MYS',TE,0.2+0.6*A(u,wt(sc,'Malaysia'),0.4),3); bfill(e,'BRN',GO,0.3+0.7*A(u,wt(sc,'Brunei'),0.4),4);}],
  over:[e=>{const {u,sc,ctx,t}=e; const ti=wt(sc,'Indonesien'), tm=wt(sc,'Malaysia'), tr=wt(sc,'Rest'), tb=wt(sc,'Brunei');
   tag(e,[113.5,-0.8],'Indonesien',A(u,ti,0.3),0,0,'#fff',40); tag(e,[113.6,3.0],'Malaysia',A(u,tm,0.3),0,0,'#fff',36); pulse(e,BSB,t,A(u,tb,0.3),GO,10); tag(e,BSB,'Brunei',A(u,tb,0.3),0,-56,'#fff',38);
   fx.counter(ctx,0,73,win(u,ti-0.3,tm,0.2),u,ti-0.3,600,160,' %'); fx.counter(ctx,0,26,win(u,tm-0.2,tr,0.2),u,tm-0.2,600,160,' %'); fx.pop(ctx,'1 % = eigenes Land',A(u,tr,0.15),u,tr,600,GO,110);}]},
 {head:'Einst eine Großmacht', say:S_say[3], cams:[{at:0,view:vBor,fly:0.6}], pops:[sc=>wt(sc,'Großmacht'),sc=>wt(sc,'Küste'),sc=>wt(sc,'Name')],
  under:[e=>{bfill(e,'BRN',GO,0.8,4); bfill(e,'MYS',TE,0.2,2); bfill(e,'IDN',PK,0.2,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tg=wt(sc,'Großmacht'), tk=wt(sc,'Küste'), tn=wt(sc,'Name');
   const q=P(e,BSB); if(q) crown(ctx,q[0],q[1]-70,A(u,tg,0.3),1.2); fx.pop(ctx,'früher: Großmacht',win(u,tg-0.3,tk,0.15),u,tg-0.3,600,GO,110);
   line(e,COAST,GO,A(u,tk-0.3,1.6),12,[18,10]); fx.pop(ctx,'weite Teile der Küste',win(u,tk,tn,0.15),u,tk,600,'#fff',96);
   fx.pop(ctx,'Brunei → Borneo',A(u,tn,0.15),u,tn,600,GO,120); chip(ctx,'Herkunft des Namens: so die verbreitete Erklärung',CYc,A(u,tn+0.4,0.25));}]},
 {head:'Der weiße Radscha', say:S_say[4], cams:[{at:0,view:vBor,fly:0.6},{at:sc=>wt(sc,'Sarawak')-0.5,view:vNorth,fly:1.6}], swish:[sc=>wt(sc,'Sarawak')-0.5], pops:[sc=>wt(sc,'James Brooke'),sc=>wt(sc,'Radscha'),sc=>wt(sc,'schrumpfte')],
  under:[e=>{const {u,sc}=e; const ts=wt(sc,'Sarawak'), tw=wt(sc,'wuchs'); bfill(e,'MYS',TE,0.6*A(u,ts,0.4),3,110.6+5*A(u,tw-0.6,2.4)); bfill(e,'BRN',GO,0.8,4); bfill(e,'IDN',PK,0.15,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t19=wt(sc,'19.'), tj=wt(sc,'James Brooke'), ts=wt(sc,'Sarawak'), tr=wt(sc,'Radscha'), tw=wt(sc,'wuchs'), tb=wt(sc,'schrumpfte');
   fx.pop(ctx,'19. Jahrhundert',win(u,t19-0.3,tj,0.15),u,t19-0.3,600,'#fff',110); fx.pop(ctx,'James Brooke',win(u,tj,tr,0.15),u,tj,600,BL,120);
   pulse(e,KCH,t,A(u,ts,0.3),TE,11); tag(e,KCH,'Sarawak',A(u,ts,0.3),0,-56,'#fff',36); fx.pop(ctx,'der „weiße Radscha“',win(u,tr,tw,0.15),u,tr,600,'#fff',96);
   fx.pop(ctx,'Brunei schrumpft',A(u,tb,0.15),u,tb,600,GO,110); pulse(e,BSB,t,A(u,tb,0.3),GO,9);}]},
 {head:'Mitten durch Brunei', say:S_say[5], cams:[{at:0,view:vNorth,fly:0.6},{at:0.8,view:vBrn,fly:1.8}], swish:[0.8], pops:[sc=>wt(sc,'Haken'),sc=>wt(sc,'mitten'),sc=>wt(sc,'zwei Teilen')],
  under:[e=>{const {u,sc}=e; bfill(e,'MYS',TE,0.35,3); bfill(e,'BRN',GO,0.85,5);}],
  over:[e=>{const {u,sc,ctx,t}=e; const th=wt(sc,'Haken'), tm=wt(sc,'mitten'), tz=wt(sc,'zwei Teilen'), tl=wt(sc,'dazwischen');
   fx.pop(ctx,'Der Haken',win(u,th-0.3,tm,0.15),u,th-0.3,600,GO,130); pulse(e,LIM,t,A(u,tm,0.3),RED,12); tag(e,LIM,'Limbang (Malaysia)',A(u,tl-0.4,0.3),0,64,'#fff',32);
   tag(e,[114.6,4.55],'Brunei',A(u,tz,0.3),0,0,'#0B1C2A',34); tag(e,TEM,'Brunei',A(u,tz+0.3,0.3),60,0,'#0B1C2A',34);
   fx.stamp(ctx,'ZWEI TEILE',A(u,tz,0.2),u,tz,700,RED); fx.pop(ctx,'dazwischen: Malaysia',A(u,tl,0.15),u,tl,600,TE,96);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Haken'))]},
 {head:'Die Brücke', say:S_say[6], cams:[{at:0,view:vBrn,fly:0.6}], pops:[sc=>wt(sc,'2020'),sc=>wt(sc,'30')],
  under:[e=>{bfill(e,'MYS',TE,0.35,3); bfill(e,'BRN',GO,0.85,5);}],
  over:[e=>{const {u,sc,ctx}=e; const t20=wt(sc,'2020'), t30=wt(sc,'30');
   fx.pop(ctx,'2020',win(u,t20-0.3,t30-0.3,0.15),u,t20-0.3,600,'#fff',170); line(e,BRIDGE,'#FFFFFF',A(u,t20,1.4),12);
   fx.counter(ctx,0,30,A(u,t30-0.3,0.2),u,t30-0.3,600,160,' km Brücke'); chip(ctx,'verbindet beide Hälften (Temburong-Brücke)',CYc,A(u,t30+0.3,0.25));}]},
 {say:S_say[7], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vSEA,fly:4.5}],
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
return {tag:'GEOFY · GRENZ-KURIOSITÄTEN #11', scenes, wt};
}
