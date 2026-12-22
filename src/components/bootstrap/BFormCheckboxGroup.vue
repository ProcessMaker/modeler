<template>
  <div :class="{ 'form-group': true }">
    <b-form-checkbox
      v-for="(opt, idx) in normalized"
      :key="idx"
      v-model="proxy"
      :value="opt.value"
      :disabled="disabled || opt.disabled"
      :inline="stacked ? false : true"
    >
      {{ opt.text }}
    </b-form-checkbox>
  </div>
</template>

<script>
export default {
  name: "BFormCheckboxGroup",
  props: {
    modelValue: { default: undefined },
    value: { default: undefined },
    options: { type: Array, default: () => [] },
    disabled: { type: Boolean, default: false },
    stacked: { type: Boolean, default: false }
  },
  emits: ["input", "update:modelValue", "change"],
  computed: {
    normalized() {
      return (this.options || []).map((opt) => {
        if (opt && typeof opt === "object") {
          return {
            value: opt.value !== undefined ? opt.value : opt,
            text: opt.text || opt.content || opt.label || String(opt.value),
            disabled: Boolean(opt.disabled)
          };
        }
        return { value: opt, text: String(opt), disabled: false };
      });
    },
    proxy: {
      get() {
        const current = this.modelValue !== undefined ? this.modelValue : this.value;
        return Array.isArray(current) ? current : [];
      },
      set(val) {
        this.$emit("input", val);
        this.$emit("update:modelValue", val);
        this.$emit("change", val);
      }
    }
  }
};
</script>
