// Geofy Doku 3 – Städte, die versinken (16:9) – Länder, die es nicht mehr gibt
function makeStory(){
const {C,FD,FB,L,clamp,ease,eout,lerp,viewBox,label,rr,fit,hl}=KV;
const S_say=document.getElementById('script').textContent.trim().split(/\n\s*\n/).map(s=>s.replace(/\s+/g,' ').trim());
const wt=(sc,frag)=>{const i=Math.max(0,sc.say.indexOf(frag));
 if(sc.wordsT){let pos=0; for(const w of sc.wordsT){const j=sc.say.indexOf(w.w,pos); if(j+w.w.length>i) return w.t0; pos=j+w.w.length;} return sc.wordsT[sc.wordsT.length-1].t0;}
 return 0.25+i/sc.say.length*sc.speak;};
const P=(e,ll)=>e.proj(ll);
const GOLD='#FFE066', OR='#FF7A3D', WA='#7FD0FF', BL='#4D9BFF', RED='#E5484D';
function chip(ctx,txt,y,a,col='#0B1C2A',bg='rgba(255,224,102,0.96)',size=38){if(a<=0||window.NO_CHIPS) return; label(ctx,txt,L+20,y,{color:col,bg,alpha:a,font:`800 ${size}px ${FD}`});}
const tag=(e,ll,txt,a,dx=0,dy=0,col='#fff',size=30)=>{const q=P(e,ll); if(!q||a<=0) return; label(e.ctx,txt,q[0]+dx,q[1]+dy,{color:col,alpha:a,font:`800 ${size}px ${FD}`});};
function big(ctx,txt,a,y=700,col='#fff',size=120){if(a<=0||window.NO_CHIPS) return; if(KV.LOOK==='v3') return KV.bigText(ctx,txt,a,y,col,size); ctx.save(); ctx.globalAlpha=a; ctx.font=`800 ${size}px ${FD}`; ctx.textAlign='center'; ctx.lineWidth=12; ctx.strokeStyle='rgba(5,14,24,0.85)'; ctx.lineJoin='round'; ctx.strokeText(txt,540,y); ctx.fillStyle=col; ctx.fillText(txt,540,y); ctx.restore();}
const cs=(e,ids,col,a)=>ids.forEach(k=>hl(e,k,col,a,{outline:false}));
function pulse(e,ll,t,a,col=C.target,r0=11){if(a<=0) return; const {ctx}=e; const q=P(e,ll); ctx.save(); for(let r=0;r<2;r++){const ph=((t*0.8)+r/2)%1; ctx.beginPath(); ctx.arc(q[0],q[1],r0+ph*50,0,7); ctx.strokeStyle=col; ctx.globalAlpha=a*(1-ph); ctx.lineWidth=5; ctx.stroke();} ctx.globalAlpha=a; ctx.beginPath(); ctx.arc(q[0],q[1],r0,0,7); ctx.fillStyle=col; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle='#fff'; ctx.stroke(); ctx.restore();}
function line(e,pts,col,prog,w=10,dash=null){if(prog<=0) return; const {ctx}=e; const q=pts.map(p=>P(e,p)); const n=Math.max(2,Math.floor(q.length*Math.min(1,prog))+(prog>=1?0:1)); ctx.save(); ctx.lineCap='round'; ctx.lineJoin='round'; ctx.strokeStyle='rgba(5,14,24,0.7)'; ctx.lineWidth=w+7; ctx.beginPath(); q.slice(0,n).forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.stroke(); ctx.strokeStyle=col; ctx.lineWidth=w; if(dash) ctx.setLineDash(dash); ctx.stroke(); ctx.restore();}
function arrow(ctx,x0,y0,x1,y1,a,col,w=12){if(a<=0) return; const k=eout(a); const x=x0+(x1-x0)*k, y=y0+(y1-y0)*k; ctx.save(); ctx.globalAlpha=Math.min(1,a*1.5); ctx.strokeStyle=col; ctx.fillStyle=col; ctx.lineWidth=w; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x,y); ctx.stroke(); const an=Math.atan2(y1-y0,x1-x0); ctx.beginPath(); ctx.moveTo(x+Math.cos(an)*22,y+Math.sin(an)*22); ctx.lineTo(x+Math.cos(an+2.4)*26,y+Math.sin(an+2.4)*26); ctx.lineTo(x+Math.cos(an-2.4)*26,y+Math.sin(an-2.4)*26); ctx.closePath(); ctx.fill(); ctx.restore();}


const G10=window.G10; const F=k=>G10[k]?{type:'Feature',geometry:G10[k]}:KV.byId().get(k);
function fill(e,k,col,a,lw=3){if(a<=0) return; const {ctx,path}=e; ctx.save(); ctx.beginPath(); path(F(k)); ctx.globalAlpha=a*0.4; ctx.fillStyle=col; ctx.fill(); ctx.globalAlpha=Math.min(1,a*1.5); ctx.strokeStyle=col; ctx.lineWidth=lw; ctx.lineJoin='round'; ctx.stroke(); ctx.restore();}



