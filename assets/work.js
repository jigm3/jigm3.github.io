/* Work and research rows: open on click */
document.querySelectorAll('.item .row').forEach(b=>b.addEventListener('click',()=>{const it=b.closest('.item'),open=!it.classList.contains('open');it.classList.toggle('open',open);b.setAttribute('aria-expanded',String(open));}));
