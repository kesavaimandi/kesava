// Renders project cards and the "More about project" pop-up
$('plist').innerHTML=P.map((p,i)=>`<article class="proj"><div class="fig">${art(p.type)}</div><div><h3>${p.t}</h3><p>${p.s}</p><div class="tags">${p.tags.map(x=>`<span>${x}</span>`).join('')}</div><div class="acts"><button class="btn solid" data-i="${i}">More about project</button><a class="btn ghost" href="https://github.com/kesavaimandi" target="_blank" rel="noopener">Source code</a></div></div></article>`).join('');
let opener=null;const ov=$('ov'),lock=['header','main','dots'];
function setInert(v){['header','#main','#dots'].forEach(s=>{document.querySelector(s).inert=v})}
function openM(i,btn){const p=P[i];opener=btn;$('mt').textContent=p.t;
$('mb').innerHTML=`<p>${p.ov}</p><h4>How it works</h4><div class="fig">${flow(p.flow)}</div><p class="cap">Processing pipeline</p><h4>Key features</h4><ul>${p.feats.map(f=>`<li>${f}</li>`).join('')}</ul><h4>Results</h4><div class="fig">${art(p.chart)}</div><p class="cap">${p.cap}</p><p>${p.out}</p><h4>Tech stack</h4><div class="tags">${p.tags.map(x=>`<span>${x}</span>`).join('')}</div>`;
$('mb').scrollTop=0;ov.hidden=false;setInert(true);requestAnimationFrame(()=>{ov.classList.add('show');$('cl').focus()})}
function closeM(){ov.classList.remove('show');setInert(false);setTimeout(()=>{ov.hidden=true},250);if(opener)opener.focus()}
$('plist').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b)openM(+b.dataset.i,b)});
$('cl').onclick=closeM;ov.addEventListener('click',e=>{if(e.target===ov)closeM()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!ov.hidden)closeM()});
