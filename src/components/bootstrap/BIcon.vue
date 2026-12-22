<template>
  <i :class="iconClass" aria-hidden="true" />
</template>
<script>
export default {
  name: "BIcon",
  props: {
    icon: { type: String, default: "" },
    variant: { type: String, default: null },
    fontScale: { type: [String, Number], default: null }
  },
  computed: {
    iconClass() {
      const name = this.icon
        ? this.icon.startsWith("fa")
          ? this.icon
          : `fa fa-${this.icon}`
        : "";
      return [name, this.variant ? `text-${this.variant}` : null];
    }
  }
};
</script>
