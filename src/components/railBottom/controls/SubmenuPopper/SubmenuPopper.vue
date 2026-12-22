<template>
  <div v-if="data.items" class="submenu-popper-root" ref="root">
    <a
      class="control-submenu-item "
      :alt="data.label"
      :title="$t(data.label)"
      v-b-tooltip.hover.viewport.d50="{ customClass: 'no-pointer-events' }"
      @click.stop="toggle"
    >
      <div class="control-submenu-options">
        <span />
      </div>
      <i v-if="!containsSvg(data.icon)" :class="data.icon" class="fa-lg"/>
      <inline-svg v-else :src="data.icon" />
    </a>
    <div v-if="isOpen" class="control-submenu" ref="menu">
      <ul class="control-submenu-list-wrap">
        <li
          v-for="(item, key) in data.items"
          :class="['control-submenu-list', {'active': selectedItem === item.type}]"
          :key="key"
          @mousedown.stop="$emit('mouseDownSubmenu', $event, item)"
          @mouseup.stop="$emit('mouseUpSubmenu', $event, item)"
          :data-test="item.type"
        >
          <i v-if="!containsSvg(item.icon)" :class="item.icon" class="fa-lg"/>
          <inline-svg v-else :src="item.icon" :alt="item.label" />
          <div class="control-submenu-list-label">
            {{ item.label }}
          </div>
        </li>
      </ul>
    </div>
  </div>
  <a
    v-else
    class="control-submenu-item"
    :alt="data.label"
    :title="$t(data.label)"
    v-b-tooltip.hover.viewport.d50="{ customClass: 'no-pointer-events' }"
  >
    <i v-if="!containsSvg(data.icon)" :class="data.icon" class="fa-lg"/>
    <inline-svg v-else :src="data.icon" />
  </a>
</template>

<script>
import InlineSvg from 'vue-inline-svg';
import iconHelper from '@/mixins/iconHelper';

export default {
  mixins: [iconHelper],
  props: {
    data: { type: Object },
    selectedItem: { type: String },
    popperType: { type: String },
  },
  components: {
    InlineSvg,
  },
  data() {
    return {
      localOpen: false,
    };
  },
  computed: {
    isOpen() {
      return this.popperType === this.data.type || this.localOpen;
    },
  },
  watch: {
    popperType(val) {
      if (val !== this.data.type) {
        this.localOpen = false;
      }
    },
  },
  methods: {
    toggle() {
      this.localOpen = !this.localOpen;
    },
    onDocClick(event) {
      if (!this.$refs.root?.contains(event.target)) {
        this.localOpen = false;
      }
    },
  },
  mounted() {
    document.addEventListener('click', this.onDocClick);
  },
  beforeUnmount() {
    document.removeEventListener('click', this.onDocClick);
  },
};
</script>

<style lang="scss" scoped>
.submenu-popper-root {
  position: relative;
  display: inline-block;
}
.control-submenu {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 10px;
  width: 255px;
  position: absolute;
  bottom: calc(100% + 5px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 20;
  background: #FFFFFF;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  list-style: none;
  &-list-wrap {
    list-style: none;
    margin: 0;
    padding: 0;
    width: 100%;
  }
  &-item {
    display: block;
    min-width: 26px;
    min-height: 26px;
    box-sizing: content-box;
    position: relative;
    & > svg,
    svg {
      width: 24px;
      height: 24px;
    }
    & > i {
      color: #000000;
      padding: 5px;
    }
    &.active {
      background-color: #EBEEF2;
    }
  }
  &-list {
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 12px 5px;
    gap: 8px;
    height: 40px;
    flex: none;
    order: 0;
    align-self: stretch;
    flex-grow: 0;
    border-radius: 4px;
    cursor: pointer;

    &.active {
      background-color: #DEEBFF;

      & svg {
        fill: #1264AA;
      }
    }
    &:hover {
      background-color: #EBEEF2;
    }

    & > svg,
    svg {
      width: 24px;
      height: 24px;
    }
    &-label{
      font-style: normal;
      font-weight: 400;
      font-size: 14px;
      line-height: 21px;
      letter-spacing: -0.02em;
      color: #000000;
    }
  }
  &-options {
    position: absolute;
    top: 0;
    right: 0;
    padding: 3px;
    transform: rotate(47.59deg);
    cursor: pointer;

    & > span {
      display: block;
      width: 4px;
      height: 3px;
      background-color: #44494e;
      clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
      clip-path: padding-box;
    }

    & ~ svg {
      width: 24px;
      height: 24px;
    }
  }
}
</style>
