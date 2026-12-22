<template>
  <component :is="tag" :class="classes" v-bind="$attrs">
    <slot />
  </component>
</template>

<script>
export default {
  name: "BLayout",
  props: {
    tag: { type: String, default: "div" },
    classes: { type: [String, Array, Object], default: null }
  }
};
</script>
