/* Motion layer: cinematic intro, reveals, one rAF-throttled scroll pass, nav indicator.
   Silent by design. Everything sleeps when off-screen, hidden or reduced-motion. */
const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
const reduce=window.__reduce===true,docEl=document.documentElement;
const coarse=!matchMedia('(hover:hover) and (pointer:fine)').matches;

/* ---------------- Intro ---------------- */
const INTRO_HTML=Q('#intro')?Q('#intro').outerHTML:'';let introTimer=0;
const setInert=v=>[...document.body.children].forEach(e=>{if(e.id!=='intro'&&e.tagName!=='SCRIPT')e.toggleAttribute('inert',v)});
function openCurtain(){const intro=Q('#intro');if(!intro||intro.classList.contains('open'))return;clearTimeout(introTimer);
  intro.classList.add('open');docEl.classList.add('hero-in');scrollTo({top:0,behavior:'instant'});
  setTimeout(()=>{setInert(false);docEl.classList.remove('intro-on');intro.remove();Q('#main').focus({preventScroll:true})},reduce?250:1300)}
function runIntro(){const intro=Q('#intro');if(!intro)return;setInert(true);Q('#skip').onclick=openCurtain;Q('#skip').focus({preventScroll:true});
  requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!intro.isConnected)return;intro.classList.add('run');introTimer=setTimeout(openCurtain,reduce?1600:7400)}))}
function replayIntro(){if(Q('#intro'))return;docEl.classList.remove('hero-in');docEl.classList.add('intro-on');document.body.insertAdjacentHTML('afterbegin',INTRO_HTML);scrollTo({top:0,behavior:'instant'});runIntro()}
Q('#replay').onclick=replayIntro;
if(Q('#intro'))runIntro();else{docEl.classList.remove('intro-on');docEl.classList.add('hero-in')}
// Failsafe: the page can never stay locked behind the intro
setTimeout(()=>{if(docEl.classList.contains('intro-on')&&Q('#intro')&&!Q('#intro').classList.contains('open'))openCurtain()},9000);

/* ---------------- Reveals + count-up (IntersectionObserver, unobserved after first use) ---------------- */
function count(b){const n=+b.dataset.n,s=b.dataset.s;if(reduce){b.textContent=(b.dataset.p||'')+n.toLocaleString()+s;return}let t0;const f=t=>{t0=t0||t;const k=Math.min((t-t0)/1400,1),e=1-Math.pow(1-k,3);b.textContent=(b.dataset.p||'')+Math.round(n*e).toLocaleString()+s;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');const b=e.target.querySelector('[data-n]');if(b)count(b);rio.unobserve(e.target)}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
QA('.rv,.pr,.ed,.job,.cert').forEach(el=>rio.observe(el));
if(!('IntersectionObserver' in window))QA('.rv,.pr,.ed,.job,.cert').forEach(e=>e.classList.add('in'));
setTimeout(()=>QA('.rv:not(.in),.pr:not(.in),.ed:not(.in),.job:not(.in),.cert:not(.in)').forEach(e=>{if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')}),2500);
// Filtering the gallery should never leave cards invisible
new MutationObserver(()=>QA('.cert:not([hidden])').forEach(e=>e.classList.add('in'))).observe(Q('#certs'),{attributes:true,subtree:true,attributeFilter:['hidden']});

/* ---------------- Career rail follows the entry in view ---------------- */
const rl=QA('#rail a');
const jio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)rl.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-35% 0px -55% 0px'});
QA('.job').forEach(j=>jio.observe(j));

/* ---------------- Ambient animation only while its section is on screen ---------------- */
const aio=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('live',e.isIntersecting)),{threshold:0});
QA('.hero,.contact,.numbers,.ticker,.cover').forEach(s=>aio.observe(s));
document.addEventListener('visibilitychange',()=>docEl.classList.toggle('paused',document.hidden));

/* ---------------- Navigation: active section + sliding glass indicator ---------------- */
const menu=Q('#menu'),links=QA('#menu a'),ind=Q('#ind'),nav=Q('#nav');
const map={numbers:'home',ticker:'home'};
function setActive(id){id=map[id]||id;let on=null;links.forEach(a=>{const m=a.getAttribute('href')==='#'+id;a.classList.toggle('on',m);if(m){a.setAttribute('aria-current','true');on=a}else a.removeAttribute('aria-current')});moveInd(on)}
function moveInd(a){if(!a||!ind||innerWidth<1180){ind&&(ind.style.opacity=0);return}ind.style.opacity=1;ind.style.width=a.offsetWidth+'px';ind.style.transform=`translate3d(${a.offsetLeft}px,0,0)`}
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:'-45% 0px -50% 0px'});
QA('main section').forEach(s=>sio.observe(s));
addEventListener('resize',()=>moveInd(links.find(a=>a.classList.contains('on'))));
document.fonts&&document.fonts.ready.then(()=>moveInd(links.find(a=>a.classList.contains('on'))));
const burger=Q('#burger');
function menuOpen(v){nav.classList.toggle('open',v);docEl.classList.toggle('menu-open',v&&innerWidth<1180);burger.setAttribute('aria-expanded',v);burger.setAttribute('aria-label',v?'Close menu':'Open menu')}
burger.onclick=()=>menuOpen(!nav.classList.contains('open'));menu.onclick=e=>{if(e.target.closest('a'))menuOpen(false)};
addEventListener('keydown',e=>{if(e.key==='Escape')menuOpen(false)});
addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.target.closest('#menu,#burger'))menuOpen(false)});
// Career rail links open the matching entry
QA('#rail a').forEach(a=>a.addEventListener('click',()=>{const j=Q(a.getAttribute('href'));if(j&&!j.classList.contains('open'))j.querySelector('button').click()}));
Q('#cue').addEventListener('click',e=>{e.preventDefault();const t=Q('#numbers');scrollTo({top:t.getBoundingClientRect().top+scrollY-70,behavior:reduce?'auto':'smooth'})});
Q('#top').onclick=()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'});

