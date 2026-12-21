/* Bilal 21 Dec 2026: sab public pages FAQ + design home jaisa.
   Content/schema change nahi hota; sirf presentation home accordion banti hai. */
(function(){
  'use strict';
  function text(el){return (el&&el.textContent||'').replace(/\s+/g,' ').trim();}
  function makeItem(questionHTML,answerNodes,extraClass){
    var item=document.createElement('div');
    item.className='upl-faq-i'+(extraClass?' '+extraClass:'');
    var q=document.createElement('div');
    q.className='upl-faq-q';q.setAttribute('role','button');q.setAttribute('tabindex','0');q.setAttribute('aria-expanded','false');
    var label=document.createElement('span');label.innerHTML=questionHTML;
    var ico=document.createElement('span');ico.className='upl-faq-ico';ico.setAttribute('aria-hidden','true');ico.textContent='+';
    q.appendChild(label);q.appendChild(ico);
    var a=document.createElement('div');a.className='upl-faq-a';
    var ain=document.createElement('div');ain.className='upl-faq-a-in';
    answerNodes.forEach(function(n){ain.appendChild(n);});
    a.appendChild(ain);item.appendChild(q);item.appendChild(a);
    function toggle(){
      var wrap=item.closest('.upl-faq-wrap,.faq-page-wrap')||document;
      var wasOpen=item.classList.contains('open');
      wrap.querySelectorAll('.upl-faq-i.open').forEach(function(other){
        other.classList.remove('open');
        var oq=other.querySelector('.upl-faq-q'),oa=other.querySelector('.upl-faq-a');
        if(oq)oq.setAttribute('aria-expanded','false');
        if(oa)oa.style.maxHeight='0px';
      });
      if(!wasOpen){
        item.classList.add('open');q.setAttribute('aria-expanded','true');
        a.style.maxHeight=ain.scrollHeight+'px';
      }
    }
    q.addEventListener('click',toggle);
    q.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}});
    return item;
  }
  function nodesAfter(el,skipTag){
    var out=[];
    Array.prototype.slice.call(el.childNodes).forEach(function(n){
      if(n.nodeType===1&&skipTag&&n.tagName.toLowerCase()===skipTag)return;
      out.push(n);
    });
    return out;
  }
  function transformCard(card){
    var h=card.querySelector(':scope > h3,:scope > h4');
    if(!h)return null;
    var extra=card.classList.contains('faq-item')?'faq-item':'';
    return makeItem(h.innerHTML,nodesAfter(card,h.tagName.toLowerCase()),extra);
  }
  function transformDetails(d){
    var sum=d.querySelector(':scope > summary');
    if(!sum)return null;
    var item=makeItem(sum.innerHTML,nodesAfter(d,'summary'),'');
    if(d.hasAttribute('open')){item.classList.add('open');}
    return item;
  }
  function collect(heading){
    var items=[],consumed=[],n=heading.nextElementSibling;
    while(n&&n.tagName!=='H2'){
      var next=n.nextElementSibling;
      if(n.classList&&n.classList.contains('ts-faq')){
        Array.prototype.slice.call(n.children).forEach(function(card){
          var it=transformCard(card);if(it)items.push(it);
        });
        consumed.push(n);
      }else if(n.tagName==='DETAILS'){
        var dit=transformDetails(n);if(dit)items.push(dit);consumed.push(n);
      }else if(n.tagName==='H3'&&next&&next.tagName==='P'){
        var afterAnswer=next.nextElementSibling;
        items.push(makeItem(n.innerHTML,[next],''));
        consumed.push(n);next=afterAnswer;
      }else if(n.querySelector&&n.querySelector(':scope > h3')&&n.querySelector(':scope > p')){
        var cit=transformCard(n);if(cit)items.push(cit);consumed.push(n);
      }else if(n.children&&n.children.length&&Array.prototype.every.call(n.children,function(c){return c.querySelector&&c.querySelector(':scope > h3');})){
        Array.prototype.slice.call(n.children).forEach(function(card){
          var git=transformCard(card);if(git)items.push(git);
        });
        consumed.push(n);
      }else{
        break;
      }
      n=next;
    }
    return {items:items,consumed:consumed};
  }
  function setupFaqs(){
    document.querySelectorAll('h2').forEach(function(heading){
      var t=text(heading).toLowerCase();
      if(t.indexOf('faq')<0&&t.indexOf('frequently asked')<0)return;
      if(heading.closest('.upl-home-faq'))return;
      var found=collect(heading);
      if(!found.items.length)return;
      var wrap=document.createElement('div');wrap.className='upl-faq-wrap';
      found.items.forEach(function(it){wrap.appendChild(it);});
      heading.after(wrap);
      found.consumed.forEach(function(el){if(el.parentNode)el.parentNode.removeChild(el);});
      heading.classList.add('upl-faq-title');
      heading.setAttribute('aria-label',text(heading));
      heading.innerHTML='<span class="upl-grad">Questions</span> Answered';
      var prev=heading.previousElementSibling;
      var hasLabel=prev&&(/faq/i.test(text(prev))||prev.classList.contains('ts-label')||prev.classList.contains('sec-eye'));
      if(!hasLabel){
        var pill=document.createElement('div');pill.className='sec-eye';pill.textContent='FAQ';
        heading.before(pill);
      }
      var section=heading.closest('section');
      if(section){section.classList.add('upl-home-faq');return;}
      var parent=heading.parentElement;
      var parentOnlyFaq=parent&&Array.prototype.every.call(parent.children,function(c){
        return c===heading||c===wrap||c.classList.contains('sec-eye')||c.classList.contains('ts-label');
      });
      if(parentOnlyFaq){parent.classList.add('upl-home-faq');return;}
      var box=document.createElement('div');box.className='upl-home-faq';
      var pillEl=heading.previousElementSibling;
      heading.before(box);
      if(pillEl&&(pillEl.classList.contains('sec-eye')||pillEl.classList.contains('ts-label')))box.appendChild(pillEl);
      box.appendChild(heading);box.appendChild(wrap);
    });
    /* FAQ page ke existing accordion ko home classes do; search waisa hi rahega */
    document.querySelectorAll('.faq-page-wrap .faq-item').forEach(function(item){
      item.classList.add('upl-faq-i');
      var q=item.querySelector('.faq-q'),a=item.querySelector('.faq-a'),ain=item.querySelector('.faq-a-in'),ico=item.querySelector('.faq-ico');
      if(q){q.classList.add('upl-faq-q');q.setAttribute('role','button');q.setAttribute('tabindex','0');q.setAttribute('aria-expanded','false');}
      if(a)a.classList.add('upl-faq-a');
      if(ain)ain.classList.add('upl-faq-a-in');
      if(ico)ico.classList.add('upl-faq-ico');
    });
  }
  function setupRelated(){
    document.querySelectorAll('section h2,section h3').forEach(function(h){
      var t=text(h).toLowerCase();
      if(t!=='explore more services'&&t!=='related services')return;
      var sec=h.closest('section');if(!sec||sec.classList.contains('upl-rel-svc'))return;
      sec.classList.add('upl-rel-svc');
      h.classList.add('upl-rel-title');
      var grid=null;
      sec.querySelectorAll('div').forEach(function(d){
        if(grid)return;
        var links=d.querySelectorAll(':scope > a');
        if(links.length>=3)grid=d;
      });
      if(grid){
        grid.classList.add('upl-rel-grid');
        grid.querySelectorAll(':scope > a').forEach(function(a){a.classList.add('upl-rel-card');});
      }
    });
  }
  function reveal(){
    var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced||!('IntersectionObserver' in window))return;
    var sel='section h2,main h2,.sec-title,.ts-card,.svc-card,.tech-card,.card,.step,.ts-step,.upl-faq-i,.price-c,.rc,.fi,.form-section,.cta-row,.hero-cta,.hero-btns,.stats-grid>*,.ps,.s-num,main table,main form';
    var seen=new WeakSet(),els=[];
    document.querySelectorAll(sel).forEach(function(el){
      if(seen.has(el))return;seen.add(el);
      if(el.closest('footer,.uplh-footer,nav,.uplh-nav,header'))return;
      els.push(el);
    });
    var vh=window.innerHeight||800;
    function show(el,delay){
      el.style.setProperty('--upl-d',delay+'s');
      requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('upl-in');});});
      setTimeout(function(){el.classList.remove('upl-rv','upl-in');el.style.removeProperty('--upl-d');},780+delay*1000);
    }
    var io=new IntersectionObserver(function(entries){
      var batch=entries.filter(function(en){return en.isIntersecting;}).sort(function(a,b){
        return a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left;
      });
      batch.forEach(function(en,i){io.unobserve(en.target);show(en.target,Math.min(i,4)*0.045);});
    },{threshold:0.01,rootMargin:'0px 0px 18% 0px'});
    els.forEach(function(el){
      var r=el.getBoundingClientRect();
      if(r.bottom<0||r.top<vh*0.92)return;
      el.classList.add('upl-rv');
      if(r.top<vh*1.16)show(el,0);else io.observe(el);
    });
  }
  function init(){setupRelated();setupFaqs();reveal();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
/* Bilal 21 Dec: Services menu 3 sections (SEO / Link Building / Growth) dropdown, teeno khul jayen to menu scrollable, background lock */
(function(){
 if(window.__uplMenu3)return;window.__uplMenu3=1;
 var css='html:has(.uplh-hasdrop.open),html:has(.uplh-nav.open){overflow:hidden!important}body:has(.uplh-hasdrop.open),body:has(.uplh-nav.open){overflow:hidden!important;overscroll-behavior:none!important}'
 +'nav .dropdown-inner.upl-menu3,nav .uplh-dropin.upl-menu3{max-height:calc(100dvh - 96px);overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none;-ms-overflow-style:none}'
 +'nav .dropdown-inner.upl-menu3::-webkit-scrollbar,nav .uplh-dropin.upl-menu3::-webkit-scrollbar{display:none;width:0;height:0}'
 +'.upl-menu-sec{border-bottom:1px solid rgba(255,255,255,.08)}.upl-menu-sec:last-child{border-bottom:0}'
 +'.upl-menu-sec-btn{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;background:transparent;border:0;cursor:pointer;text-align:left;padding:12px 14px;font:inherit;font-size:11px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:#8fb0ff!important;-webkit-text-fill-color:#8fb0ff!important}'
 +'.upl-menu-sec-btn .upl-menu-chev{font-size:10px;color:#2ee6c8;transition:transform .2s}.upl-menu-sec.open .upl-menu-chev{transform:rotate(180deg)}'
 +'.upl-menu-sec-body{display:none;padding:0 0 6px}.upl-menu-sec.open .upl-menu-sec-body{display:block}'
 +'@media(max-width:900px){nav .dropdown-inner.upl-menu3,nav .uplh-dropin.upl-menu3{max-height:calc(100dvh - 190px)}nav.upl-open .nav-links,nav.upl-open .nl,.uplh-nav.open .uplh-links{max-height:calc(100dvh - 60px)!important;overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch!important;scrollbar-width:none!important}}';
 function init(){
  if(!document.getElementById('upl-menu3-css')){var st=document.createElement('style');st.id='upl-menu3-css';st.textContent=css;document.head.appendChild(st);}
  var boxes=document.querySelectorAll('nav .dropdown-inner,nav .uplh-dropin');
  boxes.forEach(function(box){
   if(box.classList.contains('upl-menu3'))return;
   var labels=box.querySelectorAll(':scope > .drop-label,:scope > .uplh-dlabel');
   if(labels.length<2)return;
   box.classList.add('upl-menu3');
   var nodes=Array.prototype.slice.call(box.childNodes),sec=null,body=null;
   nodes.forEach(function(n){
    var isLabel=n.nodeType===1&&(n.classList.contains('drop-label')||n.classList.contains('uplh-dlabel'));
    var isDiv=n.nodeType===1&&(n.classList.contains('drop-divider')||n.classList.contains('uplh-ddiv'));
    if(isLabel){
     sec=document.createElement('div');sec.className='upl-menu-sec';
     var btn=document.createElement('button');btn.type='button';btn.className='upl-menu-sec-btn';btn.setAttribute('aria-expanded','false');
     btn.innerHTML='<span>'+n.textContent.trim()+'</span><span class="upl-menu-chev" aria-hidden="true">&#9660;</span>';
     body=document.createElement('div');body.className='upl-menu-sec-body';
     sec.appendChild(btn);sec.appendChild(body);box.appendChild(sec);n.remove();
     (function(s2,b2){b2.addEventListener('click',function(e){e.stopPropagation();var o=s2.classList.toggle('open');b2.setAttribute('aria-expanded',o?'true':'false');});})(sec,btn);
    }else if(isDiv){n.remove();}
    else if(body){
     if(n.nodeType===1&&n.classList.contains('sub-wrap')){
      var links=n.querySelectorAll('.sub-drop a');links.forEach(function(a){body.appendChild(a);});n.remove();
     }else{body.appendChild(n);}
    }
   });
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
