/* Life: the record shelf. Covers load from Spotify's image server; if one can't load, the hand-set sleeve under it shows instead. */
(()=>{
const shelf=document.getElementById('shelf'),player=document.getElementById('player'),frame=document.getElementById('pframe'),close=document.getElementById('pclose'),hint=document.querySelector('.shint');
if(!shelf)return;
const sleeves=[...shelf.querySelectorAll('.sleeve')],idle=hint?hint.textContent:'';
const name=b=>{const l=b.closest('.rec').querySelector('.rl');return l.querySelector('b').textContent+' · '+l.querySelector('span').textContent;};
sleeves.forEach(b=>{
  b.addEventListener('pointerenter',()=>{if(!cur&&hint)hint.textContent=name(b);});
  b.addEventListener('pointerleave',()=>{if(!cur&&hint)hint.textContent=idle;});
  b.addEventListener('focus',()=>{if(!cur&&hint)hint.textContent=name(b);});
});
let cur=null;
const stop=()=>{if(cur){cur.classList.remove('on');cur.setAttribute('aria-pressed','false');cur.closest('.rec').classList.remove('on');}
  cur=null;shelf.classList.remove('playing');player.hidden=true;frame.src='about:blank';if(hint)hint.textContent=idle;};
const play=b=>{if(cur===b){stop();return;}
  if(cur){cur.classList.remove('on');cur.setAttribute('aria-pressed','false');cur.closest('.rec').classList.remove('on');}
  cur=b;b.classList.add('on');b.setAttribute('aria-pressed','true');b.closest('.rec').classList.add('on');shelf.classList.add('playing');
  frame.src='https://open.spotify.com/embed/album/'+b.dataset.id+'?utm_source=generator&theme=0';player.hidden=false;
  if(hint)hint.textContent='Now spinning · '+name(b);};
sleeves.forEach(b=>b.addEventListener('click',()=>play(b)));
close.addEventListener('click',stop);
addEventListener('keydown',e=>{if(e.key==='Escape'&&cur)stop();});
// a barcode for the bottom of the receipt
const bc=document.querySelector('.receipt .bc');
if(bc){let seed=11;const r=()=>(seed=seed*16807%2147483647)/2147483647;let s='';for(let i=0;i<58;i++)s+='<i style="width:'+(1+Math.floor(r()*3))+'px"></i>';bc.innerHTML=s;}
})();
