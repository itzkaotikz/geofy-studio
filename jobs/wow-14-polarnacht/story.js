// Wow #14 – Polarnacht (Utqiagvik)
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
function plane(ctx,x,y,ang,s,a){ctx.save(); ctx.globalAlpha=a; ctx.translate(x,y); ctx.rotate(ang); ctx.scale(s,s); ctx.fillStyle='#fff'; ctx.strokeStyle='rgba(5,14,24,0.8)'; ctx.lineWidth=3; ctx.beginPath();
 ctx.moveTo(18,0); ctx.lineTo(6,-3); ctx.lineTo(-2,-16); ctx.lineTo(-7,-16); ctx.lineTo(-2,-3); ctx.lineTo(-12,-3); ctx.lineTo(-16,-8); ctx.lineTo(-19,-8); ctx.lineTo(-16,0); ctx.lineTo(-19,8); ctx.lineTo(-16,8); ctx.lineTo(-12,3); ctx.lineTo(-2,3); ctx.lineTo(-7,16); ctx.lineTo(-2,16); ctx.lineTo(6,3); ctx.closePath(); ctx.stroke(); ctx.fill(); ctx.restore();}
// Kamera-Ansichten
const NB='#4D9BFF', DARK='4,8,22';
const UTQ=[-156.79,71.29], FAI=[-147.72,64.84];
const vNA=VW(-140,60,62), vAK=VW(-153,69,34), vU=VW(-155.5,71.0,14); const vG=vAK; const CYc=1180;
function shade(ctx,a,rgb=DARK){if(a<=0) return; ctx.save(); ctx.fillStyle=`rgba(${rgb},${a})`; ctx.fillRect(0,0,KV.W,KV.H); ctx.restore();}
function sun(ctx,x,y,r,a,col='255,214,90'){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; const g=ctx.createRadialGradient(x,y,r*0.6,x,y,r*3); g.addColorStop(0,`rgba(${col},0.55)`); g.addColorStop(1,`rgba(${col},0)`); ctx.fillStyle=g; ctx.fillRect(x-r*3,y-r*3,r*6,r*6); ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fillStyle=`rgb(${col})`; ctx.fill(); ctx.restore();}
function horizon(ctx,y,a){if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.strokeStyle='#fff'; ctx.lineWidth=5; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(140,y); ctx.lineTo(940,y); ctx.stroke(); ctx.restore();}
function sunset(ctx,k,a){if(a<=0) return; const y=lerp(800,1210,k); ctx.save(); ctx.beginPath(); ctx.rect(0,0,KV.W,1080); ctx.clip(); sun(ctx,540,y,90,a,k>0.5?'255,150,70':'255,214,90'); ctx.restore(); horizon(ctx,1080,a);}
function aurora(ctx,t,a){if(a<=0) return; ctx.save(); ctx.globalCompositeOperation='lighter'; for(let b=0;b<3;b++){const base=1010+b*70; for(let x=0;x<=1080;x+=12){const y=base+Math.sin(x*0.006+t*0.9+b*1.7)*60+Math.sin(x*0.015-t*0.6+b)*22; const h=230+40*Math.sin(x*0.02+t+b); const g=ctx.createLinearGradient(0,y-h,0,y); const c=['90,255,170','80,230,220','170,120,255'][b]; g.addColorStop(0,`rgba(${c},0)`); g.addColorStop(1,`rgba(${c},${0.26*a})`); ctx.fillStyle=g; ctx.fillRect(x,y-h,12.5,h);}} ctx.restore();}
// Zeitleiste Nov – Jan (18.11. bis 23.1.)
function timeline(ctx,a,p,b){if(a<=0) return; const x=130,y=740,w=820,h=330; ctx.save(); ctx.globalAlpha=a; rr(ctx,x,y,w,h,32); ctx.fillStyle='rgba(6,20,40,0.94)'; ctx.fill(); const X=x+50,WW=w-100,Y=y+120,H=80,days=92; const s=17/days, e=83/days;
 rr(ctx,X,Y,WW,H,16); ctx.fillStyle='#FFD65A'; ctx.fill(); ctx.fillStyle='#0A1230'; if(p>0) ctx.fillRect(X+WW*s,Y,WW*(e-s)*p,H);
 ctx.font=`800 34px ${FD}`; ctx.fillStyle='#fff'; ctx.textAlign='center'; [['Nov',15],['Dez',45.5],['Jan',76.5]].forEach(([n,d])=>ctx.fillText(n,X+WW*d/days,Y-28));
 [30,61].forEach(d=>{ctx.fillStyle='rgba(255,255,255,0.35)'; ctx.fillRect(X+WW*d/days-1.5,Y-10,3,H+20);});
 ctx.fillStyle='#FFD65A'; ctx.globalAlpha=a*Math.min(1,p*6); ctx.fillText('18. Nov.',X+WW*s,Y+H+52); ctx.globalAlpha=a*b; ctx.fillText('≈ 23. Jan.',X+WW*e-10,Y+H+52);
 if(p>0.5){ctx.globalAlpha=a*(p-0.5)*2; ctx.fillStyle='#fff'; ctx.fillText('keine Sonne',X+WW*(s+e)/2,Y+52);} ctx.restore();}
