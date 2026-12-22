import { createApp, markRaw } from 'vue';
import i18next from 'i18next';
import ModelerApp from './ModelerApp.vue';
import './setup/initialLoad';
import translations from '@/setup/translations.json';
import 'bootstrap/dist/css/bootstrap.css';
import '@/assets/scss/buttons.scss';
import ScreenBuilder, { renderer as screenBuilderRenderer } from '@processmaker/screen-builder';
import Multiselect from '@/components/common/Vue3Multiselect.vue';
import '@processmaker/vue-multiselect/dist/vue-multiselect.min.css';
import { installBootstrap, vBTooltip } from '@/components/bootstrap';
import EllipsisMenu from '@/components/common/EllipsisMenu.vue';

import '@fortawesome/fontawesome-free/css/all.min.css';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { library } from '@fortawesome/fontawesome-svg-core';
import { faBoundaryEvent } from '@/components/crown/crownButtons/icons';

library.add(faBoundaryEvent);

i18next.init({
  lng: 'en',
  resources: { en: { translation: translations } },
});

const app = createApp(ModelerApp);

app.config.globalProperties.$t = (key, ...args) => i18next.t(key, ...args) || key;
app.config.productionTip = false;

installBootstrap(app);
app.use(ScreenBuilder);
// Screen Builder reinstalls its Bootstrap shims; restore the modeler ones so
// switches, modals, and icon buttons keep the intended styles.
installBootstrap(app);
// screen-builder re-registers v-b-tooltip with a Vue 2-style hook that breaks on update
app.directive('b-tooltip', vBTooltip);
// screen-builder unique-id directives still read vnode.context.$options (Vue 2)
const uniqueIdAttrs = [
  'aria-activedescendant',
  'aria-controls',
  'aria-describedby',
  'aria-flowto',
  'aria-labelledby',
  'aria-owns',
  'for',
  'form',
  'id',
];
const uniqueIdMap = new Map();
let uniqueIdSeq = 0;
function resolveUniqueId(value) {
  if (value == null || value === '') {
    return '';
  }
  const key = String(value);
  if (!uniqueIdMap.has(key)) {
    uniqueIdSeq += 1;
    uniqueIdMap.set(key, `${key}-${uniqueIdSeq}`);
  }
  return uniqueIdMap.get(key);
}
function applyUniqueId(el, binding, attr) {
  const id = resolveUniqueId(binding.value);
  if (id) {
    el.setAttribute(attr, id);
  } else {
    el.removeAttribute(attr);
  }
}
function uniqueIdDirective(attr) {
  return {
    mounted(el, binding) {
      applyUniqueId(el, binding, attr);
    },
    updated(el, binding) {
      applyUniqueId(el, binding, attr);
    },
  };
}
uniqueIdAttrs.forEach((attr) => {
  app.directive(`uni-${attr}`, uniqueIdDirective(attr));
});
function patchLocalUniqueIdDirectives(target, seen = new Set()) {
  if (!target || typeof target !== 'object' || seen.has(target)) {
    return;
  }
  seen.add(target);
  if (target.directives) {
    uniqueIdAttrs.forEach((attr) => {
      const name = `uni-${attr}`;
      if (target.directives[name]) {
        target.directives[name] = uniqueIdDirective(attr);
      }
    });
  }
  (target.mixins || []).forEach((mixin) => patchLocalUniqueIdDirectives(mixin, seen));
  if (target.components) {
    Object.values(target.components).forEach((child) => patchLocalUniqueIdDirectives(child, seen));
  }
}
Object.values(app._context.components).forEach((comp) => patchLocalUniqueIdDirectives(comp));
if (screenBuilderRenderer?.FormText) {
  app.component('FormText', markRaw(screenBuilderRenderer.FormText));
}
app.component('font-awesome-icon', FontAwesomeIcon);
app.component('Multiselect', Multiselect);
app.component('EllipsisMenu', EllipsisMenu);

app.mount('#modeler-app');
