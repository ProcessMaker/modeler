<template>
  <button
    type="button"
    @click.prevent="handleOpen"
    :class="['validate-button', { 'validate-button-active': isOpen }]"
    :title="$t('Auto validate')"
    v-b-tooltip.hover.viewport.d50="{ customClass: 'no-pointer-events' }"
    data-cy="validate-button"
  >
    <inline-svg :src="isOpen ? validateOpenIcon : validateCloseIcon" />
  </button>
</template>

<script>
import InlineSvg from 'vue-inline-svg';
import __asset_0 from '@/assets/topRail/validate-close.svg';
import __asset_1 from '@/assets/topRail/validate-open.svg';

export default {
  components: {
    InlineSvg,
  },
  data() {
    return {
      isOpen: false,
      validateCloseIcon: __asset_0,
      validateOpenIcon: __asset_1,
    };
  },
  methods: {
    /**
     * Show/hide issue button
     */
    handleOpen() {
      this.isOpen = !this.isOpen;

      this.$emit('openIssue', this.isOpen);
    },
  },
  mounted() {
    window.ProcessMaker.EventBus.$on('save-changes-activate-autovalidate', () => {
      this.handleOpen();
    });
  },
};
</script>

<style scoped lang="scss" src="./validateButton.scss"></style>
