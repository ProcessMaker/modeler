<template>
  <component :is="tag" class="list-group" v-bind="$attrs"><slot /></component>
</template>
<script>
export default {
  name: "BListGroup",
  props: { tag: { type: String, default: "div" }, flush: { type: Boolean, default: false } }
};
</script>
