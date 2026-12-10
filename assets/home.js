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
const R_=[
 {id:'roots',name:'Roots',col:'#3f7fd1',href:'roots.html'},
 {id:'projects',name:'Projects',col:'#b03a2e',href:'projects.html'},
 {id:'community',name:'Community',col:'#2f7d4b',href:'community.html'},
 {id:'work',name:'Work and research',col:'#e2b04a',href:'work.html'},
 {id:'contact',name:'Contact',col:'#c0392b',href:'contact.html'}];
const go=i=>{const a=document.querySelector('.homenav a[data-p="'+R_[i].id+'"]');if(a)a.click();else location.href=R_[i].href;};
const homenav=document.querySelector('.homenav');
let hover=-1;const setHover=i=>{hover=i;if(homenav)homenav.querySelectorAll('a').forEach((a,j)=>a.classList.toggle('on',j===i));};
if(homenav){homenav.querySelectorAll('a').forEach((a,j)=>{a.addEventListener('pointerenter',()=>setHover(j));a.addEventListener('focus',()=>setHover(j));a.addEventListener('pointerleave',()=>setHover(-1));a.addEventListener('blur',()=>setHover(-1));});}
const fig=document.getElementById('fig'),tip=document.getElementById('tip');
/* The symbol: an endless knot of sand you can pull, a heartbeat that rises into the Himalaya, and the DNA they share.
   Every shape is drawn by the same grains, so each one pours into the others. */
if(window.THREE){
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, R = Math.random, TAU = Math.PI * 2;
const ren = new THREE.WebGLRenderer({ antialias: true, alpha: true }), PR = Math.min(devicePixelRatio || 1, 2);
ren.setPixelRatio(PR); fig.prepend(ren.domElement); ren.domElement.setAttribute('aria-hidden', 'true');
const sc = new THREE.Scene(), VH = 6.2, cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -20, 20); cam.position.z = 10;
let W = 1, H = 1;
const mat = new THREE.PointsMaterial({ size: 1.55 * PR, sizeAttenuation: false, vertexColors: true, transparent: true });
const size = () => { W = fig.clientWidth; H = fig.clientHeight; if (!W || !H) return; const asp = W / H; ren.setSize(W, H, false);
  const vw = Math.max(VH * asp, 6.2), vh = vw / asp; cam.left = -vw / 2; cam.right = vw / 2; cam.top = vh / 2; cam.bottom = -vh / 2; cam.updateProjectionMatrix();
  mat.size = 1.55 * Math.max(0.6, Math.min(1, W / 600)) * PR; };
new ResizeObserver(size).observe(fig); size();
const toWorld = (cx, cy) => { const b = ren.domElement.getBoundingClientRect(); return [cam.left + (cx - b.left) / b.width * (cam.right - cam.left), cam.top - (cy - b.top) / b.height * (cam.top - cam.bottom)]; };
const toScreen = (x, y) => [(x - cam.left) / (cam.right - cam.left) * 100, (cam.top - y) / (cam.top - cam.bottom) * 100];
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
  let t = 0; const lim = closed ? n : n - 1; for (let k = 0; k < lim; k++) { const b = (k + 1) % n; t += Math.hypot(r.Hm[2 * b] - r.Hm[2 * k], r.Hm[2 * b + 1] - r.Hm[2 * k + 1]); } r.rest = t / lim; r.home = 0.02; r.give = 1.12; r.iters = 4; r.span = 10; r.reach = 1.2; r.bend = 0.25; r.dx = r.dy = 0; return r; };
