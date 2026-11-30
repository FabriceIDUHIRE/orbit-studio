# page bodies, css and js for inner pages
WORK_BODY = r'''
<header class="phero work-hero">
 <div class="wrap">
  <div class="wh-top">
   <div>
    <div class="crumb"><a href="index.html">Home</a><span>/</span><span>Work</span></div>
    <h1 class="d"><span><b>Work that</b></span><span><b>left the</b></span><span><b>ground</b></span></h1>
   </div>
   <div class="fan" id="fan" aria-hidden="true"></div>
  </div>
  <div class="wh-row">
   <p class="lead">Eight launches across fintech, health, climate and commerce. Hover a card to tilt it, click to open the full story.</p>
   <div class="filters" role="group" aria-label="Filter launches">
    <button type="button" class="fbtn" aria-pressed="true" data-f="all">All <sup>8</sup></button>
    <button type="button" class="fbtn" aria-pressed="false" data-f="brand">Brand</button>
    <button type="button" class="fbtn" aria-pressed="false" data-f="product">Product</button>
    <button type="button" class="fbtn" aria-pressed="false" data-f="web">Web</button>
   </div>
  </div>
 </div>
</header>
<section class="wrap wgrid" id="wgrid" aria-label="Launches"></section>
<section class="band dark wstats">
 <div class="wrap">
  <span class="label">Across every launch</span>
  <div class="wsrow">
   <div data-rv><b class="d" data-count="410" data-prefix="$" data-suffix="M">$0M</b><p>raised by founders after launching with us</p></div>
   <div data-rv="2"><b class="d" data-count="2.6" data-dec="1" data-suffix="M">0M</b><p>people using products we designed</p></div>
   <div data-rv="3"><b class="d" data-count="11">0</b><p>countries, from Kigali to Lisbon</p></div>
  </div>
 </div>
</section>
'''
WORK_CSS = r'''
.work-hero h1{max-width:none;font-size:clamp(38px,7.2vw,140px)}
.work-hero h1 span:first-child b{white-space:nowrap}
.wh-row{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;margin-top:32px}
.wh-row .lead{margin:0;max-width:44ch}
.filters{display:flex;gap:8px;flex-wrap:wrap;padding:8px;border-radius:var(--r-pill);background:var(--card);border:1px solid var(--line)}
.fbtn{min-height:44px;padding:0 20px;border-radius:var(--r-pill);border:0;background:transparent;font:600 15px var(--text);color:var(--ink);cursor:pointer;transition:background .3s,color .3s}
.fbtn sup{font-size:11px;color:var(--or)}
.fbtn[aria-pressed=true]{background:var(--ink);color:#fff}
.wh-top{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:clamp(16px,3vw,48px);align-items:center}
.fan{position:relative;width:100%;max-width:440px;aspect-ratio:440/340;justify-self:end;pointer-events:none}
.fan .wc{position:absolute;left:50%;top:50%;width:62%;margin-left:-31%;margin-top:-20.7%;transition:transform .8s cubic-bezier(.2,.8,.2,1);pointer-events:none}
@media(max-width:520px){.wh-top{grid-template-columns:minmax(0,1fr)}.fan{justify-self:center;width:86%;margin-top:8px}}
.wgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(20px,3vw,40px) clamp(16px,2vw,32px);padding-bottom:clamp(64px,9vw,120px)}
.wcell{perspective:1200px}
.wcell:nth-child(4n+2),.wcell:nth-child(4n+3){}
.tilt{transition:transform .5s cubic-bezier(.2,.8,.2,1);transform-style:preserve-3d;will-change:transform}
.wcell .wc{position:relative;width:100%}
.wyr{margin:12px 0 0;font-size:14px;color:var(--mute);font-variant-numeric:tabular-nums}
.wmeta{display:flex;justify-content:space-between;align-items:start;gap:16px;margin-top:16px}
.wmeta h2{font-size:clamp(22px,2.2vw,30px);margin:0}
.wmeta p{color:var(--mute);font-size:15px;margin-top:4px}
.wmeta .tg{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
.wmeta .tg span{font-size:13px;padding:4px 12px;border-radius:var(--r-pill);border:1px solid var(--line);background:var(--card)}
.wcell.out{display:none}
@media(max-width:760px){.wgrid{grid-template-columns:minmax(0,1fr)}}
.wsrow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:40px}
.wsrow div{border-top:1px solid #333;padding-top:24px}
.wsrow div{min-width:0}
.wsrow b{font-size:clamp(48px,6.4vw,104px);line-height:.85;display:block;white-space:nowrap}
.wsrow p{color:#c4c4be;margin-top:16px;max-width:26ch}
@media(max-width:760px){.wsrow{grid-template-columns:minmax(0,1fr)}}
'''
WORK_JS = r'''
const tagsOf=p=>{const s=p.serv.toLowerCase(),t=[];if(s.includes('brand'))t.push('brand');if(/app|product|system/.test(s))t.push('product');if(/site|store/.test(s))t.push('web');return t};
$('#wgrid').innerHTML=P.map((p,i)=>`<article class="wcell" data-tags="${tagsOf(p).join(' ')}" style="view-transition-name:w${i}" data-rv="${i%2?2:1}"><div class="tilt">${cardHTML(p,i,'')}</div><p class="wyr">${p.y}</p></article>`).join('');
$$('#wgrid [data-rv]').forEach(el=>rio.observe(el));
$$('.fbtn').forEach(b=>b.addEventListener('click',()=>{
 const f=b.dataset.f;
 const run=()=>{$$('.fbtn').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$$('.wcell').forEach(c=>c.classList.toggle('out',f!=='all'&&!c.dataset.tags.split(' ').includes(f)))};
 if(document.startViewTransition&&!reduce)document.startViewTransition(run);else run();
}));
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduce){
 $('#wgrid').addEventListener('pointermove',e=>{const c=e.target.closest('.wcell');if(!c)return;const t=c.querySelector('.tilt'),r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`rotateY(${x*12}deg) rotateX(${-y*10}deg) translateZ(10px)`});
 $('#wgrid').addEventListener('pointerout',e=>{const c=e.target.closest('.wcell');if(c&&!c.contains(e.relatedTarget))c.querySelector('.tilt').style.transform=''});
}
const fan=$('#fan');
fan.innerHTML=[3,1,6,0].map(i=>cardHTML(P[i],i,'','tabindex="-1" aria-hidden="true"').replace('data-i','data-x')).join('');
const fcards=[...fan.children],base=[-18,-6,6,18];
let fx=0,ftx=0;
addEventListener('pointermove',e=>{ftx=e.clientX/innerWidth-.5});
(function fanLoop(){fx+=(ftx-fx)*.06;const k=fan.clientWidth/440;fcards.forEach((c,i)=>{const a=base[i]+fx*14*(i-1.5);c.style.transform=`rotate(${a}deg) translate(${((i-1.5)*46+fx*30)*k}px,${Math.abs(i-1.5)*14*k}px)`});if(!reduce)requestAnimationFrame(fanLoop)})();
'''

