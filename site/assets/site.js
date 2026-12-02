const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const ease=k=>1-(1-k)**3;
const pad=i=>String(i+1).padStart(2,'0');

const P=[
 {n:"Tuesday",sec:"Fintech",y:"2026",t:"o",tag:"Savings groups, moved from notebooks to phones",client:"Tuesday Savings Ltd",serv:"Brand, mobile app, launch site",time:"9 weeks",team:"4 people",m:[["1,240", "groups started in the first month"], ["61%", "of members joined from an invite"], ["4.7", "App Store rating, 900+ reviews"]],ch:"Savings groups ran on notebooks and WhatsApp voice notes. The founders had a working backend and no simple way to say what the app was for.",ap:"We built everything around one action, start a group, and one picture: a ring that fills as members pay in. Onboarding went from eleven screens to four."},
 {n:"Secchi",sec:"Water data",y:"2026",t:"k",tag:"Lake Kivu water readings that officers can act on",client:"Secchi Water Analytics",serv:"Product design, design system",time:"12 weeks",team:"5 people",m:[["9", "offices using it every week"], ["20 min", "to build the weekly report, down from two days"], ["38", "buoys reporting every ten minutes"]],ch:"Thirty-eight buoys on Lake Kivu sent good data every ten minutes. The only people who could read the dashboard were the two scientists who built it.",ap:"We sat with officers in Rubavu and Karongi, wrote down the three questions they ask every week, and built one screen for each. Raw readings became a single line with an alert threshold."},
 {n:"Gear Two",sec:"Mobility",y:"2025",t:"w",tag:"E-bike rentals for a city built on hills",client:"Gear Two Mobility",serv:"Brand, rider app, website",time:"8 weeks",team:"4 people",m:[["17,860", "rides in the first quarter"], ["96 s", "from download to first ride"], ["4.6", "average rider rating"]],ch:"People liked the idea but didn't believe a rented e-bike would get them up the last hill home, so most never unlocked one.",ap:"Battery range leads every screen: before you unlock, the app shows how much charge each hill on your route will take. The brand comes from contour lines on a survey map of Kigali."},
 {n:"Callback",sec:"Health",y:"2025",t:"p",tag:"Telehealth where a clinician calls you back in minutes",client:"Callback Health",serv:"Product design, brand refresh",time:"10 weeks",team:"5 people",m:[["6 min", "median wait for a call back"], ["4 of 5", "patients finish their first consult"], ["2,900", "consults in the first month"]],ch:"The old app opened with a 14-question form. Most patients gave up before a clinician ever saw their case.",ap:"We cut the form to three questions and moved the rest into the call. The home screen shows who will call you and roughly when, and the brand got warmer without looking less clinical."},
 {n:"Early Rain",sec:"Agritech",y:"2025",t:"s",tag:"Farmers get paid before the harvest, not after",client:"Early Rain Agri",serv:"Brand, web app, pitch deck",time:"11 weeks",team:"6 people",m:[["2,317", "farmers signed up by field agents"], ["$3.8M", "in forward contracts, year one"], ["Series A", "closed on the launch deck"]],ch:"Buyers and cooperatives used different words for the same contract, and field agents signed farmers up on basic phones with one bar of signal.",ap:"We built an agent app that works offline and syncs later, rewrote every contract in plain Kinyarwanda and English, and made the brand look like a well-kept ledger."},
 {n:"Before Six",sec:"Logistics",y:"2024",t:"w",tag:"Order by noon, delivered before six",client:"Before Six Couriers",serv:"Launch website, brand",time:"5 weeks",team:"3 people",m:[["5 wks", "from kickoff to live site"], ["312", "shops signed up in month one"], ["1.1 s", "to load on a 3G phone"]],ch:"The courier network was fast. The website looked like a freight company's from 2009 and never said the one thing shops cared about.",ap:"We put the promise in the headline, order by noon and it's there before six, added a live map of today's deliveries, and handed over a CMS the team updates every morning."},
 {n:"Second Read",sec:"Edtech",y:"2024",t:"o",tag:"Exam prep that re-teaches what you missed, every night",client:"Second Read Ltd",serv:"Product design, motion",time:"10 weeks",team:"5 people",m:[["+17 pts", "average mock-exam gain"], ["5", "nights a week the average student opens it"], ["64%", "still using it after 30 days"]],ch:"Students opened the app, saw 140 topics and closed it again.",ap:"Every night the app now picks tomorrow's 20 minutes from what you got wrong today. We designed that daily card, the streak and the small moments around it."},
 {n:"Noon Skin",sec:"Consumer",y:"2024",t:"k",tag:"Sun care made for the equator at midday",client:"Noon Skin Co.",serv:"Brand, packaging, online store",time:"9 weeks",team:"4 people",m:[["Sold out", "first 4,000 bottles in 9 days"], ["37%", "of buyers reordered within 60 days"], ["1 in 3", "orders paid with mobile money"]],ch:"A good sunscreen on shelves next to imported brands, none of which mentioned the sun their buyers actually live under.",ap:"We built the brand on the sun's path across the equator, made packaging you can read from arm's length, and launched a store that takes mobile money."}
];
const N=P.length;

