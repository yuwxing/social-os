const { nodes, updateEdge } = require('./graphEngine');

function autoMatch(userId) {
  const user = nodes.get(userId);
  if (!user) return [];

  const matches = [];

  nodes.forEach((u, id) => {
    if (id === userId) return;

    let score = 0;
    const userPrefs = user.preferences || [];
    const uPrefs = u.preferences || [];
    const userTags = user.tags || [];
    const uTags = u.tags || [];

    const common = userPrefs.filter(p => uPrefs.includes(p));
    score += common.length * 0.4;

    const tagCommon = userTags.filter(t => uTags.includes(t));
    score += tagCommon.length * 0.3;

    const contentBonus = Math.random() * 0.1;
    score += contentBonus;

    if (score > 0.2) {
      matches.push({ user: u, score: Math.min(1, score) });
      updateEdge(userId, id, 0.08);
    }
  });

  return matches.sort((a, b) => b.score - a.score).slice(0, 5);
}

module.exports = { autoMatch };
