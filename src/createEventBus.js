import mitt from "mitt";

/**
 * Create an event bus with Vue-2-compatible $on/$off/$emit that supports
 * multiple payload arguments (mitt only carries one payload value).
 */
export default function createEventBus() {
  const bus = mitt();

  bus.$on = (event, handler) => {
    const wrapped = (payload) => {
      if (Array.isArray(payload) && payload.__pmMultiArgs) {
        handler(...payload);
      } else {
        handler(payload);
      }
    };
    handler.__pmWrapped = wrapped;
    bus.on(event, wrapped);
  };

  bus.$off = (event, handler) => {
    if (handler && handler.__pmWrapped) {
      bus.off(event, handler.__pmWrapped);
    } else if (handler) {
      bus.off(event, handler);
    } else {
      bus.off(event);
    }
  };

  bus.$emit = (event, ...args) => {
    if (args.length <= 1) {
      bus.emit(event, args[0]);
      return;
    }
    const payload = args.slice();
    Object.defineProperty(payload, "__pmMultiArgs", { value: true });
    bus.emit(event, payload);
  };

  bus.$once = (event, handler) => {
    const onceHandler = (...args) => {
      bus.$off(event, onceHandler);
      handler(...args);
    };
    bus.$on(event, onceHandler);
  };

  return bus;
}
