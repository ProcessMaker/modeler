<template>
  <div v-if="hasText" class="invalid-feedback d-block">
    <slot />
  </div>
</template>

<script>
export default {
  name: "BFormInvalidFeedback",
  computed: {
    hasText() {
      const text = this.$slots.default ? this.$slots.default() : [];
      return text.some((node) => String(node.children || "").trim().length > 0);
    }
  }
};
</script>
