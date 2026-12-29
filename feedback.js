/* Visitor feedback form: name (required), email (optional), rating (optional), message (required, 10-2,000).
   No category field. Submits to the FormSubmit AJAX endpoint in feedback-config.js. Never shows a fake success. */
(function(){
  const F=window.FEEDBACK_CONFIG,f=document.getElementById('fbform');if(!F||!f)return;
  const st=document.getElementById('fbstatus'),btn=document.getElementById('fbsend'),msg=f.message,cnt=document.getElementById('fb-count');
  let busy=false;
  const clearBtn=document.getElementById('rateclear');
  const clearRate=()=>{[...f.querySelectorAll('[name=rating]')].forEach(i=>i.checked=false);if(clearBtn)clearBtn.hidden=true};
  f.addEventListener('change',e=>{if(e.target.name==='rating'&&clearBtn)clearBtn.hidden=false});
  if(clearBtn)clearBtn.addEventListener('click',clearRate);
  const err=(id,t,el)=>{document.getElementById(id).textContent=t;if(el)el.setAttribute('aria-invalid',t?'true':'false')};
  const say=(t,k)=>{st.textContent=t;st.className='fb-status '+(k||'')};
  msg.maxLength=F.messageMax;f.name.maxLength=F.nameMax;
  const updateCount=()=>{cnt.textContent=msg.value.length+' / '+F.messageMax};updateCount();
  f.name.addEventListener('input',()=>{if(f.name.value.trim())err('fb-e-name','',f.name)});
  f.email.addEventListener('input',()=>err('fb-e-email','',f.email));
  msg.addEventListener('input',()=>{updateCount();if(msg.value.trim().length>=F.messageMin)err('fb-e-msg','',msg)});
  function validate(){let ok=true,first=null;const bad=(id,t,el)=>{err(id,t,el);ok=false;first=first||el};
    const n=f.name.value.trim(),e=f.email.value.trim(),m=msg.value.trim();
    n?err('fb-e-name','',f.name):bad('fb-e-name','Please enter your name.',f.name);
    if(e&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e))bad('fb-e-email','Please enter a valid email address, or leave it empty.',f.email);else err('fb-e-email','',f.email);
    if(m.length<F.messageMin)bad('fb-e-msg','Please write at least '+F.messageMin+' characters.',msg);
    else if(m.length>F.messageMax)bad('fb-e-msg','Please keep your message under '+F.messageMax+' characters.',msg);
    else err('fb-e-msg','',msg);
    if(first)first.focus();return ok}
  f.addEventListener('submit',async ev=>{ev.preventDefault();if(busy)return;say('');
    if(!validate()){say('Please correct the highlighted fields.','bad');return}
    if(f._honey.value){say(F.messages.failed,'bad');return}                        // honeypot filled: nothing is sent
    const ep=(F.endpoint||'').trim();
    if(!ep){say(F.messages.failed,'bad');return}
    busy=true;btn.disabled=true;btn.classList.add('load');btn.querySelector('.lbl').textContent='Sending…';say(F.messages.sending,'');
    try{
      // FormSubmit AJAX: POST, JSON body, JSON response. "email" is only sent when valid (FormSubmit uses it as Reply-To).
      const payload={name:f.name.value.trim(),message:msg.value.trim(),_subject:F.subject,_template:'table'};
      const em=f.email.value.trim();if(em)payload.email=em;
      const rt=f.querySelector('[name=rating]:checked');if(rt)payload.rating=rt.value+' / 5 stars';
      const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),F.timeoutMs||18000);let timedOut=false;ctl.signal.addEventListener('abort',()=>{timedOut=true});
      let r;try{r=await fetch(ep,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload),signal:ctl.signal})}finally{clearTimeout(tm)}
      let j=null;try{j=await r.json()}catch(_){}
      const text=j&&typeof j.message==='string'?j.message:'';
      const okFlag=!!j&&(j.success===true||String(j.success).toLowerCase()==='true');    // the JSON value decides, not the HTTP status alone
      if(r.ok&&okFlag&&!/activat/i.test(text)){say(F.messages.success,'ok');f.reset();updateCount();clearRate()}   // reset only after the service accepted it
      else say(F.messages.failed,'bad')
    }catch(e){say(e&&e.name==='AbortError'?F.messages.timeout:F.messages.failed,'bad')}
    finally{busy=false;btn.disabled=false;btn.classList.remove('load');btn.querySelector('.lbl').textContent='Send feedback'}});
})();
