// Smooth scrolling inside sections, firm scrolling between sections
(()=>{let lock=0,acc=0,lastW=0,gScroll=false,tS=0,eS=null;
const idx=()=>Math.round(M.scrollTop/M.clientHeight),bd=i=>secs[i].querySelector('.body');
const can=b=>b.scrollHeight>b.clientHeight+1;
const atEdge=(b,d)=>!can(b)||(d>0?b.scrollTop+b.clientHeight>=b.scrollHeight-1:b.scrollTop<=1);
function go(d){const i=idx(),j=Math.max(0,Math.min(secs.length-1,i+d));if(j===i)return;lock=Date.now()+900;const b=bd(j);b.scrollTo({top:d>0?0:b.scrollHeight,behavior:'instant'});secs[j].scrollIntoView({behavior:'smooth'})}
M.addEventListener('wheel',e=>{if(e.ctrlKey)return;
 const d=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?M.clientHeight:1);if(!d)return;
 const now=Date.now(),b=bd(idx()),dir=d>0?1:-1;
 if(now-lastW>250){acc=0;gScroll=false}lastW=now;
 if(!atEdge(b,dir)){gScroll=true;if(!b.contains(e.target)){e.preventDefault();b.scrollBy({top:d,behavior:'smooth'})}return}
 e.preventDefault();
 if(now<lock||gScroll)return;
 acc+=Math.abs(d);if(acc>=(can(b)?160:100)){acc=0;go(dir)}},{passive:false});
M.addEventListener('touchstart',e=>{tS=e.touches[0].clientY;const i=idx(),b=bd(i);eS={t:atEdge(b,-1),b:atEdge(b,1),i}},{passive:true});
M.addEventListener('touchend',e=>{if(!eS||Date.now()<lock)return;const dy=tS-e.changedTouches[0].clientY;if(Math.abs(dy)<80)return;
 const d=dy>0?1:-1,b=bd(eS.i);if(d>0?(eS.b&&atEdge(b,1)):(eS.t&&atEdge(b,-1)))go(d);eS=null},{passive:true});
document.addEventListener('keydown',e=>{if(!ov.hidden||e.ctrlKey||e.metaKey||e.altKey)return;
 if(['INPUT','TEXTAREA','BUTTON','SELECT','A'].includes(document.activeElement.tagName))return;
 const k=e.key;let d=0;if(k==='ArrowDown'||k==='PageDown'||(k===' '&&!e.shiftKey))d=1;else if(k==='ArrowUp'||k==='PageUp'||(k===' '&&e.shiftKey))d=-1;if(!d)return;
 e.preventDefault();const b=bd(idx());
 if(!atEdge(b,d))b.scrollBy({top:d*Math.max(120,b.clientHeight*.8),behavior:'smooth'});else if(Date.now()>=lock)go(d)});
addEventListener('resize',()=>{const i=secs.findIndex(x=>x.classList.contains('on'));if(i>=0)M.scrollTo({top:i*M.clientHeight,behavior:'instant'})});
})();
