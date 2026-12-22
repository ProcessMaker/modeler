<template>
  <div class="custom-control custom-radio" :class="{ 'custom-control-inline': inline }">
    <input
      :id="inputId"
      class="custom-control-input"
      type="radio"
      :name="name"
      :value="value"
      :checked="isChecked"
      :disabled="disabled"
      @change="onChange"
    />
    <label class="custom-control-label" :for="inputId"><slot /></label>
  </div>
</template>
<script>
let uid = 0;
export default {
  name: "BFormRadio",
  props: {
    modelValue: { default: undefined },
    checked: { default: undefined },
    value: { default: null },
    name: { type: String, default: null },
    disabled: { type: Boolean, default: false },
    inline: { type: Boolean, default: false },
    id: { type: String, default: null }
  },
  emits: ["input", "update:modelValue", "change"],
  data() {
    return { localId: `b-radio-${++uid}` };
  },
  computed: {
    inputId() {
      return this.id || this.localId;
    },
    current() {
      return this.modelValue !== undefined ? this.modelValue : this.checked;
    },
    isChecked() {
      return this.current === this.value;
    }
  },
  methods: {
    onChange() {
      this.$emit("input", this.value);
      this.$emit("update:modelValue", this.value);
      this.$emit("change", this.value);
    }
  }
};
</script>
