// ===== Projects Data =====
// Edit this array to add, remove, or update projects.
// Each entry drives both the listing card (projects.html) and the
// detail page (projects/project.html?project=<slug>).
//
// Fields:
//   slug        â€“ URL-safe identifier, used in ?project=<slug>
//   title       â€“ Project title shown on the card
//   description â€“ One-line summary shown on the card
//   tags        â€“ Array of chip labels
//   mdPath      â€“ Path to the Markdown report file (relative to site root)
//   year        â€“ (optional) Year label shown on the card
//   authors      (optional) Team credit for the report

window.PROJECTS = [
  {
    slug: 'world-cup-predictor',
    kind: 'Personal project',
    title: 'Betting on the Underdog? Predicting the 2026 World Cup with a Poisson Model',
    description: 'A Poisson attack/defense MLE model for World Cup match outcomes, evaluated against Elo and base-rate baselines, with a calibration analysis that surfaces systematic underdog overconfidence.',
    tags: ['Sports Analytics', 'Poisson MLE', 'Calibration', '2026 World Cup'],
    mdPath: 'files/projects/Match-predictor/REPORT.md',
    year: 2026,
  },
  {
    slug: 'pprm',
    kind: 'Course project',
    title: 'pPRM — From Robot Arms to Robot Swarms',
    description: 'How quickly can 50 robots find their way across a crowded room? We tried two ways of planning their routes and timed them on the same obstacle courses.',
    tags: ['Swarm Robotics', 'Parallel Computing', 'PyTorch'],
    authors: 'Agya Aboagye-Otchere, Alberto Avila Jiménez, and Octavio Guevara',
    mdPath: 'files/projects/pprm/REPORT.md',
    year: 2026,
  },
  {
    slug: 'swarm-queues',
    kind: 'Course project',
    title: 'Descentralized Dynamic Branch Queues for Traffic Manegement in Swarm Foraging',
    description: 'Swarm Robotics aims to study multiple simple robots coordinating to accomplish complex tasks via simple instructions.',
    tags: ['Swarm Robotics', 'ARGoS', 'C++'],
    mdPath: 'files/projects/swarm-queues/REPORT.md',
    year: 2025,
  },
];
