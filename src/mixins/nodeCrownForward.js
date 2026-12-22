/** Strip Modeler’s fallthrough add-node listener; crown re-emits and we forward once. */
export default {
  computed: {
    crownBindAttrs() {
      const attrs = { ...this.$attrs };
      delete attrs.onAddNode;
      delete attrs['onAdd-node'];
      return attrs;
    },
  },
};