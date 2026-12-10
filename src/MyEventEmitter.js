'use strict';

class MyEventEmitter {
  constructor() {
    this.events = new Map();
  }

  addListener(event, listener, prepend, once) {
    if (typeof listener !== 'function') {
      throw new TypeError('The listener must be a function');
    }

    const listeners = this.events.get(event) || [];
    const entry = { listener, once, fired: false };

    if (prepend) {
      listeners.unshift(entry);
    } else {
      listeners.push(entry);
    }

    this.events.set(event, listeners);

    return this;
  }

  on(event, listener) {
    return this.addListener(event, listener, false, false);
  }

  once(event, listener) {
    return this.addListener(event, listener, false, true);
  }

  off(event, listener) {
    if (typeof listener !== 'function') {
      throw new TypeError('The listener must be a function');
    }

    const listeners = this.events.get(event);

    if (listeners) {
      for (let i = listeners.length - 1; i >= 0; i--) {
        if (listeners[i].listener === listener) {
          listeners.splice(i, 1);
          break;
        }
      }

      if (listeners.length === 0) {
        this.events.delete(event);
      }
    }

    return this;
  }

  emit(event, ...args) {
    const listeners = this.events.get(event);

    if (!listeners || listeners.length === 0) {
      if (event === 'error') {
        throw args[0] instanceof Error
          ? args[0]
          : new Error(`Unhandled error: ${String(args[0])}`);
      }

      return false;
    }

    for (const entry of [...listeners]) {
      if (entry.once) {
        if (entry.fired) {
          continue;
        }

        entry.fired = true;

        const current = this.events.get(event);
        const index = current ? current.indexOf(entry) : -1;

        if (index !== -1) {
          current.splice(index, 1);

          if (current.length === 0) {
            this.events.delete(event);
          }
        }
      }

      entry.listener.apply(this, args);
    }

    return true;
  }

  prependListener(event, listener) {
    return this.addListener(event, listener, true, false);
  }

  prependOnceListener(event, listener) {
    return this.addListener(event, listener, true, true);
  }

  removeAllListeners(event) {
    if (arguments.length === 0) {
      this.events.clear();
    } else {
      this.events.delete(event);
    }

    return this;
  }

  listenerCount(event) {
    const listeners = this.events.get(event);

    return listeners ? listeners.length : 0;
  }
}

module.exports = MyEventEmitter;