const stepRope = r => { const { n, P, V, Hm } = r, cl = r.closed, pin = k => k === r.grab || (!cl && (k === 0 || k === n - 1));
  if (r.grab >= 0) { const hx = Hm[2 * r.grab], hy = Hm[2 * r.grab + 1], ex = r.gx - hx, ey = r.gy - hy, el = Math.hypot(ex, ey) || 1e-6, lim = r.reach * Math.tanh(el / r.reach);
    r.dx = ex / el * lim; r.dy = ey / el * lim; }
  // 1. each bit of cord springs back toward its resting place
  for (let k = 0; k < n; k++) { const x = 2 * k; if (pin(k) && k !== r.grab) { P[x] = Hm[x]; P[x + 1] = Hm[x + 1]; V[x] = V[x + 1] = 0; continue; }
    V[x] = (V[x] + (Hm[x] - P[x]) * r.home) * 0.88; V[x + 1] = (V[x + 1] + (Hm[x + 1] - P[x + 1]) * r.home) * 0.88; P[x] += V[x]; P[x + 1] += V[x + 1]; }
  // 2. a grab takes hold of a stretch of cord, firmly at the hand and loosely further away
  if (r.grab >= 0) for (let k = 0; k < n; k++) { let dk = Math.abs(k - r.grab); if (cl) dk = Math.min(dk, n - dk); if (dk > r.span * 3) continue;
    const w = Math.exp(-(dk * dk) / (2 * r.span * r.span)), x = 2 * k, tx = Hm[x] + r.dx * w, ty = Hm[x + 1] + r.dy * w, f = k === r.grab ? 0.6 : 0.35 * w;
    P[x] += (tx - P[x]) * f; P[x + 1] += (ty - P[x + 1]) * f; V[x] *= 1 - w; V[x + 1] *= 1 - w; }
  // 3. bending: smooth out kinks relative to the resting curve (a gentle, stable averaging step)
  const S = r.tmp || (r.tmp = new Float32Array(n * 2)); S.set(P);
  for (let k = 0; k < n; k++) { if (pin(k)) continue; const a = cl ? (k - 1 + n) % n : k - 1, b = cl ? (k + 1) % n : k + 1; if (a < 0 || b >= n) continue; const x = 2 * k;
    P[x] += ((S[2 * a] + S[2 * b]) / 2 - S[x] - ((Hm[2 * a] + Hm[2 * b]) / 2 - Hm[x])) * r.bend; P[x + 1] += ((S[2 * a + 1] + S[2 * b + 1]) / 2 - S[x + 1] - ((Hm[2 * a + 1] + Hm[2 * b + 1]) / 2 - Hm[x + 1])) * r.bend; }
  // 4. the cord barely stretches, so a pull draws on the loops next to it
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
  r.w = KW * sc; r.home = 0.03; r.give = 1.06; r.iters = 6; r.span = 22; r.reach = 1.0; r.bend = 0.3; return r;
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
const N = still ? 16000 : innerWidth < 700 ? 24000 : 42000;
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
  kU[i] = R() * knot.n; kB[i] = R() < 0.2 ? (R() < 0.5 ? -1 : 1) * (0.88 + R() * 0.12) : (R() * 2 - 1) * 0.86; { const edge = Math.abs(kB[i]) > 0.87; kC.set(edge ? (R() < 0.5 ? KE : KG) : mix(KR, KR2, R()), j); }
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
const sandPts = new THREE.Points(geo, mat); sandPts.renderOrder = 3; sc.add(sandPts);


/* colours follow the theme: read the page's ink and background */
const css = () => { const s = getComputedStyle(document.body), bg = new THREE.Color(), ink = new THREE.Color();
  try { bg.setStyle(s.backgroundColor && s.backgroundColor !== 'rgba(0, 0, 0, 0)' ? s.backgroundColor : '#efe9df'); } catch (e) { bg.set('#efe9df'); }
  try { ink.setStyle(s.color || '#2b2622'); } catch (e) { ink.set('#2b2622'); }
  return { bg: [bg.r, bg.g, bg.b], ink: [ink.r, ink.g, ink.b], dark: bg.r * 0.3 + bg.g * 0.59 + bg.b * 0.11 < 0.45 }; };
let TH = css();
const kRole = new Uint8Array(N), kRnd = new Float32Array(N), bTone = new Float32Array(N), hRole = new Uint8Array(N);
for (let i = 0; i < N; i++) { const j = i * 3; kRole[i] = Math.abs(kB[i]) > 0.87 ? (R() < 0.5 ? 1 : 2) : 0; kRnd[i] = R();
  const c = hC.subarray(j, j + 3); hRole[i] = c[0] > 0.9 && c[1] > 0.6 && c[1] < 0.7 ? 1 : 0; }
const paint = () => { TH = css(); const d = TH.dark;
  const f1 = col3(d ? '#c43a44' : '#741021'), f2 = col3(d ? '#d4545a' : '#8c1a2c'), g1 = col3(d ? '#e4bf6a' : '#c0963f'), g2 = col3(d ? '#f0d08a' : '#d4ad5a');
  for (let i = 0; i < N; i++) { const j = i * 3; kC.set(kRole[i] === 0 ? mix(f1, f2, kRnd[i]) : kRole[i] === 1 ? g1 : g2, j); } };
paint(); new MutationObserver(() => { paint(); if (window.jtSolidColors) window.jtSolidColors(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

/* ---------- state + interaction ---------- */
let shape = 'knot', prev = 'knot', switchT = performance.now(), pulseT = performance.now(), phase = 0, swept = false, hold = !!window.jtIntro;
const rope = () => shape === 'knot' ? knot : null;
const btns = document.querySelectorAll('.shapes [data-shape]'), cap = document.getElementById('cap'), dnaBox = document.getElementById('dna'), glabel = document.getElementById('glabel'), sweepBtn = document.getElementById('sweepTop');
const HINT = { knot: 'Pull the knot. Its centre opens my roots in DNA.', dna: 'Click the helix to go back to the knot.' };
const setShape = s => { if (s !== 'dna' && s === shape && !swept) return; if (shape !== 'dna') prev = shape; shape = s; swept = false; switchT = performance.now();
  btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.shape === s))); if (cap) cap.textContent = HINT[s];
  if (dnaBox) dnaBox.hidden = s !== 'dna'; if (glabel) glabel.style.opacity = s === 'dna' ? 1 : 0; if (sweepBtn) sweepBtn.querySelector('span').textContent = 'sweep';
  tip.style.opacity = 0; setHover(-1); };
btns.forEach(b => b.addEventListener('click', () => setShape(b.dataset.shape === shape && shape === 'dna' ? prev : b.dataset.shape)));
const pile = new Float32Array(N * 2); for (let i = 0; i < N; i++) { const a = R() * TAU, pr = Math.pow(R(), 0.7) * 0.55; pile[2 * i] = Math.cos(a) * pr; pile[2 * i + 1] = -2.5 + R() * 0.6 * (0.55 - pr); }
const setSweep = v => { swept = v; switchT = performance.now(); if (v) { setHover(-1); tip.style.opacity = 0; if (dnaBox) dnaBox.hidden = true; if (glabel) glabel.style.opacity = 0; }
  else if (shape === 'dna') { if (dnaBox) dnaBox.hidden = false; if (glabel) glabel.style.opacity = 1; }
  if (sweepBtn) sweepBtn.querySelector('span').textContent = v ? 'rebuild' : 'sweep'; };
if (sweepBtn) sweepBtn.addEventListener('click', () => setSweep(!swept));
window.jtHelix = v => setShape(v ? 'dna' : prev);
window.jtScatter = () => { hold = false; if (still) return; for (let i = 0; i < N; i++) { pos[i * 3] = pile[2 * i]; pos[i * 3 + 1] = pile[2 * i + 1]; } switchT = performance.now(); };
if (hold) for (let i = 0; i < N; i++) { pos[i * 3] = pile[2 * i]; pos[i * 3 + 1] = pile[2 * i + 1]; }
let down = false, moved = 0, sx = 0, sy = 0; const el = ren.domElement;
el.addEventListener('pointerdown', e => { down = true; moved = 0; sx = e.clientX; sy = e.clientY; const r = rope(); if (!r || swept) return;
  const [x, y] = toWorld(e.clientX, e.clientY), k = nearest(r, x, y, 0.42); if (k >= 0) { r.grab = k; r.gx = x; r.gy = y; el.setPointerCapture(e.pointerId); el.style.cursor = 'grabbing'; tip.style.opacity = 0; } });
el.addEventListener('pointermove', e => { const r = rope(), [x, y] = toWorld(e.clientX, e.clientY);
  if (down) { moved += Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy); sx = e.clientX; sy = e.clientY; }
  if (r && r.grab >= 0) { r.gx = x; r.gy = y; return; }
  const b = fig.getBoundingClientRect(), at = t => { tip.textContent = t; tip.style.left = (e.clientX - b.left) + 'px'; tip.style.top = (e.clientY - b.top) + 'px'; tip.style.opacity = 1; };
  if (swept) { el.style.cursor = ''; tip.style.opacity = 0; return; }
  if (!r) { el.style.cursor = 'pointer'; at('Click to go back'); return; }
  const k = nearest(r, x, y, 0.32), g = k >= 0 ? r.reg[k] : -1; el.style.cursor = k >= 0 ? 'grab' : ''; setHover(g);
  if (g >= 0) at(shape === 'knot' && g === 0 ? 'Roots · click to see them in DNA' : R_[g].name + ' →'); else tip.style.opacity = 0; });
