<template>
  <small class="form-text" :class="textClass"><slot /></small>
</template>
<script>
export default {
  name: "BFormText",
  props: {
    textVariant: { type: String, default: "muted" }
  },
  computed: {
    textClass() {
      return this.textVariant ? `text-${this.textVariant}` : null;
    }
  }
};
</script>
