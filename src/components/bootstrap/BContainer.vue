<template>
  <div :class="fluid ? 'container-fluid' : 'container'" v-bind="$attrs"><slot /></div>
</template>
<script>
export default {
  name: "BContainer",
  props: { fluid: { type: [Boolean, String], default: false } }
};
</script>
