export default {
  methods: {
    isInlineSvg(icon) {
      return typeof icon === 'string' && icon.trim().startsWith('<svg');
    },
    containsSvg(icon) {
      if (typeof icon !== 'string') {
        return false;
      }
      if (this.isInlineSvg(icon)) {
        return true;
      }
      // Regular expression to match a URL pattern
      const urlPattern = /^(https?:\/\/)?([\w-]+(\.[\w-]+)+)(\/[\w@?^=%&:/~+#-]*)*$/;

      // Regular expression to check if the string contains '.svg'
      const svgPattern = /\.svg/;

      // Check if the variable is a URL or contains '.svg'
      return urlPattern.test(icon) || svgPattern.test(icon);
    },
  },
};
