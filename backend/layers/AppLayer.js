const { getMatchingResources } = require('../resources');

class AppLayer {
  constructor() {
    this.registeredApps = new Map();
  }

  registerApp(app) {
    this.registeredApps.set(app.id, app);
  }

  async handleNeed(userId, content, emotion, coordination) {
    const resources = getMatchingResources(content);
    const predictedNeed = this.predictNeed(content);

    this.registeredApps.forEach(app => {
      if (app.onEvent) {
        app.onEvent({ type: 'user_need', payload: { userId, content, emotion } });
      }
    });

    return { resources, predictedNeed };
  }

  predictNeed(content) {
    const t = content.toLowerCase();
    if (t.includes('ai') || t.includes('人工智能')) return '你可能会需要一份 AI 学习路径规划';
    if (t.includes('英语') || t.includes('english')) return '你可能会需要语法练习 + 口语对话对象';
    if (t.includes('编程') || t.includes('代码') || t.includes('python')) return '你可能会需要一些实战项目来练习';
    if (t.includes('社交') || t.includes('人际')) return '你可能会需要一些社交场合破冰技巧';
    if (t.includes('设计') || t.includes('ui') || t.includes('ux')) return '你可能会需要设计规范参考和案例';
    if (t.includes('面试') || t.includes('offer')) return '你可能会需要模拟面试练习';
    return null;
  }

  renderUI(state) {
    return { layout: 'default', theme: 'light', state };
  }
}

module.exports = AppLayer;
