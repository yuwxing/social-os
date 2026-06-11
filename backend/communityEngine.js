const { edges } = require('./graphEngine');

function buildCommunities() {
  const sorted = [...edges.values()]
    .filter(e => e.weight > 0.4)
    .sort((a, b) => b.weight - a.weight);

  const groups = [];
  const memberToGroup = new Map();

  for (const edge of sorted) {
    const ga = memberToGroup.get(edge.a);
    const gb = memberToGroup.get(edge.b);

    if (!ga && !gb) {
      const group = {
        id: groups.length + 1,
        members: [edge.a, edge.b],
        strength: edge.weight,
        memberCount: 2
      };
      groups.push(group);
      memberToGroup.set(edge.a, group);
      memberToGroup.set(edge.b, group);
    } else if (!ga && gb) {
      gb.members.push(edge.a);
      gb.memberCount = gb.members.length;
      gb.strength = (gb.strength + edge.weight) / 2;
      memberToGroup.set(edge.a, gb);
    } else if (ga && !gb) {
      ga.members.push(edge.b);
      ga.memberCount = ga.members.length;
      ga.strength = (ga.strength + edge.weight) / 2;
      memberToGroup.set(edge.b, ga);
    } else if (ga !== gb) {
      const merged = ga.members.length >= gb.members.length ? ga : gb;
      const absorbed = ga.members.length >= gb.members.length ? gb : ga;
      absorbed.members.forEach(m => memberToGroup.set(m, merged));
      merged.members = [...new Set([...merged.members, ...absorbed.members])];
      merged.memberCount = merged.members.length;
      merged.strength = (merged.strength + absorbed.strength) / 2;
      const idx = groups.indexOf(absorbed);
      if (idx >= 0) groups.splice(idx, 1);
    }
  }

  return groups.map(g => ({
    id: g.id,
    members: g.members,
    strength: Math.round(g.strength * 100) / 100,
    memberCount: g.memberCount
  }));
}

module.exports = { buildCommunities };
