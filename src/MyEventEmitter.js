'use strict';

class MyEventEmitter {
  constructor() {
    this.events = {};
  }
  on(event, listener) {
    if (!(event in this.events)) {
      this.events[event] = [];
    }

    this.events[event].push(listener);
  }
  once(event, listener) {
    const wrapped = (...args) => {
      this.off(event, wrapped);
      listener(...args);
    };

    wrapped.listener = listener;
    this.on(event, wrapped);
  }
  off(event, listener) {
    if (!(event in this.events)) {
      return;
    }

    this.events[event] = this.events[event].filter(
      (argument) => argument !== listener && listener !== argument.listener,
    );
  }
  emit(event, ...args) {
    if (!(event in this.events)) {
      return;
    }

    const copyOfList = [...this.events[event]];

    for (const item of copyOfList) {
      item(...args);
    }
  }
  prependListener(event, listener) {
    if (!(event in this.events)) {
      this.events[event] = [];
    }

    this.events[event].unshift(listener);
  }

  prependOnceListener(event, listener) {
    const wrapped = (...args) => {
      this.off(event, wrapped);
      listener(...args);
    };

    wrapped.listener = listener;
    this.prependListener(event, wrapped);
  }
  removeAllListeners(event) {
    if (event === undefined) {
      this.events = {};
    } else {
      delete this.events[event];
    }
  }
  listenerCount(event) {
    if (!(event in this.events)) {
      return 0;
    }

    return this.events[event].length;
  }
}

module.exports = MyEventEmitter;
