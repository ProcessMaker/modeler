<template>
  <textarea
    class="form-control"
    :value="modelValue !== undefined ? modelValue : value"
    :disabled="disabled"
    :rows="rows"
    v-bind="nativeAttrs"
    @input="onInput"
  />
</template>
<script>
import filterNativeAttrs from "./nativeAttrs";

export default {
  name: "BFormTextarea",
  inheritAttrs: false,
  props: {
    modelValue: { default: undefined },
    value: { default: undefined },
    disabled: { type: Boolean, default: false },
    rows: { type: [Number, String], default: 3 }
  },
  emits: ["input", "update:modelValue"],
  computed: {
    nativeAttrs() {
      return filterNativeAttrs(this.$attrs);
    }
  },
  methods: {
    onInput(e) {
      this.$emit("input", e.target.value);
      this.$emit("update:modelValue", e.target.value);
    }
  }
};
</script>
