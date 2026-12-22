import component from './startEvent.vue';
import defaultNames from '../baseStartEvent/defaultNames';
import merge from 'lodash/merge';
import cloneDeep from 'lodash/cloneDeep';
import baseStartEventConfig from '@/components/nodes/baseStartEvent';
import __asset_0 from '@/assets/toolpanel/start-event.svg';
import __asset_1 from '@/assets/toolpanel/start-event.svg';
import __asset_2 from '@/assets/toolpanel/message-start-event.svg';
import __asset_3 from '@/assets/toolpanel/conditional-start-event.svg';
import __asset_4 from '@/assets/toolpanel/signal-start-event.svg';
import __asset_5 from '@/assets/toolpanel/timer-start-event.svg';

const id = 'processmaker-modeler-start-event';

export default merge(cloneDeep(baseStartEventConfig), {
  id,
  component,
  control: true,
  icon: __asset_1,
  label: defaultNames[id],
  rank: 10,
  items: [
    {
      icon: __asset_1,
      label: defaultNames[id],
      control: true,
      bpmnType: 'bpmn:StartEvent',
      rank: 10,
      id: 'processmaker-modeler-start-event',
    },
    {
      icon: __asset_2,
      label: defaultNames['processmaker-modeler-message-start-event'],
      control: true,
      bpmnType: 'bpmn:StartEvent',
      rank: 11,
      id: 'processmaker-modeler-message-start-event',
    },
    {
      icon: __asset_3,
      label: defaultNames['processmaker-modeler-conditional-start-event'],
      control: true,
      bpmnType: 'bpmn:StartEvent',
      rank: 12,
      id: 'processmaker-modeler-conditional-start-event',
    },
    {
      icon: __asset_4,
      label: defaultNames['processmaker-modeler-signal-start-event'],
      control: true,
      bpmnType: 'bpmn:StartEvent',
      rank: 13,
      id: 'processmaker-modeler-signal-start-event',
    },
    {
      icon: __asset_5,
      label: defaultNames['processmaker-modeler-start-timer-event'],
      control: true,
      bpmnType: 'bpmn:StartEvent',
      rank: 14,
      id: 'processmaker-modeler-start-timer-event',

    },
  ],
  definition(moddle, $t) {
    return moddle.create('bpmn:StartEvent', {
      name: $t(defaultNames[id]),
    });
  },
});
