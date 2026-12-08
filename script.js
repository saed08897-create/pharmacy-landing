(function(){
const btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav-links');
if(btn&&nav){btn.addEventListener('click',()=>{const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));});nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}});}
const box=document.getElementById('lightbox'),big=document.getElementById('lightbox-img');let lastFocus=null;
function openBox(src,alt){lastFocus=document.activeElement;big.src=src;big.alt=alt||'عرض مكبر';box.hidden=false;box.querySelector('.close-btn').focus();}
function closeBox(){box.hidden=true;big.src='';if(lastFocus)lastFocus.focus();}
document.querySelectorAll('.gallery-item button').forEach(item=>item.addEventListener('click',()=>{const im=item.querySelector('img');openBox(item.dataset.src,im?im.alt:'');}));
if(box){box.addEventListener('click',e=>{if(e.target!==big)closeBox();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)closeBox();});}
})();