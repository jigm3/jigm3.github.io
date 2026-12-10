/* Home: intro, name, and the sand symbol (endless knot, heartbeat into the Himalaya, DNA) */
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
/* scramble: one run per element; a new run cancels the old one, and every run ends on the exact text */
const scr=(el,text,set,dur,delay)=>{const tok={};el._scr=tok;const fin=Array.from(text),pool=Array.from(set),t0=performance.now()+(delay||0);
  const step=now=>{if(el._scr!==tok)return;const k=Math.max(0,Math.min(1,(now-t0)/dur));
    if(k>=1){el.textContent=text;return;}
    if(now>=t0){const n=Math.floor(k*fin.length);el.textContent=fin.slice(0,n).join('')+fin.slice(n).map(c=>c===' '?' ':pool[Math.floor(Math.random()*pool.length)]).join('');}
    requestAnimationFrame(step);};requestAnimationFrame(step);};
const LAT='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const setName=v=>{if(v===bo)return;bo=v;nameEl.classList.toggle('bo',v);
  lns.forEach((el,i)=>{const t=v?el.dataset.bo:el.dataset.en;
    if(ok&&!matchMedia('(prefers-reduced-motion: reduce)').matches)scr(el,t,v?tib:LAT,v?380:320,i*50);else{el._scr=null;el.textContent=t;}});};
const lockName=()=>{if(bo)return;nameEl.style.width='';const w=nameEl.getBoundingClientRect().width;nameEl.style.width=w+'px';};
(document.fonts&&document.fonts.ready||Promise.resolve()).then(lockName);addEventListener('resize',lockName);
nameEl.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!document.documentElement.classList.contains('knotgrab'))setName(true);});
nameEl.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse')return;const r=nameEl.getBoundingClientRect();
  if(e.clientX>r.left+1&&e.clientX<r.right-1&&e.clientY>r.top+1&&e.clientY<r.bottom-1)return;setName(false);});
nameEl.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')setName(!bo);});
nameEl.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setName(!bo);}});
if(ok&&!window.jtIntro&&!matchMedia('(prefers-reduced-motion: reduce)').matches){lns.forEach((el,i)=>scr(el,el.textContent,tib,1100,300+i*420));}
}
{
const R_=[
 {id:'roots',name:'Roots',col:'#3f7fd1',href:'roots.html'},
 {id:'projects',name:'Projects',col:'#b03a2e',href:'projects.html'},
 {id:'community',name:'Community',col:'#2f7d4b',href:'community.html'},
 {id:'work',name:'Work and research',col:'#e2b04a',href:'work.html'},
 {id:'life',name:'Life',col:'#6b4c8a',href:'life.html'},
 {id:'contact',name:'Contact',col:'#c0392b',href:'contact.html'}];
const go=i=>{const a=document.querySelector('.homenav a[data-p="'+R_[i].id+'"],.split a[data-p="'+R_[i].id+'"]');if(a)a.click();else location.href=R_[i].href;};
const homenav=document.querySelector('.homenav');
let hover=-1;const ix=a=>R_.findIndex(r=>r.id===a.dataset.p);const setHover=i=>{hover=i;if(homenav)homenav.querySelectorAll('a').forEach(a=>a.classList.toggle('on',i>=0&&ix(a)===i));};
if(homenav){homenav.querySelectorAll('a').forEach(a=>{const j=ix(a);a.addEventListener('pointerenter',()=>setHover(j));a.addEventListener('focus',()=>setHover(j));a.addEventListener('pointerleave',()=>setHover(-1));a.addEventListener('blur',()=>setHover(-1));});}
const fig=document.getElementById('fig'),tip=document.getElementById('tip');
/* The symbol: an endless knot of sand you can pull, a heartbeat that rises into the Himalaya, and the DNA they share.
   Every shape is drawn by the same grains, so each one pours into the others. */
if(window.THREE){
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, R = Math.random, TAU = Math.PI * 2;
const ren = new THREE.WebGLRenderer({ antialias: true, alpha: true }), PR = Math.min(devicePixelRatio || 1, 2);
ren.setPixelRatio(PR); const cv = ren.domElement; cv.className = 'knotlayer'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv);
const sc = new THREE.Scene(), VH = 6.2, cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -20, 20); cam.position.z = 10;
let W = 1, H = 1, PPU = 100, FR = { left: 0, top: 0, width: 1, height: 1 }, frKey = '';
// round grains: a disc cut out with alphaTest, so diagonal edges stay smooth
const dot = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); g.arc(32, 32, 31.5, 0, Math.PI * 2); g.fill(); const t = new THREE.CanvasTexture(c); t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; return t; })();
const mat = new THREE.PointsMaterial({ size: 1.55 * PR, sizeAttenuation: false, vertexColors: true, map: dot, alphaTest: 0.5 });
let baseSize = 1.55 * PR, pack = 0; const PACK = 3.8;
// the canvas covers the window; the knot is laid out to sit inside the figure's box until you pull it out
const place = () => { const r = fig.getBoundingClientRect(), key = [r.left, r.top, r.width, r.height, innerWidth, innerHeight].map(Math.round).join();
  if (key === frKey) return false; frKey = key; FR = r; W = innerWidth; H = innerHeight; ren.setSize(W, H, false);
  const vw = Math.max(VH * r.width / Math.max(1, r.height), 6.2); PPU = r.width / vw; const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  cam.left = -cx / PPU; cam.right = (W - cx) / PPU; cam.top = cy / PPU; cam.bottom = -(H - cy) / PPU; cam.updateProjectionMatrix();
  baseSize = 1.55 * Math.max(0.6, Math.min(1, r.width / 600)) * PR; return true; };
