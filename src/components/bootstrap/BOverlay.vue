<template>
  <div class="b-overlay-wrap position-relative">
    <slot />
    <div
      v-if="show"
      class="b-overlay position-absolute w-100 h-100"
      style="top:0;left:0;background:rgba(255,255,255,.7);display:flex;align-items:center;justify-content:center;z-index:10"
    >
      <slot name="overlay">
        <b-spinner />
      </slot>
    </div>
  </div>
</template>
<script>
export default {
  name: "BOverlay",
  props: {
    show: { type: Boolean, default: false },
    opacity: { type: [Number, String], default: 0.85 },
    blur: { type: String, default: null },
    rounded: { type: Boolean, default: false },
    noWrap: { type: Boolean, default: false }
  }
};
</script>
