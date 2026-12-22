<template>
  <div class="card-body" v-bind="$attrs">
    <slot />
  </div>
</template>
<script>
export default {
  name: "BCardBody"
};
</script>
