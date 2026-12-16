// Wow #11 – Wallace-Linie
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
const GR='#7FCB6A', SAND='#E8CF96';
const BALI=[115.1,-8.4], LOMB=[116.3,-8.6], NG=[138,-4.5], AUS=[134,-24];
const vBL=VW(115.7,-8.3,3.4), vIndo=VW(119,-2,34), vSunda=VW(110,-1,36), vMak=VW(119,-1,14), vG=vIndo; const CYc=1180;
const WLINE=[[115.75,-9.6],[115.72,-8.4],[116.3,-7.2],[117.3,-5.5],[117.9,-3.5],[118.6,-1],[119.2,1.5],[119.6,3.5],[121.5,5.5],[124,8.5],[126.5,11.5],[127.5,14]];
const SUNDA=[[95,6],[99,12],[104,14],[109,12],[113,8],[117,7.2],[119,2],[117.3,-1],[116.6,-4.6],[115.65,-8.85],[112,-8.9],[106,-7.4],[102,-5],[97,1]];
const SAHUL=[[127,-8.5],[131,-6],[135,-3.5],[141,-2.5],[147,-5],[150,-10],[153,-25],[150,-37],[140,-38],[130,-32],[115,-35],[113,-22],[122,-15],[126,-12]];
function poly(e,pts,col,a){if(a<=0) return; const {ctx}=e; ctx.save(); ctx.globalAlpha=a; ctx.beginPath(); pts.forEach((p,i)=>{const q=P(e,p); i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}); ctx.closePath(); ctx.fillStyle=col; ctx.fill(); ctx.restore();}
function iline(e,a,col=PK,w=8){line(e,WLINE,col,a,w,[18,12]);}
function strait(ctx,a,u,t0){if(a<=0) return; const x=110,y=690,w=860,h=460; const k=eout(clamp((u-t0)/1.2)); ctx.save(); ctx.globalAlpha=a; rr(ctx,x,y,w,h,30); ctx.fillStyle='rgba(6,20,40,0.94)'; ctx.fill();
 const sea=y+120; ctx.fillStyle='rgba(63,169,255,0.55)'; ctx.fillRect(x+30,sea,w-60,h-150);
 ctx.fillStyle='#6E8F5A'; ctx.beginPath(); ctx.moveTo(x+30,sea-30); ctx.lineTo(x+260,sea-30); ctx.lineTo(x+330,sea+40); ctx.lineTo(x+380,y+h-30); ctx.lineTo(x+30,y+h-30); ctx.closePath(); ctx.fill();
 ctx.beginPath(); ctx.moveTo(x+w-30,sea-30); ctx.lineTo(x+w-260,sea-30); ctx.lineTo(x+w-330,sea+40); ctx.lineTo(x+w-380,y+h-30); ctx.lineTo(x+w-30,y+h-30); ctx.closePath(); ctx.fill();
 const drop=110*k; ctx.strokeStyle='#fff'; ctx.setLineDash([12,8]); ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(x+30,sea+drop); ctx.lineTo(x+w-30,sea+drop); ctx.stroke(); ctx.setLineDash([]);
 ctx.fillStyle='#fff'; ctx.font=`800 30px ${FD}`; ctx.textAlign='center'; ctx.fillText('Bali',x+150,sea-50); ctx.fillText('Lombok',x+w-150,sea-50); ctx.fillText('mehrere 100 m tief',x+w/2,y+h-50);
 ctx.fillStyle=CY2_; ctx.font=`700 22px ${KV.FM}`; ctx.fillText('Eiszeit-Meeresspiegel ≈ −120 m',x+w/2,sea+drop-12); ctx.restore();}
