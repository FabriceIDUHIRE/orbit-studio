/* launch wheel: where case studies open */
const work=$('#work'),wstage=$('#wstage');
wstage.innerHTML=P.map((p,i)=>cardHTML(p,i,'')).join('');
const wcards=[...wstage.querySelectorAll('.wc')];
let wW=0,wH=0,wActive=-1,wLast=-1;
const wro=new ResizeObserver(()=>{wW=wstage.clientWidth;wH=wstage.clientHeight;wLast=-1});wro.observe(wstage);
function wheelFrame(p){
 if(p===wLast)return;wLast=p;
 const mob=wW<760,cw=mob?Math.min(wW*.8,340):clamp(wW*.34,300,470),ch=cw/1.5;
 const R=mob?wH*1.35:Math.max(wH*1.2,820),fx=mob?wW/2:wW*.67,cy=mob?wH*.62:wH/2,cx=fx-R,step=(ch+(mob?22:30))/R,off=p*(N-1);
 wcards.forEach((c,i)=>{
  const d=i-off,a=d*step,ad=Math.abs(d),x=cx+R*Math.cos(a),y=cy+R*Math.sin(a),s=1-Math.min(ad,3)*.07;
  c.style.width=cw+'px';
  c.style.transform=`translate(${x-cw/2}px,${y-ch/2}px) rotate(${a}rad) scale(${s})`;
  c.style.opacity=ad>3.4?0:1-Math.min(ad,3)*.2;
  c.style.zIndex=100-Math.round(ad*10);
  c.tabIndex=ad<.5?0:-1;
 });
 const a=clamp(Math.round(off),0,N-1);
 if(a!==wActive){wActive=a;const pr=P[a];$('#wNum').textContent=pad(a);$('#wOf').textContent='/ '+String(N).padStart(2,'0');$('#wName').textContent=pr.n;$('#wMeta').textContent=pr.sec+' · '+pr.y;$('#wTag').textContent=pr.tag}
 $('#wBar').style.width=(p*100)+'%';
}
const wGoTo=(i,behavior)=>{const top=scrollY+work.getBoundingClientRect().top+(i/(N-1))*(work.offsetHeight-innerHeight)+2;scrollTo({top,behavior:behavior||(reduce?'auto':'smooth')})};
$('#wPrev').onclick=()=>wGoTo(Math.max(0,wActive-1));
$('#wNext').onclick=()=>wGoTo(Math.min(N-1,wActive+1));
$('#wOpen').onclick=()=>openCase(wActive,wcards[wActive]);
/* hero cards don't open: they fly you to the wheel, spun to that project */
document.addEventListener('click',e=>{
 const c=e.target.closest('.fc[data-go]');if(!c)return;
 const i=+c.dataset.go;wGoTo(i);
 const t=wcards[i];setTimeout(()=>{t.classList.remove('ping');t.offsetWidth;t.classList.add('ping')},reduce?0:900);
});
