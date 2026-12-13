// Geofy Doku 5 – Inseln aus dem Nichts (16:9) – Länder, die es nicht mehr gibt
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
function poly(e,pts,col,a,stroke){if(a<=0) return; const {ctx}=e; ctx.save(); ctx.globalAlpha=a; ctx.beginPath(); pts.forEach((p,i)=>{const q=P(e,p); i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}); ctx.closePath(); ctx.fillStyle=col; ctx.fill(); if(stroke){ctx.setLineDash([12,8]); ctx.strokeStyle=stroke; ctx.lineWidth=3; ctx.stroke();} ctx.restore();}
const {pop,counter,flash,badge,stamp,xmark,bars,gauge,ripple}=fx;
const W=KV.W, H=KV.H, Y=330, CY_=930;
const VL=(lon,lat,w)=>({lon,lat,scale:1700/(w*Math.PI/180)});
const WAT='#3FA9FF', CY2='#7FD0FF', GR='#7FCB6A', SAND='#E8CF96';
const ALM=[5.22,52.37], LEL=[5.47,52.52], DXB=[55.14,25.11], SIN=[103.82,1.35], JUR=[103.70,1.265], HKG=[113.92,22.31], KIX=[135.24,34.43], MCO_=[7.42,43.735], MLE=[73.51,4.175], HUL=[73.54,4.215];
const FLEVO=[[5.12,52.33],[5.35,52.27],[5.6,52.35],[5.85,52.47],[5.87,52.56],[5.75,52.62],[5.55,52.6],[5.42,52.53],[5.22,52.45]];
const ZZ=[[4.98,52.38],[5.1,52.3],[5.4,52.25],[5.85,52.45],[5.9,52.62],[5.65,52.75],[5.65,52.85],[5.4,52.95],[5.2,53.05],[5.05,52.95],[5.1,52.65],[5.0,52.55]];
const DIKE=[[4.98,52.93],[5.36,53.07]];
const REEFS=[[112.89,9.55],[114.08,10.92],[115.53,9.9],[114.28,9.72],[112.86,8.86],[114.22,10.21],[114.3,9.93]];
const vWorld=VL(60,20,200), vNL=VL(5.4,52.55,3.2), vNLw=VL(5.5,52.2,9), vGulf=VL(54.5,25.3,8), vSin=VL(103.82,1.35,1.8), vSEA=VL(108,10,40), vAsiaE=VL(122,22,50), vSCS=VL(113.8,10.4,9), vMdv=VL(73.5,4.0,6), vEur=VL(10,48,22);
const vG=vWorld;
function panel(ctx,a,x,y,w,h){ctx.globalAlpha=a; rr(ctx,x,y,w,h,30); ctx.fillStyle='rgba(6,20,40,0.9)'; ctx.fill();}
function palm(ctx,a,u,t0){if(a<=0) return; const k=clamp((u-t0)/3.2); const cx=W/2, cy=640; ctx.save(); panel(ctx,a,560,330,800,620); ctx.fillStyle='rgba(63,169,255,0.35)'; ctx.fillRect(580,350,760,580);
 ctx.fillStyle=SAND; ctx.strokeStyle='rgba(255,255,255,0.6)'; ctx.lineWidth=2;
 const tk=clamp(k*4); ctx.fillRect(cx-14,cy+250-260*tk,28,260*tk); // Stamm
 for(let i=0;i<16;i++){const fk=clamp(k*4-1-i*0.12); if(fk<=0) continue; const side=i<8?-1:1, j=i%8; const yy=cy+40-j*34; ctx.beginPath(); ctx.moveTo(cx,yy); ctx.lineTo(cx+side*(60+j*14+120)*fk,yy-30-j*6); ctx.lineWidth=14; ctx.strokeStyle=SAND; ctx.stroke();}
 const ck=clamp(k*4-3); if(ck>0){ctx.beginPath(); ctx.arc(cx,cy-60,300,Math.PI*(1.05),Math.PI*(1.05+0.9*ck)); ctx.lineWidth=18; ctx.strokeStyle='#C9B79C'; ctx.stroke();}
 ctx.fillStyle='#fff'; ctx.font=`800 34px ${FD}`; ctx.textAlign='center'; ctx.fillText('Palm Jumeirah (vereinfacht)',cx,910); ctx.restore();}
function worldIsl(e,a){if(a<=0) return; const {ctx}=e; ctx.save(); panel(ctx,a,560,330,800,560); ctx.fillStyle='rgba(63,169,255,0.45)'; ctx.fillRect(580,350,760,520); const pr=d3.geoEquirectangular().fitExtent([[620,380],[1300,840]],{type:'Sphere'}); const pa=d3.geoPath(pr,ctx);
 ctx.save(); ctx.beginPath(); ctx.rect(580,350,760,520); ctx.clip(); ctx.beginPath(); for(const f of KV.byId().values()) pa(f); ctx.fillStyle=SAND; ctx.fill();
 ctx.strokeStyle='rgba(63,169,255,1)'; ctx.lineWidth=5; for(let x=590;x<1340;x+=22){ctx.beginPath(); ctx.moveTo(x,350); ctx.lineTo(x,870); ctx.stroke();} for(let y=360;y<870;y+=22){ctx.beginPath(); ctx.moveTo(580,y); ctx.lineTo(1340,y); ctx.stroke();} ctx.restore();
 ctx.fillStyle='#fff'; ctx.font=`800 34px ${FD}`; ctx.textAlign='center'; ctx.fillText('The World: ≈ 300 Inseln (vereinfacht)',W/2,875); ctx.restore();}