/* cards markup: every launch has its own illustration */
const KICK=['Savings','Water data','Mobility','Care','Harvest','Delivery','Learning','Skincare'];
const ring=()=>Array.from({length:10},(_,k)=>{const a=k/10*2*Math.PI-Math.PI/2;return `<circle cx="${(25+19*Math.cos(a)).toFixed(1)}" cy="${(25+19*Math.sin(a)).toFixed(1)}" r="4" ${k<7?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="1.5"'}/>`}).join('');
const CVIS=[
 ()=>`${ring()}<circle cx="25" cy="25" r="7" fill="var(--acc)"/><path d="M58 34h58" stroke="currentColor" stroke-width="1.5" opacity=".35"/><path d="M58 34h40" stroke="var(--acc)" stroke-width="3.5" stroke-linecap="round"/><path d="M58 20h30" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>`,
 ()=>[0,1,2].map(k=>`<path d="M0 ${14+k*11} q15 -9 30 0 t30 0 t30 0 t30 0" fill="none" stroke="${k===0?'var(--acc)':'currentColor'}" stroke-width="${k===0?3:1.6}" opacity="${1-k*.25}"/>`).join('')+`<circle cx="90" cy="14" r="3.5" fill="var(--acc)"/>`,
 ()=>[0,1,2].map(k=>`<path d="M0 ${46-k*5} L18 ${32-k*5} L32 ${38-k*5} L50 ${16-k*5} L66 ${28-k*5} L84 ${10-k*5} L102 ${24-k*5} L120 ${18-k*5}" fill="none" stroke="currentColor" stroke-width="${k?1:2.2}" opacity="${1-k*.35}" stroke-linejoin="round"/>`).join('')+`<circle cx="50" cy="16" r="5.5" fill="var(--acc)"/>`,
 ()=>`<rect x="0" y="2" width="70" height="17" rx="8.5" fill="currentColor"/><rect x="36" y="25" width="80" height="17" rx="8.5" fill="var(--acc)"/><circle cx="12" cy="10.5" r="2.2" fill="var(--bgc)"/><circle cx="20" cy="10.5" r="2.2" fill="var(--bgc)"/><circle cx="28" cy="10.5" r="2.2" fill="var(--bgc)"/>`,
 ()=>Array.from({length:5},(_,r)=>`<path d="M0 ${6+r*10}H120" stroke="currentColor" stroke-width="1.4" opacity=".45"/>`+Array.from({length:7},(_,c)=>(c+r)%3===0?`<path d="M${8+c*17} ${6+r*10}c0-5 4-6 6-6c0 4-3 6-6 6" fill="var(--acc)"/>`:'').join('')).join(''),
 ()=>`<path d="M2 46C34 46 44 14 82 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 4"/><path d="M84 4L120 15L90 24L95 15Z" fill="var(--acc)"/><path d="M95 15L120 15" stroke="var(--bgc)" stroke-width="1.2"/><circle cx="2" cy="46" r="3.5" fill="currentColor"/>`,
 ()=>Array.from({length:3},(_,r)=>Array.from({length:10},(_,c)=>{const on=r*10+c<23;return `<rect x="${c*12}" y="${r*16}" width="9" height="12" rx="2.5" fill="${on?(r*10+c===22?'var(--acc)':'currentColor'):'none'}" stroke="currentColor" stroke-width="${on?0:1.2}" opacity="${on?1:.4}"/>`}).join('')).join(''),
 ()=>`<path d="M6 44A54 54 0 0 1 114 44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 4"/><path d="M0 44H120" stroke="currentColor" stroke-width="2"/><circle cx="60" cy="9" r="8" fill="var(--acc)"/><path d="M60 18v20M50 30l10 10 10-10" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".5"/>`];
