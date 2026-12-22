import sequentialIcon from '@/assets/sequential.svg';
import parallelIcon from '@/assets/parallel.svg';
import loopIcon from '@/assets/loop.svg';

const standardLoop = 'bpmn:StandardLoopCharacteristics';
const multiInstanceLoop = 'bpmn:MultiInstanceLoopCharacteristics';

export default function setupMultiInstanceMarkers(nodeDefinition, markers) {
  const loopCharacteristics = nodeDefinition.get('loopCharacteristics');

  const handledLoopTypes = [
    standardLoop,
    multiInstanceLoop,
  ];

  if (!loopCharacteristics || !handledLoopTypes.includes(loopCharacteristics.$type)) {
    delete markers.bottomCenter.loopCharacteristics;
    return;
  }

  if (loopCharacteristics.$type === standardLoop) {
    markers.bottomCenter.loopCharacteristics = loopIcon;
    return;
  }

  const multiInstanceIcon = loopCharacteristics.isSequential ? sequentialIcon : parallelIcon;
  markers.bottomCenter.loopCharacteristics = multiInstanceIcon;
}
