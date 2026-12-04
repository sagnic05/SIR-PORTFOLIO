/* Rendering, theme, certificate gallery and viewer.  */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],C=CONFIG;
const EDIT=/[?&]edit/.test(location.search);           // ?edit shows the expected file path on every empty slot
const root=document.documentElement;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- Theme (persisted, applied in <head> before paint) ---------- */
const themeBtn=$('#theme');
function applyTheme(t,save){root.dataset.theme=t;if(save){try{localStorage.setItem('theme',t)}catch(e){}}
  const a=t==='dark'?'Switch to light mode':'Switch to dark mode';themeBtn.setAttribute('aria-label',a);themeBtn.title=a;themeBtn.setAttribute('aria-pressed',String(t==='light'));
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='light'?'#EAF4FF':'#07152E'}
themeBtn.onclick=()=>{root.classList.add('no-trans');applyTheme(root.dataset.theme==='dark'?'light':'dark',true);requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.remove('no-trans')))};
applyTheme(root.dataset.theme==='light'?'light':'dark',false);

/* ---------- Stats + about highlights ---------- */
$('#stats').innerHTML=C.stats.map(s=>`<div class="rv"><b data-n="${s[0]}" data-s="${s[1]}">${s[0].toLocaleString()}${s[1]}</b><span>${s[2]}</span></div>`).join('');
$('#hl').innerHTML=[["10+","Years in IT infrastructure and networking"],["200–4,500","Team members led during election operations"],["3","Bihar, Maharashtra, Jammu & Kashmir"],["PMP","IIM Ranchi, February 2026"]]
  .map(h=>`<div class="rv"><dt>${h[0]}</dt><dd>${h[1]}</dd></div>`).join('');

/* ---------- Experience: career rail + timeline (all five entries) ---------- */
const yr=e=>+((e[2].match(/\d{4}/)||[0])[0]);
$('#rail').innerHTML=C.experience.map((e,i)=>({e,i,y:yr(e)})).sort((a,b)=>a.y-b.y||b.i-a.i)
  .map(x=>`<li class="rv"><a href="#job-${x.i}"><b>${x.y}</b><span>${esc(x.e[1])}</span><small>${esc(x.e[0].split(' · ')[0].split(',')[0])}</small></a></li>`).join('');
$('#tl').insertAdjacentHTML('beforeend',C.experience.map((e,i)=>{
  const [from,to]=e[2].split(' – ');
  return `<article class="job rv${i===0?' open':''}" id="job-${i}"><i class="dot" aria-hidden="true"></i>
  <div class="jd"><b>${from}</b><span>${to}</span></div>
  <div class="jc"><h3>${esc(e[1])}</h3><p class="co">${esc(e[0])}</p>
  <button type="button" aria-expanded="${i===0}" aria-controls="jb-${i}">${i===0?'Hide responsibilities':'Show responsibilities'}</button>
  <div class="jb" id="jb-${i}"><ul>${e[3].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div></article>`}).join(''));
$$('.job button').forEach(b=>b.onclick=()=>{const j=b.closest('.job'),o=j.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Hide responsibilities':'Show responsibilities'});

/* ---------- Expertise tabs ---------- */
const IC=['<path d="M4 20V8m8 12V4m8 16v-9"/>','<circle cx="12" cy="12" r="3"/><path d="M12 3v4m0 10v4M3 12h4m10 0h4"/>','<rect x="3" y="6" width="14" height="12" rx="2"/><path d="M17 10l4-2v8l-4-2"/>','<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/>'];
const cats=Object.keys(C.skills),tabs=$('#tabs');
function showCat(i){$$('button',tabs).forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});
  const s=$('#skills');s.classList.remove('sw');void s.offsetWidth;s.classList.add('sw');
  s.innerHTML=`<h3>${esc(cats[i])}</h3><ul>${C.skills[cats[i]].map((x,k)=>`<li style="--i:${k}">${esc(x)}</li>`).join('')}</ul>`}
