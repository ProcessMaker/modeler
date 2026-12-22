<template>
  <div class="embed-responsive" :class="`embed-responsive-${aspect}`">
    <iframe class="embed-responsive-item" :src="src" v-bind="$attrs" />
  </div>
</template>
<script>
export default {
  name: "BEmbed",
  props: {
    src: { type: String, default: "" },
    type: { type: String, default: "iframe" },
    aspect: { type: String, default: "16by9" }
  }
};
</script>
