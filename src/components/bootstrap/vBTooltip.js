/** Minimal title tooltip shim for v-b-tooltip */
function applyTitle(el, binding) {
  const value = binding.value;
  let title = "";
  if (typeof value === "string") {
    title = value;
  } else if (value && typeof value === "object") {
    title = value.title || value.content || "";
  } else if (el.getAttribute("title")) {
    title = el.getAttribute("title");
  }
  if (title) {
    el.setAttribute("title", title);
  }
}

export default {
  mounted(el, binding) {
    applyTitle(el, binding);
  },
  updated(el, binding) {
    applyTitle(el, binding);
  }
};
