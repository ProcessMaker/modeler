<template>
  <div
    class="custom-control"
    :class="{
      'custom-checkbox': !switchToggle,
      'custom-switch': switchToggle,
      'custom-control-inline': inline,
    }"
  >
    <input
      :id="inputId"
      ref="input"
      v-model="proxy"
      class="custom-control-input"
      type="checkbox"
      :disabled="disabled"
      :value="value"
      :true-value="valueTrue"
      :false-value="valueFalse"
      @change="onChange"
    />
    <label class="custom-control-label" :for="inputId">
      <slot>{{ plainLabel }}</slot>
    </label>
  </div>
</template>

<script>
let uid = 0;

export default {
  name: "BFormCheckbox",
  props: {
    modelValue: { default: undefined },
    checked: { default: undefined },
    value: { default: true },
    uncheckedValue: { default: false },
    disabled: { type: Boolean, default: false },
    inline: { type: Boolean, default: false },
    switch: { type: Boolean, default: false },
    plain: { type: Boolean, default: false },
    id: { type: String, default: null }
  },
  emits: ["input", "update:modelValue", "change"],
  data() {
    return { localId: `b-checkbox-${++uid}` };
  },
  computed: {
    inputId() {
      return this.id || this.localId;
    },
    switchToggle() {
      return this.switch === true || this.switch === "";
    },
    valueTrue() {
      return this.value;
    },
    valueFalse() {
      return this.uncheckedValue;
    },
    plainLabel() {
      return "";
    },
    proxy: {
      get() {
        return this.modelValue !== undefined ? this.modelValue : this.checked;
      },
      set(val) {
        this.$emit("input", val);
        this.$emit("update:modelValue", val);
      }
    }
  },
  methods: {
    onChange(event) {
      const val = event.target.checked ? this.valueTrue : this.valueFalse;
      this.$emit("change", val);
    }
  }
};
</script>
