# Alberto Avila Jiménez — academic website

Research and publications are the focus of the homepage. Independent coding work
lives in `projects.html` and is intentionally absent from the homepage content.

## Branches and hosting

- `main`: the current website, prepared for GitHub Pages.
- `redesign/research-editorial`: unpublished editorial redesign and updated CV.
- Main homepage: https://avilabeto50.github.io/
- Original repository: https://github.com/avilabeto50/personal-portfolio

Only pushes to `main` deploy; the workflow also rejects manual deployment of other
branches. The GitHub Pages artifact includes only the public website directories.
See `deployment/README.md` for the university redirect and migration details.

## Local preview

Run `python -m http.server 8765 --bind 127.0.0.1`, then visit
http://127.0.0.1:8765/. Serve over HTTP so project Markdown/CSV requests work.
No application build step is required.

## Editing

- `index.html`: academic homepage, research, teaching, contact.
- `js/academic-data.js`: publications, talks, and news.
- `js/scripts.js`: academic filters, citations, and navigation.
- `css/editorial.css`: editorial typography, responsive layouts, and shared chrome.
- `css/styles.css`: underlying theme tokens and project prose components.
- `js/projects-data.js`: independent project metadata.
- `files/cv/Alberto_Avila_Jimenez_CV.md`: editable CV source.

Rebuild the CV with `python tools/build_cv.py` (requires `reportlab`). The generated
PDF is `files/PDFs/Alberto_Avila_Jimenez_CV.pdf`. Historical CV PDFs are preserved.

## Content review

The CV uses the existing CV and website updates. The qualifying-exam month differs
between those sources (April in the old CV; May 25 in the website), so the new CV
says 2026 without choosing a month. No new employment, degrees, or awards were
inferred. The UCNC event was in 2025; Springer published its proceedings in 2026.

Publisher records checked:
- https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ITCS.2026.14
- https://link.springer.com/chapter/10.1007/978-3-032-15641-9_22

Verification: publication year/search/empty states, clipboard copying, talk filters,
case-sensitive local asset paths, mobile menu/Escape, widths from 320 to 1440px,
light/dark rendering, project listing and report, and visual review of the two-page CV.