place(); addEventListener('resize', place);
const toWorld = (cx, cy) => [cam.left + cx / PPU, cam.top - cy / PPU];
const toFig = (x, y) => [(x - cam.left) * PPU - FR.left, (cam.top - y) * PPU - FR.top];
const col3 = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/* ---------- a rope: nodes that spring home, stay roughly evenly spaced, and can be grabbed ---------- */
const resample = (pts, count, closed) => {
  const seg = []; let tot = 0; const m = pts.length, lim = closed ? m : m - 1;
  for (let k = 0; k < lim; k++) { const a = pts[k], b = pts[(k + 1) % m]; const d = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push(d); tot += d; }
  const out = [], step = tot / (closed ? count : count - 1); let k = 0, acc = 0;
  for (let q = 0; q < count; q++) { const s = q * step; while (k < seg.length - 1 && acc + seg[k] < s) { acc += seg[k]; k++; }
    const f = seg[k] ? Math.min(1, (s - acc) / seg[k]) : 0, a = pts[k], b = pts[(k + 1) % m];
    out.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, (a[2] || 0) + ((b[2] || 0) - (a[2] || 0)) * f, a[3] != null ? a[3] : 0]); }
  return out;
};
const makeRope = (pts, closed) => { const n = pts.length, r = { n, closed, P: new Float32Array(n * 2), V: new Float32Array(n * 2), Hm: new Float32Array(n * 2), Z: new Float32Array(n), reg: new Int8Array(n), grab: -1, gx: 0, gy: 0, rest: 0 };
  pts.forEach((p, k) => { r.P[2 * k] = r.Hm[2 * k] = p[0]; r.P[2 * k + 1] = r.Hm[2 * k + 1] = p[1]; r.Z[k] = p[2] || 0; r.reg[k] = p[3]; });
  let t = 0; const lim = closed ? n : n - 1; for (let k = 0; k < lim; k++) { const b = (k + 1) % n; t += Math.hypot(r.Hm[2 * b] - r.Hm[2 * k], r.Hm[2 * b + 1] - r.Hm[2 * k + 1]); } r.rest = t / lim; r.home = 0.02; r.give = 1.12; r.iters = 4; r.reach = 1.2; r.bend = 0.25; r.soft = 1.2; r.carry = 0.3; r.damp = 0.88; r.dx = r.dy = 0; r.gk = -1; return r; };
const stepRope = r => { const { n, P, V, Hm } = r, cl = r.closed, pin = k => !cl && (k === 0 || k === n - 1);
  if (r.grab >= 0) {
    if (r.gk !== r.grab) { r.gk = r.grab; r.gw = r.gw || new Float32Array(n); const gx = Hm[2 * r.grab], gy = Hm[2 * r.grab + 1], s2 = 2 * r.soft * r.soft;
      for (let k = 0; k < n; k++) { const dx = Hm[2 * k] - gx, dy = Hm[2 * k + 1] - gy; r.gw[k] = r.carry + (1 - r.carry) * Math.exp(-(dx * dx + dy * dy) / s2); } }
    const hx = Hm[2 * r.grab], hy = Hm[2 * r.grab + 1], ex = r.gx - hx, ey = r.gy - hy, el = Math.hypot(ex, ey) || 1e-6, lim = r.reach * Math.tanh(el / r.reach);
    r.dx = ex / el * lim; r.dy = ey / el * lim; } else { r.gk = -1; r.dx *= 0.0; r.dy *= 0.0; }
  // every bit of cord springs toward where it should be: home, or home shifted by the pull (more near the hand)
  for (let k = 0; k < n; k++) { const x = 2 * k; if (pin(k)) { P[x] = Hm[x]; P[x + 1] = Hm[x + 1]; V[x] = V[x + 1] = 0; continue; }
    const w = r.grab >= 0 ? r.gw[k] : 0, tx = Hm[x] + r.dx * w, ty = Hm[x + 1] + r.dy * w, kk = r.grab >= 0 ? r.home + 0.05 * w : r.home;
    V[x] = (V[x] + (tx - P[x]) * kk) * r.damp; V[x + 1] = (V[x + 1] + (ty - P[x + 1]) * kk) * r.damp; P[x] += V[x]; P[x + 1] += V[x + 1]; }
  if (r.grab >= 0) { const x = 2 * r.grab, tx = Hm[x] + r.dx, ty = Hm[x + 1] + r.dy; P[x] += (tx - P[x]) * 0.35; P[x + 1] += (ty - P[x + 1]) * 0.35; }
  let e = 0; for (let k = 0; k < 2 * n; k++) e += Math.abs(V[k]); r.energy = e;
  // bending: smooth kinks relative to the resting curve
  const S = r.tmp || (r.tmp = new Float32Array(n * 2)); S.set(P);
  for (let k = 0; k < n; k++) { if (pin(k)) continue; const a = cl ? (k - 1 + n) % n : k - 1, b = cl ? (k + 1) % n : k + 1; if (a < 0 || b >= n) continue; const x = 2 * k;
    P[x] += ((S[2 * a] + S[2 * b]) / 2 - S[x] - ((Hm[2 * a] + Hm[2 * b]) / 2 - Hm[x])) * r.bend; P[x + 1] += ((S[2 * a + 1] + S[2 * b + 1]) / 2 - S[x + 1] - ((Hm[2 * a + 1] + Hm[2 * b + 1]) / 2 - Hm[x + 1])) * r.bend; }
  // the cord barely stretches
  const lim = cl ? n : n - 1, maxd = r.rest * r.give;
  for (let it = 0; it < r.iters; it++) for (let q = 0; q < lim; q++) { const k = it % 2 ? lim - 1 - q : q, a = k, b = (k + 1) % n, ax = 2 * a, bx = 2 * b;
    const dx = P[bx] - P[ax], dy = P[bx + 1] - P[ax + 1], d = Math.hypot(dx, dy); if (d <= maxd || !d) continue;
    const pa = pin(a), pb = pin(b); if (pa && pb) continue; const c = (d - maxd) / d, wa = pa ? 0 : pb ? 1 : 0.5, wb = pb ? 0 : pa ? 1 : 0.5;
    P[ax] += dx * c * wa; P[ax + 1] += dy * c * wa; P[bx] -= dx * c * wb; P[bx + 1] -= dy * c * wb; } };
