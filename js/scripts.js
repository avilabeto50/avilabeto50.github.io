// ===== Utilities & theming =====
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

// ===== Theme handling =====
const root = document.documentElement;
const modeToggle = document.getElementById('modeToggle');

// 1) Initial theme: saved > system > default(dark)
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  root.setAttribute('data-theme', savedTheme);
  root.style.colorScheme = savedTheme;
} else {
  // Respect system on first visit without locking it in
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  if (prefersLight) root.style.colorScheme = 'light'; // no data-theme => CSS @media applies
  else root.style.colorScheme = 'dark';
}

// 2) Toggle + persist
modeToggle?.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') ||
    (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  const next = current === 'light' ? 'dark' : 'light';
  root.setAttribute('data-theme', next);
  root.style.colorScheme = next;
  localStorage.setItem('theme', next);
});


// Year
$('#year').textContent = new Date().getFullYear();

// Scroll progress bar
const progress = $('#progress');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
  progress.style.width = (scrolled * 100) + '%';
}, { passive: true });

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
  }
}, { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));

// Back-to-top visibility
const toTop = $('#toTop');
window.addEventListener('scroll', () => {
  toTop.classList.toggle('show', window.scrollY > 600);
}, { passive: true });

// Scroll spy for nav links
const sections = ['about', 'research', 'pubs', 'presentations', 'courses', 'news', 'contact'].map(id => document.getElementById(id));
const navLinks = $$('#navLinks a');
const spy = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const id = e.target.id;
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    }
  })
}, { rootMargin: '-40% 0px -55% 0px', threshold: .01 });
sections.filter(Boolean).forEach(s => spy.observe(s));

// ===== Publications (sample data; replace with yours) =====
const publications = [
  {
    year: 2026,
    title: 'Global Motion Control in Full Tilt with Burnout',
    authors: 'A. Avila-Jimenez, P. Santos, E. Tomai, T. Wylie',
    venue: 'CCCG 2026',
    url: 'files/PDFs/Tilt_burnout.pdf',
    bibtex: `@inproceedings{,
    title={Global Motion Contro in Full Tilt with Burnout},
    author={Avila-Jimenez, Alberto and Santos, Pablo and Tomai, Evan and Wylie, Tim},
    booktitle={CCCG 2026},
    year={2026},
    doi={}
    }`
  },
  {
    year: 2026,
    title: 'General Computation using Slidable Tiles using Deterministic Global Forces',
    authors: 'A. Avila-Jimenez, D. Barreda, S. Evans, A. Luchsinger, A. Massie, R. Schweller, E. Tomai, T. Wylie',
    venue: 'ITCS 2026',
    url: 'https://drops.dagstuhl.de/storage/00lipics/lipics-vol362-itcs2026/LIPIcs.ITCS.2026.14/LIPIcs.ITCS.2026.14.pdf',
    bibtex: `@InProceedings{avilajimenez_et_al:LIPIcs.ITCS.2026.14,
  author =	{Avila-Jimenez, Alberto and Barreda, David and Evans, Sarah-Laurie and Luchsinger, Austin and Massie, Aiden and Schweller, Robert and Tomai, Evan and Wylie, Tim},
  title =	{{General Computation Using Slidable Tiles with Deterministic Global Forces}},
  booktitle =	{17th Innovations in Theoretical Computer Science Conference (ITCS 2026)},
  pages =	{14:1--14:25},
  series =	{Leibniz International Proceedings in Informatics (LIPIcs)},
  ISBN =	{978-3-95977-410-9},
  ISSN =	{1868-8969},
  year =	{2026},
  volume =	{362},
  editor =	{Saraf, Shubhangi},
  publisher =	{Schloss Dagstuhl -- Leibniz-Zentrum f{\"u}r Informatik},
  address =	{Dagstuhl, Germany},
  URL =		{https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ITCS.2026.14},
  URN =		{urn:nbn:de:0030-drops-253019},
  doi =		{10.4230/LIPIcs.ITCS.2026.14},
  annote =	{Keywords: motion planning, global control, external forces, deterministic computation, occupancy, vacancy}
}`,
  },
  {
    year: 2025,
    title: 'Burning out is Easy, Specially at HackR',
    authors: 'A. Avila-Jimenez, P. Santos',
    venue: 'Hack Research 2025',
    url: 'files/PDFs/Burning_Bots.pdf',
    bibtex: `@inproceedings{avila2025burning,
    title={Burning out is Easy, Specially at HackR},
    author={Avila-Jimenez, Alberto and Santos, Pablo},
    booktitle={Hack Research},
    year={2025}
    }`
  },

  {
    year: 2025,
    title: 'Reachability in Inreactive Chemical Reaction Networks',
    authors: 'A. Avila-Jimenez, B. Fu, E. Grizzell, R. Schweller, T. Wylie',
    venue: 'UCNC 2025',
    url: 'https://link.springer.com/chapter/10.1007/978-3-032-15641-9_22',
    bibtex: `@inproceedings{avila2025reachability,
    title={Reachability in Inreactive Chemical Reaction Networks},
    author={Avila-Jimenez, Alberto and Fu, Bin and Grizzell, Elise and Schweller, Robert and Wylie, Tim},
    booktitle={UCNC},
    year={2025}
    }`
  },

  {
    year: 2024,
    title: 'Computing Threshold Circuits with Void Reactions in Step Chemical Reaction Networks',
    authors: 'R. Anderson, A. Avila, B. Fu, T. Gomez, E. Grizzell, A. Massie, G. Mukhopadhyay, A. Salinas, R. Schweller, E. Tomai, T. Wylie',
    venue: 'MCU 2024 (arXiv:2402.08220)',
    url: 'https://arxiv.org/abs/2402.08220',
    bibtex: `@article{Anderson2024VoidStepCRNThreshold,
  title={Computing Threshold Circuits with Void Reactions in Step Chemical Reaction Networks},
  author={Anderson, Rachel and Avila, Alberto and Fu, Bin and Gomez, Timothy and Grizzell, Elise and Massie, Aiden and Mukhopadhyay, Gourab and Salinas, Adrian and Schweller, Robert and Tomai, Evan and Wylie, Tim},
  journal={arXiv preprint arXiv:2402.08220},
  year={2024},
  doi={10.48550/arXiv.2402.08220},
  url={https://arxiv.org/abs/2402.08220}
}`
  }

];

