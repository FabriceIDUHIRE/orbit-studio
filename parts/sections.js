/* studio: manifesto lights up word by word */
const man=$('#manifesto');
[...man.childNodes].forEach(n=>{
 if(n.nodeType===3){const frag=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){frag.append(t);return}const s=document.createElement('span');s.className='w';s.textContent=t;frag.append(s)});n.replaceWith(frag)}
 else n.classList.add('w');
});
const words=[...man.querySelectorAll('.w')];
let lastLit=-1;
function manFrame(){
 if(reduce){if(lastLit<0){words.forEach(w=>w.classList.add('lit'));lastLit=1}return}
 const r=man.getBoundingClientRect(),start=innerHeight*.9,end=innerHeight*.35;
 const pr=clamp((start-r.top)/(start-end+r.height*.6),0,1),n=Math.round(pr*words.length);
 if(n===lastLit)return;lastLit=n;words.forEach((w,i)=>w.classList.toggle('lit',i<n));
}
/* crew planets */
const crew=[['MK','Moise K.','Founder, strategy','#ff4b1f','#0c0c0c'],['AM','Ama M.','Brand lead','#0c0c0c','#fff'],['NU','Nadia U.','Engineering','#ffb29a','#0c0c0c'],['TO','Tobi O.','Motion & 3D','#e4e4df','#0c0c0c'],['JK','Jean K.','Product design','#ffffff','#0c0c0c'],['LI','Liza I.','Research','#ff4b1f','#0c0c0c'],['EH','Eric H.','Web','#0c0c0c','#fff']];
const tr=(cls,list,off)=>`<div class="track ${cls}">${list.map((c,i)=>{const a=off+i*2*Math.PI/list.length;return `<button class="mate" type="button" style="left:${50+50*Math.cos(a)}%;top:${50+50*Math.sin(a)}%;background:${c[3]};color:${c[4]}">${c[0]}<em><strong>${c[1]}</strong>${c[2]}</em></button>`}).join('')}</div>`;
$('#crew').innerHTML=tr('t2',crew.slice(3),.4)+tr('t1',crew.slice(0,3),-1.2)+`<div class="core"><div><b class="d">7</b><span>people, one crew</span></div></div>`;
/* count-up numbers */
const counted=new WeakSet();
const cio=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting||counted.has(e.target))return;counted.add(e.target);
 const el=e.target,to=+el.dataset.count,dec=+(el.dataset.dec||0),suf=el.dataset.suffix||'',t0=performance.now(),d=reduce?0:1400;
 const step=t=>{const k=d?clamp((t-t0)/d,0,1):1;el.textContent=(to*ease(k)).toFixed(dec)+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step);
}),{threshold:.6});
$$('[data-count]').forEach(el=>cio.observe(el));
/* services */
const SV=[['Brand identity','Naming · Logo · Voice','Names, logos, voice and the rules that keep them consistent from pitch deck to billboard.',['Naming','Logo system','Brand guidelines','Tone of voice','Launch assets']],['Product design','Research · UX · UI','Research, flows and UI for web and mobile apps that people learn in a single session.',['User research','Flows','UI design','Prototypes','Usability tests']],['Launch websites','Webflow · Next.js','Fast, animated marketing sites in Webflow or Next.js, handed over with a CMS your team can run.',['Art direction','Copywriting','Development','CMS setup','Analytics']],['Design systems','Figma · Code','Tokens, components and docs in Figma and in code, so your next hundred screens ship faster.',['Tokens','Components','Documentation','Code handoff']],['Motion & 3D','Films · Interactions','Product films, launch trailers and the small interactions that make an app feel alive.',['Launch films','3D renders','Micro-interactions','Lottie']],['Pitch & story','Decks · Narrative','Investor decks and narrative work that turn a product into a reason to believe.',['Narrative','Pitch deck','Data visuals','Demo day prep']]];
$('#slist').innerHTML=SV.map((s,i)=>`<li><button class="srow" type="button" aria-expanded="false" aria-controls="sb${i}" data-v="${i}"><span class="st d">${s[0]}</span><span class="stags">${s[1]}</span><span class="splus"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span></button><div class="sbody" id="sb${i}"><div><div class="sin"><p>${s[2]}</p><div class="chips">${s[3].map(c=>`<span>${c}</span>`).join('')}</div></div></div></div></li>`).join('');
$$('.srow').forEach(b=>b.addEventListener('click',()=>{const li=b.parentElement,o=!li.classList.contains('open');$$('#slist li.open').forEach(x=>{x.classList.remove('open');x.querySelector('.srow').setAttribute('aria-expanded','false')});li.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o))}));
const spv=$('#spv'),vis=$$('.vis');let sx=0,sy=0,stx=0,sty=0;
const canHover=matchMedia('(hover:hover) and (pointer:fine)').matches;
if(canHover){
 $('#slist').addEventListener('pointermove',e=>{stx=e.clientX+24;sty=e.clientY-110;const b=e.target.closest('.srow');if(!b)return;spv.classList.add('on');vis.forEach((v,i)=>v.classList.toggle('on',i===+b.dataset.v))});
 $('#slist').addEventListener('pointerleave',()=>spv.classList.remove('on'));
}
/* founders: transmissions */
const TX=[['AM','Aline M.','Co-founder, Tuesday','We came in with a spreadsheet of features and left with a product our users explain to each other.','Kigali · 2026'],['DO','David O.','CEO, Before Six','They shipped our site in five weeks. It still converts better than every variant we have tested since.','Nairobi · 2024'],['GU','Grace U.','Founder, Noon Skin','They argued with us in the best way. The brand is sharper because they pushed back.','Lagos · 2024']];
$('#txList').innerHTML=TX.map((t,i)=>`<button class="tx-tab" role="tab" type="button" aria-selected="${i===0}" data-t="${i}"><i>${t[0]}</i><div><b>${t[1]}</b><span>${t[2]}</span></div><u></u></button>`).join('');
$('#wave').innerHTML='<i></i>'.repeat(48);
const waveBars=$$('#wave i'),txQ=$('#txQ'),tabs=$$('.tx-tab');
let txI=0,txChar=0,txStart=0,txVisible=false,txTimer=0;
function txSet(i){txI=i;txChar=0;txStart=performance.now();tabs.forEach((t,k)=>{t.setAttribute('aria-selected',String(k===i));t.querySelector('u').style.width='0'});$('#txMeta').textContent=TX[i][4];if(reduce){txQ.textContent='“'+TX[i][3]+'”'}}
tabs.forEach(t=>t.addEventListener('click',()=>txSet(+t.dataset.t)));
new IntersectionObserver(es=>{txVisible=es[0].isIntersecting;if(txVisible&&!txStart)txSet(0)},{threshold:.4}).observe($('#voices'));
function txFrame(t){
 if(!txVisible||reduce)return;
 const q='“'+TX[txI][3]+'”',n=Math.min(q.length,Math.floor((t-txStart)/28));
 if(n!==txChar){txChar=n;txQ.innerHTML='';txQ.append(q.slice(0,n));const c=document.createElement('span');c.className='caret';txQ.append(c)}
 const typing=n<q.length;$('#wave').classList.toggle('live',typing);
 waveBars.forEach((b,i)=>b.style.height=(typing?20+Math.abs(Math.sin(t/90+i*.7)*Math.sin(t/230+i))*80:12+Math.sin(i*.5)*6)+'%');
 const done=(q.length*28),hold=6000,el=t-txStart-done;
 tabs[txI].querySelector('u').style.width=clamp(el/hold,0,1)*100+'%';
 if(el>hold)txSet((txI+1)%TX.length);
}
/* contact: sun follows the cursor, magnetic button */
const cta=$('#cta'),sun=$('#ctaSun'),mag=$('#mag');let sunX=.78,sunY=.25,stX=.78,stY=.25;
cta.addEventListener('pointermove',e=>{const r=cta.getBoundingClientRect();stX=(e.clientX-r.left)/r.width;stY=(e.clientY-r.top)/r.height});
cta.addEventListener('pointerleave',()=>{stX=.78;stY=.25});
mag.addEventListener('pointermove',e=>{if(reduce)return;const r=mag.getBoundingClientRect();mag.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});
mag.addEventListener('pointerleave',()=>mag.style.transform='');
function ctaFrame(){
 sunX+=(stX-sunX)*.06;sunY+=(stY-sunY)*.06;
 sun.style.transform=`translate(${sunX*cta.clientWidth}px,${sunY*cta.clientHeight}px)`;
 if(spv.classList.contains('on')){sx+=(stx-sx)*.2;sy+=(sty-sy)*.2;spv.style.left=sx+'px';spv.style.top=sy+'px'}
}
/* clock */
const clk=$('#clock');const tick=()=>{try{clk.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Africa/Kigali'}).format(new Date())}catch(e){}};tick();setInterval(tick,15000);