const CY2_='#7FD0FF';
const scenes=[
 {head:'Zwei Welten', headInstant:true, say:S_say[0], cams:[{at:0,view:vIndo},{at:0.3,view:vBL,fly:2.2}], swish:[0.3], pops:[sc=>wt(sc,'35'),sc=>wt(sc,'zwei')],
  under:[e=>{const {u,sc}=e; fill(e,'BALI',GR,A(u,wt(sc,'zwei'),0.4)*0.7,3); fill(e,'LOMB',OR,A(u,wt(sc,'zwei')+0.3,0.4)*0.7,3);}],
  over:[e=>{const {u,sc,ctx}=e; const t35=wt(sc,'35'), tz=wt(sc,'zwei'); iline(e,A(u,t35-0.3,1.2)); fx.counter(ctx,0,35,win(u,t35-0.3,tz,0.2),u,t35-0.3,600,160,' km Meer');
   fx.pop(ctx,'zwei Tierwelten',A(u,tz,0.15),u,tz,600,'#fff',120);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'zwei'))]},
 {head:'Bali', say:S_say[1], cams:[{at:0,view:vBL,fly:0.6}], pops:[sc=>wt(sc,'Bali'),sc=>wt(sc,'Asien'),sc=>wt(sc,'Tiger')],
  under:[e=>{fill(e,'BALI',GR,0.75,3); fill(e,'LOMB',OR,0.3,2);}],
  over:[e=>{const {u,sc,ctx}=e; const tb=wt(sc,'Bali'), tl=wt(sc,'Lombok'), ta=wt(sc,'Asien'), ts=wt(sc,'Spechte'), tt=wt(sc,'Tiger'); iline(e,1);
   tag(e,BALI,'Bali',A(u,tb,0.3),0,0,'#fff',40); tag(e,LOMB,'Lombok',A(u,tl,0.3),0,0,'#fff',40);
   fx.pop(ctx,'Bali: wie in Asien',win(u,ta-0.3,tt,0.15),u,ta-0.3,600,GR,104); chip(ctx,'Spechte',CYc-120,A(u,ts,0.25),'#0B1C2A','rgba(127,203,106,0.96)',40);
   chip(ctx,'Bali-Tiger (ausgestorben)',CYc,A(u,tt,0.25),'#0B1C2A','rgba(255,224,102,0.96)',40); fx.pop(ctx,'sogar ein Tiger',A(u,tt,0.15),u,tt,600,GO,110);}]},
 {head:'Lombok', say:S_say[2], cams:[{at:0,view:vBL,fly:0.6},{at:sc=>wt(sc,'östlich')-0.5,view:VW(130,-10,38),fly:2.0}], swish:[sc=>wt(sc,'östlich')-0.5], pops:[sc=>wt(sc,'Kakadus'),sc=>wt(sc,'Australien'),sc=>wt(sc,'Beuteltiere')],
  under:[e=>{const {u,sc}=e; fill(e,'BALI',GR,0.3,2); fill(e,'LOMB',OR,0.8,3); poly(e,SAHUL,'rgba(255,122,61,0.35)',A(u,wt(sc,'östlich'),0.6));}],
  over:[e=>{const {u,sc,ctx,t}=e; const tk=wt(sc,'Kakadus'), ta=wt(sc,'Australien'), to=wt(sc,'östlich'), tb=wt(sc,'Beuteltiere'); iline(e,1);
   fx.pop(ctx,'Lombok: Kakadus',win(u,tk-0.3,ta,0.15),u,tk-0.3,600,OR,110); fx.pop(ctx,'wie in Australien',win(u,ta,to,0.15),u,ta,600,'#fff',104);
   tag(e,NG,'Neuguinea',A(u,to+0.6,0.3),0,0,'#fff',34); tag(e,AUS,'Australien',A(u,to+0.6,0.3),0,0,'#fff',38); fx.pop(ctx,'Beuteltiere',A(u,tb,0.15),u,tb,600,OR,130);}]},
 {head:'Alfred Russel Wallace', say:S_say[3], cams:[{at:0,view:vIndo,fly:2.0}], swish:[0], pops:[sc=>wt(sc,'Wallace.'),sc=>wt(sc,'1859'),sc=>wt(sc,'Wallace-Linie')],
  under:[e=>{fill(e,'IDN','#ffffff',0.15,1.5);}],
  over:[e=>{const {u,sc,ctx}=e; const tw=wt(sc,'Wallace.'), t59=wt(sc,'1859'), tl=wt(sc,'Wallace-Linie');
   fx.badge(ctx,'Alfred Russel Wallace, Naturforscher',win(u,tw-0.6,tl+2,0.3),'rgba(6,20,40,0.85)'); fx.pop(ctx,'1859',win(u,t59-0.3,tl,0.15),u,t59-0.3,600,'#fff',170);
   iline(e,A(u,t59,2.0),PK,9); fx.pop(ctx,'die Wallace-Linie',A(u,tl,0.15),u,tl,600,PK,110);}]},
 {head:'Warum gerade hier?', say:S_say[4], cams:[{at:0,view:vIndo,fly:0.6},{at:sc=>wt(sc,'Eiszeiten')-0.4,view:vSunda,fly:2.0}], swish:[sc=>wt(sc,'Eiszeiten')-0.4], pops:[sc=>wt(sc,'Eiszeiten'),sc=>wt(sc,'100'),sc=>wt(sc,'hinüberlaufen')],
  under:[e=>{const {u,sc}=e; poly(e,SUNDA,'rgba(232,207,150,0.5)',A(u,wt(sc,'Sumatra')-0.3,1.0));}],
  over:[e=>{const {u,sc,ctx}=e; const tw=wt(sc,'warum'), te=wt(sc,'Eiszeiten'), t1=wt(sc,'100'), ts=wt(sc,'Sumatra'), th=wt(sc,'hinüberlaufen'); iline(e,1);
   fx.pop(ctx,'Warum gerade hier?',win(u,tw-0.3,te,0.15),u,tw-0.3,600,'#fff',110); fx.pop(ctx,'Eiszeit',win(u,te,t1-0.3,0.15),u,te,600,CY2_,140);
   fx.counter(ctx,0,100,win(u,t1-0.3,ts,0.2),u,t1-0.3,600,150,'+ m tiefer'); tag(e,[108,2],'Land bis Bali',A(u,ts+0.6,0.3),0,0,'#0B1C2A',34);
   [[[103,10],[103,1]],[[106,8],[110,-6]],[[109,9],[114,1]]].forEach(([a0,b0],i)=>{const q0=P(e,a0), q1=P(e,b0); if(q0&&q1) arrow(ctx,q0[0],q0[1],q1[0],q1[1],A(u,th-0.6+i*0.2,0.8),GR,9);});
   fx.pop(ctx,'Tiere laufen hinüber',A(u,th-0.4,0.15),u,th-0.4,600,GR,100);}]},
 {head:'Der Haken', say:S_say[5], cams:[{at:0,view:vBL,fly:1.8}], swish:[0], pops:[sc=>wt(sc,'Haken'),sc=>wt(sc,'tief'),sc=>wt(sc,'Endstation')],
  under:[e=>{fill(e,'BALI',GR,0.6,3); fill(e,'LOMB',OR,0.6,3);}],
  over:[e=>{const {u,sc,ctx}=e; const th=wt(sc,'Haken'), tt=wt(sc,'tief'), tn=wt(sc,'trocken'), te=wt(sc,'Endstation'); iline(e,1);
   fx.pop(ctx,'Der Haken',win(u,th-0.3,tt-0.3,0.15),u,th-0.3,600,GO,130); strait(ctx,A(u,tt-0.4,0.3),u,tt);
   fx.pop(ctx,'nie ganz trocken',win(u,tn-0.3,te,0.15),u,tn-0.3,600,CY2_,110); fx.stamp(ctx,'ENDSTATION',A(u,te,0.2),u,te,560,RED);}],
  top:[e=>fx.flash(e.ctx,e.u,wt(e.sc,'Haken'))]},
 {head:'Mitten durch Indonesien', say:S_say[6], cams:[{at:0,view:vBL,fly:0.6},{at:0.3,view:vMak,fly:2.0},{at:sc=>wt(sc,'Mitten')-0.4,view:vIndo,fly:1.8}], swish:[0.3], pops:[sc=>wt(sc,'Borneo'),sc=>wt(sc,'Sulawesi'),sc=>wt(sc,'zwei Welten')],
  under:[e=>{const {u,sc}=e; poly(e,SUNDA,'rgba(127,203,106,0.3)',A(u,wt(sc,'zwei Welten')-0.4,0.6)); poly(e,SAHUL,'rgba(255,122,61,0.3)',A(u,wt(sc,'zwei Welten')-0.4,0.6));}],
  over:[e=>{const {u,sc,ctx}=e; const tb=wt(sc,'Borneo'), ts=wt(sc,'Sulawesi'), tz=wt(sc,'zwei Welten'); iline(e,1,PK,10);
   tag(e,[114.5,0.5],'Borneo',A(u,tb,0.3),0,0,'#fff',38); tag(e,[121,-2],'Sulawesi',A(u,ts,0.3),0,0,'#fff',38); fx.pop(ctx,'durch die Makassarstraße',win(u,tb-0.3,tz,0.15),u,tb-0.3,600,'#fff',84);
   tag(e,[104,-3],'Asien',A(u,tz,0.3),0,0,'#0B1C2A',40); tag(e,[133,-6],'Australien',A(u,tz,0.3),0,0,'#0B1C2A',40); fx.pop(ctx,'zwei Welten',A(u,tz,0.15),u,tz,600,PK,140);}]},
 {say:S_say[7], cams:[{at:0,view:vG,fly:1.2},{at:1.4,view:vIndo,fly:4.5}],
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
return {tag:'GEOFY · WOW #11', scenes, wt};
}
