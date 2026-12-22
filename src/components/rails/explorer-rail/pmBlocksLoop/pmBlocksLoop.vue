<script>
import { computed } from 'vue';
import pinIcon from '@/assets/pin-angle.svg';
import pinFillIcon from '@/assets/pin-angle-fill.svg';
import nodeTypesStore from '@/nodeTypesStore';
import clickAndDrop from '@/mixins/clickAndDrop';
import iconHelper from '@/mixins/iconHelper';
import InlineSvg from 'vue-inline-svg';

export default {
  name: 'PmBlocksLoop',
  components: { InlineSvg },
  emits: ['onCreateElement', 'onSetCursor'],
  mixins: [clickAndDrop, iconHelper],
  setup() {
    const pinnedBlocks = computed(() => {
      return nodeTypesStore.state.pinnedNodeTypes.filter((obj) => {
        return obj.type?.includes('processmaker-pm-block');
      });
    });
    const pmBlockNodeTypes = computed(() => nodeTypesStore.state.pmBlockNodeTypes);
    const unpinnedBlocks = computed(() => {
      return pmBlockNodeTypes.value.filter((obj) => !pinnedBlocks.value.some((p) => p.type === obj.type));
    });
    const filteredPmBlockNodes = computed(() => nodeTypesStore.state.filteredPmBlockNodeTypes);
    const searchTerm = computed(() => nodeTypesStore.state.searchTerm);
    return { pinnedBlocks, pmBlockNodeTypes, unpinnedBlocks, filteredPmBlockNodes, searchTerm };
  },
  data() {
    return {
      /** @type {BroadcastChannel} */
      bc: null,
      isAbTestingInstalled: !!window.ProcessMaker?.AbTesting,
      pinIcon,
      pinFillIcon,
      showPin: false,
    };
  },
  created() {
    nodeTypesStore.dispatch('getUserPinnedObjects');

    // Create BroadcastChannel to communicate with other alternatives
    this.bc = new BroadcastChannel('package-ab-testing');

    if (this.isAbTestingInstalled) {
      // Listen for messages from other alternatives
      this.bc.onmessage = (event) => {
        const { data } = event;

        if (data.processId &&
          (data.alternative !== window.ProcessMaker.modeler.alternative ||
            data.processId !== window.ProcessMaker.modeler.process.id)
        ) { // Ignore messages from the same alternative
          const { action, object } = data;

          if (action === 'add-pmb-pin') {
            object.fromAlternative = true;
            // Add pin to the store without sending a message to other alternatives
            this.addPin(object);
          } else if (action === 'remove-pmb-pin') {
            object.fromAlternative = true;
            // Remove pin from the store without sending a message to other alternatives
            this.unPin(object);
          }
        }
      };
    }
  },
  methods: {
    blockAlreadyPinned(object, type) {
      return !!this.pinnedBlocks.find(obj => obj.type === type);
    },
    unPin(object) {
      // If the action is coming from an alternative, don't send a message to other alternatives
      if (this.isAbTestingInstalled && !object.fromAlternative) {
        this.bc.postMessage({
          action: 'remove-pmb-pin',
          processId: window.ProcessMaker.modeler.process.id,
          object,
          alternative: window.ProcessMaker.modeler.alternative,
        });
      }

      this.deselect();
      return nodeTypesStore.dispatch('removeUserPinnedObject', object);
    },
    addPin(object) {
      // If the action is coming from an alternative, don't send a message to other alternatives
      if (this.isAbTestingInstalled && !object.fromAlternative) {
        this.bc.postMessage({
          action: 'add-pmb-pin',
          processId: window.ProcessMaker.modeler.process.id,
          object,
          alternative: window.ProcessMaker.modeler.alternative,
        });
      }

      this.deselect();
      return nodeTypesStore.dispatch('addUserPinnedObject', object);
    },
  },
};
</script>

