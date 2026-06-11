let relations = {};

function getKey(a, b) {
  return a < b ? `${a}-${b}` : `${b}-${a}`;
}

function initRelation(a, b) {
  const key = getKey(a, b);
  if (!relations[key]) {
    relations[key] = {
      users: [a, b],
      weight: 0.1,
      interactions: 0,
      lastEmotion: 0,
      updatedAt: Date.now()
    };
  }
  return relations[key];
}

function updateRelation(a, b, emotionScore = 0.5) {
  const r = initRelation(a, b);
  r.interactions += 1;
  r.weight += 0.05 + (emotionScore - 0.5) * 0.1;
  r.weight = Math.max(0, Math.min(1, r.weight));
  r.lastEmotion = emotionScore;
  r.updatedAt = Date.now();
  return r;
}

function getRelation(a, b) {
  return relations[getKey(a, b)] || null;
}

function getAllRelations() {
  return Object.values(relations);
}

function getUserRelations(userId) {
  return Object.values(relations).filter(r => r.users.includes(userId));
}

module.exports = { updateRelation, getRelation, getAllRelations, getUserRelations };
