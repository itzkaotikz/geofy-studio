// Wow #16 – Doggerland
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
const GR='#7FCB6A', LAND='#8FBF6B', BLU='#4FA8F0';
const HAMB=[8.9,53.9], ENG=[0.3,53.1], COL=[2.1,53.2], BANK=[2.7,54.9], STOR=[4.5,64.3];
const vNS=VW(4.2,53.9,15), vN2=VW(4.0,54.2,12.5), vIce=VW(8,57.5,34), vTs=VW(4,59,24), vCo=VW(2.8,53.7,9); const vG=vNS; const CYc=1180;
// Doggerland schematisch, drei Stufen (vor ca. 10.000, 9.000, 8.200 Jahren)
const D10=[[[-1.6,54.6],[0.2,55.2],[1.8,55.7],[3.2,56.0],[4.8,56.0],[6.0,56.3],[7.4,56.9],[9.4,57.1],[9.8,55],[9.4,52.6],[5,51.2],[2.6,50.9],[1.4,50.8],[0.2,51.4],[-0.8,52.8]]];
const D09=[[[0.4,52.4],[1.9,53.4],[3.0,53.9],[4.6,54.2],[6.2,54.7],[7.6,55.6],[9.2,55.7],[9.4,53],[5,51.6],[3.2,51.4],[2.2,51.7],[1.2,51.8]],[[0.9,54.5],[1.8,55.0],[3.2,55.5],[4.6,55.6],[5.0,55.2],[3.8,54.7],[2.4,54.3]]];
const D08=[[[1.5,54.6],[2.2,54.95],[3.2,55.25],[4.1,55.3],[3.9,54.95],[2.8,54.6]],[[2.2,53.3],[2.8,53.45],[3.1,53.25],[2.5,53.1]],[[7.5,54.3],[8.1,54.4],[8.2,54.1],[7.7,54.0]]];
const D00=[];
const COAST=['GBR','FRA','BEL','NLD','DEU','DNK','NOR','SWE'];
function smooth(ctx,q){for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],m=[(a[0]+b[0])/2,(a[1]+b[1])/2]; i?ctx.quadraticCurveTo(a[0],a[1],m[0],m[1]):ctx.moveTo(m[0],m[1]);} const a=q[0],b=q[1]; ctx.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2); ctx.closePath();}
// nur auf dem Meer zeichnen: Rechteck minus Länder (evenodd)
function onSea(e,fn){const {ctx,path}=e; ctx.save(); ctx.beginPath(); ctx.rect(-50,-50,KV.W+100,KV.H+100); COAST.forEach(k=>path(F(k))); ctx.clip('evenodd'); fn(ctx); ctx.restore();}
function dogger(e,polys,a,rivers=0){if(a<=0||!polys.length) return; onSea(e,ctx=>{ctx.globalAlpha=a; ctx.beginPath(); polys.forEach(p=>smooth(ctx,p.map(c=>P(e,c)))); ctx.fillStyle='rgba(146,176,98,0.88)'; ctx.fill(); ctx.strokeStyle='#E9DFA8'; ctx.lineWidth=6; ctx.stroke(); ctx.clip();
  for(let i=0;i<60;i++){const x=Math.sin(i*91.7)*0.5+0.5, y=Math.sin(i*47.3+2)*0.5+0.5; const q=P(e,[-1+x*10,51.2+y*5.4]); ctx.beginPath(); ctx.ellipse(q[0],q[1],26+18*Math.sin(i),12+7*Math.cos(i*3),i,0,7); ctx.fillStyle=i%2?'rgba(90,128,62,0.35)':'rgba(190,205,130,0.25)'; ctx.fill();}
  if(rivers>0){ctx.globalAlpha=a*rivers; ctx.strokeStyle=BLU; ctx.lineWidth=7; ctx.lineCap='round'; [[[4.2,51.9],[3.4,52.4],[2.9,52.0],[2.2,51.5],[1.6,51.0]],[[8.4,54.0],[7.4,54.4],[6.6,55.0],[5.6,55.4],[5.0,56.0]],[[0.3,53.0],[1.3,53.5],[2.2,54.0],[3.2,54.2],[4.4,54.7],[5.0,55.4]],[[7.0,53.4],[6.4,54.0],[6.6,55.0]]].forEach(r=>{ctx.beginPath(); r.forEach((c,i)=>{const q=P(e,c); i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}); ctx.stroke();}); [[2.4,53.9],[5.6,54.6]].forEach(c=>{const q=P(e,c); ctx.beginPath(); ctx.ellipse(q[0],q[1],40,20,0.3,0,7); ctx.fillStyle=BLU; ctx.fill();});}});}
