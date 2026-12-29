/* Rendering, theme, certificate gallery and viewer.  */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],C=CONFIG;
const root=document.documentElement;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- Theme (persisted, applied in <head> before paint) ---------- */
const themeBtn=$('#theme');
function applyTheme(t,save){root.dataset.theme=t;if(save){try{localStorage.setItem('theme',t)}catch(e){}}
  const a=t==='dark'?'Switch to light mode':'Switch to dark mode';themeBtn.setAttribute('aria-label',a);themeBtn.title=a;themeBtn.setAttribute('aria-pressed',String(t==='light'));
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='light'?'#EAF4FF':'#07152E'}
themeBtn.onclick=()=>{const next=root.dataset.theme==='dark'?'light':'dark';
  if(document.startViewTransition&&!window.__reduce){try{document.startViewTransition(()=>applyTheme(next,true));return}catch(e){}}
  root.classList.add('no-trans');applyTheme(next,true);requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.remove('no-trans')))};
applyTheme(root.dataset.theme==='light'?'light':'dark',false);

/* ---------- Stats + about highlights ---------- */
$('#stats').innerHTML=C.stats.map((s,i)=>`<div class="rv st${i}"><b data-n="${s[0]}" data-s="${s[1]}" data-p="${s[3]||''}">${s[3]||''}${s[0].toLocaleString()}${s[1]}</b><span>${s[2]}</span></div>`).join('')+`<a class="rv stR" href="#coverage"><small>Geographical coverage</small><em>${C.coverage.map(c=>c.name).join(' · ')}</em><span>Election, Data Centre and Command Centre projects →</span></a>`;


/* ---------- Experience: career rail + timeline (all five entries) ---------- */
const yr=e=>+((e[2].match(/\d{4}/)||[0])[0]);
$('#rail').innerHTML=C.experience.map((e,i)=>({e,i,y:yr(e)})).sort((a,b)=>a.y-b.y||b.i-a.i)
  .map(x=>`<li class="rv"><a href="#job-${x.i}"><b>${x.y}</b><span>${esc(x.e[1])}</span><small>${esc(x.e[0].split(' · ')[0].split(',')[0])}</small></a></li>`).join('');
