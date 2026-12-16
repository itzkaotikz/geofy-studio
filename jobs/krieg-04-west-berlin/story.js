// Krieg auf der Karte #4 – West-Berlin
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
const CY2_='#7FD0FF', WBL='#3D8BFF', GR='#7FCB6A';
const BER=[13.40,52.50], TEM=[13.40,52.47], HAM=[9.99,53.55], HAN=[9.73,52.37], FRA=[8.68,50.11], HLM=[11.0,52.22];
const CORR=[[HAM,TEM],[HAN,TEM],[FRA,[11.2,51.4],TEM]];
const WB=[[13.30,52.66],[13.37,52.63],[13.39,52.60],[13.40,52.57],[13.40,52.537],[13.377,52.516],[13.39,52.507],[13.445,52.502],[13.47,52.48],[13.50,52.42],[13.42,52.38],[13.33,52.40],[13.25,52.41],[13.15,52.39],[13.12,52.42],[13.11,52.47],[13.12,52.53],[13.16,52.59],[13.25,52.63]];
const vDE=VW(10.6,51.3,10.5), vBer=VW(13.3,52.5,2.2), vMidDE=VW(11.6,52.0,6); const vG=vDE; const CYc=1180;
function poly(e,pts,col,a,stroke){if(a<=0) return; const {ctx}=e; ctx.save(); ctx.globalAlpha=a; ctx.beginPath(); pts.forEach((p,i)=>{const q=P(e,p); i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}); ctx.closePath(); ctx.fillStyle=col; ctx.fill(); if(stroke){ctx.globalAlpha=Math.min(1,a*1.6); ctx.strokeStyle=stroke; ctx.lineWidth=4; ctx.stroke();} ctx.restore();}
const wb=(e,a)=>poly(e,WB,'rgba(61,139,255,0.55)',a,'#9CC4FF');
function plane(ctx,x,y,ang,s,a){ctx.save(); ctx.globalAlpha=a; ctx.translate(x,y); ctx.rotate(ang); ctx.scale(s,s); ctx.fillStyle='#fff'; ctx.strokeStyle='rgba(5,14,24,0.8)'; ctx.lineWidth=3; ctx.beginPath();
 ctx.moveTo(18,0); ctx.lineTo(6,-3); ctx.lineTo(-2,-16); ctx.lineTo(-7,-16); ctx.lineTo(-2,-3); ctx.lineTo(-12,-3); ctx.lineTo(-16,-8); ctx.lineTo(-19,-8); ctx.lineTo(-16,0); ctx.lineTo(-19,8); ctx.lineTo(-16,8); ctx.lineTo(-12,3); ctx.lineTo(-2,3); ctx.lineTo(-7,16); ctx.lineTo(-2,16); ctx.lineTo(6,3); ctx.closePath(); ctx.stroke(); ctx.fill(); ctx.restore();}
function planes(e,pts,n,speed,a){if(a<=0) return; const q=pts.map(p=>P(e,p)).filter(Boolean); if(q.length<2) return; const L0=[0]; for(let i=1;i<q.length;i++) L0.push(L0[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1])); const tot=L0[L0.length-1];
 for(let k=0;k<n;k++){const f=((k/n)+e.t*speed)%1, d=f*tot; let i=1; while(i<L0.length-1&&L0[i]<d) i++; const r=(d-L0[i-1])/Math.max(1,L0[i]-L0[i-1]); plane(e.ctx,q[i-1][0]+(q[i][0]-q[i-1][0])*r,q[i-1][1]+(q[i][1]-q[i-1][1])*r,Math.atan2(q[i][1]-q[i-1][1],q[i][0]-q[i-1][0]),1.3,a*Math.min(1,f*8,(1-f)*8));}}
