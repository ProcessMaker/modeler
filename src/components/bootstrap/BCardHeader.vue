<template>
  <div class="card-header" v-bind="$attrs">
    <slot />
  </div>
</template>
<script>
export default {
  name: "BCardHeader"
};
</script>
