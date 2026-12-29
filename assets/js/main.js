(function(){
  document.documentElement.classList.add('js');
  var CTA='https://readyadjuster.com/item/pdf-to-esx-conversions/?utm_source=github';
  document.querySelectorAll('[data-cta]').forEach(function(a){a.href=CTA;a.target='_blank';a.rel='noopener';});
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Scroll reveal + animated counters ---- */
  function fmt(el, v){
    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    var num = (el.getAttribute('data-format') === 'comma') ? Math.round(v).toLocaleString('en-US') : Math.round(v);
    return prefix + num + suffix;
  }
  function animateCounter(el){
    var target = parseFloat(el.getAttribute('data-target')) || 0;
    if (reduced || !target) { el.textContent = fmt(el, target); return; }
    var start = null, dur = 1400;
    function step(ts){
      if (!start) start = ts;
      var t = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = fmt(el, target * eased);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = fmt(el, target);
    }
    requestAnimationFrame(step);
  }
  function runCounters(scope){
    (scope || document).querySelectorAll('.counter:not(.counted)').forEach(function(el){
      el.classList.add('counted'); animateCounter(el);
    });
  }
  var revealEls = document.querySelectorAll('.reveal, .reveal-glow');
  if (reduced || !('IntersectionObserver' in window)) {
    revealEls.forEach(function(el){ el.classList.add('in'); });
    runCounters(document);
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting) {
          en.target.classList.add('in');
          runCounters(en.target);
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function(el){ io.observe(el); });
    /* Safety: anything already in view on load, plus a fallback after 2.5s */
    setTimeout(function(){
      revealEls.forEach(function(el){
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight) { el.classList.add('in'); runCounters(el); }
      });
    }, 300);
  }

  /* ---- Sample conversion animation ---- */
  var run=document.getElementById('runBtn'), bar=document.getElementById('bar'),
      pct=document.getElementById('pct'), status=document.getElementById('convStatus'),
      tree=document.getElementById('convTree'),
      card=document.querySelector('.conv');
  if(run){
    run.addEventListener('click',function(){
      run.disabled=true; run.textContent='Converting…'; tree.hidden=true;
      if(card){ card.classList.remove('done'); card.classList.add('converting'); }
      if (reduced) {
        bar.style.width='100%'; pct.textContent='100%';
        status.textContent='Done in 9.4s · 847 line items preserved';
        tree.hidden=false; run.disabled=false; run.textContent='↻ Run sample conversion again';
        if(card){ card.classList.remove('converting'); card.classList.add('done'); }
        return;
      }
      var p=0;
      var iv=setInterval(function(){
        p+=Math.random()*16+6; if(p>=100){p=100;clearInterval(iv);
          status.textContent='Done in 9.4s · 847 line items preserved';
          tree.hidden=false; run.disabled=false; run.textContent='↻ Run sample conversion again';
          if(card){ card.classList.remove('converting'); card.classList.add('done'); }
        } else { status.textContent='Reading rooms, labels & F9 notes…'; }
        bar.style.width=p+'%'; pct.textContent=Math.round(p)+'%';
        var prog = bar.closest('[role="progressbar"]');
        if (prog) prog.setAttribute('aria-valuenow', Math.round(p));
      },180);
    });
  }

  /* ---- Sample tabs ---- */
  var samples={
    carrier:{title:'Carrier estimate PDF',sub:'100-page large-loss estimate · folder tree preserved',stats:'847 line items',rows:[['Kitchen','Drywall — hang & finish','Room grouping kept'],['Bathroom 1','Tile floor removal','F9 note carried over'],['Living room','Paint walls & ceiling','Label preserved'],['Garage','Door replacement','Category auto-selected']]},
    statefarm:{title:'State Farm estimate PDF',sub:'Carrier PDF → Xactimate ESX · reprice ready',stats:'412 line items',rows:[['Bedroom 2','Carpet removal & disposal','Room grouping kept'],['Hallway','Trim replacement','F9 note carried over'],['Kitchen','Cabinet refacing','Label preserved'],['Exterior','Roof covering replacement','Category auto-selected']]},
    large:{title:'Large-loss estimate PDF',sub:'Up to 2,250 line items · 100+ pages',stats:'2,180 line items',rows:[['Unit 104','Water extraction','Room grouping kept'],['Unit 105','Drywall repair','F9 note carried over'],['Common area','Painting — full','Label preserved'],['Stairwell','Handrail replacement','Category auto-selected']]}
  };
  var tabs=document.querySelectorAll('.tab'), sTitle=document.getElementById('sTitle'),
      sSub=document.getElementById('sSub'), sStats=document.getElementById('sStats'),
      sBody=document.getElementById('sBody');
  function render(k){
    var s=samples[k]; if(!s) return;
    sTitle.textContent=s.title; sSub.textContent=s.sub; sStats.textContent=s.stats;
    sBody.innerHTML=s.rows.map(function(r){return '<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td><td><span class="tag">'+r[2]+'</span></td></tr>';}).join('');
  }
  tabs.forEach(function(t){ t.addEventListener('click',function(){
    tabs.forEach(function(x){x.setAttribute('aria-selected','false');});
    t.setAttribute('aria-selected','true'); render(t.dataset.sample);
  });});
  if(sBody) render('carrier');
})();
