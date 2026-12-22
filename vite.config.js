import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve, dirname } from 'path';
import { viteCommonjs } from '@originjs/vite-plugin-commonjs';
import { readFileSync } from 'fs';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const libraryName = 'Modeler';

function bpmnlintPlugin() {
  const compileConfig = require('bpmnlint/lib/support/compile-config');
  return {
    name: 'bpmnlint-compile',
    async transform(code, id) {
      if (!id.includes('.bpmnlintrc')) {
        return null;
      }
      const config = JSON.parse(code);
      const compiled = await compileConfig(config);
      return {
        code: compiled,
        map: null,
      };
    },
  };
}

function svgInlinePlugin() {
  return {
    name: 'svg-inline-loader',
    enforce: 'pre',
    load(id) {
      const cleanId = id.split('?')[0];
      // Legacy webpack svg-inline-loader prefix
      if (id.includes('svg-inline-loader')) {
        const filePath = id.replace(/^.*!/, '').split('?')[0];
        try {
          const svg = readFileSync(filePath, 'utf-8');
          return `export default ${JSON.stringify(svg)};`;
        } catch (e) {
          return null;
        }
      }
      // Default: import SVGs as inline strings (for InlineSvg / Joint icons).
      // Use `?url` when a URL is required.
      if (
        cleanId.endsWith('.svg') &&
        !id.includes('?url') &&
        !id.includes('?raw')
      ) {
        try {
          const svg = readFileSync(cleanId, 'utf-8');
          return `export default ${JSON.stringify(svg)};`;
        } catch (e) {
          return null;
        }
      }
      return null;
    },
  };
}

export default defineConfig({
  define: {
    'process.env': {},
    __VUE_OPTIONS_API__: true,
    __VUE_PROD_DEVTOOLS__: false,
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
  },
  plugins: [vue(), viteCommonjs(), bpmnlintPlugin(), svgInlinePlugin()],
  resolve: {
    alias: [
      { find: '@', replacement: resolve(__dirname, 'src') },
      { find: 'vue', replacement: 'vue/dist/vue.esm-bundler.js' },
      {
        find: 'vue-inline-svg',
        replacement: resolve(__dirname, 'src/components/common/InlineSvg.vue'),
      },
      {
        find: /^!!svg-inline-loader!(.*)$/,
        replacement: '$1',
        customResolver(source) {
          return this.resolve(source, undefined, { skipSelf: true });
        },
      },
    ],
    extensions: ['.mjs', '.js', '.vue', '.json'],
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @import "${resolve(__dirname, 'src/assets/scss/settings/_settings.variables.scss').replace(/\\/g, '/')}";
          @import "${resolve(__dirname, 'src/assets/scss/tools/_tools.chevron.scss').replace(/\\/g, '/')}";
        `,
        includePaths: [
          resolve(__dirname, 'src'),
          resolve(__dirname, 'node_modules'),
        ],
      },
    },
  },
  optimizeDeps: {
    include: ['vue', 'vuex', 'lodash', 'jointjs', 'bpmn-moddle'],
  },
  build: {
    sourcemap: true,
    cssCodeSplit: false,
    lib: {
      entry: resolve(__dirname, 'src/components/nodes/index.js'),
      name: libraryName,
      fileName: (format) => `modeler.${format}.js`,
    },
    rollupOptions: {
      external: [
        'vue',
        'vuex',
        'lodash',
        'jointjs',
        'i18next',
        'luxon',
        'bpmn-moddle',
        '@processmaker/screen-builder',
        '@processmaker/vue-form-elements',
        '@fortawesome/fontawesome-svg-core',
        '@fortawesome/vue-fontawesome',
        '@fortawesome/free-solid-svg-icons',
        '@fortawesome/free-brands-svg-icons',
        '@fortawesome/fontawesome-free',
      ],
      output: {
        exports: 'named',
        assetFileNames: 'modeler.[ext]',
        globals: {
          vue: 'Vue',
          vuex: 'Vuex',
          lodash: 'lodash',
          jointjs: 'joint',
          i18next: 'i18next',
          luxon: 'luxon',
          'bpmn-moddle': 'BpmnModdle',
          '@processmaker/screen-builder': 'VueFormBuilder',
          '@processmaker/vue-form-elements': 'VueFormElements',
          '@fortawesome/fontawesome-svg-core': 'fontawesomeSvgCore',
          '@fortawesome/vue-fontawesome': 'vueFontawesome',
          '@fortawesome/free-solid-svg-icons': 'freeSolidSvgIcons',
          '@fortawesome/free-brands-svg-icons': 'freeBrandsSvgIcons',
        },
      },
    },
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
    fs: {
      allow: [resolve(__dirname, '..')],
    },
  },
});