const cardHTML=(p,i,cls,extra)=>`<button class="wc t-${p.t} ${cls}" type="button" data-i="${i}" ${extra||''} aria-label="Open the ${p.n} case study"><span class="wc-top"><span>${p.n.toLowerCase()}.</span><span>${KICK[i]}</span></span><span class="wc-ui"><svg viewBox="0 0 120 50" aria-hidden="true">${CVIS[i]()}</svg></span><span class="wc-num d">${i+1}</span><span class="wc-title d">${p.n}</span><span class="wc-sub">${p.sec} · ${p.tag}</span></button>`;
/* case study overlay (shared) */
const caseEl=$('#case'),sheet=$('#sheet'),caseIn=$('#caseIn');
let openI=-1,busy=false,srcEl=null;
const DUR=reduce?1:720,EASE='cubic-bezier(.75,0,.2,1)';
const ORB=window.ORB={onNext:null};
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

function setSheet(r,anim){
 sheet.style.transition=anim?['left','top','width','height','transform','border-radius'].map(k=>`${k} ${DUR}ms ${EASE}`).join(','):'none';
 Object.assign(sheet.style,r);
}
const rectOf=el=>{const b=el.getBoundingClientRect();return {left:b.left+'px',top:b.top+'px',width:b.width+'px',height:b.height+'px',transform:'none',borderRadius:'18px'}};
const full={left:'0px',top:'0px',width:'100%',height:'100%',transform:'none',borderRadius:'0px'};
function fill(i,src){
 sheet.className='sheet t-'+P[i].t;
 caseIn.innerHTML=caseHTML(i);caseWire();
 const old=sheet.querySelector('.gcard');if(old)old.remove();
 const w=src.getBoundingClientRect().width;
 const g=src.cloneNode(true);g.classList.add('gcard');g.classList.remove('fc','on');g.removeAttribute('data-i');g.tabIndex=-1;g.setAttribute('aria-hidden','true');g.style.cssText=`width:${w}px;opacity:1;visibility:visible`;
 sheet.prepend(g);
}
function openCase(i,src){
 if(busy||openI>=0)return;busy=true;openI=i;srcEl=src;
 fill(i,src);
 const r=rectOf(src);
 caseEl.hidden=false;document.documentElement.classList.add('lock');
 src.style.visibility='hidden';
 setSheet(r,false);caseIn.style.opacity=0;
 sheet.offsetWidth;
 caseEl.classList.add('on');
 setSheet(full,true);
 setTimeout(()=>{const g=sheet.querySelector('.gcard');if(g)g.style.opacity=0},DUR*.25);
 setTimeout(()=>{caseIn.style.opacity=1;sheet.classList.add('scroll');caseTick();fitTitles();sheet.querySelector('[data-close]').focus({preventScroll:true});busy=false},DUR*.8);
}
function closeCase(){
 if(busy||openI<0)return;busy=true;
 const el=srcEl;caseIn.style.opacity=0;sheet.classList.remove('scroll');sheet.scrollTop=0;
 caseEl.classList.remove('on');
 const r=rectOf(el);
 const g=sheet.querySelector('.gcard');
 setTimeout(()=>{if(g)g.style.opacity=1;setSheet(r,true)},reduce?0:180);
 setTimeout(()=>{caseEl.hidden=true;el.style.visibility='';document.documentElement.classList.remove('lock');openI=-1;busy=false;el.focus({preventScroll:true})},(reduce?0:180)+DUR);
}
function nextCase(){
 if(busy)return;busy=true;
 const ni=(openI+1)%N;
 caseIn.style.opacity=0;
 setTimeout(()=>{
  srcEl.style.visibility='';openI=ni;
  const nel=(ORB.onNext&&ORB.onNext(ni))||document.querySelector(`.wc[data-i="${ni}"]:not(.gcard)`)||srcEl;
  srcEl=nel;fill(ni,nel);sheet.querySelector('.gcard').style.opacity=0;nel.style.visibility='hidden';
  sheet.classList.add('scroll');sheet.scrollTop=0;caseTick();caseIn.style.opacity=1;busy=false;
  sheet.querySelector('[data-close]').focus({preventScroll:true});
 },reduce?0:350);
}
document.addEventListener('click',e=>{const c=e.target.closest('.wc[data-i]');if(c&&!c.classList.contains('gcard')){e.preventDefault();openCase(+c.dataset.i,c)}});
caseIn.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeCase();else if(e.target.closest('[data-next]'))nextCase()});
caseEl.querySelector('.case-bg').onclick=closeCase;
document.addEventListener('keydown',e=>{
 if(openI>=0&&e.key==='Escape')closeCase();
 if(openI>=0&&e.key==='Tab'){const f=[...caseIn.querySelectorAll('button,[tabindex="0"]')];if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
});

/* nav: active page, mobile menu */
const page=document.body.dataset.page;
$$('[data-nav]').forEach(a=>{if(a.dataset.nav===page)a.setAttribute('aria-current','page')});
const menu=$('#menu'),mb=$('#menuBtn');
const setMenu=o=>{mb.setAttribute('aria-expanded',String(o));mb.setAttribute('aria-label',o?'Close menu':'Open menu');document.documentElement.classList.toggle('lock',o);if(o){menu.hidden=false;requestAnimationFrame(()=>menu.classList.add('on'))}else{menu.classList.remove('on');setTimeout(()=>{if(!menu.classList.contains('on'))menu.hidden=true},reduce?0:500)}};
mb.addEventListener('click',()=>setMenu(mb.getAttribute('aria-expanded')!=='true'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden)setMenu(false)});

