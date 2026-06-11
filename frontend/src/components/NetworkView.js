import React from 'react';

export default function NetworkView({ communities, graph }) {
  const getUserName = (id) => {
    if (!graph) return `#${id}`;
    const node = graph.nodes.find(n => n.id === id);
    return node ? node.name : `#${id}`;
  };

  return (
    <div style={{
      borderTop: '1px solid #e0e0e0', padding: 12,
      background: '#fafafa', maxHeight: '40%', overflowY: 'auto'
    }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: '#1d39c4', marginBottom: 8 }}>
        AI 社群网络
      </div>

      {(!communities || communities.length === 0) && (
        <div style={{ fontSize: 11, color: '#999', textAlign: 'center', padding: 8 }}>
          暂无活跃社群，提交需求后将自动生成
        </div>
      )}

      {communities && communities.map(c => (
        <div key={c.id} style={{
          padding: 8, marginBottom: 6, borderRadius: 6,
          background: '#f0f5ff', border: '1px solid #d6e4ff', fontSize: 12
        }}>
          <div style={{ fontWeight: 600, color: '#1d39c4', marginBottom: 4 }}>
            社群 {c.id} ({c.memberCount} 人 · 强度 {c.strength})
          </div>
          <div style={{ color: '#666' }}>
            {c.members.map((m, i) => (
              <span key={m} style={{
                display: 'inline-block', margin: '2px 4px 2px 0',
                padding: '2px 8px', borderRadius: 10,
                background: '#e6f7ff', color: '#096dd9', fontSize: 11
              }}>
                {getUserName(m)}
              </span>
            ))}
          </div>
        </div>
      ))}

      {graph && (
        <div style={{ marginTop: 8, fontSize: 11, color: '#bbb', textAlign: 'center' }}>
          {graph.nodes.length} 节点 · {graph.edges.length} 条连接
        </div>
      )}
    </div>
  );
}
