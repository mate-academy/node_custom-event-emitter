'use strict';

class MyEventEmitter {
  constructor() {
    this.events = {};
  }

  on(eventName, listener) {
    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }

    this.events[eventName].push(listener);

    return this;
  }

  once(eventName, listener) {
    const wrapper = (...args) => {
      this.off(eventName, wrapper);
      listener(...args);
    };

    wrapper.listener = listener;

    this.on(eventName, wrapper);

    return this;
  }

  off(eventName, listener) {
    const listeners = this.events[eventName];

    if (!listeners) {
      return this;
    }

    const listenerIndex = listeners.findLastIndex(
      (existingListener) =>
        existingListener === listener || existingListener.listener === listener,
    );

    if (listenerIndex === -1) {
      return this;
    }

    listeners.splice(listenerIndex, 1);

    return this;
  }

  emit(eventName, ...args) {
    const listeners = this.events[eventName];

    if (!listeners?.length) {
      return false;
    }

    [...listeners].forEach((listener) => {
      listener(...args);
    });

    return true;
  }

  prependListener(eventName, listener) {
    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }

    this.events[eventName].unshift(listener);

    return this;
  }

  prependOnceListener(eventName, listener) {
    const wrapper = (...args) => {
      this.off(eventName, wrapper);
      listener(...args);
    };

    wrapper.listener = listener;

    this.prependListener(eventName, wrapper);

    return this;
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
    return this.events[eventName]?.length ?? 0;
  }
}

module.exports = MyEventEmitter;