$('#tl').insertAdjacentHTML('beforeend',C.experience.map((e,i)=>{
  const [from,to]=e[2].split(' – ');
  return `<article class="job rv${i===0?' open':''}" id="job-${i}"><i class="dot" aria-hidden="true"></i><span class="jn" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>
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
const ph=(label,msg,ic)=>`<span class="ph">${ic||CAM}<b>${esc(label)}</b><small>${esc(msg)}</small></span>`;
function fill(el){const [src,label,zoom,msg]=el._a;const i=new Image();i.alt=label;i.decoding='async';
  i.onload=()=>{el.textContent='';el.append(i);el.classList.add('has');
    if(zoom){el.dataset.src=src;el.dataset.label=label;el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','View '+label);el.onclick=()=>openLB(el);el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLB(el)}}}};
  i.onerror=()=>{el.classList.add('empty')};i.src=src}
const lio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){lio.unobserve(e.target);fill(e.target)}}),{rootMargin:'900px 0px'});
function lazy(el,src,label,zoom,msg){el._a=[src,label,zoom,msg];el.innerHTML=ph(label,msg,el.classList.contains('doc')?DOCI:'');if(src)lio.observe(el)}

/* ---------- Projects: ten case studies, four slots each ---------- */
$('#proj').innerHTML=C.projects.map((p,i)=>{const n=String(i+1).padStart(2,'0');
return `<article class="pr v${i%4} ${i%2?'flip':''}" id="proj-${i+1}">
  <span class="pn" aria-hidden="true">${n}</span>
  <div class="gal">${[1,2,3,4].map(k=>`<div class="slot s${k}" data-p="${i+1}" data-k="${k}"></div>`).join('')}</div>
  <div class="info glass"><p class="idx">Project ${n} of 10</p><h3>${esc(p[0])}</h3><p class="org">${esc(p[1])}</p>
  <p class="tags">${(C.projectTags[i]||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</p>
  <p class="pcap">${(C.projectCats[i]||[]).map(id=>esc(C.capabilities.find(c=>c.id===id).title)).join(' · ')}</p>
  <ul>${p[2].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></article>`}).join('');
$$('#proj .slot').forEach(s=>{const p=+s.dataset.p,n=+s.dataset.k,m=C.projectImage(p,n);lazy(s,m&&m.src,(m&&m.caption)||`${C.projects[p-1][0]} — photo ${n}`,true,'Photo '+String(n).padStart(2,'0'))});

/* ---------- Certificates & awards gallery (data-driven; filter chips) ---------- */
const KIND={certificate:'Certificate',award:'Award'};
const isPdf=f=>/\.pdf($|\?)/i.test(f);
function renderCerts(){const g=$('#certs');
  g.innerHTML=C.certificates.map((c,i)=>`<figure class="cert" data-k="${c.kind}"><div class="slot doc" data-i="${i}"></div>
   <figcaption><span class="kind">${KIND[c.kind]||'Document'}</span><h3>${esc(c.title)}</h3><p>${esc([c.issuer,c.date].filter(Boolean).join(' · '))}</p></figcaption></figure>`).join('');
  $$('.slot[data-i]',g).forEach(s=>{const c=C.certificates[+s.dataset.i];
    if(c.image&&isPdf(c.image)){s.innerHTML=`<a class="pdf" href="${esc(c.image)}" target="_blank" rel="noopener"><b>PDF</b><small>Open ${esc(c.title)}</small></a>`;
      s.dataset.src=c.image;s.dataset.label=c.title;s.dataset.pdf='1';s.classList.add('has');s.tabIndex=0;s.setAttribute('role','button');s.setAttribute('aria-label','View '+c.title);s.onclick=e=>{e.preventDefault();openLB(s)};s.onkeydown=e=>{if(e.key==='Enter')openLB(s)}}
    else lazy(s,c.image,c.title,true,'Document preview')});
  filterCerts('all')}
function filterCerts(f){const g=$('#certs');let n=0;$$('.cert',g).forEach(c=>{const show=f==='all'||c.dataset.k===f;c.hidden=!show;if(show)n++});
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

/* ---------- Toast + resume links: any PDF link checks the file once and fails gracefully ---------- */
let toastT=0;function toast(msg){const t=$('#toast');t.textContent=msg;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,5200)}
const pdfOk={};
document.addEventListener('click',async e=>{const a=e.target.closest('a[href$=".pdf"]');if(!a||location.protocol==='file:')return;const u=a.getAttribute('href');if(pdfOk[u]===true)return;
  e.preventDefault();if(pdfOk[u]===undefined){try{const r=await fetch(u,{method:'HEAD'});pdfOk[u]=r.ok}catch(_){pdfOk[u]=false}}
  if(!pdfOk[u]){toast('The resume file could not be found. Please place it at '+u+'.');return}
  if(a.hasAttribute('download')){const d=document.createElement('a');d.href=u;d.download='';document.body.append(d);d.click();d.remove()}else window.open(u,'_blank','noopener')});

/* ---------- Split text: headings by word, hero name by letter (revealed through masks) ---------- */
function splitWords(el){let n=0;(function walk(node){[...node.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}const w=document.createElement('span');w.className='w';const i=document.createElement('span');i.style.setProperty('--i',n++);i.textContent=t;w.append(i);f.append(w)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})})(el)}
$$('.disp').forEach(splitWords);
[['#n1',0],['#n2',5]].forEach(([s,o])=>{const el=$(s),t=el.textContent;el.textContent='';[...t].forEach((ch,i)=>{const c=document.createElement('span');c.className='c';c.style.setProperty('--i',o+i);c.textContent=ch;el.append(c)})});


/* ---------- Capabilities: bento of 12 areas in three groups (management / infrastructure / operations) ---------- */
const CAPS=C.capabilities,GROUPS={management:['Management','Planning, coordination and delivery'],infrastructure:['Infrastructure & Networks','Systems, networks and data centres'],operations:['Operations','Monitoring, election technology and field work']};
const XI={pm:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 14l2 2 4-4"/>',itpm:'<path d="M4 6h9M4 12h14M4 18h7"/><circle cx="18" cy="6" r="2"/><circle cx="15" cy="18" r="2"/>',infra:'<rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M8 7h.01M8 17h.01"/>',netadmin:'<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v5M12 12l-6 5M12 12l6 5"/>',dc:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',net:'<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>',cc:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',election:'<circle cx="12" cy="12" r="2"/><path d="M7.5 7.5a6 6 0 000 9M16.5 7.5a6 6 0 010 9M4.5 4.5a10 10 0 000 15M19.5 4.5a10 10 0 010 15"/>',cctv:'<path d="M3 8h12l4-2v10l-4-2H3z"/><circle cx="8" cy="11" r="1.5"/>',rail:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 20l-2 2M15 20l2 2M9 14h.01M15 14h.01"/>',trouble:'<path d="M14.5 6.5a4 4 0 00-5 5L4 17l3 3 5.5-5.5a4 4 0 005-5l-2.5 2.5-2-.5-.5-2z"/>',field:'<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'};
const xi=id=>`<svg class="xi" viewBox="0 0 24 24" aria-hidden="true">${XI[id]||''}</svg>`;
$('#xb').innerHTML=Object.keys(GROUPS).map(g=>`<div class="xg ${g} rv"><p class="xl"><b>${esc(GROUPS[g][0])}</b><span>${esc(GROUPS[g][1])}</span></p><div class="xt-w">${CAPS.map((c,i)=>c.group===g?`<button type="button" class="xt" role="tab" id="cap-${c.id}" aria-selected="false" data-i="${i}"><span class="xt-h"><i>${String(i+1).padStart(2,'0')}</i>${xi(c.id)}</span><span>${esc(c.title)}</span></button>`:'').join('')}</div></div>`).join('');
const projsOf=id=>C.projectCats.map((cs,i)=>cs.includes(id)?i:-1).filter(i=>i>=0);
function showCap(i,scroll){const c=CAPS[i];$$('#xb .xt').forEach(b=>{const on=+b.dataset.i===i;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
  const rel=projsOf(c.id);const p=$('#cappanel');p.classList.remove('sw');void p.offsetWidth;p.classList.add('sw');
  p.innerHTML=`<div class="cp-l"><p class="idx">${xi(c.id)}${esc(GROUPS[c.group][0])} · ${String(i+1).padStart(2,'0')} / ${CAPS.length}</p><h3>${esc(c.title)}</h3><p class="sum">${esc(c.summary)}</p></div>
  <div class="cp-r"><ul>${c.points.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
  <div class="rel"><span>${rel.length?'Related projects':'Projects'}</span>${rel.map(k=>`<button type="button" data-cat="${c.id}" data-p="${k+1}">${esc(C.projects[k][0].split(' — ')[0])}</button>`).join('')}<button type="button" class="go" data-cat="${c.id}">View in Projects</button></div></div>`;
  if(scroll&&innerWidth<1000)p.scrollIntoView({behavior:window.__reduce?'auto':'smooth',block:'nearest'})}
$('#xb').onclick=e=>{const b=e.target.closest('.xt');if(b)showCap(+b.dataset.i,true)};
$('#xb').onkeydown=e=>{const k=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;if(!k||!e.target.closest('.xt'))return;e.preventDefault();const n=(+document.activeElement.dataset.i+k+CAPS.length)%CAPS.length;showCap(n);$('#xb .xt[data-i="'+n+'"]').focus()};
$('#cappanel').onclick=e=>{const b=e.target.closest('button[data-cat]');if(b)goProjects(b.dataset.cat,b.dataset.p)};
showCap(0);

/* ---------- Projects: filter by capability area ---------- */
$('#pfilter').innerHTML=`<button type="button" class="on" data-c="all" aria-pressed="true">All projects</button>`+CAPS.map(c=>`<button type="button" data-c="${c.id}" aria-pressed="false">${esc(c.title)}</button>`).join('')+`<span class="cnt" id="pcount" aria-live="polite"></span>`;
function setPFilter(id){let n=0;$$('#pfilter button').forEach(b=>{const on=b.dataset.c===id;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  $$('#proj .pr').forEach((p,i)=>{const show=id==='all'||C.projectCats[i].includes(id);p.hidden=!show;if(show){n++;p.classList.add('in')}});
  const e=$('#pempty');if(id!=='all'&&!n){const c=CAPS.find(x=>x.id===id);e.hidden=false;e.innerHTML=`<p class="idx">Capability area</p><h3>${esc(c.title)}</h3><p class="sum">${esc(c.summary)}</p><ul>${c.points.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`}else e.hidden=true;
  $('#pcount').textContent=id==='all'?'10 projects':n+(n===1?' project':' projects')}
$('#pfilter').onclick=e=>{const b=e.target.closest('button');if(b)setPFilter(b.dataset.c)};
function goProjects(cat,p){setPFilter(cat);requestAnimationFrame(()=>{const t=p?$('#proj-'+p):$('#pfilter');scrollTo({top:t.getBoundingClientRect().top+scrollY-110,behavior:window.__reduce?'auto':'smooth'})})}
setPFilter('all');

/* ---------- Geographical coverage: schematic map + list (eight owner-supplied locations) ---------- */
const COV=C.coverage,MW=800,MH=560,mx=l=>60+(l-68)/30*680,my=l=>500-(l-18)/18*440;
$('#cvline').textContent=COV.map(c=>c.name).join(' • ');
const LAB={jk:[14,5,'start'],pb:[14,5,'start'],uk:[14,5,'start'],up:[-14,5,'end'],bihar:[0,-18,'middle'],wb:[14,5,'start'],assam:[14,5,'start'],mh:[14,5,'start']};
let g='';for(let lo=70;lo<=95;lo+=5)g+=`<path class="gr" d="M${mx(lo)} 40V520"/>`;for(let la=20;la<=35;la+=5)g+=`<path class="gr" d="M40 ${my(la)}H760"/>`;
const hub=COV[0];
const covLinks=COV.slice(1).map(c=>{const x1=mx(hub.lon),y1=my(hub.lat),x2=mx(c.lon),y2=my(c.lat),cx=(x1+x2)/2+(y2-y1)*.18,cy=(y1+y2)/2-(x2-x1)*.18;return `<path class="lk" data-id="${c.id}" pathLength="1" d="M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}"/>`}).join('');
const nodes=COV.map(c=>{const [dx,dy,a]=LAB[c.id];return `<g class="nd" data-id="${c.id}" tabindex="0" role="button" aria-label="${esc(c.name)}" transform="translate(${mx(c.lon).toFixed(1)} ${my(c.lat).toFixed(1)})"><circle class="ring" r="9"/><circle class="dot" r="5"/><circle class="hit" r="22"/><text x="${dx}" y="${dy}" text-anchor="${a}">${esc(c.name)}</text></g>`}).join('');
$('#cvmap').innerHTML=`<svg viewBox="130 60 560 450" role="img" aria-label="Schematic map of Bihar, West Bengal, Assam, Jammu & Kashmir, Uttarakhand, Punjab, Uttar Pradesh and Maharashtra">${g}${covLinks}${nodes}</svg>`;
$('#cvlist').innerHTML=COV.map(c=>`<li><button type="button" role="tab" data-id="${c.id}" aria-selected="false">${esc(c.name)}</button></li>`).join('');
function showCov(id){const c=COV.find(x=>x.id===id);$$('#cvlist button').forEach(b=>{const on=b.dataset.id===id;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});$$('#cvmap .nd').forEach(n=>n.classList.toggle('on',n.dataset.id===id));$$('#cvmap .lk').forEach(l=>l.classList.toggle('on',l.dataset.id===id));
  const i=$('#cvinfo');i.classList.remove('sw');void i.offsetWidth;i.classList.add('sw');i.innerHTML=`<p class="idx">Location</p><h3>${esc(c.name)}</h3><p>${esc(c.info)}</p>`}
$('#cvlist').onclick=e=>{const b=e.target.closest('button');if(b)showCov(b.dataset.id)};
$('#cvmap').onclick=e=>{const n=e.target.closest('.nd');if(n)showCov(n.dataset.id)};
$('#cvmap').onkeydown=e=>{const n=e.target.closest('.nd');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();showCov(n.dataset.id)}};
$$('#cvmap .nd').forEach(n=>{const on=v=>{const l=$('#cvmap .lk[data-id="'+n.dataset.id+'"]');if(l)l.classList.toggle('hv',v)};n.addEventListener('mouseenter',()=>on(true));n.addEventListener('mouseleave',()=>on(false));n.addEventListener('focus',()=>on(true));n.addEventListener('blur',()=>on(false))});
showCov('bihar');

/* ---------- Credential wall: the six qualifications, equal in size and typography ---------- */
const hov=['sw-x','sw-y','sw-c'];
const CRI='<svg class="cri" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="5.5"/><path d="M8.6 13.6L7 21l5-2.6 5 2.6-1.6-7.4"/></svg>';
$('#cw').innerHTML=C.qualifications.map((q,i)=>`<li class="rv"><button type="button" class="cr ${hov[i%3]}" data-t="${esc(q.id)}"><span class="cr-top"><i class="no">${String(i+1).padStart(2,'0')}</i>${CRI}</span><b>${esc(q.name)}</b><em>${esc(q.detail||'Professional certification')}</em><span class="go">View in gallery <u>→</u></span></button></li>`).join('');
$('#cw').onclick=e=>{const b=e.target.closest('.cr');if(!b)return;filterCerts('all');const card=$$('#certs .cert').find(c=>c.querySelector('h3').textContent===b.dataset.t);if(!card)return;const slot=card.querySelector('.slot.has');if(slot)openLB(slot);else card.scrollIntoView({behavior:window.__reduce?'auto':'smooth',block:'center'})};
{const row=CAPS.map(c=>`<span>${esc(c.title)}</span>`).join('');$('.ticker .tk').innerHTML=row+row}

/* ---------- Editorial labels: numbered eyebrow + outlined numeral per section ---------- */
[['about','About'],['expertise','Expertise'],['coverage','Coverage'],['projects','Projects'],['experience','Experience'],['education','Education'],['certifications','Certifications'],['feedback','Feedback'],['contact','Contact']].forEach(([id,t],i)=>{const w=$('#'+id+' > .wrap');if(!w)return;const n=String(i+1).padStart(2,'0');
  w.insertAdjacentHTML('afterbegin',`<p class="eyebrow"><b>${n}</b><i></i>${t}</p><span class="secnum" aria-hidden="true">${n}</span>`)});


/* ---------- Bihar infrastructure & institutional projects (names exactly as supplied; unconfirmed items flagged) ---------- */
$('#bihar').innerHTML=C.biharProjects.map((b,i)=>`<li class="bh rv"><span class="n">${String(i+1).padStart(2,'0')}</span><b class="ab">${esc(b.abbr)}</b><div><h4>${esc(b.name)}</h4><p class="tg">${esc(b.tag)}</p></div></li>`).join('');
// the Bihar coverage panel links to the dedicated subsection (kept separate from the coverage map itself)
{const bi=COV.find(c=>c.id==='bihar');bi.link=true;const old=showCov;showCov=function(id){old(id);if(id==='bihar')$('#cvinfo').insertAdjacentHTML('beforeend','<a class="cv-go" href="#bihar-projects">Bihar institutional projects →</a>')};showCov('bihar')}

/* ---------- Atmospheric dividers between the major sections ---------- */
$$('main .sec').forEach((sec,i)=>{if(i)sec.insertAdjacentHTML('beforebegin','<div class="sdiv rv" aria-hidden="true"><i></i></div>')});
