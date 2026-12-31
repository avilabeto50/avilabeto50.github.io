// ── Utilities ──────────────────────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

const progress = document.getElementById('progress');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  progress.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
}, { passive: true });

const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  toTop.classList.toggle('show', window.scrollY > 400);
}, { passive: true });

// ── Reveal on scroll ──────────────────────────────────────────────────
const io = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
  }
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ── Resolve project from ?project=<slug> ──────────────────────────────
function showError(msg) {
  document.getElementById('loadingState').style.display = 'none';
  document.getElementById('errorState').style.display = 'block';
  document.getElementById('errorMsg').textContent = msg;
}

const params = new URLSearchParams(window.location.search);
const slug = params.get('project');

if (!slug) {
  showError('No project specified in the URL.');
} else {
  const project = window.PROJECTS.find(p => p.slug === slug);
  if (!project) {
    showError(`No project found with slug "${slug}".`);
  } else {
    // Update page title + meta
    document.title = `${project.title} — Alberto Avila Jiménez`;
    document.querySelector('meta[name="description"]').content =
      `${project.description} — ${project.kind} by ${project.authors || 'Alberto Avila Jiménez'}.`;

    // Fill meta card
    document.getElementById('metaTitle').textContent = project.title;
    document.getElementById('metaDesc').textContent = project.description;
    if (project.authors) {
      const byline = document.createElement('p');
      byline.textContent = project.authors;
      document.getElementById('metaTitle').after(byline);
    }
    if (project.year) {
      document.getElementById('metaEyebrow').textContent = `${project.kind} · ${project.year}`;
    }
    const tagsEl = document.getElementById('metaTags');
    project.tags.forEach(t => {
      const span = document.createElement('span');
      span.className = document.body.classList.contains('academic') ? 'chip project-chip' : 'project-label';
      span.textContent = t;
      tagsEl.appendChild(span);
    });

    // Configure marked (v12 API: use marked.use() not marked.setOptions)
    marked.use({ gfm: true, breaks: false });

    // Fetch and render markdown
    // mdPath is relative to site root; we're one level deep (/projects/)
    const mdUrl = '../' + project.mdPath;
    fetch(mdUrl, { cache: 'no-cache' })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${mdUrl}`);
        return res.text();
      })
      .then(md => {
        document.getElementById('markdownBody').innerHTML = marked.parse(md);

        // ── Generate Outline (TOC) ──────────────────────────────────────────
        const headings = document.querySelectorAll('#markdownBody h2, #markdownBody h3');
        const tocList = document.getElementById('tocList');
        const sidebar = document.getElementById('projectSidebar');

        if (headings.length > 0) {
          sidebar.style.display = 'block';
          headings.forEach((heading) => {
            if (!heading.id) {
              heading.id = heading.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
            }
            const li = document.createElement('li');
            li.className = 'toc-' + heading.tagName.toLowerCase();

            const a = document.createElement('a');
            a.href = '#' + heading.id;
            a.textContent = heading.textContent;

            li.appendChild(a);
            tocList.appendChild(li);
          });
        }

        // Fix relative image paths — marked resolves src relative to the HTML page,
        // but the markdown author writes paths relative to the .md file.
        // Rebase all relative img src values to the markdown file's directory.
        const mdDir = '../' + project.mdPath.replace(/\/[^/]+$/, '/'); // e.g. "../files/projects/Match-predictor/"
        document.querySelectorAll('#markdownBody img').forEach(img => {
          const src = img.getAttribute('src');
          // Only rewrite if it's a relative path (not http/https/data/absolute)
          if (src && !/^(https?:\/\/|\/|data:)/.test(src)) {
            img.src = mdDir + src;
          }
        });

        // ── CSV Table Viewer ──────────────────────────────────────────
        // Usage in markdown: <div data-csv="filename.csv"></div>
        // Parses CSV (handles quoted fields) and renders a scrollable table.
        function parseCSV(text) {
          const rows = [];
          let row = [], field = '', inQuote = false;
          for (let i = 0; i < text.length; i++) {
            const ch = text[i], next = text[i + 1];
            if (inQuote) {
              if (ch === '"' && next === '"') { field += '"'; i++; }
              else if (ch === '"') { inQuote = false; }
              else { field += ch; }
            } else {
              if (ch === '"') { inQuote = true; }
              else if (ch === ',') { row.push(field); field = ''; }
              else if (ch === '\n' || (ch === '\r' && next === '\n')) {
                row.push(field); field = '';
                if (row.some(c => c !== '')) rows.push(row);
                row = [];
                if (ch === '\r') i++;
              } else { field += ch; }
            }
          }
          if (field || row.length) { row.push(field); if (row.some(c => c !== '')) rows.push(row); }
          return rows;
        }

        function buildCsvViewer(filename, rows) {
          const wrapper = document.createElement('div');
          wrapper.className = 'csv-viewer';
          const [headers, ...dataRows] = rows;
          wrapper.innerHTML = `
            <div class="csv-viewer__meta">
              <span class="csv-viewer__filename">${filename}</span>
              <span>${dataRows.length.toLocaleString()} rows × ${headers.length} columns</span>
            </div>
            <div class="csv-viewer__scroll">
              <table>
                <thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
                <tbody>${dataRows.map(r =>
                  `<tr>${headers.map((_, i) => `<td>${r[i] ?? ''}</td>`).join('')}</tr>`
                ).join('')}</tbody>
              </table>
            </div>`;
          return wrapper;
        }

        const csvEls = document.querySelectorAll('#markdownBody [data-csv]');
        csvEls.forEach(el => {
          const filename = el.getAttribute('data-csv');
          const url = mdDir + filename;
          el.className = 'csv-viewer';
          el.innerHTML = `<div class="csv-viewer--loading">Loading ${filename}…</div>`;
          fetch(url)
            .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.text(); })
            .then(text => {
              const rows = parseCSV(text);
              if (rows.length < 2) throw new Error('CSV has no data rows');
              el.replaceWith(buildCsvViewer(filename, rows));
            })
            .catch(err => {
              el.className = 'csv-viewer';
              el.innerHTML = `<div class="csv-viewer--error">Could not load ${filename}: ${err.message}</div>`;
            });
        });

        document.getElementById('loadingState').style.display = 'none';
        document.getElementById('projectContent').style.display = 'block';

        // Render LaTeX math with KaTeX
        renderMathInElement(document.getElementById('markdownBody'), {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
          ],
          throwOnError: false,
        });

        // Trigger reveal animations — rAF gives the browser one layout cycle
        // after display:block so the IO sees the elements as intersecting
        requestAnimationFrame(() => {
          document.querySelectorAll('#projectContent .reveal').forEach(el => {
            el.classList.add('in-view');
          });
        });
      })
      .catch(err => {
        console.error('Failed to load markdown:', err);
        showError(`Could not load the report file for "${project.title}". (${err.message})`);
      });
  }
}