const fx=FX.make({big,chip,fill,P}); const {A,win,VW}=fx; const {PK,GO,CY,TE,RD}=fx.COL;
function riv(e,pts,prog,col=WAT,w=7){if(prog<=0) return; const {ctx}=e; ctx.save(); ctx.shadowColor=col; ctx.shadowBlur=14; line(e,pts,col,prog,w); ctx.restore();}
function card(ctx,u,n,title){const a=clamp(u/0.25)*(1-clamp((u-2.1)/0.4)); if(a<=0||window.NO_CHIPS) return; ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='rgba(6,16,26,0.78)'; ctx.fillRect(0,0,W,H); ctx.textAlign='center'; ctx.fillStyle=PK; ctx.font=`700 34px ${KV.FM}`; ctx.fillText('KAPITEL '+n,W/2,H/2-70); const k=1+0.08*(1-eout(clamp(u/0.6))); ctx.translate(W/2,H/2+30); ctx.scale(k,k); ctx.fillStyle='#fff'; ctx.font=`800 104px ${FD}`; ctx.fillText(title,0,0); ctx.restore();}
function sides(ctx,a,u,tl,tr,l,r){if(a<=0) return; const y=360,w=760,h=110+Math.max(l.length,r.length)*72; [[110+0,l,tl,GO],[W-110-w,r,tr,PK]].forEach(([x,txt,t0,col])=>{const k=clamp((u-t0)/0.4); if(k<=0) return; ctx.save(); ctx.globalAlpha=a*k; rr(ctx,x,y+(1-eout(k))*30,w,h,32); ctx.fillStyle='rgba(6,20,40,0.86)'; ctx.fill(); ctx.strokeStyle=col; ctx.lineWidth=3; ctx.stroke(); ctx.fillStyle=col; ctx.font=`700 30px ${KV.FM}`; ctx.fillText(txt[0],x+40,y+70); ctx.fillStyle='#fff'; ctx.font=`800 54px ${FD}`; txt.slice(1).forEach((l,i)=>ctx.fillText(l,x+40,y+160+i*72)); ctx.restore();});}
function subscribe(ctx,a){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='rgba(6,16,26,0.7)'; ctx.fillRect(0,0,W,H); ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.font=`800 140px ${FD}`; ctx.fillText('geofy',W/2-14,H/2-20); ctx.fillStyle=PK; ctx.fillText('.',W/2+188,H/2-20); rr(ctx,W/2-200,H/2+50,400,96,48); ctx.fillStyle=PK; ctx.fill(); ctx.fillStyle='#fff'; ctx.font=`800 44px ${FB}`; ctx.fillText('Abonnieren',W/2,H/2+113); ctx.restore();}
const {pop,counter,flash,badge,stamp,xmark,bars,gauge,ripple}=fx;
const W=KV.W, H=KV.H, Y=330, CY_=930;
const VL=(lon,lat,w)=>({lon,lat,scale:1700/(w*Math.PI/180)});
const WAT='#3FA9FF', CY2='#7FD0FF', GR='#7FCB6A';
const JKT=[106.85,-6.2], NJK=[106.8,-6.11], NUS=[116.7,-0.97], MEX=[-99.13,19.43], VEN=[12.33,45.44], BKK=[100.5,13.75], MNL=[120.98,14.6], MKG=[105.8,9.9], TYO=[139.77,35.68], KOTO=[139.82,35.67], AIR=[-99.07,19.44];
const CITIES=[[JKT,'Jakarta'],[MEX,'Mexiko-Stadt'],[BKK,'Bangkok'],[MNL,'Manila'],[VEN,'Venedig'],[TYO,'Tokio'],[MKG,'Mekong-Delta']];
const TEX=[[-99.2,19.62],[-99.05,19.66],[-98.95,19.55],[-98.92,19.42],[-99.0,19.3],[-99.12,19.27],[-99.2,19.35],[-99.23,19.48]];
const WALL=[[106.0,-5.95],[106.8,-6.05],[107.6,-6.15],[108.5,-6.3],[109.7,-6.85],[110.4,-6.9],[111.4,-6.7],[112.7,-6.95]];
const GATES=[[12.43,45.43],[12.33,45.335],[12.30,45.235]];
const vWorld=VL(40,15,200), vSEA=VL(112,-3,28), vNus=VL(113,-3,16), vJkt=VL(106.85,-6.15,3.5), vJava=VL(109.5,-6.6,9), vMex=VL(-99.1,19.45,3.5), vMexW=VL(-100,21,22), vVen=VL(12.33,45.38,3.2), vVenW=VL(12,44,12), vAsia=VL(110,12,40), vTyo=VL(139.8,35.65,3.5), vJap=VL(137,36,14);
const vG=vWorld;
function poly(e,pts,col,a,stroke){if(a<=0) return; const {ctx}=e; ctx.save(); ctx.globalAlpha=a; ctx.beginPath(); pts.forEach((p,i)=>{const q=P(e,p); i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}); ctx.closePath(); ctx.fillStyle=col; ctx.fill(); if(stroke){ctx.setLineDash([12,8]); ctx.strokeStyle=stroke; ctx.lineWidth=3; ctx.stroke();} ctx.restore();}
function cityPulses(e,a,t){CITIES.forEach(([ll,n],i)=>{const ai=clamp(a*7-i); if(ai>0){pulse(e,ll,t,ai,OR,9); tag(e,ll,n,ai,0,-46,'#fff',26);}});}
function sponge(ctx,a,u,t0){if(a<=0) return; const x=260,y=380,w=1400,h=440; ctx.save(); ctx.globalAlpha=a; rr(ctx,x,y,w,h,30); ctx.fillStyle='rgba(6,20,40,0.88)'; ctx.fill();
 const k=eout(clamp((u-t0)/2.0)); const top=y+90, gy=y+330; ctx.fillStyle='#6E6152'; ctx.fillRect(x+80,top+60*k,w-160,gy-top-60*k);
 for(let i=0;i<120;i++){const px=x+100+(i*97.3)%(w-200), py=top+60*k+((i*53.1)%(gy-top-60*k-10)); ctx.fillStyle=k<0.5?WAT:'rgba(63,169,255,'+(1-k)+')'; ctx.beginPath(); ctx.arc(px,py,6*(1-0.6*k),0,7); ctx.fill();}
 ctx.fillStyle='#2C3C48'; ctx.fillRect(x+80,gy,w-160,40); for(let i=0;i<6;i++){const bx=x+180+i*200; ctx.fillStyle='#9AA7B4'; ctx.fillRect(bx,top-40+60*k,90,40);}
 ctx.fillStyle='#fff'; ctx.font=`800 40px ${FD}`; ctx.textAlign='center'; ctx.fillText(k<0.5?'Boden mit Grundwasser':'Wasser weg → Boden sackt ab',x+w/2,y+h-30); ctx.strokeStyle=WAT; ctx.lineWidth=8; ctx.beginPath(); ctx.moveTo(x+w-200,gy+20); ctx.lineTo(x+w-200,top-60); ctx.stroke(); ctx.restore();}
