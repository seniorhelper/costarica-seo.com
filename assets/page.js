(function(){
  var h=document.getElementById('hamb'),m=document.getElementById('mnav');
  if(h&&m){h.addEventListener('click',function(){m.style.display=(m.style.display==='block')?'none':'block';});
    m.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){m.style.display='none';});});}
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function count(el){
    var end=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,
        pre=el.getAttribute('data-pre')||'',suf=el.getAttribute('data-suf')||'';
    function fmt(v){return pre+v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf;}
    if(reduce){el.textContent=fmt(end);return;}
    var t0=null,dur=1400;
    function step(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/dur);p=1-Math.pow(1-p,3);el.textContent=fmt(end*p);if(p<1)requestAnimationFrame(step);}
    requestAnimationFrame(step);
  }
  var els=document.querySelectorAll('.chart,[data-count]');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))count(e);});return;}
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');if(en.target.hasAttribute('data-count'))count(en.target);io.unobserve(en.target);}});},{threshold:.25});
  els.forEach(function(e){io.observe(e);});
})();
