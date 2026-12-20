/* Bilal 20 Dec: home jaisi smooth scroll reveal sab service pages par.
   Feature screen mein aane se pehle smoothly start, ruk ruk kar nahi. */
(function(){
  var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced||!('IntersectionObserver' in window))return;
  function init(){
    var sel='section h1,section h2,.sec-title,.ts-card,.svc-card,.tech-card,.card,.step,.ts-step,.faq-i,.price-c,.rc,.fi,.form-section,.cta-row,.hero-cta,.hero-btns,.stats-grid>*,.ps,.s-num';
    var seen={},els=[];
    [].slice.call(document.querySelectorAll(sel)).forEach(function(el){
      if(seen[el])return; seen[el]=1;
      if(el.closest('footer,.uplh-footer,nav,.uplh-nav'))return;
      els.push(el);
    });
    var vh=window.innerHeight||800;
    function reveal(el,delay){
      el.style.setProperty('--upl-d',delay+'s');
      requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('upl-in');});});
      setTimeout(function(){el.classList.remove('upl-rv','upl-in');el.style.removeProperty('--upl-d');},760+delay*1000);
    }
    var io=new IntersectionObserver(function(entries){
      var batch=entries.filter(function(en){return en.isIntersecting;}).sort(function(a,b){return a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left;});
      batch.forEach(function(en,i){io.unobserve(en.target);reveal(en.target,Math.min(i,4)*0.045);});
    },{threshold:0.01,rootMargin:'0px 0px 18% 0px'});
    els.forEach(function(el){
      var r=el.getBoundingClientRect();
      if(r.bottom<0||r.top<vh*0.92)return;
      el.classList.add('upl-rv');
      if(r.top<vh*1.16){reveal(el,0);}else{io.observe(el);}
    });
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();
