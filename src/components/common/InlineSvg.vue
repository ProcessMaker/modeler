<template>
  <img
    v-if="urlSrc"
    :src="urlSrc"
    alt=""
    class="pm-inline-svg"
    v-bind="$attrs"
  >
  <svg
    v-else-if="parsed"
    v-bind="svgAttrs"
    v-html="parsed.inner"
  />
</template>

<script>
function isSvgMarkup(src) {
  return typeof src === 'string' && src.trim().startsWith('<svg');
}

function isUrl(src) {
  if (!src || typeof src !== 'string' || isSvgMarkup(src)) {
    return false;
  }
  return (
    src.startsWith('/')
    || src.startsWith('http://')
    || src.startsWith('https://')
    || src.startsWith('data:')
    || /\.svg(\?|$)/i.test(src)
  );
}

function parseSvg(src) {
  const doc = new DOMParser().parseFromString(src.trim(), 'image/svg+xml');
  if (doc.querySelector('parsererror')) {
    return null;
  }
  const svg = doc.querySelector('svg');
  if (!svg) {
    return null;
  }
  const attrs = {};
  for (const attr of svg.attributes) {
    attrs[attr.name] = attr.value;
  }
  return {
    attrs,
    inner: svg.innerHTML,
    hasFill: /\bfill=/.test(src),
    hasStyle: Boolean(attrs.style),
  };
}

export default {
  name: 'InlineSvg',
  inheritAttrs: false,
  props: {
    src: {
      type: String,
      required: true,
    },
  },
  computed: {
    urlSrc() {
      return isUrl(this.src) ? this.src : null;
    },
    parsed() {
      if (!isSvgMarkup(this.src)) {
        return null;
      }
      return parseSvg(this.src);
    },
    svgAttrs() {
      if (!this.parsed) {
        return {};
      }
      const merged = {
        ...this.parsed.attrs,
        ...this.$attrs,
        class: [this.parsed.attrs.class, this.$attrs.class, 'pm-inline-svg'],
      };
      if (!this.parsed.hasFill && !this.parsed.hasStyle && merged.fill == null) {
        merged.fill = 'currentColor';
      }
      return merged;
    },
  },
};
</script>

<style>
svg.pm-inline-svg,
img.pm-inline-svg {
  display: inline-block;
  flex-shrink: 0;
  vertical-align: middle;
  overflow: visible;
}

img.pm-inline-svg {
  object-fit: contain;
}
</style>
