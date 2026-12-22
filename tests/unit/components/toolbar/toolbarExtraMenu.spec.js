import { shallowMount } from '@vue/test-utils';
import Toolbar from '@/components/toolbar/ToolBar';
import BootstrapPlugin from '@/components/bootstrap';

describe('Toolbar.vue', () => {
  let wrapper;
  const mocks = {
    $t(label) { return label; },
  };
  const stubs = ['b-row', 'b-modal', 'b-btn', 'b-tooltip'];
  const props = {
    canvasDragPosition: {}, // add the expected value or mock data
    cursor: {},             // add the expected value or mock data
    paperManager: {},       // add the expected value or mock data
    isRendering: {},        // add the expected value or mock data
    breadcrumbData: [],     // add the expected value or mock data
    panelsCompressed: {},   // add the expected value or mock data
    validationErrors: {},   // add the expected value or mock data
    warnings: [],           // add the expected value or mock data
    xmlManager: {},         // add the expected value or mock data
    validationBar: {},      // add the expected value or mock data
  };


  describe('combinedMenuActions computed property', () => {
    it('should combine ellipsisMenuActions and extraActions when extraActions are provided', () => {
      const extraActions = [
        {
          value: 'mock-action',
          content: 'Mock Action',
          icon: '',
        },
      ];
      wrapper = shallowMount(Toolbar, {
        props: {
          ...props,
          extraActions,
        },
        global: {
          plugins: [BootstrapPlugin],
          mocks,
          stubs,
        },
      });

      expect(wrapper.vm.combinedMenuActions).toEqual([...wrapper.vm.ellipsisMenuActions, ...extraActions]);
    });

    it('should only return ellipsisMenuActions when no extraActions are provided', () => {
      wrapper = shallowMount(Toolbar, {
        props,
        global: {
          plugins: [BootstrapPlugin],
          mocks,
          stubs,
        },
      });

      expect(wrapper.vm.combinedMenuActions).toEqual(wrapper.vm.ellipsisMenuActions);
    });
  });
});
