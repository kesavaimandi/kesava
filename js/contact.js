// Copy buttons in the Contact section
document.querySelectorAll('.cp').forEach(b=>b.addEventListener('click',()=>{const t=b.dataset.c;try{navigator.clipboard.writeText(t).then(()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1500)},()=>{b.textContent='Select text'})}catch(e){b.textContent='Select text'}}));
