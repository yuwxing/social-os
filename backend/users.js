let users = [];
let userIdCounter = 1;

function addUser({ name, tags, preferences }) {
  const user = {
    id: userIdCounter++,
    name,
    tags: tags || [],
    preferences: preferences || [],
    relationships: [],
    lastActivity: new Date().toISOString()
  };
  users.push(user);
  return user;
}

function getUsers() {
  return users;
}

function updateUserNeed(userId, need) {
  const user = users.find(u => u.id === userId);
  if(user){
    user.lastActivity = new Date().toISOString();
    return { ...user, need };
  }
  return null;
}

module.exports = { addUser, getUsers, updateUserNeed };
