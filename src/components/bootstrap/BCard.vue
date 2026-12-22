<template>
  <div class="card" :class="cardClass" v-bind="$attrs">
    <div v-if="hasHeader" class="card-header">
      <slot name="header">{{ header }}</slot>
    </div>
    <template v-if="noBody">
      <slot />
    </template>
    <div v-else class="card-body" :class="bodyClass">
      <h5 v-if="title" class="card-title">{{ title }}</h5>
      <h6 v-if="subTitle" class="card-subtitle mb-2 text-muted">{{ subTitle }}</h6>
      <slot />
    </div>
    <div v-if="hasFooter" class="card-footer">
      <slot name="footer">{{ footer }}</slot>
    </div>
  </div>
</template>

<script>
export default {
  name: "BCard",
  inheritAttrs: false,
  props: {
    header: { type: String, default: null },
    footer: { type: String, default: null },
    title: { type: String, default: null },
    subTitle: { type: String, default: null },
    bgVariant: { type: String, default: null },
    textVariant: { type: String, default: null },
    borderVariant: { type: String, default: null },
    bodyClass: { type: [String, Array, Object], default: null },
    noBody: { type: Boolean, default: false }
  },
  computed: {
    hasHeader() {
      return Boolean(this.header || this.$slots.header);
    },
    hasFooter() {
      return Boolean(this.footer || this.$slots.footer);
    },
    cardClass() {
      return {
        [`bg-${this.bgVariant}`]: this.bgVariant,
        [`text-${this.textVariant}`]: this.textVariant,
        [`border-${this.borderVariant}`]: this.borderVariant
      };
    }
  }
};
</script>
