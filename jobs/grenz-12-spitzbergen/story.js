// Grenz-Kuriositäten #12 – Spitzbergen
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
const CY2_='#7FD0FF', NB='#4D9BFF', GR='#7FCB6A', ICE='#DDF3FF';
const LYB=[15.63,78.22], BAR=[14.21,78.06], PAR=[2.35,48.86], NC=[25.8,71.1];
const vW=VW(18,64,40), vNA=VW(18,75.5,16), vSv=VW(19.5,78.6,22), vIsf=VW(17,78.3,20), vEur=VW(12,62,42); const vG=vSv; const CYc=1180;
const FROM=[[-74,40.7],[116.4,39.9],[-46.6,-23.5],[3.4,6.5],[77.2,28.6],[37.6,55.8]];
function polePanel(ctx,a,u,tn,tp){if(a<=0) return; const x=140,y=600,w=800,h=640; ctx.save(); ctx.globalAlpha=a; rr(ctx,x,y,w,h,30); ctx.fillStyle='rgba(6,20,40,0.94)'; ctx.fill(); ctx.strokeStyle='rgba(255,255,255,0.18)'; ctx.lineWidth=2; ctx.stroke();
 const pr=d3.geoAzimuthalEqualArea().rotate([-18,-90]).fitExtent([[x+40,y+40],[x+w-40,y+h-40]],{type:'MultiPoint',coordinates:[[4,66],[32,66],[18,90],[40,79],[0,79]]}); const pa=d3.geoPath(pr,ctx);
 ctx.beginPath(); rr(ctx,x,y,w,h,30); ctx.clip();
 ctx.beginPath(); pa(F('NOR')); ctx.fillStyle='rgba(77,155,255,0.55)'; ctx.fill(); ctx.strokeStyle='#9CC4FF'; ctx.lineWidth=2; ctx.stroke();
 ['SWE','FIN','RUS'].forEach(k=>{ctx.beginPath(); pa(F(k)); ctx.fillStyle='rgba(255,255,255,0.12)'; ctx.fill();});
 ctx.beginPath(); pa(F('SVB')); ctx.fillStyle='rgba(255,224,102,0.85)'; ctx.fill();
 const pp=pr([0,90]); const k=A(u,tp-0.2,0.4); ctx.globalAlpha=a*k; ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(pp[0],pp[1],12,0,7); ctx.fill(); ctx.font=`800 36px ${FD}`; ctx.textAlign='center'; ctx.fillText('Nordpol',pp[0],pp[1]-24);
 ctx.globalAlpha=a; const sv=pr([17,78.6]), no=pr([12,65.5]); ctx.fillStyle='#fff'; ctx.font=`800 34px ${FD}`; ctx.fillText('Spitzbergen',sv[0]+150,sv[1]+10); ctx.globalAlpha=a*A(u,tn,0.3); ctx.fillText('Norwegen',no[0],no[1]); ctx.restore();}