function profile(ctx,a,u,t0,depth,label){if(a<=0) return; const x=260,y=380,w=1400,h=440; ctx.save(); ctx.globalAlpha=a; rr(ctx,x,y,w,h,30); ctx.fillStyle='rgba(6,20,40,0.88)'; ctx.fill(); const sea=y+180, k=eout(clamp((u-t0)/1.6));
 ctx.fillStyle='rgba(63,169,255,0.5)'; ctx.fillRect(x+40,sea,w*0.38,h-200); ctx.fillStyle='#8A8F96'; ctx.fillRect(x+40+w*0.38,sea-50,22,h-150); ctx.strokeStyle=WAT; ctx.lineWidth=4; ctx.setLineDash([16,10]); ctx.beginPath(); ctx.moveTo(x+40,sea); ctx.lineTo(x+w-40,sea); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle=CY2; ctx.font=`700 28px ${KV.FM}`; ctx.textAlign='left'; ctx.fillText('MEERESSPIEGEL',x+60,sea-14);
 const ground=sea-60+depth*60*k; ctx.fillStyle='#6E6152'; ctx.fillRect(x+w*0.45,ground,w*0.55-40,y+h-ground-20); ctx.fillStyle='#9AA7B4'; for(let i=0;i<5;i++) ctx.fillRect(x+w*0.5+i*130,ground-70,80,70);
 ctx.fillStyle='#fff'; ctx.font=`800 40px ${FD}`; ctx.textAlign='center'; ctx.fillText(label,x+w*0.72,y+h-40); ctx.restore();}
