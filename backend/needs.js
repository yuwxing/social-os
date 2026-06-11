const { getUsers } = require('./users');
const { getMatchingResources } = require('./resources');
const { addNode, updateEdge, getUserNetwork } = require('./graphEngine');
const { onUserActive } = require('./socialAI');

let needs = [];
let needIdCounter = 1;

function addNeed({ userId, content, urgency }) {
  const need = {
    id: needIdCounter++,
    userId,
    content,
    urgency: urgency || 0.5,
    timestamp: new Date().toISOString(),
    recommendations: [],
    resources: [],
    predictedNeed: null,
    emotionScore: 0.5,
    matches: [],
    communities: [],
    insight: ''
  };

  const users = getUsers();
  const emotion = analyzeEmotion(content);
  need.emotionScore = emotion;

  users.forEach(u => addNode(u));

  users.forEach(u => {
    if (u.id !== userId) {
      updateEdge(userId, u.id, emotion * 0.1);
    }
  });

  const socialResult = onUserActive(userId, content);
  need.matches = socialResult.matches;
  need.communities = socialResult.communities;
  need.insight = socialResult.insight;

  const matchedResources = getMatchingResources(content);
  need.resources = matchedResources;

  const network = getUserNetwork(userId);
  const scored = users
    .filter(u => u.id !== userId)
    .map(u => {
      const edge = network.find(e => e.a === u.id || e.b === u.id);
      const edgeWeight = edge ? edge.weight : 0;
      const prefBonus = u.preferences.some(p =>
        content.toLowerCase().includes(p.toLowerCase())
      ) ? 0.3 : 0;
      return { name: u.name, userId: u.id, score: edgeWeight + prefBonus };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  need.recommendations = scored.map(s =>
    `${s.name}（综合匹配度 ${(s.score * 100).toFixed(0)}%）`
  );

  need.predictedNeed = predictNeed(content);

  if (urgency > 0.7) {
    need.task = `请优先处理需求: "${content}"`;
  }

  needs.push(need);
  return need;
}

function analyzeEmotion(text) {
  const t = text.toLowerCase();
  if (t.includes('难') || t.includes('不会') || t.includes('help') || t.includes('急')) return 0.2;
  if (t.includes('谢谢') || t.includes('好') || t.includes('great') || t.includes('nice')) return 0.8;
  return 0.5;
}

function predictNeed(content) {
  const t = content.toLowerCase();
  if (t.includes('ai') || t.includes('人工智能')) return '你可能会需要一份 AI 学习路径规划';
  if (t.includes('英语') || t.includes('english')) return '你可能会需要语法练习 + 口语对话对象';
  if (t.includes('编程') || t.includes('代码') || t.includes('python')) return '你可能会需要一些实战项目来练习';
  if (t.includes('社交') || t.includes('人际')) return '你可能会需要一些社交场合破冰技巧';
  if (t.includes('设计') || t.includes('ui') || t.includes('ux')) return '你可能会需要设计规范参考和案例';
  if (t.includes('面试') || t.includes('offer')) return '你可能会需要模拟面试练习';
  return null;
}

function getNeeds() {
  return needs;
}

module.exports = { addNeed, getNeeds };
