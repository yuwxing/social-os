const EventBus = require('./EventBus');
const GlobalStateStore = require('./GlobalStateStore');

class MessageRouter {
  route(message) {
    const { type, payload } = message;
    switch (type) {
      case 'user_need': return 'emotion_layer';
      case 'user_active': return 'identity_layer';
      case 'social_query': return 'coordination_layer';
      case 'app_event': return 'app_layer';
      default: return 'emotion_layer';
    }
  }
}

class PermissionManager {
  validate(event) {
    if (!event || !event.type) {
      throw new Error('Invalid social event');
    }
    return true;
  }
}

class SocialKernel {
  constructor() {
    this.eventBus = new EventBus();
    this.messageRouter = new MessageRouter();
    this.stateStore = new GlobalStateStore();
    this.permissionManager = new PermissionManager();
    this.layers = {};
  }

  registerLayer(name, layer) {
    this.layers[name] = layer;
    layer._kernel = this;
  }

  dispatch(event) {
    this.permissionManager.validate(event);
    const targetLayer = this.messageRouter.route(event);
    const layer = this.layers[targetLayer];
    if (layer && layer.handleEvent) {
      return layer.handleEvent(event);
    }
    return null;
  }

  routeMessage(message) {
    return this.messageRouter.route(message);
  }

  syncState(update) {
    this.stateStore.merge(update);
  }

  getState(path) {
    return this.stateStore.get(path);
  }

  emit(eventType, payload) {
    this.eventBus.emit(eventType, payload);
  }

  on(eventType, handler) {
    return this.eventBus.on(eventType, handler);
  }

  async processNeed(userId, content, urgency) {
    const event = { type: 'user_need', payload: { userId, content, urgency } };
    this.dispatch(event);
    const identity = await this.layers.identity.analyzeIdentity(userId);
    const emotion = await this.layers.emotion.analyze(content);
    const coordination = await this.layers.coordination.orchestrate(userId, content, emotion, identity, urgency);
    const appResult = await this.layers.app.handleNeed(userId, content, emotion, coordination);
    const result = { ...coordination, ...appResult, emotionScore: emotion.overall, emotionLabel: emotion.label };
    this.syncState({ needs: [result] });
    return result;
  }

  async processNewUser(user) {
    this.syncState({ users: [user] });
    await this.layers.identity.registerUser(user);
    this.emit('new_user', user);
    return user;
  }
}

module.exports = SocialKernel;
