// Everything personal on the site lives in this file, so it can all be edited in one place.

export const profile = {
  name: 'Tushita Kaul',
  first: 'Tushita',
  role: 'Product & UX Designer',
  location: 'North Carolina',
  timezone: 'America/New_York',
  email: 'tushitakaul04@gmail.com',
  resume: 'https://drive.google.com/file/d/1vhreGv1FomimCEWrwvKZPIEP8FFatQdM/view?usp=sharing',
  availability: 'Open to full-time roles',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tushita-kaul-2151a1209/' },
    { label: 'GitHub', href: 'https://github.com/04Tushita' },
    { label: 'Behance', href: 'https://www.behance.net/tushitakaul' },
  ],
};

// Where she has worked and studied, shown on the home page. To use an official logo, put the file
// in public/logos/ with the name below; until then a small symbol in the brand colour is shown.
export const places = [
  { label: 'Previously engineering at', items: [{ name: 'Tech Mahindra', note: 'Associate Software Engineer', icon: 'code', color: '#c8102e', logo: 'logos/tech-mahindra.png' }] },
  { label: 'Currently designing at', items: [{ name: 'NC State University', note: 'Master of Graphic & Experience Design', icon: 'cap', color: '#cc0000', logo: 'logos/nc-state.png' }] },
  { label: 'Designed for', items: [
    { name: 'LAS', note: 'Laboratory for Analytic Sciences', icon: 'nodes', color: '#24406b', logo: 'logos/las.png' },
    { name: 'Museum of Life and Science', note: 'Durham', icon: 'butterfly', color: '#3d7a5a', logo: 'logos/museum.png' },
    { name: 'NC State Design Library', note: 'NCSU Libraries', icon: 'book', color: '#8a4b2a', logo: 'logos/ncsu-libraries.png' },
  ] },
];

// The badge recruiters can "grab" from the top bar.
export const badge = {
  pitch: 'I’m a product designer who used to be a software engineer. I research how people really work, then design AI and enterprise tools that make complicated work feel simpler.',
  lookingFor: 'Full-time product or UX design roles, ideally on AI, enterprise or developer tools.',
  facts: [
    ['Studying', 'MGXD, NC State University'],
    ['Before', 'Associate Software Engineer, Tech Mahindra'],
    ['Degree', 'B.Tech, Computer Science (AI & ML)'],
    ['Also', 'Teaching Assistant, GD 400'],
  ],
  strengths: ['User research & synthesis', 'AI & enterprise UX', 'Prototyping, in Figma and in code', 'Clean developer handoff'],
};

// A slow ribbon of traits on the home page.
export const traits = [
  'ex-software engineer',
  'research first',
  'asks a lot of whys',
  'detail-obsessed',
  'TA at NC State',
  'visual storyteller',
  'sings off-screen',
  'speaks developer',
];

// Places my work has been featured. Each one also appears in its project page.
export const featured = [
  {
    source: 'Laboratory for Analytic Sciences',
    date: 'June 2026',
    title: 'Designing the Future of Intelligence: MGXD Students Take on AI-Assisted Reporting',
    note: 'Our Merlin prototype was one of four the studio presented to intelligence community stakeholders.',
    href: 'https://ncsu-las.org/2026/06/designing-the-future-of-intelligence-mgxd-students-take-on-ai-assisted-reporting/',
    thumb: 'work/featured/las.webp',
    project: 'merlin',
  },
  {
    source: 'UX Y’all Conference · LinkedIn & Instagram',
    date: 'September 24, 2026',
    title: 'UX Y’all’s inaugural graduate research and design showcase',
    note: 'Mia Biehler, Tushita Kaul, and Sean Ren created an intelligence platform for tiered reporting analysis.',
    href: 'https://www.linkedin.com/posts/uxyall2026-designconference-ugcPost-7508934879573798913-snxH/',
    links: [
      { label: 'LinkedIn post', href: 'https://www.linkedin.com/posts/uxyall2026-designconference-ugcPost-7508934879573798913-snxH/' },
      { label: 'Instagram post', href: 'https://www.instagram.com/p/DdrWVLZHPFi/?img_index=3' },
    ],
    thumb: 'work/featured/uxyall-linkedin.webp',
    thumb2: 'work/featured/uxyall-instagram.webp',
    project: 'merlin',
    caseLabel: 'shared our Merlin work from their graduate showcase',
  },
  {
    source: 'NC State College of Design',
    date: 'GD 571 · Design Research Methods',
    title: 'Re-envisioning the Design Library',
    note: 'My research on space and collaboration, featured with the course’s library proposals.',
    href: 'https://design.ncsu.edu/academics/re-envisioning-the-design-library/gd-571-design-research-methods/',
    thumb: 'work/featured/college-of-design.webp',
    project: 'design-library',
  },
  {
    source: 'NC State MGXD · Instagram',
    date: 'November 13, 2026',
    title: 'Student Spotlight: Tushita Kaul',
    note: 'My program’s spotlight on going from software engineering at Tech Mahindra to design, and working with LAS on high-stakes user needs.',
    href: 'https://www.instagram.com/p/Dfs5DFeDb1h/',
    thumb: 'work/featured/mgxd-instagram.webp',
    square: true,
  },
];

