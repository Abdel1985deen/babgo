/* Ambiance de fête Babgo : du 26 décembre 2026 au 4 janvier 2027 (10 jours), puis s'éteint tout seul.
   Aperçu forcé : ajouter ?fete=on à l'adresse. Désactiver : ?fete=off */
(function(){
var q=new URLSearchParams(location.search).get('fete');
var A=Date.parse('2026-12-26T00:00:00+01:00'),B=Date.parse('2027-01-05T00:00:00+01:00'),N0=Date.parse('2027-01-01T00:00:00+01:00'),t=Date.now();
if(q=='off'||(q!='on'&&!(t>=A&&t<B)))return;
window.FETE=1;
var landing=!!document.getElementById('trk');
var css=`
.fx-gl{position:relative;display:flex;justify-content:space-around;height:24px;background:#0b0b0b;overflow:hidden}
.fx-gl::before{content:"";position:absolute;left:0;right:0;top:3px;height:2px;background:#3a3320}
.fx-gl i{position:relative;top:4px;width:9px;height:13px;border-radius:50% 50% 45% 45%;animation:fxb 1.5s infinite alternate}
.fx-gl i::before{content:"";position:absolute;left:3px;top:-4px;width:3px;height:5px;background:#3a3320}
@keyframes fxb{from{opacity:.35;transform:scale(.9)}to{opacity:1;transform:scale(1.1);box-shadow:0 0 10px currentColor}}
.fx-ban{padding:12px 16px;text-align:center;background:radial-gradient(circle at 50% 0,#3a2d0a,#0b0b0b 75%);border-bottom:1px solid #4a3f1c}
.fx-ban b{display:block;font-family:'Playfair Display',Georgia,serif;font-size:20px;letter-spacing:1px;background:linear-gradient(90deg,#f7e48b,#fff,#d4a937,#f7e48b);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:fxs 4s linear infinite}
.fx-ban span{display:block;color:#cfc7b3;font-size:13px;margin-top:3px}
@keyframes fxs{to{background-position:-300% 0}}
.fx-cd{max-width:520px;margin:0 auto;padding:22px 14px 6px;text-align:center}
.fx-cd h3{font-family:'Playfair Display',Georgia,serif;font-size:21px;margin:0 0 12px;color:#f3efe4}
.fx-box{display:inline-block;min-width:64px;margin:0 4px;padding:10px 6px;border-radius:14px;background:linear-gradient(160deg,#1d1810,#0f0d08);border:1px solid #4a3f1c}
.fx-box b{display:block;font-size:26px;color:#f7e48b;font-variant-numeric:tabular-nums}.fx-box small{font-size:11px;color:#a79f8c;letter-spacing:1px}
.fx-big{font-family:'Playfair Display',Georgia,serif;font-size:30px;background:linear-gradient(90deg,#f7e48b,#fff,#d4a937);-webkit-background-clip:text;background-clip:text;color:transparent;animation:fxp 1.8s ease-in-out infinite alternate}
@keyframes fxp{from{transform:scale(.97)}to{transform:scale(1.04)}}
.fx-ny{margin:12px 0 0;font-size:15px;letter-spacing:3px;color:#f7e48b;opacity:0;animation:fxu .9s 3s forwards}@keyframes fxu{to{opacity:1}}
.fxr line{animation:fxl 1.4s infinite alternate}.fxr line:nth-child(2n){animation-delay:.5s}.fxr line:nth-child(3n){animation-delay:.9s}@keyframes fxl{from{opacity:.15}to{opacity:1}}
.fxst{animation:fxl 1.8s infinite alternate}
@media (prefers-reduced-motion:reduce){.fx-gl i,.fx-ban b,.fx-big,.fxr line,.fxst{animation:none}.fx-ny{opacity:1;animation:none}}
`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* 1) guirlande lumineuse */
var cols=['#f7e48b','#ffffff','#e2574c','#3fbf7f','#f08a24','#d4a937'];
var gl=document.createElement('div');gl.className='fx-gl';
for(var i=0;i<26;i++){var b=document.createElement('i'),c=cols[i%cols.length];b.style.cssText='background:'+c+';color:'+c+';animation-delay:'+((i*.27)%1.6).toFixed(2)+'s';gl.appendChild(b)}
document.body.insertBefore(gl,document.body.firstChild);

/* 2) bandeau de voeux */
var ban=document.createElement('div');ban.className='fx-ban';
ban.innerHTML='<b>🎆 BONNE ANNÉE 2027 🎆</b><span>Babgo vous souhaite santé, joie, réussite… et de belles coiffures !</span>';
var mq=document.querySelector('.mq'),wrap=document.querySelector('.w');
if(mq)mq.parentNode.insertBefore(ban,mq.nextSibling);else if(wrap)wrap.insertBefore(ban,wrap.firstChild);else gl.parentNode.insertBefore(ban,gl.nextSibling);

/* 3) mot de bonne année sur l'écran d'entrée */
var tag=document.querySelector('#splash .tag');
if(tag)tag.insertAdjacentHTML('afterend','<p class="fx-ny">✨ BONNE ANNÉE 2027 ✨</p>');

/* 4) page d'accueil : slide de voeux + compte à rebours */
if(landing){
 var trk=document.getElementById('trk'),d=document.createElement('div');d.className='sl';
 var rays='';for(var k=0;k<12;k++){var a=k*Math.PI/6;rays+='<line x1="'+(100+76*Math.cos(a)).toFixed(1)+'" y1="'+(100+76*Math.sin(a)).toFixed(1)+'" x2="'+(100+94*Math.cos(a)).toFixed(1)+'" y2="'+(100+94*Math.sin(a)).toFixed(1)+'"/>'}
 d.innerHTML='<div class="vis"><svg viewBox="0 0 200 200" fill="none"><defs><linearGradient id="fxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7e48b"/><stop offset=".5" stop-color="#d4a937"/><stop offset="1" stop-color="#8a6a12"/></linearGradient></defs><circle cx="100" cy="100" r="66" stroke="url(#fxg)" stroke-width="3"/><g class="fxr" stroke="#f7e48b" stroke-width="3" stroke-linecap="round">'+rays+'</g><text x="100" y="92" text-anchor="middle" font-family="Poppins,sans-serif" font-size="10" letter-spacing="4" fill="#f3efe4">BONNE ANNÉE</text><text x="100" y="124" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-weight="700" font-size="40" fill="url(#fxg)">2027</text><text class="fxst" x="38" y="46" font-size="16" fill="#f7e48b">✦</text><text class="fxst" x="160" y="58" font-size="12" fill="#fff">✦</text><text class="fxst" x="150" y="168" font-size="16" fill="#f7e48b">✦</text><text class="fxst" x="30" y="150" font-size="11" fill="#fff">✦</text></svg></div><h2>Nouvelle année,<br><span class="gold">nouvelle coiffure !</span></h2><p>Babgo vous souhaite santé, joie et réussite en 2027. Offrez-vous un style qui vous ressemble, chez vous.</p>';
 trk.insertBefore(d,trk.firstChild);
 var adv=document.querySelector('.adv');
 if(adv){var sec=document.createElement('section');sec.className='fx-cd';adv.parentNode.insertBefore(sec,adv);
  var box=function(n,l){return '<div class="fx-box"><b>'+String(n).padStart(2,'0')+'</b><small>'+l+'</small></div>'};
  var up=function(){var x=N0-Date.now();
   if(x<=0){sec.innerHTML='<div class="fx-big">🎆 Bonne année 2027 ! 🎆</div><div style="margin-top:6px;color:#a79f8c;font-size:14px">Que cette année vous apporte santé, joie et de très belles coiffures.</div>';return}
   var s=Math.floor(x/1000);sec.innerHTML='<h3>✨ 2027 commence dans</h3>'+box(Math.floor(s/86400),'JOURS')+box(Math.floor(s%86400/3600),'HEURES')+box(Math.floor(s%3600/60),'MIN')+box(s%60,'SEC')};
  up();setInterval(up,1000)}
}

/* 5) confettis et feux d'artifice dorés */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 var cv=document.createElement('canvas');cv.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:'+(landing?100:45);document.body.appendChild(cv);
 var x=cv.getContext('2d'),W,H,dpr=Math.min(2,window.devicePixelRatio||1),P=[],cc=['#f7e48b','#d4a937','#ffffff','#fff3c4','#e2574c','#3fbf7f','#f08a24'];
 var rs=function(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)};rs();addEventListener('resize',rs);
 var mk=function(top){return{t:'c',x:Math.random()*W,y:top?Math.random()*H:-10-Math.random()*H*.3,vx:(Math.random()-.5)*.6,vy:.8+Math.random()*1.3,w:4+Math.random()*5,h:6+Math.random()*7,r:Math.random()*6,vr:(Math.random()-.5)*.12,c:cc[Math.random()*cc.length|0],a:.9,ph:Math.random()*6}};
 for(var j=0;j<55;j++)P.push(mk(true));
 var burst=function(){var bx=W*(.15+Math.random()*.7),by=H*(.1+Math.random()*.35),col=cc[Math.random()*4|0];for(var n=0;n<26;n++){var an=n/26*Math.PI*2,sp=1.6+Math.random()*2.2;P.push({t:'s',x:bx,y:by,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,c:col,a:1})}};
 var last=0,nb=1800;
 var loop=function(ts){requestAnimationFrame(loop);if(document.hidden)return;var dt=Math.min(32,ts-last||16);last=ts;x.clearRect(0,0,W,H);nb+=dt;if(nb>2600){nb=0;if(P.length<260)burst()}
  for(var i=P.length-1;i>=0;i--){var p=P[i];
   if(p.t=='c'){p.ph+=.03;p.x+=p.vx+Math.sin(p.ph)*.5;p.y+=p.vy;p.r+=p.vr;if(p.y>H+12){P[i]=mk(false);continue}x.save();x.translate(p.x,p.y);x.rotate(p.r);x.globalAlpha=p.a;x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()}
   else{p.x+=p.vx;p.y+=p.vy;p.vy+=.045;p.vx*=.985;p.a-=.014;if(p.a<=0){P.splice(i,1);continue}x.globalAlpha=p.a;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,2,0,6.3);x.fill()}
  }};
 requestAnimationFrame(loop);
}
})();
