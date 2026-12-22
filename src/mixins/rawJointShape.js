import { isReactive, markRaw, toRaw } from 'vue';

function unwrapJointShape(vm) {
  if (vm.shape && isReactive(vm.shape)) {
    vm.shape = markRaw(toRaw(vm.shape));
  }
}

/**
 * Vue 3 wraps JointJS cells in reactive proxies. JointJS identity checks and
 * Cell.remove() fail on those proxies, which leaves orphan shapes on the graph.
 */
export default {
  watch: {
    shape: {
      immediate: true,
      flush: 'sync',
      handler() {
        unwrapJointShape(this);
      },
    },
  },
  created() {
    unwrapJointShape(this);
  },
};
