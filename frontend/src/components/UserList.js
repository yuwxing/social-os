import React from 'react';

export default function UserList({ users, onSelect, onAddUser }) {
  const styles = {
    container: {
      width: 300,
      borderRight: '1px solid #e0e0e0',
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      background: '#fafafa'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12
    },
    title: {
      margin: 0,
      fontSize: 18,
      color: '#333'
    },
    addBtn: {
      background: '#1890ff',
      color: '#fff',
      border: 'none',
      borderRadius: 4,
      padding: '6px 12px',
      cursor: 'pointer',
      fontSize: 13
    },
    list: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      flex: 1,
      overflowY: 'auto'
    },
    card: {
      padding: '10px 12px',
      marginBottom: 8,
      borderRadius: 6,
      background: '#fff',
      border: '1px solid #e8e8e8',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    cardHover: {
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      borderColor: '#1890ff'
    },
    name: {
      fontWeight: 600,
      fontSize: 14,
      color: '#333'
    },
    tag: {
      display: 'inline-block',
      background: '#f0f5ff',
      color: '#1890ff',
      fontSize: 11,
      padding: '2px 6px',
      borderRadius: 3,
      marginRight: 4,
      marginTop: 4
    },
    relBadge: {
      fontSize: 11,
      color: '#888',
      marginTop: 4
    },
    empty: {
      textAlign: 'center',
      color: '#999',
      marginTop: 40
    }
  };

  const [hoveredId, setHoveredId] = React.useState(null);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.title}>用户列表</h3>
        <button style={styles.addBtn} onClick={onAddUser}>+ 添加用户</button>
      </div>
      {users.length === 0 ? (
        <div style={styles.empty}>
          <p>暂无用户</p>
          <p style={{ fontSize: 12 }}>点击"添加用户"创建</p>
        </div>
      ) : (
        <ul style={styles.list}>
          {users.map(u => (
            <li
              key={u.id}
              style={{
                ...styles.card,
                ...(hoveredId === u.id ? styles.cardHover : {})
              }}
              onMouseEnter={() => setHoveredId(u.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onSelect(u)}
            >
              <div style={styles.name}>{u.name}</div>
              <div>
                {u.tags.map((t, i) => <span key={i} style={styles.tag}>{t}</span>)}
              </div>
              {u.relationships && u.relationships.length > 0 && (
                <div style={styles.relBadge}>
                  关联 {u.relationships.length} 个用户
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
