'use strict';

class MyEventEmitter {
  constructor() {
    this.events = new Map();
  }

  _addListener(eventName, listener, once, prepend = false) {
    const listeners = this.events.get(eventName) || [];

    const entry = { listener, once, fired: false };

    if (prepend) {
      listeners.unshift(entry);
    } else {
      listeners.push(entry);
    }

    this.events.set(eventName, listeners);

    return this;
  }

  _removeEntry(eventName, entry) {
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

  on(eventName, listener) {
    return this._addListener(eventName, listener, false);
  }

  once(eventName, listener) {
    return this._addListener(eventName, listener, true);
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
      if (entry.once) {
        if (entry.fired) {
          continue;
        }

        entry.fired = true;
        this._removeEntry(eventName, entry);
      }

      entry.listener(...args);
    }

    return true;
  }

  prependListener(eventName, listener) {
    return this._addListener(eventName, listener, false, true);
  }

  prependOnceListener(eventName, listener) {
    return this._addListener(eventName, listener, true, true);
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