/* ---------------- One scroll pass (rAF-throttled, passive). Reads scrollY; writes transforms on a few elements only. ---------------- */
const bar=Q('#bar'),btt=Q('#top'),ring=Q('#top circle'),n1=Q('#n1'),n2=Q('#n2'),port=Q('#portrait'),tl=Q('#tl'),tlFill=Q("#tlfill"),hero=Q('#home');
let heroVis=true,expVis=false,tick=0,docH=0;
new IntersectionObserver(es=>es.forEach(e=>heroVis=e.isIntersecting)).observe(hero);
new IntersectionObserver(es=>es.forEach(e=>expVis=e.isIntersecting),{rootMargin:'20% 0px'}).observe(tl);
const measure=()=>{docH=docEl.scrollHeight-innerHeight};
new ResizeObserver(measure).observe(document.body);addEventListener('load',measure);
const par=!reduce&&!coarse&&docEl.dataset.perf!=='lite';
if(ring)ring.style.strokeDasharray='1';
function frame(){tick=0;const y=scrollY,p=docH>0?Math.min(1,y/docH):0;
  bar.style.transform=`scaleX(${p})`;if(ring)ring.style.strokeDashoffset=1-p;
  btt.classList.toggle('show',y>innerHeight*.8);
  if(par&&heroVis){n1.style.transform=`translate3d(0,${(y*-.07).toFixed(1)}px,0)`;n2.style.transform=`translate3d(0,${(y*.05).toFixed(1)}px,0)`;port.style.transform=`translate3d(0,${(y*.04).toFixed(1)}px,0)`}
  if(expVis){const r=tl.getBoundingClientRect(),k=Math.max(0,Math.min(1,(innerHeight*.62-r.top)/r.height));tlFill.style.transform=`scaleY(${k.toFixed(3)})`}}
let sT=0;addEventListener('scroll',()=>{if(!tick){tick=1;requestAnimationFrame(frame)}
  // ambient background drift pauses while the page is actively scrolling, so scrolling gets the whole frame budget
  if(!sT)docEl.classList.add('scrolling');clearTimeout(sT);sT=setTimeout(()=>{sT=0;docEl.classList.remove('scrolling')},160)},{passive:true});
frame();