const nearest = (r, x, y, lim) => { let best = -1, bd = lim * lim; for (let k = 0; k < r.n; k++) { const dx = r.P[2 * k] - x, dy = r.P[2 * k + 1] - y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = k; } } return best; };

/* ---------- 1. Endless knot (dpal be'u): 3x3 weave, six loops with rounded corners, one unbroken cord ---------- */
const KW = 0.27, KRAD = 0.34; // half the band's width and the corner radius, in grid cells
const knot = (() => {
  const xs = [-1, 0, 1], L = 1.5, A = 0.22, V = [];
  const ep = (s, i) => { const t = xs[i]; return s === 'T' ? [[t, L], [0, 1]] : s === 'B' ? [[t, -L], [0, -1]] : s === 'R' ? [[L, t], [1, 0]] : [[-L, t], [-1, 0]]; };
  const opp = { T: 'B', B: 'T', L: 'R', R: 'L' };
  const C = [[['T', 0], ['T', 1]], [['R', 0], ['R', 1]], [['B', 1], ['B', 2]], [['L', 1], ['L', 2]], [['B', 0], ['L', 0]], [['T', 2], ['R', 2]]];
  const conn = {}; C.forEach(([a, b]) => { conn[a.join()] = b; conn[b.join()] = a; });
  // corner points of the cord, in order: each strand, then the loop it runs into
  let e = ['B', 0]; const start = e.join();
  do { const [p0] = ep(...e), far = [opp[e[0]], e[1]], nx = conn[far.join()]; V.push(p0);
    const [pa, da] = ep(...far), [pb, db] = ep(...nx), oa = [pa[0] + da[0] * 0.5, pa[1] + da[1] * 0.5], ob = [pb[0] + db[0] * 0.5, pb[1] + db[1] * 0.5];
    V.push(pa, oa); if (far[0] !== nx[0]) V.push(da[0] === 0 ? [ob[0], oa[1]] : [oa[0], ob[1]]); V.push(ob, pb); e = nx; } while (e.join() !== start);
  // drop repeated points, then round every turn with a soft arc
  const Q = V.filter((p, k) => { const q = V[(k + 1) % V.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6; });
  const m = Q.length, raw = [], push = (x, y) => raw.push([x, y]);
  const turn = k => { const p = Q[(k - 1 + m) % m], c = Q[k], q = Q[(k + 1) % m], d1 = [c[0] - p[0], c[1] - p[1]], d2 = [q[0] - c[0], q[1] - c[1]];
    const l1 = Math.hypot(...d1), l2 = Math.hypot(...d2), cr = Math.abs(d1[0] * d2[1] - d1[1] * d2[0]) / (l1 * l2); if (cr < 0.01) return null;
    const rr = Math.min(KRAD, l1 / 2, l2 / 2); return { s: [c[0] - d1[0] / l1 * rr, c[1] - d1[1] / l1 * rr], c, e: [c[0] + d2[0] / l2 * rr, c[1] + d2[1] / l2 * rr] }; };
  const T = Q.map((_, k) => turn(k));
  for (let k = 0; k < m; k++) { const t = T[k], from = t ? t.e : Q[k], k2 = (k + 1) % m, t2 = T[k2], to = t2 ? t2.s : Q[k2];
    const S = Math.max(1, Math.round(Math.hypot(to[0] - from[0], to[1] - from[1]) * 30)); for (let q = 0; q < S; q++) push(from[0] + (to[0] - from[0]) * q / S, from[1] + (to[1] - from[1]) * q / S);
    if (t2) for (let q = 0; q < 14; q++) { const f = q / 14, u = 1 - f; push(u * u * t2.s[0] + 2 * u * f * t2.c[0] + f * f * t2.e[0], u * u * t2.s[1] + 2 * u * f * t2.c[1] + f * f * t2.e[1]); } }
  // weave height: inside the lattice, neighbouring strands alternate over/under; loops lie flat
  raw.forEach((p, k) => { const q = raw[(k + 1) % raw.length], vert = Math.abs(q[0] - p[0]) < Math.abs(q[1] - p[1]);
    const inside = Math.abs(p[0]) <= L && Math.abs(p[1]) <= L, i = Math.round(vert ? p[0] + 1 : p[1] + 1);
    p[2] = !inside ? 0 : vert ? A * Math.cos(Math.PI * p[1]) * (i % 2 ? -1 : 1) : -A * Math.cos(Math.PI * p[0]) * (i % 2 ? -1 : 1);
    const qq = Math.max(Math.abs(p[0]), Math.abs(p[1])), cx = (p[0] + p[1]) * Math.SQRT1_2, cy = (p[1] - p[0]) * Math.SQRT1_2;
    const corner = (Math.abs(p[0]) > L - 0.6 && Math.abs(p[1]) > L - 0.6 && Math.sign(p[0]) === Math.sign(p[1]));
    p[3] = qq <= L + 0.02 || corner ? 0 : cy > 0 ? (cx < 0 ? 1 : 2) : (cx > 0 ? 3 : 4); });
  // turn 45° so the corner loops sit far left and far right
  let mx = 0; const rp = raw.map(p => { const x = (p[0] + p[1]) * Math.SQRT1_2, y = (p[1] - p[0]) * Math.SQRT1_2; mx = Math.max(mx, Math.abs(x)); return [x, y, p[2], p[3]]; });
  const sc = 3.05 / (mx + 0.3), r = makeRope(resample(rp, 900, true).map(p => [p[0] * sc, p[1] * sc, p[2] * sc, p[3]]), true);
  r.w = KW * sc; r.home = 0.03; r.give = 1.05; r.iters = 6; r.reach = 9; r.bend = 0.3; r.soft = 1.6; r.carry = 0.62; r.damp = 0.9; return r;
})();
const kNx = new Float32Array(knot.n), kNy = new Float32Array(knot.n);

/* ---------- 2. Heartbeat into the Himalaya: an ECG line whose beats rise into peaks ---------- */
const beat = (() => {
  const K = [[-3.1, 0], [-2.62, 0], [-2.52, 0.1], [-2.42, 0], [-2.3, 0], [-2.25, -0.14], [-2.16, 0.95], [-2.07, -0.32], [-1.98, 0], [-1.84, 0.16], [-1.7, 0], [-1.52, 0],
    [-1.44, 0.04], [-1.36, -0.1], [-1.24, 0.62], [-1.1, 0.42], [-0.92, 0.8], [-0.74, 0.55], [-0.5, 1.28], [-0.33, 0.92], [-0.18, 1.08], [0.12, 1.85], [0.34, 1.3],
    [0.5, 1.45], [0.78, 0.82], [1.0, 1.05], [1.22, 0.68], [1.46, 0.9], [1.7, 0.42], [1.92, 0.55], [2.18, 0.12], [2.36, 0], [2.6, 0], [3.1, 0]];
  let dense = [], seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < K.length - 1; k++) { const [x0, y0] = K[k], [x1, y1] = K[k + 1], S = 10;
    for (let q = 0; q < S; q++) { const f = q / S, x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f, mtn = x > -1.3 && x < 2.3; dense.push([x, y + (mtn && q ? (rnd() - 0.5) * 0.07 * Math.min(1, y + 0.3) : 0), 0]); } }
  dense.push([3.1, 0, 0]);
  const peaks = [-1.24, -0.5, 0.12, 1.0, 1.46]; // five summits = five pages, left to right
  dense.forEach(p => { let g = -1; if (p[0] > -1.4 && p[0] < 2.2 && p[1] > 0.3) { let bd = 9; peaks.forEach((px, j) => { const d = Math.abs(p[0] - px); if (d < bd) { bd = d; g = j; } }); if (bd > 0.3) g = -1; } p[3] = g; });
  const pts = resample(dense, 420, false).map(p => [p[0] * 0.95, p[1] - 0.95, 0, p[3]]);
  return makeRope(pts, false);
})();

