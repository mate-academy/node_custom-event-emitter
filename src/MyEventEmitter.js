'use strict';

class MyEventEmitter {
  constructor() {
    this.events = new Map();
  }

  on(eventName, listener) {
    const listeners = this.events.get(eventName) || [];

    listeners.push({ listener, once: false });
    this.events.set(eventName, listeners);

    return this;
  }

  once(eventName, listener) {
    const listeners = this.events.get(eventName) || [];

    listeners.push({ listener, once: true });
    this.events.set(eventName, listeners);

    return this;
  }

  off(eventName, listener) {
    const listeners = this.events.get(eventName);

    if (!listeners) {
      return this;
    }

    const listenerIndex = listeners.findIndex(
      (entry) => entry.listener === listener,
    );

    if (listenerIndex !== -1) {
      listeners.splice(listenerIndex, 1);
    }

    if (listeners.length === 0) {
      this.events.delete(eventName);
    }

    return this;
  }

  emit(eventName, ...args) {
    const listeners = this.events.get(eventName);

    if (!listeners) {
      return false;
    }

    const listenersToCall = [...listeners];

    for (const entry of listenersToCall) {
      entry.listener(...args);

      if (entry.once) {
        this.off(eventName, entry.listener);
      }
    }
  }

  prependListener(eventName, listener) {
    const listeners = this.events.get(eventName) || [];

    listeners.unshift({ listener, once: false });
    this.events.set(eventName, listeners);

    return this;
  }

  prependOnceListener(eventName, listener) {
    const listeners = this.events.get(eventName) || [];

    listeners.unshift({ listener, once: true });
    this.events.set(eventName, listeners);

    return this;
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
