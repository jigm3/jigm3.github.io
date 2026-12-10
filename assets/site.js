/* Shared behaviour for every page: theme, flags, top bar, brand, title reveals, motion, page transitions */
(function(){
const A=window.anime,still=matchMedia('(prefers-reduced-motion: reduce)').matches,ok=!!A&&!still;
const tib='ཀཁགངཅཆཇཉཏཐདནཔཕབམཙཚཛཝཞཟའཡརལཤསཧཨ';
const root=document.documentElement,PAGE=document.body.dataset.page||'home';
const ORDER=['roots','projects','community','work','life','contact'];
window.jtUtil={A,ok,still,tib};

/* Theme: light (Bone) or dark (Espresso), one button flips between them */
const tBtn=document.getElementById('themeToggle');
const SW={light:'radial-gradient(circle,#7a2a22 0 30%,#f2ede3 33%)',espresso:'radial-gradient(circle,#ff8fb1 0 30%,#1a1311 33%)'};
const isDark=()=>root.classList.contains('jt-esp');
const paintTheme=()=>{if(!tBtn)return;const d=isDark();tBtn.querySelector('i').style.background=d?SW.light:SW.espresso;tBtn.setAttribute('aria-label',d?'Switch to the light theme':'Switch to the dark theme');tBtn.title=d?'Light theme':'Dark theme';};
if(tBtn)tBtn.addEventListener('click',()=>{const d=!isDark();root.classList.toggle('jt-esp',d);root.classList.toggle('jt-bone',!d);root.classList.remove('jt-dark');try{localStorage.setItem('jt-theme',d?'espresso':'light')}catch(e){}paintTheme();});
paintTheme();

/* AGGAA flags: one flag per page, filled as you move outward through the mandala */
const flags=document.getElementById('flags'),ftip=document.getElementById('flagtip');
if(flags){const fsegs=[...flags.children],pi=ORDER.indexOf(PAGE);
  const prog=()=>{const h=root.scrollHeight-innerHeight,p=h>8?Math.min(1,Math.max(0,scrollY/h)):1;
    fsegs.forEach((el,i)=>el.style.setProperty('--f',(i<pi?1:i===pi?Math.max(.12,p):0).toFixed(3)));};
  addEventListener('scroll',()=>requestAnimationFrame(prog),{passive:true});addEventListener('resize',prog);prog();
  let ftimer;const fopen=v=>{clearTimeout(ftimer);flags.classList.toggle('open',v);ftip.classList.toggle('open',v);flags.setAttribute('aria-expanded',String(v));};
  flags.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')fopen(true);});
  [flags,ftip].forEach(el=>el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')ftimer=setTimeout(()=>fopen(false),350);}));
  ftip.addEventListener('pointerenter',()=>clearTimeout(ftimer));
  flags.addEventListener('click',e=>{if(e.pointerType!=='mouse')fopen(!flags.classList.contains('open'));});
  flags.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fopen(!flags.classList.contains('open'));}if(e.key==='Escape')fopen(false);});
  const fd=document.getElementById('flagDna');
  if(fd&&PAGE==='home')fd.addEventListener('click',e=>{e.preventDefault();fopen(false);if(window.jtHelix)window.jtHelix(true);});
}

