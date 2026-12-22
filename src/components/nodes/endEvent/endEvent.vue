<template>
  <crown-config
    :highlighted="highlighted"
    :paper="paper"
    :graph="graph"
    :shape="shape"
    :node="node"
    :nodeRegistry="nodeRegistry"
    :moddle="moddle"
    :collaboration="collaboration"
    :process-node="processNode"
    :plane-elements="planeElements"
    :is-rendering="isRendering"
    :dropdown-data="dropdownData"
    @add-node="$emit('add-node', $event)"

    v-bind="crownBindAttrs"
  />
</template>

<script>
import portsConfig from '@/mixins/portsConfig';
import hideLabelOnDrag from '@/mixins/hideLabelOnDrag';
import { getEventShape } from '../baseStartEvent/eventShape';
import { endColor, endColorStroke } from '@/components/nodeColors';
import CrownConfig from '@/components/crown/crownConfig/crownConfig';
import highlightConfig from '@/mixins/highlightConfig';
import defaultNames from '@/components/nodes/endEvent/defaultNames';
import documentingIcons from '@/mixins/documentingIcons';
import nodeCrownForward from '@/mixins/nodeCrownForward';
import store from '@/store';


export default {
  components: {
    CrownConfig,
  },
  props: [
    'graph',
    'node',
    'id',
    'highlighted',
    'nodeRegistry',
    'moddle',
    'paper',
    'collaboration',
    'processNode',
    'planeElements',
    'isRendering',
  ],
  mixins: [highlightConfig, portsConfig, hideLabelOnDrag, documentingIcons, nodeCrownForward],
  data() {
    return {
      shape: null,
      definition: null,
      dropdownData: [
        {
          label: defaultNames['processmaker-modeler-end-event'],
          nodeType: 'processmaker-modeler-end-event',
        },
        {
          label: defaultNames['processmaker-modeler-message-end-event'],
          nodeType: 'processmaker-modeler-message-end-event',
          dataTest: 'switch-to-message-end-event',
        },
        {
          label: defaultNames['processmaker-modeler-error-end-event'],
          nodeType: 'processmaker-modeler-error-end-event',
          dataTest: 'switch-to-error-end-event',
        },
        {
          label: defaultNames['processmaker-modeler-signal-end-event'],
          nodeType: 'processmaker-modeler-signal-end-event',
          dataTest: 'switch-to-signal-end-event',
        },
        {
          label: defaultNames['processmaker-modeler-terminate-end-event'],
          nodeType: 'processmaker-modeler-terminate-end-event',
          dataTest: 'switch-to-terminate-end-event',
        },
      ],
    };
  },
  watch: {
    'node.definition.name'(name) {
      this.shape.attr('label/text', name);
    },
  },
  mounted() {
    this.shape = getEventShape(store.getters.isForDocumenting);
    this.shape.set('type', 'processmaker.components.nodes.endEvent.Shape');
    const bounds = this.node.diagram.bounds;
    this.shape.position(bounds.get('x'), bounds.get('y'));
    this.shape.resize(bounds.get('width'), bounds.get('height'));
    this.shape.attr({
      body: {
        fill: endColor,
        stroke: endColorStroke,
      },
      label: {
        text: this.node.definition.get('name'),
        refY: '130%',
      },
    });
    this.shape.addTo(this.graph);
    this.shape.component = this;

    this.initDocumentingIcons({ labelX: '30px', labelY: '-4px' });
  },
};
</script>
