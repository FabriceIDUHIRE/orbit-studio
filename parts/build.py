import re,sys
sys.path.insert(0,'parts')
from pages import *
from about import *
R=lambda f:open('parts/'+f).read()

HEAD='''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..900&family=Inter:wght@400;500;600&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css">
<style>
{css}
</style>
</head>
<body data-page="{page}">
'''
NAV='''<nav class="nav" aria-label="Main">
 <a class="logo" href="index.html" aria-label="Orbit Studio home"><i class="orb"><s class="rb"></s><b></b><s class="rf"></s></i>orbit<span>studio</span></a>
 <ul>
  <li><a href="work.html" data-nav="work">Work</a></li>
  <li><a href="about.html" data-nav="about">About</a></li>
  <li><a href="studio.html" data-nav="studio">Studio</a></li>
  <li><a href="services.html" data-nav="services">Services</a></li>
  <li><a href="contact.html" data-nav="contact">Contact</a></li>
 </ul>
 <div class="nav-r"><a class="btn" href="contact.html">Start a project</a><button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span></span><span></span></button></div>
</nav>
<div class="menu" id="menu" hidden>
 <ul>
  <li><a class="big d" href="index.html" data-nav="home">Home</a></li>
  <li><a class="big d" href="work.html" data-nav="work">Work</a></li>
  <li><a class="big d" href="about.html" data-nav="about">About</a></li>
  <li><a class="big d" href="studio.html" data-nav="studio">Studio</a></li>
  <li><a class="big d" href="services.html" data-nav="services">Services</a></li>
  <li><a class="big d" href="contact.html" data-nav="contact">Contact</a></li>
 </ul>
 <div class="menu-f"><span>hello@orbit.studio</span><span><b data-clock>--:--</b> in Kigali</span></div>
</div>
'''
CTA='''<section class="band band-cta" id="contact">
 <div class="wrap">
  <div class="cta" id="cta">
   <div class="cta-sun orb" id="ctaSun" aria-hidden="true"><s class="rb"></s><b></b><s class="rf"></s><i class="moon" id="ctaMoon"></i></div>
   <span class="label" style="background:#1a1a1a;border-color:#333;color:#fff">Start a project</span>
   <h2 class="d" style="margin-top:20px">Got something that needs to leave the ground?</h2>
   <p>Tell us what you're building. We reply within one working day with a time to talk.</p>
   <form id="form" novalidate>
    <label for="email">Work email</label>
    <div class="frow"><input id="email" type="email" autocomplete="email" placeholder="you@startup.com" required><button class="btn or mag" id="mag" type="submit">Launch it ↗</button></div>
    <p id="fmsg" role="status"></p>
   </form>
  </div>
 </div>
</section>
'''
FOOT='''<footer>
 <div class="wrap ftop">
  <a class="fcall d" href="contact.html"><span>Ready when</span><span>you are →</span></a>
  <div class="fside">
   <div class="clock"><i></i><div><b data-clock>--:--</b><br>in Kigali. We're online.</div></div>
   <a class="fmail" href="mailto:hello@orbit.studio">hello@orbit.studio</a>
  </div>
 </div>
 <div class="wrap fgrid">
  <div><a class="logo footer-logo" href="index.html" aria-label="Orbit Studio home"><i class="orb"><s class="rb"></s><b></b><s class="rf"></s></i>orbit<span>studio</span></a><p style="color:#9a9a94;margin-top:14px;max-width:30ch">A launch studio for startups. KG 7 Ave, Kigali.</p></div>
  <div><h4>Pages</h4><ul><li><a href="work.html">Work</a></li><li><a href="about.html">About</a></li><li><a href="studio.html">Studio</a></li><li><a href="services.html">Services</a></li><li><a href="contact.html">Contact</a></li></ul></div>
  <div><h4>Services</h4><ul><li><a href="services.html#s-brand-identity">Brand</a></li><li><a href="services.html#s-product-design">Product</a></li><li><a href="services.html#s-launch-websites">Websites</a></li></ul></div>
  <div><h4>Elsewhere</h4><ul><li><a href="https://dribbble.com">Dribbble</a></li><li><a href="https://www.behance.net">Behance</a></li><li><a href="https://www.linkedin.com">LinkedIn</a></li></ul></div>
 </div>
 <div class="wrap fnote"><span>© 2026 Orbit Studio</span><span>Orbit Studio is a fictional company. Every name, project, quote and number here is sample content.</span></div>
</footer>
<div class="case" id="case" hidden role="dialog" aria-modal="true" aria-labelledby="cTitle">
 <div class="case-bg"></div>
 <div class="sheet" id="sheet"><div class="case-in" id="caseIn"></div></div>
</div>
<div class="cur" id="cur" aria-hidden="true"><span>Open</span></div>
<div class="pt" id="pt" aria-hidden="true"></div>
<script src="assets/site.js"></script>
'''
def page(fn,title,pg,css,body,js,cta=True):
    out=HEAD.format(title=title,css=css,page=pg)+NAV+'<main>\n'+body+(CTA if cta else '')+'</main>\n'+FOOT+'<script>\n{\n'+js+'\n}\n</script>\n</body>\n</html>\n'
    open('site/'+fn,'w').write(out)

