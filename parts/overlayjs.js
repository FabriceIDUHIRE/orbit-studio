/* case study overlay */
const caseEl=$('#case'),sheet=$('#sheet'),caseIn=$('#caseIn');
let openI=-1,busy=false,srcEl=null;
const DUR=reduce?1:720,EASE='cubic-bezier(.75,0,.2,1)';
const elFor=i=>reduce?$$('.fb')[i]:fcs[i];
function caseHTML(i){
 const p=P[i],nx=P[(i+1)%N];
 return `<div class="cbar"><strong>${p.n}</strong><span>Case ${pad(i)} of ${String(N).padStart(2,'0')}</span><button class="cbtn" type="button" data-next>Next</button><button class="cbtn fill" type="button" data-close aria-label="Close case study">Close ✕</button></div>
 <div class="cin">
  <section class="chero"><p class="ckick">${p.sec} · ${p.y}</p><h2 class="d" id="cTitle">${p.n}</h2><p class="ctag">${p.tag}.</p>
   <dl class="cmeta"><div><dt>Client</dt><dd>${p.client}</dd></div><div><dt>Services</dt><dd>${p.serv}</dd></div><div><dt>Timeline</dt><dd>${p.time}</dd></div><div><dt>Team</dt><dd>${p.team}</dd></div></dl></section>
  <div class="cvis">
   <div class="browser"><div class="bb"><i></i><i></i><i></i><span>${p.n.toLowerCase().replace(/\s/g,'')}.com</span></div>
    <div class="bbody"><div class="bnav"><b>${p.n}</b><span></span><span></span><span></span><em class="pill">Get started</em></div>
     <div class="bhero"><div><p class="d">${p.tag}</p><div class="lines"><i></i><i></i></div><em class="pill">Try it free</em></div><div class="borb"></div></div>
     <div class="bcards"><i></i><i></i><i></i></div></div></div>
   <div class="phone"><b class="d">${p.n}</b><div class="prow"><i></i><span></span></div><div class="prow"><i></i><span></span></div><div class="prow"><i></i><span></span></div><div class="prow"><i></i><span></span></div><em class="pill">Continue</em></div>
  </div>
  <div class="cmet">${p.m.map(m=>`<div><b class="d">${m[0]}</b><span>${m[1]}</span></div>`).join('')}</div>
  <div class="ctxt"><div><h3 class="d">The challenge</h3><p>${p.ch}</p></div><div><h3 class="d">What we did</h3><p>${p.ap}</p></div></div>
  <section class="cproc"><h3>How it went</h3>
   ${[['Discover','Two weeks of founder interviews and user calls to find what was really getting in the way.'],['Direction','Three positioning routes, one chosen in a single workshop, written as a one-page brief.'],['Design','Weekly sprints across brand, product and site, tested with real users every Friday.'],['Deliver','Built, shipped and tuned for 30 days after launch with the '+p.n+' team.']].map(s=>`<div class="cstep"><b class="d">${s[0]}</b><p>${s[1]}</p></div>`).join('')}
  </section>
  <div class="cgal" tabindex="0" aria-label="Project screens, scroll sideways">
   <div class="shot"><small>Brand system</small><div class="sw"><i style="background:#ff4b1f"></i><i style="background:#0c0c0c"></i><i style="background:#fff"></i><i style="background:#e4e4df"></i></div><b class="big d">${p.n}</b></div>
   <div class="shot"><small>Growth after launch</small><div class="chart">${[30,42,38,55,61,74,90].map(h=>`<i style="height:${h}%"></i>`).join('')}</div></div>
   <div class="shot"><small>Launch campaign</small><b class="big d">${p.tag.split(' ').slice(0,3).join(' ')}</b></div>
  </div>
  <button class="cnext" type="button" data-next><span>Next launch</span><b class="d">${nx.n} →</b></button>
 </div>`;
}
function setSheet(r,anim){
 sheet.style.transition=anim?['left','top','width','height','transform','border-radius'].map(k=>`${k} ${DUR}ms ${EASE}`).join(','):'none';
 Object.assign(sheet.style,r);
}
const rectOf=el=>{const b=el.getBoundingClientRect();return {left:b.left+'px',top:b.top+'px',width:b.width+'px',height:b.height+'px',transform:'none',borderRadius:'18px'}};
const full={left:'0px',top:'0px',width:'100%',height:'100%',transform:'none',borderRadius:'0px'};
function fill(i){
 sheet.className='sheet t-'+P[i].t;
 caseIn.innerHTML=caseHTML(i);
 const old=sheet.querySelector('.gcard');if(old)old.remove();
 const src=elFor(i),w=src.getBoundingClientRect().width;
 const g=src.cloneNode(true);g.classList.add('gcard');g.classList.remove('fc','on');g.removeAttribute('data-i');g.tabIndex=-1;g.setAttribute('aria-hidden','true');g.style.cssText=`width:${w}px;opacity:1;visibility:visible`;
 sheet.prepend(g);
}
function openCase(i){
 if(busy||openI>=0)return;busy=true;openI=i;srcEl=elFor(i);
 fill(i);
 const r=rectOf(srcEl);
 caseEl.hidden=false;document.documentElement.classList.add('lock');
 srcEl.style.visibility='hidden';
 setSheet(r,false);caseIn.style.opacity=0;
 sheet.offsetWidth;
 caseEl.classList.add('on');
 setSheet(full,true);
 setTimeout(()=>{const g=sheet.querySelector('.gcard');if(g)g.style.opacity=0},DUR*.25);
 setTimeout(()=>{caseIn.style.opacity=1;sheet.classList.add('scroll');sheet.querySelector('[data-close]').focus({preventScroll:true});busy=false},DUR*.8);
}
function closeCase(){
 if(busy||openI<0)return;busy=true;
 const i=openI,el=elFor(i);caseIn.style.opacity=0;sheet.classList.remove('scroll');sheet.scrollTop=0;
 caseEl.classList.remove('on');
 el.style.visibility='';const r=rectOf(el);el.style.visibility='hidden';
 const g=sheet.querySelector('.gcard');
 setTimeout(()=>{if(g)g.style.opacity=1;setSheet(r,true)},reduce?0:180);
 setTimeout(()=>{caseEl.hidden=true;el.style.visibility='';document.documentElement.classList.remove('lock');openI=-1;busy=false;el.focus({preventScroll:true})},(reduce?0:180)+DUR);
}
function nextCase(){
 if(busy)return;busy=true;
 const ni=(openI+1)%N;
 caseIn.style.opacity=0;
 setTimeout(()=>{
  elFor(openI).style.visibility='';openI=ni;
  if(!reduce){goToCard(ni,'auto');lastP=-1;flightFrame(performance.now())}
  fill(ni);sheet.querySelector('.gcard').style.opacity=0;elFor(ni).style.visibility='hidden';
  sheet.scrollTop=0;caseIn.style.opacity=1;busy=false;
  sheet.querySelector('[data-close]').focus({preventScroll:true});
 },reduce?0:350);
}
document.addEventListener('click',e=>{const c=e.target.closest('.fc,.fb');if(c&&!c.classList.contains('gcard'))openCase(+c.dataset.i)});
caseIn.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeCase();else if(e.target.closest('[data-next]'))nextCase()});
caseEl.querySelector('.case-bg').onclick=closeCase;
document.addEventListener('keydown',e=>{
 if(openI>=0&&e.key==='Escape')closeCase();
 if(openI>=0&&e.key==='Tab'){const f=[...caseIn.querySelectorAll('button,[tabindex="0"]')];if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
});