/* Top bar: current page, and it tucks away while you scroll down */
{const bar=document.getElementById('topbar'),ph=document.getElementById('topph');
if(bar){
  bar.querySelectorAll('nav a').forEach(a=>{const on=a.dataset.p===PAGE;a.setAttribute('aria-current',on?'page':'false');});
  let stuck=false,lastY=scrollY,trig=0,ticking=false;
  const measure=()=>{trig=(ph.getBoundingClientRect().top+scrollY)+(stuck?0:bar.offsetHeight)+40;};
  function upd(){ticking=false;const y=scrollY,want=y>trig;
    if(want!==stuck){stuck=want;if(stuck){ph.style.height=bar.offsetHeight+'px';bar.classList.add('stuck','hide');requestAnimationFrame(()=>bar.classList.toggle('hide',y>lastY&&y>trig+200));}else{bar.classList.remove('stuck','hide');ph.style.height='0';}}
    else if(stuck){const d=y-lastY;if(d>6&&!bar.contains(document.activeElement))bar.classList.add('hide');else if(d<-6)bar.classList.remove('hide');}
    lastY=y;}
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(upd);}},{passive:true});
  addEventListener('resize',()=>{measure();upd();});bar.addEventListener('focusin',()=>bar.classList.remove('hide'));
  measure();upd();
  const cur=bar.querySelector('nav a[aria-current="page"]');if(cur){const n=cur.parentElement;if(n.scrollWidth>n.clientWidth)n.scrollLeft=Math.max(0,cur.offsetLeft-n.offsetLeft-24);}
}}

/* "Jig" turns into Tibetan on hover */
{const br=document.getElementById('brand');if(br){const bs=br.querySelector('span');let bb=false;
const setB=v=>{if(v===bb)return;bb=v;br.classList.toggle('bo',v);const t=v?br.dataset.bo:br.dataset.en;
  if(ok){try{A.animate(bs,{innerHTML:A.scrambleText({text:t,chars:v?tib:'a-zA-Z',cursor:false,revealRate:30,settleDuration:140,settleRate:40,override:false})});}catch(e){bs.textContent=t;}}else bs.textContent=t;};
br.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')setB(true);});br.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')setB(false);});
br.addEventListener('focus',()=>setB(true));br.addEventListener('blur',()=>setB(false));}}

/* Page transitions: the old page drifts out, the new one glides in, and the word you clicked becomes the title */
const PAGES=['index','roots','projects','community','work','life','contact'];
const pgOf=u=>{const m=new URL(u,location.href).pathname.match(/([\w-]+)\.html$/);return m?m[1]:'index';};
const here=pgOf(location.href);
let clicked=null,named=null;
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(a)clicked={a,t:Date.now()};},true);
const peek=()=>{try{const v=JSON.parse(sessionStorage.getItem('jt-vt')||'null');return v&&v.to===here&&Date.now()-v.at<5000?v:null;}catch(e){return null;}};
const arriving=peek();
addEventListener('pageswap',e=>{
  if(!e.viewTransition)return;
  const url=e.activation&&e.activation.entry&&e.activation.entry.url||(clicked&&clicked.a.href);if(!url)return;
  const to=pgOf(url),fi=PAGES.indexOf(here),ti=PAGES.indexOf(to);if(ti<0||to===here)return;
  const type=to==='index'?'down':here==='index'?'up':ti>fi?'fwd':'back';
  const main=document.getElementById('main');let title=false;
  const trav=e.activation&&e.activation.navigationType==='traverse';
  if(!trav&&clicked&&Date.now()-clicked.t<3000&&to!=='index'&&pgOf(clicked.a.href)===to&&clicked.a.closest('nav')&&!still){
    const tgt=clicked.a.querySelector('.w')?(clicked.a.querySelector(clicked.a.matches(':hover,.on')&&matchMedia('(hover:hover)').matches?'.t':'.e')):clicked.a;const r=tgt.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){named=tgt;named.style.viewTransitionName='ptitle';title=true;}}
  try{e.viewTransition.types.add(type);}catch(err){}
  try{sessionStorage.setItem('jt-vt',JSON.stringify({from:here,to,type,title,ot:main?main.getBoundingClientRect().top:0,at:Date.now()}));}catch(err){}
});
const unname=()=>{if(named){named.style.viewTransitionName='';named=null;}};
addEventListener('pageshow',unname);
addEventListener('pagereveal',e=>{
  unname();
  const v=peek();try{sessionStorage.removeItem('jt-vt');}catch(err){}
  const vt=e.viewTransition;if(!vt||!v)return;
  try{vt.types.add(v.type);}catch(err){}
  const main=document.getElementById('main'),root=document.documentElement;
  root.style.setProperty('--vt-dy',((v.ot||0)-(main?main.getBoundingClientRect().top:0))+'px');
  const h=v.title&&document.querySelector('.phead h1');if(h)h.style.viewTransitionName='ptitle';
  vt.finished.finally(()=>{root.style.removeProperty('--vt-dy');if(h)h.style.viewTransitionName='';});
});
const XVT='CSSViewTransitionRule' in window;
if(!still&&!XVT)document.documentElement.classList.add('novt');