# ---- shared css/js ----
open('site/assets/site.css','w').write(R('site_base.css')+'\n'+R('site_add.css')+'\n'+R('cases.css'))
ov=R('overlayjs.js'); case_fn=ov[ov.index('function caseHTML'):ov.index('function setSheet')]
case_fn=case_fn.replace("<button class=\"cbtn\" type=\"button\" data-next>Next</button>","<button class=\"cbtn\" type=\"button\" data-next>Next</button>")
site_js=R('helpers.js')+R('cardm.js')+R('site_tail.js').replace('@@CASEHTML@@',R('cases.js'))
open('site/assets/site.js','w').write(site_js)

# ---- home ----
hb=R('home_body.html')
flight=hb[hb.index('<section class="flight"'):hb.index('<section class="studio"')]
flight=flight.replace('Click to open','Click to explore').replace('     <span class="label">Booking launches for Q1 2027</span>\n','').replace('Perihelion: our launches','Orbit Studio: our launches').replace('Perihelion is a brand','Orbit Studio is a brand')
proc=hb[hb.index('<section class="proc"'):hb.index('<section class="band dark" id="services">')]
svc=hb[hb.index('<section class="band dark" id="services">'):hb.index('<section class="band tx"')]
svc=svc.replace('<ol class="slist" id="slist"></ol>','<ol class="slist" id="slist"></ol>\n  <a class="btn or" href="services.html" style="margin-top:40px">All services and pricing →</a>')
svc=re.sub(r'<div class="spv" id="spv" aria-hidden="true">.*?\n</div>\n','<div class="spv" id="spv" aria-hidden="true"></div>\n',svc,flags=re.S)
tx=hb[hb.index('<section class="band tx"'):hb.index('<section class="band" id="contact">')]
studio='''<section class="studio" id="about">
 <div class="wrap studio-grid">
  <div class="st-copy">
   <span class="label">The studio</span>
   <h2 class="d">A small crew for big launches</h2>
   <p class="lead">Seven designers and engineers in Kigali. The people who pitch the work do the work.</p>
   <a class="btn" href="studio.html" style="margin-top:24px">Meet the crew →</a>
   <div class="nums">
    <div class="num dk" data-rv><b class="d" data-count="140" data-suffix="+">0</b><p>launches since 2019</p></div>
    <div class="num or" data-rv="2"><b class="d" data-count="6" data-suffix=" wks">0</b><p>average from kickoff to live</p></div>
    <div class="num" data-rv="3"><b class="d" data-count="3.2" data-dec="1" data-suffix="×">0</b><p>average lift in sign-ups after a relaunch</p></div>
    <div class="num" data-rv="4"><b class="d" data-count="0">0</b><p>account managers between you and us</p><svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="60" rx="46" ry="14" fill="none" stroke="#0c0c0c" stroke-opacity=".45" stroke-width="1.5" transform="rotate(-18 60 60)"/><circle cx="60" cy="60" r="22" fill="#ff4b1f"/><path d="M14 60 A46 14 0 0 0 106 60" fill="none" stroke="#0c0c0c" stroke-width="1.5" transform="rotate(-18 60 60)"/></svg></div>
   </div>
  </div>
  <div class="crew" aria-label="The crew. Hover a planet to meet them."></div>
 </div>
</section>
'''
home_css=R('home_flight.css')+R('wheel.css')+R('home_proc.css')+R('home_tx.css')+'''
/* studio teaser */
.studio{padding-block:clamp(80px,11vw,150px) clamp(48px,7vw,90px)}
.studio-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:clamp(28px,5vw,72px);align-items:center}
.st-copy h2.d{font-size:clamp(34px,4.4vw,64px);max-width:min(100%,16ch)}
.st-copy .nums{margin-top:40px}
@media(max-width:900px){.studio-grid{grid-template-columns:minmax(0,1fr)}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.hero-ui h1 span b,.badge svg{animation:none}.flight{height:auto}.fl-stick{position:relative}}
'''
home_js=R('flightjs.js').replace("cardHTML(p,i,'fc','tabindex=\"-1\"')","cardHTML(p,i,'fc','tabindex=\"-1\"').replace('data-i=','data-go=').replace('Open the','Spin to the')")+R('wheel.js')+R('procjs.js')+R('txjs.js')+'''
ORB.onNext=i=>{if(reduce&&!document.querySelector('#work'))return $$('.fb')[i];wGoTo(i,'auto');wLast=-1;wheelFrame(prog(work));return wcards[i]};
const prog=el=>{const r=el.getBoundingClientRect(),d=r.height-innerHeight;return d>0?clamp(-r.top/d,0,1):0};
function frame(t){flightFrame(t);wheelFrame(prog(work));procFrame(prog(proc));txFrame(t);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
'''
home_js=home_js.replace("$('#skip').onclick=()=>$('#about').scrollIntoView({behavior:reduce?'auto':'smooth'});","$('#skip').onclick=()=>$('#about').scrollIntoView({behavior:reduce?'auto':'smooth'});")
page('index.html','Orbit Studio · Launch studio for startups','home',home_css,flight+R('wheel.html')+studio+proc+svc+tx,home_js)
page('work.html','Orbit Studio · Work','work',WORK_CSS,WORK_BODY,WORK_JS)
page('studio.html','Orbit Studio · Studio','studio',STUDIO_CSS,STUDIO_BODY,STUDIO_JS)
page('services.html','Orbit Studio · Services','services',SERVICES_CSS,SERVICES_BODY,SERVICES_JS)
page('about.html','Orbit Studio · About','about',ABOUT_CSS,ABOUT_BODY,ABOUT_JS)
page('contact.html','Orbit Studio · Contact','contact',CONTACT_CSS,CONTACT_BODY,CONTACT_JS,cta=False)
print('built')