STUDIO_BODY = r'''
<header class="phero studio-hero">
 <div class="wrap sh-grid">
  <div>
   <div class="crumb"><a href="index.html">Home</a><span>/</span><span>Studio</span></div>
   <h1 class="d"><span><b>Seven people.</b></span><span><b>One crew.</b></span></h1>
   <p class="lead">We only work with founders between seed and Series B, and the people who pitch the work are the people who do it. Hover the planets to meet us.</p>
   <div class="ctas"><a class="btn or" href="contact.html">Work with us</a><a class="btn ghost" href="about.html">Read our story</a></div>
  </div>
  <div class="crew big"></div>
 </div>
</header>
<section class="band" id="crew-grid">
 <div class="wrap">
  <div class="sec-head"><div><span class="label">The crew</span><h2 class="d">Who you'll actually work with</h2></div><p class="lead">Tap or hover a card to flip it.</p></div>
  <div class="team" id="team"></div>
 </div>
</section>
<section class="band hiring">
 <div class="wrap">
  <div class="hire" data-rv>
   <div><span class="label">Hiring</span><h2 class="d">We're looking for a motion designer</h2><p class="lead">Full-time, Kigali or remote within two hours of Kigali time. You'll own the films and micro-interactions on every launch.</p></div>
   <a class="btn or" href="contact.html">Apply with your reel</a>
  </div>
 </div>
</section>
'''
STUDIO_CSS = r'''
.sh-grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:40px;align-items:center}
.studio-hero .lead{margin-top:24px}
.ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
.crew.big{width:min(100%,560px)}
@media(max-width:900px){.sh-grid{grid-template-columns:minmax(0,1fr)}}
.sec-head{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;margin-bottom:var(--head-gap)}
.sec-head .lead{margin:0}
.stack{list-style:none;margin:48px 0 0;padding:0;display:grid;gap:24px}
.sc{position:sticky;top:110px;min-height:min(62vh,520px);border-radius:var(--r-2xl);padding:clamp(32px,5vw,64px);display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:32px;align-items:center;box-shadow:0 -20px 50px -30px rgba(0,0,0,.35)}
.sc h3{font-size:clamp(36px,6vw,88px);margin:0 0 20px;line-height:.9}
.sc p{font-size:clamp(17px,1.6vw,21px);max-width:40ch}
.sc svg{width:100%;max-width:280px;justify-self:center}
.s1{background:#fff;border:1px solid var(--line)}
.s1 p{color:var(--mute)}
.s2{top:134px;background:var(--ink);color:#fff}
.s2 p{color:#c9c9c3}
.s3{top:158px;background:var(--or)}
@media(max-width:700px){.sc{grid-template-columns:minmax(0,1fr)}.sc svg{max-width:150px;grid-row:1}}
.team{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.mem{perspective:1000px;aspect-ratio:3/4;background:none;border:0;padding:0;cursor:pointer;font:inherit;text-align:left;color:inherit}
.mem .in2{position:relative;width:100%;height:100%;transition:transform .8s cubic-bezier(.2,.8,.2,1);transform-style:preserve-3d}
.mem:hover .in2,.mem:focus-visible .in2,.mem.flip .in2{transform:rotateY(180deg)}
.face,.back{position:absolute;inset:0;border-radius:var(--r-xl);backface-visibility:hidden;-webkit-backface-visibility:hidden;padding:20px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
.face{background:var(--card);border:1px solid var(--line)}
.face .avw{width:62%;aspect-ratio:1;align-self:center;margin-top:10%;--ri:38% -18%;--rw:2px;--rc:var(--ink);--rr:-18deg;--rbo:.5}
.face .avw>.rf{box-shadow:0 0 0 1.5px rgba(255,255,255,.85),inset 0 0 0 1.5px rgba(255,255,255,.85)}
.face .av{position:relative;z-index:1;width:100%;height:100%;border-radius:50%;display:grid;place-items:center;font:800 clamp(28px,3.6vw,48px) var(--disp);font-stretch:125%}
.face b{font:800 20px var(--disp);font-stretch:120%;text-transform:uppercase;display:block}
.face span{color:var(--mute);font-size:14px}
.back{transform:rotateY(180deg);background:var(--ink);color:#fff}
.back small{color:var(--or);font-weight:600;font-size:13px}
.back p{font-size:17px;line-height:1.4}
.back span{font-size:13px;color:#a9a9a2}
.mem.join .face{background:var(--or);border-color:var(--or);justify-content:center;align-items:center;text-align:center}
.mem.join .face b{font-size:26px}
@media(max-width:960px){.team{grid-template-columns:repeat(2,minmax(0,1fr))}}
.tl-ctl{display:flex;gap:8px}
.ibtn{width:48px;height:48px;padding:0;border-radius:50%;border:1.5px solid var(--ink);background:transparent;display:grid;place-items:center;cursor:pointer;color:var(--ink)}
.ibtn.light{border-color:#fff;color:#fff}
.ibtn.light:hover{background:#fff;color:var(--ink)}
.ibtn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tl{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding:8px max(4vw,16px) 24px;scrollbar-width:thin;scroll-padding-left:max(4vw,16px)}
.tli{flex:0 0 min(78vw,340px);scroll-snap-align:start;border-radius:var(--r-xl);border:1px solid #2c2c2c;padding:24px;min-height:300px;display:flex;flex-direction:column;gap:16px;position:relative;overflow:hidden}
.tli b{font-size:clamp(56px,6vw,84px);line-height:.85;color:var(--or)}
.tli h3{margin:auto 0 0;font-size:22px;font-family:var(--disp);font-stretch:115%;text-transform:uppercase}
.tli p{color:#bdbdb6;font-size:15px}
.tli:last-child{background:var(--or);color:var(--ink);border-color:var(--or)}
.tli:last-child b{color:var(--ink)}.tli:last-child p{color:#3a1407}
.hire{display:flex;justify-content:space-between;align-items:end;gap:32px;flex-wrap:wrap;border-radius:var(--r-2xl);padding:clamp(32px,5vw,64px);background:var(--card);border:1px solid var(--line)}
.hire .lead{max-width:50ch}
'''
STUDIO_JS = r'''
const notes=[['Moise K.','Founder, strategy','Currently obsessed with','one-sentence positioning statements','12 years, ex-agency'],['Ama M.','Brand lead','Currently obsessed with','hand-drawn wordmarks','Type nerd'],['Nadia U.','Engineering','Currently obsessed with','sub-second page loads','Next.js, Webflow'],['Tobi O.','Motion & 3D','Currently obsessed with','springs that feel physical','Blender, Rive'],['Jean K.','Product design','Currently obsessed with','onboarding under 60 seconds','Ex-fintech'],['Liza I.','Research','Currently obsessed with','talking to users on Fridays','40+ interviews a month'],['Eric H.','Web','Currently obsessed with','scroll-driven storytelling','GSAP, Three.js']];
$('#team').innerHTML=CREW.map((c,i)=>`<button class="mem" type="button" data-rv="${i%4+1}" aria-label="${notes[i][0]}, ${notes[i][1]}"><div class="in2"><div class="face"><div class="avw orb"><s class="rb"></s><div class="av" style="background:${c[3]};color:${c[4]};${c[3]==='#ffffff'?'border:1px solid rgba(12,12,12,.15)':''}">${PROFILE}</div><s class="rf"></s></div><div><b>${notes[i][0]}</b><span>${notes[i][1]}</span></div></div><div class="back"><small>${notes[i][2]}</small><p>${notes[i][3]}</p><span>${notes[i][4]}</span></div></div></button>`).join('')+`<a class="mem join" href="contact.html" data-rv="4"><div class="in2"><div class="face"><b class="d">Seat 8 is open</b><span style="color:#3a1407">Join the crew →</span></div><div class="back"><small>We're hiring</small><p>Motion designer, full-time</p><span>Kigali or remote</span></div></div></a>`;
$$('#team [data-rv]').forEach(el=>rio.observe(el));
$$('.mem').forEach(m=>m.addEventListener('click',e=>{if(m.tagName==='BUTTON')m.classList.toggle('flip')}));
'''

