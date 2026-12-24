// Grenz-Kuriositäten #13 – Limes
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
const ROM='#E0564F', GER='#6FAF6A', GR='#7FCB6A';
const RHB=[7.33,50.50], EIN=[11.77,48.85], KOB=[7.59,50.36], REG=[12.10,49.02], WAL=[9.37,49.58], WEL=[9.66,48.84];
const LIM=[RHB,[7.71,50.33],[8.07,50.16],[8.35,50.20],[8.57,50.27],[8.67,50.43],[8.73,50.50],[8.89,50.39],[8.98,50.22],[8.98,50.05],[9.15,49.84],[9.26,49.70],WAL,[9.42,49.43],[9.47,49.31],[9.51,49.20],[9.55,49.08],[9.60,48.97],WEL,[9.69,48.80],[9.80,48.81],[10.09,48.85],[10.15,48.91],[10.36,49.02],[10.48,49.06],[10.75,49.12],[10.97,49.07],[11.39,48.95],EIN];
const RHEIN=[[3.6,52.3],[4.8,52.1],[6.0,51.85],[6.6,51.5],[6.95,50.95],RHB], DONAU=[EIN,REG,[12.6,48.88],[13.47,48.57],[14.3,48.3],[15.6,48.35],[16.4,48.2],[17.2,48.1],[18.8,47.8],[19.0,46.5],[19.0,45.0]];
const FULL=RHEIN.concat(LIM.slice(1),DONAU.slice(1));
const vDE=VW(10.3,51.4,11.5), vLim=VW(9.6,50.05,6.4), vEur=VW(10.5,50.6,24), vStr=VW(9.55,49.45,3.0); const vG=vLim; const CYc=1180;
const LANDS=['DEU','FRA','BEL','NLD','LUX','CHE','AUT','ITA','CZE','POL','DNK','SVN','HRV','HUN','SVK','LIE'];
function sidesFill(e,ar,ag){const {ctx,path}=e; const q=FULL.map(p=>P(e,p)); [[true,ROM,ar],[false,GER,ag]].forEach(([rome,c,a])=>{if(a<=0) return; ctx.save(); ctx.beginPath(); q.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); const L0=q[0], L1=q[q.length-1]; if(rome){ctx.lineTo(L1[0],L1[1]+4000); ctx.lineTo(L0[0]-4000,L1[1]+4000); ctx.lineTo(L0[0]-4000,L0[1]);} else {ctx.lineTo(L1[0]+4000,L1[1]); ctx.lineTo(L1[0]+4000,L0[1]-4000); ctx.lineTo(L0[0],L0[1]-4000);} ctx.closePath(); ctx.clip(); ctx.beginPath(); LANDS.forEach(k=>{const f=F(k); if(f) path(f);}); ctx.globalAlpha=a*0.42; ctx.fillStyle=c; ctx.fill(); ctx.restore();});}
function dim(e,a){if(a<=0) return; const {ctx}=e; ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='#0A1A30'; ctx.fillRect(0,0,KV.W,KV.H); ctx.restore();}
const limes=(e,k,a=1)=>{if(a<=0) return; e.ctx.save(); e.ctx.globalAlpha=a; line(e,LIM,GO,k,11); e.ctx.restore();};
const along=(pts,n)=>{const L0=[0]; for(let i=1;i<pts.length;i++) L0.push(L0[i-1]+Math.hypot((pts[i][0]-pts[i-1][0])*0.65,pts[i][1]-pts[i-1][1])); const T=L0[L0.length-1]; return d3.range(n).map(j=>{const d=T*(j+0.5)/n; let i=1; while(i<L0.length-1&&L0[i]<d) i++; const r=(d-L0[i-1])/(L0[i]-L0[i-1]); return [lerp(pts[i-1][0],pts[i][0],r),lerp(pts[i-1][1],pts[i][1],r)];});};
const TOW=along(LIM,30);
function towerIcon(ctx,x,y,s,a,stone=false){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.translate(x,y); ctx.scale(s,s); ctx.lineJoin='round'; ctx.strokeStyle='#1B120A'; ctx.lineWidth=3; ctx.fillStyle=stone?'#C9C4B8':'#EADFC6'; ctx.fillRect(-13,-42,26,44); ctx.strokeRect(-13,-42,26,44); ctx.fillStyle='#8A5A33'; ctx.fillRect(-19,-50,38,9); ctx.strokeRect(-19,-50,38,9); ctx.fillStyle='#C2482F'; ctx.beginPath(); ctx.moveTo(-20,-62); ctx.lineTo(0,-84); ctx.lineTo(20,-62); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle='#3A2A1C'; ctx.fillRect(-14,-62,4,12); ctx.fillRect(10,-62,4,12); ctx.fillRect(-4,-16,8,18); ctx.fillRect(-3,-33,6,8); ctx.restore();}
function scene3(ctx,a,wall,t,opt={}){if(a<=0) return; const x=130,y=690,w=820,h=590,gy=y+430; ctx.save(); ctx.globalAlpha=a; rr(ctx,x,y,w,h,32); ctx.clip(); const g=ctx.createLinearGradient(0,y,0,gy); g.addColorStop(0,'#24476E'); g.addColorStop(1,'#A9C8DC'); ctx.fillStyle=g; ctx.fillRect(x,y,w,h);
 for(let i=0;i<13;i++){const tx=x+20+i*68, th=130+45*Math.sin(i*2.3); ctx.fillStyle=i%2?'#2F5A3A':'#264C31'; ctx.beginPath(); ctx.moveTo(tx-52,gy-20); ctx.lineTo(tx,gy-20-th); ctx.lineTo(tx+52,gy-20); ctx.closePath(); ctx.fill();}
 ctx.fillStyle='#6E8F4E'; ctx.fillRect(x,gy-24,w,h); ctx.fillStyle='#567539'; ctx.fillRect(x,gy+60,w,h);
 const gate=opt.gate||0, gx=x+w/2; const skip=X=>gate>0&&Math.abs(X-gx)<78;
 for(let i=0;i<34;i++){const X=x+4+i*25; if(skip(X+11)) continue; ctx.fillStyle=i%2?'#9A6B3E':'#87592F'; ctx.globalAlpha=a*(1-wall); ctx.beginPath(); ctx.moveTo(X,gy+46); ctx.lineTo(X,gy-72); ctx.lineTo(X+11,gy-92); ctx.lineTo(X+22,gy-72); ctx.lineTo(X+22,gy+46); ctx.closePath(); ctx.fill(); ctx.strokeStyle='rgba(30,16,6,0.5)'; ctx.lineWidth=2; ctx.stroke();}
 if(wall>0){ctx.globalAlpha=a*wall; for(let r=0;r<5;r++) for(let c=-1;c<15;c++){const X=x+c*62+(r%2)*31; if(gate>0&&X+58>gx-78&&X<gx+78) continue; ctx.fillStyle=['#B9B2A3','#A8A192','#C6C0B2'][Math.abs((r*3+c*5)%3)]; rr(ctx,X,gy+16-r*27,59,24,4); ctx.fill();}}
 ctx.globalAlpha=a; if(!gate) towerIcon(ctx,gx,gy+48,3.0,a,wall>0.5); else {towerIcon(ctx,gx-150,gy+48,2.5,a,wall>0.5); towerIcon(ctx,gx+150,gy+48,2.5,a,wall>0.5); ctx.fillStyle='#5A3A1E'; ctx.fillRect(gx-84,gy-108,168,16);}
 ctx.restore();}
