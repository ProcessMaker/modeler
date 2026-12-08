<template>
  <div
    v-if="label"
    class="exit-sub-process-float"
    :style="positionStyle"
    role="navigation"
    :aria-label="`${$t('Sub process')}: ${label}`"
    data-test="exit-sub-process-container"
  >
    <button
      type="button"
      class="exit-sub-process-float__back"
      data-test="exit-sub-process"
      v-b-tooltip.hover
      :title="$t('Back to process')"
      :aria-label="$t('Back to process')"
      @click="$emit('exit-sub-process')"
    >
      <i class="fas fa-chevron-left" aria-hidden="true" />
    </button>
    <div class="exit-sub-process-float__divider" aria-hidden="true" />
    <div class="exit-sub-process-float__titles">
      <span class="exit-sub-process-float__subtitle">{{ $t('Sub process') }}</span>
      <span
        class="exit-sub-process-float__title"
        data-test="active-sub-process-label"
        :title="label"
      >
        {{ label }}
      </span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ExitSubProcessButton',
  props: {
    label: {
      type: String,
      default: '',
    },
    positionStyle: {
      type: Object,
      default: () => ({}),
    },
  },
};
</script>

<style scoped lang="scss" src="./exitSubProcessButton.scss" />