const years = Array.from(new Set(publications.map(p => p.year))).sort((a, b) => b - a);
const yearFilter = $('#yearFilter');
years.forEach(y => { const o = document.createElement('option'); o.value = String(y); o.textContent = String(y); yearFilter.appendChild(o); });

const pubList = $('#pubList');
const searchInput = $('#searchPubs');

function renderPubs() {
  const query = searchInput.value.toLowerCase().trim();
  const yv = yearFilter.value;
  const filtered = publications.filter(p => (yv === 'all' || String(p.year) === yv) && (
    !query || [p.title, p.authors, p.venue].join(' ').toLowerCase().includes(query)
  ));

  pubList.innerHTML = '';
  let currentYear = null;
  for (const p of filtered.sort((a, b) => b.year - a.year)) {
    if (currentYear !== p.year) {
      currentYear = p.year;
      const h = document.createElement('div');
      h.textContent = currentYear;
      h.className = 'year-heading';
      pubList.appendChild(h);
    }
    const item = document.createElement('div');
    item.className = 'pub';
    item.innerHTML = `
      <div class="title"><a href="${p.url}" target="_blank" rel="noopener">${p.title}</a></div>
      <div class="meta">${p.authors} · <em>${p.venue}</em></div>
      <details><summary>BibTeX</summary><pre style="white-space:pre-wrap">${p.bibtex}</pre></details>
    `;
    pubList.appendChild(item);
  }
  if (filtered.length === 0) { pubList.innerHTML = '<p class="muted">No results. Try a different year or keyword.</p>'; }
}
searchInput.addEventListener('input', renderPubs);
yearFilter.addEventListener('change', renderPubs);
renderPubs();

// Copy BibTeX of visible
$('#copyBib').addEventListener('click', () => {
  const bibs = $$('#pubList details pre').map(p => p.textContent.trim()).join('\n\n');
  navigator.clipboard.writeText(bibs || '').then(() => {
    alert('BibTeX for visible publications copied.');
  });
});

