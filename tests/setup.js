import createEventBus from '../src/createEventBus';

window.ProcessMaker = window.ProcessMaker || {
  user: { id: 'standalone', lang: 'en' },
  EventBus: createEventBus(),
  apiClient: {
    get: () => Promise.resolve({ data: {} }),
    put: () => Promise.resolve({ data: {} }),
    post: () => Promise.resolve({ data: {} }),
  },
  alert: () => {},
  modeler: { process: { id: 1 } },
};

window.matchMedia = window.matchMedia || function matchMedia() {
  return {
    matches: false,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
  };
};
