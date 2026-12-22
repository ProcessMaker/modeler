<template>
  <component
    :is="tag"
    class="dropdown-item"
    :class="{ disabled, active }"
    :href="href"
    :to="to"
    v-bind="$attrs"
    @click="onClick"
  >
    <slot />
  </component>
</template>

<script>
export default {
  name: "BDropdownItem",
  props: {
    href: { type: String, default: null },
    to: { default: null },
    disabled: { type: Boolean, default: false },
    active: { type: Boolean, default: false },
    linkClass: { type: [String, Array, Object], default: null }
  },
  emits: ["click"],
  computed: {
    tag() {
      return this.href || this.to ? "a" : "button";
    }
  },
  methods: {
    onClick(event) {
      if (this.disabled) {
        event.preventDefault();
        return;
      }
      this.$emit("click", event);
    }
  }
};
</script>
