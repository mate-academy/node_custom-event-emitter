'use strict';

class MyEventEmitter {
  constructor() {
    this.events = new Map();
  }

  addListener(eventName, listener, { once = false, prepend = false } = {}) {
    if (typeof listener !== 'function') {
      throw new TypeError('The "listener" argument must be a function');
    }

    if (!this.events.has(eventName)) {
      this.events.set(eventName, []);
    }

    const listeners = this.events.get(eventName);
    const entry = { listener, once, fired: false };

    if (prepend) {
      listeners.unshift(entry);
    } else {
      listeners.push(entry);
    }

    return this;
  }

  on(eventName, listener) {
    return this.addListener(eventName, listener);
  }

  once(eventName, listener) {
    return this.addListener(eventName, listener, { once: true });
  }

  off(eventName, listener) {
    const listeners = this.events.get(eventName);

    if (!listeners) {
      return this;
    }

    for (let i = listeners.length - 1; i >= 0; i--) {
      if (listeners[i].listener === listener) {
        listeners.splice(i, 1);
        break;
      }
    }

    if (listeners.length === 0) {
      this.events.delete(eventName);
    }

    return this;
  }

  removeEntry(eventName, entry) {
    const listeners = this.events.get(eventName);

    if (!listeners) {
      return;
    }

    const index = listeners.indexOf(entry);

    if (index !== -1) {
      listeners.splice(index, 1);
    }

    if (listeners.length === 0) {
      this.events.delete(eventName);
    }
  }

  emit(eventName, ...args) {
    const listeners = this.events.get(eventName);

    if (!listeners || listeners.length === 0) {
      return false;
    }

    const snapshot = [...listeners];

    for (const entry of snapshot) {
      if (entry.once) {
        if (entry.fired) {
          continue;
        }

        entry.fired = true;
        this.removeEntry(eventName, entry);
      }

      entry.listener.apply(this, args);
    }

    return true;
  }

  prependListener(eventName, listener) {
    return this.addListener(eventName, listener, { prepend: true });
  }

  prependOnceListener(eventName, listener) {
    return this.addListener(eventName, listener, { prepend: true, once: true });
  }

  removeAllListeners(eventName) {
    if (eventName === undefined) {
      this.events.clear();
    } else {
      this.events.delete(eventName);
    }

    return this;
  }

  listenerCount(eventName) {
    const listeners = this.events.get(eventName);

    return listeners ? listeners.length : 0;
  }
}

module.exports = MyEventEmitter;
