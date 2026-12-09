/* Anatomy Type figure carousel */
{const APP='https://jigm3.github.io/Anatomy-Type/',SETS=[['bones','206 bones','Bones'],['nerves','brain · cord · nerves','Nerves & brain'],['organs','heart · lungs · gut · kidneys','Organs'],['muscles','arm · leg · trunk · face','Muscles'],['vessels','arteries · veins · brain · limbs','Vessels']];
const N=SETS.length,NF=48,st=document.getElementById('atcStage'),dots=document.getElementById('atcDots'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let idx=0,ang=0,drag=null,vis=false,raf=0,spin=0,last=0;
const figs=SETS.map((s,i)=>{const b=document.createElement('button');b.type='button';b.className='atf';b.style.backgroundImage=`url(img/at/${s[0]}.webp)`;b.setAttribute('aria-label',s[2]);b.dataset.i=i;b.tabIndex=-1;st.appendChild(b);
  const d=document.createElement('button');d.type='button';d.setAttribute('aria-label',s[2]);d.onclick=()=>goTo(i);dots.appendChild(d);return {b,d,sheet:null,loading:false};});
const mod=i=>((i%N)+N)%N,sel=()=>mod(idx);
function size(){const h=st.clientHeight-(st.closest('.card')?4:20),fh=Math.round(h*.94),fw=Math.round(fh*(.3905));st.style.setProperty('--fh',fh+'px');st.style.setProperty('--fw',fw+'px');st._R=Math.min(st.clientWidth*.36,fh*1.05);}
function loadSheet(i){const f=figs[i];if(still||f.sheet||f.loading)return;f.loading=true;const im=new Image();im.onload=()=>{f.sheet=im.src;};im.src=`img/at/${SETS[i][0]}-spin.webp`;}
function cap(){const s=SETS[sel()];document.getElementById('atcK').textContent=s[1];document.getElementById('atcN').textContent=s[2];
  figs.forEach((f,i)=>{const on=i===sel();f.d.setAttribute('aria-current',on);f.b.tabIndex=on?0:-1;f.b.setAttribute('aria-label',on?`Open Anatomy Type (${s[2]} shown)`:`Show ${SETS[i][2]}`);});loadSheet(sel());}
function goTo(i){let d=mod(i-sel());if(d>N/2)d-=N;idx+=d;cap();kick();}
function step(d){idx+=d;cap();kick();}
function layout(){const R=st._R||200,a=drag?drag.a:ang;
  figs.forEach((f,i)=>{let th=(i-a)*2*Math.PI/N;const c=Math.cos(th),fr=(1+c)/2,x=R*Math.sin(th),z=R*(c-1)*1.15;
    f.b.style.transform=`translate3d(${x.toFixed(1)}px,0,${z.toFixed(1)}px)`;f.b.style.opacity=(.08+.92*Math.pow(fr,2.2)).toFixed(3);f.b.style.zIndex=Math.round(fr*100);
    f.b.style.filter=fr>.95?'none':`brightness(${(.55+.45*fr).toFixed(2)})`;
    const front=i===sel()&&Math.abs(th)<.15&&f.sheet;
    if(front){if(!f.b.classList.contains('sheet')){f.b.classList.add('sheet');f.b.style.backgroundImage=`url(${f.sheet})`;}const k=Math.floor(mod(Math.round(spin))%NF);f.b.style.backgroundPosition=`${(k/(NF-1)*100).toFixed(4)}% 0`;}
    else if(f.b.classList.contains('sheet')){f.b.classList.remove('sheet');f.b.style.backgroundImage=`url(img/at/${SETS[i][0]}.webp)`;f.b.style.backgroundPosition='';spin=0;}});}
function tick(t){raf=0;const dt=Math.min(.05,(t-(last||t))/1000);last=t;const k=still?1:Math.min(1,dt*7);ang+=(idx-ang)*k;if(Math.abs(idx-ang)<.001)ang=idx;
  if(!still&&!drag&&Math.abs(idx-ang)<.02)spin+=dt*NF/9;layout();
  if(vis&&(!still||Math.abs(idx-ang)>.001))raf=requestAnimationFrame(tick);else last=0;}
function kick(){if(!raf)raf=requestAnimationFrame(tick);}
st.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:e.clientX,a0:ang,a:ang,moved:0,t:e.target};st.setPointerCapture(e.pointerId);});
st.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;drag.moved=Math.max(drag.moved,Math.abs(dx));if(drag.moved>6)st.classList.add('drag');drag.a=drag.a0-dx/(st._R*1.5);kick();});
function end(e){if(!drag)return;const d=drag;drag=null;st.classList.remove('drag');
  if(d.moved<=6){const b=d.t.closest&&d.t.closest('.atf');if(b){const i=+b.dataset.i;if(i===sel())window.open(APP,'_blank','noopener');else goTo(i);}return;}
  ang=d.a;idx=Math.round(d.a);cap();kick();}
st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);
st.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();window.open(APP,'_blank','noopener');}});
document.getElementById('atc').addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1);figs[sel()].b.focus({preventScroll:true});}else if(e.key==='ArrowLeft'){e.preventDefault();step(-1);figs[sel()].b.focus({preventScroll:true});}});
document.getElementById('atcPrev').onclick=()=>step(-1);document.getElementById('atcNext').onclick=()=>step(1);
new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis)kick();},{rootMargin:'100px'}).observe(st);
addEventListener('resize',()=>{size();layout();});size();cap();layout();}

