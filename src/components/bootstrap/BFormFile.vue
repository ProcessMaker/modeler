<template>
  <div class="custom-file">
    <input
      ref="input"
      type="file"
      class="custom-file-input"
      :id="id"
      :disabled="disabled"
      :accept="accept"
      :multiple="multiple"
      v-bind="nativeAttrs"
      @change="onChange"
    >
    <label class="custom-file-label" :for="id">
      {{ labelText }}
    </label>
  </div>
</template>

<script>
import filterNativeAttrs from './nativeAttrs';

export default {
  name: 'BFormFile',
  inheritAttrs: false,
  props: {
    id: { type: String, default: () => `b-form-file-${Math.random().toString(36).slice(2)}` },
    value: { type: [File, Array, String], default: null },
    modelValue: { type: [File, Array, String], default: undefined },
    disabled: { type: Boolean, default: false },
    accept: { type: String, default: '' },
    multiple: { type: Boolean, default: false },
    browseText: { type: String, default: 'Browse' },
    placeholder: { type: String, default: 'Choose file...' },
  },
  emits: ['input', 'update:modelValue', 'change'],
  computed: {
    nativeAttrs() {
      return filterNativeAttrs(this.$attrs);
    },
    currentValue() {
      return this.modelValue !== undefined ? this.modelValue : this.value;
    },
    labelText() {
      const val = this.currentValue;
      if (!val) return this.placeholder;
      if (Array.isArray(val)) {
        return val.map(f => f?.name || f).join(', ') || this.placeholder;
      }
      return val?.name || String(val) || this.placeholder;
    },
  },
  methods: {
    onChange(event) {
      const files = Array.from(event.target.files || []);
      const next = this.multiple ? files : (files[0] || null);
      this.$emit('input', next);
      this.$emit('update:modelValue', next);
      this.$emit('change', next);
    },
  },
};
</script>
