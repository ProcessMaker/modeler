const modals = new Map();

export function registerModal(id, instance) {
  if (id) {
    modals.set(id, instance);
  }
}

export function unregisterModal(id) {
  if (id) {
    modals.delete(id);
  }
}

export function showModal(id) {
  const modal = modals.get(id);
  if (modal) {
    modal.open();
  }
}

export function hideModal(id) {
  const modal = modals.get(id);
  if (modal) {
    modal.close();
  }
}

export const bvModal = {
  show: showModal,
  hide: hideModal,
  msgBoxConfirm(message) {
    const text = Array.isArray(message) ? message.join("\n") : String(message);
    return Promise.resolve(typeof window === "undefined" ? false : window.confirm(text));
  },
};
