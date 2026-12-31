// Each design has a complete set of static pages. Keep deep links shareable.
(() => {
  const pairs = [
    ['index.html','fc.html'],
    ['projects.html','fc-projects.html'],
    ['project.html','fc-project.html']
  ];
  const file = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') + '.html';
  const pair = pairs.find(names=>names.includes(file));
  if (!pair) return;
  const editorial = file === pair[0];
  const ball = new URL('../files/images/football.svg',document.currentScript.src).href;
  const key = 'football-invitation';
  let seen = false;
  try { seen = sessionStorage.getItem(key)==='seen'; } catch {}
  function remember(){
    seen = true;
    try { sessionStorage.setItem(key,'seen'); } catch {}
  }
  function destination(){
    const url = new URL(editorial ? pair[1] : pair[0],location.href);
    url.search = location.search;
    url.hash = location.hash;
    return url.href;
  }
  const switcher = document.createElement('a');
  switcher.className = 'kit-switch';
  switcher.title = editorial ? 'Switch to EAFC theme' : 'Switch to editorial theme';
  switcher.setAttribute('aria-label',switcher.title);
  switcher.innerHTML = editorial
    ? `<img src="${ball}" alt="" width="23" height="23">`
    : '<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" aria-hidden="true"><path d="M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3ZM12 6v15"/></svg> Editorial';
  const nav = document.querySelector(editorial ? '#navLinks' : '#fc-nav');
  nav.append(switcher);
  const sync = () => { switcher.href=destination(); };
  sync();
  addEventListener('hashchange',sync);
  switcher.addEventListener('click',remember);
  if (!editorial || seen || pair !== pairs[0]) return;

  const invitation = document.createElement('aside');
  invitation.className='kick';
  invitation.setAttribute('aria-label','Theme invitation');
  invitation.innerHTML = `
    <div class="kick-ball" aria-hidden="true"><img src="${ball}" alt="" width="54" height="54"></div>
    <div class="kick-panel" role="region" aria-label="Switch to the EAFC theme?">
      <strong>Switch to the EAFC theme?</strong>
      <div><a>Yes, switch</a><button type="button">Not now</button></div>
    </div>`;
  const yes = invitation.querySelector('a');
  function dismiss(){
    if (invitation.contains(document.activeElement)){
      const control = switcher.offsetWidth ? switcher : document.querySelector('.menu-toggle');
      control.focus({preventScroll:true});
    }
    invitation.remove();
  }
  invitation.querySelector('button').onclick=dismiss;
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && invitation.isConnected) dismiss();
  });
  addEventListener('pagehide',()=>invitation.remove());
  addEventListener('hashchange',()=>{yes.href=destination();});
  function offer(){
    if(seen) return;
    if(document.hidden){
      document.addEventListener('visibilitychange',offer,{once:true});
      return;
    }
    remember();
    yes.href=destination();
    document.body.append(invitation);
  }
  setTimeout(offer,4000);
})();
