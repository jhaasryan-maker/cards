registerDesign('thankyou',{
theme:'#f3e8ff',
fonts:'family=Cormorant+Garamond:ital,wght@1,500',
css:`
body{background:linear-gradient(130deg,#fde2e4,#e9e4ff 35%,#dff4ec 70%,#fff1e0);background-size:300% 300%;animation:bgm 16s ease-in-out infinite alternate;color:#4b4453}
@keyframes bgm{to{background-position:100% 100%}}
#stage{width:min(84vw,400px,60vh);aspect-ratio:3/4;container-type:inline-size;margin-bottom:70px;perspective:1400px}
.env{position:absolute;left:0;right:0;bottom:4%;height:58%;transition:transform 1s cubic-bezier(.6,0,.3,1),opacity 1s;cursor:pointer}
.env .back{position:absolute;inset:0;background:#f4c9c4;border-radius:10px;box-shadow:0 20px 50px rgba(120,80,120,.25)}
.env .pocket{position:absolute;inset:0;background:linear-gradient(#fbd9d3,#f7cbc5);clip-path:polygon(0 0,50% 54%,100% 0,100% 100%,0 100%);border-radius:10px;z-index:3}
.env .flap{position:absolute;left:0;right:0;top:0;height:62%;background:linear-gradient(#fde3dd,#f6c6bf);clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .7s ease-in-out;z-index:4}
.seal{position:absolute;left:50%;top:62%;width:15cqw;height:15cqw;margin:-7.5cqw 0 0 -7.5cqw;border-radius:50%;background:radial-gradient(circle at 35% 30%,#d9a4c9,#a8679a);color:#fff;display:flex;align-items:center;justify-content:center;font-size:7cqw;z-index:5;box-shadow:0 3px 8px rgba(100,40,90,.35);transition:opacity .3s}
.envto{position:absolute;left:0;right:0;bottom:12%;text-align:center;z-index:5;font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:7cqw;color:#8a4f62;line-height:1.2}
.envto small{display:block;font:600 3.2cqw Arial,sans-serif;letter-spacing:.25em;color:#b07a8a;margin-top:3%;animation:pulse 1.8s infinite;font-style:normal}
@keyframes pulse{50%{opacity:.4}}
body.open .flap{transform:rotateX(180deg);z-index:0}
body.open .seal{opacity:0}
.tc{position:absolute;inset:0;background:#fffdfb;border-radius:18px;box-shadow:0 24px 60px rgba(120,80,120,.22);padding:9% 9% 9%;display:flex;flex-direction:column;gap:2%;text-align:center;z-index:2;transform:translateY(50%) scale(.84);clip-path:inset(0 0 55% 0 round 18px);transition:transform 1s cubic-bezier(.3,.8,.3,1),clip-path .8s;font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Telugu",sans-serif;overflow:hidden}
.tc:before{content:"";position:absolute;inset:12px;border:1px solid #efe3ea;border-radius:12px;pointer-events:none}
body.rise .tc{transform:translateY(-6%) scale(.84);clip-path:inset(0 0 0 0 round 18px)}
.ttl{position:absolute;left:0;right:0;top:9%;text-align:center;font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:9cqw;color:#7c5a8c;transition:opacity .6s}.ttl small{display:block;font:600 3.4cqw "Noto Sans Telugu",Arial,sans-serif;color:#b07a8a;font-style:normal;margin-top:2%}
body.open .ttl{opacity:0}
body.out .tc{transform:none;z-index:6}
body.out .env{transform:translateY(70%);opacity:0;pointer-events:none}
.ty{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:500;font-size:17cqw;line-height:1;color:#7c5a8c;margin-top:2%}
.tyl{font-size:3.8cqw;color:#a58aa8;letter-spacing:.06em}
.tyl span{font-family:"Noto Sans Telugu",sans-serif;font-weight:600;color:#c28196}
.line{width:22%;height:1px;background:linear-gradient(90deg,transparent,#d9b8c8,transparent);margin:2% auto}
.to{text-align:left;font-size:4.8cqw;color:#8a4f62;font-weight:600;white-space:pre-wrap;word-break:break-word;position:relative}
.msg{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;font-size:4.6cqw;line-height:1.6;white-space:pre-wrap;word-break:break-word;color:#5b5163;position:relative}
.from{text-align:right;font-size:4.8cqw;color:#8a4f62;white-space:pre-wrap;word-break:break-word;position:relative}
.bar button{background:rgba(255,255,255,.6);color:#6b4f6e;border-color:rgba(160,120,160,.35)}
.bar button.voice{background:#a8679a;border-color:#a8679a;color:#fff}
.bar button.voice.playing{background:#7c3f70}
.note{color:#6b4f6e;background:rgba(255,255,255,.7)}.note a{color:#7c3f70}
`,
html:`
<div class="tc" id="inside">
  <div class="ty">Thank you</div>
  <div class="tyl"><span>ధన్యవాదాలు</span> · धन्यवाद</div>
  <div class="line"></div>
  <div class="to" data-f="to"></div>
  <div class="msg" data-f="msg"></div>
  <div class="from" data-f="from"></div>
</div>
<div class="ttl">A little note for you 💌<small>మీ కోసం ఒక చిన్న సందేశం</small></div>
<div class="env" id="cover">
  <div class="back"></div>
  <div class="pocket"></div>
  <div class="flap"></div>
  <div class="seal">♡</div>
  <div class="envto"><span data-f="toName"></span><small>TAP TO OPEN</small></div>
</div>`,
/* original gentle music-box melody */
song:{beat:.5,gap:1,tracks:[
 {inst:'musicbox',vol:.12,notes:[['B4',1],['D5',1],['G5',2],['F#5',1],['E5',1],['D5',2],['C5',1],['E5',1],['A5',2],['G5',1],['F#5',1],['E5',2],['D5',1],['G5',1],['B5',2],['A5',1],['G5',1],['E5',1],['F#5',1],['G5',3],['R',1]]},
 {inst:'pad',vol:.03,notes:[[['G3','B3','D4'],4],[['D3','F#3','A3'],4],[['A2','C3','E3'],4],[['C3','E3','G3'],4],[['G3','B3','D4'],4],[['D3','F#3','A3'],4],[['G3','B3','D4'],4]]}
]},
init(api){
  const x=api.canvas2d(),R=Math.random,C=['#f7b7c5','#ffd6c2','#d9c8ff','#c6eadb','#fbe3a8'],ps=[];
  for(let k=0;k<30;k++)ps.push({x:R(),y:R(),s:5+R()*7,vx:.0004+R()*.0006,vy:.0006+R()*.0008,r:R()*6,vr:(R()-.5)*.03,f:R()*6,c:C[R()*C.length|0]});
  (function loop(){const W=innerWidth,H=innerHeight,t=performance.now()/1000;x.clearRect(0,0,W,H);
    for(const p of ps){p.x+=p.vx+Math.sin(t+p.f)*.0004;p.y+=p.vy;p.r+=p.vr;if(p.y>1.05||p.x>1.05){p.y=-.05;p.x=R()*.9-.1}
      x.save();x.translate(p.x*W,p.y*H);x.rotate(p.r);x.globalAlpha=.8;x.fillStyle=p.c;x.beginPath();x.moveTo(0,-p.s);x.quadraticCurveTo(p.s*.9,0,0,p.s);x.quadraticCurveTo(-p.s*.9,0,0,-p.s);x.fill();x.restore()}
    requestAnimationFrame(loop)})();
  api.fit(document.getElementById('inside'),document.querySelector('.msg'),4.6);
  function open(){if(api.opened)return;api.open();api.sound('musicbox','G6',.3,.06);
    setTimeout(()=>document.body.classList.add('rise'),550);setTimeout(()=>{document.body.classList.add('out');window.__revealed=true},1500)}
  document.getElementById('cover').onclick=open;
  return {reveal:open};
}
});