SERVICES_BODY = r'''
<header class="phero svc-hero">
 <div class="wrap">
  <div class="crumb"><a href="index.html">Home</a><span>/</span><span>Services</span></div>
  <h1 class="d"><span><b>Everything</b></span><span><b>a launch needs</b></span></h1>
  <div class="rot-row"><p class="rot" aria-live="off">We design <span class="rw" id="rw"><b>brands</b></span></p><p class="lead">Six services, one crew. Take one, or let us run the whole launch from naming to the live site.</p></div>
 </div>
</header>
<section class="wrap sdet" id="sdet">
 <nav class="snav" aria-label="Services"><ol id="snav"></ol></nav>
 <div class="spanels" id="spanels"></div>
</section>
<section class="band dark" id="plans">
 <div class="wrap">
  <div class="sec-head"><div><span class="label">Ways to work with us</span><h2 class="d">Pick your launch window</h2></div><p class="lead">Fixed scope, fixed price, fixed date. Prices are starting points in USD.</p></div>
  <div class="plans">
   <article class="plan" data-rv><h3 class="d">Brand kickstart</h3><p class="pr"><span>from</span> <b class="d">$8k</b></p><p class="du">3 weeks</p><ul><li>Naming or name check</li><li>Logo and visual identity</li><li>Brand guidelines</li><li>Launch social kit</li></ul><a class="btn ghost light" href="contact.html">Start a kickstart</a></article>
   <article class="plan hot" data-rv="2"><span class="badge2">Most chosen</span><h3 class="d">Launch sprint</h3><p class="pr"><span>from</span> <b class="d">$18k</b></p><p class="du">6 weeks</p><ul><li>Everything in Brand kickstart</li><li>Marketing website, built and live</li><li>Core product screens</li><li>30 days of tuning after launch</li></ul><a class="btn" href="contact.html">Book a sprint</a></article>
   <article class="plan" data-rv="3"><h3 class="d">Product partner</h3><p class="pr"><span>from</span> <b class="d">$9k</b><span>/mo</span></p><p class="du">3 month minimum</p><ul><li>Dedicated designer and engineer</li><li>Weekly releases</li><li>Design system upkeep</li><li>Monthly research sessions</li></ul><a class="btn ghost light" href="contact.html">Talk partnership</a></article>
  </div>
 </div>
</section>
<section class="band" id="faq">
 <div class="wrap faq-grid">
  <div><span class="label">Questions</span><h2 class="d">Before you ask</h2><p class="lead">Anything else, write to us and a real person answers within a working day.</p></div>
  <div class="faq" id="faqList"></div>
 </div>
</section>
'''
SERVICES_CSS = r'''
.svc-hero h1{max-width:none}
.rot-row{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;margin-top:32px}
.rot{font:600 clamp(26px,3.2vw,44px)/1.1 var(--disp);font-stretch:112%;margin:0;display:flex;gap:.3em;align-items:baseline;flex-wrap:wrap}
.rw{display:inline-block;position:relative;height:1.15em;overflow:hidden;vertical-align:bottom;background:var(--or);border-radius:var(--r-md);padding:0 .3em;min-width:5.4em}
.rw b{display:block;font-weight:800;transition:transform .5s cubic-bezier(.7,0,.2,1),opacity .5s}
.rot-row .lead{margin:0;max-width:40ch}
.sdet{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);gap:clamp(24px,5vw,80px);padding-block:clamp(40px,6vw,80px) clamp(64px,9vw,120px)}
.snav{position:sticky;top:110px;align-self:start}
.snav ol{list-style:none;margin:0;padding:0;display:grid;gap:4px;border-left:1px solid var(--line)}
.snav a{display:flex;align-items:center;gap:12px;padding:12px 20px;text-decoration:none;font:800 clamp(18px,1.6vw,22px) var(--disp);font-stretch:118%;text-transform:uppercase;color:#9d9d97;position:relative;transition:color .3s}
.snav a::before{content:"";position:absolute;left:-1px;top:0;bottom:0;width:3px;background:var(--or);transform:scaleY(0);transition:transform .35s}
.snav a.on{color:var(--ink)}
.snav a.on::before{transform:scaleY(1)}
.spanels{display:grid;gap:clamp(64px,10vw,160px)}
.spanel{scroll-margin-top:110px}
.spanel .pv{position:relative;height:clamp(240px,30vw,360px);border-radius:var(--r-2xl);background:var(--card);border:1px solid var(--line);overflow:hidden}
.spanel .pv .vis{transform:scale(1.4);transform-origin:50% 45%}
.spanel h2{font-size:clamp(36px,5vw,72px);margin:32px 0 16px}
.spanel>p{font-size:clamp(17px,1.5vw,20px);color:var(--mute);max-width:52ch}
.spanel .chips{margin-top:20px}
.spanel .chips span{border-color:var(--line);color:var(--ink);background:var(--card)}
.sfacts{display:flex;gap:24px;flex-wrap:wrap;margin-top:24px;padding-top:20px;border-top:1px solid var(--line);font-size:15px}
.sfacts b{display:block;font:800 22px var(--disp);font-stretch:115%}
.sfacts span{color:var(--mute)}
@media(max-width:860px){.snav li{flex:none}.sdet{grid-template-columns:minmax(0,1fr)}.snav{position:sticky;top:76px;z-index:5;background:var(--bg);margin-inline:-16px;padding:8px 16px}.snav ol{display:flex;overflow-x:auto;border-left:0;gap:8px}.snav a{white-space:nowrap;font-size:14px;padding:12px 16px;border-radius:var(--r-pill);border:1px solid var(--line)}.snav a::before{display:none}.snav a.on{background:var(--ink);color:#fff}}
.plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:stretch;margin-top:clamp(40px,5vw,64px)}
.plan{position:relative;border-radius:var(--r-2xl);border:1px solid #2c2c2c;padding:32px;display:flex;flex-direction:column;gap:12px}
.plan h3{font-size:clamp(20px,1.9vw,26px);margin:0;padding-right:4px}
.pr{margin:8px 0 0;display:flex;align-items:baseline;gap:8px;color:#bdbdb6}
.pr b{font-size:clamp(52px,6vw,80px);line-height:.9;color:#fff}
.du{color:#bdbdb6;margin:0}
.plan ul{list-style:none;margin:12px 0 24px;padding:0;display:grid;gap:12px;color:#e4e4de}
.plan li{display:flex;gap:12px;align-items:flex-start}
.plan li::before{content:"";flex:none;width:18px;height:18px;margin-top:4px;border-radius:50%;background:var(--or) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 12l4 4 8-8' fill='none' stroke='%230c0c0c' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E") center/12px no-repeat}
.plan .btn{margin-top:auto;align-self:flex-start}
.btn.ghost.light{color:#fff;border-color:#fff}
.btn.ghost.light:hover{background:#fff;color:var(--ink)}
.plan.hot{background:var(--or);border-color:var(--or);color:var(--ink);transform:translateY(-16px)}
.plan.hot .pr,.plan.hot .du,.plan.hot ul{color:#3a1407}
.plan.hot .pr b{color:var(--ink)}
.plan.hot li::before{background-color:var(--ink);background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 12l4 4 8-8' fill='none' stroke='%23ff4b1f' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")}
.badge2{position:absolute;top:-14px;right:24px;box-shadow:0 0 0 4px var(--ink);font-size:13px;font-weight:600;padding:4px 12px;border-radius:var(--r-pill);background:var(--ink);color:#fff}
@media(max-width:900px){.plans{grid-template-columns:minmax(0,1fr)}.plan.hot{transform:none}}
.faq-grid{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(24px,5vw,80px)}
.faq details{border-top:1px solid var(--line)}
.faq details:last-child{border-bottom:1px solid var(--line)}
.faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:24px 0;font:800 clamp(18px,1.8vw,24px) var(--disp);font-stretch:112%;text-transform:uppercase}
.faq summary::-webkit-details-marker{display:none}
.faq summary i{flex:none;width:40px;height:40px;border-radius:50%;border:1.5px solid var(--ink);display:grid;place-items:center;font-style:normal;transition:transform .35s,background .3s,color .3s}
.faq details[open] summary i{transform:rotate(45deg);background:var(--ink);color:#fff}
.faq details p{margin:0 0 24px;color:var(--mute);font-size:17px;max-width:56ch}
@media(max-width:860px){.faq-grid{grid-template-columns:minmax(0,1fr)}}
'''
SERVICES_JS = r'''
const FACTS=[['3 weeks','typical timeline'],['6–10 weeks','typical timeline'],['4–6 weeks','typical timeline'],['4 weeks','first release'],['2–5 weeks','per film'],['2 weeks','deck to demo day']];
const sid=i=>'s-'+SV[i][0].toLowerCase().replace(/[^a-z]+/g,'-').replace(/-$/,'');
$('#snav').innerHTML=SV.map((s,i)=>`<li><a href="#${sid(i)}" data-s="${i}">${s[0]}</a></li>`).join('');
$('#spanels').innerHTML=SV.map((s,i)=>`<article class="spanel" id="${sid(i)}" data-s="${i}"><div class="pv" aria-hidden="true">${ORB.visHTML(i,false)}</div><h2 class="d">${s[0]}</h2><p>${s[2]}</p><div class="chips">${s[3].map(c=>`<span>${c}</span>`).join('')}</div><div class="sfacts"><div><b>${FACTS[i][0]}</b><span>${FACTS[i][1]}</span></div><div><b>${s[1]}</b><span>tools and outputs</span></div></div></article>`).join('');
$$('#snav a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();$('#'+a.getAttribute('href').slice(1)).scrollIntoView({behavior:reduce?'auto':'smooth'})}));
const navLinks=$$('#snav a');
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){navLinks.forEach(a=>a.classList.toggle('on',a.dataset.s===e.target.dataset.s));const on=navLinks[+e.target.dataset.s];if(innerWidth<860)on.scrollIntoView({block:'nearest',inline:'center'})}}),{rootMargin:'-45% 0px -50% 0px'});
$$('.spanel').forEach(p=>sio.observe(p));
const words=['brands','products','websites','systems','films','decks'];let wi=0;const rw=$('#rw');
if(!reduce)setInterval(()=>{const b=rw.firstElementChild;b.style.transform='translateY(-110%)';b.style.opacity=0;setTimeout(()=>{wi=(wi+1)%words.length;b.style.transition='none';b.textContent=words[wi];b.style.transform='translateY(110%)';b.offsetWidth;b.style.transition='';b.style.transform='';b.style.opacity=1},500)},2200);
const FAQ=[['Do you work with pre-seed teams?','Sometimes. If you have funding for at least the Brand kickstart and a clear first customer, we are happy to talk.'],['Can you work with our in-house engineers?','Yes. We hand over Figma files with a design system and can pair with your team on the build, or build it ourselves.'],['What happens after launch?','Every sprint includes 30 days of tuning. After that, many teams move to the Product partner plan.'],['Do you work outside Rwanda?','Most of our founders are in East and West Africa and Europe. We work remotely and keep two hours of overlap with your time zone.'],['How fast can we start?','We usually book two to four weeks ahead. Send a brief and we will give you the next open launch window.']];
$('#faqList').innerHTML=FAQ.map(f=>`<details><summary>${f[0]}<i aria-hidden="true">+</i></summary><p>${f[1]}</p></details>`).join('');
'''

