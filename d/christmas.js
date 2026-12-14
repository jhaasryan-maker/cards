registerDesign('christmas',{
theme:'#0b1a2c',
css:`
body{background:radial-gradient(ellipse at top,#1d3b5c 0%,#0b1a2c 70%)}
#stage{perspective:2200px;width:min(46vw,380px,60vh);aspect-ratio:3/4;transition:transform 1.2s ease;container-type:inline-size;margin-bottom:70px}
body.open #stage{transform:translateX(50%)}
@media (max-aspect-ratio:1/1){#stage{width:min(88vw,420px,64vh)}body.open #stage{transform:none}.cover{transition:transform 1.4s cubic-bezier(.6,.05,.3,1),opacity .6s 1s}body.open .cover{opacity:0;pointer-events:none}}
.inside{position:absolute;inset:0;color:#3b1d12;border-radius:6px;box-shadow:0 20px 50px rgba(0,0,0,.5);padding:9% 9%;display:flex;flex-direction:column;justify-content:space-between;gap:3%;background-image:linear-gradient(#fffaf0,#fff3dc);overflow:hidden}
.inside:before{content:"";position:absolute;inset:10px;border:2px solid #c9a24a;border-radius:4px;pointer-events:none}
.cover{position:absolute;inset:0;transform-origin:left center;transform-style:preserve-3d;transition:transform 1.4s cubic-bezier(.6,.05,.3,1);cursor:pointer;z-index:3}
body.open .cover{transform:rotateY(-178deg)}
.face{position:absolute;inset:0;-webkit-backface-visibility:hidden;backface-visibility:hidden;border-radius:6px;overflow:hidden}
.front{background:linear-gradient(160deg,#8e1b1b 0%,#5c0d12 100%);box-shadow:0 20px 50px rgba(0,0,0,.5);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.front:before{content:"";position:absolute;inset:12px;border:2px solid #e7c66b;border-radius:4px}
.back{transform:rotateY(180deg);background:#fff3dc;display:flex;align-items:center;justify-content:center;padding:12%}
.back:before{content:"";position:absolute;inset:10px;border:2px solid #c9a24a;border-radius:4px}
.tree{width:52%}
.title{font-size:10cqw;color:#f6dc8a;letter-spacing:1px;margin-top:6%;font-style:italic;text-shadow:0 2px 8px rgba(0,0,0,.4)}
.tap{position:absolute;bottom:7%;font-size:4.2cqw;color:#f6dc8a;opacity:.9;animation:pulse 1.8s infinite;font-family:Arial,sans-serif;letter-spacing:2px}
@keyframes pulse{50%{opacity:.35}}
.to{font-size:6.2cqw;font-style:italic;color:#8e1b1b;position:relative;white-space:pre-wrap;word-break:break-word}
.msg{font-size:4.9cqw;line-height:1.5;text-align:center;position:relative;white-space:pre-wrap;word-break:break-word;flex:1;display:flex;align-items:center;justify-content:center}
.from{font-size:5.4cqw;text-align:right;font-style:italic;color:#8e1b1b;position:relative;white-space:pre-wrap;word-break:break-word}
.note{color:#f6dc8a}
`,
html:`
  <div class="inside">
    <div class="to" data-f="to"></div>
    <div class="msg" data-f="msg"></div>
    <div class="from" data-f="from"></div>
  </div>
  <div class="cover" id="cover">
    <div class="face front">
      <svg class="tree" viewBox="0 0 200 260" aria-hidden="true">
        <defs><radialGradient id="g" cx="50%" cy="50%"><stop offset="0" stop-color="#fff6c2"/><stop offset="1" stop-color="#f2c84b"/></radialGradient></defs>
        <polygon points="100,8 108,30 132,30 113,44 120,67 100,53 80,67 87,44 68,30 92,30" fill="url(#g)"/>
        <polygon points="100,55 150,120 50,120" fill="#1f6b3a"/>
        <polygon points="100,95 165,175 35,175" fill="#1a5c32"/>
        <polygon points="100,140 180,235 20,235" fill="#154d2a"/>
        <rect x="88" y="235" width="24" height="20" fill="#6b3b1f"/>
        <g fill="#f2c84b"><circle cx="85" cy="105" r="5"/><circle cx="120" cy="150" r="6"/><circle cx="70" cy="165" r="5"/><circle cx="130" cy="205" r="6"/><circle cx="60" cy="215" r="5"/><circle cx="100" cy="190" r="5"/></g>
        <g fill="#e04848"><circle cx="112" cy="112" r="5"/><circle cx="85" cy="145" r="5"/><circle cx="145" cy="170" r="5"/><circle cx="90" cy="220" r="6"/><circle cx="150" cy="225" r="5"/></g>
      </svg>
      <div class="title">Merry Christmas</div>
      <div class="tap">TAP TO OPEN</div>
    </div>
    <div class="face back">
      <div style="text-align:center;color:#8e1b1b;font-style:italic;font-size:5cqw;position:relative;line-height:1.6">&ldquo;Glory to God in the highest,<br>and on earth peace,<br>goodwill toward men.&rdquo;<br><span style="font-size:.8em;color:#a07a2c">Luke 2:14</span></div>
    </div>
  </div>`,
/* "Jingle Bells" (public domain), soft music box */
song:{beat:.42,gap:1.5,tracks:[
 {inst:'bell',vol:.13,notes:[['E5',1],['E5',1],['E5',2],['E5',1],['E5',1],['E5',2],['E5',1],['G5',1],['C5',1.5],['D5',.5],['E5',4],
 ['F5',1],['F5',1],['F5',1.5],['F5',.5],['F5',1],['E5',1],['E5',1],['E5',.5],['E5',.5],['E5',1],['D5',1],['D5',1],['E5',1],['D5',2],['G5',2],
 ['E5',1],['E5',1],['E5',2],['E5',1],['E5',1],['E5',2],['E5',1],['G5',1],['C5',1.5],['D5',.5],['E5',4],
 ['F5',1],['F5',1],['F5',1.5],['F5',.5],['F5',1],['E5',1],['E5',1],['E5',.5],['E5',.5],['G5',1],['G5',1],['F5',1],['D5',1],['C5',4]]},
 {inst:'bell',vol:.06,notes:['C3','C3','F3','C3','G3','C3','F3','C3','C3','C3','F3','C3','G3','G3','C3','C3'].map(n=>[n,4.12])}
]},
init(api){
  const x=api.canvas2d();let fl=[];
  for(let i=0;i<110;i++)fl.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2.6+.6,s:Math.random()*.7+.3,d:Math.random()*6});
  (function f(){const W=innerWidth,H=innerHeight;x.clearRect(0,0,W,H);x.fillStyle='rgba(255,255,255,.85)';for(const p of fl){p.y+=p.s;p.d+=.01;p.x+=Math.sin(p.d)*.4;if(p.y>H){p.y=-5;p.x=Math.random()*W}x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}requestAnimationFrame(f)})();
  api.fit(document.querySelector('.inside'),document.querySelector('.msg'),4.9);
  const open=()=>api.open();
  document.getElementById('cover').onclick=open;
  return {reveal:open};
}
});
