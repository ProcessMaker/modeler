import compensationIcon from '@/assets/compensation.svg';

export default function setupCompensationMarker(nodeDefinition, markers) {
  if (!nodeDefinition.isForCompensation) {
    delete markers.bottomCenter.compensation;
    return;
  }

  markers.bottomCenter.compensation = compensationIcon;
}
