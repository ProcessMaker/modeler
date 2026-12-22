<template>
  <component
    :is="tag"
    class="list-group-item"
    :class="itemClass"
    v-bind="$attrs"
    @click="$emit('click', $event)"
  >
    <slot />
  </component>
</template>
<script>
export default {
  name: "BListGroupItem",
  props: {
    tag: { type: String, default: "div" },
    active: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    button: { type: Boolean, default: false },
    href: { type: String, default: null },
    variant: { type: String, default: null }
  },
  emits: ["click"],
  computed: {
    itemClass() {
      return {
        active: this.active,
        disabled: this.disabled,
        [`list-group-item-${this.variant}`]: this.variant
      };
    }
  }
};
</script>
