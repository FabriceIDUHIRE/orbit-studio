/* contact: sun follows the cursor, magnetic button */
const cta=$('#cta'),sun=$('#ctaSun'),mag=$('#mag'),sx0=innerWidth<700?.98:.78,sy0=innerWidth<700?.02:.25;let sunX=sx0,sunY=sy0,stX=sx0,stY=sy0;
cta.addEventListener('pointermove',e=>{const r=cta.getBoundingClientRect();stX=(e.clientX-r.left)/r.width;stY=(e.clientY-r.top)/r.height});
cta.addEventListener('pointerleave',()=>{stX=sx0;stY=sy0});
mag.addEventListener('pointermove',e=>{if(reduce)return;const r=mag.getBoundingClientRect();mag.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});
mag.addEventListener('pointerleave',()=>mag.style.transform='');
function ctaFrame(){
 sunX+=(stX-sunX)*.06;sunY+=(stY-sunY)*.06;
 sun.style.transform=`translate(${sunX*cta.clientWidth}px,${sunY*cta.clientHeight}px)`;
 if(spv.classList.contains('on')){sx+=(stx-sx)*.2;sy+=(sty-sy)*.2;spv.style.left=sx+'px';spv.style.top=sy+'px'}
}
