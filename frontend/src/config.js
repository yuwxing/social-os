const API_BASE = process.env.REACT_APP_API_URL || '';
const WS_BASE = process.env.REACT_APP_WS_URL || '';

export const API = {
  users: `${API_BASE}/api/users`,
  needs: `${API_BASE}/api/needs`,
  graph: `${API_BASE}/api/graph`,
  graphUser: (id) => `${API_BASE}/api/graph/${id}`,
  matches: (id) => `${API_BASE}/api/matches/${id}`,
  communities: `${API_BASE}/api/communities`,
  ws: WS_BASE || `${window.location.protocol === 'https:' ? 'wss:' : 'ws:'}//${window.location.host}/ws`
};