function grains(ctx,a){if(a<=0) return; ctx.save(); panel(ctx,a,260,360,1400,500); [[560,'Wüstensand: rund',true],[1360,'Flusssand: kantig',false]].forEach(([cx,lab,round])=>{for(let i=0;i<14;i++){const x=cx-220+(i%5)*110, y=470+Math.floor(i/5)*100; ctx.fillStyle=SAND; ctx.beginPath(); if(round){ctx.arc(x,y,40,0,7);} else {for(let k=0;k<6;k++){const an=k/6*6.283+i; const r=30+((i*7+k*13)%20); ctx.lineTo(x+Math.cos(an)*r,y+Math.sin(an)*r);} ctx.closePath();} ctx.fill();} ctx.fillStyle='#fff'; ctx.font=`800 40px ${FD}`; ctx.textAlign='center'; ctx.fillText(lab,cx,820);}); ctx.restore();}
function heights(ctx,a,u,t0){if(a<=0) return; const k=eout(clamp((u-t0)/1.2)); ctx.save(); panel(ctx,a,1180,300,560,560); const base=780; ctx.fillStyle='rgba(63,169,255,0.5)'; ctx.fillRect(1200,base-40,520,80);
 [[1330,1,'Malé ≈ 1 m','#9AA7B4'],[1580,2,'Hulhumalé ≈ 2 m',GR]].forEach(([x,m,lab,col],i)=>{const hh=m*150*(i?k:1); ctx.fillStyle=col; ctx.fillRect(x-80,base-hh,160,hh+60); ctx.fillStyle='#fff'; ctx.font=`800 30px ${FD}`; ctx.textAlign='center'; ctx.fillText(lab,x,base-hh-20);});
 ctx.fillStyle=CY2; ctx.font=`700 24px ${KV.FM}`; ctx.textAlign='left'; ctx.fillText('MEERESSPIEGEL',1210,base-50); ctx.restore();}