const release = () => { down = false; const r = rope(); if (r && r.grab >= 0) { r.grab = -1; el.style.cursor = ''; } };
el.addEventListener('pointerup', release); el.addEventListener('pointercancel', release);
el.addEventListener('pointerleave', () => { if (!down) { setHover(-1); tip.style.opacity = 0; } });
el.addEventListener('click', e => { if (moved > 6 || swept) return; if (shape === 'dna') { setShape(prev); return; }
  const r = rope(), [x, y] = toWorld(e.clientX, e.clientY), k = nearest(r, x, y, 0.32); if (k < 0) return; const g = r.reg[k];
  if (shape === 'knot' && g === 0) setShape('dna'); else if (g >= 0) go(g); });
let vis = true; new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(fig);


/* the solid knot: a ribbon mesh (gold border under a maroon face) that follows the cord; it appears once the sand has settled */
const NS = knot.n, faceG = new THREE.BufferGeometry(), edgeG = new THREE.BufferGeometry();
const fPos = new Float32Array((NS + 1) * 2 * 3), ePos = new Float32Array((NS + 1) * 2 * 3), fCol = new Float32Array((NS + 1) * 2 * 3), idx = [];
for (let k = 0; k < NS; k++) { const a = 2 * k, b = a + 1, c = a + 2, d = a + 3; idx.push(a, b, c, b, d, c); }
faceG.setIndex(idx); edgeG.setIndex(idx);
faceG.setAttribute('position', new THREE.BufferAttribute(fPos, 3)); faceG.setAttribute('color', new THREE.BufferAttribute(fCol, 3)); edgeG.setAttribute('position', new THREE.BufferAttribute(ePos, 3));
const faceM = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, side: THREE.DoubleSide });
const edgeM = new THREE.MeshBasicMaterial({ color: 0xc0963f, transparent: true, opacity: 0, side: THREE.DoubleSide });
const faceMesh = new THREE.Mesh(faceG, faceM), edgeMesh = new THREE.Mesh(edgeG, edgeM); faceMesh.renderOrder = 2; edgeMesh.renderOrder = 1;
sc.add(edgeMesh); sc.add(faceMesh);
window.jtSolidColors = () => solidColors(); let solidA = 0, faceRGB = col3('#741021'), hiRGB = [0.86, 0.62, 0.32];
const solidColors = () => { const d = TH.dark; faceRGB = col3(d ? '#b8333f' : '#741021'); edgeM.color.set(d ? '#e4bf6a' : '#c0963f'); hiRGB = d ? [1, 0.9, 0.7] : [0.86, 0.62, 0.32]; };
solidColors();
const buildSolid = () => { const P = knot.P, Z = knot.Z, w = knot.w, wf = w * 0.84;
  for (let q = 0; q <= NS; q++) { const k = q % NS, x = P[2 * k], y = P[2 * k + 1], z = Z[k], nx = kNx[k], ny = kNy[k], o = q * 6;
    ePos[o] = x + nx * w; ePos[o + 1] = y + ny * w; ePos[o + 2] = z - 0.003; ePos[o + 3] = x - nx * w; ePos[o + 4] = y - ny * w; ePos[o + 5] = z - 0.003;
    fPos[o] = x + nx * wf; fPos[o + 1] = y + ny * wf; fPos[o + 2] = z; fPos[o + 3] = x - nx * wf; fPos[o + 4] = y - ny * wf; fPos[o + 5] = z;
    const c = hover >= 0 && knot.reg[k] === hover ? mix(faceRGB, hiRGB, 0.3) : faceRGB; fCol.set(c, o); fCol.set(c, o + 3); }
  faceG.attributes.position.needsUpdate = true; edgeG.attributes.position.needsUpdate = true; faceG.attributes.color.needsUpdate = true; };
