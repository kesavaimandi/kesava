// Section dots, top menu highlight and blur in/out animation
const secs=[...document.querySelectorAll('.sec')],names=['Home','About','Skills','Projects','Experience','Education','Certifications','Contact'];
$('dots').innerHTML=secs.map((s,i)=>`<button data-t="${s.id}" aria-label="${names[i]}" title="${names[i]}"></button>`).join('');
$('dots').addEventListener('click',e=>{const b=e.target.closest('button');if(b)$(b.dataset.t).scrollIntoView({behavior:'smooth'})});
function act(id){document.querySelectorAll('#dots button').forEach(b=>b.classList.toggle('act',b.dataset.t==id));document.querySelectorAll('nav ul a').forEach(a=>a.classList.toggle('act',a.getAttribute('href')=='#'+id))}
const io=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('on',e.isIntersecting);if(e.isIntersecting)act(e.target.id)}),{root:M,threshold:.55});
secs.forEach(s=>io.observe(s));act('home');M.focus({preventScroll:true});
