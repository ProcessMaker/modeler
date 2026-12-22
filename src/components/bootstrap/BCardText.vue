<template>
  <component :is="tag" class="card-text" v-bind="$attrs"><slot /></component>
</template>
<script>
export default {
  name: "BCardText",
  props: { tag: { type: String, default: "p" } }
};
</script>