/* same-page anchor links scroll smoothly */
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;
 const href=a.getAttribute('href');if(!/^[a-z]+\.html#[\w-]+$/.test(href))return;
 const cur=location.pathname.split('/').pop()||'index.html';
 if(href.split('#')[0]!==cur)return;
 e.preventDefault();setMenu(false);const t=document.getElementById(href.split('#')[1]);if(t)t.scrollIntoView({behavior:reduce?'auto':'smooth'});
});

/* reveal on scroll */
document.documentElement.classList.add('js');
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -8% 0px'});
$$('[data-rv]').forEach(el=>rio.observe(el));

/* count-up numbers */
const counted=new WeakSet();
const cio=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting||counted.has(e.target))return;counted.add(e.target);
 const el=e.target,to=+el.dataset.count,dec=+(el.dataset.dec||0),suf=el.dataset.suffix||'',pre=el.dataset.prefix||'',t0=performance.now(),d=reduce?0:1400;
 const step=t=>{const k=d?clamp((t-t0)/d,0,1):1;el.textContent=pre+(to*ease(k)).toFixed(dec)+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step);
}),{threshold:.6});
$$('[data-count]').forEach(el=>cio.observe(el));

/* crew planets */
const PROFILE='<span class="pi" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="4.4"/><path d="M3 24c.4-5.2 4.2-8.6 9-8.6s8.6 3.4 9 8.6z"/></svg></span>';
const CREW=[['MK','Moise K.','Founder, strategy','#ff4b1f','#0c0c0c'],['AM','Ama M.','Brand lead','#0c0c0c','#fff'],['NU','Nadia U.','Engineering','#ffb29a','#0c0c0c'],['TO','Tobi O.','Motion & 3D','#e4e4df','#0c0c0c'],['JK','Jean K.','Product design','#ffffff','#0c0c0c'],['LI','Liza I.','Research','#ff4b1f','#0c0c0c'],['EH','Eric H.','Web','#0c0c0c','#fff']];
const tr=(cls,list,off)=>`<div class="track ${cls}">${list.map((c,i)=>{const a=off+i*2*Math.PI/list.length;return `<button class="mate" type="button" style="left:${50+50*Math.cos(a)}%;top:${50+50*Math.sin(a)}%;background:${c[3]};color:${c[4]}" aria-label="${c[1]}, ${c[2]}"><span class="pi" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="4.4"/><path d="M3 24c.4-5.2 4.2-8.6 9-8.6s8.6 3.4 9 8.6z"/></svg></span><em><strong>${c[1]}</strong>${c[2]}</em></button>`}).join('')}</div>`;
$$('.crew').forEach(el=>{el.innerHTML=tr('t2',CREW.slice(3),.4)+tr('t1',CREW.slice(0,3),-1.2)+`<div class="core"><div><b class="d">7</b><span>people,<br>one crew</span></div></div>`});

