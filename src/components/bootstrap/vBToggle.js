function targetOf(binding) {
  return document.getElementById(binding.value);
}

function syncTrigger(el, binding) {
  const target = targetOf(binding);
  const open = Boolean(target && target.classList.contains("show"));
  el.classList.toggle("collapsed", !open);
  el.setAttribute("aria-expanded", open ? "true" : "false");
}

export default {
  mounted(el, binding) {
    const onClick = (event) => {
      event.preventDefault();
      const target = targetOf(binding);
      if (target) {
        target.dispatchEvent(new CustomEvent("bv-toggle"));
      }
    };
    const onToggled = () => syncTrigger(el, binding);
    el.addEventListener("click", onClick);
    document.addEventListener("bv-toggled", onToggled);
    el._bvToggle = { onClick, onToggled };
    syncTrigger(el, binding);
  },
  updated(el, binding) {
    syncTrigger(el, binding);
  },
  unmounted(el) {
    if (!el._bvToggle) {
      return;
    }
    el.removeEventListener("click", el._bvToggle.onClick);
    document.removeEventListener("bv-toggled", el._bvToggle.onToggled);
  }
};
