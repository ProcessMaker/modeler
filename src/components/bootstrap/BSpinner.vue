<template>
  <div
    :class="spinnerClass"
    role="status"
    :style="{ width: label, height: label }"
  >
    <span class="sr-only">Loading...</span>
  </div>
</template>
<script>
export default {
  name: "BSpinner",
  props: {
    variant: { type: String, default: null },
    type: { type: String, default: "border" },
    small: { type: Boolean, default: false },
    label: { type: String, default: null }
  },
  computed: {
    spinnerClass() {
      return {
        [`spinner-${this.type}`]: true,
        [`text-${this.variant}`]: this.variant,
        [`spinner-${this.type}-sm`]: this.small
      };
    }
  }
};
</script>