<template>
  <div id="pmBlockNodeTypesList">
    <div id="filteredPmBlockNodes-container" v-if="filteredPmBlockNodes.length > 0">
      <template v-for="object in filteredPmBlockNodes" :key="object.id">
              <div
          class="node-types__item"
          :data-test="object.type"
          
          @mouseover="showPin = true"
          @mouseleave="showPin = false"
          @mousedown.stop="startDragNewObject($event, object)"
          @mouseup.stop="cancelDragNewObject()"
        >
          <div class="d-flex">
            <i v-if="!object.svgIcon" class="node-types__item__icon" :class="object.customIcon"/>
            <img v-else class="node-types__item__icon" :src="object.svgIcon" :alt="$t(object.label)">
            <label>{{ $t(object.label) }}</label>
            <inline-svg
              v-if="blockAlreadyPinned(object, object.type)"
              :src="pinFillIcon"
              class="pinIcon"
              alt="Unpin Element"
              @click="unPin(object)"
            />
            <inline-svg
              v-else
              :src="pinIcon"
              class="pinIcon"
              alt="Pin Element"
              @click="addPin(object)"
            />
          </div>
        </div>
      </template>
    </div>
    <template v-if="filteredPmBlockNodes.length === 0 && !searchTerm">
      <div class="pinnedBlocks" v-if="pinnedBlocks.length > 0">
        <p>{{ $t('Pinned PM Blocks') }}</p>
        <template v-for="pinnedBlock in pinnedBlocks" :key="pinnedBlock.id">
              <div
            class="node-types__item"
            :data-test="pinnedBlock.type"
            
            @mouseover="showPin = true"
            @mouseleave="showPin = false"
            @mousedown.stop="startDragNewObject($event, pinnedBlock)"
            @mouseup.stop="cancelDragNewObject()"
          >
            <i v-if="!containsSvg(pinnedBlock.icon)" :class="pinnedBlock.customIcon" class="fa-lg"/>
            <img v-else class="node-types__item__icon" :src="pinnedBlock.svgIcon" :alt="$t(pinnedBlock.label)">
            <span>{{ $t(pinnedBlock.label) }}</span>
            <inline-svg
              :src="pinFillIcon"
              class="pinIcon"
              alt="Pin/Unpin Element"
              @click="unPin(pinnedBlock)"
            />
          </div>
        </template>
      </div>
      <div class="objectCategory">
        <p>{{ $t('PM Block Category') }}</p>
        <template v-for="nodeType in unpinnedBlocks" :key="nodeType.id">
              <div
            class="node-types__item"
            :data-test="nodeType.type"
            
            @mouseover="showPin = true"
            @mouseleave="showPin = false"
            @mousedown.stop="startDragNewObject($event, nodeType)"
            @mouseup.stop="cancelDragNewObject()"
          >
            <i v-if="!containsSvg(nodeType.icon)" :class="nodeType.customIcon" class="fa-lg"/>
            <img v-else class="node-types__item__icon" :src="nodeType.svgIcon" :alt="$t(nodeType.label)">
            <span>{{ $t(nodeType.label) }}</span>
            <inline-svg
              :src="pinIcon"
              class="pinIcon"
              alt="Pin/Unpin Element"
              @click="addPin(nodeType)"
            />
          </div>
        </template>
      </div>
    </template>
  </div>
</template>

<style lang="scss">
#pmBlockNodeTypesList {
  .pinnedBlocks {
    margin-bottom: 1rem;
  }
}
.pm-block-node-types {
  &__item {
    display: block;
    padding: 0.5rem 0.3rem;
    border-radius: 4px;
    user-select: none;
    margin-bottom: 8px;
    &:hover {
      background-color: #EBEEF2;
      .pinIcon {
        background-color: #DADDDF;
      }
    }
    &__icon {
      width: 1.5rem;
      height: 1.5rem;
    }
    label {
      max-width: 225px;
      font-size: 14px;
      line-height: 15px;
    }
    span {
      margin-left: 1.6rem;
      font-size: 13px;
      color:#6C757D;
    }
    .pinIcon {
      margin-left: auto;
      border-radius: 4px;
      padding: 0.3rem;
      width: 16px;
      height: 16px;
      box-sizing: content-box;
      cursor: pointer;
    }
  }
}
</style>
