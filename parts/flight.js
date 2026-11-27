/* cards markup */
const cardHTML=(p,i,cls,extra)=>{
 const ui=i%3===0?`<span class="ui-bars">${[38,56,44,70,62,92].map(h=>`<i style="height:${h}%"></i>`).join('')}</span>`:i%3===1?`<span class="ui-gap"><b></b>Gap</span>`:`<span class="ui-list"><span>Discover</span><span>Direction</span><span>Design</span></span>`;
 const kick=['Metrics','Opportunity','Process'][i%3];
 return `<button class="wc t-${p.t} ${cls}" type="button" data-i="${i}" ${extra||''} aria-label="Open the ${p.n} case study"><span class="wc-top"><span>${p.n.toLowerCase()}.</span><span>${kick}</span></span><span class="wc-ui">${ui}</span><span class="wc-num d">${i+1}</span><span class="wc-title d">${p.n}</span><span class="wc-sub">${p.sec} · ${p.tag}</span></button>`;
};

/* flight */
const fl=$('#top'),stick=$('#flStick'),heroUI=$('#heroUI'),slot=$('#slot'),cv=$('#stars'),cx2=cv.getContext('2d');
const ringBack=$('#ringBack'),ringFront=$('#ringFront'),planet=$('#planet'),fcap=$('#fcap'),hud=$('#hud'),hint=$('#hint'),glow=$('#glow'),fade=$('#fade');
const space=$('#space');
space.insertAdjacentHTML('beforeend',P.slice(0,6).map((p,i)=>`<div class="mini t-${p.t}" aria-hidden="true"><b>${p.n}</b><span>${i+1}</span></div>`).join(''));
const minis=$$('.mini');
$('#fcards').innerHTML=P.map((p,i)=>cardHTML(p,i,'fc','tabindex="-1"')).join('');
const fcs=$$('.fc');
$('#fbGrid').innerHTML=P.map((p,i)=>cardHTML(p,i,'fb')).join('');
let W=0,H=0,slotR={x:0,y:0,s:400},dpr=1,lastP=-1,idleBase=0,active=-1;
const stars=[];{let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<140;i++)stars.push({x:r()*2-1,y:r()*2-1,z:r()});}
function measure(){
 W=stick.clientWidth;H=stick.clientHeight;dpr=Math.min(2,devicePixelRatio||1);
 const t=heroUI.style.transform;heroUI.style.transform='none';
 const a=slot.getBoundingClientRect(),b=stick.getBoundingClientRect();
 slotR={x:a.left-b.left+a.width/2,y:a.top-b.top+a.height/2,s:a.width};
 heroUI.style.transform=t;cv.width=W*dpr;cv.height=H*dpr;lastP=-1;
}
const fro=new ResizeObserver(measure);fro.observe(stick);measure();
const flP=()=>{const r=fl.getBoundingClientRect(),d=r.height-innerHeight;return d>0?clamp(-r.top/d,0,1):0};
const Q0=.07,Q1=.84,QA=-.7,QB=N-1+.5;
const qOf=p=>QA+(p-Q0)/(Q1-Q0)*(QB-QA);
const pOfCard=i=>Q0+(i-QA)/(QB-QA)*(Q1-Q0);
const hold=q=>{const f=Math.floor(q),x=q-f;return f+x-Math.sin(2*Math.PI*x)/(2*Math.PI)};
const lerp=(a,b,t)=>a+(b-a)*t;
const geo=[];
function flightFrame(t){
 const p=reduce?0:flP();
 if(p<=0)idleBase=t*.00016;
 if(p===lastP&&p>0)return;lastP=p;
 /* phase A: headline leaves, system centres */
 const a=ease(clamp(p/.06,0,1));
 heroUI.style.opacity=1-a;heroUI.style.transform=`translateY(${-a*70}px)`;heroUI.classList.toggle('gone',a>.5);
 const S0=Math.min(W*.72,H*.66);
 const S=lerp(slotR.s,S0,a),cx=lerp(slotR.x,W/2,a),cy=lerp(slotR.y,H*.44,a);
 const travel=ease(clamp((p-.06)/(Q1-.06),0,1));
 const dive=clamp((p-.86)/.12,0,1);
 const ps=(1+1.25*travel)*(1+14*dive**2.2);
 const k=S*ps/1000;
 const ox=cx-500*k,oy=cy-500*k;
 ringBack.style.transform=ringFront.style.transform=`translate(${ox}px,${oy}px) scale(${k})`;
 const pk=k,pox=cx-250*pk,poy=cy-250*pk;
 planet.style.transform=`translate(${pox}px,${poy}px) scale(${pk})`;
 ringBack.style.opacity=ringFront.style.opacity=1-dive;
 /* hero minis on the ring */
 const mA=1-clamp(p/.05,0,1),base=idleBase+p*10,tilt=-14*Math.PI/180,rx=480*k,ry=150*k;
 minis.forEach((m,i)=>{
  if(mA<=0){m.style.opacity=0;return}
  const an=base+i*Math.PI*2/minis.length,x0=rx*Math.cos(an),y0=ry*Math.sin(an);
  const x=x0*Math.cos(tilt)-y0*Math.sin(tilt),y=x0*Math.sin(tilt)+y0*Math.cos(tilt),f=(Math.sin(an)+1)/2;
  const sc=S/560*(.7+.3*f);
  m.style.transform=`translate(${cx+x-66}px,${cy+y-44}px) scale(${sc}) rotate(${-8+Math.cos(an)*8}deg)`;
  m.style.zIndex=Math.sin(an)>0?7:3;m.style.opacity=(.5+.5*f)*mA;
 });
 /* stars: dust rushing past */
 cx2.setTransform(dpr,0,0,dpr,0,0);cx2.clearRect(0,0,W,H);
 const sa=clamp((p-.02)/.06,0,1)*(1-dive);
 if(sa>0){cx2.fillStyle='#0c0c0c';for(const s of stars){let z=(s.z-p*4)%1;if(z<0)z+=1;z=z*.95+.05;const X=W/2+s.x/z*W*.35,Y=H*.44+s.y/z*H*.35;if(X<0||X>W||Y<0||Y>H)continue;cx2.globalAlpha=sa*(1-z)*.45;cx2.beginPath();cx2.arc(X,Y,(1-z)*2.6+.3,0,6.283);cx2.fill();}cx2.globalAlpha=1;}
 /* flying launches: planets orbiting the sun, scroll-driven */
 const q=qOf(p),qe=hold(q);
 const cAlpha=clamp((p-.04)/.04,0,1)*(1-clamp((p-.84)/.05,0,1));
 const r=clamp(W*.36,170,560)*(1+.3*travel),F=r*2;
 const frontW=Math.min(W*.8,520),cb=frontW/2,ch=cb/1.5;
 fcs.forEach((c,i)=>{
  if(cAlpha<=0){c.classList.remove('on');c.tabIndex=-1;geo[i]=null;return}
  c.classList.add('on');
  const ph=(i-qe)*2*Math.PI/N,X=r*Math.sin(ph),Z=-r*Math.cos(ph),Y=-Z*.2;
  const sc=F/(F+Z),f=(Math.cos(ph)+1)/2;
  const sx=cx+X*sc,sy=cy+Y*sc,rot=-Math.sin(ph)*10;
  c.style.width=cb+'px';
  c.style.transform=`translate(${sx-cb/2}px,${sy-ch/2}px) scale(${sc}) rotate(${rot}deg)`;
  const op=cAlpha*(.25+.75*f**1.5);
  c.style.opacity=op;c.style.zIndex=Z<0?10+Math.round(-Z/r*20):1+Math.round(f*3);
  c.style.pointerEvents=op>.45?'auto':'none';
  geo[i]={sx,sy,w:cb*sc,h:ch*sc,op};
 });
 /* front card, caption, HUD */
 const ai=clamp(Math.round(q),0,N-1),near=1-Math.min(1,Math.abs(q-Math.round(q))*4);
 if(ai!==active){active=ai;const pr=P[ai];$('#hNum').textContent=pad(ai);$('#hOf').textContent='/ '+String(N).padStart(2,'0');$('#hName').textContent=pr.n;$('#hMeta').textContent=pr.sec+' · '+pr.y;fcs.forEach((c,i)=>c.tabIndex=i===ai?0:-1)}
 const g=geo[ai];
 if(g&&cAlpha>0){fcap.style.opacity=near*cAlpha*(q>=-.25&&q<=N-.75?1:0);fcap.style.transform=`translate(${g.sx}px,${g.sy+g.h/2+16}px) translateX(-50%)`}else fcap.style.opacity=0;
 const hA=clamp((p-.06)/.03,0,1)*(1-clamp((p-.84)/.04,0,1));
 hud.style.opacity=hA;hud.classList.toggle('on',hA>.5);
 $('#hBar').style.width=clamp((q+.3)/(N-.7),0,1)*100+'%';
 hint.style.opacity=clamp((p-.05)/.02,0,1)*(1-clamp((p-.12)/.04,0,1));
 /* dive into the sun */
 glow.style.opacity=ease(clamp((p-.88)/.07,0,1));
 fade.style.opacity=ease(clamp((p-.95)/.045,0,1));
}
const scrollToP=(p,behavior)=>{const top=scrollY+fl.getBoundingClientRect().top+p*(fl.offsetHeight-innerHeight);scrollTo({top,behavior:behavior||(reduce?'auto':'smooth')})};
const goToCard=(i,b)=>scrollToP(pOfCard(i),b);
$$('[data-launches]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if(reduce)$('#fallback').scrollIntoView();else goToCard(0)}));
$('#skip').onclick=()=>$('#about').scrollIntoView({behavior:reduce?'auto':'smooth'});
if(reduce){$('#fallback').style.display='block';space.querySelectorAll('.fc').forEach(c=>c.remove())}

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
 const old=sheet.querySelector('.ghost');if(old)old.remove();
 const src=elFor(i),w=src.getBoundingClientRect().width;
 const g=src.cloneNode(true);g.classList.add('ghost');g.classList.remove('fc','on');g.removeAttribute('data-i');g.tabIndex=-1;g.setAttribute('aria-hidden','true');g.style.cssText=`width:${w}px;opacity:1;visibility:visible`;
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
 setTimeout(()=>{const g=sheet.querySelector('.ghost');if(g)g.style.opacity=0},DUR*.25);
 setTimeout(()=>{caseIn.style.opacity=1;sheet.classList.add('scroll');sheet.querySelector('[data-close]').focus({preventScroll:true});busy=false},DUR*.8);
}
function closeCase(){
 if(busy||openI<0)return;busy=true;
 const i=openI,el=elFor(i);caseIn.style.opacity=0;sheet.classList.remove('scroll');sheet.scrollTop=0;
 caseEl.classList.remove('on');
 el.style.visibility='';const r=rectOf(el);el.style.visibility='hidden';
 const g=sheet.querySelector('.ghost');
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
  fill(ni);sheet.querySelector('.ghost').style.opacity=0;elFor(ni).style.visibility='hidden';
  sheet.scrollTop=0;caseIn.style.opacity=1;busy=false;
  sheet.querySelector('[data-close]').focus({preventScroll:true});
 },reduce?0:350);
}
document.addEventListener('click',e=>{const c=e.target.closest('.fc,.fb');if(c&&!c.classList.contains('ghost'))openCase(+c.dataset.i)});
caseIn.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeCase();else if(e.target.closest('[data-next]'))nextCase()});
caseEl.querySelector('.case-bg').onclick=closeCase;
document.addEventListener('keydown',e=>{
 if(openI>=0&&e.key==='Escape')closeCase();
 if(openI>=0&&e.key==='Tab'){const f=[...caseIn.querySelectorAll('button,[tabindex="0"]')];if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
});