// Schiefe Erdkugel: Sonne links, Nordpol nach rechts (weg von der Sonne) gekippt
function globe(ctx,a,u,t,tk){if(a<=0) return; const cx=600,cy=930,R=265; ctx.save(); ctx.globalAlpha=a; rr(ctx,110,630,860,640,32); ctx.fillStyle='rgba(4,10,26,0.95)'; ctx.fill(); ctx.clip();
 sun(ctx,110,cy,70,a); ctx.globalAlpha=a; ctx.strokeStyle='rgba(255,214,90,0.8)'; ctx.lineWidth=5; ctx.lineCap='round'; for(let i=-2;i<=2;i++){const o=(t*60)%34; ctx.setLineDash([18,16]); ctx.lineDashOffset=-o; ctx.beginPath(); ctx.moveTo(205,cy+i*88); ctx.lineTo(cx-Math.sqrt(R*R-(i*88)**2)-14,cy+i*88); ctx.stroke();} ctx.setLineDash([]);
 const tilt=23.4*eout(tk); const pr=d3.geoOrthographic().rotate([150-t*22,0,GSGN*tilt]).translate([cx,cy]).scale(R).clipAngle(90); const pa=d3.geoPath(pr,ctx);
 ctx.beginPath(); ctx.arc(cx,cy,R,0,7); ctx.fillStyle='#1C5FA8'; ctx.fill(); ctx.beginPath(); for(const f of KV.byId().values()) pa(f); ctx.fillStyle='#7FB56A'; ctx.fill();
 ctx.beginPath(); ctx.arc(cx,cy,R+1,-Math.PI/2,Math.PI/2); ctx.closePath(); ctx.fillStyle='rgba(3,6,20,0.78)'; ctx.fill();
 const par={type:'LineString',coordinates:d3.range(0,361,4).map(l=>[l-180,71.3])}; ctx.beginPath(); pa(par); ctx.strokeStyle=GO; ctx.lineWidth=6; ctx.stroke();
 if(tk>=1){ctx.fillStyle=GO; ctx.font=`800 32px ${FD}`; ctx.textAlign='left'; ctx.fillText('Utqiagvik',cx+186,cy-196);}
 const th=tilt*Math.PI/180, ax=(s)=>[cx+Math.sin(th)*s,cy-Math.cos(th)*s]; const p0=ax(R),p1=ax(R+58),p2=ax(-R),p3=ax(-R-40); ctx.strokeStyle='#fff'; ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(...p0); ctx.lineTo(...p1); ctx.moveTo(...p2); ctx.lineTo(...p3); ctx.stroke();
 ctx.restore();}
