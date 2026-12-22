<template>
  <div class="mini-paper-box">
    <button
      type="button"
      class="mini-paper-button"
      :class="miniMapOpen ? 'mini-paper-button-active' : ''"
      data-cy="mini-paper-button"
      @click="miniMapOpen = !miniMapOpen"
      v-b-tooltip.hover
      :title="miniMapOpen ? $t('Hide Mini-Map') : $t('Show Mini-Map')"
    >
      <inline-svg :src="miniMapIcon" />
    </button>

    <mini-paper
      :isOpen="miniMapOpen"
      :paperManager="paperManager"
      :graph="graph"
    />
  </div>
</template>

<script>
import InlineSvg from 'vue-inline-svg';
import MiniPaper from '@/components/miniPaper/MiniPaper.vue';
import __asset_0 from '@/assets/railBottom/mini-map.svg';

export default {
  components: {
    InlineSvg,
    MiniPaper,
  },
  props: {
    paperManager: Object,
    graph: Object,
  },
  data() {
    return {
      miniMapOpen: false,
      miniMapIcon: __asset_0,
    };
  },
};
</script>

<style lang="scss" scoped src="../bottomLeftControl.scss"></style>
