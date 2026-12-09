/* Flowing watercolor wash behind the page */
(function(){const cv=document.getElementById('wash');const gl=cv.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:false,powerPreference:'low-power'});if(!gl)return;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const fs=`precision mediump float;uniform vec2 R;uniform float T,S,V;uniform vec2 M;uniform vec3 c0,c1,c2,c3,cf;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){v+=a*n(p);p=r*p*2.03;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/R;float ar=R.x/R.y;vec2 p=vec2(uv.x*ar,uv.y+S);float t=T*.03;
vec2 st=p*vec2(1.05,3.1);
float md=length((uv-M)*vec2(ar,1.));float pull=(1.-smoothstep(0.,.38,md));
vec2 q=vec2(fbm(st+vec2(t,0.)),fbm(st+vec2(5.2,1.3)-vec2(0.,t*.7)));q+=pull*.35*vec2(1.,.4)+V*.25;
float v=fbm(st+1.7*q+vec2(t*.45,0.));
float b=fbm(p*vec2(.75,5.6)+q*1.25+vec2(t*.3,0.));
vec3 col=mix(c0,c1,smoothstep(.12,.55,v));
col=mix(col,c2,smoothstep(.34,.78,v*b*1.7));
col=mix(col,c3,smoothstep(.56,.92,b)*.62);
float s=n(vec2(p.x*6.5,p.y*85.)+q*3.);
float fl=smoothstep(.8,.97,s)*smoothstep(.45,.78,b);
col=mix(col,cf,fl*.42);
float lk=dot(c2,vec3(.299,.587,.114))>.6?.3:1.;float e=abs(v-.5);col*=1.-lk*(.1-.18*smoothstep(0.,.11,e));
col+=pull*.05*(c3-c0);
col+=(h(gl_FragCoord.xy+fract(T))-.5)*.022;
col*=1.-lk*.22*pow(length(uv-.5)*1.25,2.);
gl_FragColor=vec4(col,1.);}`;
function sh(t,src){const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));return null;}return o;}
const v=sh(gl.VERTEX_SHADER,vs),f=sh(gl.FRAGMENT_SHADER,fs);if(!v||!f)return;
const pr=gl.createProgram();gl.attachShader(pr,v);gl.attachShader(pr,f);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
const U={};['R','T','S','V','M','c0','c1','c2','c3','cf'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));
const hex=c=>{c=c.trim();if(c[0]==='#'&&c.length===7)return[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);return[0,0,0];};
function colors(){const cs=getComputedStyle(document.body);[['c0','--w0'],['c1','--w1'],['c2','--w2'],['c3','--w3'],['cf','--fleck']].forEach(([u,k])=>gl.uniform3fv(U[u],hex(cs.getPropertyValue(k))));}
const scale=.5;let W=0,H=0;
function resize(){W=Math.max(2,Math.round(innerWidth*scale));H=Math.max(2,Math.round(innerHeight*scale));cv.width=W;cv.height=H;gl.viewport(0,0,W,H);gl.uniform2f(U.R,W,H);}
let mx=.5,my=.5,tmx=.5,tmy=.5,sy=0,vel=0,lastS=scrollY,last=0,vis=!document.hidden;let tOff=0;try{tOff=parseFloat(sessionStorage.getItem('jt-wash-t'))||0;}catch(e){}const t0=performance.now()-tOff*1000;
addEventListener('pagehide',()=>{try{sessionStorage.setItem('jt-wash-t',((performance.now()-t0)/1000).toFixed(2));}catch(e){}});
addEventListener('pointermove',e=>{tmx=e.clientX/innerWidth;tmy=1-e.clientY/innerHeight;},{passive:true});
function draw(now){const T=still?12:(now-t0)/1000;const ts=scrollY/innerHeight*.35;sy+=(ts-sy)*.08;const dv=Math.min(1,Math.abs(scrollY-lastS)/60);lastS=scrollY;vel+=(dv-vel)*.06;mx+=(tmx-mx)*.04;my+=(tmy-my)*.04;
  gl.uniform1f(U.T,T);gl.uniform1f(U.S,still?scrollY/innerHeight*.35:sy);gl.uniform1f(U.V,vel);gl.uniform2f(U.M,mx,my);gl.drawArrays(gl.TRIANGLES,0,3);}
function loop(now){if(!vis)return;requestAnimationFrame(loop);if(now-last<33)return;last=now;draw(now);}
resize();colors();draw(performance.now());if(tOff>0)cv.style.transition='none';cv.classList.add('on');
if(still){addEventListener('scroll',()=>requestAnimationFrame(draw),{passive:true});}else requestAnimationFrame(loop);
addEventListener('resize',()=>{resize();draw(performance.now());});
document.addEventListener('visibilitychange',()=>{vis=!document.hidden;if(vis&&!still)requestAnimationFrame(loop);});
new MutationObserver(()=>{colors();draw(performance.now());}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
})();
