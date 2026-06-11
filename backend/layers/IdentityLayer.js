const { addNode, getGraphData, getUserNetwork, getEdge, updateEdge } = require('../graphEngine');
const { addUser, getUsers } = require('../users');

class IdentityLayer {
  constructor() {
    this.users = getUsers();
  }

  async registerUser(userData) {
    const user = addUser(userData);
    addNode(user);
    this.users = getUsers();
    return user;
  }

  async analyzeIdentity(userId) {
    const user = this.users.find(u => u.id === userId);
    if (!user) return null;
    const network = getUserNetwork(userId);
    return {
      user,
      network,
      trustScores: network.map(e => {
        const otherId = e.a === userId ? e.b : e.a;
        return { userId: otherId, trust: e.weight };
      })
    };
  }

  async computeTrust(userIdA, userIdB) {
    const edge = getEdge(userIdA, userIdB);
    return edge ? edge.weight : 0;
  }

  async updateRelation(userIdA, userIdB, delta) {
    return updateEdge(userIdA, userIdB, delta);
  }

  getGraphData() {
    return getGraphData();
  }

  getAllUsers() {
    return getUsers();
  }
}

module.exports = IdentityLayer;
