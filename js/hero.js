// Home page: the notebook window appears, types its code like a person, a cursor clicks Run, and the bar plot builds
(()=>{
const nb=document.getElementById('nb'),code=document.getElementById('code'),run=document.getElementById('run'),
  label=document.getElementById('runl'),out=document.getElementById('outc'),cur=document.getElementById('cur'),
  bars=[...document.querySelectorAll('#hb i')];
if(!nb||!code)return;
const SRC=`import numpy as np

rng = np.random.default_rng(42)
params = sample_inputs(rng)
life = paris_law_life(params)
sens = sensitivity(params, life)
sens.plot.bar()`;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
// Minimal syntax highlighting: keywords, numbers, function calls
const hl=t=>esc(t).replace(/(\b(?:import|as|from)\b)|(\b\d+\b)|(\b[A-Za-z_]\w*)(?=\()/g,
  (m,k,n)=>k?`<span class="k">${m}</span>`:n?`<span class="s">${m}</span>`:`<span class="f">${m}</span>`);
const caret='<span class="caret"></span>';

async function type(){
  for(let i=0;i<=SRC.length;i++){
    code.innerHTML=hl(SRC.slice(0,i))+caret;
    const ch=SRC[i-1];let d=18+Math.random()*34;           // uneven rhythm, like a person
    if(ch==='\n')d+=200+Math.random()*120;                  // pause at the end of a line
    else if(ch===' ')d+=14;
    else if('(.,_='.includes(ch))d+=24;
    if(Math.random()<.025)d+=300+Math.random()*250;         // occasional hesitation
    await sleep(d);
  }
}
function drawBars(){                                          // bars grow from the bottom, one by one
  bars.forEach(b=>{b.style.transition='none';b.style.height='0'});
  void nb.offsetWidth;                                       // restart the transition
  bars.forEach((b,i)=>{b.style.transition=`height .75s cubic-bezier(.22,1,.36,1) ${reduce?0:i*.45}s`;b.style.height=b.dataset.h});
}
async function runIt(){
  run.disabled=true;run.classList.remove('ready');label.textContent='Running…';
  await sleep(reduce?0:650);
  out.classList.add('show');drawBars();
  label.textContent='Run again';run.disabled=false;
}
run.addEventListener('click',runIt);
async function autoRun(){                                     // a mouse pointer glides to Run and clicks it
  const a=nb.getBoundingClientRect(),b=run.getBoundingClientRect();
  const x=b.left-a.left+b.width*.45,y=b.top-a.top+b.height*.4;
  cur.style.transition='none';cur.style.opacity='0';
  cur.style.transform=`translate(${a.width*.5}px,${a.height*.62}px)`;
  void cur.offsetWidth;cur.style.transition='';cur.style.opacity='1';
  await sleep(300);
  cur.style.transform=`translate(${x}px,${y}px)`;
  await sleep(1150);
  cur.classList.add('click');run.classList.add('press');await sleep(180);
  cur.classList.remove('click');run.classList.remove('press');
  await runIt();
  await sleep(700);cur.style.opacity='0';
}
if(reduce){nb.classList.add('in');code.innerHTML=hl(SRC);runIt()}
else setTimeout(async()=>{nb.classList.add('in');await sleep(900);await type();await sleep(450);await autoRun()},550);
})();
