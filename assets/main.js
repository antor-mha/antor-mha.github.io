(function(){
  var m=document.getElementById('mail'),b=document.getElementById('go');
  if(m&&b){b.addEventListener('click',function(){
    var on=m.classList.toggle('on');
    b.setAttribute('aria-expanded',on);
    b.textContent=on?'Reset':'Analyze this email';
  });}
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();

  var cp=document.getElementById('copy'),cm=document.getElementById('copied');
  if(cp){cp.addEventListener('click',function(){
    var t=cp.getAttribute('data-email'),done=function(ok){
      cm.textContent=ok?'Email copied to clipboard':'Press Ctrl+C to copy: '+t;
      setTimeout(function(){cm.textContent='';},2200);
    };
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){done(true);},function(){done(false);});}
    else{done(false);}
  });}

  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var de=document.documentElement,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  de.classList.add('js');

  var bg=document.createElement('div');bg.className='bg';bg.setAttribute('aria-hidden','true');
  bg.innerHTML='<i></i><i></i><i></i>';document.body.prepend(bg);
  var bar=document.createElement('div');bar.className='bar';bar.setAttribute('aria-hidden','true');document.body.prepend(bar);

  /* scroll: progress bar and background depth */
  var tick=false;
  function onScroll(){
    if(tick)return;tick=true;
    requestAnimationFrame(function(){
      var h=de.scrollHeight-innerHeight;
      de.style.setProperty('--sp',h>0?(scrollY/h).toFixed(4):0);
      de.style.setProperty('--sy',scrollY);
      tick=false;
    });
  }
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  /* reveal on scroll */
  var items=document.querySelectorAll('h1,.lead,.btn,h2,.mail,.row,.proj,dl,.two,section>p,.mute');
  var tiltEls=document.querySelectorAll('.mail,.row,.proj');
  tiltEls.forEach(function(el){el.classList.add('tilt');});
  items.forEach(function(el,i){el.classList.add('rv');el.style.transitionDelay=((i%4)*70)+'ms';});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
    },{threshold:.12});
    items.forEach(function(el){io.observe(el);});
  }else{items.forEach(function(el){el.classList.add('in');});}
  setTimeout(function(){items.forEach(function(el){el.style.transitionDelay='0ms';});},1400);

  if(!fine)return;

  /* pointer parallax for the background */
  var pt=false,px=0,py=0;
  addEventListener('pointermove',function(e){
    px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;
    if(pt)return;pt=true;
    requestAnimationFrame(function(){
      de.style.setProperty('--px',px.toFixed(3));
      de.style.setProperty('--py',py.toFixed(3));
      pt=false;
    });
  },{passive:true});

  /* 3D tilt on cards */
  tiltEls.forEach(function(el){
    var max=el.classList.contains('mail')?11:3.5;
    el.addEventListener('pointermove',function(e){
      var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,yy=(e.clientY-r.top)/r.height;
      el.style.setProperty('--ry',((x-.5)*2*max).toFixed(2)+'deg');
      el.style.setProperty('--rx',((.5-yy)*2*max).toFixed(2)+'deg');
      el.style.setProperty('--mx',(x*100).toFixed(1)+'%');
      el.style.setProperty('--my',(yy*100).toFixed(1)+'%');
    });
    el.addEventListener('pointerleave',function(){
      el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg');
    });
  });

  /* magnetic buttons and icons, cursor glow on the contact panel */
  document.querySelectorAll('.btn,.social a').forEach(function(el){
    el.addEventListener('pointermove',function(e){
      var r=el.getBoundingClientRect();
      var dx=(e.clientX-(r.left+r.width/2))*.22,dy=(e.clientY-(r.top+r.height/2))*.3;
      el.style.setProperty('--bx',dx.toFixed(1)+'px');el.style.setProperty('--by',dy.toFixed(1)+'px');
    });
    el.addEventListener('pointerleave',function(){el.style.setProperty('--bx','0px');el.style.setProperty('--by','0px');});
  });
  document.querySelectorAll('.glow').forEach(function(el){
    el.addEventListener('pointermove',function(e){
      var r=el.getBoundingClientRect();
      el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px');
    });
  });
})();
