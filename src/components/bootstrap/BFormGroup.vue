<template>
  <fieldset class="form-group" v-bind="$attrs">
    <legend v-if="label" class="col-form-label">{{ label }}</legend>
    <slot />
    <small v-if="description" class="form-text text-muted">{{ description }}</small>
  </fieldset>
</template>
<script>
export default {
  name: "BFormGroup",
  props: {
    label: { type: String, default: null },
    labelFor: { type: String, default: null },
    description: { type: String, default: null }
  }
};
</script>