/* Page title: words rise in, ring glyph draws itself, Tibetan word types in */
if(ok){try{
  const {animate,stagger,splitText,createDrawable}=A;
  const h=document.querySelector('.phead h1');
  if(h){const morph=arriving&&arriving.title;const sp=morph?{words:[]}:splitText(h,{words:{wrap:'clip'}});
    if(!morph)animate(sp.words,{y:['110%','0%'],opacity:[0,1],duration:1300,ease:'out(4)',delay:stagger(130,{start:180})});
    const after=document.querySelectorAll('.phead .lede, .phead .bo-word');
    animate(after,{y:[18,0],opacity:[0,1],duration:1100,ease:'out(3)',delay:stagger(120,{start:380+sp.words.length*130})});}
  document.querySelectorAll('.phead .glyph').forEach(g=>{const d=createDrawable(g.querySelectorAll('circle,rect'));A.set(d,{draw:'0 0'});animate(d,{draw:['0 0','0 1'],duration:1900,ease:'inOut(3)',delay:stagger(220,{reversed:true,start:120})});});
}catch(err){console.warn(err);}}

/* Motion: staggered reveals, card tilt, magnetic buttons */
if(!still){
  const groups=[...document.querySelectorAll('[data-rv]')].map(g=>g.querySelectorAll(':scope > *'));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px'});
  groups.forEach(g=>g.forEach((el,i)=>{el.classList.add('rv');el.style.setProperty('--d',(i%3*0.09+Math.floor(i/3)*0.06+0.15)+'s');io.observe(el);}));
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
    document.querySelectorAll('.tiltable:not(.at)').forEach(c=>{
      c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
        c.classList.add('tilt');c.style.setProperty('--mx',(x*100)+'%');c.style.setProperty('--my',(y*100)+'%');
        c.style.transform=`perspective(1000px) rotateX(${((.5-y)*7).toFixed(2)}deg) rotateY(${((x-.5)*9).toFixed(2)}deg) translateY(-6px)`;});
      c.addEventListener('pointerleave',()=>{c.classList.remove('tilt');c.style.transform='';});});
    document.querySelectorAll('.tiltable.at').forEach(at=>{at.addEventListener('pointermove',e=>{const r=at.getBoundingClientRect();at.classList.add('tilt');at.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');at.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');});at.addEventListener('pointerleave',()=>at.classList.remove('tilt'));});
    document.querySelectorAll('.magnet').forEach(b=>{
      b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);b.style.transform=`translate(${dx*.28}px,${dy*.38}px)`;});
      b.addEventListener('pointerleave',()=>{b.style.transform='';});});
  }
}

/* Page transitions where the browser can't animate between pages (e.g. Firefox): content slides out, header and background stay */
if(!still&&!XVT){
  document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target)return;
    const u=new URL(a.href,location.href);if(u.origin!==location.origin||!/\.html$|\/$/.test(u.pathname)||(u.pathname===location.pathname&&u.hash))return;
    const to=pgOf(u.href),fi=PAGES.indexOf(here),ti=PAGES.indexOf(to);if(to===here)return;
    const type=to==='index'?'down':here==='index'?'up':ti>fi?'fwd':'back';
    try{sessionStorage.setItem('jt-vt',JSON.stringify({from:here,to,type,title:false,at:Date.now()}));}catch(err){}
    e.preventDefault();document.documentElement.classList.add('vt-'+type);document.body.classList.add('leaving');setTimeout(()=>{location.href=a.href;},230);});
  addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('leaving');});
}
})();
