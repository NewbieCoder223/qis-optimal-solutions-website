(function(){var n=document.getElementById('nav'),b=document.querySelector('.menu-btn'),cur=document.body.getAttribute('data-page');
[].forEach.call(n.querySelectorAll('a'),function(a){if(a.getAttribute('data-p')===cur)a.setAttribute('aria-current','page')});
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
var f=document.getElementById('f');if(!f)return;
f.addEventListener('submit',function(e){if(/YOUR_FORM_ID/.test(this.action)){e.preventDefault();var f=this,v=function(n){return f.elements[n].value.trim()};var body='Name: '+v('name')+'\r\nCompany: '+v('company')+'\r\nEmail: '+v('email')+'\r\nService: '+v('service')+'\r\n\r\n'+v('message');location.href='mailto:info@qisoptimalsolutions.com?subject='+encodeURIComponent('Website enquiry: '+v('service'))+'&body='+encodeURIComponent(body);document.getElementById('ok').style.display='inline'}});
})();
(function(){
var v=document.querySelector('.band video');if(v){if(matchMedia('(prefers-reduced-motion: reduce)').matches)v.remove();else{v.addEventListener('playing',function(){v.classList.add('ok')});v.addEventListener('error',function(){v.remove()},true);new IntersectionObserver(function(a){a[0].isIntersecting?v.play&&v.play().catch(function(){}):v.pause()}).observe(v)}}
})();


(function(){var rm=matchMedia('(prefers-reduced-motion: reduce)').matches,bar=document.querySelector('.bar'),hero=document.querySelector('.hero'),band=document.querySelector('.band');
function sc(){var y=scrollY;bar.classList.toggle('sc',y>8);if(rm)return;if(hero)hero.style.setProperty('--hy',Math.min(y*.18,70)+'px');if(band){var r=band.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)band.style.setProperty('--py',((r.top+r.height/2-innerHeight/2)*-.08)+'px')}}
var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){tk=false;sc()})}},{passive:true});sc();
if(window.Lenis&&!rm){var ln=new Lenis({lerp:.085,wheelMultiplier:.9});window.__lenis=ln;(function raf(t){ln.raf(t);requestAnimationFrame(raf)})(performance.now())}
if(rm||!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target;el.classList.add('in');io.unobserve(el);setTimeout(function(){el.classList.remove('rv','in');el.style.removeProperty('--d')},1500)}})},{threshold:.15});
[].forEach.call(document.querySelectorAll('.facts .fact,.intro,.row,.photos figure,.band .tx,.cta-band .wrap>*,.pg .rvt'),function(el){var i=[].indexOf.call(el.parentNode.children,el);el.style.setProperty('--d',(Math.min(i,5)*.09)+'s');el.classList.add('rv');io.observe(el)});
if(matchMedia('(hover:hover)').matches)[].forEach.call(document.querySelectorAll('.photos figure'),function(f){f.addEventListener('pointermove',function(e){var r=f.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;f.style.setProperty('--ry',(x*7)+'deg');f.style.setProperty('--rx',(-y*7)+'deg')});f.addEventListener('pointerleave',function(){f.style.setProperty('--ry','0deg');f.style.setProperty('--rx','0deg')})});
})();


(function(){var sn=document.querySelector('.subnav');if(!sn)return;var bs=[].slice.call(sn.querySelectorAll('button[data-go]'));
sn.addEventListener('click',function(e){var b=e.target.closest('button[data-go]');if(!b)return;var el=document.getElementById(b.getAttribute('data-go'));var y=el.getBoundingClientRect().top+scrollY-130;if(window.__lenis)window.__lenis.scrollTo(y,{duration:1.1});else scrollTo({top:y,behavior:'smooth'})});
if(!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)bs.forEach(function(b){b.classList.toggle('on',b.getAttribute('data-go')===e.target.id)})})},{rootMargin:'-35% 0px -55% 0px'});
bs.forEach(function(b){io.observe(document.getElementById(b.getAttribute('data-go')))});})();


(function(){document.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(!b||b.closest('.subnav'))return;e.preventDefault();var el=document.getElementById(b.getAttribute('data-go'));if(!el)return;var y=el.getBoundingClientRect().top+scrollY-90;if(window.__lenis)window.__lenis.scrollTo(y,{duration:1.1});else scrollTo({top:y,behavior:'smooth'})});
if(!('IntersectionObserver' in window)){var d0=document.getElementById('dash');if(d0)d0.classList.add('live');return}
var d=document.getElementById('dash');if(d){new IntersectionObserver(function(es,o){if(es[0].isIntersecting){d.classList.add('live');o.disconnect()}},{threshold:.35}).observe(d);var age=document.getElementById('age'),n=2;setInterval(function(){n=n>=59?1:n+1;if(age)age.textContent=n},1000)}
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.cnt'),function(el){var to=+el.getAttribute('data-to');if(rm)return;el.textContent='0';new IntersectionObserver(function(es,o){if(!es[0].isIntersecting)return;o.disconnect();var s=performance.now();(function f(t){var p=Math.min((t-s)/1600,1),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=v.toLocaleString('en-US');if(p<1)requestAnimationFrame(f)})(s)},{threshold:.6}).observe(el)});
})();
