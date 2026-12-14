registerDesign('scratch',{
theme:'#1c0f33',
css:`
body{background:radial-gradient(circle at 50% 0%,#4a2a7a 0%,#1c0f33 55%,#0e0820 100%)}
#stage{width:min(88vw,410px,60vh);aspect-ratio:3/4;container-type:inline-size;margin-bottom:70px}
.sc{position:absolute;inset:0;border-radius:26px;background:linear-gradient(150deg,#ff7a8a,#ffb36b 50%,#ffd86b);padding:3px;box-shadow:0 26px 70px rgba(0,0,0,.55)}
.sc-in{position:absolute;inset:3px;border-radius:23px;background:#fffaf5;display:flex;flex-direction:column;padding:7% 7% 7%;gap:3%;overflow:hidden;font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Telugu",sans-serif;color:#2b1840}
.sc-label{text-align:center;font-weight:800;letter-spacing:.12em;font-size:3.6cqw;color:#c2410c;text-transform:uppercase;line-height:1.4}
.sc-label small{display:block;font-family:"Noto Sans Telugu",sans-serif;letter-spacing:0;font-weight:600;color:#9a3412;font-size:3.6cqw;text-transform:none}
.to{text-align:center;font-size:6cqw;font-weight:800;background:linear-gradient(90deg,#e11d74,#7c3aed);-webkit-background-clip:text;background-clip:text;color:transparent;white-space:pre-wrap;word-break:break-word}
.sc-area{flex:1;min-height:0;position:relative;border-radius:18px;background:radial-gradient(circle at 30% 20%,#fff1f5,#ffe9d6 60%,#fff6dc);overflow:hidden;display:flex;flex-direction:column;padding:6% 7%;gap:3%}
.sc-area:before{content:"🎉";position:absolute;right:4%;top:2%;font-size:7cqw;opacity:.9}
.msg{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;text-align:center;font-size:4.9cqw;line-height:1.5;white-space:pre-wrap;word-break:break-word;font-weight:500}
.from{text-align:right;font-size:5cqw;font-weight:700;color:#7c3aed;white-space:pre-wrap;word-break:break-word}
#foil{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;transition:opacity .9s;border-radius:18px;z-index:2}
body.revealed #foil{opacity:0;pointer-events:none}
.sc-hand{position:absolute;left:50%;top:62%;font-size:11cqw;z-index:3;pointer-events:none;animation:rub 1.6s ease-in-out infinite;transition:opacity .4s}
body.scratching .sc-hand,body.revealed .sc-hand{opacity:0}
@keyframes rub{0%,100%{transform:translate(-90%,0) rotate(-10deg)}50%{transform:translate(-10%,-20%) rotate(10deg)}}
.bar button.voice{background:linear-gradient(90deg,#e11d74,#7c3aed);border-color:transparent;color:#fff}
`,
html:`
<div class="sc"><div class="sc-in" id="inside">
  <div class="sc-label">✨ A surprise for you ✨<small>స్క్రాచ్ చేసి చూడండి</small></div>
  <div class="to" data-f="to"></div>
  <div class="sc-area" id="area">
    <div class="msg" data-f="msg"></div>
    <div class="from" data-f="from"></div>
    <canvas id="foil" aria-label="Scratch here"></canvas>
    <div class="sc-hand">👆</div>
  </div>
</div></div>`,
/* original cheerful marimba tune */
song:{beat:.3,gap:.6,tracks:[
 {inst:'marimba',vol:.16,notes:[['C5',.5],['E5',.5],['G5',.5],['E5',.5],['F5',.5],['A5',.5],['G5',1],['E5',.5],['G5',.5],['C6',.5],['B5',.5],['A5',.5],['G5',.5],['E5',1],
  ['F5',.5],['E5',.5],['D5',.5],['E5',.5],['C5',.5],['D5',.5],['E5',1],['D5',.5],['G4',.5],['B4',.5],['D5',.5],['C5',2]]},
 {inst:'pluck',vol:.07,notes:[['C3',2],['F2',2],['C3',2],['A2',2],['F2',2],['C3',2],['G2',2],['C3',2]]}
]},
init(api){
  const x=api.canvas2d(),R=Math.random;let sp=[];
  (function loop(){const W=innerWidth,H=innerHeight;x.clearRect(0,0,W,H);
    for(let i=sp.length-1;i>=0;i--){const p=sp[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.l-=.012;if(p.l<=0){sp.splice(i,1);continue}
      x.globalAlpha=p.l;x.fillStyle=p.c;x.save();x.translate(p.x,p.y);x.rotate(p.l*6);x.fillRect(-p.s/2,-p.s/2,p.s,p.s);x.restore()}
    x.globalAlpha=1;window.__fxCount=sp.length;requestAnimationFrame(loop)})();
  function sparkle(n){const C=['#ffd86b','#ff7a8a','#ffffff','#b794f4','#6ee7b7'],r=document.getElementById('area').getBoundingClientRect();
    for(let i=0;i<n;i++){const a=R()*7,s=2+R()*6;sp.push({x:r.left+r.width/2,y:r.top+r.height/2,vx:Math.cos(a)*s,vy:Math.sin(a)*s-2,l:1,s:4+R()*6,c:C[R()*5|0]})}}
  const area=document.getElementById('area');
  const fitMsg=api.fit(area,area.querySelector('.msg'),4.9);
  const cv=document.getElementById('foil'),g=cv.getContext('2d',{willReadFrequently:true});let revealed=false,started=false,dpr=1;
  function drawFoil(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;dpr=Math.min(devicePixelRatio||1,2);cv.width=w*dpr;cv.height=h*dpr;g.setTransform(dpr,0,0,dpr,0,0);
    g.globalCompositeOperation='source-over';
    const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#b8862b');gr.addColorStop(.3,'#ffe39a');gr.addColorStop(.5,'#d4a03c');gr.addColorStop(.7,'#fff0bf');gr.addColorStop(1,'#a87a25');
    g.fillStyle=gr;g.fillRect(0,0,w,h);
    g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=2;for(let i=-h;i<w;i+=14){g.beginPath();g.moveTo(i,0);g.lineTo(i+h,h);g.stroke()}
    for(let i=0;i<260;i++){g.fillStyle=R()<.5?'rgba(255,255,255,.5)':'rgba(120,80,10,.25)';g.fillRect(R()*w,R()*h,1.5,1.5)}
    g.fillStyle='rgba(90,55,5,.75)';g.textAlign='center';g.textBaseline='middle';
    g.font='800 '+Math.round(w*.085)+'px system-ui,sans-serif';g.fillText('SCRATCH HERE',w/2,h*.36);
    g.font='600 '+Math.round(w*.05)+'px "Noto Sans Telugu",sans-serif';g.fillText('ఇక్కడ స్క్రాచ్ చేయండి',w/2,h*.36+w*.1);
    g.font=Math.round(w*.12)+'px serif';g.fillText('🎁',w/2,h*.36-w*.13)}
  drawFoil();if(document.fonts)document.fonts.ready.then(()=>{if(!started)drawFoil()});
  addEventListener('resize',()=>{if(!revealed&&!started)drawFoil()});
  let last=null,moves=0,lastSnd=0;
  function pos(e){const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
  function scratchTo(p){g.globalCompositeOperation='destination-out';g.globalAlpha=1;g.strokeStyle='#000';g.lineCap='round';g.lineJoin='round';g.lineWidth=Math.max(34,cv.clientWidth*.12);
    g.beginPath();g.moveTo(last?last[0]:p[0],last?last[1]:p[1]);g.lineTo(p[0]+.01,p[1]);g.stroke();last=p;
    const now=performance.now();if(now-lastSnd>90){lastSnd=now;api.noise(.07,.12,3500,0,.6)}
    if(++moves%6===0&&cleared()>.5)reveal()}
  function cleared(){const w=cv.width,h=cv.height;if(!w||!h)return 0;const d=g.getImageData(0,0,w,h).data;let n=0,t=0;const st=Math.max(4,Math.floor(w/60))*4;
    for(let i=3;i<d.length;i+=st){t++;if(d[i]<40)n++}const f=n/t;window.__scratched=f;return f}
  cv.addEventListener('pointerdown',e=>{e.preventDefault();if(revealed)return;try{cv.setPointerCapture(e.pointerId)}catch(_){}api.ensureAC();started=true;document.body.classList.add('scratching');last=null;scratchTo(pos(e))});
  cv.addEventListener('pointermove',e=>{if(revealed||!started||!(e.buttons||e.pointerType==='touch'))return;e.preventDefault();scratchTo(pos(e))});
  cv.addEventListener('pointerup',()=>{last=null;if(!revealed&&cleared()>.5)reveal()});
  function reveal(){if(revealed)return;revealed=true;document.body.classList.add('revealed');api.open();sparkle(120);
    [0,.12,.24,.36].forEach((d,i)=>api.sound('bell',['C6','E6','G6','C7'][i],.25,.07,d));window.__revealed=true}
  return {reveal(){started=true;reveal()}};
}
});
