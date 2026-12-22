import { dia, util } from 'jointjs';
import { defaultNodeColor, invalidNodeColor } from '@/components/nodeColors';
import { gridSize } from '@/graph';

export default class PaperManager {
  _paper;
  preventTranslate = false;

  constructor(paper) {
    this._paper = paper;
  }

  static gridSize = gridSize;

  static factory(element, interactiveFunc, model) {
    const defaultPadding = 3;
    const paper = new dia.Paper({
      // Sync rendering: JointJS 3.7 async paper was leaving views in
      // `unmounted` (idle stuck false) so shapes never appeared on the canvas
      // after Vue 3 flush interruptions. Sync avoids that mount stall.
      async: false,
      el: element,
      model,
      sorting: 'sorting-approximate',
      gridSize: PaperManager.gridSize,
      drawGrid: true,
      snapLinks: false, // disable snapping of links
      snapElements: false, // disable snapping of elements
      clickThreshold: 10,
      perpendicularLinks: true,
      interactive: interactiveFunc,
      highlighting: {
        default: { options: { padding: defaultPadding } },
      },
    });

    paper.translate(168, 20);

    return new this(paper);
  }

  get paper() {
    return this._paper;
  }

  get scale() {
    return this._paper.scale();
  }

  set scale(scale) {
    this._paper.scale(scale);
    this._paper.trigger('scale:changed');
  }

  roundToNearestGridMultiple(number) {
    return Math.round(number / PaperManager.gridSize) * PaperManager.gridSize;
  }

  ceilToNearestGridMultiple(number) {
    return Math.ceil(number / PaperManager.gridSize) * PaperManager.gridSize;
  }

  translate(x, y) {
    if (this.preventTranslate) {
      return;
    }

    this._paper.translate(x, y);
    this._paper.trigger('translate:changed');
  }

  addEventHandler(eventName, callback, callbackScope) {
    this._paper.on(eventName, callback, callbackScope);
  }

  addOnceHandler(eventName, callback) {
    this._paper.once(eventName, callback);
  }

  removeEventHandler(eventName, callback, callbackScope) {
    this._paper.off(eventName, callback, callbackScope);
  }

  setPaperDimensions(width, height) {
    this._paper.setDimensions(width, height);
  }

  async performAtomicAction(callback) {
    this._paper.freeze();
    try {
      await callback(this._paper);
    } finally {
      // Always unfreeze — a thrown error previously left the async paper stuck
      // (idle=false, no cell views), so shapes never appeared on the canvas.
      this._paper.unfreeze();
    }
  }

  clientToGridPoint(clientX, clientY) {
    const paperOrigin = this._paper.localToPagePoint(0, 0);
    const scale = this.scale;

    return {
      x: this.roundToNearestGridMultiple((clientX - paperOrigin.x) / scale.sx),
      y: this.roundToNearestGridMultiple((clientY - paperOrigin.y) / scale.sy),
    };
  }

  setStateInvalid() {
    this.paper.drawBackground({ color: invalidNodeColor });
  }

  setStateValid() {
    this.paper.drawBackground({ color: defaultNodeColor });
  }

  awaitScheduledUpdates() {
    if (this._paper._updates.priorities.some(updates => !util.isEmpty(updates))) {
      return new Promise((resolve) => {
        this.addOnceHandler('render:done', resolve);
      });
    }
    return Promise.resolve();
  }

  centerContent() {
    const bbox = this.paper.model.getBBox();

    const paperSize = this.paper.getComputedSize();
    
    const offsetX = (paperSize.width - bbox.width) / 2 - bbox.x;
    const offsetY = (paperSize.height - bbox.height) / 2 - bbox.y;

    this.paper.translate(offsetX, offsetY);
  }

}
