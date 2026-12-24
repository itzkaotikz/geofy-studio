// Krieg auf der Karte #6 – Liechtenstein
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
const NB='#4D9BFF', GR='#7FCB6A';
const VAD=[9.521,47.141], JOCH=[10.453,46.528], BERL=[13.4,52.5], WIEN=[16.37,48.2], ROUTE=[VAD,[9.62,47.2],[9.83,47.14],[10.12,47.13],[10.45,47.14],[10.56,46.98],[10.52,46.85],[10.55,46.68],[10.58,46.62],JOCH];
const B66=[JOCH,[10.55,46.47],[10.62,46.44],[10.6,46.3],[10.55,46.15],[10.45,46.0]];
const vEur=VW(12,50.5,22), vAlp=VW(9.9,47.1,7), vLie=VW(9.54,47.15,2.2), vRt=VW(10.05,47.03,3.0), vJo=vRt; const vG=vAlp; const CYc=1180;
function soldier(ctx,x,y,s,col,a){ctx.save(); ctx.globalAlpha=a; ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle=col; ctx.beginPath(); ctx.arc(0,-13,7.5,0,7); ctx.fill(); ctx.fillRect(-7,-25,14,7); rr(ctx,-9,-4,18,26,6); ctx.fill(); ctx.strokeStyle=col; ctx.lineWidth=3; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(13,20); ctx.lineTo(13,-26); ctx.stroke(); ctx.restore();}
// 80 Soldaten als Raster, n81 = Einblendung des 81.
function troop(ctx,a,k,n81,t){if(a<=0) return; const x=130,y=700,w=820,h=560; ctx.save(); ctx.globalAlpha=a; rr(ctx,x,y,w,h,32); ctx.fillStyle='rgba(6,20,40,0.93)'; ctx.fill(); ctx.restore();
 for(let i=0;i<80;i++){const c=i%16,r=Math.floor(i/16); const ai=clamp(k*90-i); if(ai<=0) continue; soldier(ctx,x+65+c*46,y+75+r*82+Math.sin(t*7+i)*2.5,1.12,'#DCE6F2',a*ai);}
 if(n81>0){const s=1.9+0.8*Math.max(0,1-n81); ctx.save(); ctx.globalAlpha=a*n81*0.35; ctx.fillStyle=GO; ctx.beginPath(); ctx.arc(540,y+490,56+5*Math.sin(t*5),0,7); ctx.fill(); ctx.restore(); soldier(ctx,540,y+492,s,GO,a*n81);}}
