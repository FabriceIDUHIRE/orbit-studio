/* case study overlay (shared) */
const caseEl=$('#case'),sheet=$('#sheet'),caseIn=$('#caseIn');
let openI=-1,busy=false,srcEl=null;
const DUR=reduce?1:720,EASE='cubic-bezier(.75,0,.2,1)';
const ORB=window.ORB={onNext:null};
@@CASEHTML@@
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

/* page transitions: orange wipe from the click point */
const pt=$('#pt');
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;
 const href=a.getAttribute('href');if(!/^[a-z]+\.html(#[\w-]+)?$/.test(href))return;
 const cur=location.pathname.split('/').pop()||'index.html';
 if(href.split('#')[0]===cur){if(href.includes('#')){e.preventDefault();setMenu(false);const t=document.getElementById(href.split('#')[1]);if(t)t.scrollIntoView({behavior:reduce?'auto':'smooth'})}return}
 e.preventDefault();
 if(reduce){location.href=href;return}
 const x=e.clientX||innerWidth/2,y=e.clientY||innerHeight/2;
 pt.style.animation='none';pt.style.transition='none';pt.style.clipPath=`circle(0px at ${x}px ${y}px)`;pt.offsetWidth;
 pt.style.transition='clip-path .26s cubic-bezier(.6,0,.2,1)';pt.style.clipPath=`circle(150vmax at ${x}px ${y}px)`;
 setTimeout(()=>{location.href=href},240);
});
addEventListener('pageshow',e=>{if(e.persisted){pt.style.transition='none';pt.style.clipPath='circle(0px at 50% 50%)'}});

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
