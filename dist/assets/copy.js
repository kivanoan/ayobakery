document.querySelectorAll('[data-go]').forEach(a=>a.addEventListener('click',()=>{const b=document.querySelector('.filters [data-filter="'+a.dataset.go+'"]');if(b)b.click();}));