const scenes=[
 {head:'Leben ohne Visum', headInstant:true, say:S_say[0], cams:[{at:0,view:VW(19.5,78.6,30)},{at:0.2,view:vSv,fly:2.4}], swish:[0.2], pops:[sc=>wt(sc,'Visum'),sc=>wt(sc,'Egal')],
  under:[e=>{fill(e,'SVB',GO,0.8,2.5);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tv=wt(sc,'Visum'), te=wt(sc,'Egal'); pulse(e,LYB,t,A(u,0.1,0.3),GO,10);
   FROM.forEach((f,i)=>{line(e,[f,[(f[0]+LYB[0])/2,Math.max(f[1],LYB[1])-8],LYB],'rgba(255,255,255,0.8)',A(u,0.3+i*0.12,1.0),5,[10,8]);});
   fx.pop(ctx,'ohne Visum',win(u,tv-0.2,te-0.2,0.15),u,tv-0.2,600,GO,140); const q=P(e,LYB); if(q) fx.xmark(ctx,q[0]+60,q[1]+60,win(u,tv,te-0.2,0.25),1.1);
   fx.pop(ctx,'egal woher',A(u,te,0.15),u,te,600,'#fff',130);}]},
 {head:'Spitzbergen', say:S_say[1], cams:[{at:0,view:vSv,fly:0.6}], pops:[sc=>wt(sc,'Nordpol'),sc=>wt(sc,'3.000')],
  under:[e=>{fill(e,'SVB',GO,0.75,2.5); fill(e,'NOR',NB,A(e.u,wt(e.sc,'Norwegen')-0.2,0.4)*0.5,2);}],
  over:[e=>{const {u,sc,ctx}=e; const ts=wt(sc,'Spitzbergen,'), tn=wt(sc,'Norwegen'), tp=wt(sc,'Nordpol'), t3=wt(sc,'3.000');
   tag(e,[17,78.6],'Spitzbergen',A(u,ts,0.3),0,0,'#0B1C2A',44); 
   polePanel(ctx,win(u,tn-0.4,t3-0.3,0.3),u,tn,tp);
   fx.counter(ctx,0,3000,A(u,t3-0.3,0.2),u,t3-0.3,600,150,'',1.0,0); chip(ctx,'Menschen',CYc,A(u,t3,0.25));}]},
 {head:'Niemandsland', say:S_say[2], cams:[{at:0,view:vSv,fly:0.6}], pops:[sc=>wt(sc,'keinem'),sc=>wt(sc,'Kohle')],
  under:[e=>{fill(e,'SVB',ICE,0.5,2.5);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tw=wt(sc,'warum'), tk=wt(sc,'keinem'), tc=wt(sc,'Kohle'), tl=wt(sc,'Länder');
   fx.pop(ctx,'Warum?',win(u,tw-0.3,tk-0.3,0.15),u,tw-0.3,600,'#fff',150); fx.pop(ctx,'gehörte keinem Staat',win(u,tk-0.2,tc-0.3,0.15),u,tk-0.2,600,GO,96);
   pulse(e,LYB,t,A(u,tc,0.3),'#222',10); chip(ctx,'Kohle',CYc,A(u,tc,0.25),'#fff','rgba(40,40,40,0.95)');
   [['Norwegen',[11,79.6]],['Schweden',[27,79.9]],['Russland',[30,77.3]],['USA',[11,77.4]],['Großbritannien',[22,76.6]]].forEach(([n,ll],i)=>tag(e,ll,n,A(u,tl-0.3+i*0.2,0.3),0,0,'#fff',32));
   fx.pop(ctx,'alle wollen mitreden',A(u,tl,0.15),u,tl,600,'#fff',100);}]},
 {head:'Der Vertrag', say:S_say[3], cams:[{at:0,view:vSv,fly:0.6},{at:0.2,view:vEur,fly:2.0},{at:sc=>wt(sc,'Norwegen')-0.3,view:vSv,fly:1.8}], swish:[0.2,sc=>wt(sc,'Norwegen')-0.3], pops:[sc=>wt(sc,'1920'),sc=>wt(sc,'Norwegen'),sc=>wt(sc,'gleichberechtigt')],
  under:[e=>{const {u,sc}=e; const tn=wt(sc,'Norwegen'); fill(e,'SVB',u>tn?NB:ICE,0.4+0.35*A(u,tn,0.4),2.5); fill(e,'NOR',NB,A(u,tn,0.4)*0.55,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t1=wt(sc,'1920'), tp=wt(sc,'Paris'), tn=wt(sc,'Norwegen'), tg=wt(sc,'gleichberechtigt');
   fx.pop(ctx,'1920',win(u,t1-0.3,tn-0.3,0.15),u,t1-0.3,600,'#fff',170); pulse(e,PAR,t,win(u,tp-0.2,tn-0.3,0.3),GO,10); tag(e,PAR,'Paris',win(u,tp-0.2,tn-0.3,0.3),0,-50,'#fff',36);
   line(e,[PAR,[8,58],LYB],GO,win(u,tp,tn+0.2,0.8),8,[14,9]);
   fx.pop(ctx,'an Norwegen',win(u,tn,tg-0.3,0.15),u,tn,600,NB,130); fx.pop(ctx,'gleiche Rechte für alle',A(u,tg-0.2,0.15),u,tg-0.2,600,GO,84);}]},
 {head:'Barentsburg & Longyearbyen', say:S_say[4], cams:[{at:0,view:vSv,fly:0.6},{at:0.2,view:vIsf,fly:2.2}], swish:[0.2], pops:[sc=>wt(sc,'Barentsburg'),sc=>wt(sc,'50')],
  under:[e=>{fill(e,'SVB',NB,0.25,2.5);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tr=wt(sc,'russische'), tb=wt(sc,'Barentsburg'), tl=wt(sc,'Longyearbyen'), t5=wt(sc,'50');
   pulse(e,BAR,t,A(u,tb-0.3,0.3),RED,10); tag(e,BAR,'Barentsburg',A(u,tb-0.3,0.3),0,60,'#fff',36); fx.pop(ctx,'russische Bergbausiedlung',win(u,tr-0.2,tl-0.3,0.15),u,tr-0.2,600,'#fff',78);
   pulse(e,LYB,t,A(u,tl-0.2,0.3),GO,10); tag(e,LYB,'Longyearbyen',A(u,tl-0.2,0.3),0,-58,'#fff',36); fx.counter(ctx,0,50,A(u,t5-0.3,0.2),u,t5-0.3,600,150,'+ Länder');}]},
 {head:'Der Haken', say:S_say[5], cams:[{at:0,view:vIsf,fly:0.6},{at:sc=>wt(sc,'draußen')-0.4,view:vSv,fly:1.8}], swish:[sc=>wt(sc,'draußen')-0.4], pops:[sc=>wt(sc,'Haken'),sc=>wt(sc,'weggeschickt'),sc=>wt(sc,'Eisbären')],
  under:[e=>{fill(e,'SVB',ICE,0.45,2.5);}],
  over:[e=>{const {u,sc,ctx}=e; const th=wt(sc,'Haken'), ts=wt(sc,'selbst'), ta=wt(sc,'Arbeit'), tw=wt(sc,'Wohnung'), tg=wt(sc,'weggeschickt'), td=wt(sc,'draußen'), t3=wt(sc,'3.000');
   fx.pop(ctx,'Der Haken',win(u,th-0.3,ts-0.2,0.15),u,th-0.3,600,GO,130); fx.pop(ctx,'selbst versorgen',win(u,ts-0.2,tg-0.3,0.15),u,ts-0.2,600,'#fff',110);
   chip(ctx,'Arbeit?',CYc-120,win(u,ta,td,0.25)); chip(ctx,'Wohnung?',CYc,win(u,tw,td,0.25)); fx.stamp(ctx,'WEGGESCHICKT',win(u,tg,td-0.2,0.2),u,tg,800,RED);
   fx.counter(ctx,0,3000,A(u,t3-0.3,0.2),u,t3-0.3,600,150,''); fx.pop(ctx,'Eisbären',A(u,t3+0.5,0.15),u,t3+0.5,780,ICE,120);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Haken'))]},
 {say:S_say[6], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vSv,fly:4.5}],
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
return {tag:'GEOFY · GRENZ-KURIOSITÄTEN #12', scenes, wt};
}
