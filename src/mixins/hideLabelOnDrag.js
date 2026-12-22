export default {
  props: {
    isActive: Boolean,
  },
  methods: {
    hideLabel(element, newPosition, options) {
      if (!this.isActive || options.movedWithArrowKeys) {
        return;
      }

      this.shape.attr('label/display', 'none');
      this.shape.getEmbeddedCells()
        .filter(element => element.attr('label/text'))
        .forEach((element) => {
          element.attr('label/display', 'none');
        });
    },
    async showLabel() {
      this.shape.attr('label/display', 'initial');
      await this.$nextTick();
      this.shape.once('change:position', this.hideLabel);
    },
  },
  async mounted() {
    await this.$nextTick();

    let armed = false;
    this.shape.listenTo(this.paper, 'element:pointerclick', (cellView) => {
      if (armed || cellView.model !== this.shape) {
        return;
      }
      armed = true;
      this.shape.once('change:position', this.hideLabel);
    });
    this.shape.listenTo(this.paper, 'cell:pointerup blank:pointerup', this.showLabel);
    this.shape.once('change:parent', this.showLabel);
  },
};
