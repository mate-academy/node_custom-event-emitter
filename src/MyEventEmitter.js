'use strict';

class MyEventEmitter {
  constructor() {
    this.events = {};
  }

  addListener(eventName, listener, { once = false, prepend = false } = {}) {
    if (typeof listener !== 'function') {
      throw new TypeError('The "listener" argument must be a function');
    }

    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }

    const entry = { listener, once };

    if (prepend) {
      this.events[eventName].unshift(entry);
    } else {
      this.events[eventName].push(entry);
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
    const listeners = this.events[eventName];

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
      delete this.events[eventName];
    }

    return this;
  }

  emit(eventName, ...args) {
    const listeners = this.events[eventName];

    if (!listeners || listeners.length === 0) {
      return false;
    }

    const snapshot = [...listeners];

    for (const entry of snapshot) {
      if (entry.once) {
        const index = this.events[eventName]
          ? this.events[eventName].indexOf(entry)
          : -1;

        if (index === -1) {
          continue;
        }

        this.events[eventName].splice(index, 1);

        if (this.events[eventName].length === 0) {
          delete this.events[eventName];
        }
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
      this.events = {};
    } else {
      delete this.events[eventName];
    }

    return this;
  }
  listenerCount(eventName) {
    const listeners = this.events[eventName];

    return listeners ? listeners.length : 0;
  }
}

module.exports = MyEventEmitter;
