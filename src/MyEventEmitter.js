'use strict';

class MyEventEmitter {
  constructor() {
    this.events = new Map();
  }

  on(eventName, listener) {
    if (!this.events.has(eventName)) {
      this.events.set(eventName, []);
    }

    this.events.get(eventName).push(listener);

    return this;
  }

  once(eventName, listener) {
    let fired = false;

    const wrapper = (...args) => {
      if (fired) {
        return;
      }

      fired = true;

      this.off(eventName, wrapper);
      listener.call(this, ...args);
    };

    wrapper.listener = listener;

    this.on(eventName, wrapper);

    return this;
  }

  off(eventName, listener) {
    const listeners = this.events.get(eventName);

    if (!listeners) {
      return this;
    }

    const index = listeners.findLastIndex(
      (fn) => fn === listener || fn.listener === listener,
    );

    if (index !== -1) {
      listeners.splice(index, 1);

      if (listeners.length === 0) {
        this.events.delete(eventName);
      }
    }

    return this;
  }

  emit(eventName, ...args) {
    const listeners = this.events.get(eventName);

    if (!listeners || listeners.length === 0) {
      return false;
    }

    [...listeners].forEach((listener) => listener.call(this, ...args));

    return true;
  }

  prependListener(eventName, listener) {
    if (!this.events.has(eventName)) {
      this.events.set(eventName, []);
    }

    this.events.get(eventName).unshift(listener);

    return this;
  }

  prependOnceListener(eventName, listener) {
    let fired = false;

    const wrapper = (...args) => {
      if (fired) {
        return;
      }

      fired = true;

      this.off(eventName, wrapper);
      listener.call(this, ...args);
    };

    wrapper.listener = listener;

    this.prependListener(eventName, wrapper);

    return this;
  }

  removeAllListeners(eventName) {
    if (eventName !== undefined) {
      this.events.delete(eventName);
    } else {
      this.events.clear();
    }

    return this;
  }

  listenerCount(eventName) {
    return this.events.get(eventName)?.length ?? 0;
  }
}

module.exports = MyEventEmitter;
