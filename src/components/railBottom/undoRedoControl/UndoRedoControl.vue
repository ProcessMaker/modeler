<template>
  <div class="ur-box">
    <button type="button"
      class="ur-button"
      data-cy="undo-control"
      :disabled="!canUndo"
      v-b-tooltip.hover.viewport.d50="{ customClass: 'no-pointer-events' }"
      :title="$t('Undo')"
      @click="undo"
    >
      <inline-svg :src="undoIcon" />
    </button>

    <button type="button"
      class="ur-button"
      data-cy="redo-control"
      :disabled="!canRedo"
      v-b-tooltip.hover.viewport.d50="{ customClass: 'no-pointer-events' }"
      :title="$t('Redo')"
      @click="redo"
    >
      <inline-svg :src="redoIcon" />
    </button>
  </div>
</template>

<script>
import InlineSvg from 'vue-inline-svg';
import undoRedoStore from '@/undoRedoStore';
import __asset_0 from '@/assets/railBottom/undo.svg';
import __asset_1 from '@/assets/railBottom/redo.svg';

export default {
  components: {
    InlineSvg,
  },
  props: {
    isRendering: {
      type: Boolean,
    },
  },
  data() {
    return {
      undoIcon: __asset_0,
      redoIcon: __asset_1,
    };
  },
  mounted() {
    window.ProcessMaker.EventBus.$on('undo-keyboard-shortcut', this.undo);
    window.ProcessMaker.EventBus.$on('redo-keyboard-shortcut', this.redo);
  },
  beforeUnmount() {
    window.ProcessMaker.EventBus.$off('undo-keyboard-shortcut', this.undo);
    window.ProcessMaker.EventBus.$off('redo-keyboard-shortcut', this.redo);
  },
  watch: {
    canUndo(canUndo) {
      if (!canUndo) {
        window.ProcessMaker.EventBus.$emit('bv::hide::tooltip');
      }
    },
    canRedo(canRedo) {
      if (!canRedo) {
        window.ProcessMaker.EventBus.$emit('bv::hide::tooltip');
      }
    },
  },
  computed: {
    canUndo() {
      return undoRedoStore.getters.canUndo;
    },
    canRedo() {
      return undoRedoStore.getters.canRedo;
    },
  },
  methods: {
    undo() {
      this.$emit('clearSelection');
      if (this.isRendering) {
        return;
      }
      undoRedoStore
        .dispatch('undo')
        .then(() => this.$emit('load-xml'));
    },
    redo() {
      this.$emit('clearSelection');
      if (this.isRendering) {
        return;
      }
      undoRedoStore
        .dispatch('redo')
        .then(() => this.$emit('load-xml'));
    },
  },
};
</script>

<style lang="scss" scoped src="./undoRedoControl.scss"></style>
