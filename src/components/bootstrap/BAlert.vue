<template>
  <div
    v-if="localShow"
    class="alert"
    :class="[`alert-${variant}`, { 'alert-dismissible': dismissible }]"
    role="alert"
  >
    <slot />
    <button
      v-if="dismissible"
      type="button"
      class="close"
      aria-label="Close"
      @click="dismiss"
    >
      <span aria-hidden="true">&times;</span>
    </button>
  </div>
</template>
<script>
export default {
  name: "BAlert",
  props: {
    variant: { type: String, default: "info" },
    show: { type: [Boolean, Number], default: false },
    modelValue: { type: [Boolean, Number], default: undefined },
    dismissible: { type: Boolean, default: false }
  },
  emits: ["update:modelValue", "dismissed", "input"],
  data() {
    return {
      localShow: this.modelValue !== undefined ? Boolean(this.modelValue) : Boolean(this.show)
    };
  },
  watch: {
    show(val) {
      this.localShow = Boolean(val);
    },
    modelValue(val) {
      this.localShow = Boolean(val);
    }
  },
  methods: {
    dismiss() {
      this.localShow = false;
      this.$emit("update:modelValue", false);
      this.$emit("input", false);
      this.$emit("dismissed");
    }
  }
};
</script>
