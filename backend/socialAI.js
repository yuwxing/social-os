const { autoMatch } = require('./matchEngine');
const { buildCommunities } = require('./communityEngine');
const { updateEdge } = require('./graphEngine');

function onUserActive(userId, content) {
  const matches = autoMatch(userId);
  const emotion = analyzeEmotion(content);
  matches.forEach(m => {
    updateEdge(userId, m.user.id, emotion * 0.1);
  });
  const communities = buildCommunities();
  return {
    matches: matches.map(m => ({
      name: m.user.name,
      userId: m.user.id,
      score: Math.round(m.score * 100)
    })),
    communities,
    insight: generateInsight(content)
  };
}

function analyzeEmotion(text) {
  const t = text.toLowerCase();
  if (t.includes('难') || t.includes('不会') || t.includes('help') || t.includes('急')) return -0.1;
  if (t.includes('谢谢') || t.includes('好') || t.includes('great') || t.includes('nice')) return 0.1;
  return 0.05;
}

function generateInsight(content) {
  const t = content.toLowerCase();
  if (t.includes('ai') || t.includes('人工智能')) return '正在进入 AI 学习互助网络';
  if (t.includes('孤独') || t.includes('寂寞')) return '正在连接情绪支持社群';
  if (t.includes('英语') || t.includes('english')) return '正在匹配语言学习伙伴';
  if (t.includes('编程') || t.includes('代码') || t.includes('python')) return '正在加入开发者协作圈';
  if (t.includes('设计') || t.includes('ui') || t.includes('ux')) return '正在进入设计交流社群';
  if (t.includes('社交') || t.includes('人际')) return '正在扩展你的社交连接';
  if (t.includes('面试') || t.includes('offer')) return '正在寻找求职互助伙伴';
  if (t.includes('音乐')) return '正在匹配音乐兴趣小组';
  return '正在优化你的社交网络结构';
}

module.exports = { onUserActive };
