<template>
  <div :class="colClass" v-bind="$attrs">
    <slot />
  </div>
</template>

<script>
function colClasses(prefix, value) {
  if (value === true || value === "") return prefix;
  if (value === false || value == null) return null;
  if (typeof value === "object") {
    const out = [];
    if (value.span != null) out.push(`${prefix}-${value.span}`);
    if (value.offset != null) out.push(`offset-${value.offset}`);
    if (value.order != null) out.push(`order-${value.order}`);
    return out;
  }
  return `${prefix}-${value}`;
}

export default {
  name: "BCol",
  inheritAttrs: false,
  props: {
    cols: { type: [String, Number, Boolean, Object], default: null },
    sm: { type: [String, Number, Boolean, Object], default: null },
    md: { type: [String, Number, Boolean, Object], default: null },
    lg: { type: [String, Number, Boolean, Object], default: null },
    xl: { type: [String, Number, Boolean, Object], default: null },
    alignSelf: { type: String, default: null },
    offset: { type: [String, Number], default: null },
    order: { type: [String, Number], default: null }
  },
  computed: {
    colClass() {
      const classes = ["col"];
      if (this.cols != null) {
        classes.pop();
        classes.push(colClasses("col", this.cols));
      }
      ["sm", "md", "lg", "xl"].forEach((bp) => {
        if (this[bp] != null) classes.push(colClasses(`col-${bp}`, this[bp]));
      });
      if (this.offset != null) classes.push(`offset-${this.offset}`);
      if (this.order != null) classes.push(`order-${this.order}`);
      if (this.alignSelf) classes.push(`align-self-${this.alignSelf}`);
      return classes.flat().filter(Boolean);
    }
  }
};
</script>
