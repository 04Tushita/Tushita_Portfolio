// All project content. Every case study uses the same template (src/pages/CaseStudy.jsx),
// so the whole site stays visually consistent.
//
// Images: every visual is a placeholder for now ({ t: 'img', label, caption }).
// When the real screens are ready, add `src: importedImage` to that block and it will render.
//
// Block types: p, lead, h3, quote, list, cards, table, img, gallery, features, flow, method, priority

export const filters = [
  { id: 'all', label: 'All work' },
  { id: 'ai', label: 'AI & Product' },
  { id: 'research', label: 'Research' },
  { id: 'immersive', label: 'Immersive' },
];

export const projects = [
  /* ───────────────────────────── MERLIN ───────────────────────────── */
  {
    id: 'merlin',
    title: 'Merlin',
    tagline: 'An AI-assisted workspace for tiered intelligence reporting',
    summary:
      'Helping intelligence analysts release sensitive reports across security tiers, with AI that surfaces what changed and humans who make the call.',
    categories: ['ai'],
    tags: ['Enterprise UX', 'Human–AI collaboration', 'Studio project'],
    year: '2026',
    featured: true,
    thumbLabel: 'Node-based traceability view',
    meta: {
      Role: 'UX Research · UX Design · UI Design',
      Team: '3 designers',
      Timeline: 'Feb — Apr 2026',
      Partner: 'Laboratory for Analytic Sciences (LAS)',
      Course: 'MGXD Design Studio II',
      Tools: 'Figma · FigJam · Illustrator · After Effects · NotebookLM',
    },
    tldr: {
      Problem:
        'A single intelligence report is rewritten for many audiences and clearance levels. Releasers re-read whole documents to spot changes, and meaning can drift between tiers.',
      Solution:
        'Merlin pairs a familiar document editor with a node-based map of every report, tier and decision, plus AI that flags drift and policy issues for a human to resolve.',
      Outcome:
        'Validated with intelligence analysts: clearer report history, less manual comparison and more confidence in policy-aware release decisions.',
    },
    sections: [
      {
        id: 'overview',
        title: 'Overview',
        blocks: [
          { t: 'p', text: 'Intelligence analysts work in environments where every reporting decision has operational consequences. A single report may need to be rewritten multiple times for different audiences, each with its own security clearance, mission requirements and level of technical detail. This process, known as tiered reporting, requires analysts to preserve analytical intent while making sure sensitive information is appropriately sanitized before dissemination.' },
          { t: 'p', text: 'Our studio partnered with the Laboratory for Analytic Sciences (LAS) to explore how AI could support this highly collaborative workflow without replacing human judgement. Working in a team of three, we focused on Aisha, a Senior Report Releaser responsible for final dissemination decisions.' },
        ],
      },
      {
        id: 'challenge',
        title: 'The challenge',
        blocks: [
          { t: 'quote', label: 'Research question', text: 'How might the design of an interface automate the tiered reporting process, so that reporters might more efficiently and knowledgeably team with AI to sanitize and deliver sensitive information across appropriate tiers?' },
          { t: 'p', text: 'Instead of redesigning the reporting workflow itself, our challenge was to design an interface that strengthened collaboration between analysts and AI.' },
        ],
      },
      {
        id: 'persona',
        title: 'Meet Aisha',
        blocks: [
          { t: 'lead', text: 'Senior Report Releaser. Eight years in intelligence, three as a releaser.' },
          { t: 'p', text: 'Aisha makes final determinations on report dissemination, ensuring proper classification and setting appropriate distribution channels. She excels under pressure while balancing security concerns against customer information needs.' },
          { t: 'img', label: 'Persona card: Aisha', ratio: '21/9' },
        ],
      },
      {
        id: 'research',
        title: 'What we heard',
        blocks: [
          { t: 'p', text: 'We interviewed reporting analysts with three goals in mind:' },
          { t: 'list', ordered: true, items: [
            'Understand the responsibilities of a Senior Report Releaser.',
            'Identify workflow bottlenecks and repetitive tasks.',
            'Explore how AI could support, rather than replace, analyst decision-making.',
          ] },
          { t: 'table', head: ['Insight', 'What we observed'], rows: [
            ['Accuracy takes priority over speed', 'Analysts would rather delay a report than release information they could not fully trust.'],
            ['Revision tracking is highly manual', 'Comparing report versions often means re-reading entire documents to find what changed.'],
            ['Policy knowledge is experience-based', 'Many release decisions depend on institutional memory rather than centralized guidance.'],
            ['Coordination lives outside the tool', 'Approvals happen over email and phone calls, which makes progress hard to track.'],
            ['Foresight beats notifications', 'Knowing what is heading to their queue helps analysts plan and prioritize.'],
          ] },
        ],
      },
      {
        id: 'mapping',
        title: "Mapping Aisha's workflow",
        blocks: [
          { t: 'p', text: 'Before designing any interface concepts, we mapped her responsibilities across the reporting lifecycle: where she gathered information, where decisions were made and where uncertainty crept in.' },
          { t: 'img', label: 'User journey map', caption: 'The journey map surfaced recurring pain points, emotional highs and lows, and the moments where AI support could genuinely help.', ratio: '16/8' },
          { t: 'cards', items: [
            { title: 'No personal workspace', text: 'Releasers see team-wide workflows but cannot prioritize tasks or customize their own review queues.' },
            { title: 'Analytical drift', text: 'As intelligence is sanitized across tiers, subtle shifts in meaning can change how it is interpreted downstream.' },
            { title: 'Revision visibility gap', text: 'Revised reports lack edit tracking, so releasers re-read entire reports just to find what changed.' },
          ] },
        ],
      },
      {
        id: 'exploration',
        title: 'Exploring & critique',
        blocks: [
          { t: 'p', text: 'We explored multiple interface concepts through rapid sketching. Rather than committing early, each of us independently generated concepts, then refined them through classroom critique and discussions with our instructor before moving to mid-fidelity screens.' },
          { t: 'gallery', cols: 3, ratio: '4/3', items: [
            { label: 'Initial idea sketches' },
            { label: 'Concept sketches' },
            { label: 'Final variation sketches' },
          ] },
          { t: 'h3', text: 'Refining the workflow' },
          { t: 'p', text: "As our understanding deepened, we realized Aisha's work spans three distinct but connected activities. Instead of one large interface, we organized the product around them:" },
          { t: 'flow', items: ['Customer management', "Aisha's understanding of the report", "The team's understanding of Aisha's feedback"] },
        ],
      },
      {
        id: 'validation',
        title: 'Back to the experts',
        blocks: [
          { t: 'p', text: 'We took our first prototypes back to intelligence analysts to check whether our concepts matched real reporting practice.' },
          { t: 'lead', text: 'The strongest theme: reduce visual complexity. Their work is already reading-heavy, so any visual noise adds effort instead of removing it.' },
          { t: 'p', text: 'That feedback shaped the next iteration of Merlin. We simplified layouts, clarified hierarchy and rethought how and when AI assistance should appear.' },
        ],
      },
      {
        id: 'solution',
        title: 'Introducing Merlin',
        blocks: [
          { t: 'lead', text: 'Aligned intelligence. Trusted dissemination.' },
          { t: 'p', text: 'Merlin helps intelligence reporters manage the controlled review and release of tiered reports. It surfaces analytical drift, contextual insights and customer impact across tiers, with tier comparison through highlighting and querying, full report dependency mapping and AI task suggestions.' },
          { t: 'p', text: 'Two interaction models kept emerging during exploration: a familiar document-based workspace and a node-based view of relationships between reports, decisions and dependencies. We combined them. Analysts work in a traditional editor and switch to the node view whenever they need context or traceability.' },
          { t: 'img', label: 'Merlin: editor and node view', ratio: '16/9' },
        ],
      },
      {
        id: 'features',
        title: 'Key features',
        blocks: [
          { t: 'features', items: [
            { title: 'Node-based traceability', text: 'A full node map of each report shows its revision history and decisions across tiers, connects related reports and preserves AI–human interactions, so Aisha can see exactly how each decision was made.' },
            { title: 'Customer group management', text: 'Review, approve or edit distribution groups right inside the report. Expansion requests can be approved instantly or routed to a senior authority.' },
            { title: 'Cross-tier highlight sync', text: 'Highlighting content in one tier reflects it across every open tier. Aisha can ask the AI to compare sections and annotate them back to other analysts.' },
            { title: 'Multi-tier viewing', text: 'Pull up to five tiers side by side and run comparisons with the AI.' },
            { title: 'Release checklist', text: 'Before release, a consolidated checklist confirms classification, source protection and tier approvals in one place.' },
          ] },
        ],
      },
      {
        id: 'design-system',
        title: 'A calm design system',
        blocks: [
          { t: 'p', text: 'Analysts spend long stretches reading and comparing reports, so the interface had to stay visually calm while holding a lot of complex information. We built a lightweight design system around readability, hierarchy, consistency and accessibility, from type and spacing to status indicators and color.' },
          { t: 'img', label: 'Design system: type, color, components', ratio: '16/8' },
        ],
      },
      {
        id: 'impact',
        title: 'Impact',
        blocks: [
          { t: 'cards', items: [
            { title: 'Improved transparency', text: 'Report evolution, AI recommendations and workflow dependencies are visible at a glance.' },
            { title: 'Reduced cognitive load', text: 'Fewer repetitive comparisons and less manual tracking across report tiers.' },
            { title: 'Greater analyst confidence', text: 'Informed, policy-aware decisions, with humans firmly in control.' },
          ] },
          { t: 'img', label: 'Final scenario video', caption: 'Aisha uses Merlin to manage and release intelligence ahead of peace talks between two fictional nations, resolving framing conflicts across tiers with AI support.', ratio: '16/9' },
        ],
      },
    ],
  },

  /* ──────────────────────────── SPECSIGHT ──────────────────────────── */
  {
    id: 'specsight',
    title: 'SpecSight',
    tagline: 'Checking AI-generated code against the spec, before peer review',
    summary:
      'A solo research and design project on AI-assisted software development: helping developers feel confident that AI-written code meets the spec before they send it for review.',
    categories: ['ai', 'research'],
    tags: ['Developer tools', 'AI', 'Solo project'],
    year: '2026',
    comingSoon: true,
    thumbLabel: 'Spec check view',
  },

  /* ──────────────────────────── BUTTERFLY ──────────────────────────── */
  {
    id: 'silent-wings',
    title: 'Reviving the Silent Wings',
    tagline: 'Preserved butterfly specimens, brought back to life',
    summary:
      'An immersive museum experience with projection mapping, gesture and motion tracking that turns a passing glance at preserved specimens into curiosity about conservation.',
    categories: ['immersive'],
    tags: ['Immersive experience', 'Interface design', 'Museum'],
    year: '2025',
    thumbLabel: 'Specimen interface screen',
    meta: {
      Role: 'Research · UI Design · 3D Design',
      Team: '2 designers',
      Timeline: 'Sep — Dec 2025',
      Partner: 'Museum of Life and Science, Durham',
      Course: 'MGXD Design Studio I',
      Tools: 'Figma · After Effects · Spline',
    },
    tldr: {
      Problem:
        'Visitors paused only briefly at preserved butterfly specimens before heading into the conservatory, and the experience rarely went beyond a small label.',
      Solution:
        'An immersive transition corridor: interactive specimen displays, ambient projection mapping, and motion and gesture tracking that respond to how visitors move.',
      Outcome:
        'I led the interactive interface design: a futuristic but calm visual language that reveals information gradually, so the butterfly stays the hero.',
    },
    sections: [
      {
        id: 'overview',
        title: 'Overview',
        blocks: [
          { t: 'p', text: "Museums are full of remarkable stories, yet many exhibits still rely on static displays that visitors glance at for a few moments. At the Museum of Life and Science's Butterfly Conservatory in Durham, we watched visitors pause briefly at preserved specimens before moving on. Children pointed and asked questions, but the interaction rarely went beyond reading a small label." },
          { t: 'p', text: 'That observation led us to rethink the transition space leading into the conservatory, turning passive observation into active exploration.' },
        ],
      },
      {
        id: 'challenge',
        title: 'The challenge',
        blocks: [
          { t: 'p', text: 'Our challenge was not to redesign the conservatory, but to transform an overlooked corridor into an experience that sparks curiosity before visitors enter the living habitat.' },
          { t: 'gallery', cols: 3, ratio: '4/5', items: [
            { label: 'Corridor: specimen cases' },
            { label: 'Corridor: information labels' },
            { label: 'Corridor: unused wall' },
          ] },
          { t: 'quote', label: 'How might we', text: 'How might we transform preserved butterfly specimens into an interactive experience that inspires curiosity while helping visitors understand why butterfly conservation matters?' },
        ],
      },
      {
        id: 'space',
        title: 'Understanding the space',
        blocks: [
          { t: 'p', text: 'We focused on the entrance corridor because it naturally works as a transition between the outside world and the living habitat. We collected references independently, combined them into a shared direction, and found four opportunities:' },
          { t: 'list', ordered: true, items: [
            'Bring preserved specimens to life through digital augmentation.',
            'Turn static information panels into interactive learning experiences.',
            'Activate the unused wall with large-scale projection mapping.',
            'Extend interaction onto the floor with motion-responsive projections.',
          ] },
          { t: 'gallery', cols: 3, ratio: '1/1', items: [
            { label: 'Storyboard: scene 01' }, { label: 'Storyboard: scene 02' }, { label: 'Storyboard: scene 03' },
            { label: 'Storyboard: scene 04' }, { label: 'Storyboard: scene 05' }, { label: 'Storyboard: scene 06' },
          ] },
        ],
      },
      {
        id: 'interface',
        title: 'Designing the interface',
        blocks: [
          { t: 'p', text: 'I led the design of the interactive interface that accompanies each specimen. The goal was an interface that felt immersive and futuristic without distracting from the butterfly itself.' },
          { t: 'p', text: 'After studying museums, science exhibits and futuristic interfaces, I built a visual language that balances scientific information with engaging interaction: subtle motion, layered information and clear navigation. Instead of long descriptions, information is revealed gradually, so visitors explore what interests them at their own pace.' },
          { t: 'gallery', cols: 3, ratio: '9/16', items: [
            { label: 'Home', caption: 'Home' },
            { label: 'Stories of fragility', caption: 'Stories of fragility' },
            { label: 'Magic sliders', caption: 'Magic sliders' },
          ] },
        ],
      },
      {
        id: 'beyond',
        title: 'Beyond the screen',
        blocks: [
          { t: 'h3', text: 'Projection mapping' },
          { t: 'p', text: 'The walls become an ambient landscape of subtle butterfly movement, extending the experience beyond the interface.' },
          { t: 'img', label: 'Wall projection', ratio: '16/7' },
          { t: 'h3', text: 'Motion tracking' },
          { t: 'p', text: 'To encourage visitors to slow down, a gentle ring of butterflies gathers around their feet when they stay in one place, and disperses the moment they start walking again.' },
          { t: 'gallery', cols: 2, ratio: '4/3', items: [{ label: 'Butterflies gather' }, { label: 'Butterflies disperse' }] },
          { t: 'h3', text: 'Gesture tracking' },
          { t: 'p', text: 'Pointing at a specimen makes it softly glow and flap its wings, symbolically bringing it back to life, while the display beside it opens that species’ story.' },
          { t: 'img', label: 'Gesture interaction', ratio: '16/7' },
        ],
      },
      {
        id: 'iteration',
        title: 'A direction we let go',
        blocks: [
          { t: 'p', text: "I first explored a narrative concept: the opposite wall as an evolving ecosystem that slowly woke up as visitors walked by, from glowing trails to a chrysalis emerging and butterflies taking flight." },
          { t: 'p', text: 'In critique we realized this cinematic story could compete with the specimen displays and pull attention away from the butterflies themselves. So we refined it into a calmer ambient projection that supports the displays instead of leading the experience.' },
          { t: 'gallery', cols: 2, ratio: '16/10', items: [{ label: 'Narrative concept (explored)' }, { label: 'Ambient projection (final)' }] },
          { t: 'img', label: '3D model of the corridor', ratio: '16/8' },
        ],
      },
    ],
  },

  /* ───────────────────────────── LIBRARY ───────────────────────────── */
  {
    id: 'design-library',
    title: 'Design Library Research',
    tagline: 'How seating and space shape student collaboration',
    summary:
      "A mixed-methods study for NC State's Design Library on why students struggle to find space for group work, and what to change.",
    categories: ['research'],
    tags: ['UX research', 'Mixed methods', 'Spatial behavior'],
    year: '2025',
    thumbLabel: 'Findings & data visualization',
    meta: {
      Role: 'UX Research',
      Team: '4 designers',
      Timeline: 'Aug — Nov 2025',
      Partner: 'NC State Design Library',
      Course: 'Design Research Methods',
      Tools: 'Figma · FigJam · Google Sheets',
    },
    tldr: {
      Problem:
        'The library is a central study space for design students, but crowd flow is uneven and students struggle to find seating for planned group work.',
      Solution:
        'Ten research and modeling methods, from open coding of survey data to fly-on-the-wall observation and a new method we designed: Thematic Archetype Mapping.',
      Outcome:
        'Six key findings and prioritized recommendations: dedicated collaborative zones, seating variety, movable furniture and clearer spatial cues.',
    },
    sections: [
      {
        id: 'summary',
        title: 'Summary',
        blocks: [
          { t: 'quote', label: 'Research purpose', text: 'Investigate how the Design Library study lounge can support students who need flexible, comfortable and collaborative seating for group work.' },
          { t: 'h3', text: 'Key findings' },
          { t: 'list', ordered: true, items: [
            'The current layout does not support flexible seating for collaborative work.',
            'The central space is underused and creates a “fishbowl effect” that discourages group use.',
            'Students repeatedly reported a lack of seating during peak hours.',
            "Poor layout flow undermines students' willingness to use the space.",
            'Students need a balance between quiet individual spaces and group-work areas.',
            'Seating comfort falls short: couches are “too low,” chairs are “uncomfortable,” and nothing supports long sessions.',
          ] },
        ],
      },
      {
        id: 'context',
        title: 'Context',
        blocks: [
          { t: 'cards', items: [
            { title: 'Project context', text: 'The library committee collected student responses through online surveys and pop-up interviews. We analyzed that feedback to find opportunities to improve the space.' },
            { title: 'Target users', text: 'Undergraduate design students who want to use the library for collaboration and group work.' },
            { title: 'Motivation', text: 'Students reported confusion finding space for planned group work. We wanted to uncover the obstacles.' },
          ] },
          { t: 'quote', label: 'Research question', text: 'How can the study lounge, through flexible and varied seating arrangements, support undergraduate students in finding a space for planned group work, thereby fostering connection that promotes the exchange of knowledge?' },
        ],
      },
      {
        id: 'discovery',
        title: 'Phase 01 · Discovery',
        blocks: [
          { t: 'method', n: '01', title: 'Open coding & affinity clustering',
            approach: 'Qualitative analysis of student survey responses from the Design Library Committee, looking for patterns through open coding and affinity clustering.',
            method: 'Round 1: each group coded a set of survey questions into clusters like Seating, Spaces, Collaborative areas and Layout. Round 2: the whole class merged themes into 3 meta-themes and 6 core themes.',
            outcome: '“Space” held the most responses, especially around limited seating and collaboration areas. That set the direction for our research question.',
            img: 'Affinity clusters & theme map' },
          { t: 'method', n: '02', title: 'Thematic analysis',
            approach: 'Qualitative and quantitative analysis of each response code.',
            method: 'We organized every coded phrase in a spreadsheet with the raw response, assigned code, code description, number of snippets and theme category.',
            outcome: 'Quantifying frequency helped us see which patterns were strongest.',
            img: 'Thematic analysis sheet' },
          { t: 'method', n: '03', title: 'Fly-on-the-wall observation',
            approach: 'Non-intrusive observation of seven students across study carrels, tables and the book stacks during regular library hours, with no identifying information recorded.',
            method: 'We tracked where students sat, how they moved, whether they interacted, how long they stayed and when they shifted seats, using field notes and an observational coding chart.',
            outcome: 'Captured authentic behavior, pain points and decision-making patterns that surveys alone could not show.',
            img: 'Observation coding chart' },
          { t: 'method', n: '04', title: 'Empathy mapping',
            approach: 'Synthesized what we heard and saw into what students say, think, do and feel.',
            method: 'Using the four quadrants, we identified pain points (what annoys, confuses or slows students down) and gain points (what they hope for and value).',
            outcome: "A structured view of students' internal and external experience that guided the rest of the research.",
            img: 'Empathy map' },
          { t: 'method', n: '05', title: 'Journey mapping',
            approach: 'Visualized the end-to-end experience of a “Collaborative Learner” archetype who visits hoping to work with peers but often leaves disappointed.',
            method: 'Four stages (space identification, collaboration attempt, adaptation and completion), each with touchpoints, thoughts, experience, pains, gains and objectives.',
            outcome: 'Pinpointed where seating arrangements could better support group work.',
            img: 'Journey map' },
        ],
      },
      {
        id: 'definition',
        title: 'Phase 02 · Definition',
        blocks: [
          { t: 'method', n: '06', title: 'Poke mapping',
            approach: 'A creative modeling method that assigns metaphorical character types to users based on behavior.',
            method: 'We turned each data point into a user card with a memorable tag, then clustered them into four segments: “Vibe Seeker,” “I Want It All,” “Design Library Avoiders” and “Princess and the Pea.”',
            outcome: 'Made user motivations easy to grasp and gave our design direction a shape.',
            img: 'Poke map clusters' },
          { t: 'method', n: '07', title: 'Dynamic selves',
            approach: 'Shows how one student acts differently across different tasks and contexts.',
            method: 'From a pop-up interview transcript, we sorted cards with photos representing the same student in different situations.',
            outcome: 'Revealed the situations behind behavior, using context photos rather than stereotypes.',
            img: 'Dynamic selves cards' },
          { t: 'method', n: '08', title: '5 Whys',
            approach: 'A root-cause method that keeps asking “why” until the real problem appears.',
            method: 'Starting from our research question, we asked “why” four to five times until the root cause was clear.',
            outcome: 'Sharpened our research focus and pointed to future design opportunities.',
            img: '5 Whys chain' },
          { t: 'method', n: '09', title: 'Thematic Archetype Mapping (our own method)',
            approach: 'We designed a new modeling method that clusters user data into behavioral-theme quadrants.',
            method: 'We named archetypes from observed behavior, sorted responses into the quadrant that best fit, compared which archetypes held the most data, and inferred the most prominent behaviors.',
            outcome: 'A repeatable way to see which behaviors dominate the data.',
            img: 'Thematic archetype quadrants' },
          { t: 'method', n: '10', title: 'Epics & user stories',
            approach: 'Turned recurring goals and pain points into epics, then into small user stories.',
            method: 'Two broad epics emerged: “I want a collaborative space to connect with others” and “I want a comfortable environment for learning.”',
            outcome: 'Bridged research insights and concrete design needs.',
            img: 'Epics & user stories' },
        ],
      },
      {
        id: 'recommendations',
        title: 'Recommendations',
        blocks: [
          { t: 'img', label: 'Findings & insights data visualization', ratio: '16/8' },
          { t: 'priority', items: [
            { level: 'High', items: ['Dedicated collaborative areas with multi-sized table setups.', 'Diverse seating, from ergonomic chairs to soft seating, so students stay longer.'] },
            { level: 'Medium', items: ['Movable tables and chairs that are easy to rearrange.', 'Separate collaborative spaces with physical or visual dividers.'] },
            { level: 'Low', items: ['Spatial cues and clear signage to help students find group-work areas.'] },
          ] },
          { t: 'h3', text: 'Limitations' },
          { t: 'cards', items: [
            { title: 'Short timeline', text: 'Methods were completed within a semester, which limited deeper iteration.' },
            { title: 'Observation scope', text: 'Observation windows were short, so some collaborative behavior likely went unseen.' },
            { title: 'Interpretation bias', text: 'Qualitative coding depends on each researcher’s judgment and can vary from coder to coder.' },
          ] },
        ],
      },
    ],
  },
];

export const getProject = (id) => projects.find((p) => p.id === id);
