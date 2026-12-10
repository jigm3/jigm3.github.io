/* Home: intro, name, and the sand mandala */
{const {A,ok,tib}=window.jtUtil||{A:window.anime,ok:!!window.anime&&!matchMedia('(prefers-reduced-motion: reduce)').matches,tib:'ཀཁགངཅཆཇཉཏཐདནཔཕབམཙཚཛཝཞཟའཡརལཤསཧཨ'};
const nameEl=document.getElementById('name'),lns=[...nameEl.querySelectorAll('.ln')];let bo=false;
const intro=document.getElementById('intro');
if(intro&&document.documentElement.classList.contains('intro')){
  window.jtIntroRan=true;
  const txt=intro.querySelector('.itext'),ringSvg=intro.querySelector('.iring'),ring=ringSvg.querySelector('circle');
  const bo='འཇིགས་མེད་ཐུབ་བསྟན';
  const seg=(window.Intl&&Intl.Segmenter)?[...new Intl.Segmenter('bo',{granularity:'grapheme'}).segment(bo)].map(x=>x.segment):[...bo];
  const caret='<span class="caret"></span>';
  let done=false;const timers=[];
  const end=()=>{document.documentElement.classList.remove('intro');intro.remove();};
  const finish=()=>{if(done)return;done=true;timers.forEach(clearTimeout);removeEventListener('keydown',finish);
    if(!txt.classList.contains('en')){txt.classList.add('en');txt.lang='en';txt.textContent='Jigme Thupten';}
    if(window.jtScatter)window.jtScatter();
    if(!ok){end();return;}
    const hero=document.querySelectorAll('.topwrap .top, .hgrid > div');
    A.set(hero,{opacity:0});
    A.animate(hero,{y:[30,0],opacity:[0,1],duration:1200,ease:'out(3)',delay:A.stagger(140,{start:350})});
    const st={r:120},maxR=Math.hypot(innerWidth,innerHeight)/2+40;
    const paint=()=>{const m='radial-gradient(circle at 50% 50%, transparent '+st.r+'px, #000 '+(st.r+1)+'px)';intro.style.webkitMaskImage=m;intro.style.maskImage=m;};
    A.animate(txt,{opacity:0,scale:.9,duration:350,ease:'in(2)'});
    A.animate(st,{r:maxR,duration:1150,ease:'inOut(3)',onUpdate:paint,onComplete:end});};
  seg.forEach((g,i)=>timers.push(setTimeout(()=>{txt.innerHTML='';txt.append(seg.slice(0,i+1).join(''));txt.insertAdjacentHTML('beforeend',caret);},350+i*90)));
  const tSwap=350+seg.length*90+550;
  timers.push(setTimeout(()=>{txt.classList.add('en');txt.lang='en';
    if(ok){try{A.animate(txt,{innerHTML:A.scrambleText({text:'Jigme Thupten',chars:'a-z',cursor:false,revealRate:42,settleDuration:140})});}catch(e){txt.textContent='Jigme Thupten';}}
    else txt.textContent='Jigme Thupten';},tSwap));
  timers.push(setTimeout(()=>{if(!ok)return;const d=A.createDrawable(ring);A.set(d,{draw:'0 0'});ringSvg.style.opacity=1;A.animate(d,{draw:['0 0','0 1'],duration:850,ease:'inOut(2)'});},tSwap+600));
  timers.push(setTimeout(finish,tSwap+1550));
  intro.addEventListener('click',finish);addEventListener('keydown',finish);
}
const setName=v=>{if(v===bo)return;bo=v;nameEl.classList.toggle('bo',v);
  lns.forEach((el,i)=>{const t=v?el.dataset.bo:el.dataset.en;
    if(ok){try{A.animate(el,{innerHTML:A.scrambleText({text:t,chars:v?tib:'a-zA-Z',cursor:false,revealRate:v?30:36,settleDuration:160,settleRate:40,override:false}),delay:i*50});}catch(e){el.textContent=t;}}
    else el.textContent=t;});};
nameEl.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')setName(true);});
nameEl.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')setName(false);});
nameEl.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')setName(!bo);});
nameEl.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setName(!bo);}});
if(ok&&!window.jtIntro){try{lns.forEach((el,i)=>{A.animate(el,{innerHTML:A.scrambleText({chars:tib,cursor:false,revealRate:9,settleDuration:650,seed:11+i}),delay:300+i*420});});}catch(e){}}
}
{
const R=[
 {id:'roots',name:'Roots',col:'#3f7fd1',href:'roots.html'},
 {id:'projects',name:'Projects',col:'#b03a2e',href:'projects.html'},
 {id:'community',name:'Community',col:'#2f7d4b',href:'community.html'},
 {id:'work',name:'Work and research',col:'#e2b04a',href:'work.html'},
 {id:'contact',name:'Contact',col:'#c0392b',href:'contact.html'}];
const go=i=>{const a=document.querySelector('.homenav a[data-p="'+R[i].id+'"]');if(a)a.click();else location.href=R[i].href;};
const homenav=document.querySelector('.homenav');
let hover=-1;const setHover=i=>{hover=i;if(homenav)homenav.querySelectorAll('a').forEach((a,j)=>a.classList.toggle('on',j===i));};
if(homenav){homenav.querySelectorAll('a').forEach((a,j)=>{a.addEventListener('pointerenter',()=>setHover(j));a.addEventListener('focus',()=>setHover(j));a.addEventListener('pointerleave',()=>setHover(-1));a.addEventListener('blur',()=>setHover(-1));});}
const fig=document.getElementById('fig'),tip=document.getElementById('tip');
if(window.THREE){
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ren=new THREE.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(Math.min(devicePixelRatio,2));fig.prepend(ren.domElement);ren.domElement.setAttribute('aria-hidden','true');
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,0.1,100);cam.position.set(0,8.4,6.5);cam.lookAt(0,-0.3,0);
const grp=new THREE.Group();sc.add(grp);
const table=new THREE.Mesh(new THREE.CircleGeometry(3.55,96),new THREE.MeshBasicMaterial({color:0xd8c6a1}));table.rotation.x=-Math.PI/2;table.position.y=-0.01;grp.add(table);
const rim=new THREE.Mesh(new THREE.RingGeometry(3.55,3.68,96),new THREE.MeshBasicMaterial({color:0x3b0f0d}));rim.rotation.x=-Math.PI/2;grp.add(rim);
const C={blue:0x1d4e89,red:0xb03a2e,yel:0xe2b04a,grn:0x2f7d4b,wht:0xf6f1e7,blk:0x2b2622};
const home=[],cols=[],reg=[],Rn=Math.random;
const add=(x,z,c,g)=>{home.push([x,0.02+Rn()*0.03,z]);cols.push(c);reg.push(g);};
for(let i=0;i<4300;i++){const a=Rn()*Math.PI*2,rr=2.85+Rn()*0.36,s=Math.floor(a/(Math.PI*2)*24)%4;add(Math.cos(a)*rr,Math.sin(a)*rr,[C.red,C.yel,C.blue,C.grn][s],4);}
for(let i=0;i<1250;i++){const a=Rn()*Math.PI*2,rr=2.62+Rn()*0.12;add(Math.cos(a)*rr,Math.sin(a)*rr,C.wht,4);}
[[1.95,C.red],[1.82,C.yel],[1.69,C.blue]].forEach(([h,c])=>{for(let i=0;i<2300;i++){const sd=Math.floor(Rn()*4),t=(Rn()*2-1)*h;if(Math.abs(t)<0.32&&Rn()<0.85)continue;const w=(Rn()-0.5)*0.1;let x,z;if(sd===0){x=t;z=h+w}else if(sd===1){x=t;z=-h+w}else if(sd===2){x=h+w;z=t}else{x=-h+w;z=t}add(x,z,c,3);}});
for(let g=0;g<4;g++){const a=g*Math.PI/2;for(let i=0;i<320;i++){const u=(Rn()-0.5)*0.64,v=1.95+Rn()*0.35;add(Math.cos(a)*v-Math.sin(a)*u,Math.sin(a)*v+Math.cos(a)*u,C.yel,3);}}
for(let i=0;i<1800;i++){const a=Rn()*Math.PI*2,rr=1.42+Rn()*0.12;add(Math.cos(a)*rr,Math.sin(a)*rr,C.grn,2);}
for(let i=0;i<1000;i++){const a=Rn()*Math.PI*2,rr=1.56+Rn()*0.1;add(Math.cos(a)*rr,Math.sin(a)*rr,C.blk,2);}
for(let i=0;i<3900;i++){const a=Rn()*Math.PI*2,lim=1.3*Math.abs(Math.cos(4*a)),rr=Math.sqrt(Rn())*lim;if(rr<0.3){i--;continue;}const pt=Math.floor(((a+Math.PI/8)%(Math.PI*2))/(Math.PI/4))%2;add(Math.cos(a)*rr,Math.sin(a)*rr,pt?C.red:C.wht,1);}
for(let i=0;i<950;i++){const a=Rn()*Math.PI*2,rr=Math.sqrt(Rn())*0.3;add(Math.cos(a)*rr,Math.sin(a)*rr,C.blue,0);}
const n=home.length,pos=new Float32Array(n*3),col=new Float32Array(n*3),base=new Float32Array(n*3),tgt=new Float32Array(n*3),pile=new Float32Array(n*3),spd=new Float32Array(n),lift=new Float32Array(n);
const tc=new THREE.Color();
for(let i=0;i<n;i++){const j=i*3;tc.set(cols[i]);base.set([tc.r,tc.g,tc.b],j);col.set([tc.r,tc.g,tc.b],j);
tgt.set(home[i],j);
const a=Rn()*Math.PI*2,pr=Math.pow(Rn(),0.7)*0.45;pile.set([Math.cos(a)*pr,0.02+(0.45-pr)*0.9*Rn(),Math.sin(a)*pr],j);if(still)pos.set(home[i],j);else pos.set([pile[j],pile[j+1],pile[j+2]],j);
spd[i]=0.02+0.03*Rn()+0.02*(3.2-Math.hypot(home[i][0],home[i][2]))/3.2;}
const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));
const mat=new THREE.PointsMaterial({size:0.062,vertexColors:true});grp.add(new THREE.Points(geo,mat));
const HL=5.0,HR=0.66,HY=0.8,TURNS=2.1,RUNGS=28;
const hT=new Float32Array(n),hS=new Uint8Array(n),hU=new Float32Array(n),hCol=new Float32Array(n*3);
const pair=[[0xe2b04a,0x2f7d4b],[0x2f7d4b,0xe2b04a],[0xf6f1e7,0x2b2622],[0x2b2622,0xf6f1e7]];
for(let i=0;i<n;i++){let c;if(Rn()<0.6){hS[i]=i%2;hT[i]=Rn();c=hS[i]?0xb03a2e:0x1d4e89;}else{hS[i]=2;const k=Math.floor(Rn()*RUNGS);hT[i]=(k+0.5)/RUNGS;hU[i]=Rn();c=pair[k%4][hU[i]<0.5?0:1];}
if(hT[i]>0.42&&hT[i]<0.58)c=0xf2c14e;tc.set(c);hCol.set([tc.r,tc.g,tc.b],i*3);}
let helix=false,phase=0,colAnim=0;const goal=new Float32Array(n*3);
let buildT=performance.now()+(window.jtIntro?1e9:200);
window.jtScatter=()=>{if(still)return;for(let i=0;i<n;i++){const j=i*3;pos[j]=pile[j];pos[j+1]=pile[j+1];pos[j+2]=pile[j+2];}geo.attributes.position.needsUpdate=true;buildT=performance.now()+250;};
const size=()=>{const w=fig.clientWidth,h=fig.clientHeight;if(!w||!h)return;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();mat.size=0.062*Math.max(0.8,Math.min(1.2,w/560));};
const ro=new ResizeObserver(size);ro.observe(fig);size();
const ray=new THREE.Raycaster(),mv=new THREE.Vector2(),plane=new THREE.Plane(new THREE.Vector3(0,1,0),0),hit=new THREE.Vector3(),inv=new THREE.Matrix4();
const regionAt=(x,z)=>{const r=Math.hypot(x,z),q=Math.max(Math.abs(x),Math.abs(z));if(r>2.55&&r<3.3)return 4;if(q>1.6&&q<2.36&&r<2.55)return 3;if(r>1.34&&r<1.7)return 2;if(r>0.32&&r<=1.34)return 1;if(r<=0.32)return 0;return -1;};
const pick=e=>{const b=ren.domElement.getBoundingClientRect();mv.x=(e.clientX-b.left)/b.width*2-1;mv.y=-(e.clientY-b.top)/b.height*2+1;ray.setFromCamera(mv,cam);grp.updateMatrixWorld();inv.copy(grp.matrixWorld).invert();const lr=ray.ray.clone().applyMatrix4(inv);if(!lr.intersectPlane(plane,hit))return -1;return regionAt(hit.x,hit.z);};
let swept=false,sweepT=0;
let drag=false,dmoved=0,dx0=0,dy0=0,rotV=0,tilt=0;
ren.domElement.addEventListener('pointerdown',e=>{drag=true;dmoved=0;dx0=e.clientX;dy0=e.clientY;rotV=0;});
addEventListener('pointerup',()=>{if(drag){drag=false;ren.domElement.style.cursor='';}});
ren.domElement.addEventListener('pointercancel',()=>{drag=false;});
ren.domElement.addEventListener('pointermove',e=>{if(drag){const dx=e.clientX-dx0,dy=e.clientY-dy0;dx0=e.clientX;dy0=e.clientY;dmoved+=Math.abs(dx)+Math.abs(dy);if(dmoved>5){ren.domElement.style.cursor='grabbing';tip.style.opacity=0;setHover(-1);grp.rotation.y+=dx*0.009;rotV=dx*0.009;if(e.pointerType==='mouse')tilt=Math.max(-0.35,Math.min(0.55,tilt+dy*0.005));return;}}if(helix){setHover(-1);const b=fig.getBoundingClientRect();tip.textContent='Click to return to the mandala';tip.style.left=(e.clientX-b.left)+'px';tip.style.top=(e.clientY-b.top)+'px';tip.style.opacity=1;return;}const g=swept?-1:pick(e);setHover(g);if(g>=0){const b=fig.getBoundingClientRect();tip.textContent=g===0?'Roots · click to see them in DNA':R[g].name+' →';tip.style.left=(e.clientX-b.left)+'px';tip.style.top=(e.clientY-b.top)+'px';tip.style.opacity=1;}else tip.style.opacity=0;});
ren.domElement.addEventListener('pointerleave',()=>{setHover(-1);tip.style.opacity=0;});
ren.domElement.addEventListener('click',e=>{if(dmoved>5){dmoved=0;return;}if(helix){setHelix(false);return;}const g=pick(e);if(g===0&&!swept){setHelix(true);return;}if(g>=0&&!swept)go(g);});
const dnaBtn=document.getElementById('dnaBtn'),dnaBox=document.getElementById('dna'),glabel=document.getElementById('glabel');
const setHelix=v=>{if(v&&swept)setSweep(false);helix=v;colAnim=150;dnaBtn.setAttribute('aria-pressed',String(v));dnaBtn.textContent=v?'Back to the mandala':'See my roots in DNA';dnaBox.hidden=!v;glabel.style.opacity=v?1:0;
if(!v){for(let i=0;i<n;i++){const j=i*3;tgt[j]=home[i][0];tgt[j+1]=home[i][1];tgt[j+2]=home[i][2];}}setHover(-1);tip.style.opacity=0;};
window.jtHelix=setHelix;
dnaBtn.addEventListener('click',()=>setHelix(!helix));
const setSweep=v=>{if(v&&helix){helix=false;colAnim=150;dnaBtn.setAttribute('aria-pressed','false');dnaBtn.textContent='See my roots in DNA';dnaBox.hidden=true;glabel.style.opacity=0;}swept=v;sweepT=performance.now();for(let i=0;i<n;i++){const j=i*3;if(v){tgt[j]=pile[j];tgt[j+1]=pile[j+1];tgt[j+2]=pile[j+2];}else{tgt[j]=home[i][0];tgt[j+1]=home[i][1];tgt[j+2]=home[i][2];}}
document.getElementById('sweepTop').textContent=v?'Rebuild the mandala':'Sweep the mandala';};
document.getElementById('sweepTop').addEventListener('click',()=>setSweep(!swept));
let shown=-2,vis=true;new IntersectionObserver(es=>{vis=es[0].isIntersecting;}).observe(fig);
const lv=new THREE.Vector3();
const tick=t=>{requestAnimationFrame(tick);if(!vis)return;
if(hover!==shown){shown=hover;colAnim=Math.max(colAnim,40);}
if(colAnim>0){colAnim--;const f=still?1:0.12;for(let i=0;i<n;i++){const j=i*3;if(helix){goal[j]=hCol[j];goal[j+1]=hCol[j+1];goal[j+2]=hCol[j+2];}else{const k=reg[i]===hover?0.35:0;goal[j]=base[j]+(1-base[j])*k;goal[j+1]=base[j+1]+(1-base[j+1])*k;goal[j+2]=base[j+2]+(1-base[j+2])*k;}
col[j]+=(goal[j]-col[j])*f;col[j+1]+=(goal[j+1]-col[j+1])*f;col[j+2]+=(goal[j+2]-col[j+2])*f;}geo.attributes.color.needsUpdate=true;}
if(helix){if(!still)phase+=0.011;const r=grp.rotation.y,c=Math.cos(r),sn=Math.sin(r);
for(let i=0;i<n;i++){const j=i*3,X=(hT[i]-0.5)*HL,th=hT[i]*TURNS*Math.PI*2+phase;let Y,Z;
if(hS[i]<2){const a=th+hS[i]*Math.PI;Y=HY+HR*Math.cos(a);Z=HR*Math.sin(a);}else{const u=hU[i];Y=HY+HR*((1-u)*Math.cos(th)+u*Math.cos(th+Math.PI));Z=HR*((1-u)*Math.sin(th)+u*Math.sin(th+Math.PI));}
tgt[j]=X*c-Z*sn;tgt[j+1]=Y;tgt[j+2]=X*sn+Z*c;}
lv.set(0,HY+HR+0.45,0);grp.localToWorld(lv);lv.project(cam);glabel.style.left=((lv.x+1)/2*100)+'%';glabel.style.top=((1-lv.y)/2*100)+'%';}
const bt=t-buildT;for(let i=0;i<n;i++){let k=spd[i];if(swept){const d=(3.3-Math.hypot(home[i][0],home[i][2]))*360;if(t-sweepT<d)continue;k*=1.4;}else if(bt<1400&&!helix){if(bt<Math.hypot(home[i][0],home[i][2])*380)continue;k=Math.max(k,0.06);}
const target=(!swept&&!helix&&reg[i]===hover)?0.16:0;lift[i]+=(target-lift[i])*0.15;const j=i*3;
pos[j]+=(tgt[j]-pos[j])*(still?1:k);pos[j+1]+=(tgt[j+1]+lift[i]-pos[j+1])*(still?1:Math.max(k,0.15));pos[j+2]+=(tgt[j+2]-pos[j+2])*(still?1:k);}
geo.attributes.position.needsUpdate=true;if(!drag){grp.rotation.y+=rotV;rotV*=0.94;if(!still&&!helix&&Math.abs(rotV)<0.0005)grp.rotation.y+=hover>=0?0.0004:0.0013;}grp.rotation.x+=(tilt-grp.rotation.x)*0.12;ren.render(sc,cam);};
requestAnimationFrame(tick);
if(location.hash==='#dna')setTimeout(()=>setHelix(true),still?0:1600);
if(location.hash==='#sweep')setTimeout(()=>setSweep(true),still?0:1700);
}else{fig.innerHTML='<div class="ph" style="position:absolute;inset:0;border-radius:50%">The mandala couldn’t load. Use the links above to explore.</div>';}
}

/* Bracket buttons: each word's box eases between its English and Tibetan widths, so the brackets breathe instead of jumping */
(()=>{const fit=()=>document.querySelectorAll('.homenav .w').forEach(w=>{const e=w.querySelector('.e'),t=w.querySelector('.t');if(!e||!t)return;w.style.setProperty('--ew',e.getBoundingClientRect().width+'px');w.style.setProperty('--tw',Math.max(t.scrollWidth,t.getBoundingClientRect().width)+'px');});
(document.fonts&&document.fonts.ready||Promise.resolve()).then(fit);addEventListener('resize',fit);if(document.fonts){document.fonts.load('18px "Noto Serif Tibetan"','རྩ་བ།').then(fit,()=>{});document.fonts.addEventListener('loadingdone',fit);}})();