/* ---------- particles: each grain has a place in every shape ---------- */
const N = still ? 36000 : innerWidth < 700 ? 42000 : 90000;
const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), spd = new Float32Array(N);
const kU = new Float32Array(N), kB = new Float32Array(N), kC = new Float32Array(N * 3);
const bU = new Float32Array(N), bOx = new Float32Array(N), bOy = new Float32Array(N), bMode = new Uint8Array(N), bC = new Float32Array(N * 3);
const hT = new Float32Array(N), hS = new Uint8Array(N), hV = new Float32Array(N), hC = new Float32Array(N * 3);
const KR = col3('#741021'), KR2 = col3('#8c1a2c'), KE = col3('#c0963f'), KG = col3('#d4ad5a');
const INK = col3('#2b2622'), RED = col3('#c0392b'), SL1 = col3('#55667a'), SL2 = col3('#c9d1d8'), SNOW = col3('#ffffff');
const nodeAt = (r, u) => { const n = r.n, k = Math.floor(u) % n, k2 = r.closed ? (k + 1) % n : Math.min(k + 1, n - 1), f = u - Math.floor(u);
  return [r.P[2 * k] + (r.P[2 * k2] - r.P[2 * k]) * f, r.P[2 * k + 1] + (r.P[2 * k2 + 1] - r.P[2 * k + 1]) * f, r.Z[k] + (r.Z[k2] - r.Z[k]) * f, k]; };
