const resources = [
  { id: 1, title: 'AI入门课程', keywords: ['ai', '人工智能', '课程', '入门'] },
  { id: 2, title: 'Python编程教程', keywords: ['python', '编程', '代码'] },
  { id: 3, title: '机器学习实战', keywords: ['machine learning', '机器学习', 'ml'] },
  { id: 4, title: '英语语法提升', keywords: ['英语', '语法', '英文'] },
  { id: 5, title: '社交技巧指南', keywords: ['社交', '人际', '沟通'] },
  { id: 6, title: 'React前端框架', keywords: ['react', '前端', 'javascript', 'js'] },
  { id: 7, title: '数据结构与算法', keywords: ['算法', '数据结构', '面试'] },
  { id: 8, title: '设计模式精讲', keywords: ['设计模式', '架构', '后端'] },
  { id: 9, title: 'UI/UX设计入门', keywords: ['ui', 'ux', '设计', '用户体验'] },
  { id: 10, title: '数据分析入门', keywords: ['数据', '分析', '统计'] },
  { id: 11, title: '深度学习进阶', keywords: ['deep learning', '深度学习', '神经网络'] },
  { id: 12, title: '云端部署方案', keywords: ['云', '部署', 'devops', 'docker'] },
  { id: 13, title: '高效能沟通训练', keywords: ['沟通', '表达', '演讲'] },
  { id: 14, title: '时间管理方法论', keywords: ['时间管理', '效率', '规划'] },
  { id: 15, title: '音乐制作入门', keywords: ['音乐', '音频', '制作'] },
];

function getMatchingResources(content) {
  const contentLower = content.toLowerCase();
  return resources.filter(r =>
    r.keywords.some(k => contentLower.includes(k))
  );
}

module.exports = { resources, getMatchingResources };
