<script>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import nodeTypesStore from '@/nodeTypesStore';
import FilterNodeTypes from '@/components/rails/explorer-rail/filterNodeTypes/filterNodeTypes.vue';
import NodeTypesLoop from '@/components/rails/explorer-rail/nodeTypesLoop/nodeTypesLoop.vue';
import PmBlocksLoop from '@/components/rails/explorer-rail/pmBlocksLoop/pmBlocksLoop.vue';

export default {
  name: 'ExplorerRail',
  inheritAttrs: false,
  emits: ['close', 'onCreateElement', 'set-cursor'],
  props: {
    explorerExpanded: {
      type: Boolean,
    },
    nodeTypes: {
      type: Array,
    },
    pmBlockNodes: {
      type: Array,
    },
  },
  components: {
    FontAwesomeIcon,
    FilterNodeTypes,
    NodeTypesLoop,
    PmBlocksLoop,
  },
  data() {
    return {
      tabs: [{
        idx: 0,
        label: 'Add Object',
      }, {
        idx: 1,
        label: 'PM Blocks',
      }],
      tabIndex: 0,
    };
  },
  created() {
    nodeTypesStore.commit('setNodeTypes', this.nodeTypes);
    if (!nodeTypesStore.state.explorerOpen) {
      nodeTypesStore.state.explorerOpen = true;
    }
  },
  methods: {
    faTimes() {
      return faTimes;
    },
    /**
     * @param {string} idx
     * @return void
     */
    setTabIndex(idx) {
      if (this.tabIndex === idx) return;
      this.tabIndex = idx;
      this.clearFilteredObjects();
    },
    closeRail() {
      nodeTypesStore.commit('closeExplorer');
      this.clearFilteredObjects();
      this.$emit('close');
    },
    clearFilteredObjects() {
      nodeTypesStore.commit('clearFilteredNodes');
      nodeTypesStore.commit('clearFilteredPmBlockNodes');
    },
  },
};
</script>

<template>
  <div id="explorer-rail" data-test="explorer-rail">
    <div class="rail-menu">
      <ul class="nav nav-tabs tabs--container">
        <li
          v-for="tab in tabs"
          :key="tab.idx"
          class="nav-item"
        >
          <a
            href="#"
            class="nav-link"
            :class="{ active: tab.idx === tabIndex }"
            @click.prevent="setTabIndex(tab.idx)"
          >
            {{ $t(tab.label) }}
          </a>
        </li>
      </ul>
      <div class="close--container" @click="closeRail()">
        <font-awesome-icon :icon="faTimes()"/>
      </div>
    </div>
    <div class="node-types__container" v-show="tabIndex === 0">
      <filter-node-types :type="'object'"/>
      <node-types-loop
        @on-create-element="$emit('onCreateElement', $event)"
        @on-set-cursor="$emit('set-cursor', $event)"
      />
    </div>
    <div class="pm-blocks__container" v-show="tabIndex === 1">
      <filter-node-types :type="'pmBlock'"/>
      <pm-blocks-loop
        @on-create-element="$emit('onCreateElement', $event)"
        @on-set-cursor="$emit('set-cursor', $event)"
      />
    </div>
  </div>
</template>

<style lang="scss" src="./explorer-rail.scss"></style>
