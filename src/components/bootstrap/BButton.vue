<template>
  <component
    :is="tag"
    :type="tag === 'button' ? type : null"
    :href="href"
    class="btn"
    :class="classes"
    :disabled="disabled"
    v-bind="$attrs"
    @click="$emit('click', $event)"
  >
    <slot />
  </component>
</template>

<script>
export default {
  name: "BButton",
  inheritAttrs: false,
  props: {
    variant: { type: String, default: "secondary" },
    size: { type: String, default: null },
    disabled: { type: Boolean, default: false },
    type: { type: String, default: "button" },
    href: { type: String, default: null },
    block: { type: Boolean, default: false },
    pill: { type: Boolean, default: false },
    squared: { type: Boolean, default: false }
  },
  emits: ["click"],
  computed: {
    tag() {
      return this.href ? "a" : "button";
    },
    classes() {
      return [
        `btn-${this.variant}`,
        this.size ? `btn-${this.size}` : null,
        { "btn-block": this.block }
      ];
    }
  }
};
</script>
