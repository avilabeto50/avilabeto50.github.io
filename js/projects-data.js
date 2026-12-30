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
    slug: 'swarm-queues',
    kind: 'Course project',
    title: 'Descentralized Dynamic Branch Queues for Traffic Manegement in Swarm Foraging',
    description: 'Swarm Robotics aims to study multiple simple robots coordinating to accomplish complex tasks via simple instructions.',
    tags: ['Swarm Robotics', 'ARGoS', 'C++'],
    mdPath: 'files/projects/swarm-queues/REPORT.md',
    year: 2025,
  },
];
