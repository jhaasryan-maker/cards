(function(){
const diya='<div class="diya"><span class="glow"></span><span class="flame"></span><svg viewBox="0 0 100 50" aria-hidden="true"><path d="M8 14 Q50 22 92 14 L84 6 Q96 10 98 14 Q90 44 50 46 Q10 44 4 18 Z" fill="#b5461f"/><path d="M8 14 Q50 22 92 14 Q90 40 50 42 Q12 40 8 14Z" fill="#d9682c"/><path d="M14 22 Q50 32 86 22" stroke="#ffcf5a" stroke-width="2.5" fill="none" stroke-dasharray="3 4"/><ellipse cx="50" cy="15" rx="40" ry="5" fill="#7a2a10"/><ellipse cx="50" cy="14" rx="34" ry="3.2" fill="#e8a020"/></svg></div>';
let mand='<svg class="mand" viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="#f3c552" stroke-width="1.4">';
for(let k=0;k<16;k++)mand+='<path transform="rotate('+k*22.5+' 100 100)" d="M100 100 Q112 70 100 38 Q88 70 100 100"/>';
for(let k=0;k<8;k++)mand+='<path transform="rotate('+(k*45+22.5)+' 100 100)" d="M100 30 Q110 14 100 4 Q90 14 100 30Z" fill="rgba(243,197,82,.25)"/>';
mand+='<circle cx="100" cy="100" r="70"/><circle cx="100" cy="100" r="64" stroke-dasharray="2 4"/><circle cx="100" cy="100" r="20"/><circle cx="100" cy="100" r="9" fill="#f3c552"/></g></svg>';
registerDesign('devotional',{
theme:'#2a070c',
css:`
body{background:radial-gradient(ellipse at 50% 100%,#6b1a10 0%,#3a0a12 40%,#1a0407 100%);transition:background 2s}
body:after{content:"";position:fixed;inset:0;background:radial-gradient(ellipse at 50% 85%,rgba(255,170,60,.38),rgba(255,140,40,0) 60%);opacity:0;transition:opacity 2.5s;pointer-events:none;z-index:0}
body.open:after{opacity:1}
#fx{z-index:2}
#stage{width:min(86vw,400px,58vh);aspect-ratio:3/4;container-type:inline-size;margin-top:6vh;margin-bottom:70px}
.dv{position:absolute;inset:0;border-radius:14px;background:radial-gradient(circle at 50% 40%,#8f1622,#5e0a14 70%);box-shadow:0 24px 60px rgba(0,0,0,.6),0 0 0 3px #d8a63a,0 0 0 6px #5e0a14,0 0 0 8px #d8a63a;overflow:hidden;color:#fbe7b5;font-family:Georgia,"Noto Sans Telugu",serif}
.frame{position:absolute;inset:10px;border:1.5px solid rgba(243,197,82,.7);border-radius:8px;pointer-events:none;background:
 radial-gradient(circle at 0 0,rgba(243,197,82,.55) 0 12px,transparent 13px),radial-gradient(circle at 100% 0,rgba(243,197,82,.55) 0 12px,transparent 13px),radial-gradient(circle at 0 100%,rgba(243,197,82,.55) 0 12px,transparent 13px),radial-gradient(circle at 100% 100%,rgba(243,197,82,.55) 0 12px,transparent 13px)}
.frame:after{content:"";position:absolute;left:8%;right:8%;top:6px;height:8px;background:repeating-linear-gradient(90deg,#f3c552 0 6px,transparent 6px 12px);opacity:.5;border-radius:4px}
.dv-cover,.dv-msg{position:absolute;left:0;right:0;top:0;bottom:24%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:9% 9% 2%}
.dv-cover{cursor:pointer;transition:opacity 1s,transform 1s}
body.lit .dv-cover{opacity:0;transform:scale(.92);pointer-events:none}
.mand{width:46%;animation:spin 40s linear infinite;filter:drop-shadow(0 0 6px rgba(243,197,82,.4))}
@keyframes spin{to{transform:rotate(360deg)}}
.te{font-family:"Noto Sans Telugu",sans-serif;font-weight:700;font-size:9cqw;color:#ffd46b;text-shadow:0 0 18px rgba(255,190,70,.5);margin-top:4%;line-height:1.3}
.en{font-style:italic;font-size:5.4cqw;color:#fbe7b5}
.hi{font-size:4.4cqw;color:#f3c552;margin-top:1%}
.pill{margin-top:5%;font:700 3.3cqw Arial,sans-serif;letter-spacing:.14em;color:#3a0a12;background:linear-gradient(90deg,#f3c552,#ffe39a);border-radius:30px;padding:2.4% 5%;animation:pulse 1.8s infinite}
@keyframes pulse{50%{opacity:.55}}
.dv-msg{opacity:0;transition:opacity 1.2s .8s;justify-content:flex-start;gap:2.5%;pointer-events:none}
body.lit .dv-msg{opacity:1;pointer-events:auto}
.dv-msg:before{content:"";position:absolute;left:50%;top:50%;width:70%;aspect-ratio:1;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(243,197,82,.08),transparent 70%);pointer-events:none}
.head{font-family:"Noto Sans Telugu",sans-serif;font-weight:700;color:#ffd46b;font-size:5.6cqw;line-height:1.2}
.head small{display:block;font-family:Georgia,serif;font-weight:400;font-style:italic;color:#f3c552;font-size:3.8cqw}
.to{align-self:flex-start;font-style:italic;font-size:5.4cqw;color:#ffd46b;white-space:pre-wrap;word-break:break-word;text-align:left}
.msg{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;font-size:4.7cqw;line-height:1.55;white-space:pre-wrap;word-break:break-word}
.from{align-self:flex-end;text-align:right;font-style:italic;font-size:5cqw;color:#ffd46b;white-space:pre-wrap;word-break:break-word}
.diyas{position:absolute;left:4%;right:4%;bottom:5%;height:17%;display:flex;justify-content:space-around;align-items:flex-end}
.diya{position:relative;width:17%}
.diya svg{width:100%;display:block;position:relative;z-index:2}
.flame{position:absolute;left:50%;bottom:62%;width:28%;aspect-ratio:1/1.9;margin-left:-14%;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;background:radial-gradient(ellipse at 50% 75%,#fff 0%,#fff3b0 25%,#ffb02e 60%,#ff6a00 100%);transform-origin:50% 100%;transform:scale(0);transition:transform .5s cubic-bezier(.3,1.6,.5,1);z-index:3;filter:blur(.3px)}
.glow{position:absolute;left:50%;bottom:40%;width:260%;aspect-ratio:1;transform:translate(-50%,40%) scale(0);border-radius:50%;background:radial-gradient(circle,rgba(255,190,80,.55),rgba(255,140,40,0) 65%);transition:transform 1s;z-index:1}
.diya.on .flame{transform:scale(1);animation:fl .14s .5s infinite alternate}
.diya.on .glow{transform:translate(-50%,40%) scale(1);animation:gl 2.4s 1s infinite alternate}
@keyframes fl{to{transform:scale(.9,1.07) rotate(2deg)}}
@keyframes gl{to{opacity:.7}}
.bar button{background:rgba(255,210,120,.12);border-color:rgba(243,197,82,.5);color:#fbe7b5}
.bar button.voice{background:linear-gradient(90deg,#f3c552,#ffe39a);border-color:#f3c552;color:#3a0a12}
.note{color:#ffd46b}
`,
html:`
<div class="dv" id="dv">
  <div class="frame"></div>
  <div class="dv-cover" id="cover">${mand}
    <div class="te">శుభాకాంక్షలు</div>
    <div class="en">Best wishes</div>
    <div class="hi">शुभकामनाएं</div>
    <div class="pill">TAP TO LIGHT THE DIYAS 🪔</div>
  </div>
  <div class="dv-msg" id="inside">
    <div class="head">శుభాకాంక్షలు<small>Best wishes</small></div>
    <div class="to" data-f="to"></div>
    <div class="msg" data-f="msg"></div>
    <div class="from" data-f="from"></div>
  </div>
  <div class="diyas">${diya.repeat(5)}</div>
</div>`,
/* original slow melody in Mohanam on bamboo-flute, tanpura-style drone and a temple bell */
song:{beat:.45,gap:.2,tracks:[
 {inst:'flute',vol:.11,notes:[['G4',2],['A4',1],['C5',1],['D5',2],['C5',2],['E5',2],['D5',1],['C5',1],['A4',2],['G4',2],['A4',1],['C5',1],['D5',1],['E5',1],['G5',3],['E5',1],['D5',1.5],['C5',.5],['A4',1],['C5',1],['G4',4]]},
 {inst:'drone',vol:.035,notes:Array(4).fill(0).flatMap(()=>[['G2',2],['C3',2],['C3',2],['C2',2]])},
 {inst:'bell',vol:.035,notes:Array(4).fill(['C6',8])}
]},
init(api){
  const x=api.canvas2d(),R=Math.random;
  function sprite(c1,c2){const s=document.createElement('canvas');s.width=s.height=40;const g=s.getContext('2d');
    for(let k=0;k<10;k++){const a=k/10*7;g.fillStyle=k%2?c1:c2;g.beginPath();g.arc(20+Math.cos(a)*9,20+Math.sin(a)*9,9,0,7);g.fill()}
    g.fillStyle=c1;g.beginPath();g.arc(20,20,10,0,7);g.fill();g.fillStyle='rgba(120,40,0,.55)';g.beginPath();g.arc(20,20,4,0,7);g.fill();return s}
  const FO=sprite('#ff8a00','#ff6a00'),FY=sprite('#ffc400','#ffb000');
  function leaf(px,py,a,s){x.save();x.translate(px,py);x.rotate(a);x.fillStyle='#2f8a3a';x.beginPath();x.ellipse(0,s,s*.38,s,0,0,7);x.fill();x.strokeStyle='#1e5e27';x.lineWidth=1;x.beginPath();x.moveTo(0,0);x.lineTo(0,s*2);x.stroke();x.restore()}
  (function loop(){const W=innerWidth,H=innerHeight,t=performance.now()/1000;x.clearRect(0,0,W,H);
    const fs=Math.max(14,Math.min(22,W/26)),sw=3,seg=W/sw,sag=Math.min(60,H*.07);
    for(let k=0;k<sw;k++){const x0=k*seg,x1=x0+seg,n=Math.round(seg/(fs*.8));
      for(let i=1;i<n;i++){const u=i/n,px=x0+seg*u,py=-4+sag*4*u*(1-u)+Math.sin(t*1.3+k)*2;if(i%4===0)leaf(px,py,Math.sin(t+i)*.2,fs*.55);x.drawImage(i%2?FO:FY,px-fs/2,py-fs/2,fs,fs)}}
    for(let k=0;k<=sw;k++){const px=k*seg,a=Math.sin(t*1.1+k)*.06;x.save();x.translate(px,-4);x.rotate(a);
      for(let j=0;j<6;j++)x.drawImage(j%2?FY:FO,-fs/2,j*fs*.82,fs,fs);
      x.fillStyle='#f3c552';x.beginPath();x.moveTo(-fs*.35,6*fs*.82);x.lineTo(fs*.35,6*fs*.82);x.lineTo(0,6*fs*.82+fs*.9);x.fill();x.restore()}
    requestAnimationFrame(loop)})();
  api.fit(document.getElementById('inside'),document.querySelector('.msg'),4.7);
  const ds=[...document.querySelectorAll('.diya')];
  function open(){if(api.opened)return;api.open();api.sound('bell','C5',1.5,.12);api.sound('bell','G5',1.5,.05,.02);
    [2,1,3,0,4].forEach((k,i)=>setTimeout(()=>{ds[k].classList.add('on');api.sound('musicbox',['C6','D6','E6','G6','A6'][i],.2,.04)},300+i*380));
    setTimeout(()=>{document.body.classList.add('lit');window.__revealed=true},2200)}
  document.getElementById('cover').onclick=open;
  return {reveal:open};
}
});
})();
