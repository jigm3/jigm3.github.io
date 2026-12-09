/* Roots photo strip: drifts slowly, drag or swipe to browse, click to open */
{const track=document.getElementById('gtrack'),row=document.getElementById('grow');
if(track&&row){
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items=[...row.querySelectorAll('.gph')];
  // a second copy lets the strip loop forever
  if(!still){[...row.children].forEach(el=>{const c=el.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('.gph').forEach(b=>b.tabIndex=-1);row.appendChild(c);});}
  let half=0;const measure=()=>{half=still?0:row.scrollWidth/2;};measure();addEventListener('resize',measure);
  let vis=false,hover=false,drag=null,last=0,acc=0,moved=0;let hold=0;track.addEventListener('touchstart',()=>{hold=performance.now()+4000;},{passive:true});track.addEventListener('wheel',()=>{hold=performance.now()+2500;},{passive:true});
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;},{rootMargin:'100px'}).observe(track);
  const tick=t=>{requestAnimationFrame(tick);const dt=Math.min(50,t-(last||t));last=t;
    if(still||!vis||hover||drag||t<hold)return;acc+=dt*0.035;if(acc>=1){const s=Math.floor(acc);acc-=s;track.scrollLeft+=s;}
    if(half&&track.scrollLeft>=half)track.scrollLeft-=half;};
  requestAnimationFrame(tick);
  track.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true;});
  track.addEventListener('pointerleave',()=>{hover=false;});
  track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;drag={x:e.clientX,s:track.scrollLeft};moved=0;track.classList.add('dragging');});
  addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;moved=Math.max(moved,Math.abs(dx));track.scrollLeft=drag.s-dx;if(half){if(track.scrollLeft>=half){track.scrollLeft-=half;drag.s-=half;}else if(track.scrollLeft<=0){track.scrollLeft+=half;drag.s+=half;}}});
  addEventListener('pointerup',()=>{if(drag){drag=null;track.classList.remove('dragging');}});
  track.addEventListener('scroll',()=>{if(half&&!drag){if(track.scrollLeft>=half)track.scrollLeft-=half;}},{passive:true});
  // gentle tilt as photos pass
  const tilt=()=>{const r=track.getBoundingClientRect(),c=r.left+r.width/2;row.querySelectorAll('.gcol').forEach(el=>{const b=el.getBoundingClientRect(),d=(b.left+b.width/2-c)/r.width;el.style.setProperty('--r',Math.max(-2.5,Math.min(2.5,d*-5)).toFixed(2)+'deg');});requestAnimationFrame(tilt);};
  if(!still)requestAnimationFrame(tilt);
  // lightbox
  const lb=document.getElementById('lightbox'),img=document.getElementById('lbimg'),cap=document.getElementById('lbcap');let cur=0,opener=null;
  const show=i=>{cur=(i+items.length)%items.length;const s=items[cur].querySelector('img');img.src=s.dataset.full;img.alt=s.alt;cap.textContent=(items[cur].dataset.cap||s.alt)+' ';const n=document.createElement('span');n.className='lbn';n.textContent=(cur+1)+' / '+items.length;cap.append(n);};
  const open=(i,from)=>{opener=from;show(i);lb.hidden=false;document.body.style.overflow='hidden';requestAnimationFrame(()=>lb.classList.add('on'));lb.querySelector('.close').focus();};
  const close=()=>{lb.classList.remove('on');document.body.style.overflow='';setTimeout(()=>{lb.hidden=true;},still?0:250);if(opener)opener.focus({preventScroll:true});};
  row.addEventListener('click',e=>{const b=e.target.closest('.gph');if(!b||moved>6)return;open(+b.dataset.i,b);});
  lb.querySelector('.close').onclick=close;lb.querySelector('.prev').onclick=()=>show(cur-1);lb.querySelector('.next').onclick=()=>show(cur+1);
  lb.addEventListener('click',e=>{if(e.target===lb)close();});
  addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1);});
  track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){track.scrollBy({left:300,behavior:still?'auto':'smooth'});e.preventDefault();}else if(e.key==='ArrowLeft'){track.scrollBy({left:-300,behavior:still?'auto':'smooth'});e.preventDefault();}});
}}
