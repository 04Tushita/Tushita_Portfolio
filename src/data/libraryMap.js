// The Design Library findings chart, rebuilt as data so it can be explored.
// Read line by line from the original chart: themes → current spaces → potential solutions.
export const libraryMap = {
  title: '“How Student needs relate to current library setup and potential improvements.”',
  themes: ['Seating Variety', 'Flexible/ Modular Furniture', 'Small Group Work', 'Comfortable Seating', 'Reservable Spaces', 'Quiet Environment Conflict'],
  spaces: ['Study Carrels', 'Study Tables', 'Multipurpose Room'],
  solutions: ['More Seating Options', 'Flexible Collaborative zones', 'Comfortable Seating Lounge Area', 'Reservable Small Group Rooms', 'Individual & Group-work Zones'],
  kinds: {
    poor: { label: 'Poorly Addressed', w: 3, color: '#f0786a', says: 'today’s space barely meets this need' },
    part: { label: 'Partially Addressed', w: 6, color: '#f07fb0', says: 'today’s space meets this need only in part' },
    need: { label: 'Proposed/Needed Solution', w: 11, color: '#b9b3dc', says: 'where this need should lead' },
  },
  // [from, to, kind]  t = theme, s = space, o = solution (by index)
  links: [
    ['t0', 's1', 'poor'], ['t0', 's2', 'poor'], ['t1', 's1', 'poor'], ['t1', 's2', 'poor'], ['t2', 's1', 'poor'],
    ['t3', 's1', 'poor'], ['t4', 's2', 'poor'], ['t5', 's0', 'poor'], ['t5', 's1', 'poor'],
    ['t0', 's0', 'part'], ['t3', 's0', 'part'], ['t2', 's2', 'part'], ['t5', 's2', 'part'],
    ['t0', 's0', 'need'], ['t1', 's0', 'need'], ['t2', 's1', 'need'], ['t3', 's1', 'need'], ['t3', 's1', 'need'], ['t4', 's2', 'need'], ['t5', 's2', 'need'],
    ['s0', 'o1', 'need'], ['s0', 'o2', 'need'], ['s1', 'o0', 'need'], ['s1', 'o2', 'need'], ['s1', 'o3', 'need'], ['s2', 'o3', 'need'], ['s2', 'o3', 'need'],
    ['t0', 'o0', 'need'], ['t5', 'o4', 'need'],
  ],
};
