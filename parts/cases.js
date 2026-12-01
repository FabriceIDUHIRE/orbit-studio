/* ---------- case studies: one layout per launch ---------- */
const STEPS=p=>[['Discover','Two weeks of founder interviews and user calls to find what was really getting in the way.'],['Direction','Three positioning routes, one chosen in a single workshop, written as a one-page brief.'],['Design','Weekly sprints across brand, product and site, tested with real users every Friday.'],['Deliver','Built, shipped and tuned for 30 days after launch with the '+p.n+' team.']];
const CMETA=p=>`<dl class="cmeta"><div><dt>Client</dt><dd>${p.client}</dd></div><div><dt>Services</dt><dd>${p.serv}</dd></div><div><dt>Timeline</dt><dd>${p.time}</dd></div><div><dt>Team</dt><dd>${p.team}</dd></div></dl>`;
const CHEAD=p=>`<p class="ckick">${p.sec} · ${p.y}</p><h2 class="d" id="cTitle">${p.n}</h2><p class="ctag">${p.tag}.</p>`;
const CNEXT=i=>`<button class="cnext" type="button" data-next><span>Next launch</span><b class="d">${P[(i+1)%N].n}&nbsp;→</b></button>`;
const sinePath=(y,a,per,len)=>{let d=`M0 ${y}`;for(let x=0;x<len;x+=per)d+=` q${per/4} ${-a} ${per/2} 0 t${per/2} 0`;return d};

