<template>
  <input
    class="form-control"
    :class="sizeClass"
    :type="type"
    :value="modelValue !== undefined ? modelValue : value"
    :disabled="disabled"
    :readonly="readonly"
    :placeholder="placeholder"
    v-bind="nativeAttrs"
    @input="onInput"
    @change="onChange"
  />
</template>

<script>
import filterNativeAttrs from "./nativeAttrs";

export default {
  name: "BFormInput",
  inheritAttrs: false,
  props: {
    modelValue: { default: undefined },
    value: { default: undefined },
    type: { type: String, default: "text" },
    size: { type: String, default: null },
    disabled: { type: Boolean, default: false },
    readonly: { type: Boolean, default: false },
    placeholder: { type: String, default: null }
  },
  emits: ["input", "update:modelValue", "change"],
  computed: {
    sizeClass() {
      return this.size ? `form-control-${this.size}` : null;
    },
    nativeAttrs() {
      return filterNativeAttrs(this.$attrs);
    }
  },
  methods: {
    onInput(event) {
      const val = event.target.value;
      this.$emit("input", val);
      this.$emit("update:modelValue", val);
    },
    onChange(event) {
      this.$emit("change", event.target.value);
    }
  }
};
</script>