/* services data + hover previews (used on home and services) */
const SV=[['Brand identity','Naming · Logo · Voice','Names, logos, voice and the rules that keep them consistent from pitch deck to billboard.',['Naming','Logo system','Brand guidelines','Tone of voice','Launch assets']],['Product design','Research · UX · UI','Research, flows and UI for web and mobile apps that people learn in a single session.',['User research','Flows','UI design','Prototypes','Usability tests']],['Launch websites','Webflow · Next.js','Fast, animated marketing sites in Webflow or Next.js, handed over with a CMS your team can run.',['Art direction','Copywriting','Development','CMS setup','Analytics']],['Design systems','Figma · Code','Tokens, components and docs in Figma and in code, so your next hundred screens ship faster.',['Tokens','Components','Documentation','Code handoff']],['Motion & 3D','Films · Interactions','Product films, launch trailers and the small interactions that make an app feel alive.',['Launch films','3D renders','Micro-interactions','Lottie']],['Pitch & story','Decks · Narrative','Investor decks and narrative work that turn a product into a reason to believe.',['Narrative','Pitch deck','Data visuals','Demo day prep']]];
ORB.SV=SV;
const VIS=['<div class="lg orb"><s class="rb"></s><b></b><s class="rf"></s></div>','<div class="ph"><div><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>','<div class="br"><b></b><b></b><em></em></div>','<div class="gd"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>','<svg viewBox="0 0 300 220"><path d="M39 161 Q 69 30 99 161 Q 129 30 159 161 Q 189 70 219 161 Q 249 110 279 161" fill="none" stroke="#0c0c0c" stroke-dasharray="3 5"/><g transform="translate(0,-10)"><circle class="mball" r="10" fill="#ff4b1f"><animateMotion dur="3.2s" repeatCount="indefinite" rotate="0" path="M39 161 Q 69 30 99 161 Q 129 30 159 161 Q 189 70 219 161 Q 249 110 279 161"/></circle></g></svg>','<div class="bars"><i style="height:30%"></i><i style="height:44%"></i><i style="height:40%"></i><i style="height:62%"></i><i style="height:78%"></i><i style="height:100%"></i></div>'];
const VCLS=['v-brand','v-product','v-web','v-system','v-motion','v-pitch'];
ORB.visHTML=(i,label)=>`<div class="vis on ${VCLS[i]}">${reduce?VIS[i].replace(/<animateMotion[^>]*\/>/,'').replace('r="10"','r="10" cx="39" cy="161"'):VIS[i]}${label?`<small>${SV[i][0]}</small>`:''}</div>`;

