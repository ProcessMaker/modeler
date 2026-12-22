<template>
  <div class="table-responsive">
    <table class="table" :class="tableClass">
      <thead>
        <tr>
          <th v-for="field in normalizedFields" :key="field.key">
            <slot :name="`head(${field.key})`" :label="field.label">
              {{ field.label }}
            </slot>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, rowIndex) in resolvedItems" :key="rowIndex">
          <td v-for="field in normalizedFields" :key="field.key">
            <slot
              :name="`cell(${field.key})`"
              :value="item[field.key]"
              :item="item"
              :index="rowIndex"
              :field="field"
            >
              {{ item[field.key] }}
            </slot>
          </td>
        </tr>
        <tr v-if="!resolvedItems.length">
          <td :colspan="normalizedFields.length" class="text-center text-muted">
            <slot name="empty">No data</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: "BTable",
  props: {
    items: { type: [Array, Function], default: () => [] },
    fields: { type: Array, default: () => [] },
    currentPage: { type: Number, default: 1 },
    perPage: { type: Number, default: 0 },
    sortBy: { type: String, default: "" },
    sortDesc: { type: Boolean, default: false },
    filter: { type: [String, Object, Array], default: "" },
    striped: { type: Boolean, default: false },
    hover: { type: Boolean, default: false },
    small: { type: Boolean, default: false },
    bordered: { type: Boolean, default: false },
    borderless: { type: Boolean, default: false },
    responsive: { type: [Boolean, String], default: false },
    selectable: { type: Boolean, default: false },
    selectMode: { type: String, default: "multi" }
  },
  data() {
    return {
      providerItems: [],
    };
  },
  computed: {
    resolvedItems() {
      return typeof this.items === "function" ? this.providerItems : this.items;
    },
    normalizedFields() {
      return (this.fields || []).map((field) => {
        if (typeof field === "string") {
          return { key: field, label: field };
        }
        return {
          key: field.key,
          label: field.label || field.key,
          ...field
        };
      });
    },
    tableClass() {
      return {
        "table-striped": this.striped,
        "table-hover": this.hover,
        "table-sm": this.small,
        "table-bordered": this.bordered,
        "table-borderless": this.borderless
      };
    }
  },
  watch: {
    items: {
      handler() {
        this.loadItems();
      },
      immediate: true,
    },
    currentPage: "loadItems",
    perPage: "loadItems",
    sortBy: "loadItems",
    sortDesc: "loadItems",
    filter: "loadItems",
  },
  methods: {
    loadItems() {
      if (typeof this.items !== "function") {
        this.providerItems = [];
        return;
      }

      const context = {
        currentPage: this.currentPage,
        perPage: this.perPage,
        filter: this.filter,
        sortBy: this.sortBy,
        sortDesc: this.sortDesc,
      };
      const callback = (items) => {
        this.providerItems = Array.isArray(items) ? items : [];
      };
      const providerOwner = this.$parent || this;
      const result = this.items.call(providerOwner, context, callback);

      if (result && typeof result.then === "function") {
        result.then((items) => callback(items));
      } else if (Array.isArray(result)) {
        callback(result);
      }
    },
    refresh() {
      this.loadItems();
    },
  },
};
</script>