// Übergang zwischen zwei Stufen
const stage=(e,k)=>{const L=[D10,D09,D08,D00]; const i=Math.min(2,Math.floor(k)), f=ease(clamp(k-i)); dogger(e,L[i+1],i<2?f:0,0); dogger(e,L[i],1-f,0);};
function steps(e,pts,k,a){if(a<=0) return; const {ctx}=e; const q=pts.map(p=>P(e,p)); const L0=[0]; for(let i=1;i<q.length;i++) L0.push(L0[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1])); const tot=L0[L0.length-1], n=Math.floor(tot/36); ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='#fff'; for(let j=0;j<=n*clamp(k);j++){const d=j*36; let i=1; while(i<L0.length-1&&L0[i]<d) i++; const r=(d-L0[i-1])/Math.max(1,L0[i]-L0[i-1]), x=lerp(q[i-1][0],q[i][0],r), y=lerp(q[i-1][1],q[i][1],r), an=Math.atan2(q[i][1]-q[i-1][1],q[i][0]-q[i-1][0]), s=j%2?11:-11; ctx.save(); ctx.translate(x-Math.sin(an)*s,y+Math.cos(an)*s); ctx.rotate(an); ctx.shadowColor='rgba(0,0,0,0.6)'; ctx.shadowBlur=6; ctx.beginPath(); ctx.ellipse(3,0,10,6,0,0,7); ctx.fill(); ctx.beginPath(); ctx.ellipse(-11,0,5,4.5,0,0,7); ctx.fill(); ctx.restore();} ctx.restore();}
const WALK=[HAMB,[7.4,54.1],[5.4,54.0],[3.4,53.6],[1.8,53.2],ENG];
const ICE=[[-9,57.5],[-6,55.6],[-3.4,54.2],[-1.4,55.0],[-1.0,57.0],[1.0,59.0],[5,58.2],[8,57.2],[9.6,55.8],[11,54.4],[15,53.6],[21,54.2],[28,57],[34,62],[34,70],[20,72.5],[4,72],[-3,64],[-8,60.5]];
function ice(e,a,k=1){if(a<=0) return; const {ctx}=e; const c=[14,64]; ctx.save(); ctx.globalAlpha=a; ctx.beginPath(); smooth(ctx,ICE.map(p=>P(e,[c[0]+(p[0]-c[0])*k,c[1]+(p[1]-c[1])*k]))); ctx.fillStyle='rgba(120,170,214,0.62)'; ctx.fill(); ctx.strokeStyle='#fff'; ctx.lineWidth=6; ctx.stroke(); ctx.restore();}
// Meeresspiegel-Anzeige rechts
function gauge(ctx,a,k){if(a<=0) return; const x=130,y=1010,w=820,h=250; ctx.save(); ctx.globalAlpha=a; rr(ctx,x,y,w,h,30); ctx.fillStyle='rgba(6,20,40,0.95)'; ctx.fill(); ctx.clip(); const top=y+62, lv=lerp(top,y+195,k); ctx.fillStyle='rgba(79,168,240,0.85)'; ctx.fillRect(x,lv,w,h); ctx.beginPath(); ctx.moveTo(x,y+60); ctx.lineTo(x+170,y+70); ctx.quadraticCurveTo(x+300,y+190,x+460,y+168); ctx.quadraticCurveTo(x+620,y+150,x+690,y+72); ctx.lineTo(x+w,y+58); ctx.lineTo(x+w,y+h); ctx.lineTo(x,y+h); ctx.closePath(); ctx.fillStyle='#8A7A55'; ctx.fill(); ctx.setLineDash([14,10]); ctx.strokeStyle='#fff'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(x+175,top+6); ctx.lineTo(x+690,top+6); ctx.stroke(); ctx.setLineDash([]); ctx.font=`800 30px ${FD}`; ctx.fillStyle='#fff'; ctx.textAlign='center'; ctx.fillText('Meeresspiegel heute',x+430,y+48); ctx.fillText('England',x+90,y+130); ctx.fillText('Europa',x+w-85,y+130); if(k>0.6){ctx.globalAlpha=a*(k-0.6)*2.5; ctx.fillText('Nordsee trocken',x+440,y+140);} ctx.restore();}
function camp(ctx,x,y,s,t,a){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle='#D9A566'; ctx.strokeStyle='#4A2E17'; ctx.lineWidth=4; ctx.lineJoin='round'; ctx.beginPath(); ctx.moveTo(-38,22); ctx.lineTo(0,-40); ctx.lineTo(38,22); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle='#4A2E17'; ctx.beginPath(); ctx.moveTo(-11,22); ctx.lineTo(0,-8); ctx.lineTo(11,22); ctx.fill(); const f=1+0.18*Math.sin(t*11+x); ctx.fillStyle='#FF8A3C'; ctx.beginPath(); ctx.ellipse(62,12,10,17*f,0,0,7); ctx.fill(); ctx.fillStyle='#FFE066'; ctx.beginPath(); ctx.ellipse(62,16,5,9*f,0,0,7); ctx.fill(); ctx.restore();}
function waves(e,u,a){if(a<=0) return; const {ctx}=e; const c=P(e,STOR), one=P(e,[STOR[0],STOR[1]-1]), deg=Math.abs(one[1]-c[1]); onSea(e,()=>{for(let i=0;i<5;i++){const r=(u*2.6-i*1.1)*deg; if(r<=0) continue; ctx.globalAlpha=a*clamp(1.15-r/(deg*13)); ctx.beginPath(); ctx.arc(c[0],c[1],r,0,7); ctx.strokeStyle=i%2?'#BFE6FF':'#fff'; ctx.lineWidth=i?9:16; ctx.stroke();}});}
function harpoon(ctx,cx,cy,s,a){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.translate(cx,cy); ctx.rotate(-0.12); ctx.scale(s,s); ctx.beginPath(); ctx.moveTo(-250,6); ctx.lineTo(-240,-16); ctx.lineTo(210,-13); ctx.lineTo(268,0); ctx.lineTo(214,14); for(let i=0;i<9;i++){const x=178-i*44; ctx.lineTo(x,14); ctx.lineTo(x-26,34); ctx.lineTo(x-24,14);} ctx.lineTo(-240,20); ctx.closePath(); const g=ctx.createLinearGradient(0,-20,0,34); g.addColorStop(0,'#F1DDB4'); g.addColorStop(1,'#A67C46'); ctx.fillStyle=g; ctx.fill(); ctx.strokeStyle='#4A2E17'; ctx.lineWidth=4; ctx.lineJoin='round'; ctx.stroke(); ctx.restore();}
function mammoth(ctx,cx,cy,s,a){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.translate(cx,cy); ctx.scale(s,s); ctx.fillStyle='#8B5A34'; ctx.beginPath(); ctx.moveTo(-105,62); ctx.lineTo(-108,-10); ctx.quadraticCurveTo(-96,-58,-30,-62); ctx.quadraticCurveTo(10,-66,28,-82); ctx.quadraticCurveTo(62,-112,92,-74); ctx.quadraticCurveTo(108,-44,104,0); ctx.quadraticCurveTo(104,40,122,54); ctx.quadraticCurveTo(112,72,96,56); ctx.quadraticCurveTo(80,30,78,2); ctx.lineTo(58,8); ctx.lineTo(56,62); ctx.lineTo(24,62); ctx.lineTo(20,26); ctx.lineTo(-52,26); ctx.lineTo(-60,62); ctx.closePath(); ctx.fill(); ctx.strokeStyle='#FFF6E0'; ctx.lineWidth=11; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(84,2); ctx.quadraticCurveTo(100,58,146,40); ctx.quadraticCurveTo(160,24,152,4); ctx.stroke(); ctx.fillStyle='#1B120A'; ctx.beginPath(); ctx.arc(76,-52,5,0,7); ctx.fill(); ctx.fillStyle='#6E4526'; ctx.beginPath(); ctx.ellipse(44,-46,16,24,0.3,0,7); ctx.fill(); ctx.restore();}
function panel(ctx,a,x,y,w,h){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; rr(ctx,x,y,w,h,32); ctx.fillStyle='rgba(6,20,40,0.94)'; ctx.fill(); ctx.restore();}
const scenes=[
 {head:'Zu Fuß nach England', headInstant:true, say:S_say[0], cams:[{at:0,view:vNS},{at:0.3,view:vN2,fly:6}], pops:[sc=>wt(sc,'England'),sc=>wt(sc,'war Land')],
  under:[e=>dogger(e,D10,A(e.u,0.3,1.2)*0.95,0)],
  over:[e=>{const {u,sc,ctx,t}=e; const td=wt(sc,'Deutschland'), te=wt(sc,'England'), tz=wt(sc,'Zu Fuß'), tn=wt(sc,'Nordsee'), tl=wt(sc,'war Land'); steps(e,WALK,(u-0.5)/(tz+0.6),1); tag(e,[9.9,53.4],'Deutschland',A(u,td-0.2,0.3),-150,60,'#fff',38); tag(e,[-1.4,52.6],'England',A(u,te-0.2,0.3),-30,30,'#fff',38);
   fx.pop(ctx,'nach England laufen?',win(u,0.05,tz-0.05,0.15),u,0.05,600,'#fff',92); fx.pop(ctx,'zu Fuß!',win(u,tz,tn-0.2,0.15),u,tz,600,GO,150); fx.pop(ctx,'Nordsee = Land',A(u,tl-0.2,0.15),u,tl-0.2,600,'#fff',120);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Zu Fuß'))]},
 {head:'Doggerland', say:S_say[1], cams:[{at:0,view:vN2,fly:0.6},{at:0.2,view:vNS,fly:5}], pops:[sc=>wt(sc,'Doggerland'),sc=>wt(sc,'10.000')],
  under:[e=>dogger(e,D10,0.95,A(e.u,wt(e.sc,'Doggerland'),0.8))],
  over:[e=>{const {u,sc,ctx}=e; const td=wt(sc,'Doggerland'), t1=wt(sc,'10.000'), tv=wt(sc,'verband'); tag(e,[4.2,54.5],'Doggerland',A(u,td,0.3),-130,0,'#fff',46);
   fx.pop(ctx,'versunkenes Land',win(u,0.3,td-0.1,0.15),u,0.3,600,'#fff',110); fx.pop(ctx,'Doggerland',win(u,td,t1-0.4,0.15),u,td,600,GO,150); fx.counter(ctx,0,10000,win(u,t1-0.3,tv-0.1,0.2),u,t1-0.3,600,140,''); chip(ctx,'Jahre her',CYc+90,win(u,t1,tv-0.1,0.25)); arrow(ctx,560,1000,250,1000,A(u,tv,0.5),GO,12); arrow(ctx,560,1000,860,1000,A(u,tv,0.5),GO,12); fx.pop(ctx,'alles verbunden',A(u,tv,0.15),u,tv,600,'#fff',116);}]},
 {head:'Die Eiszeit', say:S_say[2], cams:[{at:0,view:vNS,fly:0.6},{at:0.1,view:vIce,fly:2}], swish:[0.1], pops:[sc=>wt(sc,'Eiszeit'),sc=>wt(sc,'tiefer')],
  under:[e=>{dogger(e,D10,0.95,0); ice(e,A(e.u,0.6,0.9));}],
  over:[e=>{const {u,sc,ctx}=e; const te=wt(sc,'Eiszeit'), tw=wt(sc,'Wasser'), td=wt(sc,'Deshalb'), tt=wt(sc,'tiefer'); tag(e,[16,58.3],'Eisschild',A(u,te+0.3,0.3),-110,0,'#fff',40); gauge(ctx,A(u,td-0.3,0.3),ease(clamp((u-td)/(tt-td))));
   fx.pop(ctx,'die Eiszeit',win(u,te-0.2,tw-0.1,0.15),u,te-0.2,600,'#fff',130); fx.pop(ctx,'Wasser steckt im Eis',win(u,tw-0.1,td-0.1,0.15),u,tw-0.1,600,'#fff',90); fx.pop(ctx,'Meer viel tiefer',A(u,tt-0.3,0.15),u,tt-0.3,600,'#fff',116);}]},
 {head:'Menschen in der Nordsee', say:S_say[3], cams:[{at:0,view:vIce,fly:0.6},{at:0.1,view:vN2,fly:2}], swish:[0.1], pops:[sc=>wt(sc,'Menschen'),sc=>wt(sc,'jagten')],
  under:[e=>dogger(e,D10,0.98,A(e.u,wt(e.sc,'zwischen')-0.6,0.5))],
  over:[e=>{const {u,sc,ctx,t}=e; const tm=wt(sc,'Menschen'), tj=wt(sc,'jagten'), tf=wt(sc,'fischten'), tz=wt(sc,'zwischen'); [[3.2,54.7],[5.2,53.9],[1.9,53.4],[6.6,54.5],[4.2,55.4],[3.6,52.9]].forEach((c,i)=>{const q=P(e,c); camp(ctx,q[0],q[1],1.25,t,A(u,tm-0.2+i*0.18,0.3));});
   fx.pop(ctx,'hier lebten Menschen',win(u,tm-0.3,tj-0.1,0.15),u,tm-0.3,600,'#fff',90); fx.pop(ctx,'Jagen & Fischen',win(u,tj,tz-0.1,0.15),u,tj,600,GO,112); fx.pop(ctx,'Flüsse, Seen, Sümpfe',A(u,tz,0.15),u,tz,600,'#fff',90);}]},
 {head:'Das Meer steigt', say:S_say[4], cams:[{at:0,view:vN2,fly:0.6},{at:0.2,view:vNS,fly:6}], pops:[sc=>wt(sc,'wärmer'),sc=>wt(sc,'Inseln')],
  under:[e=>{const {u,sc}=e; const tm=wt(sc,'Das Eis'), ti=wt(sc,'Aus dem'), tn=wt(sc,'Inseln'); stage(e,clamp((u-tm)/(ti-tm))+clamp((u-ti)/(tn+0.4-ti))*0.999);}],
  over:[e=>{const {u,sc,ctx}=e; const tw=wt(sc,'wärmer'), te=wt(sc,'Das Eis'), tm=wt(sc,'Meer'), ti=wt(sc,'Aus dem'), tn=wt(sc,'Inseln'); fx.pop(ctx,'es wird wärmer',win(u,tw-0.3,te-0.05,0.15),u,tw-0.3,600,OR,116); fx.pop(ctx,'das Eis schmilzt',win(u,te,tm-0.1,0.15),u,te,600,'#fff',110); fx.pop(ctx,'das Meer steigt',win(u,tm,ti-0.05,0.15),u,tm,600,'#8CCBFF',114); fx.pop(ctx,'nur noch Inseln',A(u,tn-0.5,0.15),u,tn-0.5,600,'#fff',114); tag(e,BANK,'Doggerbank',A(u,tn,0.3),-110,-70,'#fff',36);}]},
 {head:'Der Tsunami', say:S_say[5], cams:[{at:0,view:vNS,fly:0.6},{at:0.1,view:vTs,fly:1.8},{at:sc=>wt(sc,'Und irgendwann')-0.3,view:vNS,fly:1.8}], swish:[0.1,sc=>wt(sc,'Und irgendwann')-0.3], pops:[sc=>wt(sc,'8.200'),sc=>wt(sc,'Tsunami'),sc=>wt(sc,'versank')],
  under:[e=>{const {u,sc}=e; dogger(e,D08,0.95*(1-A(u,wt(sc,'versank')-0.1,1.4)),0); waves(e,u-wt(sc,'gewaltiger')+0.5,win(u,wt(sc,'gewaltiger')-0.5,wt(sc,'Und irgendwann')+0.6,0.3));}],
  over:[e=>{const {u,sc,ctx,t}=e; const t8=wt(sc,'8.200'), tg=wt(sc,'gewaltiger'), tt=wt(sc,'Tsunami'), tu=wt(sc,'Und irgendwann'), tv=wt(sc,'versank'); fx.pop(ctx,'vor 8.200 Jahren',win(u,t8-0.2,tg-0.1,0.15),u,t8-0.2,600,'#fff',110); const a=win(u,tg-0.6,tu-0.2,0.3); pulse(e,STOR,t,a,RED,13); tag(e,STOR,'Hangrutsch vor Norwegen',a,-60,-64,'#fff',34); fx.pop(ctx,'Tsunami!',win(u,tt-0.2,tu-0.1,0.15),u,tt-0.2,1180,RED,150); fx.pop(ctx,'versunken',A(u,tv-0.1,0.15),u,tv-0.1,600,'#8CCBFF',140);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Tsunami')-0.2)]},
 {head:'Der Beweis', say:S_say[6], cams:[{at:0,view:vNS,fly:0.6},{at:0.2,view:vCo,fly:2.4}], swish:[0.2], pops:[sc=>wt(sc,'1931'),sc=>wt(sc,'Harpunenspitze'),sc=>wt(sc,'Mammuts')],
  under:[],
  over:[e=>{const {u,sc,ctx,t}=e; const t9=wt(sc,'1931'), tk=wt(sc,'Fischkutter'), th=wt(sc,'Harpunenspitze'), tg=wt(sc,'geschnitzt'), tb=wt(sc,'Bis heute'), tw=wt(sc,'Werkzeuge'), tm=wt(sc,'Mammuts'); const q=P(e,COL); const pa=A(u,th-0.4,0.3), sa=win(u,t9-0.2,th-0.3,0.3);
   if(sa>0){line(e,[COL,[2.7,53.5],[3.4,53.7]],'rgba(255,255,255,0.7)',sa,5,[8,10]); fx.ship(ctx,q[0],q[1]+Math.sin(t*2)*5,Math.PI,3,'#fff',sa); tag(e,COL,'vor Norfolk',sa,-110,80,'#fff',34);}
   panel(ctx,pa,130,700,820,560); harpoon(ctx,540,960,1.35*(0.8+0.2*pa),Math.min(pa,1-A(u,tm-0.4,0.3))); if(u>tm-0.4) mammoth(ctx,520,985,2.5,A(u,tm-0.4,0.3)); if(pa>0&&u<tm-0.4){ctx.save(); ctx.globalAlpha=pa; ctx.textAlign='center'; ctx.font=`800 38px ${FD}`; ctx.fillStyle='#fff'; ctx.fillText('rund 22 cm lang, aus Hirschgeweih',540,1190); ctx.restore();}
   fx.pop(ctx,'Woher wissen wir das?',win(u,0.05,t9-0.3,0.15),u,0.05,600,'#fff',84); fx.pop(ctx,'1931',win(u,t9-0.2,th-0.4,0.15),u,t9-0.2,600,'#fff',170); fx.pop(ctx,'uralte Harpune',win(u,th-0.2,tb-0.1,0.15),u,th-0.2,600,GO,120); fx.pop(ctx,'Funde bis heute',win(u,tb,tm-0.5,0.15),u,tb,600,'#fff',114); fx.pop(ctx,'sogar Mammuts!',A(u,tm-0.4,0.15),u,tm-0.4,600,GO,116);}]},
 {say:S_say[7], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vNS,fly:4.5}],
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
return {tag:'GEOFY · WOW #16', scenes, wt};
}