/* keep big display lines inside their box with the real (wide) fonts */
function fitHeads(){
 $$('.phero h1,.hero-ui h1').forEach(h=>{h.style.fontSize='';let s=1;[...h.children].forEach(sp=>{const r=document.createRange();r.selectNodeContents(sp);const w=r.getBoundingClientRect().width,a=sp.clientWidth;if(w>a+1)s=Math.min(s,(a-6)/w)});if(s<1)h.style.fontSize=(parseFloat(getComputedStyle(h).fontSize)*s*.98)+'px'});
 $$('.wsrow').forEach(row=>{const bs=[...row.querySelectorAll(':scope>div>b')];bs.forEach(b=>b.style.fontSize='');let s=1;bs.forEach(b=>{const d=b.dataset,fin=d.count?(d.prefix||'')+(+d.count).toFixed(+d.dec||0)+(d.suffix||''):b.textContent;const c=b.cloneNode();c.textContent=fin;c.style.cssText='position:absolute;visibility:hidden;width:auto';b.parentElement.appendChild(c);const w=c.getBoundingClientRect().width;c.remove();const a=b.parentElement.clientWidth-8;if(w>a)s=Math.min(s,a/w)});if(s<1){const fs=parseFloat(getComputedStyle(bs[0]).fontSize)*s*.94;bs.forEach(b=>b.style.fontSize=fs+'px')}});
}
fitHeads();if(document.fonts)document.fonts.ready.then(fitHeads);addEventListener('resize',fitHeads);addEventListener('load',fitHeads);
const slist=$('#slist');
const SVLINE=['Names, logos and a voice that stay consistent everywhere.','Apps that people learn in a single session.','Fast, animated sites your team can run.','Your next hundred screens, shipped faster.','Films and small moments that make a product feel alive.','A reason to believe, told in one deck.'];
const svid=i=>'s-'+SV[i][0].toLowerCase().replace(/[^a-z]+/g,'-').replace(/-$/,'');
if(slist){
 slist.className='vlist';
 slist.innerHTML=SV.map((s,i)=>`<li class="vli"><a class="vrow" href="services.html#${svid(i)}" data-v="${i}"><span class="vn"><span>${String(i+1).padStart(2,'0')}.</span></span><span class="vt"><span>${s[0]}</span></span><span class="vline" aria-hidden="true"></span><span class="vdot" aria-hidden="true"></span><span class="vpills"><span class="vp"><i></i>${s[1]}</span><span class="vp"><i></i>${SVLINE[i]}</span></span></a></li>`).join('');
 const vio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');vio.unobserve(e.target)}}),{threshold:.35});
 $$('.vli').forEach(li=>reduce?li.classList.add('in'):vio.observe(li));
}
const spv=$('#spv');let sx=0,sy=0,stx=0,sty=0;
if(spv&&slist){
 spv.innerHTML=SV.map((s,i)=>ORB.visHTML(i,true)).join('');
 const vis=[...spv.children];vis.forEach(v=>v.classList.remove('on'));
 if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  slist.addEventListener('pointermove',e=>{stx=e.clientX+24;sty=e.clientY-110;const b=e.target.closest('.vrow');if(!b)return;spv.classList.add('on');vis.forEach((v,i)=>v.classList.toggle('on',i===+b.dataset.v))});
  slist.addEventListener('pointerleave',()=>spv.classList.remove('on'));
 }
}

