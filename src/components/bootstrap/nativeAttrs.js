/**
 * Filter $attrs down to values safe for native DOM attributes.
 * Vue 3 throws if an object/array is passed to setAttribute.
 * class/style and Screen Builder inspector context attrs are excluded so they
 * do not break form-check / form-control layout on the inner input.
 */
const SKIP = new Set([
  "class",
  "style",
  "field-name",
  "fieldName",
  "field-accordion",
  "fieldAccordion",
  "screen-type",
  "screenType",
  "current-page",
  "currentPage",
  "builder",
  "form-config",
  "formConfig",
  "selected-control",
  "selectedControl"
]);

export default function nativeAttrs(attrs = {}) {
  return Object.fromEntries(
    Object.entries(attrs).filter(([key, value]) => {
      if (key.slice(0, 2) === "on" || SKIP.has(key)) {
        return false;
      }
      const type = typeof value;
      return (
        type === "string" ||
        type === "number" ||
        type === "boolean" ||
        value == null
      );
    })
  );
}
