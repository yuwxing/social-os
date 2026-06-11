const { autoMatch } = require('../matchEngine');
const { buildCommunities } = require('../communityEngine');
const { updateEdge, getGraphData } = require('../graphEngine');
const { getUsers } = require('../users');

class TaskScheduler {
  constructor() {
    this.tasks = [];
  }

  schedule(task) {
    task.id = (this.tasks.length + 1);
    task.createdAt = new Date().toISOString();
    task.status = 'pending';
    this.tasks.push(task);
    return task;
  }

  getTasks(userId) {
    return this.tasks.filter(t => t.userId === userId);
  }
}

class EventCoordinator {
  sync(users, action) {
    return { synced: users, action, timestamp: Date.now() };
  }
}

class NotificationEngine {
  constructor() {
    this.queue = [];
  }

  push(userId, message, type = 'info') {
    const n = { userId, message, type, timestamp: Date.now(), read: false };
    this.queue.push(n);
    return n;
  }

  pull(userId) {
    return this.queue.filter(n => n.userId === userId);
  }
}

class CoordinationLayer {
  constructor() {
    this.tasks = new TaskScheduler();
    this.events = new EventCoordinator();
    this.notifications = new NotificationEngine();
  }

  async orchestrate(userId, content, emotion, identity, urgency = 0.5) {
    const matchResult = await this.findMatches(userId);
    const communityResult = this.buildCommunities();
    const graphData = getGraphData();

    if (emotion.stress > 0.6 || emotion.sadness > 0.5) {
      this.notifications.push(userId, '检测到你的情绪波动，是否需要帮助？', 'care');
    }

    let task = null;
    if (urgency > 0.7) {
      task = this.tasks.schedule({
        userId,
        title: `请优先处理需求: "${content}"`,
        priority: 'high'
      });
    }

    return {
      matches: matchResult.matches,
      communities: communityResult,
      insight: matchResult.insight,
      task: task ? task.title : null,
      graphStats: { nodes: graphData.nodes.length, edges: graphData.edges.length }
    };
  }

  async findMatches(userId) {
    const raw = autoMatch(userId);
    const matches = raw.map(m => ({
      name: m.user.name,
      userId: m.user.id,
      score: Math.round(m.score * 100)
    }));

    const user = getUsers().find(u => u.id === userId);
    let insight = '正在优化你的社交网络结构';
    if (user) {
      if (user.preferences.some(p => ['AI','机器学习','python'].includes(p))) {
        insight = '正在进入 AI 学习互助网络';
      } else if (user.preferences.some(p => ['设计','UI','UX'].includes(p))) {
        insight = '正在进入设计交流社群';
      }
    }

    return { matches, insight };
  }

  buildCommunities() {
    return buildCommunities();
  }

  createTask(taskData) {
    return this.tasks.schedule(taskData);
  }
}

module.exports = CoordinationLayer;
