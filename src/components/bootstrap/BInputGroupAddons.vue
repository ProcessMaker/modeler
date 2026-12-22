<template>
  <div :class="wrapperClass">
    <span class="input-group-text"><slot /></span>
  </div>
</template>
<script>
export default {
  name: "BInputGroupAddon",
  props: {
    append: { type: Boolean, default: false },
    isText: { type: Boolean, default: true }
  },
  computed: {
    wrapperClass() {
      return this.append ? "input-group-append" : "input-group-prepend";
    }
  }
};
</script>
