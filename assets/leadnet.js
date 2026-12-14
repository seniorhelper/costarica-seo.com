/* Lead form handler: honeypots, time trap, js_check, keyword filter, Lead Net delivery */
(function(){
  var D=document;
  function es(){return (D.documentElement.getAttribute('lang')||'en').toLowerCase().indexOf('es')===0;}
  var M={
    en:{req:'Please fill in the required fields.',wait:'Please take a moment to review your message, then send again.',sending:'Sending…',
        ok:'Thank you! Your message is in and we will reply shortly.',err:'We could not confirm that your message went through. Please call 1-800-481-8638.'},
    es:{req:'Por favor completa los campos requeridos.',wait:'Tómate un momento para revisar tu mensaje y envíalo de nuevo.',sending:'Enviando…',
        ok:'¡Gracias! Recibimos tu mensaje y te respondemos pronto.',err:'No pudimos confirmar que tu mensaje se enviara. Por favor llama al 1-800-481-8638.'}
  };
  function t(k){return (es()?M.es:M.en)[k];}
  function endpoint(){return ['https://clients','.eyetoad.com','/lead/','send.php'].join('');}
  var SPAM=['viagra','casino','crypto','bitcoin','payday','loan offer','backlink','link building','guest post','http://','https://','.ru','.cn','click here','free money','best rates','make money','earn extra','telegram','whatsapp group'];
  function spammy(s){s=(s||'').toLowerCase();for(var i=0;i<SPAM.length;i++){if(s.indexOf(SPAM[i])>-1)return true;}return false;}
  function automated(s){
    s=s||'';
    if(/[Ѐ-ӿ一-鿿؀-ۿ]/.test(s))return true;
    if((s.match(/\b(?:https?:\/\/|www\.)/gi)||[]).length>1)return true;
    if(s.length>1200)return true;
    return false;
  }
  function box(f,kind,msg){
    var id='ln-'+kind; var el=f.parentNode.querySelector('.'+id);
    if(!el){el=D.createElement('div');el.className='ln-box '+id;el.setAttribute('role',kind==='ok'?'status':'alert');
      el.style.cssText='margin:14px 0 0;padding:16px 18px;border-radius:10px;font-weight:600;font-size:.98rem;line-height:1.5;text-align:left;'+
        (kind==='ok'?'background:#e7f9ee;color:#06402b;border:1px solid #1f9d5c;':'background:#ffeaea;color:#8a0f1f;border:1px solid #f3b0b0;');
      if(kind==='ok'){f.parentNode.insertBefore(el,f.nextSibling);}else{f.appendChild(el);}}
    el.textContent=msg; el.style.display='block'; return el;
  }
  function clear(f){var e=f.querySelector('.ln-err');if(e)e.style.display='none';}
  D.addEventListener('click',function(ev){
    var a=ev.target&&ev.target.closest?ev.target.closest('a.eml'):null; if(!a)return;
    ev.preventDefault();
    try{window.location.href='mai'+'lto:'+atob(a.getAttribute('data-a'))+String.fromCharCode(64)+atob(a.getAttribute('data-b'))+(a.getAttribute('data-q')||'');}catch(x){}
  });
  Array.prototype.forEach.call(D.querySelectorAll('form[data-ln]'),function(f){
    var t0=Date.now();
    var js=f.querySelector('.js-check'); if(js)js.value='human-js-ok';
    var ts=f.querySelector('input[name="_t"]'); if(ts)ts.value=t0;
    var busy=false;
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(busy)return;
      clear(f);
      var traps=['_honey','winnie','contact_email_confirm','website_url'];
      for(var i=0;i<traps.length;i++){var h=f.querySelector('input[name="'+traps[i]+'"]');if(h&&h.value.trim()!=='')return;}
      var jc=f.querySelector('.js-check'); if(!jc||jc.value!=='human-js-ok')return;
      if(!f.checkValidity()){box(f,'err',t('req'));if(f.reportValidity)f.reportValidity();return;}
      if((Date.now()-t0)/1000<4){box(f,'err',t('wait'));return;}
      var q=function(n){var x=f.querySelector('[name="'+n+'"]');return x?x.value.trim():'';};
      var name=q('name'),email=q('email'),phone=q('phone'),message=q('message');
      if(spammy(name)||spammy(message)||automated(name)||automated(message))return;
      var extras=[];
      Array.prototype.forEach.call(f.querySelectorAll('[data-extra]'),function(x){var v=(x.value||'').trim();if(v)extras.push(x.getAttribute('data-extra')+': '+v);});
      if(extras.length)message=(message?message+'\n\n':'')+extras.join('\n');
      var btn=f.querySelector('[type="submit"]'); var label=btn?btn.innerHTML:'';
      if(btn){btn.disabled=true;btn.textContent=t('sending');}
      busy=true;
      var site=location.hostname.replace(/^www\./,'');
      var d=new FormData();
      d.append('name',name);d.append('email',email);d.append('phone',phone);d.append('message',message);
      d.append('site',site);d.append('page',location.pathname.slice(0,300));
      d.append('_subject','New lead - '+site);
      d.append('js_check','human-js-ok');d.append('_t',String(t0));
      d.append('lead_device',window.innerWidth<760?'phone':'desktop');
      fetch(endpoint(),{method:'POST',body:d,headers:{'Accept':'application/json'},credentials:'omit'})
        .then(function(r){return r.json().catch(function(){return {};}).then(function(o){if(!r.ok||!o||!o.ok)throw new Error('x');});})
        .then(function(){f.style.display='none';box(f,'ok',t('ok'));})
        .catch(function(){if(btn){btn.disabled=false;btn.innerHTML=label;}box(f,'err',t('err'));})
        .then(function(){busy=false;});
    });
  });
})();