const homeAt = (r, u) => { const n = r.n, k = Math.floor(u) % n, k2 = r.closed ? (k + 1) % n : Math.min(k + 1, n - 1), f = u - Math.floor(u); return [r.Hm[2 * k] + (r.Hm[2 * k2] - r.Hm[2 * k]) * f, r.Hm[2 * k + 1] + (r.Hm[2 * k2 + 1] - r.Hm[2 * k + 1]) * f]; };
let maxRidge = -9; for (let k = 0; k < beat.n; k++) maxRidge = Math.max(maxRidge, beat.Hm[2 * k + 1]);
const base = -0.95;
for (let i = 0; i < N; i++) { const j = i * 3; spd[i] = 0.05 + 0.06 * R();
  // knot ribbon
  kU[i] = R() * knot.n; kB[i] = R() < 0.2 ? (R() < 0.5 ? -1 : 1) : (R() * 2 - 1); { const edge = Math.abs(kB[i]) > 0.87; kC.set(edge ? (R() < 0.5 ? KE : KG) : mix(KR, KR2, R()), j); }
  // heartbeat: 55% the line itself, 45% the mountains beneath it
  if (R() < 0.55) { bMode[i] = 0; bU[i] = R() * (beat.n - 1); bOx[i] = 0; bOy[i] = (R() - 0.5) * 0.06; bC.set(INK, j); }
  else { bMode[i] = 1; let u, h, tries = 0; do { u = R() * (beat.n - 1); h = homeAt(beat, u); tries++; } while ((h[0] < -1.25 || h[0] > 2.1 || h[1] < base + 0.12) && tries < 40);
    const depth = (h[1] - base) * Math.pow(R(), 1.8); bU[i] = u; bOx[i] = (R() - 0.5) * 0.02; bOy[i] = -depth - 0.03;
    const t = 1 - depth / Math.max(0.01, h[1] - base), hi = (h[1] - base) / (maxRidge - base);
    bC.set(hi > 0.62 && depth < 0.22 * (h[1] - base) ? SNOW : mix(SL2, SL1, Math.pow(t, 1.4) * (0.45 + 0.55 * hi)), j); }
  // DNA: strands and base-pair rungs; EPAS1 stretch in gold
  let c; if (R() < 0.6) { hS[i] = i % 2; hT[i] = R(); c = hS[i] ? '#b03a2e' : '#1d4e89'; } else { hS[i] = 2; const k = Math.floor(R() * 30); hT[i] = (k + 0.5) / 30; hV[i] = R(); c = [['#e2b04a', '#2f7d4b'], ['#2f7d4b', '#e2b04a'], ['#8a8178', '#2b2622'], ['#2b2622', '#8a8178']][k % 4][hV[i] < 0.5 ? 0 : 1]; }
  if (hT[i] > 0.43 && hT[i] < 0.57) c = '#f2a71b'; hC.set(col3(c), j);
  // start as a small heap of sand
  const a = R() * TAU, pr = Math.pow(R(), 0.7) * 0.5; pos[j] = Math.cos(a) * pr; pos[j + 1] = -2.4 + R() * 0.5 * (0.5 - pr); pos[j + 2] = 0; col.set(kC.subarray(j, j + 3), j);
}
const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
const sand = new THREE.Points(geo, mat); sc.add(sand);


/* colours follow the theme: read the page's ink and background */
const css = () => { const s = getComputedStyle(document.body), bg = new THREE.Color(), ink = new THREE.Color();
  try { bg.setStyle(s.backgroundColor && s.backgroundColor !== 'rgba(0, 0, 0, 0)' ? s.backgroundColor : '#efe9df'); } catch (e) { bg.set('#efe9df'); }
  try { ink.setStyle(s.color || '#2b2622'); } catch (e) { ink.set('#2b2622'); }
  return { bg: [bg.r, bg.g, bg.b], ink: [ink.r, ink.g, ink.b], dark: bg.r * 0.3 + bg.g * 0.59 + bg.b * 0.11 < 0.45 }; };
let TH = css();
const kRole = new Uint8Array(N), kRnd = new Float32Array(N), bTone = new Float32Array(N), hRole = new Uint8Array(N);
for (let i = 0; i < N; i++) { const j = i * 3; kRole[i] = Math.abs(kB[i]) === 1 ? 1 : 0; kRnd[i] = R();
  const c = hC.subarray(j, j + 3); hRole[i] = c[0] > 0.9 && c[1] > 0.6 && c[1] < 0.7 ? 1 : 0; }
const paint = () => { TH = css(); const d = TH.dark;
  const f1 = col3(d ? '#c43a44' : '#741021'), f2 = col3(d ? '#d4545a' : '#8c1a2c'), g1 = col3(d ? '#e4bf6a' : '#c0963f'), g2 = col3(d ? '#f0d08a' : '#d4ad5a');
  for (let i = 0; i < N; i++) { const j = i * 3; kC.set(kRole[i] === 0 ? mix(f1, f2, kRnd[i] * 0.35) : mix(g1, g2, kRnd[i] * 0.5), j); } };
