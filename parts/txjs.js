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
