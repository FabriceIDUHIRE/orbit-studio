/* process cards */
const proc=$('#process'),pcs=$$('.pc'),rots=[-4,3,-3,4],reveal=$('#trailReveal'),ready=$('#ready');
function procFrame(p){
 if(reduce)p=1;
 pcs.forEach((c,i)=>{
  const s=i*.17,k=clamp((p-s)/.22,0,1),e=ease(k),side=i%2?1:-1;
  c.style.opacity=k>0?1:0;
  /* once landed, drop the 3D transform so the text renders crisp */
  c.style.transform=k>=1?`rotate(${rots[i]}deg)`:`translate3d(${(1-e)*side*120}px,${(1-e)*-105}vh,0) rotateX(${(1-e)*50}deg) rotate(${rots[i]+(1-e)*side*34}deg)`;
  c.classList.toggle('moving',k>0&&k<1);
  c.classList.toggle('on',k>=1&&(p<.92?Math.min(3,Math.floor((p-.17)/.17))===i:i===3));
 });
 reveal.style.strokeDashoffset=1-clamp((p-.12)/.66,0,1);
 ready.classList.toggle('show',p>.86);
}