const corridors=(e,a,n=3,sp=0.25)=>{CORR.forEach(c=>{line(e,c,'rgba(255,255,255,0.55)',a,4,[10,10]); planes(e,c,n,sp,a);});};
const ddr=(e,a)=>fill(e,'DDR',RED,a,2.5);
const scenes=[
 {head:'Eine Stadt als Insel', headInstant:true, say:S_say[0], cams:[{at:0,view:vDE}], pops:[sc=>wt(sc,'Staat'),sc=>wt(sc,'Minute')],
  under:[e=>{const {u,sc}=e; fill(e,'DEU','#ffffff',0.25,2); ddr(e,A(u,wt(sc,'anderen')-0.2,0.4)*0.6);}],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'Staat'), tm=wt(sc,'Minute'), tr=wt(sc,'retten'); pulse(e,BER,t,A(u,0.1,0.3),WBL,10);
   fx.pop(ctx,'mitten im Osten',win(u,ts-0.6,tr,0.15),u,ts-0.6,600,'#fff',110); corridors(e,A(u,tr,0.5),3,0.3);
   fx.pop(ctx,'jede Minute ein Flugzeug',A(u,tm-0.2,0.15),u,tm-0.2,600,GO,68);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Minute'))]},
 {head:'West-Berlin', say:S_say[1], cams:[{at:0,view:vDE,fly:0.6},{at:0.1,view:vBer,fly:1.8},{at:sc=>wt(sc,'geteilt')-0.5,view:vDE,fly:1.8}], swish:[0.1,sc=>wt(sc,'geteilt')-0.5], pops:[sc=>wt(sc,'geteilt'),sc=>wt(sc,'160')],
  under:[e=>{const {u,sc}=e; const tg=wt(sc,'geteilt'); fill(e,'DEU',WBL,A(u,tg,0.4)*0.5,2); ddr(e,A(u,tg+0.3,0.4)*0.7); wb(e,A(u,0.8,0.5));}],
  over:[e=>{const {u,sc,ctx,t}=e; const tw=wt(sc,'West-Berlin.'), tg=wt(sc,'geteilt'), to=wt(sc,'Osten'), t1=wt(sc,'160');
   tag(e,[13.24,52.5],'West-Berlin',win(u,0.9,tg-0.6,0.3),-60,-110,'#fff',44); tag(e,[13.6,52.52],'Ost-Berlin',win(u,1.3,tg-0.6,0.3),120,60,'#fff',36);
   tag(e,[8.6,50.9],'Westen',A(u,tg+0.4,0.3),0,0,'#fff',40); tag(e,[12.6,51.3],'Osten',A(u,tg+0.7,0.3),0,0,'#fff',40); pulse(e,BER,t,A(u,to,0.3),WBL,10);
   line(e,[HLM,BER],GO,A(u,t1-0.4,0.8),8,[14,9]); fx.counter(ctx,0,160,A(u,t1-0.4,0.2),u,t1-0.4,600,150,' km');}]},
 {head:'Die Blockade', say:S_say[2], cams:[{at:0,view:vDE,fly:0.6},{at:0.3,view:vMidDE,fly:2.0}], swish:[0.3], pops:[sc=>wt(sc,'1948'),sc=>wt(sc,'Schiff'),sc=>wt(sc,'abgeschnitten')],
  under:[e=>{fill(e,'DEU',WBL,0.4,2); ddr(e,0.7); wb(e,0.9);}],
  over:[e=>{const {u,sc,ctx}=e; const t8=wt(sc,'1948'), tsp=wt(sc,'sperrte'), tS=wt(sc,'Straße'), tB=wt(sc,'Bahn'), tW=wt(sc,'Schiff'), tz=wt(sc,'zwei'), ta=wt(sc,'abgeschnitten');
   fx.pop(ctx,'1948',win(u,t8-0.3,tS-0.3,0.15),u,t8-0.3,600,'#fff',170); line(e,[HLM,BER],'rgba(255,255,255,0.7)',A(u,tsp,0.6),6);
   [[[11.6,52.25],tS,'Straße'],[[12.4,51.95],tB,'Bahn'],[[12.2,52.85],tW,'Schiff']].forEach(([ll,tt,n],i)=>{const q=P(e,ll); if(q){fx.xmark(ctx,q[0],q[1],A(u,tt,0.25),1.1); tag(e,ll,n,A(u,tt,0.3),0,i===0?-52:52,'#fff',32);}});
   fx.pop(ctx,'2 Millionen Menschen',win(u,tz-0.2,9,0.15),u,tz-0.2,600,'#fff',100); fx.stamp(ctx,'ABGESCHNITTEN',A(u,ta,0.2),u,ta,1180,RED);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'abgeschnitten'),'rgba(229,72,77,')]},
 {head:'Die Luftbrücke', say:S_say[3], cams:[{at:0,view:vMidDE,fly:0.6},{at:0.2,view:vDE,fly:2.0}], swish:[0.2], pops:[sc=>wt(sc,'Luft'),sc=>wt(sc,'Rosinenbomber')],
  under:[e=>{fill(e,'DEU',WBL,0.4,2); ddr(e,0.6); wb(e,0.9);}],
  over:[e=>{const {u,sc,ctx}=e; const tl=wt(sc,'Luft'), tA=wt(sc,'Amerikanische'), tk=wt(sc,'Kohle'), tm=wt(sc,'Mehl'), tp=wt(sc,'Milchpulver'), tr=wt(sc,'Rosinenbomber');
   corridors(e,A(u,tl-0.3,0.8),4,0.22); fx.pop(ctx,'die Luftbrücke',win(u,tl-0.2,tk-0.2,0.15),u,tl-0.2,600,GO,120);
   tag(e,HAM,'Hamburg',A(u,tA,0.3),0,-40,'#fff',30); tag(e,HAN,'Hannover',A(u,tA+0.2,0.3),0,44,'#fff',30); tag(e,FRA,'Frankfurt',A(u,tA+0.4,0.3),0,44,'#fff',30);
   chip(ctx,'Kohle',CYc-40,A(u,tk,0.25)); chip(ctx,'Mehl',CYc+80,A(u,tm,0.25)); chip(ctx,'Milchpulver',CYc+200,A(u,tp,0.25));
   fx.pop(ctx,'Rosinenbomber',A(u,tr,0.15),u,tr,600,'#fff',120);}]},
 {head:'Über ein Jahr', say:S_say[4], cams:[{at:0,view:vDE,fly:0.6},{at:sc=>wt(sc,'Rekordtag')-0.3,view:vMidDE,fly:1.8}], swish:[sc=>wt(sc,'Rekordtag')-0.3], pops:[sc=>wt(sc,'278.000'),sc=>wt(sc,'Minute'),sc=>wt(sc,'auf.')],
  under:[e=>{fill(e,'DEU',WBL,0.4,2); ddr(e,0.6); wb(e,0.9);}],
  over:[e=>{const {u,sc,ctx}=e; const t2=wt(sc,'278.000'), tr=wt(sc,'Rekordtag'), tm=wt(sc,'Minute'), t9=wt(sc,'1949'), ta=wt(sc,'auf.');
   corridors(e,1,u>tr?8:4,u>tr?0.35:0.22); fx.counter(ctx,0,278,win(u,t2-0.3,tr-0.2,0.2),u,t2-0.3,600,140,'.000 Flüge');
   fx.pop(ctx,'alle 62 Sekunden',win(u,tm-0.4,t9-0.3,0.15),u,tm-0.4,600,GO,110); fx.pop(ctx,'1949',win(u,t9-0.2,ta,0.15),u,t9-0.2,600,'#fff',160);
   fx.stamp(ctx,'BLOCKADE AUFGEGEBEN',A(u,ta,0.2),u,ta,600,GR);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'auf.'))]},
 {head:'Die Mauer', say:S_say[5], cams:[{at:0,view:vMidDE,fly:0.6},{at:0.2,view:vBer,fly:2.0}], swish:[0.2], pops:[sc=>wt(sc,'1961'),sc=>wt(sc,'155'),sc=>wt(sc,'1989')],
  under:[e=>{const {u,sc}=e; ddr(e,0.5); wb(e,0.9);}],
  over:[e=>{const {u,sc,ctx}=e; const ti=wt(sc,'Insel'), t6=wt(sc,'1961'), t5=wt(sc,'155'), t9=wt(sc,'1989');
   fx.pop(ctx,'die Insel blieb',win(u,ti-0.3,t6-0.2,0.15),u,ti-0.3,600,'#fff',110); fx.pop(ctx,'1961: die Mauer',win(u,t6-0.2,t5-0.3,0.15),u,t6-0.2,600,RED,110);
   line(e,WB.concat([WB[0]]),RED,(u<t9)?A(u,t6,2.4):Math.max(0,1-(u-t9)/0.8),9); fx.counter(ctx,0,155,win(u,t5-0.3,t9-0.2,0.2),u,t5-0.3,600,150,' km');
   tag(e,[13.24,52.5],'West-Berlin',A(u,0.8,0.3),0,0,'#fff',40); fx.pop(ctx,'1989: Mauerfall',A(u,t9,0.15),u,t9,600,GO,110);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'1989'))]},
 {say:S_say[6], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vDE,fly:4.5}],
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
return {tag:'GEOFY · KRIEG AUF DER KARTE #4', scenes, wt};
}
