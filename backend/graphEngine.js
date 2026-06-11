const nodes = new Map();
const edges = new Map();

function getEdgeKey(a, b) {
  return a < b ? `${a}-${b}` : `${b}-${a}`;
}

function addNode(user) {
  nodes.set(user.id, user);
}

function updateEdge(a, b, weightDelta) {
  const key = getEdgeKey(a, b);
  const old = edges.get(key) || { a, b, weight: 0.1, interactions: 0 };
  old.weight += weightDelta;
  old.weight = Math.max(0, Math.min(1, old.weight));
  old.interactions++;
  edges.set(key, old);
  return old;
}

function getEdge(a, b) {
  return edges.get(getEdgeKey(a, b)) || null;
}

function getStrongLinks(threshold = 0.5) {
  return [...edges.values()].filter(e => e.weight > threshold);
}

function getUserNetwork(userId) {
  return [...edges.values()].filter(e => e.a === userId || e.b === userId);
}

function getGraphData() {
  return {
    nodes: [...nodes.values()].map(n => ({ id: n.id, name: n.name })),
    edges: [...edges.values()].map(e => ({
      source: e.a, target: e.b, weight: e.weight, interactions: e.interactions
    }))
  };
}

module.exports = { addNode, updateEdge, getEdge, getStrongLinks, getUserNetwork, getGraphData, nodes, edges };
