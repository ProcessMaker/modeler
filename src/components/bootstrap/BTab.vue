<template>
  <div
    v-show="localActive"
    class="tab-pane"
    :class="{ active: localActive, show: localActive }"
    role="tabpanel"
  >
    <slot />
  </div>
</template>

<script>
export default {
  name: "BTab",
  inject: {
    bTabs: { default: null }
  },
  props: {
    title: { type: String, default: "" },
    disabled: { type: Boolean, default: false },
    active: { type: Boolean, default: false }
  },
  data() {
    return {
      localActive: this.active
    };
  },
  watch: {
    active(val) {
      this.localActive = val;
    }
  },
  mounted() {
    this.bTabs?.registerTab(this);
  },
  beforeUnmount() {
    this.bTabs?.unregisterTab(this);
  },
  methods: {
    activate() {
      if (!this.bTabs) {
        this.localActive = true;
        return;
      }
      const index = (this.bTabs._tabComponents || []).indexOf(this);
      if (index >= 0) {
        this.bTabs.select(index);
      }
    }
  }
};
</script>
