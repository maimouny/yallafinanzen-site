(function(){
  var html=document.documentElement;
  html.classList.add('js');
  var top=document.querySelector('.top');
  addEventListener('scroll',function(){top.classList.toggle('scrolled',scrollY>8)},{passive:true});

  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  html.classList.toggle('rm',reduce);
  if(!window.gsap||!window.ScrollTrigger||reduce){
    document.querySelectorAll('.step').forEach(function(s){s.classList.add('on')});
        bindLangs(function(){});
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  var smooth='expo.out';

  /* ---------- Intro + hero entrance ---------- */
  function heroIn(delay){
    var tl=gsap.timeline({delay:delay||0,defaults:{ease:smooth}});
    tl.from('.top',{y:-24,autoAlpha:0,duration:.9},0)
      .from('.hero .eyebrow',{y:16,autoAlpha:0,duration:.8},.05)
      .from('h1 .w',{yPercent:70,autoAlpha:0,filter:'blur(8px)',duration:1.1,stagger:.055},.1)
      .from('.hero .lead',{y:18,autoAlpha:0,duration:1},.9)
      .fromTo('#heroCard',{clipPath:'inset(10% 10% 10% 10% round 40px)'},{clipPath:'inset(0% 0% 0% 0% round 26px)',duration:1.4,ease:'expo.inOut'},.05)
      .from('#heroCard img',{scale:1.3,duration:1.8,ease:'expo.out'},.1)
      .from('#heroCard .bignum span',{yPercent:110,duration:1.1,ease:'expo.out'},.6)
      .from('#heroCard .who',{x:20,autoAlpha:0,duration:.9},.9)
      .from('#heroBtn',{scale:.7,autoAlpha:0,duration:.8,ease:'back.out(1.7)'},.8)
      .from('.hero .link, .hero .note',{y:12,autoAlpha:0,duration:.8,stagger:.08},.95)
      .add(pulse,1.7);
    return tl;
  }
  function pulse(){
    gsap.fromTo('#heroBtn .ring',{boxShadow:'0 0 0 0 rgba(242,97,77,.55)'},{boxShadow:'0 0 0 16px rgba(242,97,77,0)',duration:1.6,ease:'power2.out',repeat:-1,repeatDelay:.9});
  }

  heroIn(0);

  /* ---------- Hero card parallax ---------- */
  gsap.to('#heroCard img',{yPercent:8,ease:'none',scrollTrigger:{trigger:'#heroCard',start:'top top+=60',end:'bottom top',scrub:.6}});

  /* ---------- Steps ---------- */
  var steps=gsap.utils.toArray('.step');
  var roll=document.getElementById('stickRoll');
  var current=-1;
  function setActive(i){
    if(i===current)return;current=i;
    if(roll)gsap.to(roll,{yPercent:-20*i,duration:.9,ease:'expo.out'});
  }
  gsap.to('.rail i',{scaleY:1,ease:'none',scrollTrigger:{trigger:'.list',start:'top 62%',end:'bottom 62%',scrub:.8}});
  steps.forEach(function(s,i){
    var box=s.querySelector('.box'),dot=s.querySelector('.dot');
    var fromX=html.dir==='rtl'?-28:28;
    gsap.from(box,{x:fromX,y:30,autoAlpha:0,duration:1.1,ease:smooth,scrollTrigger:{trigger:s,start:'top 88%',once:true}});
    gsap.from(dot,{scale:.4,autoAlpha:0,duration:.8,ease:'back.out(2)',scrollTrigger:{trigger:s,start:'top 88%',once:true}});
    ScrollTrigger.create({trigger:s,start:'top 62%',end:'bottom 62%',
      onEnter:function(){s.classList.add('on');setActive(i)},
      onLeaveBack:function(){s.classList.remove('on');setActive(Math.max(0,i-1))}
    });
  });

  /* ---------- Cost ---------- */
  gsap.from('#zero span',{yPercent:110,duration:1.1,stagger:.08,ease:smooth,scrollTrigger:{trigger:'.cost .panel',start:'top 78%',once:true}});
  gsap.from('.cost .panel',{y:50,autoAlpha:0,scale:.97,duration:1.1,ease:smooth,scrollTrigger:{trigger:'.cost .panel',start:'top 88%',once:true}});

  /* ---------- Trust ---------- */
  gsap.from('.titem',{y:36,autoAlpha:0,duration:1,stagger:.1,ease:smooth,scrollTrigger:{trigger:'.tgrid',start:'top 85%',once:true}});
  gsap.from('.q',{y:28,autoAlpha:0,duration:.9,stagger:.08,ease:smooth,scrollTrigger:{trigger:'.qlist',start:'top 88%',once:true}});
  gsap.from('.after',{y:40,autoAlpha:0,scale:.97,duration:1.1,ease:smooth,scrollTrigger:{trigger:'.after',start:'top 90%',once:true}});
  gsap.from('.after li',{x:html.dir==='rtl'?-20:20,autoAlpha:0,duration:.8,stagger:.08,ease:smooth,scrollTrigger:{trigger:'.after',start:'top 80%',once:true}});
  gsap.from('.trust h2',{y:24,autoAlpha:0,duration:1,ease:smooth,scrollTrigger:{trigger:'.trust',start:'top 85%',once:true}});

  /* ---------- Final ---------- */

  /* ---------- Floating pill ---------- */
  var pill=document.getElementById('pill');var shown=false;
  function showPill(v){if(v===shown)return;shown=v;gsap.to(pill,{y:v?0:120,autoAlpha:v?1:0,duration:v?.8:.45,ease:v?'expo.out':'power2.in',overwrite:true})}
  gsap.set(pill,{xPercent:-50,y:120,autoAlpha:0});
  ScrollTrigger.create({trigger:'#heroBtn',start:'bottom top+=70',endTrigger:'#anmeldung',end:'top bottom',
    onToggle:function(self){showPill(self.isActive)}});

  bindLangs(function(){
    // replay headline after language switch
    gsap.from('h1 .w',{yPercent:60,autoAlpha:0,filter:'blur(6px)',duration:.9,stagger:.05,ease:smooth});
    gsap.fromTo('[data-k]:not(h1)',{autoAlpha:.2},{autoAlpha:1,duration:.6,ease:'power1.out'});
  });

  function bindLangs(after){
    document.querySelectorAll('.langs button').forEach(function(b){
      b.addEventListener('click',function(){if(b.dataset.lang===LANG)return;applyLang(b.dataset.lang,true);after()});
    });
  }
})();

;

(function(){
  /* invitation popup: centered, after 2.5 minutes */
  var pop=document.getElementById('pop'),back=document.getElementById('popBack'),DELAY_MS=150000,timer,done=false;
  try{if(sessionStorage.getItem('yf-pop')||sessionStorage.getItem('yf-sent'))done=true}catch(x){}
  function formInView(){var r=document.getElementById('anmeldung').getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}
  function showPop(){
    if(done||formInView())return reset();
    done=true;try{sessionStorage.setItem('yf-pop','1')}catch(x){}
    pop.hidden=false;back.hidden=false;
    if(window.gsap)gsap.fromTo(back,{autoAlpha:0},{autoAlpha:1,duration:.4});
    if(window.gsap&&!document.documentElement.classList.contains('rm'))gsap.fromTo(pop,{y:60,autoAlpha:0,scale:.94},{y:0,autoAlpha:1,scale:1,duration:.9,ease:'expo.out'});
    var pill=document.getElementById('pill');if(pill)pill.style.visibility='hidden';
  }
  function hidePop(){
    if(pop.hidden)return;
    var end=function(){pop.hidden=true;back.hidden=true;var pill=document.getElementById('pill');if(pill)pill.style.visibility=''};
    if(window.gsap)gsap.to(back,{autoAlpha:0,duration:.35});
    if(window.gsap)gsap.to(pop,{y:40,autoAlpha:0,duration:.35,ease:'power2.in',onComplete:end});else end();
  }
  window.hidePop=hidePop;
  function reset(ms){if(done)return;clearTimeout(timer);timer=setTimeout(showPop,ms||20000)}
  reset(DELAY_MS);
  back.addEventListener('click',function(){hidePop()});
  document.getElementById('popX').addEventListener('click',function(){hidePop()});
  document.getElementById('popLater').addEventListener('click',function(){hidePop()});
  addEventListener('keydown',function(e){if(e.key==='Escape')hidePop()});
})();