function man(ctx,x,y,s,t,col,opt={}){ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.strokeStyle=col; ctx.fillStyle=col; ctx.lineWidth=10; ctx.lineCap='round'; const w=opt.still?7:Math.sin(t*7)*15; ctx.beginPath(); ctx.arc(0,-78,13,0,7); ctx.fill(); ctx.lineWidth=20; ctx.beginPath(); ctx.moveTo(0,-54); ctx.lineTo(0,-32); ctx.stroke(); ctx.lineWidth=10; ctx.beginPath(); ctx.moveTo(-3,-26); ctx.lineTo(-w,0); ctx.moveTo(3,-26); ctx.lineTo(w,0); ctx.stroke(); if(opt.rom){ctx.fillStyle='#D9B24A'; ctx.beginPath(); ctx.arc(0,-81,16,Math.PI,0); ctx.fill(); ctx.fillStyle='#C2332B'; ctx.beginPath(); ctx.ellipse(0,-101,18,7,0,Math.PI,0); ctx.fill(); ctx.fillStyle='#B8322B'; rr(ctx,8,-60,24,42,6); ctx.fill(); ctx.strokeStyle='#E8D9A8'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(-22,2); ctx.lineTo(-22,-118); ctx.stroke();} if(opt.sack){ctx.fillStyle='#C99A5B'; ctx.beginPath(); ctx.ellipse(-20,-54,17,22,0.2,0,7); ctx.fill(); ctx.strokeStyle='#5A3A1E'; ctx.lineWidth=3; ctx.stroke();} ctx.restore();}
function coin(ctx,x,y,r,t,a){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.translate(x,y); ctx.scale(0.35+0.65*Math.abs(Math.cos(t*2.6)),1); ctx.beginPath(); ctx.arc(0,0,r,0,7); ctx.fillStyle='#F2C14A'; ctx.fill(); ctx.strokeStyle='#A8741A'; ctx.lineWidth=5; ctx.stroke(); ctx.fillStyle='#A8741A'; ctx.font=`800 ${r}px ${FD}`; ctx.textAlign='center'; ctx.fillText('S',0,r*0.36); ctx.restore();}
const scenes=[
 {head:'Grenze durch Deutschland', headInstant:true, say:S_say[0], cams:[{at:0,view:vDE},{at:sc=>wt(sc,'Auf der einen')-0.3,view:vEur,fly:3}], pops:[sc=>wt(sc,'Weltreichs'),sc=>wt(sc,'Römer'),sc=>wt(sc,'Germanen')],
  under:[e=>{const {u,sc}=e; fill(e,'DEU','#ffffff',0.35*(1-A(u,wt(sc,'Auf der einen'),0.5))+0.08,3); sidesFill(e,A(u,wt(sc,'Römer')-0.3,0.4),A(u,wt(sc,'Germanen')-0.3,0.4));}],
  over:[e=>{const {u,sc,ctx}=e; const tw=wt(sc,'Weltreichs'), ta=wt(sc,'Auf der einen'), tr=wt(sc,'Römer'), tg=wt(sc,'Germanen'); limes(e,clamp((u-0.1)/2.2)); if(u>ta){line(e,RHEIN,GO,A(u,ta,0.6),7); line(e,DONAU,GO,A(u,ta,0.6),7);}
   fx.pop(ctx,'quer durch Deutschland',win(u,0.05,tw-0.4,0.15),u,0.05,600,'#fff',84); fx.pop(ctx,'Grenze eines Weltreichs',win(u,tw-0.3,ta-0.05,0.15),u,tw-0.3,600,GO,76); tag(e,[5.6,48.2],'Römer',A(u,tr-0.2,0.3),-60,0,'#fff',48); tag(e,[11.6,51.8],'Germanen',A(u,tg-0.2,0.3),-60,0,'#fff',48); fx.pop(ctx,'Römer | Germanen',A(u,tg-0.2,0.15),u,tg-0.2,600,'#fff',104);}]},
 {head:'Der Limes', say:S_say[1], cams:[{at:0,view:vEur,fly:0.6},{at:0.1,view:vLim,fly:2}], swish:[0.1], pops:[sc=>wt(sc,'Limes'),sc=>wt(sc,'550'),sc=>wt(sc,'Regensburg')],
  under:[e=>{dim(e,0.35*A(e.u,0.6,0.8)); sidesFill(e,0.8,0.8);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tl=wt(sc,'Limes'), t5=wt(sc,'550'), tr=wt(sc,'Rhein'), td=wt(sc,'Donau'), tg=wt(sc,'Regensburg'); limes(e,1); fx.pop(ctx,'Limes',win(u,tl-0.1,t5-0.4,0.15),u,tl-0.1,600,GO,180); fx.counter(ctx,0,550,win(u,t5-0.4,tr-0.1,0.2),u,t5-0.4,600,150,' km');
   pulse(e,KOB,t,A(u,tr,0.3),'#8CCBFF',12); tag(e,KOB,'Koblenz',A(u,tr+0.2,0.3),-60,60,'#fff',40); pulse(e,REG,t,A(u,td,0.3),'#8CCBFF',12); tag(e,REG,'Regensburg',A(u,tg-0.3,0.3),-190,-62,'#fff',40); fx.pop(ctx,'vom Rhein …',win(u,tr-0.05,td-0.1,0.15),u,tr-0.05,600,'#fff',120); fx.pop(ctx,'… bis zur Donau',A(u,td-0.05,0.15),u,td-0.05,600,'#fff',110);}]},
 {head:'Türme und Kastelle', say:S_say[2], cams:[{at:0,view:vLim,fly:0.6}], pops:[sc=>wt(sc,'900'),sc=>wt(sc,'120'),sc=>wt(sc,'Zaun'),sc=>wt(sc,'Mauer')],
  under:[e=>{dim(e,0.35); sidesFill(e,0.8,0.8);}],
  over:[e=>{const {u,sc,ctx,t}=e; const t9=wt(sc,'900'), t1=wt(sc,'120'), td=wt(sc,'Dazwischen'), tz=wt(sc,'Holzpfählen'), to=wt(sc,'im Osten'), tm=wt(sc,'Mauer'); limes(e,1); TOW.forEach((c,i)=>{const q=P(e,c); towerIcon(ctx,q[0],q[1]+10,0.85,A(u,t9-0.3+i*0.05,0.2));}); TOW.filter((_,i)=>i%5===2).forEach((c,i)=>{const q=P(e,c), a=A(u,t1-0.3+i*0.1,0.2); if(a>0){ctx.save(); ctx.globalAlpha=a; ctx.translate(q[0]-34,q[1]+52); rr(ctx,-26,-20,52,40,9); ctx.fillStyle='#C2332B'; ctx.fill(); ctx.strokeStyle='#fff'; ctx.lineWidth=5; ctx.stroke(); ctx.restore();}});
   scene3(ctx,A(u,td-0.1,0.3),ease(clamp((u-tm+0.5)/0.6)),t); fx.counter(ctx,0,900,win(u,t9-0.4,t1-0.4,0.2),u,t9-0.4,600,140,' Türme'); fx.counter(ctx,0,120,win(u,t1-0.3,td-0.1,0.2),u,t1-0.3,600,130,' Kastelle'); fx.pop(ctx,'Zaun aus Holz',win(u,td,to-0.05,0.15),u,td,600,'#fff',120); fx.pop(ctx,'Mauer aus Stein',A(u,tm-0.3,0.15),u,tm-0.3,600,GO,110);}]},
 {head:'Schnurgerade', say:S_say[3], cams:[{at:0,view:vLim,fly:0.6},{at:0.1,view:vStr,fly:2}], swish:[0.1], pops:[sc=>wt(sc,'80'),sc=>wt(sc,'schnurgerade'),sc=>wt(sc,'GPS')],
  under:[e=>{dim(e,0.35+0.55*A(e.u,0.4,1)); sidesFill(e,0.9,0.9);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tv=wt(sc,'Verrückte'), t8=wt(sc,'80'), ts=wt(sc,'schnurgerade'), tu=wt(sc,'Und das'), tg=wt(sc,'GPS'), tm=wt(sc,'mitten'); limes(e,1,0.55); line(e,[WAL,WEL],'#fff',A(u,t8-0.4,1.0),14); pulse(e,WAL,t,A(u,t8-0.5,0.3),GO,13); tag(e,WAL,'Walldürn',A(u,t8-0.4,0.3),36,-20,'#fff',42); pulse(e,WEL,t,A(u,t8+0.4,0.3),GO,13); tag(e,WEL,'Welzheim',A(u,t8+0.4,0.3),36,30,'#fff',42);
   const f=A(u,tm-0.1,0.4); if(f>0) for(let i=0;i<16;i++){const c=[9.0+((i*37)%100)/100*1.3,48.95+((i*61)%100)/100*0.6]; const q=P(e,c); if(Math.abs(q[0]-lerp(P(e,WAL)[0],P(e,WEL)[0],0.5))<70) continue; ctx.save(); ctx.globalAlpha=f; ctx.fillStyle=i%2?'#2F6A3E':'#3C7D4B'; ctx.beginPath(); ctx.moveTo(q[0]-26,q[1]); ctx.lineTo(q[0],q[1]-62); ctx.lineTo(q[0]+26,q[1]); ctx.closePath(); ctx.fill(); ctx.restore();}
   fx.pop(ctx,'Das Verrückte',win(u,Math.max(0.05,tv-0.2),t8-0.5,0.15),u,Math.max(0.05,tv-0.2),600,'#fff',120); fx.counter(ctx,0,80,win(u,t8-0.4,ts-0.2,0.2),u,t8-0.4,600,150,' km'); fx.pop(ctx,'fast schnurgerade!',win(u,ts-0.1,tu-0.05,0.15),u,ts-0.1,600,GO,100); fx.pop(ctx,'ohne GPS',win(u,tg-0.5,tm-0.05,0.15),u,tg-0.5,600,'#fff',150); fx.pop(ctx,'durch Wald und Tal',A(u,tm,0.15),u,tm,600,'#fff',100);}]},
 {head:'Kein Bollwerk', say:S_say[4], cams:[{at:0,view:vStr,fly:0.6},{at:0.1,view:vLim,fly:3}], pops:[sc=>wt(sc,'Bollwerk'),sc=>wt(sc,'Kontrolle'),sc=>wt(sc,'Zoll')],
  under:[e=>{dim(e,0.5); sidesFill(e,0.8,0.8);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tb=wt(sc,'unüberwindbares'), te=wt(sc,'Er war'), tk=wt(sc,'Kontrolle'), tw=wt(sc,'Wer'), tu=wt(sc,'überprüft'), tz=wt(sc,'für Waren'); limes(e,1); const a=A(u,0.2,0.3); scene3(ctx,a,0,t,{gate:1}); ctx.save(); ctx.globalAlpha=a; const X=u<tu-0.3?lerp(210,470,ease(clamp((u-tw+0.8)/(tu-tw+0.3)))):lerp(470,900,ease(clamp((u-tz-1.0)/2))); man(ctx,X,1222,1.35,t,'#5B8F4E',{sack:1,still:(u>tu-0.2&&u<tz+1.0)||u<tw-0.8}); man(ctx,640,1226,1.45,t,'#8E2F2A',{rom:1,still:1}); ctx.restore(); coin(ctx,555,985+Math.sin(t*3)*10,44,t,A(u,tz-0.1,0.3));
   fx.pop(ctx,'kein Bollwerk',win(u,tb-0.1,te-0.05,0.15),u,tb-0.1,600,'#fff',124); fx.pop(ctx,'eine Kontrolle',win(u,te+0.1,tw-0.05,0.15),u,te+0.1,600,GO,124); fx.pop(ctx,'wird überprüft',win(u,tu-0.4,tz-0.1,0.15),u,tu-0.4,600,'#fff',116); fx.pop(ctx,'Zoll bezahlen',A(u,tz,0.15),u,tz,600,GO,124);}]},
 {head:'Das Ende', say:S_say[5], cams:[{at:0,view:vLim,fly:0.6}], pops:[sc=>wt(sc,'260'),sc=>wt(sc,'Teufelsmauer')],
  under:[e=>{const {u,sc}=e; const k=A(u,wt(sc,'gaben')-0.1,1.4); dim(e,0.45); sidesFill(e,0.8*(1-k),0.8);}],
  over:[e=>{const {u,sc,ctx}=e; const t2=wt(sc,'260'), tg=wt(sc,'gaben'), ts=wt(sc,'Später'), tt=wt(sc,'Teufelsmauer'); const k=A(u,tg-0.1,1.4); limes(e,1,1-0.72*k); TOW.forEach((c,i)=>{const q=P(e,c); towerIcon(ctx,q[0],q[1]+10,0.85,1-A(u,tg-0.1+((i*7)%30)*0.05,0.3));}); fx.pop(ctx,'um 260',win(u,t2-0.3,tg-0.05,0.15),u,t2-0.3,600,'#fff',160); fx.pop(ctx,'aufgegeben',win(u,tg,ts-0.05,0.15),u,tg,600,'#FF9A94',130); line(e,LIM.slice(20),'#FF6A5E',A(u,tt-0.4,0.8),12); fx.pop(ctx,'„Teufelsmauer“',A(u,tt-0.2,0.15),u,tt-0.2,600,'#FF9A94',116);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Teufelsmauer')-0.2)]},
 {head:'Heute Welterbe', say:S_say[6], cams:[{at:0,view:vLim,fly:0.6}], pops:[sc=>wt(sc,'Welterbe'),sc=>wt(sc,'deiner')],
  under:[e=>{dim(e,0.3); fill(e,'DEU','#ffffff',0.3,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tw=wt(sc,'Welterbe'), tv=wt(sc,'Vielleicht'), td=wt(sc,'deiner'); limes(e,clamp((u-0.1)/1.0)); [[[8.61,50.23],'Bad Homburg',-300,-6],[[9.26,49.70],'Miltenberg',30,-6],[[9.5,49.2],'Öhringen',-230,0],[[10.09,48.84],'Aalen',-40,64],[[10.97,49.03],'Weißenburg',-60,-60]].forEach(([c,n,dx,dy],i)=>{const a=A(u,tv-0.4+i*0.22,0.25); pulse(e,c,t,a,'#8CCBFF',11); tag(e,c,n,a,dx,dy,'#fff',36);}); fx.pop(ctx,'UNESCO-Welterbe',win(u,tw-0.3,tv-0.05,0.15),u,tw-0.3,600,GO,106); fx.pop(ctx,'an deiner Stadt?',A(u,td-0.6,0.15),u,td-0.6,600,'#fff',114);}]},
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
return {tag:'GEOFY · GRENZ-KURIOSITÄTEN #13', scenes, wt};
}
