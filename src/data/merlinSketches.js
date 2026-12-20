import { SKETCH_AR } from './sketchSizes';
// Every sketch from Merlin's three ideation boards, cut out one by one.
// The words are copied from the boards themselves.
const sk = (n) => `work/merlin/sk/${n}.webp`;
const s = (id, caption) => ({ id, src: sk(id), thumb: sk(`${id}-s`), caption, ar: SKETCH_AR[id] });

export const sketchStages = [
  {
    id: 'initial',
    label: 'Initial Idea Sketches',
    note: 'Each of us sketched on our own first.',
    sets: [
      {
        id: 'a',
        label: 'Hand sketches',
        concepts: [
          {
            name: 'Concept 1',
            pain: 'Pain Point - making sure that analytical intent is consistent throughout tiers. Not being able to see edits made.',
            sketches: [
              s('a1', 'This is the tier and report comparison screen. AI will run comparisons between a two sided comparison (two tiers, two report versions, two separate reports). Below is the workspace that is giving AI suggestions based on what is being compared above'),
              s('a2', 'Variation of first screen. Main report stays on the left, then comparison is top right with AI below. Here the AI is running check such as analytical intent, source links, and classification. The user will go through each a manually verify.'),
              s('a3', 'As the user goes through the report they can view a confidence score that runs through the report, this is based off classification and sources. The user can go through and verify changes until report is “green” or they are satisfied. Analytical intent is AI created and tagged per section/ line, which can be compared across tiers.'),
            ],
          },
          {
            name: 'Concept 2 · AI Workflow Workspace',
            pain: 'Pain Point - Handling the current progress and communication of a report.',
            idea: 'Idea - Report web for receiving and further communication. Nodes view where reports can be rearranged and controlled.',
            sketches: [
              s('a4', 'This is an free-form workspace area where the user can move reports around to create their own hierarchal organization. Based on deadline and priority, AI will color code (user can color code too). When new reports enter the inbox, AI populates the board so the user can start the next steps.'),
              s('a5', 'The workspace can rearrange based on selected priority. AI can detect completed level and gives a percentage. AI can also make suggestions based on possible next steps (like detecting a necessary corroboration or analysis suggestion or ready for dissemination.'),
              s('a6', 'Reports can be put into groups and information will be shared between them. Such as shared customers, similar sources, similar information etc. I am imagining a hunch like workspace where different parameters can be set for outflowing boxes where information can be generated.'),
            ],
          },
          {
            name: 'Concept 3',
            pain: 'Pain Point - Ensuring adherence to policy and analytical standards has a high cognitive load and relies a lot on the releasers experience and prior knowledge especially because policy information is not centralized.',
            idea: 'Idea - reports are centralized under one initiative and AI connects all 5 together.',
            sketches: [
              s('a7', 'This is the policy query and simulation space where policy guidelines can be queried and applied to the tiers in a simulation mode. Showing how that would change the tiers and dissemination.'),
              s('a8', 'The report with this screen shows the same idea, where classification can be changed and new wording is generated/ customers are changed. Annotations can be added into the report based on these simulation and wording can be altered.'),
              s('a9', 'There is also user interpretation where the reporter can simulate a response / understanding of the report from different perspectives. They input the context / background and AI can highlight areas that might be too classified for this perspective and clearance level. It can also simulate how they person might interpret the information based on context and experience. (This can all be generated from larger initiative information)'),
            ],
          },
        ],
      },
      {
        id: 'b',
        label: 'Annotated storyboards',
        concepts: [
          {
            name: 'Concept 1',
            pain: 'Pain Point - Releasers are hard to track changes that have made between revisions.',
            idea: 'Idea - Diff Viewer Change Tracking Between Revisions',
            sketches: [s('b1', 'Diff Viewer · screen 1'), s('b2', 'Diff Viewer · screen 2'), s('b3', 'Diff Viewer · screen 3')],
          },
          {
            name: 'Concept 2',
            pain: 'Pain Point - It’s hard for releaser to ensure adherence to the policy when it’s not centralized',
            idea: 'Idea - Policy Assistant',
            sketches: [s('b4', 'Policy Assistant · screen 1'), s('b5', 'Policy Assistant · screen 2'), s('b6', 'Policy Assistant · screen 3')],
          },
          {
            name: 'Concept 3',
            pain: 'Pain Point - Releasers must manually cross check to ensure the original analytical intent is preserved across tiers. Intent may inadvertently change as a result of sanitization of wording for various classifications.',
            idea: 'Idea - Cross-Tier Intent Tracker',
            sketches: [s('b7', 'Cross-Tier Intent Tracker · whiteboard sketch')],
          },
        ],
      },
      {
        id: 'c',
        label: 'Wireframe sketches',
        concepts: [
          {
            name: 'CONCEPT - 1 · Version Change Tracker',
            pain: 'Report Releasers are not able to clearly see changes and edits being made between revisions, requiring the releaser to re-read full reports to locate these modifications.',
            pain2: 'Releasers must manually cross check to ensure the original analytical intent is preserved across tiers. Intent may inadvertently change as a result of sanitization of wording for various classifications.',
            sketches: [s('c1', 'Version Change Tracker'), s('c2', 'Analytic Drift Detection'), s('c3', 'Clarification Request')],
          },
          {
            name: 'CONCEPT - 2 · Personal Workspace Canvas',
            pain: 'Report releasers currently can view full team report workflows, but the system does not support individualized task prioritization or personal workflow customization.',
            sketches: [s('c4', 'Personal Workspace · priority queue'), s('c5', 'Personal Workspace · clusters'), s('c6', 'Cluster Name · report view')],
          },
          {
            name: 'CONCEPT - 3 · Policy Ambiguity Check Tracker',
            pain: 'Ensuring adherence to policy and analytical standards has a high cognitive load and relies a lot on the releasers experience and prior knowledge especially because policy information is not centralized.',
            sketches: [s('c7', 'Report Title · policy suggestions'), s('c8', 'Report Title · past policy decisions'), s('c9', 'Current Report vs Report A')],
          },
        ],
      },
    ],
  },
  {
    id: 'concepts',
    label: 'Concepts Sketches',
    note: 'Crit 1 Concepts',
    sets: [
      {
        id: 'd',
        label: 'Crit 1 Concepts',
        concepts: [
          { name: 'Concept 1', sketches: [s('d1', 'Cross-tier Change Tracker'), s('d2', 'Cross-tier Change Tracker · content added'), s('d3', 'Cross-tier Change Tracker · omission detected')] },
          { name: 'Concept - 2', flip: true, sketches: [1, 2, 3, 4, 5, 6].map((k) => s(`d${k + 3}`, `Concept 2 · step ${k} of 6`)) },
          { name: 'Concept -3', sketches: [s('d10', 'Concept 3 · screen 1'), s('d11', 'Concept 3 · screen 2'), s('d12', 'Concept 3 · screen 3')] },
        ],
      },
    ],
  },
  {
    id: 'final',
    label: 'Final Variation Sketches',
    note: 'Final Workflow Variations',
    sets: [
      {
        id: 'ef',
        label: 'Final Workflow Variations',
        concepts: [
          { name: 'Variation 1', flip: true, sketches: Array.from({ length: 14 }, (_, k) => s(`e${k + 1}`, `Variation 1 · frame ${k + 1} of 14`)) },
          { name: 'Variation 2', flip: true, sketches: Array.from({ length: 10 }, (_, k) => s(`f${k + 1}`, `Variation 2 · frame ${k + 1} of 10`)) },
        ],
      },
    ],
  },
];
