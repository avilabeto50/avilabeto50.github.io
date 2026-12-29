// ===== Projects Data =====
// Edit this array to add, remove, or update projects.
// Each entry drives both the listing card (projects.html) and the
// detail page (projects/project.html?project=<slug>).
//
// Fields:
//   slug        – URL-safe identifier, used in ?project=<slug>
//   title       – Project title shown on the card
//   description – One-line summary shown on the card
//   tags        – Array of chip labels
//   mdPath      – Path to the Markdown report file (relative to site root)
//   year        – (optional) Year label shown on the card

window.PROJECTS = [
  {
    slug: 'world-cup-predictor',
    title: 'Betting on the Underdog? Predicting the 2026 World Cup with a Poisson Model',
    description: 'A Poisson attack/defense MLE model for World Cup match outcomes, evaluated against Elo and base-rate baselines, with a calibration analysis that surfaces systematic underdog overconfidence.',
    tags: ['Sports Analytics', 'Poisson MLE', 'Calibration', '2026 World Cup'],
    mdPath: 'files/projects/Match-predictor/REPORT.md',
    year: 2026,
  },
];
