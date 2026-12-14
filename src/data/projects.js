// All project content. Every case study uses one template (src/pages/CaseStudy.jsx).
// The writing is Tushita's own, from her original case studies.
// Media paths point to files in /public/work/<project>/.
//
// Block types: p, lead, h3, quote, list, cards, table, stats, img, gallery, carousel, video, embed,
// features, flow, method, priority, persona, goals, themes, findingsviz, subprojects, credit

const m = (p) => `work/merlin/${p}`;
const s = (p) => `work/specsight/${p}`;
const b = (p) => `work/silent-wings/${p}`;
const l = (p) => `work/design-library/${p}`;
import { a11yProjects } from './a11y';

const A11Y_NAV = { 'a11y-audit': 'Website audit', 'a11y-dataviz': 'Tree map', 'a11y-chowka': 'Chowka Bara' };

export const projects = [
  /* ──────────────────────────── SPECSIGHT ──────────────────────────── */
  {
    id: 'specsight',
    title: 'SpecSight',
    hook: 'The AI says it’s done. Is it?',
    summary:
      'A VS Code companion I researched, designed and prototyped on my own. It checks AI-written code against the task’s specs, shows what broke and why, and hands the evidence to peer review.',
    thumb: s('thumb.webp'),
    cover: s('shot-intro.webp'),
    type: 'AI · Developer tools',
    year: '2026',
    color: 'plum',
    cardTags: ['AI', 'Developer tools', 'Solo project'],
    // The full interactive SpecSight case study lives at /specsight/ (public/specsight), themed to match.
    external: 'specsight/',
    links: [
      { label: 'Open the interactive case study', href: 'https://specsightresearch.netlify.app/' },
      { label: 'Try the prototype', href: 'https://specsightresearch.netlify.app/demo.html' },
    ],
    meta: {
      Role: 'Solo: research, design, prototyping',
      Course: 'GD 503 Design Studio',
      Timeline: 'Fall 2026',
      Research: '7 interviews, 3 roles',
      Tools: 'Figma, FigJam, HTML/CSS/JS',
    },
    glance: {
      Problem: 'Developers already check AI-generated code against a task’s acceptance criteria, but how sure they feel depends on how well the story was written. Misses show up at peer review, and the rework starts over.',
      'What I did': 'Seven interviews across engineering, QA and product, thematic analysis, five maps, two rounds of wireframes with usability testing, and a working prototype in code.',
      Outcome: 'A companion that verifies the AI’s work spec by spec before review. Testing cut the flow from 28 screens to 17, and the evidence summary was testers’ favourite part.',
    },
    sections: [
      {
        id: 'problem', title: 'The code looks right. Is it right?', nav: 'Problem',
        blocks: [
          { t: 'p', text: 'AI agents write a lot of code now, and developers are expected to check it before anyone else sees it. They do, carefully. But how confident they feel depends on things they don’t control: how clearly the story was written, how much context the AI had, and how much of their testing they can actually show afterwards.' },
          { t: 'quote', label: 'How might we', text: 'How might I help developers confidently verify that AI-generated code meets the acceptance criteria of their task before sending it for peer review?' },
        ],
      },
      {
        id: 'listen', title: 'Listen, then find the patterns', nav: 'Research',
        blocks: [
          { t: 'stats', items: [['7', 'interviews'], ['3', 'roles'], ['8', 'themes'], ['5', 'maps']] },
          { t: 'p', text: 'I talked to the people who write, review and plan AI-assisted code: four engineers, a QA tester and product owners. I coded every interview, clustered the codes into eight themes, and mapped who and what surrounds the developer.' },
          { t: 'gallery', cols: 2, items: [
            { src: s('stakeholder.webp'), caption: 'Stakeholder map' },
            { src: s('ecosystem.webp'), caption: 'Ecosystem map' },
          ] },
        ],
      },
      {
        id: 'narrow', title: 'Narrowing it to one moment', nav: 'Focus',
        blocks: [
          { t: 'p', text: 'The journey map showed where things break: the minute the agent says “done” and the developer has to decide whether to trust it. That became the one moment SpecSight would own.' },
          { t: 'img', src: s('journey.webp'), caption: 'The verify-before-review developer’s journey, with the moment SpecSight steps in.' },
        ],
      },
      {
        id: 'iterate', title: 'From sketch to screen, twice', nav: 'Iterate',
        blocks: [
          { t: 'p', text: 'Three participants worked through the first prototype, and my instructor reviewed it. Their notes added up to 34 problems, most of them about the flow as a whole. People got lost in the steps.' },
          { t: 'stats', items: [['34', 'problems noted'], ['28 → 17', 'screens'], ['1', 'click to verify']] },
          { t: 'list', items: [
            'Checks now run in the background. One click on Verify runs every test.',
            'Setup screens are gone. The terms overlay and related-tickets screen were cut.',
            'Results, fixes and clarifications now live in one place.',
          ] },
          { t: 'img', src: s('usability.webp'), caption: 'Usability findings, grouped by theme.' },
        ],
      },
      {
        id: 'eye', title: 'Why an eye?', nav: 'The eye',
        blocks: [
          { t: 'p', text: 'Developers told me they want the AI to show its evidence before they approve anything. So SpecSight’s mark is an eye that looks at each spec, tests it, and reports what it sees. Each spec owns a slice of the iris, so you can read progress without reading a word.' },
          { t: 'gallery', cols: 3, items: [
            { src: s('evo-sketch.webp'), caption: 'The first sketch' },
            { src: s('evo-lens.webp'), caption: '3 of 5 verified' },
            { src: s('evo-verified.webp'), caption: 'All five pass' },
          ] },
          { t: 'p', text: 'Testers noticed colours being reused for different things, so I fixed it: one colour, one meaning, everywhere. Green passed, coral broke, amber needs you.' },
        ],
      },
      {
        id: 'features', title: 'What SpecSight does', nav: 'Features',
        blocks: [
          { t: 'features', items: [
            { title: 'Verify in one click', video: s('verify.mp4'), text: 'When the agent says it’s done, SpecSight offers to check its work against the task’s specs. One click reads them, opens the lens and starts testing.' },
            { title: 'Clarify a vague spec', video: s('clarify.mp4'), text: 'If a spec is ambiguous, SpecSight shows what it found. You add the missing context and only that spec re-tests.' },
            { title: 'See exactly what broke', video: s('recording.mp4'), text: 'Every test is recorded in a sandboxed copy of the app. Step through a failing test to see the moment it went wrong.' },
            { title: 'Fix, with the reason', video: s('fix.mp4'), text: 'Suggested fixes say which specs they close and why. Send one to the agent and the broken specs re-test on their own.' },
            { title: 'The full map', video: s('fullmap.mp4'), text: 'Zoom out to every spec and test in one view, then jump straight to the code.' },
            { title: 'Your own test case', video: s('mine.mp4'), text: 'Write a case in plain words. SpecSight runs it like the others and can add it to the task’s tests.' },
            { title: 'Proof Capsule', video: s('summary.mp4'), text: 'A summary of every spec, test and fix, including what wasn’t tested, attached to the pull request for review.' },
          ] },
        ],
      },
      {
        id: 'next', title: 'What comes next', nav: 'Next',
        blocks: [
          { t: 'cards', items: [
            { title: 'Test with working engineers', text: 'On their own sprint tickets, with their own agents and codebases.' },
            { title: 'Design the reviewer’s side', text: 'Reviewers asked how code was tested. A reviewer view of the Proof Capsule would answer that inside the pull request.' },
            { title: 'Two tasks at once', text: 'Check two related tickets in one run and flag when fixing one breaks the other.' },
          ] },
        ],
      },
    ],
  },

  /* ───────────────────────────── MERLIN ───────────────────────────── */
  {
    id: 'merlin',
    title: 'Merlin',
    caseTitle: 'Designing Merlin',
    subtitle: 'An AI-Assisted Workspace for Tiered Intelligence Reporting',
    tags: ['Studio Project', 'Enterprise UX', 'Human-AI Collaboration'],
    hook: 'One report. Many readers. No room for drift.',
    summary:
      'With the Laboratory for Analytic Sciences, our team of three designed an AI-assisted workspace that helps intelligence analysts release one report across security tiers, without losing what it means.',
    thumb: m('thumb.webp'),
    cover: m('cover.webp'),
    type: 'AI · Enterprise UX',
    year: '2026',
    color: 'navy',
    cardTags: ['AI', 'Enterprise UX', 'with LAS'],
    meta: {
      Role: 'UX Research • UX Design • UI Design',
      Team: '3 Designers',
      Duration: 'February 2026 – April 2026',
      Partner: 'Laboratory for Analytic Sciences (LAS)',
      Course: 'MGXD Design Studio II',
      Tools: 'Figma, FigJam, After Effects, Illustrator, NotebookLM',
    },
    sections: [
      {
        id: 'overview', title: 'Overview', nav: 'Overview',
        blocks: [
          { t: 'p', text: 'Intelligence analysts work in environments where every reporting decision has operational consequences. A single report may need to be rewritten multiple times for different audiences, each with its own security clearance, mission requirements, and level of technical detail. This process, known as tiered reporting, requires analysts to preserve analytical intent while ensuring that sensitive information is appropriately sanitized before dissemination.' },
          { t: 'p', text: 'Our studio partnered with the Laboratory for Analytic Sciences (LAS) to explore how AI could support this highly collaborative workflow without replacing human judgement.' },
          { t: 'p', text: 'Working in a team of three, we focused on the perspective of Aisha, a Senior Report Releaser responsible for making final dissemination decisions. Through extensive workflow analysis, interviews with intelligence analysts, iterative prototyping, and multiple rounds of expert feedback, we designed Merlin.' },
        ],
      },
      {
        id: 'challenge', title: 'The Challenge', nav: 'Challenge',
        blocks: [
          { t: 'quote', label: 'Research question', text: 'How might the design of an interface automate the tiered reporting process, so that reporters might more efficiently and knowledgeably team with AI to sanitize and deliver sensitive information across appropriate tiers?' },
          { t: 'h3', text: 'Problem Space' },
          { t: 'p', text: 'Instead of redesigning the reporting workflow itself, our challenge was to design an interface that strengthened collaboration between analysts and AI while supporting three critical needs.' },
        ],
      },
      {
        id: 'persona', title: 'User Persona', nav: 'Persona',
        blocks: [
          { t: 'persona', name: 'Meet Aisha – Senior Report Releaser', text: 'Drawing on eight years of intelligence experience including three as a releaser, Aisha makes final determinations on report dissemination, ensuring proper classification and setting appropriate distribution channels. She excels under pressure while balancing security concerns against customer information needs.' },
        ],
      },
      {
        id: 'interviews', title: 'Interview Insights', nav: 'Interviews',
        blocks: [
          { t: 'p', text: 'We conducted an interview with the reporter analysts, with three goals:' },
          { t: 'goals', items: [
            'Understand the responsibilities of a Senior Report Releaser.',
            'Identify workflow bottlenecks and repetitive tasks.',
            'Explore how AI could support, rather than replace, analyst decision-making.',
          ] },
          { t: 'insights', rows: [
            ['Accuracy takes priority over speed', 'Analysts consistently emphasized that they would rather delay a report than release information they could not fully trust.'],
            ['Revision tracking is highly manual', 'Comparing report versions often requires rereading entire documents to identify changes.'],
            ['Policy knowledge is largely experience-based', 'Many release decisions depend on institutional memory rather than centralized guidance.'],
            ['Coordination extends beyond the reporting tool', 'External approvals and communication frequently happen through email and phone calls, making progress difficult to track.'],
            ['Analysts need foresight, not just notifications', 'Understanding what work is approaching their queue helps them plan and prioritize more effectively.'],
          ] },
        ],
      },
      {
        id: 'mapping', title: 'Mapping Aisha’s Workflow', nav: 'Journey',
        blocks: [
          { t: 'p', text: 'Before designing any interface concepts, we mapped her responsibilities throughout the reporting lifecycle to understand where she gathered information, where decisions were made, and where uncertainty entered the process.' },
          { t: 'p', text: 'The journey map helped us identify recurring pain points, emotional highs and lows, coordination challenges, and opportunities for AI-assisted support throughout Aisha’s workflow.' },
          { t: 'journey', caption: 'Aisha’s user journey map' },
          { t: 'h3', text: 'Key Pain Points Considered' },
          { t: 'cards', items: [
            { title: 'Lacks Personalized Workspace', text: 'Despite seeing team-wide workflows, senior releasers can’t efficiently prioritize tasks or customize report review queues.' },
            { title: 'Analytical Drift Risk', text: 'As intelligence is sanitized across tiers, senior releasers risk introducing subtle shifts in meaning that can affect downstream interpretation.' },
            { title: 'Revision Visibility Gap', text: 'Revised reports lack edit tracking, so senior reporters must often re-read full reports just to identify what has been changed or removed.' },
          ] },
        ],
      },
      {
        id: 'exploring', title: 'Exploring Ideas', nav: 'Ideas',
        blocks: [
          { t: 'p', text: 'Here, we began exploring multiple interface concepts through rapid sketching. Rather than committing to a single solution, each team member independently generated concepts.' },
          { t: 'h3', text: 'Designing Through Critique' },
          { t: 'p', text: 'Through classroom critiques and discussions with our instructor, we refined these ideas into clearer interaction patterns before translating them into mid-fidelity screens.' },
          { t: 'sketches' },
        ],
      },
      {
        id: 'refining', title: 'Refining the Workflow', nav: 'Workflow',
        blocks: [
          { t: 'p', text: 'As our understanding of Aisha’s responsibilities evolved, we realized that her work extended across three distinct but interconnected activities. Rather than designing one large interface, we reorganized the workflow into focused segments that reflected how she actually approached report dissemination.' },
          { t: 'flow', items: ['Customer Management', 'Aisha’s understanding of the Report', 'Team’s understanding of Aisha’s Feedback'] },
          { t: 'segments', photo: m('wf-notes.webp'), photoCaption: 'The first version on sticky notes', groups: [
            { name: 'Management', segments: [
              { name: 'Customer Management', steps: [
                { text: 'Aisha reorganizes workflow for new reports and changing priorities' },
                { ai: true, text: 'AI helps Aisha manage report prioritization of her own workflow, in regards to urgency and organizational/customer needs.' },
                { text: 'Aisha sends info for external coordination and monitors for valid responses' },
                { ai: true, text: 'AI prepares and monitors communication in regards to external coordination requirements' },
              ] },
            ] },
            { name: 'Checks Report', segments: [
              { name: 'Aisha’s Understanding of Report', steps: [
                { text: 'Aisha reads report and checks analytical judgement, coherence, and consistency of report tiers and target knowledge' },
                { ai: true, text: 'Using AI to compare and cross-check analytical intent changes across tiers.' },
                { ai: true, text: 'Teaming up with AI to scan through and review classification accuracy.' },
              ] },
              { name: 'Team’s understanding of Aisha’s feedback', steps: [
                { text: 'Aisha creates annotations of questions and feedback regarding report content and intent.' },
                { ai: true, text: 'AI pulls out in depth version/tier changes for checking and verification.' },
                { text: 'Aisha confirms customers and disseminates' },
                { ai: true, text: 'AI generates “Task Completed check list” for Aisha. (Like a final heads up on “Report Ready for Release”)' },
              ] },
            ] },
          ] },
          { t: 'img', src: m('workshop.webp'), caption: 'Working through the workflow together' },
        ],
      },
      {
        id: 'experts', title: 'Bringing Ideas Back to the Experts', nav: 'Stakeholders',
        blocks: [
          { t: 'p', text: 'Rather than treating our first prototypes as finished solutions, we presented them to intelligence analysts for another round of evaluation. This session allowed us to validate whether our concepts aligned with real reporting practices and identify areas that required further refinement.' },
          { t: 'p', text: 'One of the strongest themes from this feedback was the importance of reducing visual complexity. Analysts explained that their work already involved extensive reading and careful attention to detail, so any interface that introduced unnecessary visual noise would increase rather than reduce cognitive effort.' },
          { t: 'p', text: 'These conversations significantly influenced the next iteration of Merlin, leading us to simplify layouts, clarify hierarchy, and rethink how AI assistance should be introduced throughout the workflow.' },
        ],
      },
      {
        id: 'introducing', title: 'Introducing Merlin', nav: 'Solution',
        blocks: [
          { t: 'lead', text: 'Aligned Intelligence, Trusted Dissemination.' },
          { t: 'p', text: 'Merlin is a digital platform that helps intelligence reporters manage the controlled review and dissemination of tiered reports. It surfaces analytical drift, contextual insights, and customer impact across multiple tiers. It supports streamlined tier comparison through a highlighting and querying interaction, alongside full report dependency mapping and AI task suggestions.' },
        ],
      },
      {
        id: 'design-system', title: 'Design System', nav: 'System',
        blocks: [
          { t: 'p', text: 'Since analysts spend long periods reading, reviewing, and comparing intelligence reports, the interface needed to remain visually calm while supporting large amounts of complex information.' },
          { t: 'p', text: 'We developed a lightweight design system that emphasized readability, hierarchy, consistency, and accessibility. Every component—from typography and spacing to status indicators and color usage—was intentionally designed to reduce cognitive effort and help analysts focus on decision-making rather than interface navigation.' },
        ],
      },
      {
        id: 'final-workflow', title: 'Designing the Final Workflow', nav: 'Final flow',
        blocks: [
          { t: 'p', text: 'Throughout the design process, two interaction models consistently emerged during concept exploration. One emphasized a familiar document-based reporting workspace, while the other introduced a node-based visualization that exposed relationships between reports, decisions, and workflow dependencies.' },
          { t: 'p', text: 'Rather than choosing one over the other, we combined the strengths of both approaches.' },
          { t: 'p', text: 'The final interface allows analysts to comfortably work within a traditional report editor while seamlessly switching to a node-based view whenever they need additional context, traceability, or visibility into report relationships.' },
        ],
      },
      {
        id: 'scenario', title: 'Final Scenario Video', nav: 'Video',
        blocks: [
          { t: 'p', text: 'In this scenario, Aisha, a senior report releaser, uses an AI-augmented workspace to manage and disseminate intelligence ahead of the peace talks between Behrainabad and Zendia. The system surfaces relevant reports, flags policy and alignment issues, and supports her in comparing tiered narratives. With AI assistance, she resolves framing conflicts and ensures intelligence is accurate, compliant, and delivered to the right customers.' },
          { t: 'embed', src: 'https://drive.google.com/file/d/1yyUjp0x5rsI3npByHh5uFrBGNIkM1Qhg/preview', href: 'https://drive.google.com/file/d/1yyUjp0x5rsI3npByHh5uFrBGNIkM1Qhg/view', poster: m('cover.webp'), title: 'Final Scenario Video' },
        ],
      },
      {
        id: 'features', title: 'Features', nav: 'Features',
        blocks: [
          { t: 'features', items: [
            { title: 'Node-Based Traceability', video: m('node.mp4'), text: 'Aisha can view a full node map of each report, showing its history of revisions and external decisions across tiers. The nodes also connect related reports and preserve AI-human interactions, giving Aisha full transparency into how decisions and edits were made.' },
            { title: 'Customer Group Management', video: m('customer.mp4'), text: 'Aisha can review, approve, or edit based on customer distribution groups directly within the report view. She can approve expansion requests instantly or route them to a senior authority, ensuring flexible yet policy-compliant dissemination control.' },
            { title: 'Cross-Tier Highlight Synchronization', video: m('highlight.mp4'), text: 'When Aisha highlights content in one tier, the system automatically reflects corresponding changes across all opened tiers. She can also query the AI to compare relevant sections, and add annotations that route back to other analysts.' },
            { title: 'Multi-tier Viewing', video: m('multi.mp4'), text: 'While reviewing a report, Aisha is able to pull up to five tiers beside each other to run comparisons with the AI.' },
            { title: 'Release Checklist', video: m('checklist.mp4'), text: 'Before releasing a report, Aisha gets a consolidated checklist of all completed requirements. It highlights key confirmations like classification, source protection, and tier approvals in one place for quick validation. This checklist is also accessible anytime through the expanded report view to support ongoing release readiness.' },
          ] },
        ],
      },
      {
        id: 'impact', title: 'Impact', nav: 'Impact',
        blocks: [
          { t: 'cards', items: [
            { title: 'Improved Transparency', text: 'Visualizes report evolution, AI recommendations, and workflow dependencies.' },
            { title: 'Reduced Cognitive Load', text: 'Minimizes repetitive comparisons and manual tracking across report tiers.' },
            { title: 'Greater Analyst Confidence', text: 'Supports informed, policy-aware decisions while maintaining human oversight.' },
          ] },
          { t: 'credit', text: 'A project completed in collaboration with the Laboratory for Analytic Sciences (LAS) as part of the MGXD Design Studio.' },
        ],
      },
      {
        id: 'day', title: 'Presentation Images', nav: 'Images',
        blocks: [
          { t: 'photos', items: [
            { src: m('day/presentation.webp'), alt: 'Sean Ren, Mia Biehler and Tushita Kaul holding certificates in front of the Merlin title slide' },
            { src: m('day/poster.webp'), alt: 'Tushita standing beside the Merlin poster' },
          ] },
        ],
      },
    ],
  },

  /* ──────────────────────────── SILENT WINGS ──────────────────────────── */
  {
    id: 'silent-wings',
    title: 'Reviving the Silent Wings',
    subtitle: 'Transforming Preserved Butterfly Specimens into an Immersive Conservation Experience',
    tags: ['Studio Project', 'Immersive Experience Design', 'Interactive Museum Experience'],
    hook: 'Designing the interactive UI and experience for a butterfly conservatory.',
    cardLine: 'Designing the {interactive UI and experience} for a butterfly conservatory.',
    summary:
      'For the Museum of Life and Science in Durham, we turned preserved butterfly specimens into an immersive conservation experience, with projection, motion and gesture tracking. I led the interface design.',
    thumb: b('thumb.webp'),
    cover: b('cover.webp'),
    heroKiosks: [b('kiosk/story-2.webp'), b('kiosk/home-1.webp'), b('kiosk/slide-p2.webp')],
    heroProjection: b('wall.mp4'),
    type: 'Immersive · Spatial',
    year: '2025',
    color: 'teal',
    cardTags: ['Immersive', 'Spatial', 'Museum'],
    meta: {
      Role: 'Research • UI Design • 3D Design',
      Team: '2 Designers',
      Duration: 'September 2025 – December 2025',
      Partner: 'Museum of Life and Science, Durham',
      Course: 'MGXD Design Studio I',
      Tools: 'Figma, After Effects, Spline',
    },
    sections: [
      {
        id: 'overview', title: 'Overview', nav: 'Overview',
        blocks: [
          { t: 'p', text: 'Museums are filled with remarkable stories, yet many exhibits still rely on static displays and information panels that visitors often glance at for only a few moments. During a visit to the Durham Museum of Life & Science Butterfly Conservatory, we observed visitors pausing briefly at preserved butterfly specimens before continuing toward the conservatory itself. Although children frequently pointed at the butterflies and asked questions, the interaction rarely extended beyond reading a small information label. This observation inspired us to rethink the transition space leading into the conservatory.' },
          { t: 'p', text: 'The final idea is an immersive spatial experience that combines projection mapping, gesture interaction, motion tracking, and interactive digital interfaces to transform passive observation into active exploration.' },
        ],
      },
      {
        id: 'challenge', title: 'The Challenge', nav: 'Challenge',
        blocks: [
          { t: 'p', text: 'Our challenge was not to redesign the conservatory itself, but to transform this overlooked transition space into an experience that would spark curiosity before visitors entered the living butterfly habitat.' },
          { t: 'carousel', items: [1, 2, 3, 4, 5, 6, 7].map((i) => ({ src: b(`space-${i}.webp`) })), caption: '“The entrance corridor contained preserved butterfly specimens displayed inside glass cases with static information labels.”' },
        ],
      },
      {
        id: 'question', title: 'Question Pondered!', nav: 'Question',
        blocks: [
          { t: 'quote', label: 'How might we', text: 'How might we transform preserved butterfly specimens into an interactive experience that inspires curiosity while encouraging visitors to understand the importance of butterfly conservation?' },
        ],
      },
      {
        id: 'research', title: 'Research & Inspiration', nav: 'Inspiration',
        blocks: [
          { t: 'p', text: 'We independently collected references before combining our ideas into a shared design direction.' },
          { t: 'carousel', wide: true, items: [1, 2, 3, 4].map((i) => ({ src: b(`mood-${i}.webp`), caption: `Moodboard ${i}` })) },
        ],
      },
      {
        id: 'space', title: 'Understanding the Space', nav: 'Space',
        blocks: [
          { t: 'h3', text: 'Why this space?' },
          { t: 'p', text: 'We focused on the entrance corridor because it naturally functions as a transition between the outside world and the living habitat.' },
          { t: 'p', text: 'During our observations, we identified several opportunities that could enrich the visitor experience.' },
          { t: 'list', ordered: true, items: [
            'Bringing preserved butterfly specimens to life through digital augmentation.',
            'Transforming static information panels into interactive learning experiences.',
            'Activating the unused wall through large-scale projection mapping.',
            'Extending interaction onto the floor using motion-responsive projections that encourage exploration beyond the displays themselves.',
          ] },
        ],
      },
      {
        id: 'vision', title: 'Design Vision', nav: 'Storyboard',
        blocks: [
          { t: 'p', text: 'Here is a storyboard of sketches showing how our interactive concept will unfold and look in practice:' },
          { t: 'film', id: 'sw-story', label: 'storyboard scenes', frames: [1, 2, 3, 4, 5, 6].map((i) => ({ src: b(`story-${i}.webp`), ar: 1200 / 948, paper: true, kicker: 'Storyboard', title: `Scene 0${i}`, alt: `Storyboard sketch, scene ${i}` })) },
        ],
      },
      {
        id: 'interface', title: 'Designing the Interface', nav: 'Solution',
        blocks: [
          { t: 'p', text: 'I led the design of the interactive interface that accompanies each preserved butterfly specimen. My goal was to create an interface that felt immersive and futuristic without distracting from the specimen itself.' },
          { t: 'p', text: 'After exploring visual references from museums, science exhibits, and futuristic interfaces, I developed a visual language that balanced scientific information with engaging interactions. The interface uses subtle motion, layered information, and clear navigation to encourage exploration while maintaining focus on the butterfly.' },
          { t: 'p', text: 'Rather than overwhelming visitors with lengthy descriptions, information is revealed gradually through interaction, allowing visitors to explore topics that interest them at their own pace.' },
          { t: 'exhibit', items: [{ src: b('kiosk/home-1.webp'), group: 'Home', label: 'The Monarch on its specimen screen' }, { src: b('kiosk/home-2.webp'), group: 'Home', label: 'Zoomed in on the wing' }, { src: b('kiosk/story-0.webp'), group: 'Stories of Fragility', label: 'Where the stories begin' }, { src: b('kiosk/story-1.webp'), group: 'Stories of Fragility', label: 'Migration' }, { src: b('kiosk/story-2.webp'), group: 'Stories of Fragility', label: 'The journey of fragile wings' }, { src: b('kiosk/story-3.webp'), group: 'Stories of Fragility', label: 'Why the wings matter' }, { src: b('kiosk/slide-0.webp'), group: 'Magic Sliders', label: 'A healthy wing' }, { src: b('kiosk/slide-p2.webp'), group: 'Magic Sliders', label: 'Predation damage' }, { src: b('kiosk/slide-e2.webp'), group: 'Magic Sliders', label: 'Environmental fading' }, { src: b('kiosk/slide-m2.webp'), group: 'Magic Sliders', label: 'Moisture damage' }, { src: b('kiosk/slide-c2.webp'), group: 'Magic Sliders', label: 'Chemical damage' }] },
        ],
      },
      {
        id: 'beyond', title: 'Beyond the Screen', nav: 'Experience',
        blocks: [
          { t: 'features', items: [
            { title: 'Projection Mapping', full: true, side: 'bottom', fit: 'contain', blend: true, video: b('wall.mp4'), text: 'Projection mapping transforms the walls into an ambient visual landscape, extending the experience beyond the digital interface and surrounding visitors with subtle butterfly movement and atmospheric visuals.' },
            { title: 'Motion Tracking', kicker: 'Standing still', full: true, side: 'left', fit: 'contain', blend: true, video: b('leg1.mp4'), text: 'To encourage visitors to slow down and spend more time exploring, we designed an ambient motion-tracking interaction that responds to prolonged engagement.', more: 'When a visitor remains in one place while interacting with the exhibit, a gentle projection of butterflies gradually forms a circle around their feet.' },
            { title: 'Motion Tracking', kicker: 'Walking again', full: true, side: 'right', shift: '-10%', zoom: 1.2, blend: true, video: b('leg2.mp4'), text: 'To encourage visitors to slow down and spend more time exploring, we designed an ambient motion-tracking interaction that responds to prolonged engagement.', more: 'As soon as they begin walking again, the butterflies disperse and continue flying through the corridor.' },
            { title: 'Gesture Tracking', full: true, side: 'left', shift: '16%', blend: true, video: b('touch.mp4'), text: 'Gesture-based interaction through pointing towards a butterfly triggers projection mapping that causes the selected butterfly specimen to softly glow and gently flap its wings, symbolically bringing the preserved specimen back to life.' },
          ] },
        ],
      },
      {
        id: 'model', title: 'Bringing the Space to Life', nav: '3D model',
        blocks: [
          { t: 'features', items: [{ video: b('model-walkthrough.mp4'), title: 'Corridor 3D Model' }] },
          { t: 'film', label: '3D model views', frames: [1, 2, 3, 4, 5].map((i) => ({ src: b(`model-${i}.webp`), ar: [1.534, 1.528, 3.162, 1.378, 1.597][i - 1], alt: `3D model of the corridor, view ${i}` })) },
        ],
      },
      {
        id: 'prototype', title: 'Prototype of Screens', nav: 'Prototype',
        blocks: [
          { t: 'features', items: [{ portrait: true, video: b('prototype-screens.mp4'), text: 'As the butterfly responds to the visitor’s pointing gesture, the adjacent interactive display activates, presenting species-specific information and conservation stories through an immersive digital interface.' }] },
        ],
      },
      {
        id: 'alternative', title: 'Exploring an Alternative Narrative Experience', nav: 'Alternative',
        blocks: [
          { t: 'p', text: 'Before arriving at the final ambient projection, I explored a more narrative-driven concept for the corridor. Rather than using the opposite wall as a decorative projection surface, I envisioned it as an evolving ecosystem that slowly awakened as visitors walked through the space.' },
          { t: 'p', text: 'The animation would begin with subtle glowing trails weaving through the corridor before gradually revealing butterflies, illuminated flowers, and vibrant foliage. As the experience unfolded, visitors would witness symbolic moments in the butterfly’s lifecycle—from a glowing chrysalis emerging among the branches to butterflies taking flight and filling the surrounding environment.' },
          { t: 'video', src: b('alt.mp4') },
          { t: 'h3', text: 'Why We Refined the Direction' },
          { t: 'p', text: 'During critiques and design discussions, we evaluated how this cinematic storytelling would fit within the museum environment. While the narrative projection created a memorable visual experience, we recognized that it could compete with the interactive specimen displays and shift visitors’ attention away from the preserved butterflies themselves.' },
          { t: 'p', text: 'We therefore refined the final concept into a calmer ambient projection that complemented the interactive displays rather than leading the entire experience.' },
          { t: 'video', src: b('new.mp4') },
          { t: 'credit', text: 'A project designed in collaboration with the Durham Museum of Life & Science, exploring speculative and immersive digital space models for a butterfly conservatory.' },
        ],
      },
    ],
  },

  /* ───────────────────────────── LIBRARY ───────────────────────────── */
  {
    id: 'design-library',
    title: 'Design Library Research',
    caseTitle: 'NC State Design Library Research',
    subtitle: 'Understanding Student Collaboration: An Analysis of Seating, Space and Study Behavior',
    tags: ['Academic Project', 'UX Research', 'Spatial Behavior Analysis'],
    hook: 'Researching on improving the design library for student study sessions and group engagement.',
    cardLine: 'Researching on improving the design library for {student study sessions and group engagement}.',
    summary:
      'A ten-method research study for NC State’s Design Library on seating, space and group work, ending in prioritised recommendations, plus a modelling method I invented along the way.',
    thumb: l('thumb.webp'),
    cover: l('cover.webp'),
    type: 'UX research',
    year: '2025',
    color: 'violet',
    cardTags: ['UX research', '10 methods'],
    meta: {
      Role: 'UX Research',
      Team: '4 Designers',
      Duration: 'August 2025 – November 2025',
      Partner: 'NC State Design Library',
      Course: 'Design Research Methods',
      Tools: 'Figma, FigJam, Google Sheets',
    },
    sections: [
      {
        id: 'summary', title: 'Executive Summary', nav: 'Summary',
        blocks: [
          { t: 'h3', text: 'Research Purpose' },
          { t: 'p', text: 'To investigate how the study lounge in the NC State Design Library can support students who need flexible, comfortable and collaborative seating options for group work.' },
          { t: 'h3', text: 'Key Findings' },
          { t: 'list', ordered: true, items: [
            'The current library layout does not support flexible seating options for works involving collaboration.',
            'The central space is underutilized and gives a “Fishbowl effect”, hence creating a confusion and discouraging group use.',
            'Student responses repeatedly reported a lack of seating options during peak hours.',
            'Poor layout flow of the library undermines students’ willingness to use the space.',
            'Active need for a balance between quiet individual spaces and group-work areas.',
            'The comfort and ergonomics of the seating options currently present are insufficient. Couches are “too low”, chairs are “uncomfortable” and the lounge lacks long session support.',
          ] },
          { t: 'h3', text: 'Actionable Recommendations' },
          { t: 'cards', numbered: true, items: [
            { title: 'Redesign Study Lounge', text: 'Create distinct, multi-use zones tailored for group-work and quiet individual work.' },
            { title: 'Modular & Movable Furniture', text: 'Introduce flexible furniture to easily adapt to varying student group sizes and tasks.' },
            { title: 'Enhanced Spatial Cues', text: 'Improve library signage and layouts so students can easily find hidden or private seating areas.' },
            { title: 'Ergonomics & Seating Variety', text: 'Incorporate a wider variety of furniture types to optimize physical comfort during long work sessions.' },
          ] },
        ],
      },
      {
        id: 'introduction', title: 'Introduction', nav: 'Context',
        blocks: [
          { t: 'h3', text: 'Project Context' },
          { t: 'p', text: 'This project was conducted in collaboration with the NC State Design Library. The library is a central study space for design students but currently experiences uneven crowd flow and low engagement. The library committee collected student responses through online surveys and pop-up interviews to seek insights into what changes can be made in the space. The project focuses on analyzing the student feedback in detail and identifying opportunities to enhance the Design Library experience for students.' },
          { t: 'h3', text: 'Target Users' },
          { t: 'p', text: 'Undergraduate design students, who want to use the library space for collaboration and group-work.' },
          { t: 'h3', text: 'Motivation' },
          { t: 'p', text: 'Students reported difficulty and confusion in finding out spaces for collaboration and planned group-work. This study aims to uncover the obstacles in spatial needs and productivity of students.' },
          { t: 'quote', label: 'Problem Statement', text: 'The current seating arrangements in the Design Library do not effectively support undergraduate students who wish to engage in flexible, planned group work. Students face challenges in finding appropriate collaborative spaces, which limits opportunities for connection and knowledge exchange. There is a need to identify the barriers within the existing layout and social dynamics, and to determine how seating configurations can be redesigned to better facilitate connection-driven collaboration.' },
          { t: 'h3', text: 'Objectives' },
          { t: 'list', ordered: true, items: [
            'Identifying students’ needs related to collaborative study environments.',
            'Analysis of the existing survey data through open coding and thematic analysis.',
            'To get a deeper understanding of the user groups involved through different user modeling techniques.',
            'To provide design-driven recommendation insights that enhance student engagement, collaboration and comfort.',
          ] },
        ],
      },
      {
        id: 'discovery', title: 'Phase 01: Discovery', nav: 'Discovery',
        blocks: [
          { t: 'lead', text: 'Research foundation and early findings: how I analyzed the survey responses and derived themes and user behavior.' },
          { t: 'method', n: 1, title: 'Open Coding & Affinity Clustering',
            approach: 'This involved a qualitative analysis of the student survey responses provided by the Design Library Committee. The main emphasis was on discovering similar patterns and themes in the responses through Open Coding and Affinity Clustering.',
            method: [
              { k: 'Round 1 · Group-wise Coding', v: 'Each group was assigned a particular set of questions to analyze from the survey. The responses were broken down and grouped into clusters with relatable labels for each. The clusters under my group included “Seating”, “Spaces”, “Collaborative area/Group Work”, “Layout” etc.' },
              { k: 'Round 2 · Whole-class Coding', v: 'This involved a collaborative thematic synthesis of the whole survey data. All the groups had to merge their respective themes and coding insights and create meta-themes and core-themes based on previous round output. Based on this analysis, 3 Meta-Themes and 6 Core-Themes were made.' },
            ],
            outcome: 'Looking into the outputs from each round, “Space” held the highest number of responses, especially regarding limitations in seating and collaboration areas. This gave a clear direction and topic to formulate my final research question.',
            limits: [
              'Vague survey responses may be coded differently based on individual’s perception and assumption.',
              'Few survey questions had weak insights as they were charts.',
              'There can be a chance of missed codes or merging of ideas as this is a manual and repetitive process.',
            ],
            imgs: [l('method-1.webp'), l('method-2.webp')] },
          { t: 'themes', items: [
            { name: 'Learning Resources', core: ['Tools', 'Library Collections', 'Academic Support'] },
            { name: 'Learning Environment', core: ['Space', 'Accessibility'] },
            { name: 'Wellbeing & Amenities', core: ['Refreshment'] },
          ] },
          { t: 'quote', label: 'Research Question', text: 'How can the study lounge, through flexible and varied seating arrangements, support undergraduate students in finding a space for planned group work, thereby fostering connection that promotes the exchange of knowledge?' },
          { t: 'method', n: 2, title: 'Thematic Analysis',
            approach: 'Qualitative & Quantitative Analysis of each response code.',
            method: [
              'After setting up the final research question, I organized all the coded phrases in a spreadsheet. It included:',
              { list: ['Raw response text', 'Assigned codes', 'Code description', 'Number of snippets', 'Category of the theme'] },
            ],
            outcome: 'Thematic analysis helped me in quantifying the frequency of the data and identifying the strong patterns in it.',
            limits: ['Requires multiple readings and re-coding, especially difficult with large datasets.', 'There is a risk of forcing data to fit known ideas.'],
            imgs: [l('method-3.webp')] },
          { t: 'method', n: 3, title: 'Fly-on-the-Wall Observation',
            approach: 'This observation is a non-intrusive qualitative analysis, where a researcher observes the behavior of the user in the actual environment without interacting with them or influencing their behavior.',
            method: [
              'I followed user’s natural workflow, observing:',
              { list: ['Where they were seated.', 'If there was any interaction with people.', 'How they navigated in the environment.', 'What kind of behavior was more prominent.'] },
              { k: 'Execution Details', v: 'Observations were conducted in various library zones, including study carrels, study tables, and the book stack area, with a focus on identifying patterns of space usage, seating preferences, movements within zones, and levels of interaction among the participants.' },
              'Participants consisted of seven students (student status unknown), observed during regular library hours across two periods on the weekdays — 9/10/25 (Wednesday) and 10/2/25 (Thursday) and no identifying information was recorded to maintain anonymity and privacy.',
              'Data were collected using detailed field notes and an observational coding chart, documenting behaviors such as seating selection, retrieval of resources, seating shifts, for how long they stayed, and whether they had any form of interaction with each other. The observations took place at 2 time periods between 12:00 pm - 12:20 pm and 10:05 am - 10:35 am the other day.',
            ],
            outcome: 'The goal of this method was to capture the authentic behavior and routine of the users and understand their pain points and decision-making patterns.',
            limits: ['There can be cases where I do not quite get why someone behaves a certain way, as I am only observing and not interviewing.', 'Observations are time-bound and can miss certain rare behaviors and edge cases.'],
            imgs: [l('method-4.webp')] },
          { t: 'method', n: 4, title: 'Empathy Mapping',
            approach: 'This is a qualitative UX method used to synthesize what I heard and observed from users into a deeper understanding of their emotions, behaviors, frustrations and expectations. This approach allows me to understand not just what users do but what they feel while doing it and helps in identifying emotional perspective of the user.',
            method: [
              'I followed a structured Empathy mapping method, using the four quadrants:',
              { list: ['Says: Quotes reflecting explicit expressions.', 'Thinks: Inferred thoughts that might remain unsaid.', 'Does: Physical routines and spatial movements.', 'Feels: Emotional responses and frustrations.'] },
              'I identified pain points (what annoys, confuses, or slows the user down) and gain points (what does the user hope for, enjoy, or value most).',
            ],
            outcome: 'This map gave me a structured view of the user’s internal and external experience and guided me for the later processes of the research.',
            limits: ['There can be cases of researcher making assumptions on user’s feelings and thought process. So, this can leave out some edge cases.'],
            imgs: [l('method-5.webp')] },
          { t: 'method', n: 5, title: 'Journey Mapping',
            approach: 'This is a qualitative UX method used to visualize the user’s end-to-end experience across different stages of a task. It gives a deeper understanding into the user’s journey in performing a certain workflow.',
            method: [
              'For analyzing the user’s workflow I first created a User Archetype named “Collaborative Learner”. This represented a collaborative and comfort-seeking undergraduate design student, who regularly visits the Design Library hoping to work with peers but often leaves disappointed by the lack of group-friendly spaces and varied seating.',
              'The journey included 4 different stages:',
              { list: ['Space Identification', 'Collaboration Attempt', 'Adaptation', 'Completion'], ordered: true },
              'For each of these stages, steps were documented, which included the Touchpoints, Thoughts, Experience, Pains and Gains, and Objectives.',
            ],
            outcome: 'This map helped me understand user’s overall experience and workflow and identify opportunities to design seating arrangements that fostered group work.',
            limits: ['User experiences can be non-linear as well, but journey maps often force a structured timeline.', 'The map may not capture the different variations and rare behaviors.'],
            imgs: [l('method-6.webp')] },
        ],
      },
      {
        id: 'definition', title: 'Phase 02: Definition', nav: 'Definition',
        blocks: [
          { t: 'lead', text: 'User modeling methods: analyzing user behavior and core problems through structured modeling methods.' },
          { t: 'method', n: 1, title: 'Poke Mapping',
            approach: 'This is a creative and qualitative user modeling method that assigns metaphorical “Character Types” to users based on their traits, behaviors and interaction patterns. Poke mapping helps you synthesize real user data into actionable user groups.',
            method: [
              'I defined my focus as my research question, i.e., how can flexible and varied seating arrangements help in fostering connection and group work in the library. And then from each of my data points, such as the surveys, interview results and my observations, I created user cards which summarized one distinct use case. Each card was named with a memorable tag, i.e. not a person’s name but something creative and fun.',
              'I grouped the cards into clusters based on emerging patterns (behaviors, goals and pain points) and repeated this process. My clusters included:',
              { chips: ['Vibe Seeker', 'I Want It All', 'Design Library Avoiders', 'Princess and the Pea'] },
              'These clusters became my usable audience segments.',
            ],
            outcome: 'This method helped me easily understand user motivations and highlighted the behavioral archetypes. In a way it inspired me in giving a direction to my design for my research.',
            limits: ['Conventional personas give out more detailed information in comparison to poke mapping, which is mostly about the context.'],
            imgs: [l('method-7.webp')] },
          { t: 'method', n: 2, title: 'Dynamic Selves',
            approach: 'It is a qualitative method that helps you conceptualize how one student might act differently when performing different actions/tasks.',
            method: ['I picked up a transcript from the Pop-up interview and then sorted cards with respective photos that represented the same user under different contexts.'],
            selves: [
              { text: 'Prefers bigger spaces', desc: 'When working in groups, this student seeks large tables that allow spreading out sketches and model parts.' },
              { text: 'Can’t work with distractions', desc: 'For individual focus sessions, the same student retreats to high-walled carrels to block out visual noise.' },
              { text: 'Studies privately', desc: 'Prefers cozy, tucked-away corners for independent review sessions, avoiding the main pathways.' },
            ],
            outcome: 'This helped me in identifying events and situations that support motivation behind someone’s behavior. By adding in photos of the context, it gives out a feeling of the situation without introducing stereotypes about people.',
            limits: ['Can become a little complex if too many selves are identified.'],
            imgs: [l('method-8.webp')] },
          { t: 'method', n: 3, title: '5 Why’s',
            approach: 'It is a qualitative root-cause analysis method used to get to the root of a problem quickly. The main strategy is to drill down by asking “Why” or “What caused the problem” and it goes on depending on the previous “Why”.',
            method: ['I started with my primary research question and repeatedly asked “Why” to understand deeply the solution to a problem. This continued for 4-5 times until the root cause was clear. This analysis of the root cause directly informed my research question formation, analysis sentence and gave me insights for future design opportunities.'],
            outcome: 'The method gave me a clear analysis on my problem and why this problem persisted and helped me frame more focused research moving forward.',
            limits: ['Can unintentionally force a single root cause even if multiple exist.', 'Each problem/Why is highly dependent on the previous one, so it should be formulated clearly.'],
            imgs: [l('method-9.webp')] },
          { t: 'method', n: 4, title: 'Designing a New User Modeling Method: Thematic Archetype Mapping',
            approach: 'This is a qualitative user modeling method that clusters user data based on behavioral themes. Each behavioral theme is divided into a quadrant and the data is sorted into these quadrants accordingly.',
            method: [{ list: [
              'I created and named user group archetypes based on user behavior.',
              'Then I sorted the behaviors/responses into the quadrant that best represents them.',
              'I analyzed each quadrant to understand which user group archetype has the most/least content and chose the quadrant(s) that best represent the data.',
              'Lastly, I inferred most prominent behavior(s) and gave an overall result on them.',
            ], ordered: true }],
            limits: ['Different researchers may interpret user behaviors differently; there is no clear criteria here.', 'There can be cases of multiple prominent archetypes.'],
            imgs: [l('method-10.webp')] },
          { t: 'method', n: 5, title: 'Epics & User Stories',
            approach: 'These are stories created by synthesizing qualitative insights on user behaviors, motivations and needs. It basically captures broad user goals, and the user stories describe the small tasks.',
            method: [
              'I reviewed the thematic analysis and identified recurring goals and pain points. Each of these main themes converted into an Epic. Then I broke each epic down into multiple small user stories representing user needs and actual tasks.',
              'I came up with two Broad Epics:',
              { k: 'Epic 1', v: '“I want a collaborative space to connect with others.”' },
              { k: 'Epic 2', v: '“I want a comfortable environment for learning.”' },
            ],
            limits: ['Epics are too large and lack detail, while user stories can be misused as a complete replacement for conversations and can create a false sense of completeness.'],
            imgs: [l('method-11.webp')] },
        ],
      },
      {
        id: 'timeframe', title: 'Research Timeframe', nav: 'Timeline',
        blocks: [{ t: 'stairs', phases: [{ name: 'Discovery phase', from: 0, to: 8 }, { name: 'Definition phase', from: 8, to: 13 }], steps: ['Open Coding', 'Open Coding + Affinity Clustering (Round 1)', 'Open Coding + Affinity Clustering (Round 2)', 'Research Question + Analysis Sentence', 'Fly-on-the-wall Observation', 'Thematic Analysis', 'Empathy Mapping', 'Journey Mapping', 'PokeMapping', 'Dynamic Selves', '5 Why’s', 'New User Modeling Method', 'Epics & User Stories'] }],
      },
      {
        id: 'limitations', title: 'Overall Research Limitations', nav: 'Limits',
        blocks: [
          { t: 'cards', items: [
            { kicker: 'Short Timeline', title: 'Research Time Constraints', text: 'Different research methods had to be interpreted and completed quickly due to academic semester constraints, limiting deeper iterative analysis.' },
            { kicker: 'Observation Scope', title: 'Limited Contextual Observations', text: 'The observation (Fly-on-the-wall) could have missed certain user behaviors due to odd timings and specific spaces, meaning some collaborative interactions went unnoticed.' },
            { kicker: 'Subjective Bias', title: 'Researcher Interpretation Bias', text: 'Qualitative methods depend highly on researchers’ assumptions, experience, and judgments, which can vary from coder to coder.' },
          ] },
        ],
      },
      {
        id: 'findings', title: 'Findings & Insights', nav: 'Findings',
        blocks: [{ t: 'findingsviz', src: l('findings.webp') }],
      },
      {
        id: 'recommendations', title: 'Design Recommendations', nav: 'Solution',
        blocks: [
          { t: 'priority', items: [
            { level: 'High', items: ['Designation of specific areas for collaborative work with multi-sized table setups.', 'Provide diverse seating types (Ergonomic Chairs, Soft seating, etc.) to encourage students to stay longer.'] },
            { level: 'Medium', items: ['Provide movable tables and chairs that can be easily rearranged for group-work.', 'Include separate collaborative spaces with physical/visual dividers for focused group work.'] },
            { level: 'Low', items: ['Using spatial cues and clear signage to help students quickly identify areas for group-work.'] },
          ] },
        ],
      },
    ],
  },

  /* ─────────────────────────── ACCESSIBILITY ─────────────────────────── */
  {
    id: 'accessibility',
    title: 'Designing for Accessibility',
    hook: 'Exploring Digital Accessibility',
    cardLine: 'Exploring {Digital Accessibility}',
    summary:
      'These three projects come from my Accessible Design seminar (GD 575), a class about understanding the accessibility standards and rules used in the industry by putting them into practice: an accessibility audit of an e-commerce site, a data visualization for people with CVI, and a board game redesigned for players with Retinitis Pigmentosa.',
    thumb: 'work/accessibility/thumb.webp',
    cover: 'work/accessibility/thumb.webp',
    type: 'Accessibility · Inclusive design',
    year: '2026',
    color: 'blush',
    cardTags: ['Accessibility', '3 projects', 'WCAG'],
    meta: {
      Role: 'Research & design',
      Projects: '3',
      Course: 'GD 575 · Accessible Design',
      Focus: 'Inclusive & accessible design',
      Tools: 'Keyboard navigation, VoiceOver, Colour Contrast Analyzer, Figma',
    },
    sections: a11yProjects.flatMap((q, k) => [
      { id: q.id, title: q.title, nav: A11Y_NAV[q.id], landing: q, n: k + 1, tone: q.color, blocks: [] },
      ...q.sections.map((sec, j) => ({ ...sec, id: `${q.id}-${sec.id}`, sub: true, parent: q.id, tone: q.color, num: `${k + 1}.${j + 1}` })),
    ]),
  },
];

export const getProject = (id) => projects.find((p) => p.id === id) || (a11yProjects.some((q) => q.id === id) ? projects.find((p) => p.id === 'accessibility') : undefined);
