(() => {
  const menu = document.querySelector('.menu-toggle');
  const links = document.getElementById('navLinks');
  function closeMenu() { menu.setAttribute('aria-expanded','false'); links.classList.remove('is-open'); menu.textContent='Menu +'; }
  menu.addEventListener('click', () => {
    const open=menu.getAttribute('aria-expanded')!=='true';
    menu.setAttribute('aria-expanded',String(open));links.classList.toggle('is-open',open);menu.textContent=open?'Close −':'Menu +';
  });
  links.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
  document.getElementById('modeToggle').addEventListener('click',()=>{
    const current=document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
    const next=current==='dark'?'light':'dark';document.documentElement.dataset.theme=next;
    try{localStorage.setItem('theme',next);}catch(_){}
  });
})();

if (document.getElementById('pubList')) {
  document.getElementById('year').textContent = new Date().getFullYear();
  const spy = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach(e => {
      document.querySelectorAll('#navLinks a[href^="#"]').forEach(a => {
        const active = a.hash === '#' + e.target.id;
        a.classList.toggle('active', active);
        if (active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
      });
    });
  }, {rootMargin:'-15% 0px -65% 0px',threshold:0});
  ['research','pubs','presentations','software','contact'].forEach(id => spy.observe(document.getElementById(id)));
}