paint(); new MutationObserver(() => { paint(); if (typeof paintGlass === 'function') paintGlass(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

/* ---------- the DNA, in glass: once the sand has poured into a helix, a glossy two-strand ribbon takes over ---------- */
const glass = new THREE.Group(); glass.visible = false; sc.add(glass);
const GHL = 5.4, GR = 0.78, GTURNS = 2.2, GFLAG = ['#2f6fd0', '#f4f1e8', '#c2362b', '#2f8a4b', '#e8b33a'];
sc.add(new THREE.HemisphereLight(0xffffff, 0x554433, 0.75));
const gKey = new THREE.DirectionalLight(0xffffff, 0.9); gKey.position.set(3, 5, 8); sc.add(gKey);
const gRim = new THREE.DirectionalLight(0xffe6cc, 0.6); gRim.position.set(-6, -3, -5); sc.add(gRim);
{ // a soft studio sky for the glossy surfaces to reflect
  const pm = new THREE.PMREMGenerator(ren), es = new THREE.Scene(), g = new THREE.SphereGeometry(20, 32, 16), c = [], p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const v = 0.3 + 0.7 * Math.max(0, p.getY(i) / 20); c.push(v, v * 0.97, v * 0.93); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); es.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true })));
  const l = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); l.position.set(0, 12, 4); l.lookAt(0, 0, 0); es.add(l);
  sc.environment = pm.fromScene(es, 0.04).texture; }
const gAt = (t, s) => { const a = t * GTURNS * TAU + s * Math.PI; return new THREE.Vector3((t - 0.5) * GHL, GR * Math.cos(a), GR * Math.sin(a)); };
const gMats = [], gStrand = [], gRungs = [], gHi = [];
const gMat = (o) => { const m = new THREE.MeshPhysicalMaterial(Object.assign({ metalness: 0.1, roughness: 0.1, clearcoat: 1, clearcoatRoughness: 0.06, transparent: true, opacity: 0, envMapIntensity: 1.3 }, o)); gMats.push([m, o.op || 1]); return m; };
for (let s = 0; s < 2; s++) { const pts = []; for (let t = -0.01; t <= 1.01; t += 0.004) pts.push(gAt(t, s));
  const m = gMat({ color: 0xffffff, op: 0.86 }); gStrand.push(m); glass.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 420, 0.075, 18, false), m)); }
const gRod = (a, b, r, m) => { const d = new THREE.Vector3().subVectors(b, a), L = d.length(), o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 12, 1), m);
  o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return o; };
const gThin = gMat({ color: 0xffffff, roughness: 0.3, op: 0.4 });
for (let k = 0; k < 30; k++) { const t = (k + 0.5) / 30, a = gAt(t, 0), b = gAt(t, 1), hi = k >= 12 && k <= 16;
  if (hi) { const c = new THREE.Color(GFLAG[k - 12]), m = gMat({ color: c, emissive: c, emissiveIntensity: 0.55, roughness: 0.2, op: 1 }); gHi.push(m);
    glass.add(gRod(a, b, 0.05, m)); const bead = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), m); bead.position.copy(a).lerp(b, 0.5); glass.add(bead); }
  else glass.add(gRod(a, b, 0.014, gThin)); }
const paintGlass = () => { const d = document.documentElement.classList.contains('jt-esp'); gStrand[0].color.set(d ? '#5b8fe0' : '#1d4e89'); gStrand[1].color.set(d ? '#e0646a' : '#8f2a22'); gThin.color.set(d ? '#f4ece6' : '#2a241f'); };
let glassK = 0; paintGlass();

/* ---------- state + interaction ---------- */
let shape = 'knot', switchT = performance.now(), phase = 0, hold = !!window.jtIntro, hover = -1, lastHover = -2, quiet = 0;
const btn = document.getElementById('dnaBtn'), cap = document.getElementById('cap'), dnaBox = document.getElementById('dna'), glabel = document.getElementById('glabel');
const HINT = { knot: 'The endless knot is one of Buddhism’s eight auspicious symbols: a single cord with no beginning and no end, for how everything is bound together. Pull it anywhere; its centre opens my roots in DNA.', dna: 'Click the helix to go back to the knot.' };
const hov = g => { if (g === hover) return; hover = g; setHover(g); quiet = 0; };
const setShape = s => { if (s === shape) return; shape = s; switchT = performance.now(); quiet = 0;
  if (btn) { btn.setAttribute('aria-pressed', String(s === 'dna')); btn.querySelector('span').textContent = s === 'dna' ? 'endless knot' : 'roots in dna'; }
  if (cap) cap.textContent = HINT[s]; if (dnaBox) dnaBox.hidden = s !== 'dna'; if (glabel) glabel.style.opacity = s === 'dna' ? 1 : 0; tip.style.opacity = 0; hov(-1); };
if (btn) btn.addEventListener('click', () => setShape(shape === 'dna' ? 'knot' : 'dna'));
const pile = new Float32Array(N * 2); for (let i = 0; i < N; i++) { const a = R() * TAU, pr = Math.pow(R(), 0.7) * 0.55; pile[2 * i] = Math.cos(a) * pr; pile[2 * i + 1] = -2.5 + R() * 0.6 * (0.55 - pr); }
window.jtHelix = v => setShape(v ? 'dna' : 'knot');
window.jtScatter = () => { hold = false; quiet = 0; if (still) return; for (let i = 0; i < N; i++) { pos[i * 3] = pile[2 * i]; pos[i * 3 + 1] = pile[2 * i + 1]; } switchT = performance.now(); };
if (hold) for (let i = 0; i < N; i++) { pos[i * 3] = pile[2 * i]; pos[i * 3 + 1] = pile[2 * i + 1]; }
// the layer ignores the mouse so the page stays clickable; the document decides when you're touching the knot
let down = null, moved = 0, sx = 0, sy = 0; const root = document.documentElement;
const nearKnot = (e, lim) => { if (shape !== 'knot' || hold) return -1; const [x, y] = toWorld(e.clientX, e.clientY); return nearest(knot, x, y, lim); };
tip.classList.add('float'); document.body.appendChild(tip);
const tipAt = (e, t) => { tip.textContent = t; tip.style.left = e.clientX + 'px'; tip.style.top = e.clientY + 'px'; tip.style.opacity = 1; };
addEventListener('pointerdown', e => { if (e.button) return; const k = nearKnot(e, 0.36);
  if (k < 0) { if (shape === 'dna' && fig.contains(e.target)) down = { dna: true }; return; }
  e.preventDefault(); down = { k }; moved = 0; sx = e.clientX; sy = e.clientY; const [x, y] = toWorld(e.clientX, e.clientY);
  knot.grab = k; knot.gx = x; knot.gy = y; quiet = 0; root.classList.add('knotgrab'); tip.style.opacity = 0; hov(-1); }, { passive: false });
