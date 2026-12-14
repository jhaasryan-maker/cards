(function(){
function rose(x,y,r,c1,c2){return '<g transform="translate('+x+' '+y+')"><circle r="'+r+'" fill="'+c1+'"/><circle r="'+r*.72+'" fill="'+c2+'"/><path d="M0 0 m-'+r*.5+' 0 a'+r*.5+' '+r*.5+' 0 1 1 '+r*.5+' '+r*.5+' a'+r*.3+' '+r*.3+' 0 1 1 -'+r*.25+' -'+r*.45+'" fill="none" stroke="'+c1+'" stroke-width="'+r*.12+'"/></g>'}
function leaf(x,y,a,s){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+s+'" ry="'+s*.42+'" transform="rotate('+a+' '+x+' '+y+')" fill="#9fb59a"/>'}
const corner='<svg class="fl" viewBox="0 0 120 120" aria-hidden="true">'+leaf(70,18,-20,22)+leaf(18,72,70,22)+leaf(58,52,40,16)+leaf(95,30,10,14)+leaf(30,98,80,14)+
  rose(28,28,22,'#e9a6a8','#c9707e')+rose(66,30,13,'#f4c7bd','#e3949a')+rose(30,64,13,'#f4c7bd','#e3949a')+'<circle cx="88" cy="12" r="4" fill="#f7e1c6"/><circle cx="12" cy="88" r="4" fill="#f7e1c6"/><circle cx="52" cy="58" r="3" fill="#f7e1c6"/></svg>';
const wreath='<svg class="wr" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="76" fill="none" stroke="#c9917a" stroke-width="1.5"/><circle cx="100" cy="100" r="70" fill="none" stroke="#e8c3ae" stroke-width="1"/>'+
  [0,40,80,130,170,215,250,290,325].map((a,i)=>{const r=a*Math.PI/180,x=100+Math.cos(r)*76,y=100+Math.sin(r)*76;return leaf(x,y,a+90,13)+(i%3===0?rose(x,y,11,'#e9a6a8','#c9707e'):i%3===1?'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#f7e1c6"/>':'')}).join('')+
  '<path d="M86 96 c0-10 14-10 14 0 c0-10 14-10 14 0 c0 10-14 18-14 22 c0-4-14-12-14-22z" fill="#c9707e" transform="translate(-7 -8)"/></svg>';
registerDesign('anniversary',{
theme:'#c98b8b',
fonts:'family=Great+Vibes',
css:`
body{background:radial-gradient(circle at 20% 15%,#fde4dc 0%,rgba(253,228,220,0) 45%),linear-gradient(160deg,#f3cfc2,#d99b96 55%,#a8646f)}
#stage{width:min(90vw,420px,calc((100dvh - 110px)*.62));aspect-ratio:9/15;container-type:inline-size;margin-bottom:64px}
.an{position:absolute;inset:0;border-radius:22px;overflow:hidden;box-shadow:0 26px 70px rgba(90,30,40,.45);background:linear-gradient(165deg,#fff7f2,#fbe6dc 55%,#f3d2c5);color:#5a2a33;font-family:Georgia,"Noto Sans Telugu",serif;touch-action:pan-y}
.an:after{content:"";position:absolute;inset:9px;border:1px solid rgba(183,110,121,.55);border-radius:16px;pointer-events:none}
.bars{position:absolute;top:12px;left:18px;right:18px;display:flex;gap:5px;z-index:4}
.bars i{flex:1;height:3px;border-radius:3px;background:rgba(183,110,121,.25);overflow:hidden}
.bars i:after{content:"";display:block;height:100%;width:0;background:linear-gradient(90deg,#b76e79,#e0a96d);transition:width .5s}
.bars i.done:after{width:100%}
.track{position:absolute;inset:0;display:flex;width:400%;transition:transform .55s cubic-bezier(.3,.7,.2,1)}
.pg{width:25%;height:100%;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20cqw 9cqw 20cqw;gap:2.5cqw;overflow:hidden}
.fl{position:absolute;width:38%;pointer-events:none}
.fl.tl{top:-3%;left:-3%}.fl.br{bottom:-3%;right:-3%;transform:rotate(180deg)}.fl.tr{top:-3%;right:-3%;transform:scaleX(-1)}.fl.bl{bottom:-3%;left:-3%;transform:scaleY(-1)}
.wr{width:44cqw;height:44cqw;flex-shrink:0;animation:spin 60s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.script{font-family:"Great Vibes",cursive;color:#b76e79;font-size:13cqw;line-height:1.05;background:linear-gradient(90deg,#a85a66,#d79a7c,#a85a66);-webkit-background-clip:text;background-clip:text;color:transparent;padding:0 2%}
.te{font-family:"Noto Sans Telugu",sans-serif;font-size:4cqw;line-height:1.5;color:#9b5560;font-weight:600}
.small{font-size:3.6cqw;letter-spacing:.22em;text-transform:uppercase;color:#a77b6c}
.pill{white-space:nowrap;margin-top:4%;font:600 3.6cqw Arial,sans-serif;letter-spacing:.12em;color:#fff;background:linear-gradient(90deg,#b76e79,#d9a07a);border-radius:30px;padding:2.4% 6%;animation:pulse 1.8s infinite;box-shadow:0 6px 16px rgba(183,110,121,.35)}
@keyframes pulse{50%{opacity:.6}}
.p2{justify-content:flex-start}
.to{font-style:italic;font-size:6.4cqw;color:#a85a66;white-space:pre-wrap;word-break:break-word;align-self:flex-start;text-align:left}
.msg{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;font-size:5.2cqw;line-height:1.6;white-space:pre-wrap;word-break:break-word}
.play{width:42cqw;height:42cqw;border-radius:50%;border:0;background:linear-gradient(145deg,#d79a7c,#b76e79);color:#fff;font-size:13cqw;box-shadow:0 0 0 0 rgba(183,110,121,.5);animation:ring 2s infinite;cursor:pointer;display:flex;align-items:center;justify-content:center;padding-left:2%}
@keyframes ring{0%{box-shadow:0 0 0 0 rgba(183,110,121,.55)}100%{box-shadow:0 0 0 9cqw rgba(183,110,121,0)}}
.eq{display:flex;gap:1.6cqw;height:9cqw;align-items:flex-end;opacity:.25}
.eq b{width:2.2cqw;background:#b76e79;border-radius:2px;height:30%}
body.voiceplaying .eq{opacity:1}body.voiceplaying .eq b{animation:eq .8s ease-in-out infinite alternate}
.eq b:nth-child(2){animation-delay:.2s!important}.eq b:nth-child(3){animation-delay:.4s!important}.eq b:nth-child(4){animation-delay:.1s!important}.eq b:nth-child(5){animation-delay:.3s!important}
@keyframes eq{to{height:100%}}
.novoice .withv{display:none}.hasv .nov{display:none}
.quote{font-style:italic;font-size:6.2cqw;line-height:1.5;color:#7a3a45}
.from{font-style:italic;font-size:7cqw;color:#a85a66;white-space:pre-wrap;word-break:break-word}
.nav{position:absolute;bottom:3.5%;z-index:5;width:11cqw;height:11cqw;border-radius:50%;border:1px solid rgba(183,110,121,.5);background:rgba(255,255,255,.7);color:#a85a66;font-size:6cqw;line-height:1;cursor:pointer}
.nav.prev{left:6%}.nav.next{right:6%}
.nav[disabled]{opacity:.25}
.count{position:absolute;bottom:5.5%;left:0;right:0;text-align:center;font:3.2cqw Arial,sans-serif;color:#a77b6c;letter-spacing:.2em;pointer-events:none;z-index:4}
.bar button{background:rgba(255,255,255,.25);border-color:rgba(255,255,255,.6)}
.note{color:#fff}
`,
html:`
<div class="an" id="story">
  <div class="bars" id="bars"><i class="done"></i><i></i><i></i><i></i></div>
  <div class="track" id="track">
    <section class="pg p1">${corner.replace('class="fl"','class="fl tl"')}${corner.replace('class="fl"','class="fl br"')}
      ${wreath}
      <div class="script">Happy Anniversary</div>
      <div class="te">వివాహ వార్షికోత్సవ శుభాకాంక్షలు</div>
      <div class="small" data-f="toName"></div>
      <div class="pill" id="pill">TAP TO OPEN 💐</div>
    </section>
    <section class="pg p2" id="p2">${corner.replace('class="fl"','class="fl tr"')}
      <div class="to" data-f="to"></div>
      <div class="msg" data-f="msg"></div>
    </section>
    <section class="pg p3">${corner.replace('class="fl"','class="fl bl"')}
      <div class="withv"><div class="small">A message in my voice</div><div class="te" style="margin-top:2%">నా గొంతులో మీ కోసం</div></div>
      <button class="play withv" id="play" aria-label="Play voice message">▶</button>
      <div class="eq withv"><b></b><b></b><b></b><b></b><b></b></div>
      <div class="small withv" id="playlbl">Tap to listen</div>
      <div class="nov">${wreath}</div>
      <div class="quote nov">“Two hearts,<br>one beautiful journey.”</div>
    </section>
    <section class="pg p4">${corner.replace('class="fl"','class="fl tl"')}${corner.replace('class="fl"','class="fl br"')}
      <div class="small">Here's to many more years together</div>
      <div class="script" style="font-size:16cqw">Forever</div>
      <div class="te">ఇలాగే కలకాలం సంతోషంగా ఉండండి</div>
      <div class="from" data-f="from" style="margin-top:6%"></div>
    </section>
  </div>
  <button class="nav prev" id="prev" aria-label="Previous">‹</button>
  <div class="count" id="count">1 / 4</div>
  <button class="nav next" id="next" aria-label="Next">›</button>
</div>`,
/* Pachelbel's Canon in D (public domain): ground bass, chords and the famous melody */
song:{beat:.55,gap:.2,tracks:[
 {inst:'musicbox',vol:.12,notes:[['F#5',2],['E5',2],['D5',2],['C#5',2],['B4',2],['A4',2],['B4',2],['C#5',2],['D5',2],['C#5',2],['B4',2],['A4',2],['G4',2],['F#4',2],['G4',2],['E4',2],
  ...['D5','F#5','A5','G5','F#5','D5','F#5','E5','D5','B4','D5','A5','G5','B5','A5','G5'].map(n=>[n,1])]},
 {inst:'pad',vol:.03,notes:Array(3).fill(0).flatMap(()=>[[['D3','F#3','A3'],2],[['A2','C#3','E3'],2],[['B2','D3','F#3'],2],[['F#2','A2','C#3'],2],[['G2','B2','D3'],2],[['D3','F#3','A3'],2],[['G2','B2','D3'],2],[['A2','C#3','E3'],2]])},
 {inst:'pluck',vol:.06,notes:Array(3).fill(0).flatMap(()=>['D3','A2','B2','F#2','G2','D2','G2','A2'].map(n=>[n,2]))}
]},
init(api){
  document.body.classList.add('ownvoice');
  const story=document.getElementById('story'),track=document.getElementById('track'),bars=[...document.querySelectorAll('#bars i')];
  story.classList.add(api.hasVoice?'hasv':'novoice');
  api.fit(document.getElementById('p2'),document.querySelector('.msg'),5.2);
  const N=4;let i=0;
  function go(n){n=Math.max(0,Math.min(N-1,n));if(n===i)return;i=n;track.style.transform='translateX('+(-25*i)+'%)';bars.forEach((b,k)=>b.classList.toggle('done',k<=i));
    document.getElementById('count').textContent=(i+1)+' / '+N;document.getElementById('prev').disabled=i===0;document.getElementById('next').disabled=i===N-1;
    window.__page=i;api.sound('musicbox',['A5','B5','D6','F#6'][i],.2,.05);if(i===N-1)hearts(40)}
  document.getElementById('prev').disabled=true;window.__page=0;
  function first(){if(api.opened)return false;api.open();document.getElementById('pill').textContent='SWIPE ›';return true}
  document.getElementById('next').onclick=e=>{e.stopPropagation();first();go(i+1)};
  document.getElementById('prev').onclick=e=>{e.stopPropagation();first();go(i-1)};
  document.getElementById('play').onclick=e=>{e.stopPropagation();first();api.toggleVoice()};
  let sx=null,sy=0,moved=false;
  story.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;moved=false});
  story.addEventListener('pointerup',e=>{if(sx==null)return;const dx=e.clientX-sx,dy=e.clientY-sy;const s=sx;sx=null;
    if(e.target.closest('button'))return;
    if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){first();go(i+(dx<0?1:-1));return}
    if(Math.abs(dx)<10&&Math.abs(dy)<10){if(first())return;const r=story.getBoundingClientRect();go(i+((s-r.left)>r.width*.35?1:-1))}});
  addEventListener('keydown',e=>{if(e.key==='ArrowRight'){first();go(i+1)}if(e.key==='ArrowLeft'){first();go(i-1)}});
  /* floating rose petals + hearts */
  const x=api.canvas2d(),R=Math.random,ps=[];
  for(let k=0;k<26;k++)ps.push({x:R(),y:R(),s:6+R()*8,v:.0006+R()*.0009,r:R()*6,vr:(R()-.5)*.02,c:R()<.5?'#f6c1c4':'#fbe0d6',h:0});
  function hearts(n){for(let k=0;k<n;k++)ps.push({x:R(),y:1+R()*.3,s:8+R()*10,v:-(.002+R()*.003),r:0,vr:0,c:R()<.5?'#e05a78':'#f2a2b1',h:1,l:1})}
  (function loop(){const W=innerWidth,H=innerHeight;x.clearRect(0,0,W,H);
    for(let k=ps.length-1;k>=0;k--){const p=ps[k];p.y+=p.v;p.r+=p.vr;p.x+=Math.sin((p.y+k)*6)*.0007;
      if(p.h){if(p.y<-.1){ps.splice(k,1);continue}}else if(p.y>1.05){p.y=-.05;p.x=R()}
      x.save();x.translate(p.x*W,p.y*H);x.rotate(p.r);x.fillStyle=p.c;x.globalAlpha=.85;x.beginPath();
      if(p.h){const s=p.s/2;x.moveTo(0,s*.6);x.bezierCurveTo(-s*1.6,-s*.5,-s*.4,-s*1.4,0,-s*.5);x.bezierCurveTo(s*.4,-s*1.4,s*1.6,-s*.5,0,s*.6)}else x.ellipse(0,0,p.s,p.s*.6,0,0,7);
      x.fill();x.restore()}
    window.__fxCount=ps.length;requestAnimationFrame(loop)})();
  return {reveal(){first()}};
}
});
})();