// ===== Presentations (Talks/Posters) =====
// Add your items here. Files live in files/presentations/
const presentations = [
  {
    year: 2026,
    title: 'Barrier-K Reachability in Thermodynamic Binding Networks is PSPACE-Complete',
    event: 'DNA 32 - Fayetteville, Arkansas',
    kind: 'Poster',
    pdf: 'files/PDFs/k-barrier-poster.svg',   // optional
    notes: ''
  },
  {
    year: 2026,
    title: 'Global Motion Control in Full Tilt with Burnout',
    event: 'CCCG 2026 — Orillia, Canada',
    kind: 'Talk',
    pptx: 'files/presentations/TiltBurnout-CCCGTalk.pptx',
    notes: ''
  },
  {
    year: 2026,
    title: 'General Computation using Slidable Tiles using Deterministic Global Forces',
    event: 'ITCS 2026 — Milan, Italy',
    kind: 'Talk',
    pdf: 'files/presentations/Tilt Cycle Computation - ITCS Talk.pdf',   // optional
    pptx: 'files/presentations/Tilt Cycle Computation - ITCS Talk.pptx', // optional
    notes: ''                                  // optional
  },

  {
    year: 2025,
    title: 'Reachability in Interactive Chemical Reaction Networks',
    event: 'UCNC 2025 — Nice, France',
    kind: 'Talk',
    pdf: 'files/presentations/UCNC2025.pdf',   // optional
    pptx: 'files/presentations/UCNC2025.pptx', // optional
    notes: ''                                  // optional
  },

  {
    year: 2025,
    title: 'On "Offline Reinforcement Learning: Turorial, Review, and Perspectives on Open Problems" by Sergey Levine, Aviral Kumar, George Tucker, and Justin Fu',
    event: 'CSCI 8301 - UTRGV',
    kind: 'Summary Talk',
    pdf: 'files/PDFs/Group4.pdf',   // optional
    pptx: 'https://docs.google.com/presentation/d/19jgCXQPb-PMLuTl188Ob3Nd8BJ0-H7DqilJe-Etnsj4/edit?usp=sharing', // optional
    notes: ''                                  // optional
  },

  {
    year: 2025,
    title: 'On "An Introduction to Tile-Based Self-Assembly and a Survey of Recent Results" by Matthew J. Patitz',
    event: 'CSCI 8301 - UTRGV',
    kind: 'Summary Talk',
    pdf: 'files/PDFs/Self-assembly-survey.pdf',   // optional
    pptx: 'https://docs.google.com/presentation/d/114HhAAENYbQwBAkYjFWx7sUcCpjZ6eKexn3BO_Lgcx8/edit?usp=sharing', // optional
    notes: ''                                  // optional
  },

  {
    year: 2025,
    title: 'On "Tile Blockers as a simple Motif to Control Self-Assembly" by Constantine Evans, Angel Cervera Roldan, Trent Rodgers, and Damien Woods',
    event: 'CSCI 8301 - UTRGV',
    kind: 'Summary Talk',
    pdf: 'files/PDFs/Tile-Blockers.pdf',   // optional
    pptx: 'https://docs.google.com/presentation/d/1p6FhUM8ulzNNsGZlHsBkpKxGR5sifVutcmPjFSWlUtI/edit?usp=sharing',  // optional
    notes: ''  // optional
  },


  // Example:
  // { year: 2024, title: 'Computing Threshold Circuits with Void Reactions in Step CRNs',
  //   event: 'MCU 2024', kind: 'Poster', pdf: 'files/presentations/mcu2024.pdf' },
];

const talkYears = Array.from(new Set(presentations.map(t => t.year))).sort((a, b) => b - a);
const talkYearFilter = document.getElementById('talkYearFilter');
const searchTalks = document.getElementById('searchTalks');
if (talkYearFilter) {
  talkYears.forEach(y => {
    const o = document.createElement('option'); o.value = String(y); o.textContent = String(y);
    talkYearFilter.appendChild(o);
  });
}

const talkList = document.getElementById('talkList');
function renderTalks() {
  if (!talkList) return;
  const query = (searchTalks?.value || '').toLowerCase().trim();
  const yv = talkYearFilter?.value || 'all';
  const filtered = presentations.filter(t => (yv === 'all' || String(t.year) === yv) &&
    (!query || [t.title, t.event, t.kind].join(' ').toLowerCase().includes(query)));

  talkList.innerHTML = '';
  let currentYear = null;
  for (const t of filtered.sort((a, b) => b.year - a.year)) {
    if (currentYear !== t.year) {
      currentYear = t.year;
      const h = document.createElement('div');
      h.textContent = currentYear;
      h.className = 'year-heading';
      talkList.appendChild(h);
    }
    const el = document.createElement('div');
    el.className = 'talk';
    el.innerHTML = `
      <div class="title">${t.title}<span class="talk-kind">${t.kind || 'Talk'}</span></div>
      <div class="meta">${t.event}</div>
      <div class="actions">
        ${t.pdf ? `<a class="btn secondary" href="${t.pdf}" target="_blank" rel="noopener">PDF</a>` : ''}
        ${t.pptx ? `<a class="btn secondary" href="${t.pptx}" target="_blank" rel="noopener">Slides</a>` : ''}
      </div>
    `;
    talkList.appendChild(el);
  }
  if (filtered.length === 0) { talkList.innerHTML = '<p class="muted">No presentations yet.</p>'; }
}
if (talkList) {
  searchTalks.addEventListener('input', renderTalks);
  talkYearFilter.addEventListener('change', renderTalks);
  renderTalks();
}


