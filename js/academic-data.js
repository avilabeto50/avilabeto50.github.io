const publications = [
  {
    year: 2027,
    title: 'Replication Factories under Deterministic External Global Control',
    authors: 'A. Avila-Jimenez, A. Luchsinger, R. Schweller, E. Tomai, T. Wylie',
    venue: 'ITCS 2027 · Accepted',
    accepted: true,
    url: 'https://itcs-conf.org/itcs27/itcs2027-accepted.html#:~:text=Replication%20Factories',
    bibtex: `@inproceedings{avila2027replication,
  title={Replication Factories under Deterministic External Global Control},
  author={Avila-Jimenez, Alberto and Luchsinger, Austin and Schweller, Robert and Tomai, Evan and Wylie, Tim},
  booktitle={18th Innovations in Theoretical Computer Science Conference (ITCS 2027)},
  year={2027},
  note={Accepted}
}`
  },
  {
    year: 2026,
    title: 'Global Motion Control in Full Tilt with Burnout',
    authors: 'A. Avila-Jimenez, P. Santos, E. Tomai, T. Wylie',
    venue: 'CCCG 2026',
    url: 'files/PDFs/Tilt_burnout.pdf',
    bibtex: `@inproceedings{avila2026burnout,
    title={Global Motion Control in Full Tilt with Burnout},
    author={Avila-Jimenez, Alberto and Santos, Pablo and Tomai, Evan and Wylie, Tim},
    booktitle={CCCG 2026},
    year={2026},
    }`
  },
  {
    year: 2026,
    title: 'General Computation Using Slidable Tiles with Deterministic Global Forces',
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
    title: 'Reachability in Interactive Chemical Reaction Networks',
    authors: 'A. Avila-Jimenez, B. Fu, E. Grizzell, R. Schweller, T. Wylie',
    venue: 'UCNC 2025 · Proceedings published 2026',
    url: 'https://link.springer.com/chapter/10.1007/978-3-032-15641-9_22',
    bibtex: `@inproceedings{avila2025reachability,
    title={Reachability in Interactive Chemical Reaction Networks},
    author={Avila-Jimenez, Alberto and Fu, Bin and Grizzell, Elise and Schweller, Robert and Wylie, Tim},
    booktitle={Unconventional Computation and Natural Computation (UCNC 2025)},
    series={Lecture Notes in Computer Science},
    volume={16364},
    pages={323--343},
    year={2026},
    doi={10.1007/978-3-032-15641-9_22}
    }`
  },

  {
    year: 2024,
    title: 'Computing Threshold Circuits with Void Reactions in Step Chemical Reaction Networks',
    authors: 'R. Anderson, A. Avila, B. Fu, T. Gomez, E. Grizzell, A. Massie, G. Mukhopadhyay, A. Salinas, R. Schweller, E. Tomai, T. Wylie',
    venue: 'MCU 2024 · Proceedings published 2025',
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
    title: 'General Computation Using Slidable Tiles with Deterministic Global Forces',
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
    title: 'On "Offline Reinforcement Learning: Tutorial, Review, and Perspectives on Open Problems" by Sergey Levine, Aviral Kumar, George Tucker, and Justin Fu',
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


const news = [
  { date: '2026-11-06', text: 'Our paper “Replication Factories under Deterministic External Global Control” was accepted at ITCS 2027!' },
  { date: '2026-08-13', text: 'Presented our Burnout in Tilt paper at CCCG 2026! ' },
  { date: '2026-08-04', text: 'Presented our Barrier-k TBN poster at DNA32!' },
  { date: '2026-06-11', text: 'Our paper "Global Motion Control in Full Tilt with Burnout" was accepted at CCCG 2026!' },
  { date: '2026-06-02', text: 'Our poster "Barrier-K Reachability for Thermodynamic Binding Networks is PSPACE-Complete" was accepted at DNA32!' },
  { date: '2026-05-25', text: "I successfully passed my oral qualifying exam! I am officially a PhD candidate! Thanks to my committee: Dr. Schweller, Dr. Ayati, Dr. Luchsinger, and my advisor Dr. Wylie!" },
  { date: '2026-01-27', text: 'Presented "General Computation Using Slidable Tiles with Deterministic Global Forces" at ITCS 2026 (Milan, Italy) slides are available below.' },
  { date: '2025-11-19', text: 'Our paper "General Computation Using Slidable Tiles with Deterministic Global Forces" was accepted at ITCS 2026!' },
  { date: '2025-11-17', text: 'Presented on "Tile Blockers as a simple Motif to Control Self-Assembly" by Constantine Evans, Angel Cervera Roldan, Trent Rodgers, and Damien Woods. for CSCI 8301, UTRGV' },
  { date: '2025-11-10', text: 'Hack Research Winner! Our paper "Burning out is Easy, Specially at HackR" gets awarded at Hack Research 2025.' },
  { date: '2025-10-13', text: 'Presented on "An Introduction to Tile-Based Self-Assembly and a Survey of Recent Results" by Matthew J. Patitz. for CSCI 8301, UTRGV' },
  { date: '2025-09-29', text: 'Presented on "Offline Reinforcement Learning: Tutorial, Review, and Perspectives on Open Problems" by Sergey Levine, Aviral Kumar, George Tucker, and Justin Fu. for CSCI 8301, UTRGV' },
  { date: '2025-09-10', text: 'Kicked off UTRGV PhD Seminar with a talk on interactive CRNs.' },
  { date: '2025-09-01', text: 'Presented at UCNC 2025 (Nice, France) — slides are available below.' },
];