/* ---------- frame loop ---------- */
const HL = 5.4, HRAD = 0.78, TURNS = 2.2;
const tick = t => { requestAnimationFrame(tick); if (!vis) return;
  stepRope(knot); if (!still) phase += 0.012;
  const since = t - switchT, settled = since > 1800, px = -3.4 + (((t - pulseT) % 2600) / 2600) * 7.2, r = rope(), d = TH.dark, ink = TH.ink, bg = TH.bg;
  const SL1_ = d ? col3('#9fb2c6') : SL1, SL2_ = d ? col3('#4a5668') : SL2;
  if (shape === 'knot') { const n = knot.n, P = knot.P; for (let k = 0; k < n; k++) { const a = (k - 2 + n) % n, b = (k + 2) % n;
      let tx = P[2 * b] - P[2 * a], ty = P[2 * b + 1] - P[2 * a + 1]; const l = Math.hypot(tx, ty) || 1; kNx[k] = -ty / l; kNy[k] = tx / l; } }
  const wantSolid = shape === 'knot' && !swept && !hold && (still || since > 1700);
  solidA = wantSolid ? Math.min(1, solidA + (still ? 1 : 0.06)) : 0; // breaks into sand at once, settles back into solid gently
  if (solidA > 0) buildSolid(); faceM.opacity = edgeM.opacity = solidA; faceMesh.visible = edgeMesh.visible = solidA > 0; mat.opacity = 1 - solidA * solidA; mat.depthWrite = solidA === 0; sandPts.visible = solidA < 1;
  if (shape === 'dna' && glabel) { const [gx, gy] = toScreen(0, HRAD + 0.55); glabel.style.left = gx + '%'; glabel.style.top = gy + '%'; }
  for (let i = 0; i < N; i++) { const j = i * 3; let X, Y, Z = 0, C;
    if (swept || hold) { X = pile[2 * i]; Y = pile[2 * i + 1]; C = col.subarray(j, j + 3); }
    else if (shape === 'knot') { const p = nodeAt(knot, kU[i]), k = p[3], k2 = (k + 1) % knot.n, f = kU[i] - Math.floor(kU[i]);
      let nx = kNx[k] + (kNx[k2] - kNx[k]) * f, ny = kNy[k] + (kNy[k2] - kNy[k]) * f; const nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
      X = p[0] + nx * kB[i] * knot.w; Y = p[1] + ny * kB[i] * knot.w; Z = p[2] + (Math.abs(kB[i]) > 0.87 ? -0.002 : 0);
      C = kC.subarray(j, j + 3); if (hover >= 0 && knot.reg[k] === hover) C = mix(C, d ? [1, 0.9, 0.7] : [0.86, 0.62, 0.32], 0.35); }
    else if (shape === 'beat') { const p = nodeAt(beat, bU[i]), k = p[3];
      if (bMode[i] === 0) { X = p[0] + bOx[i]; Y = p[1] + bOy[i]; Z = 0.1; const dd = (X - px) / 0.16, glow = Math.exp(-dd * dd) + (X < px ? 0.35 * Math.exp(-(px - X) * 2.5) : 0); C = mix(ink, RED, Math.min(1, glow)); }
      else { X = p[0] + bOx[i]; Y = p[1] + bOy[i]; Z = -0.1; const c0 = bC.subarray(j, j + 3); C = c0[0] > 0.99 && c0[1] > 0.99 ? SNOW : mix(SL2_, SL1_, Math.max(0, Math.min(1, (0.79 - c0[0]) / (0.79 - 0.33)))); }
      if (hover >= 0 && beat.reg[k] === hover) C = mix(C, bMode[i] ? [1, 1, 1] : RED, bMode[i] ? 0.3 : 0.6); }
    else { const x = (hT[i] - 0.5) * HL, th = hT[i] * TURNS * TAU + phase; let y, z;
      if (hS[i] < 2) { const a = th + hS[i] * Math.PI; y = HRAD * Math.cos(a); z = HRAD * Math.sin(a); }
      else { const u = hV[i]; y = HRAD * ((1 - u) * Math.cos(th) + u * Math.cos(th + Math.PI)); z = HRAD * ((1 - u) * Math.sin(th) + u * Math.sin(th + Math.PI)); }
      X = x; Y = y * 0.92 + z * 0.12; Z = z; let dc = hC.subarray(j, j + 3); if (d && !hRole[i]) dc = mix(dc, [1, 1, 1], 0.25); C = mix(dc, bg, Math.max(0, -z / HRAD) * 0.5); }
    const k = still ? 1 : swept ? spd[i] * 0.8 : settled && r ? (shape === 'knot' ? 0.7 : 0.38) : since < 120 ? 0.02 : spd[i];
    pos[j] += (X - pos[j]) * k; pos[j + 1] += (Y - pos[j + 1]) * k; pos[j + 2] = Z;
    const ck = still ? 1 : 0.14; col[j] += (C[0] - col[j]) * ck; col[j + 1] += (C[1] - col[j + 1]) * ck; col[j + 2] += (C[2] - col[j + 2]) * ck; }
  geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true; ren.render(sc, cam); };
requestAnimationFrame(tick);
if (location.hash === '#dna') setTimeout(() => setShape('dna'), still ? 0 : 1400);
if (location.hash === '#sweep') setTimeout(() => setSweep(true), still ? 0 : 1600);
}else{fig.innerHTML='<div class="ph" style="position:absolute;inset:0">The symbol couldn’t load. Use the links above to explore.</div>';}
}

/* Bracket buttons: each word's box eases between its English and Tibetan widths, so the brackets breathe instead of jumping */
(()=>{const fit=()=>document.querySelectorAll('.homenav .w').forEach(w=>{const e=w.querySelector('.e'),t=w.querySelector('.t');if(!e||!t)return;w.style.setProperty('--ew',e.getBoundingClientRect().width+'px');w.style.setProperty('--tw',Math.max(t.scrollWidth,t.getBoundingClientRect().width)+'px');});
(document.fonts&&document.fonts.ready||Promise.resolve()).then(fit);addEventListener('resize',fit);if(document.fonts){document.fonts.load('18px "Noto Serif Tibetan"','རྩ་བ།').then(fit,()=>{});document.fonts.addEventListener('loadingdone',fit);}})();
