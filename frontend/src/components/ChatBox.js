import React, { useState, useEffect } from 'react';
import NetworkView from './NetworkView';
import { API } from '../config';

export default function ChatBox({ user, messages }) {
  const [input, setInput] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [resources, setResources] = useState([]);
  const [task, setTask] = useState('');
  const [predictedNeed, setPredictedNeed] = useState('');
  const [emotionScore, setEmotionScore] = useState(0.5);
  const [matches, setMatches] = useState([]);
  const [insight, setInsight] = useState('');
  const [graph, setGraph] = useState(null);
  const [communities, setCommunities] = useState([]);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    fetch(API.graph)
      .then(res => res.json())
      .then(setGraph)
      .catch(() => {});
    fetch(API.communities)
      .then(res => res.json())
      .then(setCommunities)
      .catch(() => {});
  }, []);

  if(!user) {
    return (
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', background: '#fff'
      }}>
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#999', fontSize: 16, background: '#f5f5f5'
        }}>
          选择左侧用户查看
        </div>
        <NetworkView communities={communities} graph={graph} />
      </div>
    );
  }

  const handleSubmit = async () => {
    if (!input.trim() || sending) return;
    setSending(true);
    const urgency = Math.random();
    try {
      const res = await fetch(API.needs, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, content: input.trim(), urgency })
      });
      const data = await res.json();
      setRecommendations(data.recommendations || []);
      setResources(data.resources || []);
      setTask(data.task || '');
      setPredictedNeed(data.predictedNeed || '');
      setEmotionScore(data.emotionScore || 0.5);
      setMatches(data.matches || []);
      setInsight(data.insight || '');
      const [gRes, cRes] = await Promise.all([
        fetch(API.graph),
        fetch(API.communities)
      ]);
      setGraph(await gRes.json());
      setCommunities(await cRes.json());
    } catch(e) {
      console.error('Failed:', e);
    }
    setSending(false);
    setInput('');
  };

  const emotionLabel = emotionScore < 0.3 ? '负面' : emotionScore > 0.7 ? '积极' : '中性';
  const styles = {
    container: { flex: 1, display: 'flex', flexDirection: 'column', background: '#fff' },
    header: { padding: '12px 20px', borderBottom: '1px solid #e0e0e0', background: '#fafafa' },
    userName: { margin: 0, fontSize: 16, color: '#333' },
    userMeta: { fontSize: 12, color: '#888', marginTop: 4 },
    tag: { display: 'inline-block', background: '#e6f7ff', color: '#1890ff', fontSize: 11, padding: '2px 6px', borderRadius: 3, marginRight: 4, marginTop: 2 },
    msgList: { flex: 1, overflowY: 'auto', padding: 16 },
    msgItem: { padding: '8px 12px', marginBottom: 8, borderRadius: 6, fontSize: 13, lineHeight: 1.5 },
    msgSystem: { background: '#fffbe6', border: '1px solid #ffe58f', color: '#ad8b00' },
    msgTime: { fontSize: 11, color: '#bbb', marginLeft: 8 },
    inputArea: { display: 'flex', padding: 12, borderTop: '1px solid #e0e0e0', background: '#fafafa' },
    input: { flex: 1, padding: '8px 12px', borderRadius: 4, border: '1px solid #d9d9d9', outline: 'none', fontSize: 13 },
    sendBtn: { marginLeft: 8, background: '#1890ff', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 20px', cursor: 'pointer', fontWeight: 600 },
    sendBtnDisabled: { marginLeft: 8, background: '#91d5ff', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 20px', fontWeight: 600 },
    card: { padding: '8px 12px', marginBottom: 6, background: '#fff', borderRadius: 6, fontSize: 12, color: '#333' },
    section: { margin: '0 16px 8px', padding: 14, borderRadius: 8 },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={styles.userName}>{user.name}</h3>
          <span style={{
            fontSize: 11, padding: '2px 10px', borderRadius: 10,
            background: emotionScore < 0.3 ? '#fff1f0' : emotionScore > 0.7 ? '#f6ffed' : '#fffbe6',
            color: emotionScore < 0.3 ? '#cf1322' : emotionScore > 0.7 ? '#389e0d' : '#ad8b00',
            border: `1px solid ${emotionScore < 0.3 ? '#ffa39e' : emotionScore > 0.7 ? '#b7eb8f' : '#ffe58f'}`
          }}>
            情绪: {emotionLabel} ({emotionScore.toFixed(1)})
          </span>
        </div>
        <div style={styles.userMeta}>
          {user.tags.map((t, i) => <span key={i} style={styles.tag}>{t}</span>)}
          {user.preferences.map((p, i) => (
            <span key={i} style={{...styles.tag, background: '#f0f5ff', color: '#722ed1'}}>{p}</span>
          ))}
        </div>
      </div>

      <div style={styles.msgList}>
        {messages.filter(m => m.type === 'system').slice(-10).map((m, i) => (
          <div key={i} style={{...styles.msgItem, ...styles.msgSystem}}>
            {m.text}<span style={styles.msgTime}>{m.time}</span>
          </div>
        ))}

        {insight && (
          <div style={{...styles.section, background: '#f9f0ff', border: '1px solid #d3adf7', marginBottom: 10}}>
            <div style={{fontSize: 13, fontWeight: 700, color: '#722ed1', marginBottom: 6}}>AI 社交洞察</div>
            <div style={{...styles.card, border: '1px solid #efdbff'}}>{insight}</div>
          </div>
        )}

        {predictedNeed && (
          <div style={{...styles.section, background: '#f6ffed', border: '1px solid #b7eb8f', marginBottom: 10}}>
            <div style={{fontSize: 13, fontWeight: 700, color: '#389e0d', marginBottom: 6}}>AI 需求预测</div>
            <div style={{...styles.card, border: '1px solid #d9f7be'}}>{predictedNeed}</div>
          </div>
        )}

        {recommendations.length > 0 && (
          <div style={{...styles.section, background: '#fff0f6', border: '1px solid #ffadd2', marginBottom: 10}}>
            <div style={{fontSize: 13, fontWeight: 700, color: '#eb2f96', marginBottom: 6}}>
              推荐联系人 ({recommendations.length})
            </div>
            {recommendations.map((r, i) => (
              <div key={i} style={{...styles.card, border: '1px solid #ffd6e7'}}>{r}</div>
            ))}
          </div>
        )}

        {matches.length > 0 && (
          <div style={{...styles.section, background: '#e6fffb', border: '1px solid #87e8de', marginBottom: 10}}>
            <div style={{fontSize: 13, fontWeight: 700, color: '#08979c', marginBottom: 6}}>
              AI 自动撮合 ({matches.length})
            </div>
            {matches.map((m, i) => (
              <div key={i} style={{...styles.card, border: '1px solid #b5f5ec', display: 'flex', justifyContent: 'space-between'}}>
                <span>{m.name}</span>
                <span style={{fontSize: 11, color: '#08979c'}}>匹配度 {m.score}%</span>
              </div>
            ))}
          </div>
        )}

        {resources.length > 0 && (
          <div style={{...styles.section, background: '#e0f7fa', border: '1px solid #80deea', marginBottom: 10}}>
            <div style={{fontSize: 13, fontWeight: 700, color: '#00838f', marginBottom: 6}}>
              推荐资源 ({resources.length})
            </div>
            {resources.map(r => (
              <div key={r.id} style={{...styles.card, border: '1px solid #b2ebf2'}}>{r.title}</div>
            ))}
          </div>
        )}

        {task && (
          <div style={{...styles.section, background: '#fff3e0', border: '1px solid #ffcc80', marginBottom: 10}}>
            <div style={{fontSize: 13, fontWeight: 700, color: '#e65100', marginBottom: 6}}>任务提醒</div>
            <div style={{...styles.card, border: '1px solid #ffe0b2'}}>{task}</div>
          </div>
        )}
      </div>

      <NetworkView communities={communities} graph={graph} />

      <div style={styles.inputArea}>
        <input
          style={styles.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          placeholder={`输入 ${user.name} 的需求...`}
          disabled={sending}
        />
        <button style={sending ? styles.sendBtnDisabled : styles.sendBtn} onClick={handleSubmit} disabled={sending}>
          {sending ? '发送中...' : '发送需求'}
        </button>
      </div>
    </div>
  );
}
