// Everything personal on the site lives in this file, so it can all be edited in one place.

export const profile = {
  name: 'Tushita Kaul',
  role: 'Product & UX Designer',
  location: 'Raleigh, NC',
  timezone: 'America/New_York',
  email: 'tushitakaul04@gmail.com',
  resume: 'https://drive.google.com/file/d/1vhreGv1FomimCEWrwvKZPIEP8FFatQdM/view?usp=sharing',
  availability: 'Open to full-time product & UX design roles',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tushita-kaul-2151a1209/' },
    { label: 'GitHub', href: 'https://github.com/04Tushita' },
    { label: 'Behance', href: 'https://www.behance.net/tushitakaul' },
  ],
};

// The "30-second version" drawer, written for recruiters who are skimming.
export const quickView = {
  lookingFor: 'Full-time product or UX design roles, especially on AI, enterprise or developer tools.',
  rows: [
    ['Now', 'Master of Graphic & Experience Design, NC State University'],
    ['Before', 'Associate Software Engineer, Tech Mahindra'],
    ['Degree', 'B.Tech in Computer Science (AI & ML), VIT Bhopal'],
    ['Also', 'Teaching Assistant, GD 400 · former Lead Social Media Content Creator, MGXD'],
    ['Based in', 'Raleigh, North Carolina'],
  ],
  strengths: [
    'Turning messy interviews into clear themes and decisions',
    'Designing AI features people can check, question and trust',
    'Handoffs developers can build, because I’ve been the developer',
  ],
};

// Places I've designed with or for, shown as a quiet strip on the home page.
export const partners = [
  'Laboratory for Analytic Sciences',
  'Museum of Life and Science',
  'NC State Design Library',
  'Tech Mahindra',
];

// About page: the path from code to design. Click a stop to open it.
export const path = [
  { when: '2020 – 2024', where: 'Bhopal, India', title: 'B.Tech, Computer Science (AI & ML)', note: 'Four years of algorithms, models and late-night debugging at VIT Bhopal. I loved building things. I just kept wondering who they were for.' },
  { when: '2024 – 2025', where: 'Tech Mahindra', title: 'Associate Software Engineer', note: 'Real code, real deadlines. I learned how products actually get built, and how easily the people using them get forgotten along the way.' },
  { when: '2025 – now', where: 'Raleigh, NC', title: 'MGXD, NC State University', note: 'I moved across the world to study design properly: research, systems, interaction. Along the way I became a TA and ran the program’s social media.' },
  { when: 'Next', where: 'Your team?', title: 'Product & UX Designer', note: 'Somewhere I can design tools for complex, high-stakes work, and still talk shop with the engineers building them.' },
];

// About page: draggable sticky notes. Short, true, a bit playful.
export const notes = [
  { text: 'I sing. It’s my favourite way to switch off after a long studio day.', color: 'butter' },
  { text: 'I can read the code behind a design, so my handoffs come with fewer surprises.', color: 'lilac' },
  { text: 'Give me a pile of interview notes and a blank wall. I’ll come back with themes.', color: 'rose' },
  { text: 'As a TA, I give a lot of critique. I try to make it kind and specific.', color: 'sage' },
  { text: 'I ran MGXD’s social media, so yes, I care how things look on a phone.', color: 'sky' },
  { text: 'My thesis is about skin: helping people understand it, not selling them products.', color: 'butter' },
  { text: 'I sweat the small stuff. Spacing, wording, the empty state nobody designed.', color: 'rose' },
];

// About page: how I work, with a project that shows each step.
export const process = [
  { step: 'Listen', text: 'Interviews, observation and a lot of follow-up questions. I want to hear how the work really happens, not how it should.', tools: 'Interviews · Observation · Surveys', proof: { label: 'Seven interviews for SpecSight', to: '/work/specsight' } },
  { step: 'Make sense', text: 'I code everything into themes, then map it: journeys, ecosystems, workflows. The map usually shows me where the real problem is.', tools: 'Open coding · Thematic analysis · Journey maps', proof: { label: 'Ten methods in the Library study', to: '/work/design-library' } },
  { step: 'Make it', text: 'Sketches first, lots of them. Then wireframes, prototypes and, when it helps, a working build.', tools: 'Figma · FigJam · React', proof: { label: 'A coded prototype for SpecSight', to: '/work/specsight' } },
  { step: 'Test & refine', text: 'Usability tests and critique, then I cut what didn’t work. Version two is always calmer than version one.', tools: 'Usability testing · Critique · Iteration', proof: { label: 'Merlin, reworked after expert review', to: '/work/merlin' } },
];

// About page: photo carousel. Add `src: 'about/photo-1.jpg'` (a file in /public) to replace a placeholder.
export const photos = [
  { caption: 'Studio days at NC State' },
  { caption: 'Presenting SpecSight' },
  { caption: 'Team Merlin' },
  { caption: 'Around Raleigh' },
  { caption: 'Back home' },
  { caption: 'Me, mid-song' },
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