/* contact card: sun follows the cursor, magnetic button, launch */
/* a small moon rides the CTA sun's ring: behind the sun on the far side, in front on the near side */
(()=>{const s=$('#ctaSun'),m=$('#ctaMoon');if(!s||!m)return;let th=reduce?1.2:0,vis=false,last=0;const R=-16*Math.PI/180;
 const place=()=>{const W=s.clientWidth,a=.72*W,b=.1*W,x=a*Math.cos(th),y=b*Math.sin(th),X=x*Math.cos(R)-y*Math.sin(R),Y=x*Math.sin(R)+y*Math.cos(R),sc=.82+.18*Math.sin(th);m.style.transform=`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px) scale(${sc.toFixed(3)})`;m.classList.toggle('back',Math.sin(th)<0)};
 const loop=t=>{if(!vis)return;const dt=last?Math.min(64,t-last):16;last=t;th=(th+dt*.00042)%(Math.PI*2);place();requestAnimationFrame(loop)};
 place();if(reduce)return;new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis){last=0;requestAnimationFrame(loop)}}).observe(s);
})();
const cta=$('#cta'),sun=$('#ctaSun'),mag=$('#mag'),sx0=innerWidth<700?.98:.78,sy0=innerWidth<700?.02:.25;let sunX=sx0,sunY=sy0,stX=sx0,stY=sy0;
if(cta){
 cta.addEventListener('pointermove',e=>{const r=cta.getBoundingClientRect();stX=(e.clientX-r.left)/r.width;stY=(e.clientY-r.top)/r.height});
 cta.addEventListener('pointerleave',()=>{stX=sx0;stY=sy0});
}
if(mag){
 mag.addEventListener('pointermove',e=>{if(reduce)return;const r=mag.getBoundingClientRect();mag.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});
 mag.addEventListener('pointerleave',()=>mag.style.transform='');
}
const qform=$('#form');
if(qform)qform.addEventListener('submit',e=>{
 e.preventDefault();const v=$('#email').value.trim(),m=$('#fmsg');
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){m.textContent='Please enter a valid email address.';return}
 qform.classList.add('launched');m.textContent='';
 setTimeout(()=>{qform.classList.remove('launched');m.textContent='Thanks! This is a demo site, so nothing was sent.'},reduce?0:950);
});

/* clock */
const tick=()=>{try{const t=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Africa/Kigali'}).format(new Date());$$('[data-clock]').forEach(c=>c.textContent=t)}catch(e){}};tick();setInterval(tick,15000);

/* shared loop: cursor, contact sun, preview card */
const cur=$('#cur');let ccx=0,ccy=0,kx=0,ky=0;
const fine=matchMedia('(pointer:fine)').matches&&!reduce;
if(fine){
 addEventListener('pointermove',e=>{kx=e.clientX;ky=e.clientY;cur.style.opacity=1;cur.classList.toggle('big',!!e.target.closest('.wc[data-i]')&&openI<0)});
 document.addEventListener('pointerleave',()=>cur.style.opacity=0);
}
ORB.openCase=openCase;ORB.isOpen=()=>openI>=0;
function sharedFrame(){
 if(fine){ccx+=(kx-ccx)*.18;ccy+=(ky-ccy)*.18;cur.style.transform=`translate(${ccx}px,${ccy}px)`}
 if(cta&&sun){sunX+=(stX-sunX)*.06;sunY+=(stY-sunY)*.06;sun.style.transform=`translate(${sunX*cta.clientWidth}px,${sunY*cta.clientHeight}px)`}
 if(spv&&spv.classList.contains('on')){sx+=(stx-sx)*.2;sy+=(sty-sy)*.2;spv.style.left=sx+'px';spv.style.top=sy+'px'}
 requestAnimationFrame(sharedFrame);
}
requestAnimationFrame(sharedFrame);

/* prefetch the other pages so they open instantly */
const pre=new Set();const prefetch=h=>{h=h.split('#')[0];if(pre.has(h))return;pre.add(h);const l=document.createElement('link');l.rel='prefetch';l.href=h;document.head.append(l)};
const idle=window.requestIdleCallback||(f=>setTimeout(f,1200));
idle(()=>['index.html','about.html','studio.html','services.html','contact.html'].forEach(prefetch));
document.addEventListener('pointerover',e=>{const a=e.target.closest('a[href$=".html"],a[href*=".html#"]');if(a)prefetch(a.getAttribute('href'))});
