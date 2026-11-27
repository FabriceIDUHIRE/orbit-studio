/* cursor */
const cur=$('#cur');let cx=0,cy=0,kx=0,ky=0;
const fine=matchMedia('(pointer:fine)').matches&&!reduce;
if(fine){
 addEventListener('pointermove',e=>{kx=e.clientX;ky=e.clientY;cur.style.opacity=1;cur.classList.toggle('big',!!e.target.closest('.wc')&&openI<0)});
 document.addEventListener('pointerleave',()=>cur.style.opacity=0);
}

