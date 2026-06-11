class GlobalStateStore {
  constructor() {
    this._state = {
      users: [],
      needs: [],
      relations: [],
      communities: [],
      apps: new Map()
    };
    this._listeners = [];
  }

  get(path) {
    return path ? this._state[path] : this._state;
  }

  merge(update) {
    Object.keys(update).forEach(key => {
      if (Array.isArray(this._state[key])) {
        this._state[key] = this._state[key].concat(update[key]);
      } else {
        this._state[key] = update[key];
      }
    });
    this._notify();
  }

  set(key, value) {
    this._state[key] = value;
    this._notify();
  }

  onChange(listener) {
    this._listeners.push(listener);
  }

  _notify() {
    this._listeners.forEach(l => l(this._state));
  }
}

module.exports = GlobalStateStore;
