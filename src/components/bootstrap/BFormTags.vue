<template>
  <div class="b-form-tags form-control" :class="{ 'is-invalid': state === false, disabled }">
    <span v-for="(tag, index) in tags" :key="`${tag}-${index}`" class="b-form-tag badge">
      {{ tag }}
      <button v-if="!disabled" type="button" class="b-form-tag-remove" :aria-label="tag" @click="remove(index)">×</button>
    </span>
    <input
      v-model="draft"
      class="b-form-tags-input"
      :placeholder="tags.length ? '' : placeholder"
      :disabled="disabled"
      @keydown.enter.prevent="commit"
      @keydown.,.prevent="commit"
      @blur="commit"
    >
  </div>
</template>

<script>
export default {
  name: "BFormTags",
  props: {
    modelValue: { default: undefined },
    value: { default: () => [] },
    state: { default: null },
    placeholder: { type: String, default: "" },
    disabled: { type: Boolean, default: false },
    separator: { type: [String, Array], default: "," }
  },
  data() {
    return { draft: "" };
  },
  computed: {
    tags() {
      const source = this.modelValue !== undefined ? this.modelValue : this.value;
      return Array.isArray(source) ? source : [];
    }
  },
  methods: {
    commit() {
      const next = this.draft.split(this.separator instanceof Array ? new RegExp(this.separator.map((item) => item.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")) : this.separator)
        .map((item) => item.trim())
        .filter(Boolean);
      if (!next.length) {
        return;
      }
      this.emitTags(this.tags.concat(next.filter((item) => !this.tags.includes(item))));
      this.draft = "";
    },
    remove(index) {
      const next = this.tags.slice();
      next.splice(index, 1);
      this.emitTags(next);
    },
    emitTags(next) {
      this.$emit("input", next);
      this.$emit("update:modelValue", next);
    }
  }
};
</script>
