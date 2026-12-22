<template>
  <select
    class="form-control"
    :class="sizeClass"
    :value="current"
    :disabled="disabled"
    :multiple="multiple"
    v-bind="nativeAttrs"
    @change="onChange"
  >
    <option v-if="hasEmpty" :value="null">{{ blankText || placeholder }}</option>
    <option
      v-for="(opt, idx) in normalizedOptions"
      :key="idx"
      :value="opt.value"
      :disabled="opt.disabled"
    >
      {{ opt.text }}
    </option>
    <slot />
  </select>
</template>

<script>
import filterNativeAttrs from "./nativeAttrs";

export default {
  name: "BFormSelect",
  inheritAttrs: false,
  props: {
    modelValue: { default: undefined },
    value: { default: undefined },
    options: { type: Array, default: () => [] },
    size: { type: String, default: null },
    disabled: { type: Boolean, default: false },
    multiple: { type: Boolean, default: false },
    placeholder: { type: String, default: null },
    blankText: { type: String, default: null }
  },
  emits: ["input", "update:modelValue", "change"],
  computed: {
    current() {
      return this.modelValue !== undefined ? this.modelValue : this.value;
    },
    sizeClass() {
      return this.size ? `form-control-${this.size}` : null;
    },
    hasEmpty() {
      return Boolean(this.placeholder || this.blankText);
    },
    normalizedOptions() {
      return (this.options || []).map((opt) => {
        if (opt && typeof opt === "object") {
          return {
            value: opt.value !== undefined ? opt.value : opt,
            text: opt.text !== undefined ? opt.text : opt.content !== undefined ? opt.content : opt.label !== undefined ? opt.label : String(opt.value),
            disabled: Boolean(opt.disabled)
          };
        }
        return { value: opt, text: String(opt), disabled: false };
      });
    },
    nativeAttrs() {
      return filterNativeAttrs(this.$attrs);
    }
  },
  methods: {
    onChange(event) {
      let val;
      if (this.multiple) {
        val = Array.from(event.target.selectedOptions).map((o) => o.value);
      } else {
        val = event.target.value;
      }
      this.$emit("input", val);
      this.$emit("update:modelValue", val);
      this.$emit("change", val);
    }
  }
};
</script>
