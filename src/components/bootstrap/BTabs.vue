<template>
  <div class="tabs">
    <ul class="nav" :class="navClasses">
      <slot name="tabs-start" />
      <li
        v-for="(tab, index) in tabComponents"
        :key="index"
        class="nav-item"
      >
        <a
          href="#"
          class="nav-link"
          :class="{ active: index === localIndex, disabled: tab.disabled }"
          @click.prevent="select(index)"
        >
          <component :is="tabTitle(tab)" />
        </a>
      </li>
      <slot name="tabs-end" />
    </ul>
    <div class="tab-content" :class="contentClass">
      <slot />
      <div v-if="!tabComponents.length">
        <slot name="empty" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "BTabs",
  props: {
    modelValue: { type: Number, default: undefined },
    value: { type: Number, default: 0 },
    pills: { type: Boolean, default: false },
    card: { type: Boolean, default: false },
    justified: { type: Boolean, default: false },
    fill: { type: Boolean, default: false },
    vertical: { type: Boolean, default: false },
    lazy: { type: Boolean, default: false },
    navClass: { type: [String, Array, Object], default: null },
    contentClass: { type: [String, Array, Object], default: null }
  },
  emits: ["input", "update:modelValue", "changed"],
  data() {
    return {
      _tabComponents: [],
      tabComponents: [],
      localIndex: this.modelValue !== undefined ? this.modelValue : this.value
    };
  },
  computed: {
    tabs() {
      return this.tabComponents;
    },
    navClasses() {
      return [
        {
          "nav-tabs": !this.pills,
          "nav-pills": this.pills,
          "card-header-tabs": this.card && !this.pills,
          "nav-justified": this.justified,
          "nav-fill": this.fill,
          "flex-column": this.vertical
        },
        this.navClass
      ];
    }
  },
  watch: {
    modelValue(val) {
      if (val !== undefined) {
        this.localIndex = val;
        this.syncTabs();
      }
    },
    value(val) {
      if (this.modelValue === undefined) {
        this.localIndex = val;
        this.syncTabs();
      }
    }
  },
  mounted() {
    this.syncTabs();
  },
  methods: {
    tabTitle(tab) {
      return {
        name: "BTabTitle",
        setup() {
          return () => {
            if (tab.$slots?.title) {
              return tab.$slots.title();
            }
            return tab.title || "";
          };
        }
      };
    },
    registerTab(tab) {
      if (!this._tabComponents.includes(tab)) {
        this._tabComponents.push(tab);
      }
      this.tabComponents = [...this._tabComponents];
      this.syncTabs();
    },
    unregisterTab(tab) {
      this._tabComponents = this._tabComponents.filter((item) => item !== tab);
      this.tabComponents = [...this._tabComponents];
      this.syncTabs();
    },
    syncTabs() {
      this._tabComponents.forEach((tab, index) => {
        tab.localActive = index === this.localIndex;
      });
    },
    select(index) {
      const tab = this._tabComponents[index];
      if (tab?.disabled) {
        return;
      }
      this.localIndex = index;
      this.$emit("input", index);
      this.$emit("update:modelValue", index);
      this.$emit("changed", index);
      this.syncTabs();
    }
  },
  provide() {
    return {
      bTabs: this
    };
  }
};
</script>
