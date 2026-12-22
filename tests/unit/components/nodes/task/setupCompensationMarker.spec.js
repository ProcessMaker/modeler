import setupCompensationMarker from '@/components/nodes/task/setupCompensationMarker';
import compensationIcon from '@/assets/compensation.svg';

describe('setupCompensationMarker', () => {
  it('can add a compensation marker', () => {
    const nodeDefinition = {
      isForCompensation: true,
    };
    const markers = {
      bottomCenter: {},
    };

    setupCompensationMarker(nodeDefinition, markers);

    expect(markers.bottomCenter.compensation).toBe(compensationIcon);
  });

  it('removes compensation marker when not for compensation', () => {
    const nodeDefinition = {
      isForCompensation: false,
    };
    const markers = {
      bottomCenter: {
        compensation: compensationIcon,
      },
    };

    setupCompensationMarker(nodeDefinition, markers);

    expect(markers.bottomCenter.compensation).toBeUndefined();
  });
});
