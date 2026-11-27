/* form */
$('#form').addEventListener('submit',e=>{
 e.preventDefault();const v=$('#email').value.trim(),m=$('#fmsg'),f=$('#form');
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){m.textContent='Please enter a valid email address.';return}
 f.classList.add('launched');m.textContent='';
 setTimeout(()=>{f.classList.remove('launched');m.textContent='Thanks! This is a demo site, so nothing was sent.'},reduce?0:950);
});