cats.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[i]}</svg><span>${esc(c)}</span>`;b.onclick=()=>showCat(i);
  b.onkeydown=e=>{const n=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;if(n){e.preventDefault();const k=(i+n+cats.length)%cats.length;showCat(k);tabs.children[k].focus()}};tabs.append(b)});showCat(0);

/* ---------- Image slots: lazy, honest placeholders ---------- */
const CAM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.2"/></svg>';
const DOCI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 15h7"/><circle cx="12" cy="19" r="0"/></svg>';
const ph=(label,src,msg,ic)=>`<span class="ph">${ic||CAM}<b>${esc(label)}</b><small>${esc(msg)}</small>${EDIT?`<code>${esc(src)}</code>`:''}</span>`;
function fill(el){const [src,label,zoom,msg]=el._a;const i=new Image();i.alt=label;i.decoding='async';
  i.onload=()=>{el.textContent='';el.append(i);el.classList.add('has');
    if(zoom){el.dataset.src=src;el.dataset.label=label;el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','View '+label);el.onclick=()=>openLB(el);el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLB(el)}}}};
  i.onerror=()=>{el.classList.add('empty')};i.src=src}
const lio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){lio.unobserve(e.target);fill(e.target)}}),{rootMargin:'900px 0px'});
function lazy(el,src,label,zoom,msg){el._a=[src,label,zoom,msg];el.innerHTML=ph(label,src,msg,el.classList.contains('doc')?DOCI:'');lio.observe(el)}

/* ---------- Projects: ten case studies, four slots each ---------- */
$('#proj').innerHTML=C.projects.map((p,i)=>{const n=String(i+1).padStart(2,'0');
return `<article class="pr ${i%2?'flip':''}" id="proj-${i+1}">
  <span class="pn" aria-hidden="true">${n}</span>
  <div class="gal">${[1,2,3,4].map(k=>`<div class="slot s${k}" data-p="${i+1}" data-k="${k}"></div>`).join('')}</div>
  <div class="info glass"><p class="idx">Project ${n} of 10</p><h3>${esc(p[0])}</h3><p class="org">${esc(p[1])}</p>
  <p class="tags">${(C.projectTags[i]||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</p>
  <ul>${p[2].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></article>`}).join('');
$$('#proj .slot').forEach(s=>{const p=+s.dataset.p,n=+s.dataset.k;lazy(s,C.projectImage(p,n),`${C.projects[p-1][0]} — photo ${n}`,true,'Photo '+String(n).padStart(2,'0')+' to be added')});

/* ---------- Certificates & awards gallery (data-driven; filter chips) ---------- */
const KIND={certificate:'Certificate',award:'Award'};
const isPdf=f=>/\.pdf($|\?)/i.test(f);
function renderCerts(){const g=$('#certs');
  g.innerHTML=C.certificates.map((c,i)=>`<figure class="cert" data-k="${c.kind}"><div class="slot doc" data-i="${i}"></div>
   <figcaption><span class="kind">${KIND[c.kind]||'Document'}</span><h3>${esc(c.title)}</h3><p>${esc([c.issuer,c.date].filter(Boolean).join(' · '))}</p></figcaption></figure>`).join('')
   +`<figure class="cert add" data-k="add" aria-label="Space reserved for future certificates"><div class="slot doc"><span class="ph"><b>Next certificate</b><small>This space is reserved. New certificates are added in config.js.</small></span></div></figure>`;
  $$('.slot[data-i]',g).forEach(s=>{const c=C.certificates[+s.dataset.i];
    if(isPdf(c.file)){s.innerHTML=`<a class="pdf" href="${esc(c.file)}" target="_blank" rel="noopener"><b>PDF</b><small>Open ${esc(c.title)}</small></a>`;
      s.dataset.src=c.file;s.dataset.label=c.title;s.dataset.pdf='1';s.classList.add('has');s.tabIndex=0;s.setAttribute('role','button');s.setAttribute('aria-label','View '+c.title);s.onclick=e=>{e.preventDefault();openLB(s)};s.onkeydown=e=>{if(e.key==='Enter')openLB(s)}}
    else lazy(s,c.file,c.title,true,'Image not added yet')});
  filterCerts('all')}
function filterCerts(f){const g=$('#certs');let n=0;$$('.cert',g).forEach(c=>{const show=f==='all'||c.dataset.k===f||c.dataset.k==='add';c.hidden=!show;if(show&&c.dataset.k!=='add')n++});
  $$('.cbar button').forEach(b=>{const on=b.dataset.f===f;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  $('#ccount').textContent=n+(n===1?' item':' items')}
$$('.cbar button').forEach(b=>b.onclick=()=>filterCerts(b.dataset.f));renderCerts();

/* ---------- Education (exact resume details) ---------- */
$('#edu').innerHTML=C.education.map((e,i)=>`<li class="ed rv"><span class="sc"><b>${esc(e.score)}</b><i class="bar" style="--p:${parseFloat(e.score)/100}"></i></span><div><h3>${esc(e.title)}</h3><p class="in">${esc(e.inst)}</p><p class="pe">${esc(e.period)}</p></div></li>`).join('');

/* ---------- Viewer: images and PDFs, keyboard + swipe, focus returns to the opener ---------- */
let lbItems=[],lbI=0,lbFrom=null;const lb=$('#lb'),stage=$('#lbstage');
function lbShow(i,d){const it=lbItems[i];lbI=i;stage.classList.remove('sw');void stage.offsetWidth;stage.style.setProperty('--d',d||0);stage.classList.add('sw');
  stage.innerHTML=it.pdf?`<iframe src="${esc(it.src)}" title="${esc(it.label)}"></iframe>`:`<img src="${esc(it.src)}" alt="${esc(it.label)}">`;
  $('#lbcap').textContent=it.label;$('#lbn').textContent=lbItems.length>1?String(i+1).padStart(2,'0')+' / '+String(lbItems.length).padStart(2,'0'):'';lb.classList.toggle('single',lbItems.length<2)}
function openLB(el){lbFrom=el;const g=el.closest('.gal,.cg');
  lbItems=$$('.slot',g).filter(x=>x.dataset.src&&!x.closest('[hidden]')).map(x=>({src:x.dataset.src,label:x.dataset.label,pdf:!!x.dataset.pdf}));
  lbShow(Math.max(0,lbItems.findIndex(x=>x.src===el.dataset.src)));lb.hidden=false;root.classList.add('lb-on');$('.lb-x').focus()}
function closeLB(){lb.hidden=true;stage.innerHTML='';root.classList.remove('lb-on');if(lbFrom)lbFrom.focus()}
const step=d=>{if(lbItems.length>1)lbShow((lbI+d+lbItems.length)%lbItems.length,d)};
lb.onclick=e=>{if(e.target.closest('.lb-x')||e.target===lb||e.target===stage)closeLB();else if(e.target.closest('.lb-n'))step(1);else if(e.target.closest('.lb-p'))step(-1)};
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')closeLB();else if(e.key==='ArrowRight')step(1);else if(e.key==='ArrowLeft')step(-1);
  else if(e.key==='Tab'){const f=$$('button',lb).filter(b=>b.offsetParent);const a=document.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}}});
let tx=null;lb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>50)step(dx<0?1:-1)},{passive:true});

/* ---------- Resume (works from Live Server; warns only if the file is genuinely missing) ---------- */
$('#resume').onclick=async e=>{if(location.protocol==='file:')return;try{const r=await fetch(C.resume,{method:'HEAD'});if(!r.ok)throw 0}catch(_){e.preventDefault();alert('Resume PDF not found. Place it at '+C.resume)}};

/* ---------- Split text: headings by word, hero name by letter (revealed through masks) ---------- */
function splitWords(el){let n=0;(function walk(node){[...node.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}const w=document.createElement('span');w.className='w';const i=document.createElement('span');i.style.setProperty('--i',n++);i.textContent=t;w.append(i);f.append(w)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})})(el)}
$$('.disp').forEach(splitWords);
[['#n1',0],['#n2',5]].forEach(([s,o])=>{const el=$(s),t=el.textContent;el.textContent='';[...t].forEach((ch,i)=>{const c=document.createElement('span');c.className='c';c.style.setProperty('--i',o+i);c.textContent=ch;el.append(c)})});