// ===== Hero Carousel =====
(function () {
  const track = document.getElementById('heroTrack');
  const dots = document.getElementById('heroDots');
  const prev = document.querySelector('#heroCarousel .prev');
  const next = document.querySelector('#heroCarousel .next');
  if (!track) return;

  const slides = Array.from(track.querySelectorAll('img'));
  let i = 0;

  // Build dots
  slides.forEach((_, idx) => {
    const b = document.createElement('button');
    b.addEventListener('click', () => go(idx));
    dots.appendChild(b);
  });

  function updateDots() {
    Array.from(dots.children).forEach((d, idx) => d.classList.toggle('active', idx === i));
  }
  function go(idx) {
    i = (idx + slides.length) % slides.length;
    track.scrollTo({ left: track.clientWidth * i, behavior: 'smooth' });
    updateDots();
  }

  // Buttons
  prev.addEventListener('click', () => go(i - 1));
  next.addEventListener('click', () => go(i + 1));

  // Resize guard
  addEventListener('resize', () => go(i));

  // Auto-advance (pause on hover)
  let timer = setInterval(() => go(i + 1), 5000);
  const carousel = document.getElementById('heroCarousel');
  carousel.addEventListener('mouseenter', () => clearInterval(timer));
  carousel.addEventListener('mouseleave', () => timer = setInterval(() => go(i + 1), 5000));

  updateDots();
  go(0);
})();


// ===== News (sample) =====
const news = [
  { date: '2026-11-06', text: 'Our paper “Replication Factories under Deterministic External Global Control” was accepted at ITCS 2027!' },
  { date: '2026-08-13', text: 'Presented our Burnout in Tilt paper at CCCG 2026! ' },
  { date: '2026-08-4', text: 'Presented our Barrier-k TBN poster at DNA32!' },
  { date: '2026-06-11', text: 'Our paper "Global Motion Control in Full Tilt with Burnout" was accepted at CCCG 2026!' },
  { date: '2026-06-02', text: 'Our poster "Barrier-K Reachability for Thermodynamic Binding Networks is PSPACE-Complete" was accepted at DNA32!' },
  { date: '2026-05-25', text: "I successfully passed my oral qualifying exam! Im officially a PhD candidate! Thanks to my committee: Dr. Schweller, Dr. Ayati, Dr. Luchsinger, and my advisor Dr. Wylie!." },
  { date: '2026-01-27', text: 'Presented "General Computation using Slidable Tiles using Deterministic Global Forces" at ITCS 2026 (Milan, Italy) slides & preprint coming soon.' },
  { date: '2025-11-19', text: 'Our paper "General Computation using Slidable Tiles using Deterministic Global Forces" was accepted at ITCS 2026!' },
  { date: '2025-11-17', text: 'Presented on "Tile Blockers as a simple Motif to Control Self-Assembly" by Constantine Evans, Angel Cervera Roldan, Trent Rodgers, and Damien Woods. for CSCI 8301, UTRGV' },
  { date: '2025-11-10', text: 'Hack Research Winner! Our paper "Burning out is Easy, Specially at HackR" gets awarded at Hack Research 2025.' },
  { date: '2025-10-13', text: 'Presented on "An Introduction to Tile-Based Self-Assembly and a Survey of Recent Results" by Matthew J. Patitz. for CSCI 8301, UTRGV' },
  { date: '2025‑09-29', text: 'Presented on "Offline Reinforcement Learning: Tutorial, Review, and Perspectives on Open Problems" by Sergey Levine, Aviral Kumar, George Tucker, and Justin Fu. for CSCI 8301, UTRGV' },
  { date: '2025‑09‑10', text: 'Kicked off UTRGV PhD Seminar with a talk on interactive CRNs.' },
  { date: '2025‑09‑01', text: 'Presented at UCNC 2025 (Nice, France) — slides & preprint coming soon.' },
];
const newsList = $('#newsList');
function renderNews() {
  newsList.innerHTML = news.map(n => `<li><strong>${n.date}</strong> — ${n.text}</li>`).join('');
}
renderNews();


// Mobile-friendly auto-advance with reduced-motion respect
(() => {
  const carousel = document.getElementById('heroCarousel');
  const track = document.getElementById('heroTrack');
  if (!carousel || !track) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = null, i = 0;

  const slides = Array.from(track.querySelectorAll('img'));
  function go(idx) {
    i = (idx + slides.length) % slides.length;
    track.scrollTo({ left: track.clientWidth * i, behavior: prefersReduced ? 'auto' : 'smooth' });
  }

  // Recalculate on rotate/resize to avoid partial slides
  addEventListener('resize', () => go(i));

  if (!prefersReduced && slides.length > 1) {
    const start = () => timer = setInterval(() => go(i + 1), 5000);
    const stop = () => { if (timer) clearInterval(timer); timer = null; };
    start();
    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);
    carousel.addEventListener('touchstart', stop, { passive: true });
    carousel.addEventListener('touchend', start, { passive: true });
  }
})();
