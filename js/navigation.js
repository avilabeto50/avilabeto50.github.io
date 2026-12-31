(() => {
  const header = document.querySelector('.fc-header');
  const home = !!document.querySelector('#pubList');
  const root = location.pathname.endsWith('/project.html') ? '../' : '';
  const sections = {about:'Home', research:'Research', pubs:'Publications', presentations:'Talks', news:'News', contact:'Contact', projects:'Side Projects', software:'Software'};
  header.innerHTML = `
    <a class="crest" href="${root}index.html" aria-label="Alberto Avila Jiménez home">
      <svg viewBox="0 0 48 54" fill="none" aria-hidden="true">
        <path stroke="currentColor" stroke-width="2" d="M3 3h42v25q0 14-21 23Q3 42 3 28Z"/>
        <path fill="currentColor" d="M5 32 18 12h6l-1 14-5 7 1-14-8 13Zm14 0 13-20h6l-1 20h-6l1-13-8 13Z"/>
        <path fill="#8effce" d="M17 37h15l-3 3H14Z"/>
      </svg>
    </a>
    <div class="phone-links">
      <a href="${home?'':root+'index.html'}#research">Research</a>
      <a href="${home?'':root+'index.html'}#pubs">Publications</a>
    </div>
    <button class="nav-toggle" aria-label="Menu" aria-controls="fc-nav" aria-expanded="false">
      <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <path d="M3 6H21M3 12H21M3 18H21"/><path d="M5 5L19 19M19 5L5 19"/>
      </svg>
    </button>
    <nav aria-label="Main navigation" id="fc-nav">
      ${Object.entries(sections).map(([key,label])=>{
        const href = key==='projects' ? root+'projects.html' : (home?'':root+'index.html')+'#'+key;
        return `<a data-tab="${key}" href="${href}">${label}</a>`;
      }).join('')}
    </nav>
    <a class="fc-cv" href="${root}files/PDFs/Avila-Master.pdf">
      <svg viewBox="0 0 24 24" width="19" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 2h9l5 5v15H5ZM14 2v6h5M8 12h8m-8 4h6"/></svg>CV ↗
    </a>`;
  const links = [...header.querySelectorAll('nav a')];
  links.forEach(link=>link.dataset.label=link.textContent);
  const phone = matchMedia('(max-width:670px)');
  const toggle = header.querySelector('.nav-toggle');
  const expanded = () => toggle.getAttribute('aria-expanded')==='true';
  const setOpen = open => toggle.setAttribute('aria-expanded',String(open));
  toggle.onclick = () => setOpen(!expanded());
  phone.addEventListener('change',()=>setOpen(false));
  document.addEventListener('click',e=>{
    if(expanded() && !toggle.contains(e.target)) setOpen(false);
  });
  document.addEventListener('focusin',e=>{
    if(!toggle.contains(e.target) && !e.target.closest('#fc-nav')) setOpen(false);
  });
  const screens = [...document.querySelectorAll('main > section')];
  function show(){
    const id = location.hash.slice(1);
    const screen = screens.find(s=>s.id===id);
    const tab = !home ? 'projects' : screen?.dataset.tab || screen?.id || 'about';
    const active = links.find(a=>a.dataset.tab===tab) || links[0];
    links.forEach(a=>a.removeAttribute('aria-current'));
    active.setAttribute('aria-current','page');
    header.querySelectorAll('.phone-links a').forEach(a=>{
      if(home && a.hash===active.hash) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    const nav = active.parentElement;
    nav.scrollLeft = active.offsetLeft - (nav.clientWidth-active.offsetWidth)/2;
    if(!home) return;
    screens.forEach(s=>s.hidden=(s.dataset.tab || s.id)!==tab);
    if (id==='collaborators' || id==='teaching') document.getElementById(id).scrollIntoView();
    else window.scrollTo(0,0);
  }
  show();
  if(home) document.querySelector('.skip-link').addEventListener('click',e=>{
    e.preventDefault();
    document.querySelector('main').focus();
  });
  if(home) addEventListener('hashchange',()=>{
    show();
    if(!header.contains(document.activeElement)) document.querySelector('main').focus({preventScroll:true});
  });
  document.addEventListener('keydown',e=>{
    if(e.ctrlKey || e.altKey || e.metaKey || e.shiftKey || e.target.closest('input,select,textarea,[contenteditable],.intro-figure')) return;
    if(phone.matches){
      if(e.key==='Escape' && expanded()){e.preventDefault();setOpen(false);toggle.focus();}
      if(!expanded()) return;
    }
    if(!home && !header.contains(e.target)) return;
    if(e.key==='Escape' && home){location.hash='about';links[0].focus();return;}
    if(!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const index=links.indexOf(e.target.closest('nav a') || header.querySelector('nav [aria-current]'));
    links[(index+(e.key==='ArrowLeft'?-1:1)+links.length)%links.length].focus();
  });
})();
