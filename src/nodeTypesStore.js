import { reactive, computed, watch as vueWatch } from 'vue';
import { uniqueId, uniqBy } from 'lodash';
import { BOTTOM } from '@/components/rails/explorer-rail/rankConstants';

/**
 * Lightweight reactive store (Vuex-compatible surface).
 * Using Vue's reactive/computed directly avoids Vuex 4 detached
 * effectScope getter tracking issues with Options API v-show bindings.
 */
const state = reactive({
  nodeTypes: [],
  pinnedNodeTypes: [],
  filteredNodeTypes: [],
  pmBlockNodeTypes: [],
  filteredPmBlockNodeTypes: [],
  explorerOpen: false,
  searchTerm: '',
  selectedNode: null,
  ghostNode: null,
});

const getterFns = {
  getNodeTypes: (s) => s.nodeTypes,
  getPinnedNodeTypes: (s) => s.pinnedNodeTypes,
  getFilteredNodeTypes: (s) => s.filteredNodeTypes,
  getExplorerOpen: (s) => s.explorerOpen,
  getSearchTerm: (s) => s.searchTerm,
  getPmBlockNodeTypes: (s) => s.pmBlockNodeTypes,
  getFilteredPmBlockNodeTypes: (s) => s.filteredPmBlockNodeTypes,
  getSelectedNode: (s) => s.selectedNode,
  getGhostNode: (s) => s.ghostNode,
};

const getterComputed = {};
Object.keys(getterFns).forEach((key) => {
  getterComputed[key] = computed(() => getterFns[key](state));
});

const getters = {};
Object.keys(getterComputed).forEach((key) => {
  Object.defineProperty(getters, key, {
    enumerable: true,
    get() {
      return getterComputed[key].value;
    },
  });
});

const mutations = {
  setNodeTypes(state, nodeTypes) {
    state.nodeTypes = nodeTypes
      .filter((nodeType) => nodeType.control)
      .map((nodeType) => ({
        id: uniqueId('nodeType_'),
        type: nodeType.id,
        icon: nodeType.icon,
        label: nodeType.label,
        bpmnType: nodeType.bpmnType,
        rank: nodeType.rank || BOTTOM,
        items: nodeType.items?.map((item) => ({ ...item, type: item.id })),
      }))
      .sort((node1, node2) => node1.rank - node2.rank);
  },
  setPinnedNodes(state, payload) {
    state.pinnedNodeTypes.push(payload);
    state.pinnedNodeTypes = uniqBy(state.pinnedNodeTypes, 'type');
    state.pinnedNodeTypes.sort((node1, node2) => node1.rank - node2.rank);
  },
  setUnpinNode(state, payload) {
    const nodeIndex = state.pinnedNodeTypes.findIndex((node) => node.type === payload.type);
    state.pinnedNodeTypes.splice(nodeIndex, 1);
  },
  setFilteredNodeTypes(state, searchTerm) {
    const pinnedNodeTypes = state.pinnedNodeTypes;
    const nodeTypes = state.nodeTypes;
    state.searchTerm = searchTerm;
    const allNodes = uniqBy([...pinnedNodeTypes, ...nodeTypes], 'id');
    state.filteredNodeTypes = allNodes.filter((node) => {
      return node.label.toLowerCase().includes(searchTerm.toLowerCase());
    });
  },
  setPmBlockNodeTypes(state, pmBlockNodeTypes) {
    state.pmBlockNodeTypes = pmBlockNodeTypes
      .filter((pmBlockNode) => pmBlockNode.control)
      .map((pmBlockNode) => ({
        id: uniqueId('pmBlockNode_'),
        type: pmBlockNode.id,
        icon: pmBlockNode.icon,
        customIcon: pmBlockNode.customIcon,
        svgIcon: pmBlockNode.svgIcon,
        label: pmBlockNode.label,
        description: pmBlockNode.description,
        bpmnType: pmBlockNode.bpmnType,
        rank: pmBlockNode.rank || BOTTOM,
        items: pmBlockNode.items?.map((item) => ({ ...item, type: item.id })),
      }))
      .sort((node1, node2) => node1.rank - node2.rank);
  },
  setFilteredPmBlockNodeTypes(state, searchTerm) {
    const pmBlockNodeTypes = state.pmBlockNodeTypes;
    state.searchTerm = searchTerm;
    const allNodes = uniqBy([...pmBlockNodeTypes], 'id');
    state.filteredPmBlockNodeTypes = allNodes.filter((node) => {
      return node.label.toLowerCase().includes(searchTerm.toLowerCase());
    });
  },
  clearFilteredNodes(state) {
    state.filteredNodeTypes = [];
    state.searchTerm = '';
  },
  clearFilteredPmBlockNodes(state) {
    state.filteredNodeTypes = [];
    state.filteredPmBlockNodeTypes = [];
    state.searchTerm = '';
  },
  closeExplorer(state) {
    state.explorerOpen = false;
  },
  toggleExplorer(state) {
    state.explorerOpen = !state.explorerOpen;
  },
  setSelectedNode(state, payload) {
    state.selectedNode = payload;
  },
  clearSelectedNode(state) {
    state.selectedNode = null;
  },
  setGhostNode(state, payload) {
    state.ghostNode = payload;
  },
};