// About page: the engineer / designer slider.
export const twoSides = {
  engineer: ['Thinks in systems and edge cases', 'Knows what’s hard to build, and why', 'Debugs patiently', 'Reads the code behind the screen'],
  designer: ['Talks to people before sketching', 'Maps the messy middle of a workflow', 'Sketches a lot, keeps a little', 'Cares about every state of a button'],
};

// About page: what it's like to work with me.
export const workingWithMe = [
  { title: 'I ask why. A lot.', text: 'Before I design anything, I want to understand how the work really happens and where it hurts.' },
  { title: 'I sweat the small stuff.', text: 'Spacing, wording, the error state, the empty state. The details are where trust is won or lost.' },
  { title: 'I explain things clearly.', text: 'Being a TA taught me to give feedback that’s kind, specific and easy to act on. I bring that to every critique.' },
  { title: 'I move quickly.', text: 'I like getting a first version in front of people early, then refining it with what I learn.' },
];

// About page: little things about me (flip cards). Front: a word and a doodle; back: one line.
export const littleThings = [
  { icon: '</>', front: 'Ex-software engineer', back: 'I wrote production code at Tech Mahindra before switching to design, so I still read the code behind the screen.' },
  { icon: '✈', front: 'Moved across the world', back: 'From Hyderabad, India, all the way to North Carolina to study design at NC State.' },
  { icon: '✎', front: 'Teaching assistant', back: 'I’m a TA for GD 400, Advanced Graphic Design Studio, at NC State.' },
  { icon: '◎', front: 'Social media lead', back: 'I was the lead social media content creator for our MGXD program.' },
  { icon: '♪', front: 'Always singing', back: 'Music is my reset button. I sing whenever I get the chance, which is why little music notes follow your cursor around this site.' },
  { icon: '∑', front: 'B.Tech in CS (AI & ML)', back: 'Algorithms, machine learning and a lot of debugging at VIT Bhopal.' },
];

// About page: the path from code to design. Click a stop to open it.
export const path = [
  { when: '2020 – 2024', where: 'VIT Bhopal', title: 'B.Tech, Computer Science (AI & ML)', note: 'Algorithms, machine learning and a lot of debugging. I loved building things, and slowly got more curious about the people using them.' },
  { when: '2024 – 2025', where: 'Tech Mahindra', title: 'Associate Software Engineer', note: 'Real code on real deadlines. It taught me how products actually get built, and how easy it is for users to become an afterthought.' },
  { when: '2025 – now', where: 'NC State', title: 'Master of Graphic & Experience Design', note: 'Research, interaction and systems design, for partners like the Laboratory for Analytic Sciences and the Museum of Life and Science. I’m also a TA, and I ran the program’s social media.' },
  { when: 'Next', where: 'Your team', title: 'Product & UX Designer', note: 'A team building tools for complex, high-stakes work, where I can talk to users in the morning and to engineers in the afternoon.' },
];

export const process = [
  { step: 'Listen', text: 'Interviews and observation, with plenty of follow-up questions.', proof: { label: '7 interviews for SpecSight', href: 'specsight/' } },
  { step: 'Make sense', text: 'Coding, clustering and mapping until the real problem shows up.', proof: { label: '10 methods in the Library study', to: '/work/design-library' } },
  { step: 'Make it', text: 'Sketches, then wireframes, then prototypes. Sometimes in code.', proof: { label: 'A coded SpecSight prototype', href: 'specsight/#try' } },
  { step: 'Test & refine', text: 'Usability tests and critique, then I cut what didn’t work.', proof: { label: 'Merlin, reworked after expert review', to: '/work/merlin' } },
];

// About page: photo carousel. Add `src: 'about/photo-1.jpg'` (a file in /public) to replace a placeholder.
export const photos = [
  { caption: 'Studio days at NC State' },
  { caption: 'Presenting SpecSight' },
  { caption: 'Team Merlin' },
  { caption: 'Around town' },
  { caption: 'Back home' },
  { caption: 'Mid-song' },
];

export const experience = [
  { period: '2026 – now', title: 'Teaching Assistant, GD 400 Advanced Graphic Design Studio', org: 'NC State University' },
  { period: '2025 – now', title: 'Master of Graphic & Experience Design', org: 'NC State University' },
  { period: '2025 – 2026', title: 'Lead Social Media Content Creator, MGXD', org: 'NC State University' },
  { period: '2024 – 2025', title: 'Associate Software Engineer', org: 'Tech Mahindra' },
  { period: '2020 – 2024', title: 'B.Tech, Computer Science (AI & ML)', org: 'VIT Bhopal' },
];

export const toolkit = {
  Design: ['Figma', 'FigJam', 'Illustrator', 'After Effects', 'Spline'],
  Research: ['Interviews', 'Thematic analysis', 'Journey mapping', 'Usability testing', 'Miro'],
  Build: ['HTML & CSS', 'React', 'Java', 'Coded prototypes'],
};