const S=(o)=>Object.assign({noSubs:true,swish:[],pops:[]},o);
const scenes=[
 // Kapitel 1
 S({head:'Inseln aus dem Nichts', headInstant:true, say:S_say[0], cams:[{at:0,view:vNLw},{at:0.3,view:vNL,fly:2.2}], swish:[0.3], pops:[sc=>wt(sc,'Meer'),sc=>wt(sc,'400.000'),sc=>wt(sc,'größte künstliche')],
  under:[e=>{const {u,sc}=e; fill(e,'NLD','#ffffff',0.22,2); const tm=wt(sc,'Meer'), th=wt(sc,'Heute'); poly(e,FLEVO,'rgba(63,169,255,0.75)',win(u,0.2,th+0.4,0.3)); poly(e,FLEVO,'rgba(127,203,106,0.65)',A(u,th,0.8));}],
  over:[e=>{const {u,sc,ctx,t}=e; const tm=wt(sc,'Meer'), th=wt(sc,'Heute'), t4=wt(sc,'400.000'), tf=wt(sc,'Flevoland'), tg=wt(sc,'größte künstliche');
   pop(ctx,'vor 100 Jahren: Meer',win(u,0.2,th,0.15),u,0.2,Y,WAT,110); pop(ctx,'heute: Land',win(u,th,t4-0.3,0.15),u,th,Y,GR,120); counter(ctx,0,400000,win(u,t4-0.3,tf,0.2),u,t4-0.3,Y,130,' Menschen');
   tag(e,[5.5,52.45],'Flevoland',A(u,tf,0.3),0,0,'#fff',40); pulse(e,[4.9,52.37],t,A(u,0.6,0.3),'#fff',7); tag(e,[4.9,52.37],'Amsterdam',A(u,0.6,0.3),-90,0,'#fff',28); stamp(ctx,'GRÖSSTE KÜNSTLICHE INSEL',A(u,tg,0.2),u,tg,Y+40,GO);}]}),
 S({head:'Inseln aus dem Nichts', say:S_say[1], cams:[{at:0,view:vNL,fly:0.6},{at:0.3,view:vWorld,fly:2.2}], swish:[0.3], pops:[sc=>wt(sc,'Ackerland'),sc=>wt(sc,'Macht'),sc=>wt(sc,'verschwindet')],
  over:[e=>{const {u,sc,ctx,t}=e; const ta=wt(sc,'Ackerland'), tl=wt(sc,'Luxushotels'), tf=wt(sc,'Flughäfen'), tm=wt(sc,'Macht'), tv=wt(sc,'verschwindet');
   [[LEL,'Ackerland',ta,GR],[DXB,'Luxushotels',tl,GO],[KIX,'Flughäfen',tf,CY2],[[114,10],'Macht',tm,PK],[MLE,'Schutz',tv,OR]].forEach(([ll,n,t0,c])=>{pulse(e,ll,t,A(u,t0,0.3),c,11); tag(e,ll,n,A(u,t0,0.3),0,-50,'#fff',30);});
   pop(ctx,'Land aus dem Meer',win(u,0.2,ta,0.15),u,0.2,Y,'#fff',110); pop(ctx,'… weil die alte Insel verschwindet',A(u,tv-0.6,0.15),u,tv-0.6,Y,OR,76);}]}),
 S({head:'Inseln aus dem Nichts', say:S_say[2], cams:[{at:0,view:vWorld,fly:0.6}], pops:[sc=>wt(sc,'Sand'),sc=>wt(sc,'knapp')],
  over:[e=>{const {u,sc,ctx}=e; const ts=wt(sc,'Sand'), tk=wt(sc,'knapp'), tr=wt(sc,'Reihe'); grains(ctx,win(u,ts,tr,0.3)*0.0);
   pop(ctx,'Sand',win(u,ts-0.3,tk,0.15),u,ts-0.3,Y,SAND,170); stamp(ctx,'WIRD KNAPP',win(u,tk,tr+1,0.2),u,tk,Y+40,OR); pop(ctx,'der Reihe nach …',A(u,tr,0.15),u,tr,Y,'#fff',100);}]}),
 // Kapitel 2
 S({head:'Ein Land holt sich das Meer zurück', say:S_say[3], cams:[{at:0,view:vEur,fly:0.6},{at:0.3,view:vNLw,fly:2.0}], swish:[0.3], pops:[sc=>wt(sc,'Meeresspiegel'),sc=>wt(sc,'Deiche')],
  under:[e=>{fill(e,'NLD',OR,0.5,3);}],
  over:[e=>{const {u,sc,ctx}=e; const tm=wt(sc,'Meeresspiegel'), td=wt(sc,'Deiche'); pop(ctx,'Weltmeister im Land-Gewinnen',win(u,0.3,tm,0.15),u,0.3,Y,'#fff',84);
   pop(ctx,'viel Land unter dem Meeresspiegel',win(u,tm,td,0.15),u,tm,Y,WAT,80); chip(ctx,'Deiche · Pumpen · Kanäle',CY_,A(u,td,0.25));}],
  top:[e=>card(e.ctx,e.u,2,'Ein Land holt sich das Meer zurück')]}),
 S({head:'Die Zuiderzee', say:S_say[4], cams:[{at:0,view:vNLw,fly:0.6},{at:0.6,view:vNL,fly:1.8}], pops:[sc=>wt(sc,'Zuiderzee'),sc=>wt(sc,'5.000'),sc=>wt(sc,'Sturmfluten')],
  under:[e=>{const {u,sc}=e; fill(e,'NLD','#ffffff',0.22,2); poly(e,ZZ,'rgba(63,169,255,0.7)',A(u,wt(sc,'Zuiderzee')-0.3,0.6));}],
  over:[e=>{const {u,sc,ctx}=e; const tz=wt(sc,'Zuiderzee'), t5=wt(sc,'5.000'), ts=wt(sc,'Sturmfluten'); tag(e,[5.4,52.7],'Zuiderzee',A(u,tz,0.3),0,0,'#fff',40);
   counter(ctx,0,5000,win(u,t5-0.3,ts,0.2),u,t5-0.3,Y,140,' km²'); pop(ctx,'Sturmfluten, Tausende Tote',A(u,ts,0.15),u,ts,Y,OR,90); if(u>ts) flash(ctx,u,ts);}]}),
 S({head:'Der Abschlussdeich', say:S_say[5], cams:[{at:0,view:vNL,fly:0.6}], pops:[sc=>wt(sc,'1932'),sc=>wt(sc,'32 Kilometer'),sc=>wt(sc,'Süßwassersee')],
  under:[e=>{const {u,sc}=e; fill(e,'NLD','#ffffff',0.22,2); poly(e,ZZ,A(u,wt(sc,'Süßwassersee'),0.6)>0.5?'rgba(127,208,255,0.7)':'rgba(63,169,255,0.7)',1);}],
  over:[e=>{const {u,sc,ctx}=e; const t32=wt(sc,'1932'), tk=wt(sc,'32 Kilometer'), ts=wt(sc,'Süßwassersee'), tt=wt(sc,'trockenzulegen');
   line(e,DIKE,'#E8E2D6',A(u,t32,1.4),12); pop(ctx,'1932',win(u,t32-0.3,tk,0.15),u,t32-0.3,Y,'#fff',170); counter(ctx,0,32,win(u,tk-0.3,ts,0.2),u,tk-0.3,Y,140,' km Damm');
   tag(e,[5.17,53.0],'Abschlussdeich',A(u,tk,0.3),0,-50,'#fff',32); pop(ctx,'Salz → Süß',win(u,ts,tt,0.15),u,ts,Y,CY2,120); pop(ctx,'jetzt: trockenlegen',A(u,tt-0.3,0.15),u,tt-0.3,Y,GR,100);}]}),
 S({head:'Flevoland', say:S_say[6], cams:[{at:0,view:vNL,fly:0.6}], pops:[sc=>wt(sc,'1957'),sc=>wt(sc,'1968'),sc=>wt(sc,'1.000'),sc=>wt(sc,'1986')],
  under:[e=>{const {u,sc}=e; fill(e,'NLD','#ffffff',0.22,2); poly(e,ZZ,'rgba(127,208,255,0.6)',1); const t57=wt(sc,'1957'), t68=wt(sc,'1968'); poly(e,FLEVO.slice(2,8),'rgba(127,203,106,0.8)',A(u,t57,0.6)); poly(e,FLEVO,'rgba(127,203,106,0.8)',A(u,t68,0.6));}],
  over:[e=>{const {u,sc,ctx}=e; const tp=wt(sc,'pumpten'), t57=wt(sc,'1957'), t68=wt(sc,'1968'), t1=wt(sc,'1.000'), tb=wt(sc,'Berlins'), t86=wt(sc,'1986');
   pop(ctx,'Deiche bauen, Wasser abpumpen',win(u,0.2,t57,0.15),u,0.2,Y,'#fff',84); pop(ctx,'1957',win(u,t57,t68,0.15),u,t57,Y,GR,150); pop(ctx,'1968',win(u,t68,t1-0.3,0.15),u,t68,Y,GR,150);
   counter(ctx,0,970,win(u,t1-0.3,t86,0.2),u,t1-0.3,Y,140,' km²'); chip(ctx,'mehr als Berlin (≈ 891 km²)',CY_,win(u,tb,t86,0.25)); pop(ctx,'1986: eigene Provinz',A(u,t86,0.15),u,t86,Y,GO,100);}]}),
 S({head:'Almere', say:S_say[7], cams:[{at:0,view:VL(5.3,52.4,1.8),fly:1.6}], swish:[0], pops:[sc=>wt(sc,'Almere'),sc=>wt(sc,'200.000'),sc=>wt(sc,'Fische')],
  under:[e=>{fill(e,'NLD','#ffffff',0.22,2); poly(e,FLEVO,'rgba(127,203,106,0.6)',1);}],
  over:[e=>{const {u,sc,ctx,t}=e; const ta=wt(sc,'Almere'), t2=wt(sc,'200.000'), tf=wt(sc,'Fische'), tt=wt(sc,'tiefer'); pulse(e,ALM,t,A(u,ta,0.3),GO,12); tag(e,ALM,'Almere',A(u,ta,0.3),0,-52,'#fff',36);
   counter(ctx,0,200000,win(u,t2-0.3,tf,0.2),u,t2-0.3,Y,130,' Einwohner'); pop(ctx,'vor 70 Jahren: Fische',win(u,tf,tt,0.15),u,tf,Y,WAT,100); pop(ctx,'Land tiefer als das Wasser',A(u,tt,0.15),u,tt,Y,'#fff',90);}]}),
 // Kapitel 3
 S({head:'Palmen aus Sand', say:S_say[8], cams:[{at:0,view:vWorld},{at:0.3,view:vGulf,fly:2.4}], swish:[0.3], pops:[sc=>wt(sc,'Dubai'),sc=>wt(sc,'Strände'),sc=>wt(sc,'zu kurz')],
  under:[e=>{fill(e,'ARE',GO,A(e.u,wt(e.sc,'Dubai'),0.4)*0.5,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const td=wt(sc,'Dubai'), ts=wt(sc,'Strände'), tk=wt(sc,'zu kurz'); pulse(e,DXB,t,A(u,td,0.3),GO,12); tag(e,DXB,'Dubai',A(u,td,0.3),0,-52,'#fff',38);
   pop(ctx,'Strände statt Felder',win(u,ts,tk,0.15),u,ts,Y,SAND,110); pop(ctx,'Küste zu kurz',A(u,tk,0.15),u,tk,Y,OR,120);}],
  top:[e=>card(e.ctx,e.u,3,'Palmen aus Sand')]}),
 S({head:'Palm Jumeirah', say:S_say[9], cams:[{at:0,view:vGulf,fly:0.6}], pops:[sc=>wt(sc,'Palme'),sc=>wt(sc,'2001'),sc=>wt(sc,'94'),sc=>wt(sc,'Stahl')],
  over:[e=>{const {u,sc,ctx,t}=e; const tp=wt(sc,'Palme'), t01=wt(sc,'2001'), ts=wt(sc,'Schiffe'), t94=wt(sc,'94'), tst=wt(sc,'Stahl'); pulse(e,DXB,t,1,GO,10);
   palm(ctx,A(u,tp-0.4,0.3),u,ts); pop(ctx,'eine Insel als Palme',win(u,tp-0.3,t01,0.15),u,tp-0.3,Y-70,'#fff',96); pop(ctx,'Baustart 2001',win(u,t01,t94-0.3,0.15),u,t01,Y-70,GO,100);
   counter(ctx,0,94,win(u,t94-0.3,tst,0.2),u,t94-0.3,Y-70,120,' Mio. m³ Sand'); pop(ctx,'ohne Stahl und Beton',A(u,tst,0.15),u,tst,Y-70,SAND,90);}]}),
 S({head:'Palm Jumeirah', say:S_say[10], cams:[{at:0,view:vGulf,fly:0.6}], pops:[sc=>wt(sc,'70'),sc=>wt(sc,'nie fertig'),sc=>wt(sc,'2008')],
  over:[e=>{const {u,sc,ctx,t}=e; const t70=wt(sc,'70'), tv=wt(sc,'Villen'), tn=wt(sc,'nie fertig'), t08=wt(sc,'2008');
   palm(ctx,win(u,0,tn-0.3,0.3),u,-10); counter(ctx,0,72,win(u,t70-0.3,tv+1,0.2),u,t70-0.3,Y-70,130,' km neue Küste'); pop(ctx,'Villen · Hotels · Apartments',win(u,tv+1,tn,0.15),u,tv+1,Y-70,'#fff',80);
   [[54.98,24.98,'Palm Jebel Ali'],[55.29,25.30,'Palm Deira']].forEach(([lon,lat,n],i)=>{pulse(e,[lon,lat],t,A(u,tn+i*0.3,0.3),OR,10); tag(e,[lon,lat],n,A(u,tn+i*0.3,0.3),0,-48,'#fff',30);});
   pop(ctx,'zwei Palmen: nie fertig',win(u,tn,t08,0.15),u,tn,Y,OR,96); stamp(ctx,'2008: BAUSTOPP',A(u,t08,0.2),u,t08,Y+40,OR);}]}),
 S({head:'The World', say:S_say[11], cams:[{at:0,view:vGulf,fly:0.6},{at:sc=>wt(sc,'Monaco')-0.5,view:VL(7.42,43.73,2.0),fly:2.0}], swish:[sc=>wt(sc,'Monaco')-0.5], pops:[sc=>wt(sc,'The World'),sc=>wt(sc,'300'),sc=>wt(sc,'Monaco')],
  over:[e=>{const {u,sc,ctx,t}=e; const tw=wt(sc,'The World'), t3=wt(sc,'300'), tl=wt(sc,'leer'), tm=wt(sc,'Monaco'), t24=wt(sc,'2024');
   worldIsl(e,win(u,tw-0.3,tm-0.5,0.3)); pop(ctx,'The World',win(u,tw-0.3,t3,0.15),u,tw-0.3,Y-70,GO,110); counter(ctx,0,300,win(u,t3-0.3,tl,0.2),u,t3-0.3,Y-70,130,' Inseln'); pop(ctx,'viele fast leer',win(u,tl,tm-0.5,0.15),u,tl,Y-70,'#fff',100);
   pulse(e,MCO_,t,A(u,tm,0.3),PK,12); tag(e,MCO_,'Monaco',A(u,tm,0.3),0,-52,'#fff',36); pop(ctx,'2024: Monaco wächst ins Meer',A(u,t24-0.3,0.15),u,t24-0.3,Y,PK,80);}]}),
 // Kapitel 4
 S({head:'Das Land, das wächst', say:S_say[12], cams:[{at:0,view:vSEA,fly:0.6},{at:0.3,view:vSin,fly:2.2}], swish:[0.3], pops:[sc=>wt(sc,'Singapur'),sc=>wt(sc,'sechs'),sc=>wt(sc,'knapper')],
  under:[e=>{fill(e,'SGP',PK,A(e.u,wt(e.sc,'Singapur'),0.4)*0.6,3);}],
  over:[e=>{const {u,sc,ctx}=e; const ts=wt(sc,'Singapur'), t6=wt(sc,'sechs'), tk=wt(sc,'knapper'); tag(e,SIN,'Singapur',A(u,ts,0.3),0,0,'#fff',44);
   counter(ctx,0,6,win(u,t6-0.3,tk,0.2),u,t6-0.3,Y,150,' Mio. Menschen'); pop(ctx,'kaum Platz',A(u,tk,0.15),u,tk,Y,OR,130);}],
  top:[e=>card(e.ctx,e.u,4,'Das Land, das wächst')]}),
 S({head:'Singapur', say:S_say[13], cams:[{at:0,view:vSin,fly:0.6}], pops:[sc=>wt(sc,'1965'),sc=>wt(sc,'Viertel'),sc=>wt(sc,'730')],
  under:[e=>{fill(e,'SGP',PK,0.6,3);}],
  over:[e=>{const {u,sc,ctx}=e; const t65=wt(sc,'1965'), tv=wt(sc,'Viertel'), t58=wt(sc,'580'), t73=wt(sc,'730');
   pop(ctx,'wächst ins Meer',win(u,0.2,t65,0.15),u,0.2,Y,'#fff',110); pop(ctx,'seit 1965',win(u,t65,tv,0.15),u,t65,Y,GO,120); pop(ctx,'+ ein Viertel',win(u,tv,t58,0.15),u,tv,Y,GR,130);
   bars(ctx,A(u,t58,0.3),u,t58,[['1965: ≈ 580 km²',0.79,'#9AA7B4'],['heute: > 730 km²',1,PK]].filter((r,i)=>i==0||u>t73),'Fläche Singapurs',560);}]}),
 S({head:'Singapur', say:S_say[14], cams:[{at:0,view:vSin,fly:0.6}], pops:[sc=>wt(sc,'Jurong'),sc=>wt(sc,'Viel mehr Sand')],
  under:[e=>{fill(e,'SGP',PK,0.5,3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'Stadtteile'), tj=wt(sc,'Jurong'), tm=wt(sc,'mehrere'), tv=wt(sc,'Viel mehr Sand');
   chip(ctx,'Stadtteile · Industrie · Flughafen auf neuem Land',CY_,win(u,ts,tj,0.25)); pulse(e,[103.99,1.36],t,win(u,ts,tj,0.3),GO,10);
   pulse(e,JUR,t,A(u,tj,0.3),OR,12); tag(e,JUR,'Jurong Island',A(u,tj,0.3),0,60,'#fff',32);
   [[-30,-20],[25,-35],[40,10],[-10,25],[-45,5]].forEach(([dx,dy],i)=>{const q=P(e,JUR); if(!q) return; const k=A(u,tm,1.6); ctx.save(); ctx.globalAlpha=win(u,tj,tv,0.3); ctx.fillStyle=SAND; ctx.beginPath(); ctx.arc(q[0]+dx*(1-k),q[1]+dy*(1-k),16+8*k,0,7); ctx.fill(); ctx.restore();});
   pop(ctx,'viele Inseln → eine',win(u,tm,tv,0.15),u,tm,Y,OR,110); pop(ctx,'viel mehr Sand als vorhanden',A(u,tv,0.15),u,tv,Y,SAND,84);}]}),
 S({head:'Flughäfen im Meer', say:S_say[15], cams:[{at:0,view:vAsiaE,fly:2.0}], swish:[0], pops:[sc=>wt(sc,'Hongkong'),sc=>wt(sc,'Kansai'),sc=>wt(sc,'sinkt')],
  over:[e=>{const {u,sc,ctx,t}=e; const th=wt(sc,'Hongkong'), to=wt(sc,'Osaka'), tk=wt(sc,'Kansai'), ts=wt(sc,'sinkt');
   pulse(e,HKG,t,A(u,th,0.3),CY2,11); tag(e,HKG,'Hongkong',A(u,th,0.3),0,-50,'#fff',32); pulse(e,KIX,t,A(u,to,0.3),CY2,11); tag(e,KIX,'Osaka (Kansai)',A(u,to,0.3),0,-50,'#fff',32);
   pop(ctx,'Flughäfen auf Inseln',win(u,th-0.3,tk,0.15),u,th-0.3,Y,CY2,100); pop(ctx,'Kansai hat ein Problem',win(u,tk,ts,0.15),u,tk,Y,'#fff',100);
   const q=P(e,KIX); if(q&&u>ts){const k=A(u,ts,1.0); arrow(ctx,q[0],q[1]-120,q[0],q[1]-120+90*k,1,OR,12);} pop(ctx,'es sinkt langsam',A(u,ts,0.15),u,ts,Y,OR,110);}]}),
 // Kapitel 5
 S({head:'Der Haken: Sand', say:S_say[16], cams:[{at:0,view:vWorld,fly:1.8}], swish:[0], pops:[sc=>wt(sc,'Haken'),sc=>wt(sc,'meistgenutzte'),sc=>wt(sc,'50 Milliarden')],
  over:[e=>{const {u,sc,ctx}=e; const th=wt(sc,'Haken'), tu=wt(sc,'unendlich'), tm=wt(sc,'meistgenutzte'), t50=wt(sc,'50 Milliarden');
   pop(ctx,'Der Haken',win(u,th-0.3,tu,0.15),u,th-0.3,Y,GO,140); pop(ctx,'Sand = unendlich?',win(u,tu,tm,0.15),u,tu,Y,SAND,110);
   bars(ctx,win(u,tm,t50-0.3,0.3),u,tm,[['1. Wasser',1,WAT],['2. Sand und Kies',0.6,SAND]],'meistgenutzte Rohstoffe',560);
   counter(ctx,0,50,A(u,t50-0.3,0.2),u,t50-0.3,Y,150,' Mrd. Tonnen'); chip(ctx,'Sand und Kies pro Jahr (UNEP)',CY_,A(u,t50,0.25));}],
  top:[e=>card(e.ctx,e.u,5,'Der Haken: Sand wird knapp')]}),
 S({head:'Nicht jeder Sand', say:S_say[17], cams:[{at:0,view:vWorld,fly:0.6}], pops:[sc=>wt(sc,'Wüstensand'),sc=>wt(sc,'rund'),sc=>wt(sc,'Flüssen')],
  over:[e=>{const {u,sc,ctx}=e; const tw=wt(sc,'Wüstensand'), tf=wt(sc,'Flüssen'); grains(ctx,A(u,tw-0.3,0.3)); pop(ctx,'Wüstensand hilft kaum',win(u,tw-0.3,tf,0.15),u,tw-0.3,Y-80,'#fff',96); pop(ctx,'gebraucht: Fluss, Küste, Meer',A(u,tf,0.15),u,tf,Y-80,CY2,84);}]}),
 S({head:'Sand von den Nachbarn', say:S_say[18], cams:[{at:0,view:VL(105,2,22),fly:1.8}], swish:[0], pops:[sc=>wt(sc,'Indonesien'),sc=>wt(sc,'zwanzig'),sc=>wt(sc,'niederländische')],
  under:[e=>{const {u,sc}=e; fill(e,'SGP',PK,0.7,3); fill(e,'IDN','#ffffff',0.3*A(u,wt(sc,'Indonesien'),0.3),1.5); fill(e,'MYS','#ffffff',0.3*A(u,wt(sc,'Malaysia'),0.3),1.5); fill(e,'KHM','#ffffff',0.3*A(u,wt(sc,'Kambodscha'),0.3),1.5);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tk=wt(sc,'kaufte'), ti=wt(sc,'Indonesien'), ts=wt(sc,'stoppten'), tz=wt(sc,'zwanzig'), tn=wt(sc,'niederländische');
   const qs=P(e,SIN); [[104.5,0.9],[103.4,3.5],[104.9,11.5]].forEach((s0,i)=>{const q=P(e,s0); if(q&&qs){arrow(ctx,q[0],q[1],qs[0],qs[1],win(u,tk,ts+0.4,0.8),SAND,10); if(u>ts) xmark(ctx,(q[0]+qs[0])/2,(q[1]+qs[1])/2,A(u,ts+i*0.2,0.3),1.4);}});
   pop(ctx,'Sand aus den Nachbarländern',win(u,tk,ts,0.15),u,tk,Y,SAND,84); pop(ctx,'Exportstopp',win(u,ts,tz,0.15),u,ts,Y,OR,120);
   counter(ctx,0,20,win(u,tz-0.3,tn,0.2),u,tz-0.3,Y,150,'+ Inseln weg'); chip(ctx,'in Indonesien, laut Berichten',CY_,win(u,tz,tn,0.25),'#fff','rgba(6,20,40,0.88)');
   pop(ctx,'neu: Deiche und Pumpen',A(u,tn,0.15),u,tn,Y,GR,100);}]}),
 // Kapitel 6
 S({head:'Inseln als Machtfrage', say:S_say[19], cams:[{at:0,view:vSEA,fly:2.0}], swish:[0], pops:[sc=>wt(sc,'Bauland'),sc=>wt(sc,'Südchinesischen'),sc=>wt(sc,'Brunei')],
  under:[e=>{const {u,sc}=e; [['CHN','China'],['TWN','Taiwan'],['VNM','Vietnam'],['PHL','Philippinen'],['MYS','Malaysia'],['BRN','Brunei']].forEach(([k,n])=>fill(e,k,'#C9D3DC',0.45*A(u,wt(sc,n),0.3),2));}],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'Südchinesischen'); tag(e,[114,12],'Südchinesisches Meer',A(u,ts,0.3),0,0,'#fff',36); pop(ctx,'mehr als Bauland',win(u,0.2,ts,0.15),u,0.2,Y,'#fff',110);
   chip(ctx,'6 Staaten beanspruchen Teile derselben Riffe und Inseln',CY_,A(u,ts+0.8,0.25));}],
  top:[e=>card(e.ctx,e.u,6,'Inseln als Machtfrage')]}),
 S({head:'Die Spratly-Inseln', say:S_say[20], cams:[{at:0,view:vSCS,fly:1.8}], swish:[0], pops:[sc=>wt(sc,'2013'),sc=>wt(sc,'13 Quadratkilometer'),sc=>wt(sc,'Landebahnen')],
  over:[e=>{const {u,sc,ctx,t}=e; const t13=wt(sc,'2013'), ts=wt(sc,'sieben'), tq=wt(sc,'13 Quadratkilometer'), ta=wt(sc,'Auch andere'), tl=wt(sc,'Landebahnen');
   REEFS.forEach((ll,i)=>{const a=A(u,ts+i*0.15,0.3); pulse(e,ll,t,a,OR,8+6*A(u,ts+i*0.15,2.0));});
   pop(ctx,'ab 2013',win(u,t13-0.3,ts,0.15),u,t13-0.3,Y,'#fff',140); pop(ctx,'7 Riffe aufgeschüttet',win(u,ts,tq-0.3,0.15),u,ts,Y,OR,100);
   counter(ctx,0,13,win(u,tq-0.3,ta,0.2),u,tq-0.3,Y,150,' km²'); chip(ctx,'auch andere Staaten, aber viel weniger',CY_,win(u,ta,tl,0.25)); pop(ctx,'Häfen und Landebahnen',A(u,tl-0.4,0.15),u,tl-0.4,Y,'#fff',96);}]}),
 S({head:'Den Haag 2016', say:S_say[21], cams:[{at:0,view:vSCS,fly:0.6}], pops:[sc=>wt(sc,'Den Haag'),sc=>wt(sc,'nicht an'),sc=>wt(sc,'offen')],
  under:[e=>{fill(e,'PHL','#C9D3DC',0.4,2); fill(e,'CHN','#C9D3DC',0.4,2);}],
  over:[e=>{const {u,sc,ctx}=e; const th=wt(sc,'Den Haag'), tn=wt(sc,'nicht an'), to=wt(sc,'offen');
   badge(ctx,'Schiedsgericht Den Haag, 2016',win(u,0.2,to+2,0.3),'rgba(6,20,40,0.85)'); pop(ctx,'überwiegend für die Philippinen',win(u,th,tn,0.15),u,th,Y,'#fff',84);
   pop(ctx,'China erkennt es nicht an',win(u,tn,to,0.15),u,tn,Y,'#fff',90); stamp(ctx,'STREIT OFFEN',A(u,to,0.2),u,to,Y+40,GO);}]}),
 // Kapitel 7
 S({head:'Inseln gegen das Meer', say:S_say[22], cams:[{at:0,view:VL(73,8,40)},{at:0.3,view:vMdv,fly:2.2}], swish:[0.3], pops:[sc=>wt(sc,'Überlebens'),sc=>wt(sc,'flachste'),sc=>wt(sc,'80')],
  under:[e=>{fill(e,'MDV',GR,0.8,3);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tu=wt(sc,'Überlebens'), tf=wt(sc,'flachste'), t8=wt(sc,'80'); tag(e,[73.5,3.0],'Malediven',A(u,tf,0.3),0,0,'#fff',40);
   pop(ctx,'eine Frage des Überlebens',win(u,tu-0.4,tf,0.15),u,tu-0.4,Y,OR,90); pop(ctx,'das flachste Land der Welt',win(u,tf,t8-0.3,0.15),u,tf,Y,'#fff',90);
   counter(ctx,0,80,A(u,t8-0.3,0.2),u,t8-0.3,Y,150,'+ %'); chip(ctx,'der Inseln liegen weniger als 1 m über dem Meer',CY_,A(u,t8,0.25),'#fff','rgba(63,169,255,0.95)');}],
  top:[e=>card(e.ctx,e.u,7,'Inseln gegen das Meer')]}),
 S({head:'Hulhumalé', say:S_say[23], cams:[{at:0,view:vMdv,fly:0.6},{at:sc=>wt(sc,'Malé')-0.5,view:VL(73.52,4.2,1.6),fly:1.8}], swish:[sc=>wt(sc,'Malé')-0.5], pops:[sc=>wt(sc,'unbewohnbar'),sc=>wt(sc,'1997'),sc=>wt(sc,'Hulhumalé')],
  over:[e=>{const {u,sc,ctx,t}=e; const tu=wt(sc,'unbewohnbar'), t97=wt(sc,'1997'), tm=wt(sc,'Malé'), th=wt(sc,'Hulhumalé'), ts=wt(sc,'Sand');
   pop(ctx,'viele Inseln: unbewohnbar',win(u,tu-0.4,t97,0.15),u,tu-0.4,Y,OR,90); pop(ctx,'seit 1997',win(u,t97,th,0.15),u,t97,Y,'#fff',130);
   pulse(e,MLE,t,A(u,tm,0.3),'#9AA7B4',10); tag(e,MLE,'Malé',A(u,tm,0.3),-70,30,'#fff',32); pulse(e,HUL,t,A(u,th,0.3),GR,12); tag(e,HUL,'Hulhumalé',A(u,th,0.3),0,-56,'#fff',36);
   pop(ctx,'Hulhumalé',win(u,th,ts,0.15),u,th,Y,GR,130); pop(ctx,'aus gepumptem Meeressand',A(u,ts,0.15),u,ts,Y,SAND,84);}]}),
 S({head:'Hulhumalé', say:S_say[24], cams:[{at:0,view:VL(73.52,4.2,1.6),fly:0.6}], pops:[sc=>wt(sc,'zwei Meter'),sc=>wt(sc,'50.000'),sc=>wt(sc,'Heimat')],
  over:[e=>{const {u,sc,ctx,t}=e; const tz=wt(sc,'zwei Meter'), t5=wt(sc,'50.000'), th=wt(sc,'Heimat'); pulse(e,HUL,t,1,GR,12);
   heights(ctx,A(u,tz-0.3,0.3),u,tz); pop(ctx,'≈ 2 m hoch',win(u,tz,t5-0.3,0.15),u,tz,Y,GR,130); counter(ctx,0,50000,win(u,t5-0.3,th,0.2),u,t5-0.3,Y,130,'+ Menschen');
   pop(ctx,'neue Heimat?',A(u,th-0.4,0.15),u,th-0.4,Y,'#fff',130);}]}),
 // Kapitel 8
 S({head:'Was bleibt?', say:S_say[25], cams:[{at:0,view:vWorld,fly:2.0}], swish:[0], pops:[sc=>wt(sc,'Preis'),sc=>wt(sc,'Korallenriffe'),sc=>wt(sc,'knapper')],
  over:[e=>{const {u,sc,ctx,t}=e; const tp=wt(sc,'Preis'), tk=wt(sc,'Korallenriffe'), tst=wt(sc,'Strände'), tsa=wt(sc,'knapper');
   [[ALM,GR],[DXB,GO],[SIN,PK],[[114,10],OR],[HUL,GR],[KIX,CY2]].forEach(([ll,c])=>pulse(e,ll,t,1,c,10));
   pop(ctx,'Platz um jeden Preis?',win(u,0.2,tp,0.15),u,0.2,Y,'#fff',100); pop(ctx,'aber: ein Preis',win(u,tp,tk,0.15),u,tp,Y,OR,110);
   chip(ctx,'Korallenriffe zugeschüttet',560,A(u,tk,0.25),'#fff','rgba(255,122,61,0.95)'); chip(ctx,'Strände anderswo abgetragen',660,A(u,tst,0.25),'#fff','rgba(255,122,61,0.95)'); chip(ctx,'Sand wird knapper',760,A(u,tsa,0.25),'#0B1C2A','rgba(232,207,150,0.96)');}],
  top:[e=>card(e.ctx,e.u,8,'Was bleibt?')]}),
 S({head:'Was bleibt?', say:S_say[26], cams:[{at:0,view:vWorld,fly:0.6}], pops:[sc=>wt(sc,'Meeresspiegel'),sc=>wt(sc,'halten')],
  over:[e=>{const {u,sc,ctx}=e; const tm=wt(sc,'Meeresspiegel'), tn=wt(sc,'neues Land'), th=wt(sc,'halten');
   pop(ctx,'gleichzeitig: Meer steigt',win(u,tm-0.4,tn,0.15),u,tm-0.4,Y,WAT,100); pop(ctx,'neues Land gewinnen …',win(u,tn,th-0.6,0.15),u,tn,Y,GR,100); pop(ctx,'… oder altes halten?',A(u,th-0.6,0.15),u,th-0.6,Y,'#fff',110);}]}),
 S({head:'Was denkst du?', say:S_say[27], cams:[{at:0,view:vWorld,fly:0.6}], pops:[sc=>wt(sc,'holen'),sc=>wt(sc,'leben'),sc=>wt(sc,'abonnier')],
  over:[e=>{const {u,sc,ctx}=e; const tho=wt(sc,'holen'), tl=wt(sc,'leben'), ta=wt(sc,'abonnier');
   sides(ctx,1-A(u,ta-0.5,0.4),u,tho-1.0,tl-0.8,['OPTION 1','weiter Land aus','dem Meer holen'],['OPTION 2','lernen, mit dem','Meer zu leben']);
   chip(ctx,'Schreib es in die Kommentare',CY_,win(u,wt(sc,'Kommentare'),ta,0.25),'#fff','rgba(229,72,77,0.95)'); subscribe(ctx,A(u,ta-0.3,0.4));}]}),
];
return {tag:'GEOFY · DOKU #5', scenes, wt};
}
