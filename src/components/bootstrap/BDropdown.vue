<template>
  <div ref="root" class="dropdown b-dropdown" :class="{ show: open }">
    <button
      ref="toggle"
      class="btn"
      :class="toggleClasses"
      type="button"
      :disabled="disabled"
      aria-haspopup="true"
      :aria-expanded="open ? 'true' : 'false'"
      @click.stop="toggle"
    >
      <slot name="button-content">{{ text }}</slot>
    </button>
    <teleport to="body">
      <div
        v-if="open"
        ref="menu"
        class="dropdown-menu show"
        :class="menuClasses"
        :style="menuStyle"
        @click="onMenuClick"
      >
        <slot />
      </div>
    </teleport>
  </div>
</template>

<script>
export default {
  name: "BDropdown",
  inheritAttrs: false,
  props: {
    text: { type: String, default: "" },
    variant: { type: String, default: "secondary" },
    size: { type: String, default: null },
    disabled: { type: Boolean, default: false },
    right: { type: Boolean, default: false },
    dropleft: { type: Boolean, default: false },
    dropright: { type: Boolean, default: false },
    dropup: { type: Boolean, default: false },
    noCaret: { type: Boolean, default: false },
    toggleClass: { type: [String, Array, Object], default: null },
    menuClass: { type: [String, Array, Object], default: null },
    boundary: { type: [String, Object], default: "scrollParent" }
  },
  emits: ["show", "shown", "hide", "hidden", "toggle"],
  data() {
    return {
      open: false,
      menuStyle: {
        position: "fixed",
        zIndex: 1050,
        top: "0px",
        left: "0px"
      }
    };
  },
  computed: {
    toggleClasses() {
      return [
        `btn-${this.variant}`,
        this.size ? `btn-${this.size}` : null,
        this.noCaret ? null : "dropdown-toggle",
        this.toggleClass
      ];
    },
    menuClasses() {
      return [
        this.right ? "dropdown-menu-right" : null,
        this.menuClass
      ];
    }
  },
  watch: {
    open(value) {
      if (value) {
        this.$emit("show");
        this.$nextTick(() => {
          this.positionMenu();
          this.$emit("shown");
        });
      } else {
        this.$emit("hide");
        this.$emit("hidden");
      }
    }
  },
  mounted() {
    this.onDocumentMouseDown = (event) => this.handleDocumentMouseDown(event);
    this.onWindowChange = () => {
      if (this.open) this.positionMenu();
    };
    document.addEventListener("mousedown", this.onDocumentMouseDown, true);
    window.addEventListener("resize", this.onWindowChange);
    window.addEventListener("scroll", this.onWindowChange, true);
  },
  beforeUnmount() {
    document.removeEventListener("mousedown", this.onDocumentMouseDown, true);
    window.removeEventListener("resize", this.onWindowChange);
    window.removeEventListener("scroll", this.onWindowChange, true);
  },
  methods: {
    toggle() {
      if (this.disabled) return;
      this.open = !this.open;
      this.$emit("toggle", this.open);
    },
    close() {
      this.open = false;
    },
    handleDocumentMouseDown(event) {
      if (!this.open) return;
      const root = this.$refs.root;
      const menu = this.$refs.menu;
      if (root && root.contains(event.target)) return;
      if (menu && menu.contains(event.target)) return;
      this.close();
    },
    onMenuClick(event) {
      const target = event.target;
      if (target && target.closest && target.closest("input, textarea, select, .dropdown-header")) {
        return;
      }
      this.close();
    },
    positionMenu() {
      const toggle = this.$refs.toggle;
      const menu = this.$refs.menu;
      if (!toggle || !menu) return;
      const btn = toggle.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      let top = btn.bottom;
      let left = btn.left;

      if (this.dropleft) {
        top = btn.top;
        left = btn.left - menuRect.width;
      } else if (this.dropright) {
        top = btn.top;
        left = btn.right;
      } else if (this.dropup) {
        top = btn.top - menuRect.height;
        left = this.right ? btn.right - menuRect.width : btn.left;
      } else if (this.right) {
        left = btn.right - menuRect.width;
      }

      if (left + menuRect.width > window.innerWidth - 8) {
        left = Math.max(8, window.innerWidth - menuRect.width - 8);
      }
      if (left < 8) left = 8;
      if (top + menuRect.height > window.innerHeight - 8) {
        top = Math.max(8, btn.top - menuRect.height);
      }
      if (top < 8) top = 8;

      this.menuStyle = {
        position: "fixed",
        zIndex: 1050,
        display: "block",
        top: `${Math.round(top)}px`,
        left: `${Math.round(left)}px`
      };
    }
  }
};
</script>
