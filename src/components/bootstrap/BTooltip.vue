<template>
  <span class="b-tooltip-wrap" @mouseenter="show = true" @mouseleave="show = false">
    <slot />
    <span v-if="show" class="tooltip bs-tooltip-top show" role="tooltip" style="position:absolute;z-index:1080">
      <span class="tooltip-inner">
        <slot name="title">{{ title }}</slot>
      </span>
    </span>
  </span>
</template>
<script>
export default {
  name: "BTooltip",
  props: {
    title: { type: String, default: "" },
    target: { type: String, default: null },
    placement: { type: String, default: "top" },
    triggers: { type: String, default: "hover" },
    noninteractive: { type: Boolean, default: false }
  },
  data() {
    return { show: false };
  }
};
</script>