const GSGN=-1;
const scenes=[
 {head:'Zwei Monate ohne Sonne', headInstant:true, say:S_say[0], cams:[{at:0,view:vNA},{at:0.3,view:vAK,fly:4}], pops:[sc=>wt(sc,'unter'),sc=>wt(sc,'zwei')],
  under:[e=>shade(e.ctx,0.4*A(e.u,wt(e.sc,'geht'),1.4))],
  over:[e=>{const {u,sc,ctx}=e; const tg=wt(sc,'geht'), tz=wt(sc,'zwei'); sunset(ctx,ease(clamp((u-tg+0.3)/1.3)),win(u,0,tz+2.5,0.15)); fx.pop(ctx,'über 2 Monate weg',A(u,tz-0.3,0.15),u,tz-0.3,600,GO,110);}]},
 {head:'Utqiagvik, Alaska', say:S_say[1], cams:[{at:0,view:vAK,fly:0.6},{at:sc=>wt(sc,'Es ist')-0.5,view:vU,fly:2.2}], swish:[sc=>wt(sc,'Es ist')-0.5], pops:[sc=>wt(sc,'Utqiagvik'),sc=>wt(sc,'5.000')],
  under:[e=>{shade(e.ctx,0.1); fill(e,'USA',NB,0.35,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tu=wt(sc,'Utqiagvik'), tn=wt(sc,'nördlichste'), t5=wt(sc,'5.000'); pulse(e,UTQ,t,A(u,tu-0.2,0.3),GO,11); tag(e,UTQ,'Utqiagvik',A(u,tu-0.1,0.3),-20,70,'#fff',44);
   fx.pop(ctx,'nördlichste Stadt der USA',win(u,tn-0.2,t5-0.5,0.15),u,tn-0.2,600,'#fff',78); fx.counter(ctx,0,5000,A(u,t5-0.4,0.2),u,t5-0.4,600,150,''); chip(ctx,'Einwohner (rund)',CYc,A(u,t5,0.25));}]},
 {head:'Die Polarnacht', say:S_say[2], cams:[{at:0,view:vU,fly:0.6},{at:0.3,view:vAK,fly:3}], pops:[sc=>wt(sc,'letzten'),sc=>wt(sc,'Polarnacht')],
  under:[e=>shade(e.ctx,0.1+0.35*A(e.u,wt(e.sc,'letzten'),1))],
  over:[e=>{const {u,sc,ctx,t}=e; const tl=wt(sc,'letzten'), te=wt(sc,'Erst'), tj=wt(sc,'Januar'), tp=wt(sc,'Polarnacht'); timeline(ctx,A(u,0.1,0.3),ease(clamp((u-tl)/(tj+0.3-tl))),A(u,tj,0.3));
   fx.pop(ctx,'letzter Sonnenuntergang',win(u,tl-0.2,te-0.1,0.15),u,tl-0.2,600,'#fff',80); fx.pop(ctx,'Ende Januar',win(u,te,tp-0.4,0.15),u,te,600,GO,130); fx.pop(ctx,'Polarnacht',A(u,tp-0.2,0.15),u,tp-0.2,600,'#fff',150);}]},
 {head:'Warum?', say:S_say[3], cams:[{at:0,view:vAK,fly:0.6}], pops:[sc=>wt(sc,'schief'),sc=>wt(sc,'Horizont')],
  under:[e=>shade(e.ctx,0.6)],
  over:[e=>{const {u,sc,ctx,t}=e; const ts=wt(sc,'schief'), tw=wt(sc,'weggekippt'), th=wt(sc,'Horizont'); globe(ctx,A(u,0.1,0.3),u,t,clamp((u-ts+0.4)/1.1));
   fx.pop(ctx,'Die Erdachse ist schief',win(u,ts-0.3,tw-0.4,0.15),u,ts-0.3,560,'#fff',82); fx.pop(ctx,'weg von der Sonne',win(u,tw-0.3,th-0.8,0.15),u,tw-0.3,560,GO,100); fx.pop(ctx,'bleibt im Schatten',A(u,th-0.7,0.15),u,th-0.7,560,'#fff',100);}]},
 {head:'Nicht ganz dunkel', say:S_say[4], cams:[{at:0,view:vU,fly:0.6},{at:0.3,view:vAK,fly:4}], swish:[0.3], pops:[sc=>wt(sc,'Dämmerlicht'),sc=>wt(sc,'Polarlichter')],
  under:[e=>{const {u,sc}=e; const td=wt(sc,'blaues'), tp=wt(sc,'Polarlichter'); shade(e.ctx,0.42-0.3*A(u,td-0.3,0.8)+0.25*A(u,tp-0.4,0.5)); shade(e.ctx,0.32*win(u,td-0.3,tp-0.2,0.5),'50,110,230');}],
  over:[e=>{const {u,sc,ctx,t}=e; const tp=wt(sc,'paar'), td=wt(sc,'blaues'), tl=wt(sc,'Polarlichter'); aurora(ctx,t,A(u,tl-0.4,0.6)); pulse(e,UTQ,t,1,GO,11); tag(e,UTQ,'Utqiagvik',1,-20,70,'#fff',40);
   fx.pop(ctx,'ein paar Stunden',win(u,tp-0.2,td-0.1,0.15),u,tp-0.2,600,'#fff',110); fx.pop(ctx,'blaues Dämmerlicht',win(u,td,tl-0.4,0.15),u,td,600,'#9CC4FF',100); fx.pop(ctx,'Polarlichter',A(u,tl-0.2,0.15),u,tl-0.2,600,'#8CFFC0',140);}]},
 {head:'Und im Sommer?', say:S_say[5], cams:[{at:0,view:vAK,fly:0.6},{at:0.2,view:vNA,fly:3}], swish:[0.2], pops:[sc=>wt(sc,'umgekehrt'),sc=>wt(sc,'drei')],
  under:[e=>{const {u,sc}=e; const a=A(u,wt(sc,'umgekehrt')-0.2,0.7); shade(e.ctx,0.35*(1-a)); shade(e.ctx,0.16*a,'255,205,110');}],
  over:[e=>{const {u,sc,ctx,t}=e; const tu=wt(sc,'umgekehrt'), td=wt(sc,'drei'); const a=A(u,tu-0.2,0.5), w=t*1.5; horizon(ctx,1130,a); sun(ctx,540+300*Math.cos(w),930+110*Math.sin(w),58,a);
   fx.pop(ctx,'genau umgekehrt',win(u,tu-0.2,td-0.3,0.15),u,tu-0.2,600,'#fff',110); fx.pop(ctx,'fast 3 Monate Sonne',A(u,td-0.2,0.15),u,td-0.2,600,GO,100);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'umgekehrt'))]},
 {head:'Keine Straße', say:S_say[6], cams:[{at:0,view:vAK,fly:0.6}], pops:[sc=>wt(sc,'keine'),sc=>wt(sc,'1.000')],
  under:[e=>{shade(e.ctx,0.15); fill(e,'USA',NB,0.3,2);}],
  over:[e=>{const {u,sc,ctx,t}=e; const tk=wt(sc,'keine'), tw=wt(sc,'Wer'), tf=wt(sc,'fliegen'), t1=wt(sc,'1.000'); pulse(e,UTQ,t,1,GO,11); tag(e,UTQ,'Utqiagvik',1,42,0,'#fff',36); pulse(e,FAI,t,1,'#fff',8); tag(e,FAI,'Fairbanks',1,20,54,'#fff',34);
   const p=P(e,FAI), q=P(e,UTQ); line(e,[FAI,UTQ],'rgba(255,255,255,0.75)',u<tw?A(u,0.2,0.4):0,9,[18,16]); fx.xmark(ctx,(p[0]+q[0])/2,(p[1]+q[1])/2,win(u,tk,tw,0.2),1.4);
   fx.pop(ctx,'keine einzige Straße',win(u,tk-0.1,tw-0.1,0.15),u,tk-0.1,600,RED,100); if(u>tw){line(e,[FAI,UTQ],GO,1,6,[6,16]); const k=ease(clamp((u-tw)/2.2)); plane(ctx,lerp(p[0],q[0],k),lerp(p[1],q[1],k),Math.atan2(q[1]-p[1],q[0]-p[0]),2.6,1);}
   fx.pop(ctx,'nur per Flugzeug',win(u,tf-0.4,t1-0.6,0.15),u,tf-0.4,600,'#fff',110); fx.pop(ctx,'seit über 1.000 Jahren',A(u,t1-0.4,0.15),u,t1-0.4,600,GO,90);}]},
 {say:S_say[7], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vNA,fly:4.5}],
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
return {tag:'GEOFY · WOW #14', scenes, wt};
}
