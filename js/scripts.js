'use strict';
const $ = selector => document.querySelector(selector);
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$('#year').textContent = new Date().getFullYear();
$('#modeToggle').addEventListener('click', () => {
  const current = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (_) {}
});
const menu = $('.menu-toggle');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  $('#navLinks').classList.toggle('is-open', open);
  menu.textContent = open ? 'Close −' : 'Menu +';
});
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  $('#navLinks').classList.remove('is-open');
  menu.textContent = 'Menu +';
}
$('#navLinks').addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
function populateYears(selector, items) {
  [...new Set(items.map(item => item.year))].sort((a,b) => b-a).forEach(year => {
    const option = document.createElement('option'); option.value = year; option.textContent = year; $(selector).append(option);
  });
}
function matches(item, year, query, fields) {
  return (year === 'all' || String(item.year) === year) && fields.map(key => item[key] || '').join(' ').toLowerCase().includes(query);
}
populateYears('#yearFilter', publications);
populateYears('#talkYearFilter', presentations);
let visiblePublications = [];
function renderPubs() {
  visiblePublications = publications.filter(p => matches(p, $('#yearFilter').value, $('#searchPubs').value.trim().toLowerCase(), ['title','authors','venue'])).sort((a,b) => b.year-a.year);
  $('#pubList').innerHTML = visiblePublications.map(p => `<article class="publication-row"><div class="paper-year">${p.year}</div><div><h3 class="paper-title"><a href="${escapeHTML(p.url)}" target="_blank" rel="noopener">${escapeHTML(p.title)}</a></h3><p class="paper-authors">${escapeHTML(p.authors)}</p><div class="paper-venue">${escapeHTML(p.venue)}</div><div class="paper-links"><a href="${escapeHTML(p.url)}" target="_blank" rel="noopener">${p.accepted ? 'Acceptance list' : 'Read paper'} ↗</a></div><details class="citation"><summary>BibTeX</summary><pre>${escapeHTML(p.bibtex)}</pre></details></div></article>`).join('') || '<p class="paper-count">No papers match. Try another year or search term.</p>';
  $('#pubStatus').textContent = `${visiblePublications.length} publications shown.`;
}
$('#yearFilter').addEventListener('change', renderPubs);
$('#searchPubs').addEventListener('input', renderPubs);
renderPubs();
$('#copyBib').addEventListener('click', async () => {
  if (!visiblePublications.length) { $('#pubStatus').textContent = 'No matching citations to copy.'; return; }
  try {
    await navigator.clipboard.writeText(visiblePublications.map(p => p.bibtex).join('\n\n'));
    $('#copyBib').textContent = 'Citations copied ✓'; $('#pubStatus').textContent = 'Citations copied to clipboard.';
  } catch (_) { $('#pubStatus').textContent = 'Clipboard unavailable. Expand BibTeX beneath a paper to select and copy it.'; $('#copyBib').textContent = 'Expand BibTeX to copy'; }
});
function renderTalks() {
  const items = presentations.filter(p => matches(p, $('#talkYearFilter').value, $('#searchTalks').value.trim().toLowerCase(), ['title','event','kind'])).sort((a,b) => b.year-a.year);
  $('#talkList').innerHTML = items.map(p => `<article class="publication-row"><div class="paper-year">${p.year}</div><div><h3 class="paper-title">${escapeHTML(p.title)}</h3><div class="paper-venue">${escapeHTML(p.kind)} · ${escapeHTML(p.event)}</div><div class="paper-links">${p.pdf ? `<a href="${escapeHTML(p.pdf)}" target="_blank" rel="noopener">${p.pdf.endsWith('.svg') ? 'View poster' : 'PDF'} ↗</a>` : ''}${p.pptx ? `<a href="${escapeHTML(p.pptx)}" target="_blank" rel="noopener">Slides ↗</a>` : ''}</div></div></article>`).join('') || '<p class="paper-count">No talks match. Try another year or search term.</p>';
  $('#talkStatus').textContent = `${items.length} talks and posters shown.`;
}
$('#talkYearFilter').addEventListener('change', renderTalks);
$('#searchTalks').addEventListener('input', renderTalks);
renderTalks();
const newsItems = [...news].sort((a,b) => b.date.localeCompare(a.date));
function newsMarkup(items) {
  return items.map(n => {
    const date = new Date(n.date + 'T12:00:00');
    const label = date.toLocaleDateString('en-US', {month:'short',year:'numeric'});
    return `<li><time datetime="${escapeHTML(n.date)}">${label}</time><span>${escapeHTML(n.text)}</span></li>`;
  }).join('');
}
$('#newsList').innerHTML = newsMarkup(newsItems.slice(0,3));
$('#newsArchive').innerHTML = newsMarkup(newsItems.slice(3));
const spy = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach(e => {
    document.querySelectorAll('#navLinks a[href^="#"]').forEach(a => {
      const active = a.hash === '#' + e.target.id;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
    });
  });
}, {rootMargin:'-15% 0px -65% 0px',threshold:0});
['research','pubs','presentations','contact'].forEach(id => spy.observe(document.getElementById(id)));

// Native scroll snapping supports touch, trackpads and keyboard navigation.
const gallery = $('.intro-figure');
const track = $('.photo-track');
const rotation = $('.rotate');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const total = track.children.length;
let playing = !reducedMotion.matches;
let timer;
let hovering = false;
const currentPhoto = () => Math.round(track.scrollLeft / track.clientWidth);

function advance(delta) {
  const index = (currentPhoto() + delta + total) % total;
  track.scrollTo({ left: index * track.clientWidth, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
}
function scheduleRotation() {
  clearInterval(timer);
  rotation.textContent = playing ? 'Pause' : 'Play';
  rotation.setAttribute('aria-label', rotation.textContent + ' slideshow');
  $('.photo-count').setAttribute('aria-live', playing ? 'off' : 'polite');
  if (playing && !hovering && !document.hidden) timer = setInterval(() => advance(1), 6000);
}
function pauseGallery() {
  playing = false;
  scheduleRotation();
}
track.addEventListener('scroll', () => {
  const number = n => String(n).padStart(2, '0');
  const label = number(currentPhoto() + 1) + ' / ' + number(total);
  if ($('.photo-count').textContent !== label) $('.photo-count').textContent = label;
}, { passive: true });
gallery.addEventListener('mouseenter', () => { hovering = true; scheduleRotation(); });
gallery.addEventListener('mouseleave', () => { hovering = false; scheduleRotation(); });
track.addEventListener('pointerdown', pauseGallery);
track.addEventListener('wheel', e => { if (e.deltaX) pauseGallery(); }, { passive: true });
gallery.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) pauseGallery(); });
gallery.addEventListener('keydown', e => {
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  pauseGallery();
  advance(e.key === 'ArrowRight' ? 1 : -1);
});
$('.next').onclick = () => { pauseGallery(); advance(1); };
$('.previous').onclick = () => { pauseGallery(); advance(-1); };
rotation.onclick = () => {
  playing = !playing;
  if (playing) hovering = false;
  scheduleRotation();
};
document.addEventListener('visibilitychange', scheduleRotation);
reducedMotion.addEventListener('change', pauseGallery);
scheduleRotation();