const CASES=[
/* 1 Tuesday: the savings ring */
(p,i)=>{
 const mem=Array.from({length:10},(_,k)=>{const a=k/10*2*Math.PI-Math.PI/2,x=(200+160*Math.cos(a)).toFixed(1),y=(200+160*Math.sin(a)).toFixed(1);return `<g class="ko-m${k<7?' paid':''}" style="--d:${(.25+k*.09).toFixed(2)}s"><circle cx="${x}" cy="${y}" r="21"/><text x="${x}" y="${(+y+5).toFixed(1)}">${k+1}</text></g>`}).join('');
 const off=[22,38,4];
 return `<section class="ko-hero cin"><div class="ko-copy">${CHEAD(p)}</div>
  <div class="ko-ring" aria-hidden="true"><svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="160" class="ko-track"/><circle cx="200" cy="200" r="160" class="ko-fill" pathLength="100"/>${mem}<text x="200" y="192" class="ko-c1">WEEK 07</text><text x="200" y="222" class="ko-c2">Payout goes to member 7</text></svg></div></section>
 <div class="cin">${CMETA(p)}
  <section class="ko-weeks" data-cr><h3 class="d">Ten members.<br>Ten weeks.<br>One payout a week.</h3><div class="ko-coins" aria-hidden="true">${Array.from({length:10},(_,k)=>`<i style="--k:${k}"><b>${k+1}</b></i>`).join('')}</div></section>
  <section class="ko-two"><div data-cr><span class="ko-lab">The challenge</span><p>${p.ch}</p></div><div data-cr><span class="ko-lab">What we did</span><p>${p.ap}</p></div></section>
  <section class="ko-cut" data-cr><div><h3 class="d">11 → 4</h3><p>Onboarding screens, before and after the redesign.</p></div><div class="ko-scr" aria-hidden="true">${Array.from({length:11},(_,k)=>`<i class="${k<4?'keep':''}" style="--k:${k}"></i>`).join('')}</div></section>
  <section class="ko-gauges">${p.m.map((m,k)=>`<div data-cr><div class="gw"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="g0"/><circle cx="60" cy="60" r="52" class="g1" pathLength="100" style="--o:${off[k]}"/></svg><b class="d">${m[0]}</b></div><span>${m[1]}</span></div>`).join('')}</section>
  <section class="ko-steps">${STEPS(p).map((s,k)=>`<div data-cr><i>${k+1}</i><b class="d">${s[0]}</b><p>${s[1]}</p></div>`).join('')}</section>
  ${CNEXT(i)}</div>`},

/* 2 Secchi: the lake data dashboard */
(p,i)=>{
 const rd=['WATER 23.8°C','CLARITY 4.6 m','OXYGEN 6.9 mg/L','LEVEL 1,462.3 m','BUOYS 38 LIVE','RUBAVU · KARONGI · RUSIZI'];
 return `<section class="tp-hero"><svg class="tp-waves" viewBox="0 0 1200 320" preserveAspectRatio="none" aria-hidden="true">${[0,1,2,3,4,5].map(k=>`<path d="${sinePath(60+k*44,18+k*4,300,2400)}" style="--s:${9+k*3}s" class="${k===2?'hot':''}"/>`).join('')}</svg>
  <div class="cin tp-copy">${CHEAD(p)}</div>
  <div class="tp-tick" aria-hidden="true"><div>${[...rd,...rd].map(r=>`<span>${r}</span>`).join('')}</div></div></section>
 <div class="cin">${CMETA(p)}
  <section class="tp-dash" data-cr><aside><small>What officers ask</small><div class="on"><i>01</i>Can intake pump 2 run today?</div><div><i>02</i>Where is the algae spreading?</div><div><i>03</i>What changed this week?</div></aside>
   <div class="tp-main"><div class="tp-top"><b>Rubavu · Intake pump 2</b><span>Algae index, next 72 h</span></div>
    <svg viewBox="0 0 600 220" aria-hidden="true">${[40,90,140,190].map(y=>`<path d="M0 ${y}H600" class="gl"/>`).join('')}<path d="M0 70H600" class="flood"/><text x="596" y="62" class="fl">ALERT LINE</text>
     <path d="M0 150 C60 110 90 100 140 120 S230 190 280 150 S360 40 420 60 S520 170 600 120 V220 H0Z" class="area"/><path d="M0 150 C60 110 90 100 140 120 S230 190 280 150 S360 40 420 60 S520 170 600 120" class="line" pathLength="1"/><circle cx="403" cy="58" r="7" class="dot"/></svg>
    <div class="tp-chips"><span>Peak at 15:00</span><span class="hot">Above alert line for 2 h</span><span>Confidence 87%</span></div></div></section>
  <section class="tp-two"><div data-cr><small>// the challenge</small><p>${p.ch}</p></div><div data-cr><small>// what we did</small><p>${p.ap}</p></div></section>
  <section class="tp-read" data-cr><div class="tp-cmd"><i></i><i></i><i></i><span>secchi report --launch</span></div>${p.m.map(m=>`<div class="tp-row"><span>${m[1]}</span><em></em><b>${m[0]}</b></div>`).join('')}<div class="tp-row ok"><span>status</span><em></em><b>shipped ✓</b></div></section>
  <section class="tp-phase">${STEPS(p).map((s,k)=>`<div data-cr><small>Phase 0${k+1}</small><b class="d">${s[0]}</b><p>${s[1]}</p></div>`).join('')}</section>
  ${CNEXT(i)}</div>`},

/* 3 Gear Two: hills and range */
(p,i)=>{
 const prof='M0 250 L120 205 L210 225 L330 140 L430 170 L560 70 L660 115 L780 50 L900 120 L1020 90 L1200 150';
 const hills=[['Nyabugogo flat','+1%','1.2 km',94],['Kimironko climb','+7%','0.8 km',78],['Rebero ridge','+4%','2.1 km',63],['The last hill home','+9%','0.6 km',51]];
 return `<section class="ml-hero"><div class="cin ml-top"><div>${CHEAD(p)}</div></div>
  <div class="ml-prof" aria-hidden="true"><svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice"><path d="${prof} V300 H0Z" class="ml-area"/>${[1,2,3].map(k=>`<path d="${prof}" transform="translate(0 ${k*14})" class="ml-ln"/>`).join('')}<path id="mlp" d="${prof}" class="ml-main"/>
   ${[0,2,4,6,8].map((k,j)=>`<text x="${60+j*270}" y="292" class="ml-km">KM ${k}</text>`).join('')}<g data-along="#mlp" data-from=".05" data-to=".95"><circle r="16" class="ml-r1"/><circle r="7" class="ml-r2"/></g></svg></div></section>
 <div class="cin">${CMETA(p)}
  <section class="ml-hills"><h3 class="d" data-cr>Range,<br>hill by hill</h3><div class="ml-tab">${hills.map(h=>`<div class="ml-h" data-cr><b>${h[0]}</b><span class="g">${h[1]}</span><span>${h[2]}</span><div class="bat"><i style="--b:${h[3]}%"></i></div><em>${h[3]}%</em></div>`).join('')}</div></section>
  <section class="ml-two" data-cr><div><span>The challenge</span><p>${p.ch}</p></div><div><span>What we did</span><p>${p.ap}</p></div></section>
  <section class="ml-signs">${p.m.map((m,k)=>`<div class="ml-sign" data-cr><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${['M4 12h14M13 6l6 6-6 6','M12 20V5M6 11l6-6 6 6','M5 19L19 5M9 5h10v10'][k]}"/></svg><b class="d">${m[0]}</b><span>${m[1]}</span></div>`).join('')}</section>
  <section class="ml-route">${STEPS(p).map((s,k)=>`<div data-cr><em>KM ${k*2}</em><b class="d">${s[0]}</b><p>${s[1]}</p></div>`).join('')}</section>
  ${CNEXT(i)}</div>`},

/* 4 Callback: the whole story as a chat */
(p,i)=>{
 const L=(t,cls='')=>`<div class="hv-b l ${cls}" data-cr><span class="hv-av">${PROFILE}</span><p>${t}</p></div>`,R=t=>`<div class="hv-b r" data-cr><p>${t}</p></div>`,S=t=>`<div class="hv-sys" data-cr>${t}</div>`;
 return `<section class="hv-hero cin">${CHEAD(p)}
  <div class="hv-chat" aria-hidden="true"><div class="hv-head"><span class="hv-av">${PROFILE}</span><div><b>Nurse Claudine</b><small><i></i>Calls back in about 6 min</small></div></div>
   <div class="hv-msgs"><p class="r" style="--d:.3s">Hi, my daughter has had a fever since last night</p><p class="l" style="--d:1s">I'm here. How high is it right now?</p><p class="r" style="--d:1.7s">38.6°C. She's drinking water</p><p class="typing l" style="--d:2.4s"><i></i><i></i><i></i></p></div></div></section>
 <div class="cin">${CMETA(p)}
  <section class="hv-thread">
   ${S('Before Callback')}${L(p.ch)}${R('So what did you change?')}${L(p.ap)}
   ${S('How it went')}${STEPS(p).map(s=>L(`<b>${s[0]}.</b> ${s[1]}`)).join('')}
   ${S('After launch')}
  </section>
  <section class="hv-receipts">${p.m.map(m=>`<div data-cr><b class="d">${m[0]}</b><span>${m[1]}</span><small>Delivered ✓✓</small></div>`).join('')}</section>
  ${CNEXT(i)}</div>`},

/* 5 Early Rain: a field ledger */
(p,i)=>{
 const rows=[['Mukamana E.','Maize','2.5','$310','Mar 14'],['Habimana J.','Beans','1.0','$120','Feb 02'],['Uwase C.','Coffee','3.2','$540','May 20'],['Niyonzima P.','Sorghum','1.8','$190','Mar 30'],['Ingabire D.','Potatoes','2.0','$260','Apr 11']];
 return `<section class="cin fn-hero"><div class="fn-paper"><div class="fn-hd"><span>Contract No. 0005</span><span>Season 2025 A</span></div>${CHEAD(p)}<div class="fn-stamp" aria-hidden="true">Paid before<br>harvest</div></div></section>
 <div class="cin">${CMETA(p)}
  <section class="fn-table" data-cr><h3 class="d">This season's book</h3><div class="fn-scroll" tabindex="0" aria-label="Contracts table"><table><thead><tr><th>Farmer</th><th>Crop</th><th>Acres</th><th>Advance paid</th><th>Harvest due</th><th>Status</th></tr></thead><tbody>${rows.map((r,k)=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}<td><span class="fn-sp">${Array.from({length:k%3+1},()=>'<i></i>').join('')}</span> ${['Growing','Paid','Growing','Paid','Planted'][k]}</td></tr>`).join('')}</tbody></table></div></section>
  <section class="fn-notes"><div class="fn-note" data-cr><small>Field note 01 · The challenge</small><p>${p.ch}</p></div><div class="fn-note" data-cr><small>Field note 02 · What we did</small><p>${p.ap}</p></div></section>
  <section class="fn-ledger" data-cr><h3>Year one, totalled</h3>${p.m.map(m=>`<div><span>${m[1]}</span><em></em><b class="d">${m[0]}</b></div>`).join('')}</section>
  <section class="fn-season">${STEPS(p).map((s,k)=>`<div data-cr><svg viewBox="0 0 80 40" aria-hidden="true"><path d="M0 34H80"/>${Array.from({length:k+1},(_,j)=>`<path d="M${12+j*18} 34c0-9 6-12 10-12c0 7-5 12-10 12" class="lf"/>`).join('')}</svg><small>${['Plant','Grow','Tend','Harvest'][k]}</small><b class="d">${s[0]}</b><p>${s[1]}</p></div>`).join('')}</section>
  ${CNEXT(i)}</div>`},

/* 6 Before Six: a delivery route */
(p,i)=>{
 const stops=[['09:00','Order placed','The challenge',p.ch],['10:30','Picked up','What we did',p.ap],...STEPS(p).map((s,k)=>[['11:15','12:40','14:05','15:30'][k],'Stop 0'+(k+1),s[0],s[1]])];
 const bar=k=>Array.from({length:34},(_,j)=>`<i style="width:${1+((j*7+k*3)%4)}px"></i>`).join('');
 return `<section class="pp-hero"><div class="cin pp-top"><p class="ckick">${p.sec} · Order by 12:00 · There before 18:00</p><h2 class="d" id="cTitle">${p.n}</h2><p class="ctag">${p.tag}.</p></div>
  <svg class="pp-sky" viewBox="0 0 1200 300" aria-hidden="true"><path id="ppp" d="M40 270 C260 280 300 120 520 150 S820 260 900 120 S1060 30 1160 50" class="pp-path"/><g class="pp-pin"><circle cx="40" cy="270" r="9"/><text x="40" y="250">SHOP</text></g><g class="pp-pin end"><circle cx="1160" cy="50" r="9"/><text x="1160" y="30">DOOR</text></g>
   <g data-along="#ppp" data-rot="1" data-from=".02" data-to=".98"><path d="M-22 -14 L24 0 L-14 12 L-8 0Z" class="pp-plane"/><path d="M-8 0 L24 0" class="pp-fold"/></g></svg></section>
 <div class="cin">${CMETA(p)}
  <section class="pp-route">${stops.map(s=>`<div class="pp-stop" data-cr><time>${s[0]}</time><i></i><div><small>${s[1]}</small><h3 class="d">${s[2]}</h3><p>${s[3]}</p></div></div>`).join('')}<div class="pp-stop end" data-cr><time>16:10</time><i></i><div><small>Delivered</small><h3 class="d">Live in 5 weeks</h3></div></div></section>
  <section class="pp-labels">${p.m.map((m,k)=>`<div class="pp-label" data-cr><div class="pp-lh"><b>BEFORE SIX</b><span>SAME DAY</span></div><b class="d">${m[0]}</b><span>${m[1]}</span><div class="pp-bar" aria-hidden="true">${bar(k)}</div><small>B6-2024-00${k+1} · KGL</small></div>`).join('')}</section>
  ${CNEXT(i)}</div>`},

/* 7 Second Read: streaks and daily cards */
(p,i)=>`<section class="lu-hero cin"><div>${CHEAD(p)}</div>
  <div class="lu-streak" aria-hidden="true"><div class="lu-sh"><b class="d">23</b><span>day streak</span></div><div class="lu-grid">${Array.from({length:30},(_,k)=>`<i class="${k<22?'on':k===22?'now':''}" style="--k:${k}"></i>`).join('')}</div><small>Tonight: plan for tomorrow ready at 21:00</small></div></section>
 <div class="cin">${CMETA(p)}
  <section class="lu-today"><h3 class="d" data-cr>Tomorrow's<br>20 minutes</h3><div class="lu-cards"><div class="lu-card" data-cr><small>Day 01 · 8 min</small><h4 class="d">The challenge</h4><p>${p.ch}</p><span class="lu-tag">Read</span></div><div class="lu-card" data-cr><small>Day 02 · 12 min</small><h4 class="d">What we did</h4><p>${p.ap}</p><span class="lu-tag">Practice</span></div></div></section>
  <section class="lu-flash"><h3 data-cr>How it went <span>Tap or hover a card to flip it</span></h3><div>${STEPS(p).map((s,k)=>`<div class="lu-fc" tabindex="0" data-cr><div class="lu-in"><div class="f"><small>Card ${k+1} of 4</small><b class="d">${s[0]}</b></div><div class="b"><p>${s[1]}</p></div></div></div>`).join('')}</div></section>
  <section class="lu-report" data-cr><div class="lu-rh"><div><small>Launch report card</small><h3 class="d">${p.client}</h3></div><span class="lu-grade d">A+</span></div>${p.m.map(m=>`<div class="lu-row"><span>${m[1]}</span><b class="d">${m[0]}</b></div>`).join('')}</section>
  ${CNEXT(i)}</div>`,

/* 8 Noon Skin: the sun's path */
(p,i)=>`<section class="ny-hero"><svg class="ny-sky" viewBox="0 0 1200 480" aria-hidden="true"><path id="nya" d="M100 440 A500 400 0 0 1 1100 440" class="ny-arc"/><path d="M0 440H1200" class="ny-hz"/>
   ${[['06:00',100],['12:00',600],['18:00',1100]].map((t,k)=>`<text x="${t[1]}" y="${k===1?24:470}" class="ny-t">${t[0]}</text>`).join('')}
   <g data-along="#nya" data-from=".08" data-to=".6"><circle r="78" class="ny-glow"/><circle r="44" class="ny-sun"/></g></svg>
  <div class="cin ny-copy">${CHEAD(p)}</div></section>
 <div class="cin">${CMETA(p)}
  <section class="ny-day">${[['06:00','Sunrise','The challenge',p.ch,.12],['12:00','Noon','What we did',p.ap,.5],['18:00','Sunset','The result',p.m[0][0]+', '+p.m[0][1]+'.',.88]].map(d=>`<div data-cr><svg viewBox="0 0 100 50" aria-hidden="true"><path d="M5 46A45 40 0 0 1 95 46" class="a"/><path d="M0 46H100" class="h"/><circle cx="${(50-45*Math.cos(d[4]*Math.PI)).toFixed(1)}" cy="${(46-40*Math.sin(d[4]*Math.PI)).toFixed(1)}" r="6"/></svg><small>${d[0]} · ${d[1]}</small><h3 class="d">${d[2]}</h3><p>${d[3]}</p></div>`).join('')}</section>
  <section class="ny-uv" data-cr><div class="ny-uvh"><h3 class="d">Built for UV 11+</h3><p>Midday sun on the equator sits at the very top of the scale. The whole brand starts there.</p></div><div class="ny-scale">${Array.from({length:11},(_,k)=>`<i style="--k:${k}"><span>${k+1}</span></i>`).join('')}</div><div class="ny-mk"><span>Equator at noon</span></div></section>
  <section class="ny-pack" data-cr aria-hidden="true">${[['SPF 50','Sun fluid',1],['SPF 30','Day cream',.82],['After sun','Gel',.66]].map(b=>`<div class="ny-b" style="--h:${b[2]}"><div class="cap"></div><div class="body"><b>NOON</b><span>${b[0]}</span><small>${b[1]}</small></div></div>`).join('')}</section>
  <section class="ny-met">${p.m.map(m=>`<div data-cr><b class="d">${m[0]}</b><span>${m[1]}</span></div>`).join('')}</section>
  <section class="ny-steps">${STEPS(p).map((s,k)=>`<div data-cr><small>${['Dawn','Morning','Afternoon','Dusk'][k]}</small><b class="d">${s[0]}</b><p>${s[1]}</p></div>`).join('')}</section>
  ${CNEXT(i)}</div>`
];
const CSLUG=['kora','tide','moto','haven','field','plane','lumen','nyota'];
function caseHTML(i){
 const p=P[i];
 return `<div class="cbar"><strong>${p.n}</strong><span>Case ${pad(i)} of ${String(N).padStart(2,'0')}</span><button class="cbtn" type="button" data-next>Next</button><button class="cbtn fill" type="button" data-close aria-label="Close case study">Close ✕</button></div>
 <div class="cs cs-${CSLUG[i]}">${CASES[i](p,i)}</div>`;
}
/* reveal + scroll-linked motion inside the sheet */
let csIO=null,ctRAF=0;
function caseWire(){
 if(csIO)csIO.disconnect();
 const els=caseIn.querySelectorAll('[data-cr]');
 if(reduce||!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));}
 else{csIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');csIO.unobserve(e.target)}}),{root:sheet,threshold:.12,rootMargin:'0px 0px -6% 0px'});els.forEach(e=>csIO.observe(e));}
 caseTick();fitTitles();
}
/* shrink a title until it fits inside its page (works in every browser) */
function fitTitles(){fitWords();caseIn.querySelectorAll('#cTitle,.fn-paper h2').forEach(h=>{h.style.fontSize='';h.style.whiteSpace='nowrap';const box=h.parentElement,cs=getComputedStyle(box),avail=box.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-24;const r=document.createRange();r.selectNodeContents(h);const w=r.getBoundingClientRect().width;if(w>avail)h.style.fontSize=(parseFloat(getComputedStyle(h).fontSize)*avail/w)+'px'})}
/* long single words (DIRECTION, DISCOVER) shrink to fit narrow phone cards */
function fitWords(){const groups=new Map();caseIn.querySelectorAll('h2:not(#cTitle),h3,h4,.d').forEach(h=>{if(h.id==='cTitle'||h.closest('.fn-paper'))return;h.style.fontSize='';const cw=h.clientWidth;if(!cw)return;const sw=h.scrollWidth,k=sw>cw+1?cw/sw*.98:1;const g=h.parentElement.parentElement,key=h.tagName+'|'+h.className;if(!groups.has(g))groups.set(g,new Map());const m=groups.get(g);if(!m.has(key))m.set(key,{k:1,els:[]});const e=m.get(key);e.k=Math.min(e.k,k);e.els.push(h)});groups.forEach(m=>m.forEach(({k,els})=>{if(k<1)els.forEach(h=>h.style.fontSize=(parseFloat(getComputedStyle(h).fontSize)*k)+'px')}))}
addEventListener('resize',()=>{if(openI>=0)fitTitles()});
if(document.fonts)document.fonts.ready.then(()=>{if(openI>=0)fitTitles()});
function caseTick(){
 const vh=sheet.clientHeight||innerHeight;
 caseIn.querySelectorAll('[data-along]').forEach(g=>{
  const path=caseIn.querySelector(g.dataset.along);if(!path)return;
  const sec=g.closest('section'),r=sec.getBoundingClientRect(),sr=sheet.getBoundingClientRect();
  let t=clamp(1-(r.bottom-sr.top-vh*.3)/Math.max(r.height,1),0,1);
  const a=+(g.dataset.from||0),b=+(g.dataset.to||1),L=path.getTotalLength(),u=(a+(b-a)*t)*L,pt=path.getPointAtLength(u);
  let rot='';if(g.dataset.rot){const q=path.getPointAtLength(Math.min(L,u+2));rot=` rotate(${Math.atan2(q.y-pt.y,q.x-pt.x)*180/Math.PI})`}
  g.setAttribute('transform',`translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})${rot}`);
 });
}
sheet.addEventListener('scroll',()=>{if(!ctRAF)ctRAF=requestAnimationFrame(()=>{ctRAF=0;caseTick()})},{passive:true});
