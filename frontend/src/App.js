import React, { useState, useEffect, useRef, useCallback } from 'react';
import UserList from './components/UserList';
import ChatBox from './components/ChatBox';
import { API } from './config';

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const wsRef = useRef(null);

  const addSystemMessage = useCallback((text) => {
    setMessages(prev => [...prev, { type: 'system', text, time: new Date().toLocaleTimeString() }]);
  }, []);

  useEffect(() => {
    fetch(API.users)
      .then(res => res.json())
      .then(setUsers);

    const ws = new WebSocket(API.ws);
    wsRef.current = ws;
    ws.onopen = () => addSystemMessage('已连接到后端服务');
    ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);
      if(data.type === 'new_user') {
        setUsers(prev => [...prev, data.user]);
        addSystemMessage(`新用户加入: ${data.user.name}`);
      }
      if(data.type === 'new_need') {
        const user = users.find(u => u.id === data.need.userId);
        const userName = user ? user.name : '未知';
        const n = data.need;
        let summary = `${userName} 提交了需求: "${n.content}"`;
        if (n.emotionScore < 0.3) summary += ' [低落]';
        else if (n.emotionScore > 0.7) summary += ' [积极]';
        if ((n.matches || []).length) summary += ` | 撮合 ${n.matches.length} 人`;
        if ((n.resources || []).length) summary += ` | ${n.resources.length} 个资源`;
        if (n.insight) summary += ` | ${n.insight}`;
        if (n.task) summary += ` | 已创建任务`;
        addSystemMessage(summary);
      }
    };
    return () => ws.close();
  }, [addSystemMessage, users]);

  const handleAddUser = () => {
    const name = prompt('输入用户名:');
    if (!name) return;
    const tags = prompt('输入标签(逗号分隔):', 'new').split(',').map(t => t.trim());
    const preferences = prompt('输入偏好(逗号分隔):', 'chat,gaming').split(',').map(p => p.trim());
    fetch(API.users, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, tags, preferences })
    }).then(res => res.json()).then(user => {
      addSystemMessage(`系统已创建用户 ${user.name}`);
    });
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'sans-serif' }}>
      <UserList users={users} onSelect={setSelectedUser} onAddUser={handleAddUser} />
      <ChatBox user={selectedUser} messages={messages} />
    </div>
  );
}

export default App;
