// All project content. Every case study uses one template (src/pages/CaseStudy.jsx).
// Media paths point to files in /public/work/<project>/.
//
// Block types: p, lead, h3, quote, list, cards, table, stats, img, gallery, video, features, flow, method, priority

const m = (p) => `work/merlin/${p}`;
const s = (p) => `work/specsight/${p}`;
const b = (p) => `work/silent-wings/${p}`;
const l = (p) => `work/design-library/${p}`;

export const projects = [
  /* ───────────────────────────── MERLIN ───────────────────────────── */
  {
    id: 'merlin',
    title: 'Merlin',
    hook: 'One report. Many readers. No room for drift.',
    summary:
      'With the Laboratory for Analytic Sciences, our team of three designed an AI-assisted workspace that helps intelligence analysts release one report across security tiers, without losing what it means.',
    thumb: m('cover.webp'),
    cover: m('cover.webp'),
    type: 'AI · Enterprise UX',
    year: '2026',
    color: 'rose',
    meta: {
      Role: 'UX research, UX & UI design',
      Team: '3 designers',
      Timeline: 'Feb – Apr 2026',
      Partner: 'Laboratory for Analytic Sciences',
      Tools: 'Figma, FigJam, Illustrator, After Effects',
    },
    glance: {
      Problem: 'Analysts rewrite the same intelligence report for readers with different clearances. They re-read whole documents to spot changes, and meaning quietly drifts between versions.',
      'What we did': 'Interviewed analysts, mapped a senior releaser’s workflow, sketched and critiqued three rounds of concepts, then designed and prototyped Merlin.',
      Outcome: 'A familiar editor paired with a node map of every report, tier and decision, with AI that flags drift for a human to resolve.',
    },
    sections: [
      {
        id: 'brief', title: 'The brief',
        blocks: [
          { t: 'p', text: 'Intelligence reports don’t get written once. The same report is rewritten for different readers, each with their own clearance, mission and appetite for detail. Analysts call this tiered reporting. Every version has to keep the original meaning while removing what that reader shouldn’t see.' },
          { t: 'p', text: 'Our studio partnered with the Laboratory for Analytic Sciences (LAS) to explore how AI could help with this work without taking the judgement away from the people doing it.' },
          { t: 'quote', label: 'Our question', text: 'How might an interface help reporters team with AI to sanitize and deliver sensitive information across the right tiers, faster and with more confidence?' },
        ],
      },
      {
        id: 'aisha', title: 'Meet Aisha',
        blocks: [
          { t: 'lead', text: 'Senior Report Releaser. Eight years in intelligence, three of them deciding what gets released, and to whom.' },
          { t: 'p', text: 'Aisha makes the final call on every report: classification, distribution, timing. She is calm under pressure and constantly balancing two things that pull against each other: security, and the reader’s need to know. We designed Merlin around her day.' },
        ],
      },
      {
        id: 'research', title: 'What analysts told us',
        blocks: [
          { t: 'p', text: 'We interviewed reporting analysts to understand a releaser’s job, find the repetitive parts, and learn where AI would be welcome and where it wouldn’t.' },
          { t: 'img', src: m('interviews.webp'), caption: 'Interview notes, clustered into themes.' },
          { t: 'table', head: ['What we learned', 'What it looked like'], rows: [
            ['Accuracy beats speed', 'Analysts would rather hold a report than release something they can’t fully trust.'],
            ['Tracking changes is manual', 'Comparing versions often means re-reading the whole document to find what changed.'],
            ['Policy lives in people’s heads', 'Many release decisions rely on experience, not on any shared guidance.'],
            ['Coordination happens elsewhere', 'Approvals run over email and phone calls, so progress is hard to see.'],
            ['Heads-up beats alerts', 'Knowing what’s coming to their queue helps analysts plan their day.'],
          ] },
        ],
      },
      {
        id: 'mapping', title: 'Mapping Aisha’s day',
        blocks: [
          { t: 'p', text: 'Before sketching anything, we mapped her work across the reporting lifecycle: where information comes from, where decisions get made, and where doubt creeps in.' },
          { t: 'img', src: m('journey-map.webp'), caption: 'Aisha’s journey map: steps, tools, emotions and the moments AI could genuinely help.' },
          { t: 'cards', items: [
            { title: 'No space of her own', text: 'She sees the team’s workflow but can’t set her own priorities or review queue.' },
            { title: 'Analytical drift', text: 'As a report is sanitized tier by tier, small shifts in wording change how it’s read.' },
            { title: 'Invisible revisions', text: 'Revised reports carry no edit history, so she re-reads everything to find what changed.' },
          ] },
        ],
      },
      {
        id: 'exploring', title: 'Sketch, critique, repeat',
        blocks: [
          { t: 'p', text: 'Each of us sketched on our own first, so we wouldn’t settle on one idea too early. Then we pulled the concepts apart in class critique and with our instructor, three rounds in all, before moving to mid-fidelity screens.' },
          { t: 'gallery', cols: 1, items: [
            { src: m('sketches-initial.webp'), caption: 'Round one: everything on the table.' },
            { src: m('sketches-concepts.webp'), caption: 'Round two: three concepts worth developing.' },
            { src: m('sketches-final.webp'), caption: 'Round three: the direction we took forward.' },
          ] },
          { t: 'h3', text: 'Three jobs, not one screen' },
          { t: 'p', text: 'The more we learned, the clearer it got: Aisha’s work is three connected jobs. So instead of one giant interface, we organised Merlin around them.' },
          { t: 'flow', items: ['Managing her customers', 'Understanding the report', 'Making sure the team understands her feedback'] },
          { t: 'img', src: m('workflow.webp'), caption: 'Rebuilding the workflow on the wall, then in FigJam.' },
        ],
      },
      {
        id: 'experts', title: 'Back to the experts',
        blocks: [
          { t: 'p', text: 'We took our first prototype back to intelligence analysts. Their strongest feedback:' },
          { t: 'lead', text: 'Their work is already reading-heavy. Anything extra on the screen adds effort instead of removing it.' },
          { t: 'p', text: 'So we simplified. Fewer panels, a clearer hierarchy, and AI that shows up when it’s useful instead of all the time.' },
        ],
      },
      {
        id: 'merlin', title: 'Meet Merlin',
        blocks: [
          { t: 'lead', text: 'Aligned intelligence. Trusted dissemination.' },
          { t: 'p', text: 'Two ideas kept coming back during exploration: a familiar document editor, and a node view that shows how reports, tiers and decisions connect. We kept both. Analysts write in the editor they know, and switch to the node view whenever they need the bigger picture.' },
          { t: 'features', items: [
            { title: 'Node-based traceability', video: m('node.mp4'), text: 'Every report becomes a map of its revisions and decisions across tiers, linked to related reports. Each AI suggestion and human decision is kept, so Aisha can always see how a call was made.' },
            { title: 'Customer groups, in the report', video: m('customer.mp4'), text: 'Review, approve or edit who receives a report without leaving it. Requests to widen distribution can be approved on the spot or sent to a senior authority.' },
            { title: 'Highlights that follow you', video: m('highlight.mp4'), text: 'Highlight a passage in one tier and it lights up in every open tier. Ask the AI to compare them, then annotate and send it back to the analysts.' },
            { title: 'Up to five tiers side by side', video: m('multi.mp4'), text: 'Open several tiers at once and let the AI point out where meaning drifted between them.' },
            { title: 'One last checklist', video: m('checklist.mp4'), text: 'Before release, a single checklist confirms classification, source protection and approvals for every tier.' },
          ] },
        ],
      },
      {
        id: 'impact', title: 'What changed',
        blocks: [
          { t: 'cards', items: [
            { title: 'More transparent', text: 'How a report evolved, what the AI suggested and who approved what are visible at a glance.' },
            { title: 'Less to hold in your head', text: 'Far fewer manual comparisons and less tracking across tiers.' },
            { title: 'Humans stay in charge', text: 'AI flags and explains. Aisha decides, with the evidence in front of her.' },
          ] },
          { t: 'p', text: 'What I took away: in high-stakes work, trust in AI isn’t built by making it smarter. It’s built by making its reasoning easy to check.' },
        ],
      },
    ],
  },

  /* ──────────────────────────── SPECSIGHT ──────────────────────────── */
  {
    id: 'specsight',
    title: 'SpecSight',
    hook: 'The AI says it’s done. Is it?',
    summary:
      'A VS Code companion I researched, designed and prototyped on my own. It checks AI-written code against the task’s specs, shows what broke and why, and hands the evidence to peer review.',
    thumb: s('shot-results.webp'),
    cover: s('shot-intro.webp'),
    type: 'AI · Developer tools',
    year: '2026',
    color: 'apricot',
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
        id: 'problem', title: 'The code looks right. Is it right?',
        blocks: [
          { t: 'p', text: 'AI agents write a lot of code now, and developers are expected to check it before anyone else sees it. They do, carefully. But how confident they feel depends on things they don’t control: how clearly the story was written, how much context the AI had, and how much of their testing they can actually show afterwards.' },
          { t: 'quote', label: 'How might we', text: 'How might we help developers confidently verify that AI-generated code meets the acceptance criteria of their task before sending it for peer review?' },
        ],
      },
      {
        id: 'listen', title: 'Listen, then find the patterns',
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
        id: 'narrow', title: 'Narrowing it to one moment',
        blocks: [
          { t: 'p', text: 'The journey map showed where things break: the minute the agent says “done” and the developer has to decide whether to trust it. That became the one moment SpecSight would own.' },
          { t: 'img', src: s('journey.webp'), caption: 'The verify-before-review developer’s journey, with the moment SpecSight steps in.' },
        ],
      },
      {
        id: 'iterate', title: 'From sketch to screen, twice',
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
        id: 'eye', title: 'Why an eye?',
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
        id: 'features', title: 'What SpecSight does',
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
        id: 'next', title: 'What comes next',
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

  /* ──────────────────────────── SILENT WINGS ──────────────────────────── */
  {
    id: 'silent-wings',
    title: 'Reviving the Silent Wings',
    hook: 'A museum corridor worth slowing down for.',
    summary:
      'For the Museum of Life and Science in Durham, we turned preserved butterfly specimens into an immersive conservation experience, with projection, motion and gesture tracking. I led the interface design.',
    thumb: b('cover.webp'),
    cover: b('cover.webp'),
    type: 'Immersive · Spatial',
    year: '2025',
    color: 'butter',
    meta: {
      Role: 'Research, UI design (lead), 3D',
      Team: '2 designers',
      Timeline: 'Sep – Dec 2025',
      Partner: 'Museum of Life and Science',
      Tools: 'Figma, After Effects, Spline',
    },
    glance: {
      Problem: 'Visitors gave the preserved butterflies a few seconds and a glance at the label on their way into the conservatory.',
      'What I did': 'Observed visitors in the space, built mood boards and storyboards, led the design of the interactive specimen interface, and modelled the corridor in 3D.',
      Outcome: 'A calm, immersive corridor: interactive specimen displays, ambient projection, and butterflies that gather when you stand still and flutter when you point.',
    },
    sections: [
      {
        id: 'noticed', title: 'What we noticed',
        blocks: [
          { t: 'p', text: 'At the Butterfly Conservatory in Durham, the living butterflies get all the attention. Just before them, in a quiet corridor, sit preserved specimens that visitors pass in seconds. Kids pointed and asked questions, but the experience rarely went further than a small label.' },
          { t: 'gallery', cols: 3, items: [
            { src: b('space-2.webp') }, { src: b('space-3.webp') }, { src: b('space-4.webp') },
          ] },
          { t: 'quote', label: 'How might we', text: 'How might we turn preserved specimens into an experience that sparks curiosity and helps visitors understand why butterfly conservation matters?' },
        ],
      },
      {
        id: 'space', title: 'Reading the space',
        blocks: [
          { t: 'p', text: 'We didn’t want to redesign the conservatory. We wanted to make the corridor before it a proper beginning. We collected references separately, merged them into one direction, and found four opportunities.' },
          { t: 'list', ordered: true, items: [
            'Bring the preserved specimens to life with digital layers.',
            'Turn static labels into something you can explore.',
            'Use the empty wall for large-scale projection.',
            'Let the floor respond to how people move.',
          ] },
          { t: 'gallery', cols: 2, items: [
            { src: b('mood-1.webp') }, { src: b('mood-2.webp') }, { src: b('mood-3.webp') }, { src: b('mood-4.webp') },
          ] },
        ],
      },
      {
        id: 'story', title: 'Storyboarding the visit',
        blocks: [
          { t: 'p', text: 'We sketched the visit from the doorway to the conservatory, one moment at a time.' },
          { t: 'gallery', cols: 3, items: [1, 2, 3, 4, 5, 6].map((i) => ({ src: b(`story-${i}.webp`) })) },
        ],
      },
      {
        id: 'interface', title: 'Designing the interface',
        blocks: [
          { t: 'p', text: 'I led the design of the screen beside each specimen. The challenge was making it feel futuristic without upstaging the butterfly. I settled on a quiet visual language with soft motion and layered information that reveals itself as you explore, so visitors go as deep as they want.' },
          { t: 'gallery', cols: 3, items: [
            { src: b('screen-1.webp'), caption: 'Home' },
            { src: b('screen-2.webp'), caption: 'Stories of fragility' },
            { src: b('screen-3.webp'), caption: 'Magic sliders' },
          ] },
          { t: 'video', src: b('prototype-screens.mp4'), caption: 'The interface prototype.' },
        ],
      },
      {
        id: 'beyond', title: 'Beyond the screen',
        blocks: [
          { t: 'h3', text: 'Projection mapping' },
          { t: 'p', text: 'The wall becomes a quiet landscape of butterflies in motion, so the experience reaches past the screens.' },
          { t: 'video', src: b('wall.mp4') },
          { t: 'h3', text: 'Motion tracking' },
          { t: 'p', text: 'To get people to slow down, butterflies gather around your feet when you stand still, and scatter when you walk on.' },
          { t: 'gallery', cols: 2, items: [{ video: b('leg1.mp4'), caption: 'They gather' }, { video: b('leg2.mp4'), caption: 'They scatter' }] },
          { t: 'h3', text: 'Gesture tracking' },
          { t: 'p', text: 'Point at a specimen and it glows and flaps its wings, as if it’s come back to life, while the screen beside it tells its story.' },
          { t: 'video', src: b('touch.mp4') },
        ],
      },
      {
        id: 'let-go', title: 'An idea we let go',
        blocks: [
          { t: 'p', text: 'My first idea for the wall was a story: an ecosystem that slowly woke up as you walked past, from glowing trails to a chrysalis to butterflies taking flight.' },
          { t: 'p', text: 'In critique we realised it would compete with the specimens for attention. So we calmed it down into an ambient projection that supports the displays instead of leading them.' },
          { t: 'gallery', cols: 2, items: [{ video: b('alt.mp4'), caption: 'The story version' }, { video: b('new.mp4'), caption: 'The calmer final' }] },
        ],
      },
      {
        id: 'model', title: 'Building it in 3D',
        blocks: [
          { t: 'p', text: 'To check scale and sightlines, we modelled the corridor and walked through it before anyone built anything.' },
          { t: 'video', src: b('model-walkthrough.mp4') },
          { t: 'gallery', cols: 2, items: [1, 2, 4, 5].map((i) => ({ src: b(`model-${i}.webp`) })) },
        ],
      },
    ],
  },

  /* ───────────────────────────── LIBRARY ───────────────────────────── */
  {
    id: 'design-library',
    title: 'Design Library Research',
    hook: 'Why can’t students find a place to work together?',
    summary:
      'A ten-method research study for NC State’s Design Library on seating, space and group work, ending in prioritised recommendations, plus a modelling method we invented along the way.',
    thumb: l('cover.webp'),
    cover: l('cover.webp'),
    type: 'UX research',
    year: '2025',
    color: 'nude',
    meta: {
      Role: 'UX research',
      Team: '4 designers',
      Timeline: 'Aug – Nov 2025',
      Partner: 'NC State Design Library',
      Tools: 'FigJam, Google Sheets, Figma',
    },
    glance: {
      Problem: 'The Design Library is a key study space, but students who plan group work struggle to find seating that supports it.',
      'What we did': 'Ten research and modelling methods across two phases, from open coding of survey data to fly-on-the-wall observation, plus Thematic Archetype Mapping, a method we created.',
      Outcome: 'Six findings and prioritised recommendations: dedicated collaborative zones, more seating variety, movable furniture and clearer cues.',
    },
    sections: [
      {
        id: 'question', title: 'The question',
        blocks: [
          { t: 'p', text: 'The library committee had collected student feedback through surveys and pop-up interviews. Our job was to make sense of it, go and see for ourselves, and work out what to change. One theme kept surfacing: students who wanted to work together couldn’t find a place to do it.' },
          { t: 'quote', label: 'Research question', text: 'How can flexible, varied seating in the study lounge help undergraduates find a space for planned group work, and the connection that comes with it?' },
          { t: 'img', src: l('timeline.webp'), caption: 'Our timeline across the discovery and definition phases.' },
        ],
      },
      {
        id: 'found', title: 'What we found',
        blocks: [
          { t: 'list', ordered: true, items: [
            'The layout doesn’t support flexible seating for group work.',
            'The central space is underused. It feels like a fishbowl, so groups avoid it.',
            'Students run out of seats at peak hours.',
            'Poor flow through the room puts people off using it.',
            'Students need both quiet corners and places to talk.',
            'Comfort falls short: couches too low, chairs uncomfortable, nothing for long sessions.',
          ] },
          { t: 'img', src: l('findings.webp'), caption: 'How student needs map to today’s spaces and to possible solutions.' },
        ],
      },
      {
        id: 'discovery', title: 'Phase 1: Discovery',
        blocks: [
          { t: 'method', n: 1, title: 'Open coding & affinity clustering', did: 'Coded the survey responses into clusters like seating, spaces and layout, then merged them as a class into three meta-themes and six core themes.', learned: '“Space” held the most responses, especially limited seating and group areas. That set our direction.', src: l('method-1.webp'), src2: l('method-2.webp') },
          { t: 'method', n: 2, title: 'Thematic analysis', did: 'Logged every coded phrase in a sheet with its response, code, description, count and theme.', learned: 'Counting made it obvious which patterns were strongest.', src: l('method-3.webp') },
          { t: 'method', n: 3, title: 'Fly-on-the-wall observation', did: 'Quietly observed seven students across carrels, tables and stacks: where they sat, how long they stayed, when they moved.', learned: 'Real behaviour, pain points and decisions that surveys alone couldn’t show.', src: l('method-4.webp') },
          { t: 'method', n: 4, title: 'Empathy mapping', did: 'Sorted what students say, think, do and feel, then pulled out pains and gains.', learned: 'A shared picture of the student’s experience to guide everything after.', src: l('method-5.webp') },
          { t: 'method', n: 5, title: 'Journey mapping', did: 'Followed a “Collaborative Learner” through finding a space, trying to collaborate, adapting and finishing.', learned: 'Exactly where seating lets group work down.', src: l('method-6.webp') },
        ],
      },
      {
        id: 'definition', title: 'Phase 2: Definition',
        blocks: [
          { t: 'method', n: 6, title: 'Poke mapping', did: 'Turned each data point into a character card and clustered them into four groups: “Vibe Seeker”, “I Want It All”, “Design Library Avoiders” and “Princess and the Pea”.', learned: 'Memorable personas that made motivations easy to talk about.', src: l('method-7.webp') },
          { t: 'method', n: 7, title: 'Dynamic selves', did: 'Used one interview to show the same student in different situations, with context photos instead of stereotypes.', learned: 'Behaviour depends on the task, not just the person.', src: l('method-8.webp') },
          { t: 'method', n: 8, title: '5 Whys', did: 'Asked “why” five times, starting from our research question.', learned: 'The root cause: students need to feel connected, and the space doesn’t help.', src: l('method-9.webp') },
          { t: 'method', n: 9, title: 'Thematic Archetype Mapping (our own method)', did: 'Named archetypes from observed behaviour, sorted responses into quadrants, and compared which held the most data.', learned: 'A repeatable way to see which behaviours dominate.', src: l('method-10.webp') },
          { t: 'method', n: 10, title: 'Epics & user stories', did: 'Turned recurring goals and pains into two epics and their user stories.', learned: 'A clear bridge from research to design requirements.', src: l('method-11.webp') },
        ],
      },
      {
        id: 'recommend', title: 'What we recommended',
        blocks: [
          { t: 'priority', items: [
            { level: 'High', items: ['Dedicated collaborative areas with tables in different sizes.', 'More seating variety, from ergonomic chairs to soft seating, so students can stay longer.'] },
            { level: 'Medium', items: ['Movable tables and chairs.', 'Dividers that separate group areas from quiet ones.'] },
            { level: 'Low', items: ['Signs and visual cues that point to group-work spaces.'] },
          ] },
          { t: 'p', text: 'Limits worth naming: one semester, short observation windows, and coding that depends on each researcher’s judgement.' },
        ],
      },
    ],
  },

  /* ─────────────────────────── ACCESSIBILITY ─────────────────────────── */
  {
    id: 'accessibility',
    title: 'Designing for Access',
    hook: 'Three projects. One question: who gets left out?',
    summary:
      'A collection of three accessibility projects, each looking at a different barrier and a different group of people. Full write-ups are on the way.',
    type: 'Accessibility · Inclusive design',
    year: '2025 – 26',
    color: 'blush',
    comingSoon: true,
    meta: {
      Role: 'Research & design',
      Projects: '3',
      Timeline: '2025 – 2026',
      Focus: 'Inclusive & accessible design',
      Tools: 'Figma, screen readers, WCAG',
    },
    glance: {
      'The idea': 'Accessibility isn’t a checklist at the end. Each of these projects starts with the people a typical design leaves out.',
      'What’s inside': 'Three short case studies, each with the barrier, the people affected, what I designed and what I learned.',
      Status: 'Being written up now. Ask me about them in the meantime.',
    },
    subprojects: [
      { name: 'Project one', label: 'Coming soon', problem: 'The barrier and who it affects.', approach: 'How I researched it and what I designed.', outcome: 'What changed, and what I learned.' },
      { name: 'Project two', label: 'Coming soon', problem: 'The barrier and who it affects.', approach: 'How I researched it and what I designed.', outcome: 'What changed, and what I learned.' },
      { name: 'Project three', label: 'Coming soon', problem: 'The barrier and who it affects.', approach: 'How I researched it and what I designed.', outcome: 'What changed, and what I learned.' },
    ],
    sections: [
      { id: 'why', title: 'Why accessibility', blocks: [
        { t: 'lead', text: 'Up to one in four adults in the US has a disability, according to the CDC. Designing with them in mind makes things better for everyone.' },
        { t: 'p', text: 'This page brings together three projects where accessibility was the starting point, not the last step. Each one is summarised below, with the full story to follow.' },
      ] },
      { id: 'projects', title: 'The three projects', blocks: [{ t: 'subprojects' }] },
    ],
  },
];

export const getProject = (id) => projects.find((p) => p.id === id);
