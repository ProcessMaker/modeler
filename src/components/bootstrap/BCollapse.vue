<template>
  <div
    :id="id"
    class="collapse"
    :class="{ show: isOpen }"
    :style="isOpen ? null : { display: 'none' }"
  >
    <slot />
  </div>
</template>

<script>
const groups = {};

export default {
  name: "BCollapse",
  inheritAttrs: false,
  props: {
    id: { type: String, default: null },
    visible: { type: Boolean, default: undefined },
    modelValue: { type: Boolean, default: undefined },
    accordion: { type: String, default: null },
    isNav: { type: [Boolean, String], default: false }
  },
  emits: ["update:visible", "update:modelValue", "input"],
  computed: {
    isOpen() {
      if (this.modelValue !== undefined) {
        return Boolean(this.modelValue);
      }
      if (this.visible !== undefined) {
        return Boolean(this.visible);
      }
      // Bootstrap-Vue navbars keep the collapse open unless a toggle closes it.
      return this.isNav === true || this.isNav === "";
    }
  },
  watch: {
    isOpen(value) {
      if (value) {
        this.closeSiblings();
      }
      document.dispatchEvent(new CustomEvent("bv-toggled"));
    }
  },
  mounted() {
    this.onToggle = () => this.toggle();
    this.$el.addEventListener("bv-toggle", this.onToggle);
    if (this.accordion) {
      groups[this.accordion] = groups[this.accordion] || [];
      groups[this.accordion].push(this);
    }
  },
  beforeUnmount() {
    this.$el.removeEventListener("bv-toggle", this.onToggle);
    if (!this.accordion || !groups[this.accordion]) {
      return;
    }
    groups[this.accordion] = groups[this.accordion].filter((item) => item !== this);
  },
  methods: {
    toggle() {
      const next = !this.isOpen;
      this.$emit("update:visible", next);
      this.$emit("update:modelValue", next);
      this.$emit("input", next);
    },
    closeSiblings() {
      (groups[this.accordion] || []).forEach((item) => {
        if (item !== this) {
          item.$emit("update:visible", false);
          item.$emit("update:modelValue", false);
          item.$emit("input", false);
        }
      });
    }
  }
};
</script>