CONTACT_BODY = r'''
<header class="phero contact-hero">
 <div class="wrap ch-grid">
  <div class="ch-l">
   <div class="crumb"><a href="index.html">Home</a><span>/</span><span>Contact</span></div>
   <h1 class="d"><span><b>Let's launch</b></span><span><b>something</b></span></h1>
   <p class="lead">Three quick steps and we'll come back within one working day with a time to talk and our next open launch window.</p>
   <div class="infos">
    <div class="info dk"><span>Local time</span><b class="d" data-clock>--:--</b><em><i></i>We're online in Kigali</em></div>
    <div class="info mail"><span>Email</span><b>hello@orbit.studio</b><em>Replies within a working day</em></div>
    <div class="info or"><span>Studio</span><b>KG 7 Ave, Kigali</b><em>Coffee on us, book ahead</em></div>
   </div>
  </div>
  <div class="brief" id="brief">
   <div class="steps" aria-hidden="true"><i class="on"></i><b><u id="sbar"></u></b><i></i><b><u></u></b><i></i></div>
   <form id="bform" novalidate>
    <fieldset class="step on" data-step="0">
     <legend class="d">What do you need?</legend><p class="hintp">Pick as many as you like.</p>
     <div class="opts" data-multi="need"></div>
     <label class="other-in" id="otherWrap" for="bo" hidden><span>Tell us in a few words</span><input id="bo" maxlength="140" placeholder="e.g. a booking app for our clinic" autocomplete="off"></label>
    </fieldset>
    <fieldset class="step" data-step="1">
     <legend class="d">Budget and timing</legend>
     <p class="hintp">Rough is fine.</p>
     <div class="opts" data-single="budget"></div>
     <p class="hintp" style="margin-top:20px">When should it be live?</p>
     <div class="opts" data-single="when"></div>
    </fieldset>
    <fieldset class="step" data-step="2">
     <legend class="d">About you</legend>
     <div class="fields">
      <label for="bn">Your name<input id="bn" autocomplete="name" required></label>
      <label for="be">Work email<input id="be" type="email" autocomplete="email" required></label>
      <label for="bc">Company<input id="bc" autocomplete="organization"></label>
      <label for="bm">What are you building?<textarea id="bm" rows="3"></textarea></label>
     </div>
    </fieldset>
    <div class="done" id="done" hidden>
     <div class="rocket" aria-hidden="true"><span></span></div>
     <h2 class="d">Brief received</h2>
     <p id="sum"></p>
     <p class="hintp">This is a demo site, so nothing was actually sent.</p>
     <button type="button" class="btn ghost" id="again">Start another brief</button>
    </div>
    <p class="err" id="berr" role="alert"></p>
    <div class="bnav" id="bnav"><button type="button" class="btn ghost" id="bback" disabled>Back</button><button type="submit" class="btn or" id="bnext">Next</button></div>
   </form>
  </div>
 </div>
</header>
<section class="band dark nx" id="next">
 <div class="wrap">
  <div class="sec-head"><div><span class="label">After you hit send</span><h2 class="d">What happens next</h2></div><p class="lead">No sales funnel and no ghosting. Here is exactly how the next two weeks go.</p></div>
  <div class="nx-track" id="nxTrack" aria-hidden="true">
   <svg viewBox="0 0 1000 120" preserveAspectRatio="none"><path id="nxPath" class="nx-base" d="M0 70 C 170 10, 330 10, 500 60 S 830 120, 1000 50"/><path class="nx-fill" id="nxFill" d="M0 70 C 170 10, 330 10, 500 60 S 830 120, 1000 50"/></svg>
   <i class="nx-node"></i><i class="nx-node"></i><i class="nx-node"></i><i class="nx-node"></i>
   <span class="nx-dot" id="nxDot"></span>
  </div>
  <ol class="nx-steps" id="nxSteps">
   <li class="nx-step"><span class="nx-when">Within a working day</span><b class="d nx-n">01</b><h3 class="d">We reply</h3><p>A real person reads your brief and sends two or three times to talk. No auto-replies.</p></li>
   <li class="nx-step"><span class="nx-when">Day 2 to 3</span><b class="d nx-n">02</b><h3 class="d">A 30-minute call</h3><p>We ask about your users, your deadline and what launch day looks like. You get honest advice, even if we are not the right fit.</p></li>
   <li class="nx-step"><span class="nx-when">3 days after the call</span><b class="d nx-n">03</b><h3 class="d">A fixed proposal</h3><p>Scope, price and launch date on one page. No hourly billing and no surprises later.</p></li>
   <li class="nx-step"><span class="nx-when">Next open window</span><b class="d nx-n">04</b><h3 class="d">Kickoff</h3><p>We block the calendar, open a shared channel and start with two weeks of discovery.</p></li>
  </ol>
  <p class="nx-note">Not ready for a brief yet? <a href="mailto:hello@orbit.studio">Email hello@orbit.studio</a> and just say hi.</p>
 </div>
</section>
'''
CONTACT_CSS = r'''
.ch-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,5vw,80px);align-items:start}
.ch-l h1{font-size:clamp(42px,5.6vw,92px)}
.ch-l .lead{margin-top:24px}
.infos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:40px}
.info.mail{grid-column:1/-1;min-height:0;order:3}
.info{border-radius:var(--r-xl);padding:20px;background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column;gap:8px;min-height:140px}
.info span{font-size:13px;color:var(--mute)}
.info b{font-size:16px;font-weight:600;overflow-wrap:anywhere}
.info b.d{font-size:40px;font-weight:800}
.info em{font-style:normal;font-size:13px;color:var(--mute);margin-top:auto;display:flex;align-items:center;gap:8px}
.info em i{width:8px;height:8px;border-radius:50%;background:#3ad07a}
.info.dk{background:var(--ink);color:#fff;border-color:var(--ink)}
.info.dk span,.info.dk em{color:#bdbdb6}
.info.or{background:var(--or);border-color:var(--or)}
.info.or span,.info.or em{color:#3a1407}
@media(max-width:1000px){.ch-grid{grid-template-columns:minmax(0,1fr)}}
@media(max-width:560px){.infos{grid-template-columns:minmax(0,1fr)}.info{min-height:0}}
.brief{border-radius:var(--r-2xl);background:var(--ink);color:#fff;padding:clamp(24px,4vw,48px);position:relative;overflow:hidden;min-height:560px}
.brief::before{content:"";position:absolute;width:340px;height:340px;right:-140px;top:-140px;border-radius:50%;background:radial-gradient(circle at 34% 30%,#ffc2a8,#ff4b1f 45%,#8f2106)}
.steps{position:relative;display:flex;align-items:center;gap:8px;margin-bottom:32px;max-width:60%}
.steps i{flex:none;width:18px;height:18px;border-radius:50%;border:2px solid #555;transition:background .4s,border-color .4s}
.steps i.on{background:var(--or);border-color:var(--or)}
.steps b{flex:1;height:2px;background:#333;position:relative;overflow:hidden}
.steps b u{position:absolute;inset:0;background:var(--or);transform:scaleX(0);transform-origin:0 50%;transition:transform .5s}
.steps b u.on{transform:scaleX(1)}
fieldset{border:0;margin:0;padding:0;min-width:0}
.step{display:none;animation:stepIn .5s cubic-bezier(.2,.8,.2,1)}
.step.on{display:block}
@keyframes stepIn{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:none}}
legend{font-size:clamp(30px,3.4vw,46px);padding:0;margin-bottom:8px;position:relative}
.hintp{color:#a9a9a2;margin:0 0 16px;font-size:15px}
.opts{display:flex;flex-wrap:wrap;gap:8px}
.opt{min-height:48px;padding:0 20px;border-radius:var(--r-pill);border:1.5px solid #444;background:transparent;color:#fff;font:500 15px var(--text);cursor:pointer;display:inline-flex;align-items:center;gap:8px;transition:background .25s,border-color .25s,color .25s,transform .25s}
.opt:hover{border-color:#fff}
.opt[aria-pressed=true]{background:var(--or);border-color:var(--or);color:var(--ink);transform:translateY(-2px)}
.fields{display:grid;gap:12px;margin-top:8px}
.opt.other{border-style:dashed}
.opt.other::before{content:"+";font-size:18px;line-height:1;transition:transform .3s}
.opt.other[aria-pressed=true]{border-style:solid}
.opt.other[aria-pressed=true]::before{transform:rotate(45deg)}
.other-in{display:grid;gap:8px;margin-top:16px;font-size:14px;color:#d9d9d3;animation:otherIn .35s cubic-bezier(.2,.8,.2,1)}
.other-in[hidden]{display:none}
.other-in input{font:16px var(--text);color:#fff;background:#1a1a1a;border:1.5px solid #444;border-radius:var(--r-md);padding:16px 16px}
.other-in input:focus{border-color:var(--or);outline:none}
@keyframes otherIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
.fields label{display:grid;gap:8px;font-size:14px;color:#d9d9d3}
.fields input,.fields textarea{font:16px var(--text);color:#fff;background:#1a1a1a;border:1.5px solid #444;border-radius:var(--r-md);padding:16px 16px;resize:vertical}
.fields input:focus,.fields textarea:focus{border-color:var(--or);outline:none}
.err{min-height:22px;color:#ffb29a;font-size:14px;margin:16px 0 0}
.bnav{display:flex;justify-content:space-between;gap:12px;margin-top:8px}
.bnav .btn.ghost{color:#fff;border-color:#555}
.bnav .btn:disabled{opacity:.35;cursor:default;transform:none}
.done{text-align:left;animation:stepIn .6s cubic-bezier(.2,.8,.2,1)}
.done h2{font-size:clamp(36px,4vw,56px);margin:24px 0 12px}
.done #sum{color:#e4e4de;font-size:17px;margin-bottom:12px}
.done .btn.ghost{color:#fff;border-color:#555;margin-top:12px}
.rocket{width:120px;height:120px;border-radius:50%;border:1.5px dashed #555;position:relative;animation:spin 3s linear infinite}
.rocket span{position:absolute;left:50%;top:-10px;width:20px;height:20px;margin-left:-10px;border-radius:50%;background:var(--or);box-shadow:0 0 0 6px rgba(255,75,31,.25)}
.rocket::after{content:"";position:absolute;inset:34%;border-radius:50%;background:#fff}

/* what happens next */
.nx .sec-head{align-items:end}
.nx-track{position:relative;height:120px;margin-top:clamp(48px,6vw,80px)}
.nx-track svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.nx-base{fill:none;stroke:#fff;stroke-opacity:.18;stroke-width:2;stroke-dasharray:4 8;vector-effect:non-scaling-stroke}
.nx-fill{fill:none;stroke:var(--or);stroke-width:2.5}
.nx-node{position:absolute;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:#0c0c0c;border:2px solid #4a4a46;transition:border-color .4s,background .4s,transform .4s}
.nx-node.on{border-color:var(--or);background:var(--or);transform:scale(1.15)}
.nx-dot{position:absolute;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffc2a8,#ff4b1f 55%,#b02a08);box-shadow:0 0 0 8px rgba(255,75,31,.16),0 0 40px rgba(255,75,31,.55);left:0;top:58%}
.nx-steps{list-style:none;margin:32px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.nx-step{border:1px solid #2c2c2a;border-radius:var(--r-xl);padding:clamp(20px,2vw,32px);display:flex;flex-direction:column;gap:12px;min-height:280px;transition:border-color .5s,background .5s}
.nx-step.on{border-color:rgba(255,75,31,.55);background:rgba(255,75,31,.06)}
.nx-when{align-self:flex-start;font-size:13px;color:#b9b9b2;border:1px solid #3a3a38;border-radius:var(--r-pill);padding:4px 12px}
.nx-n{font-size:clamp(44px,4.4vw,68px);line-height:.9;color:#3a3a38;margin-top:16px;transition:color .5s}
.nx-step.on .nx-n{color:var(--or)}
.nx-step h3{font-size:clamp(20px,1.8vw,26px);margin:0;color:#fff}
.nx-step p{margin:0;color:#b9b9b2;font-size:15px;line-height:1.55}
.nx-note{margin:clamp(40px,4vw,56px) 0 0;color:#b9b9b2}
.nx-note a{color:#fff;border-bottom:1px solid var(--or);text-decoration:none}
.nx-note a:hover{color:var(--or)}
@media(max-width:860px){
 .nx-track{display:none}
 .nx-steps{grid-template-columns:minmax(0,1fr);gap:16px;position:relative;padding-left:32px;margin-top:40px}
 .nx-steps::before{content:"";position:absolute;left:9px;top:8px;bottom:8px;width:2px;background:#2c2c2a}
 .nx-steps::after{content:"";position:absolute;left:9px;top:8px;width:2px;height:calc((100% - 16px)*var(--p,0));background:var(--or)}
 .nx-step{min-height:0;position:relative}
 .nx-step::before{content:"";position:absolute;left:-31px;top:26px;width:12px;height:12px;border-radius:50%;background:#0c0c0c;border:2px solid #4a4a46;transition:border-color .4s,background .4s}
 .nx-step.on::before{border-color:var(--or);background:var(--or)}
 .nx-n{margin-top:4px}
}
'''
CONTACT_JS = r'''
const OPTS={need:['Brand identity','Product design','Website','Design system','Motion & 3D','Pitch deck','Other'],budget:['$8–15k','$15–30k','$30–60k','$60k+'],when:['ASAP','1–2 months','3+ months','Not sure']};
$$('.opts').forEach(o=>{const k=o.dataset.multi||o.dataset.single;o.innerHTML=OPTS[k].map(v=>`<button type="button" class="opt" aria-pressed="false">${v}</button>`).join('');o.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;if(o.dataset.single)o.querySelectorAll('.opt').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));else b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));$('#berr').textContent=''})});
/* "Other": open-ended option with its own short text box */
const otherBtn=[...$$('[data-multi="need"] .opt')].find(b=>b.textContent==='Other'),otherWrap=$('#otherWrap'),otherIn=$('#bo');
if(otherBtn){otherBtn.classList.add('other');otherBtn.addEventListener('click',()=>requestAnimationFrame(()=>{const on=otherBtn.getAttribute('aria-pressed')==='true';otherWrap.hidden=!on;if(on)otherIn.focus();else otherIn.value=''}))}
if(otherIn)otherIn.addEventListener('input',()=>{if(otherIn.value.trim())$('#berr').textContent=''});
const needList=()=>picked('need').map(v=>v==='Other'?(otherIn.value.trim()||'something else'):v);
const steps=$$('.step'),dots=$$('.steps i'),bars=$$('.steps b u');let st=0;
const picked=k=>[...document.querySelectorAll(`[data-${k==='need'?'multi':'single'}="${k}"] .opt[aria-pressed=true]`)].map(b=>b.textContent);
function show(n){st=n;steps.forEach((s,i)=>s.classList.toggle('on',i===n));dots.forEach((d,i)=>d.classList.toggle('on',i<=n));bars.forEach((b,i)=>b.classList.toggle('on',i<n));$('#bback').disabled=n===0;$('#bnext').textContent=n===2?'Send brief ↗':'Next';$('#berr').textContent='';const f=steps[n].querySelector('legend');if(f){f.tabIndex=-1;f.focus({preventScroll:true})}}
$('#bback').onclick=()=>show(Math.max(0,st-1));
$('#bform').addEventListener('submit',e=>{
 e.preventDefault();const err=$('#berr');
 if(st===0){if(!picked('need').length){err.textContent='Pick at least one thing you need.';return}if(picked('need').includes('Other')&&!otherIn.value.trim()){err.textContent='Tell us a little about what you need.';otherIn.focus();return}show(1);return}
 if(st===1){if(!picked('budget').length||!picked('when').length){err.textContent='Choose a budget and a timing.';return}show(2);return}
 const nm=$('#bn').value.trim(),em=$('#be').value.trim();
 if(!nm){err.textContent='Tell us your name.';$('#bn').focus();return}
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){err.textContent='Enter a valid work email.';$('#be').focus();return}
 steps.forEach(s=>s.classList.remove('on'));$('#bnav').hidden=true;err.textContent='';dots.forEach(d=>d.classList.add('on'));bars.forEach(b=>b.classList.add('on'));
 const sum=$('#sum');sum.textContent=`Thanks ${nm}. ${needList().join(', ')}, ${picked('budget')[0]}, live ${picked('when')[0].toLowerCase()}. We'd reply to ${em}.`;
 $('#done').hidden=false;
});
$('#again').onclick=()=>{$('#done').hidden=true;$('#bnav').hidden=false;$$('.opt').forEach(b=>b.setAttribute('aria-pressed','false'));$('#bform').reset();if(otherWrap)otherWrap.hidden=true;show(0)};

/* what happens next: a planet travels the orbit line as you scroll */
(()=>{const sec=$('#next');if(!sec)return;const track=$('#nxTrack'),path=$('#nxPath'),dot=$('#nxDot'),steps=$$('.nx-step'),nodes=$$('.nx-node'),list=$('#nxSteps');
 const VW=1000,VH=120,L=path.getTotalLength(),NX=[125,375,625,875],fill=$('#nxFill');fill.style.strokeDasharray=L+' '+L;
 const yAt=x=>{let lo=0,hi=L;for(let k=0;k<22;k++){const m=(lo+hi)/2;path.getPointAtLength(m).x<x?lo=m:hi=m}return path.getPointAtLength(lo)};
 nodes.forEach((n,i)=>{const p=yAt(NX[i]);n.style.left=p.x/VW*100+'%';n.style.top=p.y/VH*100+'%'});
 let raf=0;const tick=()=>{raf=0;const vh=innerHeight,desk=getComputedStyle(track).display!=='none';
  let t;if(reduce)t=1;else if(desk){const r=track.getBoundingClientRect();t=clamp((vh*.85-r.top)/(vh*.55),0,1)}else{const r=list.getBoundingClientRect();t=clamp((vh*.7-r.top)/r.height,0,1)}
  sec.style.setProperty('--p',t);
  if(desk){fill.style.strokeDashoffset=L*(1-t);const p=path.getPointAtLength(t*L);dot.style.left=p.x/VW*100+'%';dot.style.top=p.y/VH*100+'%';steps.forEach((s,i)=>{const on=p.x>=NX[i]-8;s.classList.toggle('on',on);nodes[i].classList.toggle('on',on)})}
  else steps.forEach((s,i)=>s.classList.toggle('on',t>=(i+.15)/steps.length))};
 const req=()=>{if(!raf)raf=requestAnimationFrame(tick)};addEventListener('scroll',req,{passive:true});addEventListener('resize',req);tick();
})();
'''
