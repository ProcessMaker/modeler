import BButton from "./BButton.vue";
import BCollapse from "./BCollapse.vue";
import BModal from "./BModal.vue";
import BFormTags from "./BFormTags.vue";
import BFormInvalidFeedback from "./BFormInvalidFeedback.vue";
import BFormInput from "./BFormInput.vue";
import BFormSelect from "./BFormSelect.vue";
import BFormCheckbox from "./BFormCheckbox.vue";
import BFormCheckboxGroup from "./BFormCheckboxGroup.vue";
import BFormTextarea from "./BFormTextarea.vue";
import BFormRadio from "./BFormRadio.vue";
import BFormGroup from "./BFormGroup.vue";
import BFormText from "./BFormText.vue";
import BCol from "./BCol.vue";
import BRow from "./BRow.vue";
import BCard from "./BCard.vue";
import BCardBody from "./BCardBody.vue";
import BCardHeader from "./BCardHeader.vue";
import BCardFooter from "./BCardFooter.vue";
import BCardText from "./BCardText.vue";
import BCardGroup from "./BCardGroup.vue";
import BDropdown from "./BDropdown.vue";
import BDropdownItem from "./BDropdownItem.vue";
import BDropdownDivider from "./BDropdownDivider.vue";
import BBadge from "./BBadge.vue";
import BAlert from "./BAlert.vue";
import BTabs from "./BTabs.vue";
import BTab from "./BTab.vue";
import BTable from "./BTable.vue";
import BPagination from "./BPagination.vue";
import BSpinner from "./BSpinner.vue";
import BOverlay from "./BOverlay.vue";
import BInputGroup from "./BInputGroup.vue";
import BInputGroupPrepend from "./BInputGroupPrepend.vue";
import BInputGroupAppend from "./BInputGroupAppend.vue";
import BLink from "./BLink.vue";
import BListGroup from "./BListGroup.vue";
import BListGroupItem from "./BListGroupItem.vue";
import BTooltip from "./BTooltip.vue";
import BContainer from "./BContainer.vue";
import BButtonGroup from "./BButtonGroup.vue";
import BButtonToolbar from "./BButtonToolbar.vue";
import BEmbed from "./BEmbed.vue";
import BIcon from "./BIcon.vue";
import BPopover from "./BPopover.vue";
import BAvatarGroup from "./BAvatarGroup.vue";
import BFormFile from "./BFormFile.vue";
import vBToggle from "./vBToggle";
import vBPopover from "./vBPopover";
import vBTooltip from "./vBTooltip";
import vBModal from "./vBModal";
import { bvModal } from "./modalRegistry";

export const bootstrapComponents = {
  "b-button": BButton,
  "b-btn": BButton,
  "b-collapse": BCollapse,
  "b-modal": BModal,
  "b-form-tags": BFormTags,
  "b-form-invalid-feedback": BFormInvalidFeedback,
  "b-form-input": BFormInput,
  "b-form-select": BFormSelect,
  "b-form-checkbox": BFormCheckbox,
  "b-form-checkbox-group": BFormCheckboxGroup,
  "b-form-textarea": BFormTextarea,
  "b-form-radio": BFormRadio,
  "b-form-group": BFormGroup,
  "b-form-text": BFormText,
  "b-col": BCol,
  "b-row": BRow,
  "b-card": BCard,
  "b-card-body": BCardBody,
  "b-card-header": BCardHeader,
  "b-card-footer": BCardFooter,
  "b-card-text": BCardText,
  "b-card-group": BCardGroup,
  "b-dropdown": BDropdown,
  "b-dropdown-item": BDropdownItem,
  "b-dropdown-divider": BDropdownDivider,
  "b-badge": BBadge,
  "b-alert": BAlert,
  "b-tabs": BTabs,
  "b-tab": BTab,
  "b-table": BTable,
  "b-pagination": BPagination,
  "b-spinner": BSpinner,
  "b-overlay": BOverlay,
  "b-input-group": BInputGroup,
  "b-input-group-prepend": BInputGroupPrepend,
  "b-input-group-append": BInputGroupAppend,
  "b-link": BLink,
  "b-list-group": BListGroup,
  "b-list-group-item": BListGroupItem,
  "b-tooltip": BTooltip,
  "b-container": BContainer,
  "b-button-group": BButtonGroup,
  "b-button-toolbar": BButtonToolbar,
  "b-embed": BEmbed,
  "b-icon": BIcon,
  "b-popover": BPopover,
  "b-avatar-group": BAvatarGroup,
  "b-form-file": BFormFile,
  "b-input": BFormInput
};

export function installBootstrap(app) {
  Object.keys(bootstrapComponents).forEach((name) => {
    app.component(name, bootstrapComponents[name]);
  });
  app.directive("b-toggle", vBToggle);
  app.directive("b-popover", vBPopover);
  app.directive("b-tooltip", vBTooltip);
  app.directive("b-modal", vBModal);
  app.config.globalProperties.$bvModal = bvModal;
}

export { bvModal, vBToggle, vBPopover, vBTooltip, vBModal };
export default { install: installBootstrap };