function card(ctx,x,y,w,h,txt,sub,a,col){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.translate(0,(1-a)*40); rr(ctx,x,y,w,h,28); ctx.fillStyle='rgba(6,20,40,0.94)'; ctx.fill(); ctx.strokeStyle=col; ctx.lineWidth=5; ctx.stroke(); ctx.restore(); soldier(ctx,x+w/2,y+130,3,col,a); ctx.save(); ctx.globalAlpha=a; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.font=`800 42px ${FD}`; ctx.fillText(txt,x+w/2,y+265); ctx.fillStyle='rgba(255,255,255,0.75)'; ctx.font=`800 32px ${FD}`; ctx.fillText(sub,x+w/2,y+312); ctx.restore();}
const lie=(e,a)=>fill(e,'LIE',GO,a,3);
// Nahansicht: Satellitenbild abdunkeln und Länder als Flächen zeigen
function near(e,a){if(a<=0) return; const {ctx}=e; ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='#0A1A30'; ctx.fillRect(0,0,KV.W,KV.H); ctx.restore(); fill(e,'CHE','#8FB4E8',a*0.45,3); fill(e,'AUT','#E8A0A4',a*0.4,3); fill(e,'ITA','#9AD6A0',a*0.4,3); fill(e,'DEU','#C9CFDA',a*0.3,3);}
const border=(e,a)=>{line(e,B66,RED,a,7,[14,10]);};
const scenes=[
 {head:'80 gingen, 81 kamen', headInstant:true, say:S_say[0], cams:[{at:0,view:vEur},{at:0.2,view:vAlp,fly:4}], pops:[sc=>wt(sc,'80'),sc=>wt(sc,'81')],
  under:[e=>lie(e,1)],
  over:[e=>{const {u,sc,ctx,t}=e; const t8=wt(sc,'80'), tz=wt(sc,'zurück'), t1=wt(sc,'81'); troop(ctx,A(u,0.05,0.2),clamp((u+0.3)/1.4),A(u,t1-0.1,0.25),t);
   fx.pop(ctx,'80 gehen los',win(u,Math.max(0.05,t8-0.3),tz-0.1,0.15),u,Math.max(0.05,t8-0.3),600,'#fff',130); fx.pop(ctx,'81 kommen zurück',A(u,t1-0.2,0.15),u,t1-0.2,600,GO,110);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'81'))]},
 {head:'Liechtenstein', say:S_say[1], cams:[{at:0,view:vAlp,fly:0.6},{at:0.2,view:vLie,fly:2.4},{at:sc=>wt(sc,'1866')-0.5,view:vEur,fly:2.2},{at:sc=>wt(sc,'Und auch')-0.2,view:vAlp,fly:2.4}], swish:[0.2,sc=>wt(sc,'1866')-0.5], pops:[sc=>wt(sc,'winziges'),sc=>wt(sc,'1866'),sc=>wt(sc,'ganze')],
  under:[e=>near(e,win(e.u,0.6,wt(e.sc,'1866')-0.5,0.6)*0.92),e=>lie(e,1)],
  over:[e=>{const {u,sc,ctx,t}=e; const tl=wt(sc,'Liechtenstein'), tw=wt(sc,'winziges'), ts=wt(sc,'Schweiz'), to=wt(sc,'Österreich'), t6=wt(sc,'1866'), tp=wt(sc,'Preußen'), tg=wt(sc,'gegen'), tu=wt(sc,'Und auch'), tf=wt(sc,'fast');
   tag(e,[9.53,47.28],'Liechtenstein',win(u,tl+0.4,t6-0.5,0.3),-150,-40,'#fff',40); tag(e,[9.25,47.05],'Schweiz',win(u,ts-0.1,t6-0.5,0.3),-60,0,'#fff',38); tag(e,[9.85,47.05],'Österreich',win(u,to-0.1,t6-0.5,0.3),-60,0,'#fff',38);
   fx.pop(ctx,'winzig klein',win(u,tw-0.1,ts-0.2,0.15),u,tw-0.1,600,'#fff',130); fx.pop(ctx,'1866',win(u,t6-0.2,tu,0.15),u,t6-0.2,600,'#fff',170);
   const ap=win(u,tp-0.1,tu,0.3), aw=win(u,tg,tu,0.3); const b=P(e,BERL), w=P(e,WIEN); pulse(e,BERL,t,ap,NB,12); tag(e,BERL,'Preußen',ap,30,-14,'#fff',42); pulse(e,WIEN,t,aw,RED,12); tag(e,WIEN,'Österreich',aw,-60,70,'#fff',42);
   if(u<tu){const m=[(b[0]+w[0])/2,(b[1]+w[1])/2]; arrow(ctx,b[0]+4,b[1]+30,m[0]-6,m[1]-22,A(u,tg,0.4),NB,12); arrow(ctx,w[0]-6,w[1]-30,m[0]+8,m[1]+22,A(u,tg+0.15,0.4),RED,12);}
   pulse(e,VAD,t,A(u,tu,0.3),GO,10); tag(e,VAD,'Liechtenstein',A(u,tu+0.8,0.3),24,0,'#fff',40); fx.pop(ctx,'fast die ganze Armee',A(u,tf-0.1,0.15),u,tf-0.1,600,GO,92);}]},
 {head:'Eine Bedingung', say:S_say[2], cams:[{at:0,view:vAlp,fly:0.6},{at:0.3,view:VW(10.6,50.9,15),fly:2.4}], swish:[0.3], pops:[sc=>wt(sc,'Bedingung'),sc=>wt(sc,'nicht')],
  under:[e=>lie(e,1)],
  over:[e=>{const {u,sc,ctx,t}=e; const tb=wt(sc,'Bedingung'), tn=wt(sc,'nicht'); pulse(e,VAD,t,1,GO,10); tag(e,VAD,'Liechtenstein',1,24,24,'#fff',36); const v=P(e,VAD), b=P(e,BERL); tag(e,BERL,'Preußen',A(u,tn-0.4,0.3),20,-10,'#fff',38);
   fx.pop(ctx,'eine Bedingung',win(u,tb-0.2,tn-0.2,0.15),u,tb-0.2,600,'#fff',120); arrow(ctx,v[0]+8,v[1]-24,lerp(v[0],b[0],0.72),lerp(v[1],b[1],0.72),A(u,tn-0.4,0.5),'#fff',11); fx.xmark(ctx,lerp(v[0],b[0],0.42),lerp(v[1],b[1],0.42),A(u,tn+0.1,0.25),1.5);
   fx.pop(ctx,'nicht gegen Deutsche',A(u,tn-0.1,0.15),u,tn-0.1,600,GO,92);}]},
 {head:'Das Stilfser Joch', say:S_say[3], cams:[{at:0,view:vAlp,fly:0.6},{at:0.2,view:vRt,fly:2.0}], swish:[0.2], pops:[sc=>wt(sc,'Stilfser'),sc=>wt(sc,'kein einziger'),sc=>wt(sc,'keinen Kampf')],
  under:[e=>near(e,A(e.u,0.4,0.8)*0.92),e=>lie(e,1)],
  over:[e=>{const {u,sc,ctx,t}=e; const tj=wt(sc,'Stilfser'), th=wt(sc,'hoch'), ti=wt(sc,'Italien'), tk=wt(sc,'kein einziger'), tn=wt(sc,'keinen Kampf');
   line(e,ROUTE,GO,A(u,0.3,2.2),9,[16,10]); pulse(e,VAD,t,1,GO,9); tag(e,VAD,'Vaduz',1,-150,0,'#fff',36); pulse(e,JOCH,t,A(u,tj-0.1,0.3),RED,12); tag(e,JOCH,'Stilfser Joch',A(u,tj,0.3),-290,20,'#fff',40);
   fx.pop(ctx,'Stilfser Joch',win(u,tj-0.1,ti-0.5,0.15),u,tj-0.1,600,'#fff',120); chip(ctx,'Alpenpass, rund 2.750 m hoch',CYc+110,win(u,th-0.1,ti-0.3,0.25));
   border(e,A(u,ti-0.5,0.8)); tag(e,[9.95,46.18],'Italien',A(u,ti-0.2,0.3),0,0,'#fff',42); tag(e,[10.72,46.62],'Tirol',A(u,ti-0.2,0.3),0,0,'#fff',42); fx.pop(ctx,'Grenze von 1866',win(u,ti-0.3,tk-0.3,0.15),u,ti-0.3,600,RED,100);
   fx.pop(ctx,'kein einziger Feind',win(u,tk-0.1,tn-0.2,0.15),u,tk-0.1,600,'#fff',100); fx.stamp(ctx,'KEIN KAMPF',A(u,tn,0.2),u,tn,600,GR);}]},
 {head:'Der Weg nach Hause', say:S_say[4], cams:[{at:0,view:vJo,fly:0.6},{at:0.2,view:vRt,fly:2.0}], swish:[0.2], pops:[sc=>wt(sc,'Alle 80'),sc=>wt(sc,'einer mehr')],
  under:[e=>near(e,0.92),e=>lie(e,1)],
  over:[e=>{const {u,sc,ctx,t}=e; const tw=wt(sc,'wenigen'), ta=wt(sc,'Alle 80'), tl=wt(sc,'Und der'), te=wt(sc,'einer mehr'); const back=ROUTE.slice().reverse();
   if(u<tl){line(e,ROUTE,'rgba(255,224,102,0.45)',1,7,[16,10]); pulse(e,VAD,t,1,GO,9); tag(e,VAD,'Vaduz',1,-150,0,'#fff',36); tag(e,JOCH,'Stilfser Joch',1,-290,20,'#fff',36);
    if(u>ta-0.3){const k=ease(clamp((u-ta+0.3)/(tl-ta))); for(let i=0;i<9;i++){const f=clamp(k*1.45-i*0.055)*(back.length-1), j=Math.min(back.length-2,Math.floor(f)), r=f-j; const p=P(e,back[j]), q=P(e,back[j+1]); soldier(ctx,lerp(p[0],q[0],r),lerp(p[1],q[1],r)-14+Math.sin(t*9+i)*3,1.25,'#fff',1);}}}
   fx.pop(ctx,'nach wenigen Wochen',win(u,tw-0.2,ta-0.2,0.15),u,tw-0.2,600,'#fff',96); fx.pop(ctx,'alle 80 gesund',win(u,ta-0.1,tl-0.1,0.15),u,ta-0.1,600,GR,120);
   troop(ctx,A(u,tl,0.25),1,A(u,te-0.1,0.3),t); fx.pop(ctx,'die Legende sagt …',win(u,tl,te-0.2,0.15),u,tl,600,'#fff',100); fx.pop(ctx,'einer mehr!',A(u,te-0.1,0.15),u,te-0.1,600,GO,140);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'einer mehr'))]},
 {head:'Wer war das?', say:S_say[5], cams:[{at:0,view:vRt,fly:0.6},{at:0.2,view:vAlp,fly:5}], pops:[sc=>wt(sc,'österreichischer'),sc=>wt(sc,'Italiener')],
  under:[e=>near(e,0.92*(1-A(e.u,0.4,1.2))),e=>lie(e,1)],
  over:[e=>{const {u,sc,ctx}=e; const to=wt(sc,'österreichischer'), ti=wt(sc,'Italiener'), tg=wt(sc,'Ganz'); fx.pop(ctx,'Wer war Nr. 81?',win(u,0.05,tg-0.1,0.15),u,0.05,600,'#fff',110);
   card(ctx,110,730,420,360,'Offizier','aus Österreich?',A(u,to-0.2,0.35),RED); card(ctx,550,730,420,360,'Überläufer','aus Italien?',A(u,ti-0.2,0.35),GR); fx.pop(ctx,'bis heute unklar',A(u,tg,0.15),u,tg,600,GO,110);}]},
 {head:'Keine Armee mehr', say:S_say[6], cams:[{at:0,view:vAlp,fly:0.6},{at:0.2,view:vLie,fly:3}], swish:[0.2], pops:[sc=>wt(sc,'löste'),sc=>wt(sc,'keine')],
  under:[e=>near(e,A(e.u,0.4,1)*0.92),e=>lie(e,1)],
  over:[e=>{const {u,sc,ctx}=e; const tl=wt(sc,'löste'), tb=wt(sc,'bis heute'), tk=wt(sc,'keine'); fx.pop(ctx,'1868',win(u,0.2,tl+0.1,0.15),u,0.2,600,'#fff',170); fx.pop(ctx,'Armee aufgelöst',win(u,tl+0.1,tb-0.1,0.15),u,tl+0.1,600,'#fff',110);
   fx.pop(ctx,'bis heute',win(u,tb,tk-0.1,0.15),u,tb,600,'#fff',130); fx.stamp(ctx,'KEINE ARMEE',A(u,tk-0.05,0.2),u,tk-0.05,600,RED);}]},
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
return {tag:'GEOFY · KRIEG AUF DER KARTE #6', scenes, wt};
}
