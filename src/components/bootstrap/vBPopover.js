/** Minimal hover title popover shim for v-b-popover */
export default {
  mounted(el, binding) {
    const value = binding.value;
    const title =
      typeof value === "string"
        ? value
        : value && (value.title || value.content || "");
    if (title) {
      el.setAttribute("title", title);
    }
  },
  updated(el, binding) {
    const value = binding.value;
    const title =
      typeof value === "string"
        ? value
        : value && (value.title || value.content || "");
    if (title) {
      el.setAttribute("title", title);
    }
  }
};
