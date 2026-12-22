<template>
  <ul class="pagination" :class="sizeClass">
    <li class="page-item" :class="{ disabled: current <= 1 }">
      <a class="page-link" href="#" @click.prevent="go(current - 1)">&laquo;</a>
    </li>
    <li
      v-for="page in pages"
      :key="page"
      class="page-item"
      :class="{ active: page === current }"
    >
      <a class="page-link" href="#" @click.prevent="go(page)">{{ page }}</a>
    </li>
    <li class="page-item" :class="{ disabled: current >= totalPages }">
      <a class="page-link" href="#" @click.prevent="go(current + 1)">&raquo;</a>
    </li>
  </ul>
</template>

<script>
export default {
  name: "BPagination",
  props: {
    modelValue: { type: Number, default: undefined },
    value: { type: Number, default: 1 },
    totalRows: { type: Number, default: 0 },
    perPage: { type: Number, default: 10 },
    size: { type: String, default: null },
    align: { type: String, default: null }
  },
  emits: ["input", "update:modelValue", "change"],
  computed: {
    current() {
      return this.modelValue !== undefined ? this.modelValue : this.value;
    },
    totalPages() {
      return Math.max(1, Math.ceil(this.totalRows / this.perPage) || 1);
    },
    pages() {
      const pages = [];
      for (let i = 1; i <= this.totalPages; i += 1) pages.push(i);
      return pages;
    },
    sizeClass() {
      return {
        [`pagination-${this.size}`]: this.size,
        [`justify-content-${this.align}`]: this.align
      };
    }
  },
  methods: {
    go(page) {
      const next = Math.min(this.totalPages, Math.max(1, page));
      this.$emit("input", next);
      this.$emit("update:modelValue", next);
      this.$emit("change", next);
    }
  }
};
</script>
