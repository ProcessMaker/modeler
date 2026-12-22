<template>
  <teleport to="body">
    <div
      v-if="isVisible"
      :id="id"
      ref="popover"
      class="popover fade show b-popover"
      :class="[placementClass, customClass]"
      role="tooltip"
      :style="popoverStyle"
      @mousedown.stop
    >
      <div class="arrow" />
      <h3 v-if="title || $slots.title" class="popover-header">
        <slot name="title">{{ title }}</slot>
      </h3>
      <div class="popover-body">
        <slot />
      </div>
    </div>
  </teleport>
</template>

<script>
const HIDE_EVENT = "bv::hide::popover";

export default {
  name: "BPopover",
  inheritAttrs: false,
  props: {
    id: { type: String, default: null },
    show: { type: Boolean, default: undefined },
    modelValue: { type: Boolean, default: undefined },
    value: { type: Boolean, default: undefined },
    target: { type: [String, Object, Function], default: null },
    title: { type: String, default: "" },
    triggers: { type: [String, Array], default: "click" },
    placement: { type: String, default: "right" },
    customClass: { type: [String, Object, Array], default: null },
    container: { type: [String, Object], default: null },
    boundary: { type: [String, Object], default: "scrollParent" },
    offset: { type: [Number, String], default: 0 },
    delay: { type: [Number, Object], default: 0 },
    disabled: { type: Boolean, default: false }
  },
  emits: ["input", "update:modelValue", "update:show", "show", "shown", "hide", "hidden"],
  data() {
    return {
      internalShow: false,
      boundEl: null,
      popoverStyle: {
        position: "fixed",
        zIndex: 1060,
        top: "0px",
        left: "0px"
      }
    };
  },
  computed: {
    controlledValue() {
      if (typeof this.show === "boolean") return this.show;
      if (typeof this.modelValue === "boolean") return this.modelValue;
      if (typeof this.value === "boolean") return this.value;
      return undefined;
    },
    isControlled() {
      return this.controlledValue !== undefined;
    },
    isVisible() {
      if (this.disabled) return false;
      if (this.isControlled) return this.controlledValue;
      return this.internalShow;
    },
    triggerList() {
      if (Array.isArray(this.triggers)) {
        return this.triggers.map((item) => String(item).trim()).filter(Boolean);
      }
      return String(this.triggers || "")
        .split(/\s+/)
        .map((item) => item.trim())
        .filter(Boolean);
    },
    placementClass() {
      const placement = this.placement || "bottom";
      if (placement.startsWith("top")) return "bs-popover-top";
      if (placement.startsWith("left")) return "bs-popover-left";
      if (placement.startsWith("right")) return "bs-popover-right";
      return "bs-popover-bottom";
    },
    offsetPx() {
      const value = Number(this.offset);
      return Number.isFinite(value) ? value : 0;
    }
  },
  watch: {
    isVisible: {
      immediate: true,
      handler(value, previous) {
        if (value === previous) return;
        if (value) {
          this.$emit("show");
          this.$nextTick(() => {
            this.updatePosition();
            this.$emit("shown");
          });
        } else if (previous) {
          this.$emit("hide");
          this.$emit("hidden");
        }
      }
    },
    target() {
      this.bindTarget();
    },
    triggers() {
      this.bindTarget();
    }
  },
  mounted() {
    this.bindTarget();
    this.$nextTick(() => this.bindTarget());
    this.onWindowChange = () => {
      if (this.isVisible) this.updatePosition();
    };
    this.onDocumentMouseDown = (event) => this.handleDocumentMouseDown(event);
    this.onHideAll = (event) => this.handleHideAll(event);
    window.addEventListener("resize", this.onWindowChange);
    window.addEventListener("scroll", this.onWindowChange, true);
    document.addEventListener("mousedown", this.onDocumentMouseDown, true);
    this.listenHideAll();
  },
  updated() {
    this.bindTarget();
    if (this.isVisible) {
      this.$nextTick(() => this.updatePosition());
    }
  },
  beforeUnmount() {
    this.unbindTarget();
    window.removeEventListener("resize", this.onWindowChange);
    window.removeEventListener("scroll", this.onWindowChange, true);
    document.removeEventListener("mousedown", this.onDocumentMouseDown, true);
    this.unlistenHideAll();
  },
  methods: {
    resolveElement(value) {
      if (!value) return null;
      if (typeof value === "function") return this.resolveElement(value());
      if (typeof value === "string") {
        const selector = value.startsWith("#") ? value : `#${value}`;
        try {
          return document.querySelector(selector);
        } catch (error) {
          return document.getElementById(value);
        }
      }
      if (value.nodeType === 1) return value;
      if (value.$el && value.$el.nodeType === 1) return value.$el;
      if (Array.isArray(value)) return this.resolveElement(value[0]);
      return null;
    },
    bindTarget() {
      if (typeof document === "undefined") return;
      const element = this.resolveElement(this.target);
      if (element === this.boundEl) return;
      this.unbindTarget();
      this.boundEl = element;
      if (!this.boundEl) return;
      if (this.triggerList.includes("click")) {
        this.boundEl.addEventListener("click", this.onTargetClick);
      }
      if (this.triggerList.includes("hover")) {
        this.boundEl.addEventListener("mouseenter", this.onTargetEnter);
        this.boundEl.addEventListener("mouseleave", this.onTargetLeave);
      }
      if (this.triggerList.includes("focus")) {
        this.boundEl.addEventListener("focus", this.onTargetFocus, true);
        this.boundEl.addEventListener("blur", this.onTargetBlur, true);
      }
    },
    unbindTarget() {
      if (!this.boundEl) return;
      this.boundEl.removeEventListener("click", this.onTargetClick);
      this.boundEl.removeEventListener("mouseenter", this.onTargetEnter);
      this.boundEl.removeEventListener("mouseleave", this.onTargetLeave);
      this.boundEl.removeEventListener("focus", this.onTargetFocus, true);
      this.boundEl.removeEventListener("blur", this.onTargetBlur, true);
      this.boundEl = null;
    },
    setVisible(value) {
      if (this.disabled && value) return;
      if (!this.isControlled) {
        this.internalShow = value;
      }
      this.$emit("input", value);
      this.$emit("update:modelValue", value);
      this.$emit("update:show", value);
    },
    toggle() {
      this.setVisible(!this.isVisible);
    },
    onTargetClick() {
      if (!this.triggerList.includes("click")) return;
      this.toggle();
    },
    onTargetEnter() {
      this.setVisible(true);
    },
    onTargetLeave() {
      if (!this.triggerList.includes("hover")) return;
      this.setVisible(false);
    },
    onTargetFocus() {
      this.setVisible(true);
    },
    onTargetBlur() {
      if (this.triggerList.includes("click")) return;
      this.setVisible(false);
    },
    handleDocumentMouseDown(event) {
      if (!this.isVisible) return;
      if (!this.triggerList.includes("blur") && !this.triggerList.includes("click")) return;
      const popover = this.$refs.popover;
      if (popover && popover.contains(event.target)) return;
      if (this.boundEl && this.boundEl.contains(event.target)) return;
      this.setVisible(false);
    },
    handleHideAll(event) {
      if (!this.isVisible) return;
      if (event && this.id && event !== this.id) return;
      this.setVisible(false);
    },
    listenHideAll() {
      const events = window.ProcessMaker && window.ProcessMaker.events;
      if (events && typeof events.$on === "function") {
        events.$on(HIDE_EVENT, this.onHideAll);
      }
      if (this.$root && typeof this.$root.$on === "function") {
        this.$root.$on(HIDE_EVENT, this.onHideAll);
      }
    },
    unlistenHideAll() {
      const events = window.ProcessMaker && window.ProcessMaker.events;
      if (events && typeof events.$off === "function") {
        events.$off(HIDE_EVENT, this.onHideAll);
      }
      if (this.$root && typeof this.$root.$off === "function") {
        this.$root.$off(HIDE_EVENT, this.onHideAll);
      }
    },
    updatePosition() {
      const target = this.boundEl || this.resolveElement(this.target);
      const popover = this.$refs.popover;
      if (!target || !popover) return;
      const rect = target.getBoundingClientRect();
      const popoverRect = popover.getBoundingClientRect();
      const offset = this.offsetPx;
      const placement = this.placement || "bottom";
      let top = rect.bottom + offset;
      let left = rect.left;

      if (placement.startsWith("top")) {
        top = rect.top - popoverRect.height - offset;
      } else if (placement.startsWith("left")) {
        top = rect.top + rect.height / 2 - popoverRect.height / 2;
        left = rect.left - popoverRect.width - offset;
      } else if (placement.startsWith("right") && placement !== "auto") {
        top = rect.top + rect.height / 2 - popoverRect.height / 2;
        left = rect.right + offset;
      }

      if (placement === "bottom" || placement === "top" || placement === "auto") {
        left = rect.left + rect.width / 2 - popoverRect.width / 2;
      } else if (placement.endsWith("right") && (placement.startsWith("bottom") || placement.startsWith("top"))) {
        left = rect.right - popoverRect.width;
      } else if (placement.endsWith("left") && (placement.startsWith("bottom") || placement.startsWith("top"))) {
        left = rect.left;
      }

      const maxLeft = Math.max(8, window.innerWidth - popoverRect.width - 8);
      const maxTop = Math.max(8, window.innerHeight - popoverRect.height - 8);
      left = Math.min(Math.max(8, left), maxLeft);
      top = Math.min(Math.max(8, top), maxTop);

      this.popoverStyle = {
        position: "fixed",
        zIndex: 1060,
        display: "block",
        top: `${Math.round(top)}px`,
        left: `${Math.round(left)}px`
      };
    }
  }
};
</script>