const S=(o)=>Object.assign({noSubs:true,swish:[],pops:[]},o);
const scenes=[
 // Kapitel 1
 S({head:'Städte, die versinken', headInstant:true, say:S_say[0], cams:[{at:0,view:vSEA},{at:sc=>wt(sc,'Nusantara')-0.4,view:vNus,fly:2.0}], pops:[0.3,sc=>wt(sc,'Borneo'),sc=>wt(sc,'2028'),sc=>wt(sc,'zehntausend')], swish:[sc=>wt(sc,'Nusantara')-0.4],
  under:[e=>{fill(e,'IDN',CY2,0.3,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tb=wt(sc,'Borneo'), tn=wt(sc,'Nusantara'), t28=wt(sc,'2028'), tz=wt(sc,'zehntausend');
   pulse(e,JKT,t,A(u,0.3,0.3),OR,10); tag(e,JKT,'Jakarta',A(u,0.3,0.3),0,-48,'#fff',30); pulse(e,NUS,t,A(u,tb,0.3),GO,11); tag(e,NUS,'Nusantara',A(u,tn,0.3),0,-50,'#fff',32);
   const q0=P(e,JKT), q1=P(e,NUS); if(q0&&q1){const k=A(u,tb+0.3,1.2); if(k>0){ctx.save(); ctx.setLineDash([14,10]); ctx.strokeStyle='#fff'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(q0[0],q0[1]); ctx.lineTo(q0[0]+(q1[0]-q0[0])*k,q0[1]+(q1[1]-q0[1])*k); ctx.stroke(); ctx.restore();}}
   pop(ctx,'Eine neue Hauptstadt',win(u,0.3,tb,0.15),u,0.3,Y,'#fff',110); pop(ctx,'> 1.000 km entfernt',win(u,tb,t28,0.15),u,tb,Y,'#fff',100); pop(ctx,'ab 2028: politische Hauptstadt',win(u,t28,tz,0.15),u,t28,Y,GO,84);
   counter(ctx,0,10000,A(u,tz-0.3,0.2),u,tz-0.3,Y,130,''); chip(ctx,'Einwohner im Kern von Nusantara',CY_,A(u,tz,0.25));}]}),
 S({head:'Städte, die versinken', say:S_say[1], cams:[{at:0,view:vJava,fly:1.6},{at:sc=>wt(sc,'versinkt')-0.6,view:vJkt,fly:1.6}], pops:[sc=>wt(sc,'Jakarta'),sc=>wt(sc,'zehn'),sc=>wt(sc,'versinkt')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const tz=wt(sc,'zehn'), tv=wt(sc,'versinkt'); pulse(e,JKT,t,1,OR,11); tag(e,JKT,'Jakarta',A(u,0.3,0.3)*(1-A(u,tv-0.6,0.3)),0,-50,'#fff',34);
   pop(ctx,'Der Grund: Jakarta',win(u,0.2,tz,0.15),u,0.2,Y,'#fff',110); counter(ctx,0,10,win(u,tz-0.3,tv,0.2),u,tz-0.3,Y,140,' Mio.+'); stamp(ctx,'SIE VERSINKT',A(u,tv,0.2),u,tv,Y+60,OR);}],
  top:[e=>flash(e.ctx,e.u,wt(e.sc,'versinkt'))]}),
 S({head:'Städte, die versinken', say:S_say[2], cams:[{at:0,view:vWorld,fly:2.0}], pops:[sc=>wt(sc,'Mexiko'),sc=>wt(sc,'Venedig'),sc=>wt(sc,'warum'),sc=>wt(sc,'aufhalten')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; cityPulses(e,A(u,wt(sc,'Mexiko')-0.3,2.0),t); pop(ctx,'nicht allein',win(u,0.2,wt(sc,'Mexiko'),0.15),u,0.2,Y,'#fff',120);
   pop(ctx,'Warum?',win(u,wt(sc,'warum'),wt(sc,'aufhalten'),0.15),u,wt(sc,'warum'),Y,'#fff',150); pop(ctx,'Lässt sich das aufhalten?',A(u,wt(sc,'aufhalten')-0.3,0.15),u,wt(sc,'aufhalten')-0.3,Y,GO,90);}]}),
 // Kapitel 2
 S({head:'Nicht nur das Meer steigt', say:S_say[3], cams:[{at:0,view:vWorld,fly:0.6}], pops:[sc=>wt(sc,'Klimawandel'),sc=>wt(sc,'Meeresspiegel'),sc=>wt(sc,'vier')],
  over:[e=>{const {u,sc,ctx,t}=e; const tk=wt(sc,'Klimawandel'), tm=wt(sc,'Meeresspiegel'), tv=wt(sc,'vier'); cityPulses(e,1-A(u,1.8,0.4),t);
   pop(ctx,'Klimawandel?',win(u,tk,tm,0.15),u,tk,Y,'#fff',130); pop(ctx,'Meer steigt',win(u,tm,tv-0.3,0.15),u,tm,Y,WAT,130); counter(ctx,0,4,A(u,tv-0.4,0.2),u,tv-0.4,Y,150,' mm/Jahr'); chip(ctx,'Ø seit 2015 (Copernicus: 3,8 mm)',CY_,A(u,tv,0.25),'#fff','rgba(6,20,40,0.88)');}],
  top:[e=>card(e.ctx,e.u,2,'Nicht nur das Meer steigt')]}),
 S({head:'Nicht nur das Meer steigt', say:S_say[4], cams:[{at:0,view:vWorld,fly:0.6}], pops:[sc=>wt(sc,'Boden'),sc=>wt(sc,'Landsenkung'),sc=>wt(sc,'zehnmal')],
  over:[e=>{const {u,sc,ctx}=e; const tb=wt(sc,'Boden'), tl=wt(sc,'Landsenkung'), tz=wt(sc,'zehnmal');
   pop(ctx,'Der Boden sackt ab',win(u,tb,tl,0.15),u,tb,Y,OR,110); pop(ctx,'„Landsenkung“',win(u,tl,tz,0.15),u,tl,Y,'#fff',120); pop(ctx,'oft 10 × schneller',A(u,tz,0.15),u,tz,Y,OR,120);
   bars(ctx,A(u,tz,0.3),u,tz,[['Jakarta sinkt: Ø ≈ 35 mm/Jahr',1,OR],['Meer steigt: ≈ 4 mm/Jahr',0.11,WAT]],'Vergleich pro Jahr',560);}]}),
 S({head:'Nicht nur das Meer steigt', say:S_say[5], cams:[{at:0,view:vWorld,fly:0.6}], pops:[sc=>wt(sc,'Grundwasser'),sc=>wt(sc,'Schwamm'),sc=>wt(sc,'nie')],
  over:[e=>{const {u,sc,ctx}=e; const tg=wt(sc,'Grundwasser'), tw=wt(sc,'abgepumpt'), ts=wt(sc,'Schwamm'), tn=wt(sc,'nie');
   pop(ctx,'Grundwasser',win(u,tg,tw,0.15),u,tg,Y-30,WAT,130); sponge(ctx,A(u,tw-0.3,0.3),u,tw+0.6); stamp(ctx,'KOMMT NIE ZURÜCK',A(u,tn,0.2),u,tn,Y,OR);}]}),
 // Kapitel 3
 S({head:'Jakarta', say:S_say[6], cams:[{at:0,view:vJava,fly:1.8},{at:sc=>wt(sc,'Dreizehn')-0.3,view:vJkt,fly:1.6}], pops:[sc=>wt(sc,'Delta'),sc=>wt(sc,'Dreizehn'),sc=>wt(sc,'Überschwemmungen')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const td=wt(sc,'Delta'), t13=wt(sc,'Dreizehn'); pulse(e,JKT,t,1,OR,11);
   for(let i=0;i<13;i++){const lon=106.62+i*0.045; riv(e,[[lon,-6.45],[lon+0.01,-6.3],[lon-0.005,-6.1]],A(u,t13+i*0.12,0.6),WAT,4);}
   pop(ctx,'flaches Delta auf Java',win(u,td,t13,0.15),u,td,Y,'#fff',96); counter(ctx,0,13,win(u,t13-0.3,wt(sc,'Überschwemmungen'),0.2),u,t13-0.3,Y,150,' Flüsse'); pop(ctx,'Hochwasser-Gefahr',A(u,wt(sc,'Überschwemmungen'),0.15),u,wt(sc,'Überschwemmungen'),Y,WAT,110);}],
  top:[e=>card(e.ctx,e.u,3,'Jakarta')]}),
 S({head:'Jakarta', say:S_say[7], cams:[{at:0,view:vJkt,fly:0.6}], pops:[sc=>wt(sc,'Brunnen'),sc=>wt(sc,'Siebzigerjahren'),sc=>wt(sc,'vier Meter')], swish:[sc=>wt(sc,'Folge')],
  over:[e=>{const {u,sc,ctx,t}=e; const tb=wt(sc,'Brunnen'), tf=wt(sc,'Folge'), tv=wt(sc,'vier Meter');
   for(let i=0;i<18;i++){const ll=[106.7+(i%6)*0.05,-6.12-Math.floor(i/6)*0.05]; const a=A(u,tb-0.5+i*0.06,0.3)*(1-A(u,tf,0.4)); if(a>0){const q=P(e,ll); ctx.save(); ctx.globalAlpha=a; ctx.fillStyle=WAT; ctx.fillRect(q[0]-6,q[1]-24,12,24); ctx.beginPath(); ctx.arc(q[0],q[1]-30,9,0,7); ctx.fill(); ctx.restore();}}
   pop(ctx,'eigene Brunnen',win(u,tb-0.4,tf,0.15),u,tb-0.4,Y,'#fff',120); profile(ctx,A(u,tf,0.3),u,tf+0.3,4,'Nord-Jakarta: bis zu −4 m'); pop(ctx,'seit den 1970ern',win(u,wt(sc,'Siebzigerjahren'),tv,0.15),u,wt(sc,'Siebzigerjahren'),Y-60,'#fff',90); pop(ctx,'bis zu 4 m',A(u,tv,0.15),u,tv,Y-60,OR,130);}]}),
 S({head:'Jakarta', say:S_say[8], cams:[{at:0,view:vJkt,fly:0.6}], pops:[sc=>wt(sc,'vierzig'),sc=>wt(sc,'dreieinhalb'),sc=>wt(sc,'doppelt')],
  over:[e=>{const {u,sc,ctx,t}=e; const tv=wt(sc,'vierzig'), td=wt(sc,'dreieinhalb'), tk=wt(sc,'Küste'), tp=wt(sc,'doppelt');
   poly(e,[[106.68,-6.08],[106.98,-6.08],[106.98,-6.17],[106.88,-6.2],[106.75,-6.19],[106.68,-6.15]],'rgba(63,169,255,0.45)',A(u,tv,0.6),'#fff');
   counter(ctx,0,40,win(u,tv-0.3,td,0.2),u,tv-0.3,Y,150,' %'); chip(ctx,'der Stadt liegen unter dem Meeresspiegel',CY_,win(u,tv,td,0.25),'#fff','rgba(63,169,255,0.95)');
   pop(ctx,'Ø ≈ 3,5 cm pro Jahr',win(u,td,tp,0.15),u,td,Y,OR,110); chip(ctx,'Quelle: BRIN (indonesische Forschungsagentur)',CY_,win(u,td+0.4,tk,0.25),'#fff','rgba(6,20,40,0.88)',30); pop(ctx,'Küste: bis ≈ 7 cm',A(u,tp,0.15),u,tp,Y,OR,120);}]}),
 S({head:'Jakarta', say:S_say[9], cams:[{at:0,view:vJava,fly:1.8}], pops:[sc=>wt(sc,'Schutzmauer'),sc=>wt(sc,'500'),sc=>wt(sc,'warnen')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'Schutzmauer'), t5=wt(sc,'500'), tw=wt(sc,'warnen'); line(e,WALL,'#C9D3DC',A(u,ts,2.0),10); pulse(e,JKT,t,1,OR,10);
   pop(ctx,'Riesige Schutzmauer',win(u,ts,t5,0.15),u,ts,Y,'#fff',110); counter(ctx,0,500,win(u,t5-0.3,tw,0.2),u,t5-0.3,Y,150,' km'); chip(ctx,'„Giant Sea Wall“ entlang der Nordküste Javas (geplant)',CY_,win(u,t5,tw,0.25));
   sides(ctx,A(u,tw,0.3),u,tw,tw+0.6,['MAUER','schützt vor','dem Meer'],['ABER','Boden sinkt weiter,','solange gepumpt wird']);}]}),
 // Kapitel 4
 S({head:'Mexiko-Stadt', say:S_say[10], cams:[{at:0,view:vWorld},{at:0.3,view:vMexW,fly:2.4}], pops:[sc=>wt(sc,'2.000'),sc=>wt(sc,'schneller')], swish:[0.3],
  over:[e=>{const {u,sc,ctx,t}=e; pulse(e,MEX,t,A(u,1.5,0.3),OR,11); tag(e,MEX,'Mexiko-Stadt',A(u,1.8,0.3),0,-50,'#fff',32);
   pop(ctx,'kein Meer in Sicht',win(u,0.6,wt(sc,'2.000'),0.15),u,0.6,Y,'#fff',110); counter(ctx,0,2240,win(u,wt(sc,'2.000')-0.3,wt(sc,'schneller'),0.2),u,wt(sc,'2.000')-0.3,Y,140,' m Höhe'); pop(ctx,'sinkt schneller als Jakarta',A(u,wt(sc,'schneller'),0.15),u,wt(sc,'schneller'),Y,OR,90);}],
  top:[e=>card(e.ctx,e.u,4,'Mexiko-Stadt')]}),
 S({head:'Mexiko-Stadt', say:S_say[11], cams:[{at:0,view:vMex,fly:1.8}], pops:[sc=>wt(sc,'See'),sc=>wt(sc,'Tenochtitlan'),sc=>wt(sc,'Spanier'),sc=>wt(sc,'Tonboden')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'See'), tt=wt(sc,'Tenochtitlan'), tsp=wt(sc,'Spanier'), tb=wt(sc,'Tonboden');
   poly(e,TEX,'rgba(63,169,255,0.55)',A(u,ts,0.6)*(1-0.7*A(u,tsp+0.6,1.4)),'#fff'); tag(e,[-99.05,19.5],'Texcoco-See',A(u,ts+0.3,0.3)*(1-A(u,tt-0.2,0.3)),0,-60,'#fff',32); pulse(e,[-99.13,19.43],t,A(u,tt,0.3),GO,10); tag(e,[-99.13,19.43],'Tenochtitlan',A(u,tt,0.3)*(1-A(u,tsp,0.3)),0,-46,GO,30);
   pop(ctx,'gebaut auf einem See',win(u,ts,tt,0.15),u,ts,Y,'#fff',100); pop(ctx,'Hauptstadt der Azteken',win(u,tt,tsp,0.15),u,tt,Y,GO,96); pop(ctx,'trockengelegt',win(u,tsp,tb,0.15),u,tsp,Y,'#fff',120); pop(ctx,'weicher Tonboden',A(u,tb,0.15),u,tb,Y,OR,110);}]}),
 S({head:'Mexiko-Stadt', say:S_say[12], cams:[{at:0,view:vMex,fly:0.6}], pops:[sc=>wt(sc,'zwanzig'),sc=>wt(sc,'NASA'),sc=>wt(sc,'25')],
  over:[e=>{const {u,sc,ctx,t}=e; const tz=wt(sc,'zwanzig'), tn=wt(sc,'NASA'), t25=wt(sc,'25');
   counter(ctx,0,20,win(u,tz-0.3,tn,0.2),u,tz-0.3,Y,150,' Mio.+'); chip(ctx,'Menschen im Großraum, viel Wasser aus dem Boden',CY_,win(u,tz,tn,0.25));
   for(let i=0;i<10;i++){const ll=[-99.18+(i%5)*0.04,19.38+Math.floor(i/5)*0.06]; const a=A(u,tn+i*0.1,0.3); if(a>0) ripple(e,ll,a*0.8,'#1C57D6');}
   pop(ctx,'NASA-Satellit NISAR',win(u,tn,t25,0.15),u,tn,Y,'#fff',100); counter(ctx,0,25,A(u,t25-0.3,0.2),u,t25-0.3,Y,150,' cm/Jahr'); chip(ctx,'in manchen Stadtteilen',CY_,A(u,t25,0.25),'#fff','rgba(255,122,61,0.95)');}]}),
 S({head:'Mexiko-Stadt', say:S_say[13], cams:[{at:0,view:vMex,fly:0.6}], pops:[sc=>wt(sc,'schief'),sc=>wt(sc,'Flughafen'),sc=>wt(sc,'verdurstet')], swish:[sc=>wt(sc,'gleichzeitig')],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'schief'), tf=wt(sc,'Flughafen'), tg=wt(sc,'gleichzeitig'), tv=wt(sc,'verdurstet');
   const ka=win(u,ts-0.4,tf,0.3); if(ka>0){ctx.save(); ctx.globalAlpha=ka; ctx.translate(W/2,820); ctx.rotate(-0.12*eout(clamp((u-ts)/0.8))); ctx.fillStyle='#C9B79C'; ctx.fillRect(-180,-300,360,300); ctx.fillRect(-230,-420,90,420); ctx.fillRect(140,-420,90,420); ctx.restore(); pop(ctx,'Kirchen stehen schief',ka,u,ts-0.4,Y,'#fff',110);}
   pulse(e,AIR,t,A(u,tf,0.3),OR,10); tag(e,AIR,'Flughafen',A(u,tf,0.3),0,-48,'#fff',30); pop(ctx,'selbst der Flughafen',win(u,tf,tg,0.15),u,tf,Y,OR,100);
   sides(ctx,A(u,tg,0.3),u,tg,tg+1.2,['PARADOX','Gebaut auf','einem See …'],['… UND TROTZDEM','immer wieder','zu wenig Wasser']); stamp(ctx,'VERDURSTET',A(u,tv,0.2),u,tv,Y,OR);}]}),
 // Kapitel 5
 S({head:'Venedig', say:S_say[14], cams:[{at:0,view:vVenW,fly:2.0},{at:1.6,view:vVen,fly:1.6}], pops:[sc=>wt(sc,'berühmteste'),sc=>wt(sc,'andere')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; pulse(e,VEN,t,1,GO,11); tag(e,VEN,'Venedig',A(u,0.4,0.3),0,-50,'#fff',34); pop(ctx,'Stadt im Wasser',win(u,0.3,wt(sc,'andere'),0.15),u,0.3,Y,'#fff',120); pop(ctx,'… aber anders',A(u,wt(sc,'andere'),0.15),u,wt(sc,'andere'),Y,GO,120);}],
  top:[e=>card(e.ctx,e.u,5,'Venedig')]}),
 S({head:'Venedig', say:S_say[15], cams:[{at:0,view:vVen,fly:0.6}], pops:[sc=>wt(sc,'verboten'),sc=>wt(sc,'Millimeter'),sc=>wt(sc,'1897'),sc=>wt(sc,'Hälfte')], swish:[sc=>wt(sc,'1897')],
  over:[e=>{const {u,sc,ctx,t}=e; const tv=wt(sc,'verboten'), tm=wt(sc,'Millimeter'), t97=wt(sc,'1897'), th=wt(sc,'Hälfte'); pulse(e,VEN,t,1,GO,10);
   pop(ctx,'Industrie pumpt Grundwasser',win(u,0.3,tv,0.15),u,0.3,Y,'#fff',88); stamp(ctx,'1970er: VERBOTEN',win(u,tv,tm,0.2),u,tv,Y+40,GO); pop(ctx,'heute: 1–2 mm/Jahr',win(u,tm,t97,0.15),u,tm,Y,GR,110);
   bars(ctx,A(u,t97,0.3),u,t97,[['1897–1983: Wasser ≈ +23 cm',1,WAT],['davon Absinken ≈ 12 cm',0.52,OR],['davon Meer ≈ 11 cm',0.48,CY2]],'relativ zur Stadt',560); pop(ctx,'etwa die Hälfte: Absinken',A(u,th,0.15),u,th,Y,OR,90);}]}),
 S({head:'Venedig', say:S_say[16], cams:[{at:0,view:VL(12.36,45.35,3.2),fly:1.4}], pops:[sc=>wt(sc,'2020'),sc=>wt(sc,'78'),sc=>wt(sc,'Sturmflut'),sc=>wt(sc,'oft')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const t20=wt(sc,'2020'), t78=wt(sc,'78'), ts=wt(sc,'Sturmflut'), to=wt(sc,'oft');
   GATES.forEach((g,i)=>{pulse(e,g,t,A(u,t78+i*0.3,0.3),CY2,10); tag(e,g,['Lido','Malamocco','Chioggia'][i],A(u,t78+i*0.3,0.3),110,0,'#fff',28);});
   pop(ctx,'steigendes Meer',win(u,0.2,t20,0.15),u,0.2,Y,WAT,110); pop(ctx,'seit 2020: MOSE',win(u,t20,t78,0.15),u,t20,Y,'#fff',110); counter(ctx,0,78,win(u,t78-0.3,ts,0.2),u,t78-0.3,Y,150,' Tore');
   pop(ctx,'bei Sturmflut hoch',win(u,ts,to,0.15),u,ts,Y,'#fff',110); pop(ctx,'bald sehr oft?',A(u,to,0.15),u,to,Y,OR,120);}]}),
 // Kapitel 6
 S({head:'Ein weltweites Problem', say:S_say[17], cams:[{at:0,view:vAsia,fly:2.0}], pops:[sc=>wt(sc,'Bangkok'),sc=>wt(sc,'Manila'),sc=>wt(sc,'Mekong')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const tb=wt(sc,'Bangkok'), tm=wt(sc,'Manila'), tk=wt(sc,'Mekong');
   [[BKK,'Bangkok',tb],[MNL,'Manila',tm],[MKG,'Mekong-Delta',tk],[JKT,'Jakarta',tb]].forEach(([ll,n,t0])=>{pulse(e,ll,t,A(u,t0,0.3),OR,10); tag(e,ll,n,A(u,t0,0.3),0,-48,'#fff',30);});
   bars(ctx,A(u,tb,0.3),u,tb,[['Manila: > 10 cm',1,OR],['Mekong-Delta: ≈ 7 cm',0.7,OR],['Jakarta: Ø ≈ 3,5 cm',0.35,OR],['Bangkok: > 1 cm',0.12,OR]].filter((r,i)=>u>[tm,tk,tb,tb][i]),'Absinken pro Jahr (teils)',520);}],
  top:[e=>card(e.ctx,e.u,6,'Ein weltweites Problem')]}),
 S({head:'Ein weltweites Problem', say:S_say[18], cams:[{at:0,view:vWorld,fly:1.8}], pops:[sc=>wt(sc,'Großteil'),sc=>wt(sc,'Asien'),sc=>wt(sc,'Teufelskreis')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const tg=wt(sc,'Großteil'), ta=wt(sc,'Asien'), tt=wt(sc,'Teufelskreis'); cityPulses(e,A(u,0.2,1.0),t);
   counter(ctx,0,71,win(u,tg-0.3,ta,0.2),u,tg-0.3,Y,150,' %'); chip(ctx,'der Küstenbevölkerung lebt auf absinkendem Boden (Studie)',CY_,win(u,tg,ta,0.25),'#fff','rgba(255,122,61,0.95)',34);
   pop(ctx,'vor allem in Asien',win(u,ta,tt,0.15),u,ta,Y,'#fff',110);
   const cx=W/2, cy=700, R=150, a=A(u,tt,0.3); if(a>0){ctx.save(); ctx.globalAlpha=a; rr(ctx,cx-520,cy-230,1040,460,30); ctx.fillStyle='rgba(6,20,40,0.88)'; ctx.fill(); const items=['mehr Menschen','mehr Grundwasser','Boden sinkt']; items.forEach((s,i)=>{const an=-Math.PI/2+i*2.094+u*0.6; const x=cx+Math.cos(an)*R*1.6, y=cy+Math.sin(an)*R; ctx.fillStyle=OR; ctx.font=`800 40px ${FD}`; ctx.textAlign='center'; ctx.fillText(s,x,y);}); ctx.strokeStyle='rgba(255,255,255,0.5)'; ctx.lineWidth=4; ctx.beginPath(); ctx.ellipse(cx,cy,R*1.6,R,0,0,6.283); ctx.stroke(); ctx.restore(); pop(ctx,'Teufelskreis',1,u,tt,Y-60,OR,110);}}]}),
 // Kapitel 7
 S({head:'Es geht auch anders', say:S_say[19], cams:[{at:0,view:vWorld},{at:0.2,view:vJap,fly:2.4}], pops:[sc=>wt(sc,'stoppen'),sc=>wt(sc,'Tokio')], swish:[0.2],
  over:[e=>{const {u,sc,ctx,t}=e; pulse(e,TYO,t,A(u,wt(sc,'Tokio'),0.3),GR,11); tag(e,TYO,'Tokio',A(u,wt(sc,'Tokio'),0.3),0,-50,'#fff',36); pop(ctx,'Man kann es stoppen',win(u,wt(sc,'stoppen')-0.3,wt(sc,'Tokio'),0.15),u,wt(sc,'stoppen')-0.3,Y,GR,110); pop(ctx,'Tokio',A(u,wt(sc,'Tokio'),0.15),u,wt(sc,'Tokio'),Y,'#fff',150);}],
  top:[e=>card(e.ctx,e.u,7,'Es geht auch anders')]}),
 S({head:'Tokio', say:S_say[20], cams:[{at:0,view:vTyo,fly:1.6}], pops:[sc=>wt(sc,'Grundwasser'),sc=>wt(sc,'viereinhalb'),sc=>wt(sc,'Viertel')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; const tg=wt(sc,'Grundwasser'), tv=wt(sc,'viereinhalb'), tq=wt(sc,'Viertel'); pulse(e,KOTO,t,A(u,tv,0.3),OR,10); tag(e,KOTO,'Kōtō',A(u,tv,0.3),0,-46,'#fff',30);
   pop(ctx,'auch Tokio pumpte',win(u,0.2,tv-0.3,0.15),u,0.2,Y,'#fff',110); profile(ctx,A(u,tv-0.3,0.3),u,tv,4.5,'Osten Tokios: bis zu −4,5 m'); pop(ctx,'bis zu 4,5 m',win(u,tv,tq,0.15),u,tv,Y-60,OR,120); pop(ctx,'unter dem Meeresspiegel',A(u,tq,0.15),u,tq,Y-60,'#fff',90);}]}),
 S({head:'Tokio', say:S_say[21], cams:[{at:0,view:vTyo,fly:0.6},{at:sc=>wt(sc,'Jakarta')-0.6,view:VL(122,10,60),fly:2.0}], pops:[sc=>wt(sc,'Notbremse'),sc=>wt(sc,'Gesetze'),sc=>wt(sc,'Stillstand'),sc=>wt(sc,'Jakarta')], swish:[sc=>wt(sc,'Jakarta')-0.6],
  over:[e=>{const {u,sc,ctx,t}=e; const tn=wt(sc,'Notbremse'), tg=wt(sc,'Gesetze'), ts=wt(sc,'Stillstand'), tj=wt(sc,'Jakarta');
   pop(ctx,'1960er: Notbremse',win(u,tn-0.6,tg,0.15),u,tn-0.6,Y,'#fff',110); chip(ctx,'Gesetze gegen das Abpumpen · Leitungen · Deiche',CY_,win(u,tg,ts,0.25),'#0B1C2A','rgba(127,203,106,0.96)');
   gauge(ctx,1650,820,320,win(u,tg,tj,0.3),1-0.9*A(u,tg,2.0),'Absinken'); pop(ctx,'fast gestoppt',win(u,ts,tj,0.15),u,ts,Y,GR,120);
   const q0=P(e,TYO), q1=P(e,JKT); if(q0&&q1){const k=A(u,tj,1.2); if(k>0){ctx.save(); ctx.strokeStyle=GR; ctx.lineWidth=6; ctx.setLineDash([16,10]); ctx.beginPath(); ctx.moveTo(q0[0],q0[1]); ctx.lineTo(q0[0]+(q1[0]-q0[0])*k,q0[1]+(q1[1]-q0[1])*k); ctx.stroke(); ctx.restore();}} pulse(e,JKT,t,A(u,tj+0.8,0.3),OR,10);
   pop(ctx,'Japan hilft Jakarta',A(u,tj,0.15),u,tj,Y,GR,110);}]}),
 // Kapitel 8
 S({head:'Was bleibt?', say:S_say[22], cams:[{at:0,view:vWorld,fly:1.8}], pops:[sc=>wt(sc,'nicht zurück'),sc=>wt(sc,'anheben'),sc=>wt(sc,'verhindern')], swish:[0],
  over:[e=>{const {u,sc,ctx,t}=e; cityPulses(e,1,t); stamp(ctx,'KOMMT NICHT ZURÜCK',win(u,wt(sc,'nicht zurück')-0.3,wt(sc,'anheben'),0.2),u,wt(sc,'nicht zurück')-0.3,Y+20,OR);
   pop(ctx,'nicht wieder anheben',win(u,wt(sc,'anheben'),wt(sc,'verhindern'),0.15),u,wt(sc,'anheben'),Y,'#fff',110); pop(ctx,'nur stoppen',A(u,wt(sc,'verhindern'),0.15),u,wt(sc,'verhindern'),Y,GR,130);}],
  top:[e=>card(e.ctx,e.u,8,'Was bleibt?')]}),
 S({head:'Was bleibt?', say:S_say[23], cams:[{at:0,view:vWorld,fly:0.6}], pops:[sc=>wt(sc,'weniger'),sc=>wt(sc,'Leitungswasser'),sc=>wt(sc,'Aufgabe')],
  over:[e=>{const {u,sc,ctx,t}=e; cityPulses(e,1,t); const tw=wt(sc,'weniger'), tl=wt(sc,'Leitungswasser'), ta=wt(sc,'Aufgabe');
   chip(ctx,'1 · weniger Grundwasser abpumpen',560,A(u,tw,0.25),'#0B1C2A','rgba(127,203,106,0.96)'); chip(ctx,'2 · Leitungswasser für alle',660,A(u,tl,0.25),'#0B1C2A','rgba(127,208,255,0.96)');
   pop(ctx,'klingt einfach …',win(u,0.2,ta,0.15),u,0.2,Y,'#fff',110); pop(ctx,'riesige Aufgabe',A(u,ta,0.15),u,ta,Y,OR,120);}]}),
 S({head:'Was denkst du?', say:S_say[24], cams:[{at:0,view:vWorld,fly:0.6}], pops:[sc=>wt(sc,'Mauern'),sc=>wt(sc,'umzuziehen'),sc=>wt(sc,'abonnier')],
  over:[e=>{const {u,sc,ctx,t}=e; cityPulses(e,1-A(u,wt(sc,'abonnier')-0.5,0.4),t);
   sides(ctx,1-A(u,wt(sc,'abonnier')-0.5,0.4),u,wt(sc,'Mauern')-0.6,wt(sc,'Oder'),['OPTION 1','Mauern und Tore','bauen'],['OPTION 2','wie Indonesien','umziehen']);
   chip(ctx,'Schreib es in die Kommentare',CY_,win(u,wt(sc,'Kommentare'),wt(sc,'abonnier'),0.25),'#fff','rgba(229,72,77,0.95)'); subscribe(ctx,A(u,wt(sc,'abonnier')-0.3,0.4));}]}),
];
return {tag:'GEOFY · DOKU #3', scenes, wt};
}
