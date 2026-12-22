<template>
  <div class="row" :class="rowClass" v-bind="$attrs">
    <slot />
  </div>
</template>

<script>
export default {
  name: "BRow",
  inheritAttrs: false,
  props: {
    alignV: { type: String, default: null },
    alignH: { type: String, default: null },
    alignContent: { type: String, default: null },
    noGutters: { type: Boolean, default: false }
  },
  computed: {
    rowClass() {
      return {
        "no-gutters": this.noGutters,
        [`align-items-${this.alignV}`]: this.alignV,
        [`justify-content-${this.alignH}`]: this.alignH,
        [`align-content-${this.alignContent}`]: this.alignContent
      };
    }
  }
};
</script>
