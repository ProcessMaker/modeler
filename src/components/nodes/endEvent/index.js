import component from './endEvent.vue';
import nameConfigSettings from '@/components/inspectors/nameConfigSettings';
import advancedAccordionConfig from '@/components/inspectors/advancedAccordionConfig';
import documentationAccordionConfig from '@/components/inspectors/documentationAccordionConfig';
import defaultNames from '@/components/nodes/endEvent/defaultNames';

import elementDestination from '@/components/inspectors/endEventElementDestination';
import __asset_0 from '@/assets/toolpanel/end-event.svg';
import __asset_1 from '@/assets/toolpanel/end-event.svg';
import __asset_2 from '@/assets/toolpanel/message-end-event.svg';
import __asset_3 from '@/assets/toolpanel/error-end-event.svg';
import __asset_4 from '@/assets/toolpanel/signal-end-event.svg';
import __asset_5 from '@/assets/toolpanel/terminate-end-event.svg';
const id = 'processmaker-modeler-end-event';

export default {
  id,
  component,
  bpmnType: 'bpmn:EndEvent',
  control: true,
  category: 'BPMN',
  icon: __asset_1,
  label: defaultNames[id],
  rank: 30,
  items: [
    {
      icon: __asset_1,
      label: defaultNames[id],
      control: true,
      rank: 31,
      id: 'processmaker-modeler-end-event',
    },
    {
      icon: __asset_2,
      label: defaultNames['processmaker-modeler-message-end-event'],
      control: true,
      rank: 32,
      id: 'processmaker-modeler-message-end-event',
    },
    {
      icon: __asset_3,
      label: defaultNames['processmaker-modeler-error-end-event'],
      control: true,
      rank: 33,
      id: 'processmaker-modeler-error-end-event',
    },
    {
      icon: __asset_4,
      label: defaultNames['processmaker-modeler-signal-end-event'],
      control: true,
      rank: 34,
      id: 'processmaker-modeler-signal-end-event',
    },
    {
      icon: __asset_5,
      label: defaultNames['processmaker-modeler-terminate-end-event'],
      control: true,
      rank: 35,
      id: 'processmaker-modeler-terminate-end-event',
    },
  ],
  definition(moddle, $t) {
    return moddle.create('bpmn:EndEvent', {
      name: $t(defaultNames[id]),
    });
  },
  diagram(moddle) {
    return moddle.create('bpmndi:BPMNShape', {
      bounds: moddle.create('dc:Bounds', {
        height: 36,
        width: 36,
        x: null,
        y: null,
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
            name: 'inspector-accordion-end-event',
          },
          items: [
            {
              component: 'FormInput',
              config: nameConfigSettings,
            },
            elementDestination,
          ],
        },
        documentationAccordionConfig,
        advancedAccordionConfig,
      ],
    },
  ],
};