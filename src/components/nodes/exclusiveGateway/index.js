import component from './exclusiveGateway.vue';
import nameConfigSettings from '@/components/inspectors/nameConfigSettings';
import advancedAccordionConfig from '@/components/inspectors/advancedAccordionConfig';
import documentationAccordionConfig from '@/components/inspectors/documentationAccordionConfig';
import defaultNames from '@/components/nodes/gateway/defaultNames';
import __asset_0 from '@/assets/toolpanel/generic-gateway.svg';
import __asset_1 from '@/assets/toolpanel/exclusive-gateway.svg';
import __asset_2 from '@/assets/toolpanel/inclusive-gateway.svg';
import __asset_3 from '@/assets/toolpanel/parallel-gateway.svg';
import __asset_4 from '@/assets/toolpanel/event-based-gateway.svg';

const id = 'processmaker-modeler-exclusive-gateway';

export default {
  id,
  component,
  bpmnType: 'bpmn:ExclusiveGateway',
  control: true,
  category: 'BPMN',
  icon: __asset_0,
  label: 'Gateway',
  rank: 50,
  items: [
    {
      icon: __asset_1,
      label: 'Exclusive Gateway',
      control: true,
      rank: 51,
      id: 'processmaker-modeler-exclusive-gateway',
    },
    {
      icon: __asset_2,
      label: 'Inclusive Gateway',
      control: true,
      rank: 52,
      id: 'processmaker-modeler-inclusive-gateway',
    },
    {
      icon: __asset_3,
      label: 'Parallel Gateway',
      control: true,
      rank: 53,
      id: 'processmaker-modeler-parallel-gateway',
    },
    {
      icon: __asset_4,
      label: 'Event Based Gateway',
      control: true,
      rank: 54,
      id: 'processmaker-modeler-event-based-gateway',
    },
  ],
  definition(moddle, $t) {
    return moddle.create('bpmn:ExclusiveGateway', {
      name: $t(defaultNames[id]),
    });
  },
  diagram(moddle) {
    return moddle.create('bpmndi:BPMNShape', {
      bounds: moddle.create('dc:Bounds', {
        height: 36,
        width: 36,
      }),
    });
  },
  inspectorConfig: [
    {
      name: defaultNames[id],
      items: [
        {
          component: 'FormAccordion',
          container: true,
          config: {
            initiallyOpen: true,
            label: 'Properties',
            icon: 'cog',
            name: 'inspector-accordion-exlcusive-gateway',
          },
          items: [
            {
              component: 'FormInput',
              config: nameConfigSettings,
            },
          ],
        },
        documentationAccordionConfig,
        advancedAccordionConfig,
      ],
    },
  ],
};
