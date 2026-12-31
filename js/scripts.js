'use strict';
// Request text presentation on phones that otherwise substitute the emoji.
const linkArrow = document.body.classList.contains('academic') ? '↗\uFE0E' : '↗';
const $ = selector => document.querySelector(selector);
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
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
  $('#copyBib').textContent = `Copy citations ${linkArrow}`;
  visiblePublications = publications.filter(p => matches(p, $('#yearFilter').value, $('#searchPubs').value.trim().toLowerCase(), ['title','authors','venue'])).sort((a,b) => b.year-a.year);
  $('#pubList').innerHTML = visiblePublications.map(p => `<article class="publication-row"><div class="paper-year">${p.year}</div><div><h3 class="paper-title"><a href="${escapeHTML(p.url)}" target="_blank" rel="noopener">${escapeHTML(p.title)}</a></h3><p class="paper-authors">${escapeHTML(p.authors)}</p><div class="paper-venue">${escapeHTML(p.venue)}</div><div class="paper-links"><a href="${escapeHTML(p.url)}" target="_blank" rel="noopener">${p.accepted ? 'Acceptance list' : 'Read paper'} ${linkArrow}</a></div><details class="citation"><summary>BibTeX</summary><pre>${escapeHTML(p.bibtex)}</pre></details></div></article>`).join('') || '<p class="paper-count">No papers match. Try another year or search term.</p>';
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
  $('#talkList').innerHTML = items.map(p => `<article class="publication-row"><div class="paper-year">${p.year}</div><div><h3 class="paper-title">${escapeHTML(p.title)}</h3><div class="paper-venue">${escapeHTML(p.kind)} · ${escapeHTML(p.event)}</div><div class="paper-links">${p.pdf ? `<a href="${escapeHTML(p.pdf)}" target="_blank" rel="noopener">${p.pdf.endsWith('.svg') ? 'View poster' : 'PDF'} ${linkArrow}</a>` : ''}${p.pptx ? `<a href="${escapeHTML(p.pptx)}" target="_blank" rel="noopener">Slides ${linkArrow}</a>` : ''}</div></div></article>`).join('') || '<p class="paper-count">No talks match. Try another year or search term.</p>';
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
// Native scroll snapping supports touch, trackpads and keyboard navigation.
const gallery = $('.intro-figure');
const track = $('.photo-track');
const rotation = $('.rotate');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const total = track.children.length;
let playing = document.body.classList.contains('academic') && !reducedMotion.matches;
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
  if (playing && !hovering && !document.hidden && !gallery.closest("section").hidden) timer = setInterval(() => advance(1), 6000);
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
addEventListener('hashchange', scheduleRotation);
document.addEventListener('visibilitychange', scheduleRotation);
reducedMotion.addEventListener('change', pauseGallery);
scheduleRotation();


// A small, independent illustration of global motion with fixed obstacles.
(() => {
  const board = $('.board');
  const barriers = [[2,1],[2,2],[5,2],[5,3],[7,1],[3,4]];
  const start = [[1,1],[4,1],[4,3],[6,2],[7,3],[2,4]];
  const place = (node,[x,y]) => node.style.transform = `translate(${x*100}%,${y*100}%)`;
  function add(point,kind) {
    const node = document.createElement('span');
    node.className = kind;
    place(node,point);
    board.append(node);
    return node;
  }
  barriers.forEach(p=>add(p,'wall'));
  const tiles = start.map(p=>({node:add(p,'tile'), point:p}));
  function tilt(index) {
    const direction = [[-1,0],[0,-1],[0,1],[1,0]][index];
    if (!direction) {
      tiles.forEach((tile,i)=>tile.point=start[i]);
    } else {
      const [dx,dy] = direction;
      const occupied = new Set(barriers.map(String));
      const rank = ({point:[x,y]})=> x*dx+y*dy;
      // Move the leading edge first so trailing tiles stop against it.
      for(const tile of [...tiles].sort((a,b)=>rank(b)-rank(a))) {
        let [x,y] = tile.point;
        while(x+dx>=0 && x+dx<9 && y+dy>=0 && y+dy<6 && !occupied.has(String([x+dx,y+dy]))) {
          x+=dx;
          y+=dy;
        }
        tile.point=[x,y];
        occupied.add(String(tile.point));
      }
    }
    tiles.forEach(tile=>place(tile.node,tile.point));
  }
  document.querySelectorAll('.tilt-demo button').forEach((button,i)=>button.onclick=()=>tilt(i));
})();
