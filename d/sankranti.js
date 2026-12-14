(function(){
/* muggu (rangoli) that draws itself: every line has pathLength=1 and is animated from dashoffset 1 to 0 */
function muggu(cls){
  let s='<svg class="mg '+cls+'" viewBox="0 0 200 200" aria-hidden="true">';
  let i=0;const L=(el)=>el.replace('/>',' pathLength="1" style="--i:'+(i++)+'"/>');
  for(let k=0;k<8;k++)s+='<g transform="rotate('+k*45+' 100 100)">'+L('<path class="p'+(k%2)+'" d="M100 100 Q118 72 100 42 Q82 72 100 100"/>')+'</g>';
  s+=L('<circle cx="100" cy="100" r="16"/>');
  s+=L('<path d="M100 14 L186 100 L100 186 L14 100 Z"/>');
  s+=L('<path d="M38 38 H162 V162 H38 Z"/>');
  [[38,38],[162,38],[162,162],[38,162]].forEach(p=>{s+=L('<circle cx="'+p[0]+'" cy="'+p[1]+'" r="13"/>')});
  [[100,14],[186,100],[100,186],[14,100]].forEach(p=>{s+=L('<path d="M'+p[0]+' '+p[1]+' m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0"/>')});
  s+=L('<circle cx="100" cy="100" r="66"/>');
  for(let k=0;k<8;k++){const a=(k*45+22.5)*Math.PI/180;s+='<circle class="dot" cx="'+(100+Math.cos(a)*48).toFixed(1)+'" cy="'+(100+Math.sin(a)*48).toFixed(1)+'" r="3.2" style="--j:'+k+'"/>'}
  [[70,70],[130,70],[130,130],[70,130],[100,100]].forEach((p,k)=>{s+='<circle class="dot" cx="'+p[0]+'" cy="'+p[1]+'" r="2.6" style="--j:'+(8+k)+'"/>'});
  return s+'</svg>';
}
function cane(cls){return '<svg class="cane '+cls+'" viewBox="0 0 60 300" aria-hidden="true"><defs><linearGradient id="cg'+cls+'" x1="0" x2="1"><stop offset="0" stop-color="#5d8a1e"/><stop offset=".5" stop-color="#a7cf3c"/><stop offset="1" stop-color="#4b7417"/></linearGradient></defs>'+
  '<path d="M30 70 C10 40 4 20 2 0 M30 70 C40 35 52 18 58 4 M30 75 C22 50 28 25 36 8" fill="none" stroke="#3f8f2a" stroke-width="5" stroke-linecap="round"/>'+
  '<rect x="22" y="62" width="16" height="238" rx="6" fill="url(#cg'+cls+')"/>'+
  [100,140,180,220,260].map(y=>'<rect x="20" y="'+y+'" width="20" height="5" rx="2" fill="#3e5f12"/>').join('')+'</svg>'}

registerDesign('sankranti',{
theme:'#ff9f3d',
css:`
body{background:linear-gradient(180deg,#ffe28a 0%,#ffc25a 40%,#ff9a3c 75%,#f2742a 100%)}
body:before{content:"";position:fixed;top:-12vmin;right:-10vmin;width:46vmin;height:46vmin;border-radius:50%;background:radial-gradient(circle,#fff6c8 0%,#ffe27a 35%,rgba(255,210,90,0) 70%);z-index:0}
#fx{z-index:0}
#stage{width:min(88vw,420px,62vh);aspect-ratio:3/4;container-type:inline-size;margin-bottom:70px}
.sk-in,.sk-cover{position:absolute;inset:0;border-radius:18px;overflow:hidden;box-shadow:0 22px 50px rgba(120,40,0,.35)}
.sk-cover{z-index:3;cursor:pointer;background:#fff8e6;display:flex;flex-direction:column;transition:transform 1.2s cubic-bezier(.7,0,.2,1)}
body.open .sk-cover{transform:translateY(-112%) rotate(-4deg)}
.sk-ground{height:58%;background:radial-gradient(circle at 50% 50%,#b8482a,#8e2f16);display:flex;align-items:center;justify-content:center;position:relative}
.sk-ground:after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:10px;background:repeating-linear-gradient(90deg,#ffcf3f 0 14px,#ff6a3d 14px 28px,#3fae4a 28px 42px)}
.mg{width:78%;height:auto;overflow:visible}
.mg path,.mg circle:not(.dot){fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1}
.mg .dot{fill:#fff;transform-box:fill-box;transform-origin:center;transform:scale(0)}
.go .mg path,.go .mg circle:not(.dot),.mg.go path,.mg.go circle:not(.dot){animation:draw 1s ease-in-out forwards;animation-delay:calc(.6s + var(--i)*.22s)}
.go .mg .dot,.mg.go .dot{animation:pop .35s ease-out forwards;animation-delay:calc(var(--j)*.05s)}
.go .mg .p0,.mg.go .p0{animation:draw 1s ease-in-out forwards,f0 1s forwards;animation-delay:calc(.6s + var(--i)*.22s),calc(5.4s + var(--i)*.05s)}
.go .mg .p1,.mg.go .p1{animation:draw 1s ease-in-out forwards,f1 1s forwards;animation-delay:calc(.6s + var(--i)*.22s),calc(5.4s + var(--i)*.05s)}
@keyframes draw{to{stroke-dashoffset:0}}@keyframes pop{to{transform:scale(1)}}
@keyframes f0{to{fill:#ff4f8b}}@keyframes f1{to{fill:#ffd23f}}
.sk-words{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative;padding:0 18%}
.sk-te{font-family:"Noto Sans Telugu",sans-serif;font-weight:700;color:#c2410c;font-size:7.4cqw;line-height:1.35}
.sk-en{font-family:Georgia,serif;font-style:italic;color:#7a3b10;font-size:5cqw;margin-top:2%}
.sk-tap{margin-top:4%;font:700 3.4cqw Arial,sans-serif;letter-spacing:.2em;color:#fff;background:#e85d1f;border-radius:30px;padding:2% 5%;animation:pulse 1.8s infinite}
@keyframes pulse{50%{opacity:.55}}
.cane{position:absolute;bottom:-4%;width:13%;height:auto}
.cane.l{left:2%;transform:rotate(-8deg)}.cane.r{right:2%;transform:rotate(8deg) scaleX(-1)}
.sk-in{background:linear-gradient(#fffaf0,#fff1d6);padding:6% 9% 9%;display:flex;flex-direction:column;gap:2%;color:#4a2208;font-family:Georgia,"Noto Sans Telugu",serif}
.sk-in:before{content:"";position:absolute;inset:8px;border:2px solid #f08a2c;border-radius:12px;pointer-events:none}
.sk-in:after{content:"";position:absolute;inset:13px;border:1px dashed #f3b04a;border-radius:9px;pointer-events:none}
.sk-head{display:flex;align-items:center;justify-content:center;gap:3%;position:relative}
.sk-head .mg{width:17%}.sk-head .mg path,.sk-head .mg circle:not(.dot){stroke:#e8590c;stroke-width:5}.sk-head .mg .dot{fill:#e8590c}
.sk-head span{font-family:"Noto Sans Telugu",sans-serif;font-weight:700;color:#d9480f;font-size:5.2cqw;text-align:center;line-height:1.3}
.to{font-size:5.6cqw;font-style:italic;color:#b8400c;white-space:pre-wrap;word-break:break-word;position:relative}
.msg{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;text-align:center;font-size:4.7cqw;line-height:1.5;white-space:pre-wrap;word-break:break-word;position:relative;padding:0 3%}
.from{text-align:right;font-size:5.2cqw;font-style:italic;color:#b8400c;white-space:pre-wrap;word-break:break-word;position:relative;padding-right:8%}
.deco{position:absolute;inset:0;overflow:hidden;pointer-events:none}.sk-in .cane{width:9%;bottom:-6%}
.bar button{background:rgba(120,40,0,.25);border-color:rgba(255,255,255,.6)}
.bar button.voice{background:#c2410c;border-color:#c2410c;color:#fff}
.bar button.voice.playing{background:#7a2a08}
.note{color:#fff}
`,
html:`
<div class="sk-in" id="inside">
  <div class="deco">${cane('l')}${cane('r')}</div>
  <div class="sk-head">${muggu('small s1')}<span>సంక్రాంతి<br>శుభాకాంక్షలు</span>${muggu('small s2')}</div>
  <div class="to" data-f="to"></div>
  <div class="msg" data-f="msg"></div>
  <div class="from" data-f="from"></div>
</div>
<div class="sk-cover go" id="cover">
  <div class="sk-ground">${muggu('big')}</div>
  <div class="sk-words">${cane('l')}${cane('r')}
    <div class="sk-te">సంక్రాంతి శుభాకాంక్షలు</div>
    <div class="sk-en">Happy Sankranti</div>
    <div class="sk-tap">TAP TO OPEN</div>
  </div>
</div>`,
/* original melody in Mohanam (major pentatonic), flute + tanpura-style drone + light rhythm */
song:{beat:.33,gap:.3,tracks:[
 {inst:'flute',vol:.12,notes:[['E5',1],['G5',.5],['A5',.5],['G5',1],['E5',1],['D5',.5],['E5',.5],['G5',1],['E5',2],['C5',1],['D5',.5],['E5',.5],['G5',1],['A5',1],['G5',3],['R',1],
  ['A5',1],['C6',.5],['A5',.5],['G5',1],['E5',1],['G5',.5],['A5',.5],['G5',.5],['E5',.5],['D5',2],['E5',1],['D5',.5],['C5',.5],['D5',1],['E5',1],['C5',3],['R',1]]},
 {inst:'drone',vol:.03,notes:Array(8).fill([['C3','G3'],4])},
 {inst:'marimba',vol:.07,notes:Array(8).fill(0).flatMap(()=>[['G3',1],['C4',.5],['C4',.5],['G3',1],['C4',1]])}
]},
init(api){
  const x=api.canvas2d(),R=Math.random;
  const C=[['#e5197a','#ffd23f'],['#1f9d55','#ffffff'],['#2563eb','#f97316'],['#dc2626','#fde047'],['#7c3aed','#22d3ee'],['#f97316','#16a34a']];
  const kites=C.map((c,i)=>({c,bx:(i+.5)/C.length,by:.08+R()*.3,s:16+R()*14,p:R()*6,sp:.4+R()*.5}));
  (function loop(){const W=innerWidth,H=innerHeight,t=performance.now()/1000;x.clearRect(0,0,W,H);
    for(const k of kites){const px=k.bx*W+Math.sin(t*k.sp+k.p)*W*.04,py=k.by*H+Math.sin(t*k.sp*1.7+k.p)*H*.02,s=k.s*Math.min(1.4,W/420+.4),a=Math.sin(t*k.sp*1.3+k.p)*.18;
      x.strokeStyle='rgba(90,40,10,.35)';x.lineWidth=1;x.beginPath();x.moveTo(px,py+s);x.quadraticCurveTo(px-W*.05,py+H*.4,px-W*.18+k.bx*W*.1,H+10);x.stroke();
      x.save();x.translate(px,py);x.rotate(a);
      x.fillStyle=k.c[0];x.beginPath();x.moveTo(0,-s);x.lineTo(s*.85,0);x.lineTo(0,s);x.closePath();x.fill();
      x.fillStyle=k.c[1];x.beginPath();x.moveTo(0,-s);x.lineTo(-s*.85,0);x.lineTo(0,s);x.closePath();x.fill();
      x.strokeStyle='rgba(60,30,10,.5)';x.beginPath();x.moveTo(0,-s);x.lineTo(0,s);x.moveTo(-s*.85,0);x.quadraticCurveTo(0,-s*.35,s*.85,0);x.stroke();
      x.fillStyle=k.c[0];x.beginPath();x.moveTo(0,s*.85);x.lineTo(s*.32,s*1.35);x.lineTo(-s*.32,s*1.35);x.closePath();x.fill();
      x.restore()}
    requestAnimationFrame(loop)})();
  api.fit(document.getElementById('inside'),document.querySelector('.msg'),4.7);
  function open(){if(api.opened)return;api.open();document.getElementById('inside').classList.add('go');api.sound('flute','G5',.3,.12);api.sound('flute','C6',.5,.12,.18)}
  document.getElementById('cover').onclick=open;
  return {reveal:open};
}
});
})();