addEventListener('pointermove', e => {
  if (down && down.k != null) { moved += Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy); sx = e.clientX; sy = e.clientY; const [x, y] = toWorld(e.clientX, e.clientY); knot.gx = x; knot.gy = y; quiet = 0; return; }
  if (e.pointerType !== 'mouse') return;
  if (shape === 'dna') { const inFig = fig.contains(e.target); root.classList.toggle('knothover', inFig); if (inFig) tipAt(e, 'Click to go back to the knot'); else tip.style.opacity = 0; return; }
  const k = nearKnot(e, 0.3), g = k >= 0 ? knot.reg[k] : -1; root.classList.toggle('knothover', k >= 0); hov(g);
  if (g >= 0) tipAt(e, g === 0 ? 'Roots · click to see them in DNA' : R_[g].name + ' →'); else tip.style.opacity = 0; });
const up = e => { if (!down) return; const d = down; down = null; root.classList.remove('knotgrab');
  if (d.dna) { if (fig.contains(e.target)) setShape('knot'); return; }
  knot.grab = -1; quiet = 0; if (moved > 6) return; const g = knot.reg[d.k]; if (g === 0) setShape('dna'); else if (g > 0) go(g); };
addEventListener('pointerup', up); addEventListener('pointercancel', () => { down = null; knot.grab = -1; root.classList.remove('knotgrab'); });
let vis = true; new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(fig);

/* ---------- frame loop ---------- */
const HL = 5.4, HRAD = 0.78, TURNS = 2.2;
const tick = t => { requestAnimationFrame(tick); if (!vis && knot.grab < 0) return;
  if (place()) quiet = 0;
  stepRope(knot);
  // when the packed knot is perfectly still, skip the work until something changes
  const calm = shape === 'knot' && !hold && pack > 0.995 && knot.grab < 0 && knot.energy < 2e-4 && hover === lastHover;
  quiet = calm ? quiet + 1 : 0; lastHover = hover; if (quiet > 30) return;
  if (!still) phase += 0.012;
  const since = t - switchT, settled = since > 1800, d = TH.dark, bg = TH.bg;
  // packing: settled sand swells until the grains touch and the knot reads as one solid band; any change loosens it back into sand
  const wantPack = shape === 'knot' && !hold && (still || since > 1400);
  pack += ((wantPack ? 1 : 0) - pack) * (wantPack ? (still ? 1 : 0.05) : 0.25);
  mat.size = baseSize * (1 + pack * (PACK - 1));
  // keep every grain inside the lines: the face stops short of the border, the border grains sit on the edge, both allowing for the grain's own radius
  const rad = mat.size / PR / 2 / PPU, w = knot.w, faceLim = Math.max(0, w * 0.83 - rad * pack), edgeOff = w - rad * (0.6 + 0.4 * pack);
  if (shape === 'knot') { const n = knot.n, P = knot.P; for (let k = 0; k < n; k++) { const a = (k - 2 + n) % n, b = (k + 2) % n;
      let tx = P[2 * b] - P[2 * a], ty = P[2 * b + 1] - P[2 * a + 1]; const l = Math.hypot(tx, ty) || 1; kNx[k] = -ty / l; kNy[k] = tx / l; } }
  if (shape === 'dna' && glabel) { const [gx, gy] = toFig(0, HRAD + 0.55); glabel.style.left = gx + 'px'; glabel.style.top = gy + 'px'; }
  for (let i = 0; i < N; i++) { const j = i * 3; let X, Y, Z = 0, C;
    if (hold) { X = pile[2 * i]; Y = pile[2 * i + 1]; C = col.subarray(j, j + 3); }
    else if (shape === 'knot') { const p = nodeAt(knot, kU[i]), k = p[3], k2 = (k + 1) % knot.n, f = kU[i] - Math.floor(kU[i]);
      let nx = kNx[k] + (kNx[k2] - kNx[k]) * f, ny = kNy[k] + (kNy[k2] - kNy[k]) * f; const nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
      const off = kRole[i] ? kB[i] * edgeOff : kB[i] * faceLim;
      X = p[0] + nx * off; Y = p[1] + ny * off; Z = (p[2] > 0.04 ? 0.3 : p[2] < -0.04 ? -0.3 : 0) + (kRole[i] ? -0.01 : 0);
      C = kC.subarray(j, j + 3); if (hover >= 0 && knot.reg[k] === hover) C = mix(C, d ? [1, 0.9, 0.7] : [0.86, 0.62, 0.32], 0.3); }
    else { const x = (hT[i] - 0.5) * HL, th = hT[i] * TURNS * TAU + phase; let y, z;
      if (hS[i] < 2) { const a = th + hS[i] * Math.PI; y = HRAD * Math.cos(a); z = HRAD * Math.sin(a); }
      else { const u = hV[i]; y = HRAD * ((1 - u) * Math.cos(th) + u * Math.cos(th + Math.PI)); z = HRAD * ((1 - u) * Math.sin(th) + u * Math.sin(th + Math.PI)); }
      X = x; Y = y * 0.92 + z * 0.12; Z = z; let dc = hC.subarray(j, j + 3); if (d && !hRole[i]) dc = mix(dc, [1, 1, 1], 0.25); C = mix(dc, bg, Math.max(0, -z / HRAD) * 0.5); }
    const k = still ? 1 : settled && shape === 'knot' ? 0.85 : since < 120 ? 0.02 : spd[i];
    pos[j] += (X - pos[j]) * k; pos[j + 1] += (Y - pos[j + 1]) * k; pos[j + 2] = Z;
    const ck = still ? 1 : 0.14; col[j] += (C[0] - col[j]) * ck; col[j + 1] += (C[1] - col[j + 1]) * ck; col[j + 2] += (C[2] - col[j + 2]) * ck; }
  // the glass helix fades in over the settled sand, which melts away underneath it; it turns in step with the sand
  const wantGlass = shape === 'dna' && !hold && (still || since > 900);
  glassK += ((wantGlass ? 1 : 0) - glassK) * (still ? 1 : wantGlass ? 0.07 : 0.2);
  glass.visible = glassK > 0.005; glass.rotation.x = phase;
  if (glass.visible) { for (const [m, op] of gMats) m.opacity = op * glassK; const pulse = 0.5 + 0.5 * Math.sin(t / 420); for (const m of gHi) m.emissiveIntensity = 0.4 + pulse * 0.45; }
  mat.size *= Math.max(0, 1 - glassK * 1.25); sand.visible = glassK < 0.8;
  geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true; ren.render(sc, cam); };
