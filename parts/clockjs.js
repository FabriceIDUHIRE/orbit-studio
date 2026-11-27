/* clock */
const clk=$('#clock');const tick=()=>{try{clk.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Africa/Kigali'}).format(new Date())}catch(e){}};tick();setInterval(tick,15000);

