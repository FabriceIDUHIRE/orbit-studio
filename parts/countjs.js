/* count-up numbers */
const counted=new WeakSet();
const cio=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting||counted.has(e.target))return;counted.add(e.target);
 const el=e.target,to=+el.dataset.count,dec=+(el.dataset.dec||0),suf=el.dataset.suffix||'',t0=performance.now(),d=reduce?0:1400;
 const step=t=>{const k=d?clamp((t-t0)/d,0,1):1;el.textContent=(to*ease(k)).toFixed(dec)+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step);
}),{threshold:.6});
$$('[data-count]').forEach(el=>cio.observe(el));
