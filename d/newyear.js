registerDesign('newyear',{
theme:'#030720',
fonts:'family=Cinzel:wght@600;700',
css:`
body{background:radial-gradient(ellipse at 50% 120%,#1d2f7a 0%,#0a1240 45%,#030720 100%)}
#fx{z-index:3}
#stage{width:min(88vw,420px,62vh);aspect-ratio:3/4;container-type:inline-size;margin-bottom:70px}
.ny-cover,.ny-inside{position:absolute;inset:0;border-radius:22px}
.ny-cover{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:linear-gradient(160deg,rgba(255,255,255,.11),rgba(255,255,255,.03));border:1px solid rgba(255,215,106,.45);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);box-shadow:0 30px 80px rgba(0,0,0,.6);cursor:pointer;transition:transform 1s cubic-bezier(.5,0,.2,1),opacity .8s;z-index:2}
body.open .ny-cover{transform:scale(1.3);opacity:0;pointer-events:none}
.gold{background:linear-gradient(100deg,#b8862b 0%,#ffe9a3 22%,#d9a441 42%,#fff6cf 52%,#c4902f 72%,#ffe39a 100%);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 3.5s linear infinite}
@keyframes shine{to{background-position:-200% 0}}
.ny-year{font-family:Cinzel,Georgia,serif;font-weight:700;font-size:31cqw;line-height:1.05;filter:drop-shadow(0 4px 18px rgba(255,200,90,.35))}
.ny-hny{font-family:Cinzel,Georgia,serif;letter-spacing:.32em;font-size:5.4cqw;color:#e9eefc;margin-left:.32em}
.ny-sub{font-family:"Noto Sans Telugu",sans-serif;font-size:4.6cqw;color:#ffd76a;margin-top:5%}
.ny-tap{position:absolute;bottom:8%;font:600 3.8cqw Arial,sans-serif;letter-spacing:.2em;color:#fff;border:1px solid rgba(255,255,255,.45);border-radius:30px;padding:2.6% 6%;animation:pulse 1.8s infinite}
@keyframes pulse{50%{opacity:.45}}
.ny-inside{opacity:0;transform:scale(.88) translateY(5%);transition:opacity 1s .45s,transform 1.1s .45s cubic-bezier(.2,.8,.2,1);background:linear-gradient(170deg,rgba(20,32,92,.93),rgba(6,10,42,.95));border:1px solid rgba(255,215,106,.55);box-shadow:0 30px 80px rgba(0,0,0,.6),inset 0 0 40px rgba(255,215,106,.08);padding:8% 8% 9%;display:flex;flex-direction:column;gap:2.5%;overflow:hidden;color:#eef2ff;font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Telugu",sans-serif}
body.open .ny-inside{opacity:1;transform:none}
.ny-top{text-align:center;line-height:1}
.ny-top .gold{display:block;font-family:Cinzel,Georgia,serif;font-weight:700;font-size:14cqw}
.ny-top small{display:block;font-family:Cinzel,Georgia,serif;font-size:3.6cqw;letter-spacing:.3em;color:#c9d3ff;margin-top:1.5%}
.to{font-size:5.6cqw;color:#ffd76a;font-weight:600;white-space:pre-wrap;word-break:break-word}
.msg{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;text-align:center;font-size:4.8cqw;line-height:1.55;white-space:pre-wrap;word-break:break-word}
.from{text-align:right;font-size:5cqw;color:#ffd76a;white-space:pre-wrap;word-break:break-word}
.bar button.voice{background:linear-gradient(100deg,#d9a441,#ffe39a);border-color:#ffe39a;color:#1b1406}
.note{color:#ffd76a}
`,
html:`
<div class="ny-cover" id="cover">
  <div class="ny-hny">HAPPY NEW YEAR</div>
  <div class="ny-year gold">2027</div>
  <div class="ny-sub">నూతన సంవత్సర శుభాకాంక్షలు</div>
  <div class="ny-tap">TAP TO OPEN ✨</div>
</div>
<div class="ny-inside" id="inside">
  <div class="ny-top"><span class="gold">2027</span><small>HAPPY NEW YEAR</small></div>
  <div class="to" data-f="to"></div>
  <div class="msg" data-f="msg"></div>
  <div class="from" data-f="from"></div>
</div>`,
/* "Auld Lang Syne" (traditional, public domain) on music box with soft pad chords */
song:{beat:.5,gap:1.4,tracks:[
 {inst:'musicbox',vol:.13,notes:[['G4',1],['C5',1.5],['C5',.5],['C5',1],['E5',1],['D5',1.5],['C5',.5],['D5',1],['E5',.5],['D5',.5],['C5',1.5],['C5',.5],['E5',1],['G5',1],['A5',3],['A5',1],
  ['G5',1.5],['E5',.5],['E5',1],['C5',1],['D5',1.5],['C5',.5],['D5',1],['E5',.5],['D5',.5],['C5',1.5],['A4',.5],['A4',1],['G4',1],['C5',3],['R',1]]},
 {inst:'pad',vol:.035,notes:[['R',1],[['C3','G3','E4'],4],[['G2','D3','B3'],4],[['C3','G3','E4'],4],[['F2','C3','A3'],4],[['C3','G3','E4'],4],[['G2','D3','B3'],4],[['A2','E3','C4'],2],[['G2','D3','B3'],2],[['C3','G3','E4'],4]]}
]},
init(api){
  const x=api.canvas2d(),R=Math.random,COL=['#ffd76a','#ff6fa8','#6fe3ff','#ffffff','#b48cff','#7dffa8','#ffb36b'];
  const stars=[];for(let i=0;i<90;i++)stars.push({x:R(),y:R()*.8,r:R()*1.3+.3,p:R()*6});
  const parts=[],rockets=[];
  function burst(px,py){const c1=COL[R()*COL.length|0],c2=COL[R()*COL.length|0],n=70+R()*30|0,sp=2.2+R()*2;
    for(let i=0;i<n;i++){const a=i/n*Math.PI*2,s=sp*(.55+R()*.5);parts.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s,c:i%3?c1:c2,l:1,d:.009+R()*.009})}
    api.noise(.5,.4,180+R()*120,0,.6);api.noise(.9,.06,4000,.12,.4)}
  function launch(tx,ty){const W=innerWidth,H=innerHeight;tx=tx==null?W*(.15+R()*.7):tx;ty=ty==null?H*(.12+R()*.35):ty;
    rockets.push({x:tx+(R()-.5)*60,y:H+5,tx,ty,t:0,n:38+R()*14|0});api.noise(.5,.05,900,0,.3)}
  (function loop(){const W=innerWidth,H=innerHeight,now=performance.now()/1000;x.clearRect(0,0,W,H);
    const sr=document.getElementById('stage').getBoundingClientRect();for(const s of stars){const sx=s.x*W,sy=s.y*H;if(sx>sr.left&&sx<sr.right&&sy>sr.top&&sy<sr.bottom)continue;x.globalAlpha=.35+.35*Math.sin(now*1.6+s.p);x.fillStyle='#fff';x.beginPath();x.arc(sx,sy,s.r,0,7);x.fill()}
    x.globalAlpha=1;x.globalCompositeOperation='lighter';
    for(let i=rockets.length-1;i>=0;i--){const r=rockets[i];r.t++;const k=r.t/r.n,px=r.x+(r.tx-r.x)*k,py=H+(r.ty-H)*(1-Math.pow(1-k,2));
      x.fillStyle='#ffe9b0';x.beginPath();x.arc(px,py,2,0,7);x.fill();
      if(r.t>=r.n){burst(px,py);rockets.splice(i,1)}}
    for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.vx*=.985;p.vy=p.vy*.985+.035;p.x+=p.vx;p.y+=p.vy;p.l-=p.d;
      if(p.l<=0){parts.splice(i,1);continue}x.globalAlpha=Math.min(.9,p.l*1.3);x.strokeStyle=p.c;x.lineWidth=2;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*3,p.y-p.vy*3);x.stroke()}
    x.globalCompositeOperation='source-over';x.globalAlpha=1;window.__fxCount=parts.length+rockets.length;requestAnimationFrame(loop)})();
  api.fit(document.getElementById('inside'),document.querySelector('.msg'),4.8);
  let timer;
  function open(){if(api.opened)return;api.open();
    [0,250,500,800,1100].forEach((d,i)=>setTimeout(()=>launch(innerWidth*(.15+i*.17),innerHeight*(.15+R()*.25)),d));
    timer=setInterval(()=>{if(!document.hidden)launch()},1700)}
  document.getElementById('cover').onclick=open;
  addEventListener('pointerdown',e=>{if(api.opened&&!e.target.closest('button,a'))launch(e.clientX,e.clientY)});
  launch(innerWidth*.5,innerHeight*.18); // one silent burst behind the cover so the sky is alive
  return {reveal:open};
}
});
