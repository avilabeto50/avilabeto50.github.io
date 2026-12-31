# Alberto Avila Jiménez — academic website

Research and publications are the focus of the homepage. Independent coding work
lives in `projects.html` and is intentionally absent from the homepage content.

## Branches and hosting

- `main` publishes the editorial homepage and optional FC27 theme to GitHub Pages.
- `redesign/research-editorial` and `redesign/fc27` preserve the standalone designs.
- `redesign/combined` contains the combined design with the theme switcher.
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
- `files/PDFs/Avila-Master.pdf` is the current CV. Replace it directly with the author's exported PDF.
- `tools/build_cv.py` and the Markdown in `files/cv/` belong to the older CV.

## Content review

ITCS 2027 lists the replication factories paper as accepted. The news date follows the conference notification schedule.
https://itcs-conf.org/itcs27/itcs2027-accepted.html

Publisher records checked:
- https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ITCS.2026.14
- https://link.springer.com/chapter/10.1007/978-3-032-15641-9_22

Verification: publication year/search/empty states, clipboard copying, talk filters,
case-sensitive local asset paths, mobile menu/Escape, widths from 320 to 1440px,
light/dark rendering, project listing and report, and visual review of the two-page CV.
