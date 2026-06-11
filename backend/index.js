const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const cors = require('cors');
const path = require('path');

const SocialKernel = require('./kernel/SocialKernel');
const IdentityLayer = require('./layers/IdentityLayer');
const EmotionLayer = require('./layers/EmotionLayer');
const CoordinationLayer = require('./layers/CoordinationLayer');
const AppLayer = require('./layers/AppLayer');

const kernel = new SocialKernel();
kernel.registerLayer('identity', new IdentityLayer());
kernel.registerLayer('emotion', new EmotionLayer());
kernel.registerLayer('coordination', new CoordinationLayer());
kernel.registerLayer('app', new AppLayer());

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

function apiRoutes(prefix = '') {
  app.get(`${prefix}/users`, (req, res) => {
    res.json(kernel.layers.identity.getAllUsers());
  });

  app.post(`${prefix}/users`, async (req, res) => {
    const user = await kernel.processNewUser(req.body);
    broadcast({ type: 'new_user', user });
    res.json(user);
  });

  app.get(`${prefix}/needs`, (req, res) => {
    res.json(kernel.getState('needs') || []);
  });

  app.post(`${prefix}/needs`, async (req, res) => {
    const { userId, content, urgency = 0.5 } = req.body;
    const result = await kernel.processNeed(userId, content, urgency);
    const need = { id: (kernel.getState('needs') || []).length + 1, userId, content, urgency, ...result };
    kernel.syncState({ needs: [need] });
    broadcast({ type: 'new_need', need });
    res.json(need);
  });

  app.get(`${prefix}/graph`, (req, res) => {
    res.json(kernel.layers.identity.getGraphData());
  });

  app.get(`${prefix}/graph/:userId`, (req, res) => {
    const userId = parseInt(req.params.userId);
    kernel.layers.identity.analyzeIdentity(userId).then(data => res.json(data.network));
  });

  app.get(`${prefix}/matches/:userId`, (req, res) => {
    const userId = parseInt(req.params.userId);
    kernel.layers.coordination.findMatches(userId).then(data => res.json(data.matches));
  });

  app.get(`${prefix}/communities`, (req, res) => {
    res.json(kernel.layers.coordination.buildCommunities());
  });
}

apiRoutes('');
apiRoutes('/api');

const frontendPath = path.join(__dirname, '..', 'frontend', 'build');
app.use(express.static(frontendPath));
app.use((req, res, next) => {
  if (!req.path.startsWith('/api') && !req.path.startsWith('/ws')) {
    res.sendFile(path.join(frontendPath, 'index.html'));
  } else {
    next();
  }
});

function broadcast(data) {
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
}

kernel.on('new_user', (user) => broadcast({ type: 'new_user', user }));

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`SocialOS v3 running on port ${PORT}`));
