<template>
  <div class="card-footer" v-bind="$attrs">
    <slot />
  </div>
</template>
<script>
export default {
  name: "BCardFooter"
};
</script>
