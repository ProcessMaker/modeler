<template>
  <div class="ellipsis-menu-stub" data-cy="ellipsis-menu" v-if="actions && actions.length">
    <button
      type="button"
      class="btn btn-sm btn-link"
      @click="open = !open"
      aria-label="More actions"
    >
      ⋮
    </button>
    <ul v-if="open" class="ellipsis-menu-stub__list">
      <li
        v-for="(action, index) in actions"
        :key="action.value || action.label || index"
      >
        <button
          type="button"
          class="btn btn-sm btn-link"
          @click="onNavigate(action)"
        >
          {{ action.label || action.value }}
        </button>
      </li>
    </ul>
  </div>
</template>

<script>
/**
 * Standalone stub for ProcessMaker's EllipsisMenu (provided by core in production).
 */
export default {
  name: 'EllipsisMenu',
  props: {
    actions: { type: Array, default: () => [] },
    divider: { type: Boolean, default: false },
    lauchpad: { type: Boolean, default: false },
  },
  emits: ['navigate', 'show', 'hide'],
  data() {
    return { open: false };
  },
  watch: {
    open(val) {
      this.$emit(val ? 'show' : 'hide');
    },
  },
  methods: {
    onNavigate(action) {
      this.$emit('navigate', action);
      this.open = false;
    },
  },
};
</script>

<style scoped>
.ellipsis-menu-stub {
  position: relative;
  display: inline-flex;
}
.ellipsis-menu-stub__list {
  position: absolute;
  right: 0;
  top: 100%;
  z-index: 10;
  margin: 0;
  padding: 0.25rem 0;
  list-style: none;
  background: #fff;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  min-width: 10rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}
</style>
