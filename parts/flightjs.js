/* flight */
const fl=$('#top'),stick=$('#flStick'),heroUI=$('#heroUI'),slot=$('#slot'),cv=$('#stars'),cx2=cv.getContext('2d');
const ringBack=$('#ringBack'),ringFront=$('#ringFront'),planet=$('#planet'),fcap=$('#fcap'),hud=$('#hud'),hint=$('#hint');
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
const Q0=.06,Q1=.78,QA=-.7,QB=N-1+.45;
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
 const S=lerp(slotR.s,S0,a),cx=lerp(slotR.x,W/2,a),cy=lerp(slotR.y,H*(W<700?.36:.38),a);
 const travel=ease(clamp((p-.06)/(Q1-.06),0,1));
 const exit=ease(clamp((p-.8)/.17,0,1)),zf=1-exit;
 const ps=(1+.45*travel)*zf+.0001;
 const k=S*ps/1000;
 const ox=cx-500*k,oy=cy-500*k;
 ringBack.style.transform=ringFront.style.transform=`translate(${ox}px,${oy}px) scale(${k})`;
 const pk=k,pox=cx-250*pk,poy=cy-250*pk;
 planet.style.transform=`translate(${pox}px,${poy}px) scale(${pk})`;
 space.style.opacity=1-clamp((exit-.75)/.25,0,1);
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
 const sa=clamp((p-.02)/.06,0,1)*zf;
 if(sa>0){cx2.fillStyle='#0c0c0c';for(const s of stars){let z=(s.z-p*4)%1;if(z<0)z+=1;z=z*.95+.05;const X=W/2+s.x/z*W*.35,Y=cy+s.y/z*H*.35;if(X<0||X>W||Y<0||Y>H)continue;cx2.globalAlpha=sa*(1-z)*.45;cx2.beginPath();cx2.arc(X,Y,(1-z)*2.6+.3,0,6.283);cx2.fill();}cx2.globalAlpha=1;}
 /* flying launches: planets orbiting the sun, scroll-driven */
 const q=qOf(p),qe=hold(q);
 const cAlpha=clamp((p-.04)/.04,0,1)*(1-clamp(exit/.7,0,1));
 const r0=clamp(W*.32,150,460)*(1+.1*travel),r=r0*(.15+.85*zf),F=r0*2;
 const frontW=(W<700?Math.min(W*.58,260):Math.min(W*.3,320,H*.34))*(.3+.7*zf),cb=frontW/2,ch=cb/1.5;
 const pr=S*ps/4,dy=pr+frontW/3+14;
 fcs.forEach((c,i)=>{
  if(cAlpha<=0){c.classList.remove('on');c.tabIndex=-1;geo[i]=null;return}
  c.classList.add('on');
  const ph=(i-qe)*2*Math.PI/N,X=r*Math.sin(ph),Z=-r*Math.cos(ph),Y=-Z*dy/(2*r);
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
 const hA=clamp((p-.06)/.03,0,1)*(1-clamp((p-.78)/.03,0,1));
 hud.style.opacity=hA;hud.classList.toggle('on',hA>.5);
 $('#hBar').style.width=clamp((q+.3)/(N-.7),0,1)*100+'%';
 hint.style.opacity=clamp((p-.05)/.02,0,1)*(1-clamp((p-.12)/.04,0,1));
 /* dive into the sun */
}
const scrollToP=(p,behavior)=>{const top=scrollY+fl.getBoundingClientRect().top+p*(fl.offsetHeight-innerHeight);scrollTo({top,behavior:behavior||(reduce?'auto':'smooth')})};
const goToCard=(i,b)=>scrollToP(pOfCard(i),b);
$$('[data-launches]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if(reduce)$('#fallback').scrollIntoView();else goToCard(0)}));
$('#skip').onclick=()=>$('#about').scrollIntoView({behavior:reduce?'auto':'smooth'});
if(reduce){$('#fallback').style.display='block';space.querySelectorAll('.fc').forEach(c=>c.remove())}

