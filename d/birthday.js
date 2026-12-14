(function(){
const BAL=[['#ff3b5c',12,8],['#ffc93c',58,4],['#3ba7ff',34,30],['#2ed47a',72,34],['#ff6fd8',8,56],['#a46bff',50,60],['#ff8a3b',78,70]];
function balloon(c,i){return '<button class="bl" aria-label="Pop balloon" style="left:'+c[1]+'%;top:'+c[2]+'%;--d:'+(i*.37).toFixed(2)+'s"><svg viewBox="0 0 60 120"><defs><radialGradient id="bg'+i+'" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".25" stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[0]+'" stop-opacity=".95"/></radialGradient></defs>'+
  '<path d="M30 74 C32 88 26 98 31 120" stroke="rgba(80,60,90,.6)" stroke-width="1.2" fill="none"/><ellipse cx="30" cy="36" rx="26" ry="32" fill="url(#bg'+i+')"/><path d="M26 70 L34 70 L30 76 Z" fill="'+c[0]+'"/></svg></button>'}
registerDesign('birthday',{
theme:'#b44cff',
fonts:'family=Pacifico&text=HappyBirthdMakewsh!',
css:`
body{background:radial-gradient(circle at 20% 10%,#ff9ad5 0%,rgba(255,154,213,0) 40%),radial-gradient(circle at 85% 90%,#6fd3ff 0%,rgba(111,211,255,0) 45%),linear-gradient(160deg,#ff5fa8,#9b5cff 60%,#5b6cff)}
#stage{width:min(86vw,410px,60vh);aspect-ratio:3/4;container-type:inline-size;margin-bottom:70px}
.bd-card{position:absolute;inset:0;border-radius:24px;background:linear-gradient(#fffdf8,#fff4fb);box-shadow:0 24px 60px rgba(60,0,90,.4);padding:5% 8% 8%;display:flex;flex-direction:column;gap:1.5%;color:#3a1a4a;font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Telugu",sans-serif;overflow:hidden;filter:blur(7px) saturate(.8);transform:scale(.94);transition:filter 1s,transform 1s}
body.revealed .bd-card{filter:none;transform:none}
.bd-card:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 10% 8%,#ffe1f1 0 8%,transparent 8.5%),radial-gradient(circle at 92% 14%,#e3e0ff 0 6%,transparent 6.5%),radial-gradient(circle at 88% 92%,#d9f6ff 0 9%,transparent 9.5%);pointer-events:none}
.bd-top{display:flex;align-items:flex-end;justify-content:center;gap:4%;position:relative}
.cake{width:30%;cursor:pointer;overflow:visible}
.flame{transform-origin:50% 100%;animation:flick .18s infinite alternate;transition:opacity .3s}
@keyframes flick{to{transform:scale(.88,1.08) rotate(3deg)}}
.out .flame{opacity:0}
.smoke{opacity:0}.out .smoke{animation:smoke 1.8s ease-out forwards}
@keyframes smoke{0%{opacity:.8;transform:translateY(0)}100%{opacity:0;transform:translateY(-30px) scale(2)}}
.bd-h{font-family:Pacifico,cursive;font-size:9cqw;line-height:1.15;background:linear-gradient(90deg,#ff3b8d,#a46bff,#3ba7ff);-webkit-background-clip:text;background-clip:text;color:transparent;text-align:left;padding-bottom:2%}
.hint{text-align:center;font-size:3.6cqw;color:#a03fd0;font-weight:600;min-height:1.4em;position:relative}
body.revealed:not(.blown) .hint{animation:pulse 1.4s infinite}
@keyframes pulse{50%{opacity:.4}}
.to{font-size:5.4cqw;font-weight:700;color:#d6267a;white-space:pre-wrap;word-break:break-word;position:relative}
.msg{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;text-align:center;font-size:4.7cqw;line-height:1.5;white-space:pre-wrap;word-break:break-word;position:relative}
.from{text-align:right;font-size:5cqw;font-weight:600;color:#7c3aed;white-space:pre-wrap;word-break:break-word;position:relative}
.bls{position:absolute;inset:-6% -8% -4%;z-index:5}
.bl{position:absolute;width:30%;background:none;border:0;padding:0;cursor:pointer;animation:bob 3s ease-in-out infinite;animation-delay:var(--d);transition:transform .15s,opacity .15s;-webkit-tap-highlight-color:transparent}
.bl svg{width:100%;display:block;filter:drop-shadow(0 8px 10px rgba(60,0,90,.25))}
.bl.pop{transform:scale(1.5)!important;opacity:0;pointer-events:none;animation:none}
.bl.away{transition:transform 2.2s ease-in,opacity 2.2s;transform:translateY(-140vh)!important;opacity:0;pointer-events:none;animation:none}
@keyframes bob{50%{transform:translateY(-5%) rotate(2deg)}}
.pophint{position:absolute;left:0;right:0;bottom:-13%;text-align:center;color:#fff;font:700 4.4cqw system-ui,sans-serif;text-shadow:0 2px 8px rgba(80,0,120,.5);z-index:6;transition:opacity .5s;line-height:1.35}
.pophint small{display:block;font-family:"Noto Sans Telugu",sans-serif;font-weight:600;font-size:3.6cqw}
body.revealed .pophint{opacity:0}
body.revealed .bls,.pophint{pointer-events:none}
.bar button.voice{background:#ff3b8d;border-color:#ff3b8d;color:#fff}
.bar button.voice.playing{background:#a0105a}
`,
html:`
<div class="bd-card" id="inside">
  <div class="bd-top">
    <svg class="cake" id="cake" viewBox="0 0 120 120" aria-label="Candle">
      <g class="smoke"><circle cx="60" cy="14" r="5" fill="#ccc"/><circle cx="64" cy="8" r="4" fill="#ddd"/></g>
      <path class="flame" d="M60 6 C66 16 66 24 60 28 C54 24 54 16 60 6 Z" fill="#ffb300"/><path class="flame" d="M60 14 C63 19 63 24 60 26 C57 24 57 19 60 14Z" fill="#fff3b0"/>
      <rect x="56" y="28" width="8" height="26" rx="2" fill="#6fc3ff"/><path d="M56 34 l8 -4 M56 42 l8 -4 M56 50 l8 -4" stroke="#fff" stroke-width="2"/>
      <rect x="18" y="54" width="84" height="26" rx="8" fill="#ff8fc4"/><path d="M18 64 q7 8 14 0 t14 0 t14 0 t14 0 t14 0 t14 0" fill="#fff" stroke="#fff" stroke-width="3"/>
      <rect x="10" y="80" width="100" height="30" rx="8" fill="#a46bff"/><path d="M10 90 q8 8 16 0 t17 0 t17 0 t17 0 t17 0 t16 0" fill="none" stroke="#ffd1ec" stroke-width="3"/>
      <ellipse cx="60" cy="112" rx="56" ry="6" fill="#ffd6ea"/>
    </svg>
    <div class="bd-h" id="bdh">Happy<br>Birthday</div>
  </div>
  <div class="hint" id="hint">Tap the candle to blow it out 🕯️</div>
  <div class="to" data-f="to"></div>
  <div class="msg" data-f="msg"></div>
  <div class="from" data-f="from"></div>
</div>
<div class="bls" id="bls">${BAL.map(balloon).join('')}</div>
<div class="pophint">Pop the balloons! 🎈<small>బెలూన్లను పగలగొట్టండి</small></div>`,
/* "Happy Birthday to You" melody (public domain) */
song:{beat:.42,gap:1.2,tracks:[
 {inst:'musicbox',vol:.14,notes:[['G4',.75],['G4',.25],['A4',1],['G4',1],['C5',1],['B4',2],['G4',.75],['G4',.25],['A4',1],['G4',1],['D5',1],['C5',2],['G4',.75],['G4',.25],
  ['G5',1],['E5',1],['C5',1],['B4',1],['A4',1],['F5',.75],['F5',.25],['E5',1],['C5',1],['D5',1],['C5',3]]},
 {inst:'pluck',vol:.07,notes:[['R',1],[['C3','G3'],3],[['G2','D3'],3],[['G2','D3'],3],[['C3','G3'],3],[['C3','G3'],3],[['F2','C3'],3],[['G2','D3'],3],[['C3','G3'],3]]}
]},
init(api){
  const x=api.canvas2d(),R=Math.random,C=['#ff3b5c','#ffc93c','#3ba7ff','#2ed47a','#ff6fd8','#a46bff','#ffffff'];let conf=[];
  function confetti(n,ox,oy){const W=innerWidth;for(let i=0;i<n;i++)conf.push({x:ox==null?R()*W:ox,y:oy==null?-20-R()*innerHeight*.5:oy,vx:ox==null?(R()-.5)*1.5:(R()-.5)*9,vy:oy==null?2+R()*2.5:-3-R()*6,r:R()*6,vr:(R()-.5)*.3,w:5+R()*6,h:8+R()*8,c:C[R()*C.length|0]})}
  (function loop(){const W=innerWidth,H=innerHeight;x.clearRect(0,0,W,H);
    for(let i=conf.length-1;i>=0;i--){const p=conf[i];p.vy=Math.min(p.vy+.08,4);p.vx*=.99;p.x+=p.vx+Math.sin(p.y/30);p.y+=p.vy;p.r+=p.vr;if(p.y>H+20){conf.splice(i,1);continue}
      x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/4,p.w,p.h/2*Math.abs(Math.cos(p.r*2))+1);x.restore()}
    window.__fxCount=conf.length;requestAnimationFrame(loop)})();
  api.fit(document.getElementById('inside'),document.querySelector('.msg'),4.7);
  const balls=[...document.querySelectorAll('.bl')];let popped=0,revealed=false;
  function reveal(){if(revealed)return;revealed=true;api.open();document.body.classList.add('revealed');balls.forEach(b=>{if(!b.classList.contains('pop'))b.classList.add('away')});
    confetti(160);[0,.15,.3].forEach((d,i)=>api.sound('bell',['C6','E6','G6'][i],.3,.08,d));window.__revealed=true}
  balls.forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();if(b.classList.contains('pop'))return;api.ensureAC();api.open();
    b.classList.add('pop');popped++;window.__popped=popped;const r=b.getBoundingClientRect();confetti(26,r.left+r.width/2,r.top+r.height*.3);
    api.noise(.09,.7,2500,0,.5);api.noise(.25,.25,600,.01,.7);
    if(popped>=4)setTimeout(reveal,350)}));
  const cake=document.getElementById('cake'),hint=document.getElementById('hint');
  cake.addEventListener('click',()=>{if(!revealed||cake.classList.contains('out'))return;cake.classList.add('out');document.body.classList.add('blown');
    api.noise(.6,.25,500,0,.3);hint.textContent='Make a wish! ✨';const r=cake.getBoundingClientRect();confetti(90,r.left+r.width/2,r.top);confetti(80);window.__blown=true});
  return {reveal(){balls.forEach(b=>b.classList.add('pop'));reveal()}};
}
});
})();
