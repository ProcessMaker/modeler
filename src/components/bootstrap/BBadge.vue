<template>
  <component :is="tag" class="badge" :class="badgeClass" v-bind="$attrs">
    <slot />
  </component>
</template>
<script>
export default {
  name: "BBadge",
  props: {
    tag: { type: String, default: "span" },
    variant: { type: String, default: "secondary" },
    pill: { type: Boolean, default: false }
  },
  computed: {
    badgeClass() {
      return {
        [`badge-${this.variant}`]: true,
        "badge-pill": this.pill
      };
    }
  }
};
</script>
