<script>
import { computed } from 'vue';
import pinIcon from '@/assets/pin-angle.svg';
import pinFillIcon from '@/assets/pin-angle-fill.svg';
import nodeTypesStore from '@/nodeTypesStore';
import clickAndDrop from '@/mixins/clickAndDrop';
import iconHelper from '@/mixins/iconHelper';
import InlineSvg from 'vue-inline-svg';

export default {
  name: 'NodeTypesLoop',
  components: { InlineSvg },
  emits: ['onCreateElement', 'onSetCursor'],
  mixins: [clickAndDrop, iconHelper],
  setup() {
    const pinnedObjects = computed(() => {
      return nodeTypesStore.state.pinnedNodeTypes.filter((obj) => {
        return !obj.type?.includes('processmaker-pm-block');
      });
    });
    const objects = computed(() => nodeTypesStore.state.nodeTypes);
    const unpinnedObjects = computed(() => {
      return objects.value.filter((obj) => !pinnedObjects.value.some((p) => p.type === obj.type));
    });
    const filteredNodes = computed(() => nodeTypesStore.state.filteredNodeTypes);
    const searchTerm = computed(() => nodeTypesStore.state.searchTerm);
    return { pinnedObjects, objects, unpinnedObjects, filteredNodes, searchTerm };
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
        const { processId, alternative, action, object } = data;
        const { modeler } = window.ProcessMaker;

        if (processId && (alternative !== modeler.alternative || processId !== modeler.process.id)) {
          if (object) {
            object.fromAlternative = true;
          }

          const actions = {
            'add-pin': () => this.addPin(object),
            'remove-pin': () => this.unPin(object),
          };

          if (actions[action]) {
            actions[action]();
          }
        }
      };
    }
  },
  methods: {
    nodeTypeAlreadyPinned(object, type) {
      return !!this.pinnedObjects.find(obj => obj.type === type);
    },
    handlePin(action, object) {
      // If the action is coming from an alternative, don't send a message to other alternatives
      if (this.isAbTestingInstalled && !object.fromAlternative) {
        this.bc.postMessage({
          action: `${action}-pin`,
          processId: window.ProcessMaker.modeler.process.id,
          object,
          alternative: window.ProcessMaker.modeler.alternative,
        });
      }

      this.deselect();
      return nodeTypesStore.dispatch(`${action}UserPinnedObject`, object);
    },
    unPin(object) {
      return this.handlePin('remove', object);
    },
    addPin(object) {
      return this.handlePin('add', object);
    },
  },
};
</script>

<template>
  <div id="nodeTypesList">
    <div id="filteredNodes-container" v-if="filteredNodes.length > 0">
      <template v-for="object in filteredNodes" :key="object.id">
              <div
          class="node-types__item"
          :class="{'node-types__item__highlight': object.type === 'processmaker-ai-assistant'}"
          :data-test="object.type"
          
          @mouseover="showPin = true"
          @mouseleave="showPin = false"
          @mousedown.stop="startDragNewObject($event, object)"
          @mouseup.stop="cancelDragNewObject()"
        >
          <i v-if="!containsSvg(object.icon)" :class="object.icon" class="fa-lg"/>
          <inline-svg v-else class="node-types__item__icon" :src="object.icon" :alt="$t(object.label)" />
          <span>{{ $t(object.label) }}</span>
          <inline-svg
            v-if="nodeTypeAlreadyPinned(object, object.type)"
            :src="pinFillIcon"
            class="pinIcon"
            alt="Unpin Element"
            @click="unPin(object)"
            @mousedown.stop="cancelDragNewObject()"
          />
          <inline-svg
            v-else
            :src="pinIcon"
            class="pinIcon"
            alt="Pin Element"
            @click="addPin(object)"
            @mousedown.stop="cancelDragNewObject()"
          />
        </div>
      </template>
    </div>
    <template v-if="filteredNodes.length === 0 && !searchTerm">
      <div class="pinnedObjects" v-if="pinnedObjects.length > 0">
        <p>{{ $t('Pinned Objects') }}</p>
        <template v-for="pinnedObject in pinnedObjects" :key="pinnedObject.id">
              <div
            class="node-types__item"
            :class="{'node-types__item__highlight': pinnedObject.type === 'processmaker-ai-assistant'}"
            :data-test="pinnedObject.type"
            
            @mouseover="showPin = true"
            @mouseleave="showPin = false"
            @mousedown.stop="startDragNewObject($event, pinnedObject)"
            @mouseup.stop="cancelDragNewObject()"
          >
            <i v-if="!containsSvg(pinnedObject.icon)" :class="pinnedObject.icon" class="fa-lg"/>
            <inline-svg v-else class="node-types__item__icon" :src="pinnedObject.icon" :alt="$t(pinnedObject.label)" />
            <span>{{ $t(pinnedObject.label) }}</span>
            <inline-svg
              :src="pinFillIcon"
              class="pinIcon"
              alt="Pin/Unpin Element"
              @click="unPin(pinnedObject)"
              @mousedown.stop="cancelDragNewObject()"
            />
          </div>
        </template>
      </div>
      <div class="objectCategory">
        <p>{{ $t('Object Category') }}</p>
        <template v-for="nodeType in unpinnedObjects" :key="nodeType.id">
              <div
            class="node-types__item"
            :class="{'node-types__item__highlight': nodeType.type === 'processmaker-ai-assistant'}"
            :data-test="nodeType.type"
            
            @mouseover="showPin = true"
            @mouseleave="showPin = false"
            @mousedown.stop="startDragNewObject($event, nodeType)"
            @mouseup.stop="cancelDragNewObject()"
          >
            <i v-if="!containsSvg(nodeType.icon)" :class="nodeType.icon" class="fa-lg"/>
            <inline-svg v-else class="node-types__item__icon" :src="nodeType.icon" :alt="$t(nodeType.label)" />
            <span>{{ $t(nodeType.label) }}</span>
            <inline-svg
              :src="pinIcon"
              class="pinIcon"
              alt="Pin/Unpin Element"
              @click="addPin(nodeType)"
              @mousedown.stop="cancelDragNewObject()"
            />
          </div>
        </template>
      </div>
    </template>
  </div>
</template>

<style lang="scss">
#nodeTypesList {
  .pinnedObjects {
    margin-bottom: 1rem;
  }
}
.node-types {
  &__item {
    display: flex;
    padding: 0.5rem 0.3rem;
    align-items: center;
    border-radius: 4px;
    user-select: none;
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
    &__highlight {
      background-color: #FFF4D3;
    }
    span {
      margin-left: 0.8rem;
      font-size: 13px;
      line-height: 19px;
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
