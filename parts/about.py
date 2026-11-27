ABOUT_BODY = r'''
<section class="rise" id="rise" aria-label="Built in Kigali. Made to launch.">
 <div class="rs">
  <div class="sky" id="sky"></div>
  <canvas id="srStars" aria-hidden="true"></canvas>
  <div class="sun" id="sun" aria-hidden="true"></div>
  <svg class="hills h3" id="h3" viewBox="0 0 1600 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 170 C 140 120, 260 110, 380 150 S 620 90, 760 130 S 1020 80, 1180 120 S 1460 100, 1600 140 V300 H0Z"/></svg>
  <svg class="hills h2" id="h2" viewBox="0 0 1600 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 200 C 180 150, 300 170, 440 190 S 700 130, 880 170 S 1160 140, 1320 180 S 1520 160, 1600 175 V300 H0Z"/></svg>
  <svg class="hills h1" id="h1" viewBox="0 0 1600 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 240 C 200 200, 340 215, 520 235 S 820 190, 1000 225 S 1300 200, 1460 230 S 1560 225, 1600 228 V300 H0Z"/></svg>
  <div class="wrap rcopy" id="rcopy">
   <div class="crumb light"><a href="index.html">Home</a><span>/</span><span>About</span></div>
   <h1 class="d"><span><b>Built in Kigali.</b></span><span><b>Made to launch.</b></span></h1>
   <p class="lead">How a one-desk studio in the land of a thousand hills started treating every launch like a mission.</p>
  </div>
  <div class="sfill" id="sfill" aria-hidden="true"></div>
  <div class="mstage" id="mstage">
   <div class="wrap mgrid">
    <span class="label onor" id="mlab">Our mission</span>
    <p class="mline d" id="mline">Launch day should feel like liftoff, not a deadline.</p>
    <p class="msub" id="msub">We help founders between seed and Series B show up to the world finished: a sharp brand, a product people get, and a site that sells. Fast, and with the whole crew on it.</p>
   </div>
  </div>
  <p class="rhint" id="rhint">Scroll for sunrise</p>
 </div>
</section>
<section class="chapters" id="story" aria-label="Our story, 2019 to 2026">
 <div class="ch-stick">
  <div class="wrap ch-head"><div><span class="label">Our story</span><h2 class="d">From one desk to 140 launches</h2></div><p class="lead">Keep scrolling. The story moves sideways, and the planet grows with us.</p></div>
  <div class="ch-track" id="chTrack"></div>
  <div class="wrap ch-foot"><div class="ch-bar"><i id="chBar"></i></div><span id="chYear" class="d">2019</span></div>
 </div>
</section>
<section class="band" id="values">
 <div class="wrap">
  <span class="label">What we believe</span>
  <h2 class="d">Three rules we don't break</h2>
  <ol class="stack">
   <li class="sc s1"><div><h3 class="d">Pitch it, build it</h3><p>No hand-offs to juniors after the sale. The designer in your kickoff is the designer in your Figma file and your stand-ups.</p></div><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="70" cy="100" r="44" fill="#ff4b1f"/><circle cx="130" cy="100" r="44" fill="none" stroke="#0c0c0c" stroke-width="3"/><path d="M70 100h60" stroke="#0c0c0c" stroke-width="3" stroke-dasharray="4 6"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite"/></path></svg></li>
   <li class="sc s2"><div><h3 class="d">Small on purpose</h3><p>Seven people, four launches at a time, never more. You get our full attention, and we can say no to work that isn't a fit.</p></div><svg viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="2"><circle cx="100" cy="100" r="70" stroke-dasharray="3 6"/><circle cx="100" cy="100" r="40"/></g><circle cx="100" cy="100" r="16" fill="#ff4b1f"/><g><circle cx="170" cy="100" r="9" fill="#fff"/><animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="6s" repeatCount="indefinite"/></g></svg></li>
   <li class="sc s3"><div><h3 class="d">Ship, then tune</h3><p>A live product teaches more than another round of slides. We launch early, then stay for 30 days to fix what the numbers show.</p></div><svg viewBox="0 0 200 200" aria-hidden="true"><path d="M20 160 L60 130 L95 140 L130 90 L180 40" fill="none" stroke="#0c0c0c" stroke-width="4" stroke-linecap="round" stroke-dasharray="260" stroke-dashoffset="260"><animate attributeName="stroke-dashoffset" from="260" to="0" dur="2.4s" repeatCount="indefinite"/></path><circle cx="180" cy="40" r="10" fill="#0c0c0c"/></svg></li>
  </ol>
 </div>
</section>
<section class="band dark" id="universe">
 <div class="wrap uni">
  <div class="uni-copy">
   <span class="label">Where our founders are</span>
   <h2 class="d">Kigali is the centre of our universe</h2>
   <p class="lead">Every planet sits in its real direction from Kigali, and further out the further away the city is. Hover or tap one.</p>
   <ul class="ulist" id="ulist"></ul>
  </div>
  <div class="umap" id="umap"><svg id="usvg" viewBox="-300 -300 600 600" role="img" aria-label="Map of founder cities around Kigali"></svg><div class="utip" id="utip" hidden></div></div>
 </div>
</section>
<section class="band" id="day">
 <div class="wrap">
  <div class="sec-head"><div><span class="label">A day at the studio</span><h2 class="d">Right now in Kigali</h2></div><div class="now"><b class="d" data-clock>--:--</b><span id="dayStatus">Checking the sky…</span></div></div>
  <div class="daygrid">
   <div class="arc"><svg id="arcSvg" viewBox="0 0 600 320" aria-hidden="true"><path id="arcPath" d="M40 290 A 260 260 0 0 1 560 290" fill="none" stroke="#0c0c0c" stroke-opacity=".2" stroke-width="2" stroke-dasharray="6 8"/><path id="arcDone" d="M40 290 A 260 260 0 0 1 560 290" fill="none" stroke="#ff4b1f" stroke-width="3" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/><line x1="0" y1="290" x2="600" y2="290" stroke="#0c0c0c" stroke-width="2"/><circle id="arcSun" r="26" cx="40" cy="290" fill="#ff4b1f"/><text x="40" y="316" text-anchor="middle">06:00</text><text x="300" y="316" text-anchor="middle">12:00</text><text x="560" y="316" text-anchor="middle">18:00</text></svg></div>
   <ol class="sched" id="sched"></ol>
  </div>
 </div>
</section>
'''
ABOUT_CSS = r'''
.rise{position:relative;height:420vh;background:var(--bg)}
.rs{position:sticky;top:0;height:100svh;overflow:hidden;color:#fff;background:#0c0c0c;will-change:clip-path}
.sky{position:absolute;inset:0;background:#0c0c0c}
#srStars{position:absolute;inset:0;width:100%;height:100%}
.sun{position:absolute;left:50%;width:min(70vw,640px);aspect-ratio:1;margin-left:calc(min(70vw,640px)/-2);bottom:0;border-radius:50%;background:radial-gradient(circle at 50% 40%,#ffd2bd 0,#ff7a4d 30%,#ff4b1f 55%,#c8320c 100%);box-shadow:0 0 120px 40px rgba(255,75,31,.35);will-change:transform}
.hills{position:absolute;left:-2%;width:104%;bottom:0;height:32vh;will-change:transform}
.hills path{fill:currentColor}
.h3{color:#2a1610;height:40vh}
.h2{color:#1a0f0b;height:34vh}
.h1{color:#0c0c0c;height:26vh}
.rcopy{position:absolute;left:0;right:0;top:0;padding-top:clamp(120px,18vh,180px);z-index:3;will-change:transform,opacity}
.rcopy h1{font-size:clamp(44px,8vw,140px);margin:22px 0 0;line-height:.88}
.rcopy h1 span{display:block;overflow:hidden;padding-bottom:.04em}
.rcopy h1 span b{display:block;font-weight:inherit;animation:rise 1s .25s cubic-bezier(.2,.8,.2,1) both}
.rcopy h1 span:nth-child(2) b{animation-delay:.35s}
.rcopy .lead{color:#c9c9c3;margin-top:24px;max-width:44ch}
.crumb.light,.crumb.light a{color:#b9b9b2}
.rhint{position:absolute;left:50%;bottom:28px;transform:translateX(-50%);z-index:4;margin:0;font-size:14px;font-weight:600;color:#fff;display:flex;align-items:center;gap:10px;padding:10px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.3)}
.rhint::after{content:"";width:8px;height:8px;border-right:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(45deg) translateY(-3px);animation:bob 1.4s ease-in-out infinite}
@keyframes bob{50%{transform:rotate(45deg) translate(3px,0)}}
.sfill{position:absolute;inset:0;background:var(--or);opacity:0;z-index:5;pointer-events:none}
.mstage{position:absolute;inset:0;z-index:6;display:flex;align-items:center;color:var(--ink);pointer-events:none;will-change:transform}
.mstage .mgrid{width:100%}
.mline .mw{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.06em;margin-right:.22em}
.mline .mw>b{display:inline-block;font-weight:inherit;transform:translateY(110%);will-change:transform}
#mlab,#msub{opacity:0}
.mgrid{display:grid;gap:28px}
.label.onor{background:rgba(255,255,255,.3);border-color:rgba(12,12,12,.2);justify-self:start;color:var(--ink)}
.mline{font-size:clamp(40px,7vw,120px);line-height:.9;margin:0;max-width:min(100%,18ch)}
.msub{font-size:clamp(18px,1.7vw,22px);max-width:52ch;color:#3a1407;margin:0}
.chapters{position:relative;height:520vh;background:var(--bg)}
.ch-stick{position:sticky;top:0;height:100svh;overflow:hidden;display:flex;flex-direction:column;padding-top:110px}
.ch-head,.ch-foot{width:100%}
.ch-head{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap}
.ch-head h2.d{font-size:clamp(30px,4vw,56px)}
.ch-head .lead{margin:0;max-width:36ch}
.ch-track{flex:1;display:flex;align-items:center;gap:24px;padding:24px clamp(16px,5.3vw,80px);will-change:transform}
.chap{flex:0 0 min(78vw,480px);height:min(56vh,480px);border-radius:28px;background:var(--card);border:1px solid var(--line);padding:clamp(22px,3vw,34px);display:grid;grid-template-rows:auto 1fr auto;gap:12px;position:relative;overflow:hidden}
.chap b.d{font-size:clamp(64px,8vw,120px);line-height:.8}
.chap .pl{justify-self:center;align-self:center;position:relative;border-radius:50%;background:radial-gradient(circle at 34% 30%,#ffc2a8,#ff4b1f 48%,#a52807)}
.chap .pl::after{content:"";position:absolute;inset:38% -22%;border:2px solid var(--ink);border-radius:50%;transform:rotate(-18deg)}
.chap h3{margin:0;font-size:clamp(22px,2vw,28px)}
.chap p{color:var(--mute);margin:6px 0 0}
.chap.dk{background:var(--ink);color:#fff;border-color:var(--ink)}
.chap.dk p{color:#c4c4be}.chap.dk .pl::after{border-color:#fff}
.chap.or{background:var(--or);border-color:var(--or)}
.chap.or p{color:#3a1407}.chap.or .pl{background:radial-gradient(circle at 34% 30%,#555,#0c0c0c 60%)}
.ch-foot{display:flex;align-items:center;gap:20px;padding-bottom:28px}
.ch-bar{flex:1;height:3px;background:var(--line);border-radius:3px;overflow:hidden}
.ch-bar i{display:block;height:100%;width:0;background:var(--or)}
#chYear{font-size:28px;font-variant-numeric:tabular-nums}
.rise.rm{height:auto}.rise.rm .rs{position:relative;height:auto;min-height:100svh}.rise.rm .mstage{position:relative;padding-block:120px}
@media(prefers-reduced-motion:reduce){.chapters{height:auto}.ch-stick{position:relative;height:auto}.ch-track{overflow-x:auto;scroll-snap-type:x mandatory}.chap{scroll-snap-align:start}}
.stack{list-style:none;margin:48px 0 0;padding:0;display:grid;gap:24px}
.sc{position:sticky;top:110px;min-height:min(62vh,520px);border-radius:32px;padding:clamp(28px,5vw,64px);display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:32px;align-items:center;box-shadow:0 -20px 50px -30px rgba(0,0,0,.35)}
.sc h3{font-size:clamp(36px,6vw,88px);margin:0 0 20px;line-height:.9}
.sc p{font-size:clamp(17px,1.6vw,21px);max-width:40ch}
.sc svg{width:100%;max-width:280px;justify-self:center}
.s1{background:#fff;border:1px solid var(--line)}.s1 p{color:var(--mute)}
.s2{top:134px;background:var(--ink);color:#fff}.s2 p{color:#c9c9c3}
.s3{top:158px;background:var(--or)}
@media(max-width:700px){.sc{grid-template-columns:minmax(0,1fr)}.sc svg{max-width:150px;grid-row:1}}
.uni{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(24px,5vw,72px);align-items:center}
.uni h2.d{max-width:min(100%,16ch)}
.ulist{list-style:none;margin:28px 0 0;padding:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px 20px}
.ulist button{width:100%;display:flex;justify-content:space-between;gap:10px;padding:10px 0;background:none;border:0;border-bottom:1px solid #2c2c2c;color:#e4e4de;font:500 15px var(--text);cursor:pointer;text-align:left}
.ulist button span{color:#9a9a94;font-variant-numeric:tabular-nums;white-space:nowrap}
.ulist button.on,.ulist button:hover{color:var(--or)}
.umap{position:relative;width:100%;aspect-ratio:1}
.umap svg{width:100%;height:100%;overflow:visible}
.umap .ring{fill:none;stroke:#fff;stroke-opacity:.16;stroke-dasharray:3 6}
.umap .rl{fill:#8a8a84;font:500 11px var(--text)}
.umap .ln{stroke:#ff4b1f;stroke-width:1.2;stroke-opacity:.55;stroke-dasharray:var(--len);stroke-dashoffset:var(--len);transition:stroke-dashoffset 1.4s cubic-bezier(.2,.8,.2,1)}
.umap.in .ln{stroke-dashoffset:0}
.umap .city{cursor:pointer}
.umap .city circle.b{fill:#fff;transition:r .25s,fill .25s}
.umap .city.on circle.b{fill:#ff4b1f}
.umap .city circle.p{fill:none;stroke:#ff4b1f;stroke-opacity:.6;animation:pulse 2.6s ease-out infinite}
@keyframes pulse{from{r:6;stroke-opacity:.7}to{r:22;stroke-opacity:0}}
.umap .city text{fill:#fff;font:600 13px var(--text);paint-order:stroke;stroke:#0c0c0c;stroke-width:4px}
.umap .kgl{fill:url(#kglG)}
.utip{position:absolute;z-index:3;transform:translate(-50%,calc(-100% - 18px));background:#fff;color:var(--ink);border-radius:14px;padding:10px 14px;font-size:14px;white-space:nowrap;pointer-events:none;box-shadow:0 20px 40px -20px rgba(0,0,0,.6)}
.utip b{display:block;font:800 18px var(--disp);font-stretch:115%;text-transform:uppercase}
@media(max-width:860px){.uni{grid-template-columns:minmax(0,1fr)}}
@media(max-width:560px){.ulist{grid-template-columns:minmax(0,1fr)}}
.sec-head{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;margin-bottom:40px}
.now{display:flex;flex-direction:column;align-items:flex-end;gap:4px}
.now b{font-size:clamp(48px,6vw,88px);line-height:.85}
.now span{color:var(--mute);font-weight:500}
.daygrid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(24px,5vw,72px);align-items:center}
.arc{border-radius:28px;background:var(--card);border:1px solid var(--line);padding:clamp(16px,3vw,32px)}
.arc svg{width:100%;height:auto;overflow:visible}
.arc text{fill:var(--mute);font:500 13px var(--text)}
#arcSun{filter:drop-shadow(0 0 18px rgba(255,75,31,.7));transition:cx 1s,cy 1s}
.sched{list-style:none;margin:0;padding:0;display:grid}
.sched li{display:grid;grid-template-columns:72px minmax(0,1fr);gap:16px;padding:14px 0;border-bottom:1px solid var(--line);align-items:baseline;transition:color .3s}
.sched li b{font:800 18px var(--disp);font-stretch:110%;font-variant-numeric:tabular-nums}
.sched li span{color:var(--mute)}
.sched li.on{color:var(--or)}
.sched li.on span{color:var(--ink);font-weight:600}
.sched li.on b::after{content:"";display:inline-block;width:8px;height:8px;margin-left:8px;border-radius:50%;background:var(--or);vertical-align:middle;animation:blink 1s steps(2) infinite}
@keyframes blink{50%{opacity:0}}
@media(max-width:860px){.daygrid{grid-template-columns:minmax(0,1fr)}.now{align-items:flex-start}}
'''
ABOUT_JS = r'''
/* sunrise */
const rise=$('#rise'),sky=$('#sky'),sunEl=$('#sun'),rc=$('#rcopy'),rh=$('#rhint'),sc2=$('#srStars'),sctx=sc2.getContext('2d');
const hs=[$('#h1'),$('#h2'),$('#h3')];
let rW=0,rH=0,rDpr=1,rLast=-1;const rst=[];{let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<160;i++)rst.push({x:r(),y:r()*.75,r:r()*1.4+.3,t:r()*6})}
const rsz=()=>{rW=rise.querySelector('.rs').clientWidth;rH=rise.querySelector('.rs').clientHeight;rDpr=Math.min(2,devicePixelRatio||1);sc2.width=rW*rDpr;sc2.height=rH*rDpr;rLast=-1};new ResizeObserver(rsz).observe(rise.querySelector('.rs'));rsz();
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const mline=$('#mline'),mlab=$('#mlab'),msub=$('#msub'),sfill=$('#sfill'),mstage=$('#mstage'),rsEl=rise.querySelector('.rs');
mline.innerHTML=mline.textContent.split(' ').map(w=>`<span class="mw"><b>${w}</b></span>`).join('');
const mws=[...mline.querySelectorAll('.mw>b')];
const seg=(p,a,b)=>clamp((p-a)/(b-a),0,1);
function riseFrame(t){
 const r=rise.getBoundingClientRect(),d=r.height-innerHeight,p=clamp(-r.top/Math.max(1,d),0,1);
 if(r.bottom<0||r.top>innerHeight)return;
 /* 1. sunrise */
 const a=ease(seg(p,0,.34));
 const top=mix([12,12,12],[255,120,70],clamp(a*1.3-.15,0,1)),mid=mix([12,12,12],[255,190,150],clamp(a*1.4-.3,0,1)),low=mix([20,12,10],[255,224,200],clamp(a*1.5-.4,0,1));
 sky.style.background=`linear-gradient(180deg,rgb(${top}) 0%,rgb(${mid}) 55%,rgb(${low}) 100%)`;
 const sunH=sunEl.offsetHeight,riseY=(1-a)*sunH*1.05-a*rH*.22;
 /* 2. fly into the sun: it climbs to the centre and swells to fill the screen */
 const z=seg(p,.38,.6),ze=z*z*(3-2*z);
 const centreY=-(rH/2-sunH/2);
 const cover=Math.hypot(rW,rH)/sunH*1.15;
 sunEl.style.transform=`translateY(${riseY+(centreY-riseY)*ze}px) scale(${1+(cover-1)*ze**1.6})`;
 hs.forEach((h,i)=>h.style.transform=`translateY(${(i*10+6)*a+ze*rH*(.35+i*.12)}px)`);
 sfill.style.opacity=seg(p,.52,.62);
 rc.style.transform=`translateY(${-a*140}px)`;rc.style.opacity=1-seg(p,.12,.3);
 rh.style.opacity=1-seg(p,0,.05);
 /* 3. mission rises in, word by word */
 const m=seg(p,.6,.84);
 mws.forEach((w,i)=>{const k=ease(clamp(m*1.6-i*.07,0,1));w.style.transform=`translateY(${(1-k)*110}%)`});
 mlab.style.opacity=seg(p,.58,.64);msub.style.opacity=seg(p,.78,.86);msub.style.transform=`translateY(${(1-seg(p,.78,.86))*20}px)`;
 /* 4. hand-off: the orange panel shrinks into a card and lifts away */
 const o=ease(seg(p,.88,1));
 rsEl.style.clipPath=o>0?`inset(${o*7}% ${o*4}% ${o*9}% ${o*4}% round ${o*40}px)`:'none';
 mstage.style.transform=`scale(${1-o*.08})`;
 /* stars */
 sctx.setTransform(rDpr,0,0,rDpr,0,0);sctx.clearRect(0,0,rW,rH);const so=1-seg(p,0,.22);
 if(so>0){sctx.fillStyle='#fff';for(const s of rst){sctx.globalAlpha=so*(.35+.65*Math.abs(Math.sin(t/900+s.t)));sctx.beginPath();sctx.arc(s.x*rW,s.y*rH,s.r,0,6.283);sctx.fill()}sctx.globalAlpha=1}
}
/* story chapters move sideways */
const CH=[['2019','One desk','Moise starts the studio from a shared co-working desk in Kigali, with one fintech client and a borrowed monitor.'],['2020','First launch','Kora v1 ships. Savings circles move from paper ledgers to phones, and the first five-star reviews arrive.'],['2021','Crew of four','Brand, product and engineering under one roof for the first time. Weekly Friday user tests begin.'],['2022','Systems','Our first full design system ships, in Figma and in code, for a Series A team scaling fast.'],['2023','Going remote','Founders in Nairobi, Lagos and Lisbon start booking launches. Two hours of overlap becomes the rule.'],['2024','50th launch','Paperplane and Nyota go live in the same month. The studio moves into its own space on KG 7 Ave.'],['2025','Motion lab','Tobi joins and every launch gets its own film. The sites start to move.'],['2026','140 launches','Seven people, four launches at a time, booking into 2027. Still pitching it and building it.']];
$('#chTrack').innerHTML=CH.map((c,i)=>{const s=46+i*16;return `<article class="chap ${i===CH.length-1?'or':i%3===1?'dk':''}"><b class="d">${c[0]}</b><div class="pl" style="width:${s}px;height:${s}px" aria-hidden="true"></div><div><h3 class="d">${c[1]}</h3><p>${c[2]}</p></div></article>`}).join('');
const chSec=$('#story'),chTrack=$('#chTrack');let chLast=-1;
function chFrame(){
 if(reduce)return;
 const r=chSec.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
 const p=clamp(-r.top/Math.max(1,r.height-innerHeight),0,1);if(p===chLast)return;chLast=p;
 const max=chTrack.scrollWidth-chTrack.clientWidth;chTrack.style.transform=`translateX(${-p*max}px)`;
 $('#chBar').style.width=p*100+'%';$('#chYear').textContent=CH[Math.round(p*(CH.length-1))][0];
}
/* universe: real bearing and distance from Kigali */
const K=[-1.9441,30.0619];
const CITIES=[['Nairobi',-1.2921,36.8219,14],['Kampala',0.3476,32.5825,9],['Lagos',6.5244,3.3792,11],['Accra',5.6037,-0.1870,6],['Johannesburg',-26.2041,28.0473,7],['Dubai',25.2048,55.2708,4],['Lisbon',38.7223,-9.1393,5],['London',51.5072,-0.1276,8]];
const rad=d=>d*Math.PI/180;
const dist=(a,b)=>{const R=6371,dl=rad(b[0]-a[0]),dn=rad(b[1]-a[1]),x=Math.sin(dl/2)**2+Math.cos(rad(a[0]))*Math.cos(rad(b[0]))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
const bear=(a,b)=>{const y=Math.sin(rad(b[1]-a[1]))*Math.cos(rad(b[0])),x=Math.cos(rad(a[0]))*Math.sin(rad(b[0]))-Math.sin(rad(a[0]))*Math.cos(rad(b[0]))*Math.cos(rad(b[1]-a[1]));return Math.atan2(y,x)};
const sc3=km=>Math.sqrt(km)*3.2;
const cities=CITIES.map(c=>{const km=dist(K,[c[1],c[2]]),b=bear(K,[c[1],c[2]]),r=sc3(km);return {n:c[0],km:Math.round(km/10)*10,f:c[3],x:r*Math.sin(b),y:-r*Math.cos(b)}});
const usvg=$('#usvg');const LBL={Lagos:14,Accra:-10,London:-6,Lisbon:8};
usvg.innerHTML=`<defs><radialGradient id="kglG" cx="35%" cy="30%"><stop offset="0" stop-color="#ffc2a8"/><stop offset=".5" stop-color="#ff4b1f"/><stop offset="1" stop-color="#a52807"/></radialGradient></defs>`+
 [1000,3000,6000].map(km=>`<circle class="ring" r="${sc3(km)}"/><text class="rl" x="4" y="${-sc3(km)-6}">${km.toLocaleString('en-US')} km</text>`).join('')+
 cities.map(c=>{const L=Math.hypot(c.x,c.y);return `<line class="ln" x1="0" y1="0" x2="${c.x.toFixed(1)}" y2="${c.y.toFixed(1)}" style="--len:${L.toFixed(0)}"/>`}).join('')+
 `<circle class="kgl" r="26"/><text x="0" y="48" text-anchor="middle" style="fill:#fff;font:800 14px var(--disp);letter-spacing:.04em">KIGALI</text>`+
 cities.map((c,i)=>`<g class="city" data-c="${i}" tabindex="0" role="button" aria-label="${c.n}, about ${c.km.toLocaleString('en-US')} km from Kigali, ${c.f} founders"><circle class="p" cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="6" style="animation-delay:${i*.3}s"/><circle class="b" cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${5+c.f/2.2}"/><text x="${(c.x+(c.x<0?-12:12)).toFixed(1)}" y="${(c.y+4+(LBL[c.n]||0)).toFixed(1)}" text-anchor="${c.x<0?'end':'start'}">${c.n}</text></g>`).join('');
$('#ulist').innerHTML=cities.map((c,i)=>`<li><button type="button" data-c="${i}">${c.n}<span>≈${c.km.toLocaleString('en-US')} km · ${c.f}</span></button></li>`).join('');
const umap=$('#umap'),utip=$('#utip');
const showCity=i=>{$$('.city').forEach(g=>g.classList.toggle('on',+g.dataset.c===i));$$('#ulist button').forEach(b=>b.classList.toggle('on',+b.dataset.c===i));if(i<0){utip.hidden=true;return}const c=cities[i],w=umap.clientWidth/600;utip.hidden=false;utip.innerHTML='';const b=document.createElement('b');b.textContent=c.n;utip.append(b,`≈${c.km.toLocaleString('en-US')} km from Kigali · ${c.f} founders`);utip.style.left=(c.x+300)*w+'px';utip.style.top=(c.y+300)*w+'px'};
umap.addEventListener('pointerover',e=>{const g=e.target.closest('.city');if(g)showCity(+g.dataset.c)});
umap.addEventListener('pointerleave',()=>showCity(-1));
umap.addEventListener('focusin',e=>{const g=e.target.closest('.city');if(g)showCity(+g.dataset.c)});
$('#ulist').addEventListener('pointerover',e=>{const b=e.target.closest('button');if(b)showCity(+b.dataset.c)});
$('#ulist').addEventListener('click',e=>{const b=e.target.closest('button');if(b)showCity(+b.dataset.c)});
$('#ulist').addEventListener('pointerleave',()=>showCity(-1));
new IntersectionObserver(es=>{if(es[0].isIntersecting)umap.classList.add('in')},{threshold:.3}).observe(umap);
/* a day at the studio, in Kigali time */
const DAY=[['08:30','Coffee and stand-up'],['09:00','Deep work: design and code'],['12:30','Lunch at the corner café'],['14:00','Founder calls and reviews'],['16:00','User tests (Fridays)'],['17:30','Ship it, then home']];
$('#sched').innerHTML=DAY.map(d=>`<li><b>${d[0]}</b><span>${d[1]}</span></li>`).join('');
const toM=s=>{const[h,m]=s.split(':');return +h*60+ +m};
function dayTick(){
 let hh=12,mm=0;try{const f=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Africa/Kigali'}).format(new Date()).split(':');hh=+f[0];mm=+f[1]}catch(e){}
 const now=hh*60+mm;let cur=-1;DAY.forEach((d,i)=>{if(now>=toM(d[0]))cur=i});if(now>=toM('18:30'))cur=-1;
 $$('#sched li').forEach((li,i)=>li.classList.toggle('on',i===cur));
 $('#dayStatus').textContent=cur>=0?DAY[cur][1]:(now<toM('08:30')?'Not in yet. Stand-up at 08:30':'Offline for the night. Back at 08:30');
 const p=clamp((now-360)/720,0,1),ang=Math.PI*(1-p),x=300+260*Math.cos(ang),y=290-260*Math.sin(ang);
 const s=$('#arcSun');s.setAttribute('cx',x.toFixed(1));s.setAttribute('cy',y.toFixed(1));s.style.opacity=now<360||now>1080?.35:1;
 $('#arcDone').style.strokeDashoffset=1-p;
}
dayTick();setInterval(dayTick,30000);
function aboutLoop(t){riseFrame(t);chFrame();requestAnimationFrame(aboutLoop)}
requestAnimationFrame(aboutLoop);
'''