requestAnimationFrame(tick);
if (location.hash === '#dna') setTimeout(() => setShape('dna'), still ? 0 : 1400);
}else{fig.innerHTML='<div class="ph" style="position:absolute;inset:0">The symbol couldn’t load. Use the links above to explore.</div>';}
}

/* Bracket buttons: each word's box eases between its English and Tibetan widths, so the brackets breathe instead of jumping */
(()=>{const fit=()=>document.querySelectorAll('.homenav .w').forEach(w=>{const e=w.querySelector('.e'),t=w.querySelector('.t');if(!e||!t)return;w.style.setProperty('--ew',e.getBoundingClientRect().width+'px');w.style.setProperty('--tw',Math.max(t.scrollWidth,t.getBoundingClientRect().width)+'px');});
(document.fonts&&document.fonts.ready||Promise.resolve()).then(fit);addEventListener('resize',fit);if(document.fonts){document.fonts.load('18px "Noto Serif Tibetan"','རྩ་བ།').then(fit,()=>{});document.fonts.addEventListener('loadingdone',fit);}})();

/* The split: scrolling past the work lifts the page into two halves. Picking one widens it to fill the screen,
   it settles into that page's own colour, and then the page opens. */
{
const split=document.getElementById('me');
if(split){
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // scroll progress: the two halves rise like curtains, Roots a beat before Life
  const ease=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),3);let raf=0;
  const prog=()=>{raf=0;const r=split.getBoundingClientRect(),p=1-r.top/innerHeight;
    split.style.setProperty('--a',ease((p-.08)/.7).toFixed(3));split.style.setProperty('--b',ease((p-.2)/.7).toFixed(3));};
  if(!still){prog();addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(prog);},{passive:true});addEventListener('resize',prog);}
  const more=document.querySelector('.more');
  if(more)more.addEventListener('click',e=>{e.preventDefault();scrollTo({top:scrollY+split.getBoundingClientRect().top,behavior:still?'auto':'smooth'});});
  split.querySelectorAll('.half').forEach(a=>a.addEventListener('click',e=>{
    if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();if(split.classList.contains('going'))return;
    const go=()=>{try{sessionStorage.setItem('jt-vt',JSON.stringify({from:'index',to:a.dataset.p,type:'up',title:false,at:Date.now()}));}catch(err){}location.href=a.href;};
    if(still){go();return;}
    const r=split.getBoundingClientRect();if(Math.abs(r.top)>4)scrollTo({top:scrollY+r.top,behavior:'instant'});
    split.classList.add('going');a.classList.add('pick');setTimeout(go,820);}));
  // as you scroll, the work drifts up and softens while the split rises underneath
  const hg=document.querySelector('.home .hgrid');let tick=0;
  if(hg&&!still)addEventListener('scroll',()=>{if(tick)return;tick=requestAnimationFrame(()=>{tick=0;const k=Math.min(1,Math.max(0,scrollY/innerHeight));
    hg.style.transform=k?'translateY('+(-k*70).toFixed(1)+'px) scale('+(1-k*.05).toFixed(3)+')':'';hg.style.opacity=k?(1-k*.75).toFixed(3):'';});},{passive:true});
  addEventListener('pageshow',e=>{if(e.persisted){split.classList.remove('going');split.querySelectorAll('.pick').forEach(x=>x.classList.remove('pick'));}});
}
}
