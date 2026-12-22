<template>
  <div class="input-group" :class="sizeClass" v-bind="$attrs">
    <slot name="prepend" />
    <slot />
    <slot name="append" />
  </div>
</template>
<script>
export default {
  name: "BInputGroup",
  props: {
    size: { type: String, default: null },
    prepend: { type: String, default: null },
    append: { type: String, default: null }
  },
  computed: {
    sizeClass() {
      return this.size ? `input-group-${this.size}` : null;
    }
  }
};
</script>
