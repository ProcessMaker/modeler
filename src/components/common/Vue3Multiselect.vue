<template>
  <div
    class="multiselect"
    :class="{
      'multiselect--active': isOpen,
      'multiselect--disabled': disabled,
    }"
    :data-test="dataTest"
    tabindex="0"
    @keydown.esc.prevent="deactivate"
  >
    <div class="multiselect__select" @mousedown.prevent="toggle" />
    <div class="multiselect__tags" @mousedown.prevent="toggle">
      <template v-if="multiple">
        <span
          v-for="item in selectedItems"
          :key="optionKey(item)"
          class="multiselect__tag"
        >
          {{ optionLabel(item) }}
          <i class="multiselect__tag-icon" @mousedown.prevent.stop="removeItem(item)" />
        </span>
      </template>
      <span v-else-if="selectedItems[0]" class="multiselect__single">
        <slot name="singleLabel" :option="selectedItems[0]">
          {{ optionLabel(selectedItems[0]) }}
        </slot>
      </span>
      <span v-else-if="!isOpen" class="multiselect__placeholder">
        <slot name="placeholder">{{ placeholder }}</slot>
      </span>
      <input
        v-if="searchable && isOpen"
        ref="search"
        v-model="search"
        class="multiselect__input"
        type="text"
        :placeholder="!selectedItems.length ? placeholder : ''"
        :disabled="disabled"
        @focus="activate"
        @input="onSearchInput"
        @mousedown.stop
      >
    </div>
    <div v-if="isOpen" class="multiselect__content-wrapper">
      <ul class="multiselect__content">
        <li
          v-for="option in filteredOptions"
          :key="optionKey(option)"
          class="multiselect__element"
        >
          <span
            class="multiselect__option"
            :class="{ 'multiselect__option--selected': isSelected(option) }"
            @mousedown.prevent="select(option)"
          >
            <slot name="option" :option="option">
              {{ optionLabel(option) }}
            </slot>
          </span>
        </li>
        <li v-if="!filteredOptions.length" class="multiselect__element">
          <span class="multiselect__option">
            <slot v-if="search" name="noResult">No elements found.</slot>
            <slot v-else name="noOptions">List is empty.</slot>
          </span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Vue3Multiselect',
  inheritAttrs: false,
  props: {
    modelValue: { default: null },
    value: { default: null },
    options: { type: Array, default: () => [] },
    multiple: { type: Boolean, default: false },
    trackBy: { type: String, default: '' },
    label: { type: String, default: '' },
    searchable: { type: Boolean, default: true },
    internalSearch: { type: Boolean, default: true },
    placeholder: { type: String, default: 'Select option' },
    disabled: { type: Boolean, default: false },
    allowEmpty: { type: Boolean, default: true },
    showLabels: { type: Boolean, default: true },
  },
  emits: ['input', 'update:modelValue', 'search-change', 'open', 'close', 'select', 'remove'],
  data() {
    return {
      isOpen: false,
      search: '',
    };
  },
  computed: {
    dataTest() {
      return this.$attrs['data-test'];
    },
    currentValue() {
      return this.modelValue ?? this.value;
    },
    selectedItems() {
      if (this.multiple) {
        return Array.isArray(this.currentValue) ? this.currentValue : [];
      }
      return this.currentValue ? [this.currentValue] : [];
    },
    filteredOptions() {
      if (!this.searchable || !this.internalSearch || !this.search) {
        return this.options;
      }
      const term = this.search.toLowerCase();
      return this.options.filter((option) => this.optionLabel(option).toLowerCase().includes(term));
    },
  },
  mounted() {
    document.addEventListener('mousedown', this.onDocumentMouseDown);
  },
  beforeUnmount() {
    document.removeEventListener('mousedown', this.onDocumentMouseDown);
  },
  methods: {
    optionKey(option) {
      if (option == null) {
        return '';
      }
      if (this.trackBy && typeof option === 'object') {
        return option[this.trackBy];
      }
      return this.optionLabel(option);
    },
    optionLabel(option) {
      if (option == null) {
        return '';
      }
      if (typeof option !== 'object') {
        return String(option);
      }
      if (this.label && option[this.label] != null) {
        return String(option[this.label]);
      }
      return String(option.name || option.label || option.content || option.id || '');
    },
    isSelected(option) {
      const key = this.optionKey(option);
      return this.selectedItems.some((item) => this.optionKey(item) === key);
    },
    emitValue(next) {
      this.$emit('input', next);
      this.$emit('update:modelValue', next);
    },
    select(option) {
      if (this.disabled) {
        return;
      }
      if (this.multiple) {
        const next = this.isSelected(option)
          ? this.selectedItems.filter((item) => this.optionKey(item) !== this.optionKey(option))
          : [...this.selectedItems, option];
        this.emitValue(next);
      } else {
        this.emitValue(option);
        this.deactivate();
      }
      this.$emit('select', option);
    },
    removeItem(option) {
      if (!this.multiple) {
        return;
      }
      this.emitValue(this.selectedItems.filter((item) => this.optionKey(item) !== this.optionKey(option)));
      this.$emit('remove', option);
    },
    toggle() {
      if (this.disabled) {
        return;
      }
      if (this.isOpen) {
        this.deactivate();
      } else {
        this.activate();
      }
    },
    activate() {
      if (this.disabled || this.isOpen) {
        return;
      }
      this.isOpen = true;
      this.$emit('open');
      this.$nextTick(() => this.$refs.search?.focus());
    },
    deactivate() {
      if (!this.isOpen) {
        return;
      }
      this.isOpen = false;
      this.search = '';
      this.$emit('close');
    },
    onSearchInput() {
      this.$emit('search-change', this.search);
    },
    onDocumentMouseDown(event) {
      if (!this.$el.contains(event.target)) {
        this.deactivate();
      }
    },
  },
};
</script>
