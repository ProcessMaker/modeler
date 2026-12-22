<template>
  <teleport to="body">
    <div v-if="isVisible" class="pm-modal-root">
      <div
        :id="id"
        class="modal fade show d-block"
        role="dialog"
        tabindex="-1"
        @keydown.esc="onEsc"
      >
        <div class="modal-dialog" :class="dialogClass" role="document">
          <div class="modal-content">
            <div v-if="!hideHeader" class="modal-header">
              <slot name="modal-header">
                <h5 class="modal-title">
                  <slot name="modal-title">{{ title }}</slot>
                </h5>
                <button
                  v-if="!hideHeaderClose"
                  type="button"
                  class="close"
                  aria-label="Close"
                  @click="close"
                >
                  <span aria-hidden="true">&times;</span>
                </button>
              </slot>
            </div>
            <div class="modal-body">
              <slot />
            </div>
            <div v-if="!hideFooter" class="modal-footer">
              <slot name="modal-footer">
                <button
                  v-if="!okOnly"
                  type="button"
                  class="btn"
                  :class="`btn-${cancelVariant}`"
                  @click="cancel"
                >
                  {{ cancelTitle }}
                </button>
                <button
                  type="button"
                  class="btn"
                  :class="`btn-${okVariant}`"
                  :disabled="okDisabled"
                  @click="ok"
                >
                  {{ okTitle }}
                </button>
              </slot>
            </div>
          </div>
        </div>
      </div>
      <div class="modal-backdrop fade show" @click="onBackdrop" />
    </div>
  </teleport>
</template>

<script>
import { registerModal, unregisterModal } from "./modalRegistry";

export default {
  name: "BModal",
  props: {
    id: { type: String, default: null },
    modelValue: { type: Boolean, default: undefined },
    value: { type: Boolean, default: undefined },
    visible: { type: Boolean, default: undefined },
    title: { type: String, default: "" },
    size: { type: String, default: null },
    centered: { type: Boolean, default: false },
    scrollable: { type: Boolean, default: false },
    hideHeader: { type: Boolean, default: false },
    hideFooter: { type: Boolean, default: false },
    hideHeaderClose: { type: Boolean, default: false },
    noCloseOnBackdrop: { type: Boolean, default: false },
    noCloseOnEsc: { type: Boolean, default: false },
    okTitle: { type: String, default: "OK" },
    cancelTitle: { type: String, default: "Cancel" },
    okVariant: { type: String, default: "primary" },
    cancelVariant: { type: String, default: "secondary" },
    okOnly: { type: Boolean, default: false },
    okDisabled: { type: Boolean, default: false },
    lazy: { type: Boolean, default: false }
  },
  emits: [
    "update:modelValue",
    "update:show",
    "update:visible",
    "input",
    "change",
    "ok",
    "cancel",
    "close",
    "hide",
    "hidden",
    "show",
    "shown"
  ],
  data() {
    return {
      internalShow: false
    };
  },
  computed: {
    controlled() {
      return (
        this.modelValue !== undefined ||
        this.value !== undefined ||
        this.visible !== undefined
      );
    },
    isVisible() {
      if (this.modelValue !== undefined) return this.modelValue;
      if (this.value !== undefined) return this.value;
      if (this.visible !== undefined) return this.visible;
      return this.internalShow;
    },
    dialogClass() {
      return {
        [`modal-${this.size}`]: Boolean(this.size),
        "modal-dialog-centered": this.centered,
        "modal-dialog-scrollable": this.scrollable
      };
    }
  },
  watch: {
    isVisible: {
      immediate: true,
      handler(value) {
        if (typeof document === "undefined") {
          return;
        }
        document.body.classList.toggle("modal-open", value);
        if (value) {
          this.$emit("show");
          this.$emit("shown");
        } else {
          this.$emit("hide");
          this.$emit("hidden");
        }
      }
    }
  },
  mounted() {
    if (this.id) {
      registerModal(this.id, this);
    }
  },
  beforeUnmount() {
    if (this.id) {
      unregisterModal(this.id);
    }
    if (typeof document !== "undefined") {
      document.body.classList.remove("modal-open");
    }
  },
  methods: {
    open() {
      this.setVisible(true);
    },
    show() {
      this.open();
    },
    close() {
      this.setVisible(false);
      this.$emit("close");
    },
    hide() {
      this.close();
    },
    setVisible(value) {
      this.internalShow = value;
      this.$emit("update:modelValue", value);
      this.$emit("update:show", value);
      this.$emit("update:visible", value);
      this.$emit("input", value);
      this.$emit("change", value);
    },
    onBackdrop() {
      if (!this.noCloseOnBackdrop) {
        this.cancel();
      }
    },
    onEsc() {
      if (!this.noCloseOnEsc) {
        this.cancel();
      }
    },
    ok(event) {
      this.$emit("ok", event);
      if (!event || !event.defaultPrevented) {
        this.setVisible(false);
      }
    },
    cancel(event) {
      this.$emit("cancel", event);
      this.setVisible(false);
    }
  }
};
</script>
