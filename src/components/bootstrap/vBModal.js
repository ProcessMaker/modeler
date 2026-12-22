import { showModal } from "./modalRegistry";

/**
 * Click directive shim for v-b-modal="'modalId'" / v-b-modal.modalId
 */
export default {
  mounted(el, binding) {
    const onClick = (event) => {
      event.preventDefault();
      const id =
        (typeof binding.value === "string" && binding.value) ||
        Object.keys(binding.modifiers || {})[0];
      if (id) {
        showModal(id);
      }
    };
    el.addEventListener("click", onClick);
    el._bvModal = { onClick };
  },
  unmounted(el) {
    if (el._bvModal) {
      el.removeEventListener("click", el._bvModal.onClick);
    }
  }
};
