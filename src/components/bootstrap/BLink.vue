<template>
  <a :href="href || '#'" :class="{ disabled }" v-bind="$attrs" @click="onClick">
    <slot />
  </a>
</template>
<script>
export default {
  name: "BLink",
  props: {
    href: { type: String, default: null },
    to: { default: null },
    disabled: { type: Boolean, default: false }
  },
  emits: ["click"],
  methods: {
    onClick(e) {
      if (this.disabled) e.preventDefault();
      this.$emit("click", e);
    }
  }
};
</script>