function commit(type, payload) {
  const mutation = mutations[type];
  if (!mutation) {
    throw new Error(`[nodeTypesStore] Unknown mutation: ${type}`);
  }
  mutation(state, payload);
}

const actions = {
  getUserPinnedObjects({ commit }) {
    if (window.ProcessMaker?.user?.id === 'standalone') {
      const pinnedNodes = localStorage.pinnedNodes ? JSON.parse(localStorage.pinnedNodes) : [];
      pinnedNodes.forEach((node) => {
        commit('setPinnedNodes', node);
      });
      return;
    }
    const user = window.ProcessMaker.user ? window.ProcessMaker.user.id : '';
    window.ProcessMaker.apiClient.get(`/users/${user}/get_pinnned_controls`)
      .then(({ data }) => {
        data.forEach((node) => {
          commit('setPinnedNodes', node);
        });
      })
      .catch((e) => {
        // eslint-disable-next-line no-console
        console.error(e);
      });
  },
  addUserPinnedObject({ commit, state }, payload) {
    const { fromAlternative, ...pinnedNode } = payload;

    commit('setPinnedNodes', pinnedNode);
    const pinnedNodes = state.pinnedNodeTypes;
    if (window.ProcessMaker?.user?.id === 'standalone') {
      localStorage.pinnedNodes = JSON.stringify(pinnedNodes);
      return;
    }

    if (!fromAlternative) {
      const user = window.ProcessMaker.user ? window.ProcessMaker.user.id : '';
      window.ProcessMaker.apiClient.put(`/users/${user}/update_pinned_controls`, { pinnedNodes })
        .catch((e) => {
          // eslint-disable-next-line no-console
          console.error(e);
        });
    }
  },
  removeUserPinnedObject({ commit, state }, payload) {
    const { fromAlternative, ...nodeToUnpin } = payload;

    commit('setUnpinNode', nodeToUnpin);
    const pinnedNodes = state.pinnedNodeTypes;
    if (window.ProcessMaker?.user?.id === 'standalone') {
      localStorage.pinnedNodes = JSON.stringify(pinnedNodes);
      return;
    }

    if (!fromAlternative) {
      const user = window.ProcessMaker.user ? window.ProcessMaker.user.id : '';
      window.ProcessMaker.apiClient.put(`/users/${user}/update_pinned_controls`, { pinnedNodes })
        .catch((e) => {
          // eslint-disable-next-line no-console
          console.error(e);
        });
    }
  },
};

function dispatch(type, payload) {
  const action = actions[type];
  if (!action) {
    throw new Error(`[nodeTypesStore] Unknown action: ${type}`);
  }
  return action({ commit, state, dispatch, getters }, payload);
}

const store = {
  state,
  getters,
  commit,
  dispatch,
  watch(fn, callback, options) {
    return vueWatch(() => fn(state, getters), callback, options);
  },
};

// Ensure a single instance across Vite prebundles / dynamic imports
if (typeof window !== 'undefined') {
  if (!window.__nodeTypesStore) {
    window.__nodeTypesStore = store;
  }
}

export default (typeof window !== 'undefined' && window.__nodeTypesStore)
  ? window.__nodeTypesStore
  : store;
