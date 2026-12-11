// Aisha's journey map, read off the original board.
// Positions are fractions of the full image, so the viewer can fly to any part of it.
export const journey = {
  src: 'work/merlin/journey-map-hd.webp',
  thumb: 'work/merlin/journey-map.webp',
  // the nine scenario columns, left to right
  colX: 866 / 5212,
  colW: 482 / 5212,
  rows: [
    { id: 'workflow', label: 'Workflow', y0: 450 / 3136, y1: 1088 / 3136 },
    { id: 'touch', label: 'Touch points', y0: 1088 / 3136, y1: 1448 / 3136 },
    { id: 'pains', label: 'Pains & gains', y0: 1448 / 3136, y1: 1962 / 3136 },
    { id: 'feel', label: 'Feelings & risks', y0: 1962 / 3136, y1: 2732 / 3136 },
    { id: 'opp', label: 'Opportunities', y0: 2732 / 3136, y1: 3025 / 3136 },
  ],
  head: { y0: 251 / 3136, y1: 450 / 3136 },
  // mood: 0 (intense pressure) … 1 (confident), used for the line above the map
  scenarios: [
    { n: '01', title: 'Morning Meeting', feel: [['Calm', 'Maintaining a steady mental map of the team’s activity and upcoming deadlines']], risk: ['Deadline Compression Risk'], mood: 0.78 },
    { n: '02', title: 'High Priority Report Arrives', feel: [['On Guard', 'Systematic focus while scanning for technical errors and source protection']], risk: ['Cross-Audience Complexity Risk'], mood: 0.55 },
    { n: '03', title: 'Misalignment Found', feel: [['Frustrated', 'Annoyed that a simple wording issue requires another round of back-and-forth review']], risk: ['Policy Ambiguity Risk', 'Information Overload Propagation Risk'], mood: 0.18 },
    { n: '04', title: 'Agency Coordination is Required', feel: [['On Guard', 'High-alert monitoring to ensure sensitive foreign cooperation remains protected'], ['Frustrated', 'Resignation to non-negotiable delays that conflict with customer urgency']], risk: ['Cognitive Drafting Strain'], mood: 0.3 },
    { n: '05', title: 'Inquiry about Report Timeline', feel: [['Calm', 'Routine multitasking while providing clear status updates to junior staff']], risk: ['Semantic Tier Drift'], mood: 0.72 },
    { n: '06', title: 'Update to a Dissemination Scope', feel: [['Confident', 'Decisive mastery when leveraging deep access knowledge to enable the mission']], risk: ['Access Mismatch Risk'], mood: 0.9 },
    { n: '07', title: 'Finalized Release Authorization', feel: [['Intense Pressure', 'Intense pressure to authorize products with massive operational implications'], ['On Guard', 'Analytical tension during difficult risk assessments regarding cyber source protection']], risk: ['Over-Distribution Exposure'], mood: 0.1 },
    { n: '08', title: 'Seeking Policy Clarification', feel: [['On Guard', 'Active alertness when navigating “incomplete guidance” to prevent method exposure'], ['Confident', 'Collaborative logic-checking with Senior Reporting Authority to solve complex gray-area problems']], risk: [], mood: 0.62 },
    { n: '09', title: 'Continuous Que Monitoring', feel: [['On Guard', 'Vigilant readiness for the “inevitable” arrival of the next high-priority task'], ['Calm', 'Maintaining a proactive and composed overview of the reporting lifecycle']], risk: [], mood: 0.68 },
  ],
};

export const FEEL_COLOR = { Calm: '#1a9e8a', 'On Guard': '#8a8a8a', Frustrated: '#d9b98a', Confident: '#1f6fe5', 'Intense Pressure': '#c8282d' };
