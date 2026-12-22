<template>
  <b-card
    no-body
    class="position-absolute m-2 border-0 flex-grow-0 border-radius-13"
    :style="{top: position.y + 'px', left: position.x + 'px' }"
    v-show="isVisible"
    @mouseover="mouseOver"
    @mouseleave="mouseLeave"
  >
    <div class="d-flex card-styling">
      <div class="card-number">
        <div class="icon">{{ number }}</div>
      </div>
      <div class="p-3 card-documentation flex-grow-1 border">
        <div class="d-flex justify-content-between">
          <div class="mt-1 element-type d-flex align-items-center pr-3">
            <img v-show="iconType" 
              class="mr-1 bpmn-icon" 
              :src="iconType" 
              :alt="$t('BPMN icon')"
            >
            <span class="text-capitalize">
              {{ elementName }}
            </span>
          </div>
        </div>
        <div class="mt-1 element-title">{{ elementTitle }}</div>
        <div class="mb-2 pl-1 element-description text-justify" v-html="text" />
      </div>
    </div>
  </b-card>
</template>

<script>

import { escape as lodashEscape } from 'lodash';
import __asset_0 from './../../assets/documenting/action-by-email.svg';
import __asset_1 from './../../assets/documenting/bamboohr.svg';
import __asset_2 from './../../assets/documenting/data-connector.svg';
import __asset_3 from './../../assets/documenting/data-object.svg';
import __asset_4 from './../../assets/documenting/data-store.svg';
import __asset_5 from './../../assets/documenting/docusign.svg';
import __asset_6 from './../../assets/documenting/end-event.svg';
import __asset_7 from './../../assets/documenting/flowgenie.svg';
import __asset_8 from './../../assets/documenting/generic-gateway.svg';
import __asset_9 from './../../assets/documenting/github.svg';
import __asset_10 from './../../assets/documenting/idp.svg';
import __asset_11 from './../../assets/documenting/intermediate-event.svg';
import __asset_12 from './../../assets/documenting/pdf.svg';
import __asset_13 from './../../assets/documenting/pool.svg';
import __asset_14 from './../../assets/documenting/send-email.svg';
import __asset_15 from './../../assets/documenting/slack-notification.svg';
import __asset_16 from './../../assets/documenting/slack.svg';
import __asset_17 from './../../assets/documenting/start-event.svg';
import __asset_18 from './../../assets/documenting/table.svg';
import __asset_19 from './../../assets/documenting/task.svg';
import __asset_20 from './../../assets/documenting/text-annotation.svg';
import __asset_21 from './../../assets/documenting/gateway.svg';

export default {
  name: 'NodeDocumentation',
  data() {
    return {
      isVisible: false,
      text: '',
      number: 0,
      elementType: '',
      elementTitle: '',
      elementImplementation: '',
      elementCalledElement: '',
      elementConfig: '',
      position: {
        x: 0,
        y: 0,
      },
      event: null,
      actionsByEmailIcon: __asset_0,
      bamboohrIcon: __asset_1,
      dataConnectorIcon: __asset_2,
      dataObjectIcon: __asset_3,
      dataStoreIcon: __asset_4,
      docusignIcon: __asset_5,
      endEventIcon: __asset_6,
      flowgenieIcon: __asset_7,
      genericGatewayIcon: __asset_8,
      githubIcon: __asset_9,
      idpIcon: __asset_10,
      intermediateEventIcon: __asset_11,
      pdfIcon: __asset_12,
      poolIcon: __asset_13,
      sendEmailIcon: __asset_14,
      slackNotificationIcon: __asset_15,
      slackIcon: __asset_16,
      startEventIcon: __asset_17,
      tableIcon: __asset_18,
      taskIcon: __asset_19,
      textAnnotationIcon: __asset_20,
      gatewayIcon: __asset_21,
    };
  },
  methods: {
    safeString: (string) => {
      return lodashEscape(string.replace(/<\/[^>]+(>|$)/g, ''));
    },
    mouseOver() {
      window.ProcessMaker.EventBus.$emit('show-documentation', this.event);
    },
    mouseLeave() {
      window.ProcessMaker.EventBus.$emit('hide-documentation', this.event);
    },
    getImplementationIcon() {
      switch (this.elementImplementation) {
        case 'connector-send-email/processmaker-communication-email-send':
          return this.sendEmailIcon;
        case 'connector-slack/processmaker-communication-slack':
          return this.slackIcon;
        case 'package-decision-engine/decision-table':
          return this.tableIcon;
        case 'package-rpa/processmaker-communication-rpa':
          return this.taskIcon;
        case 'package-data-sources/data-source-task-service':
          return this.dataConnectorIcon;
        case 'package-ai/processmaker-ai-task':
        case 'package-ai/processmaker-ai-assistant':
          return this.flowgenieIcon;
        case 'connector-pdf-print/processmaker-communication-pdf-print':
          return this.pdfIcon;
        case 'connector-idp/processmaker-communication-idp':
          return this.idpIcon;
        default:
          return this.taskIcon;
      }
    },
    getCalledElementIcon() {
      if (this.elementCalledElement === 'ProcessId-DocuSignSendEnvelope') {
        return this.docusignIcon;
      }

      let parsedConfig = null;

      if (this.elementConfig) {
        parsedConfig = JSON.parse(this.elementConfig);  
      }
      
      if (parsedConfig?.options) {
        return this.actionsByEmailIcon;
      }

      return this.taskIcon;
    },
  },
  computed: {
    elementName() {
      if (this.elementCalledElement === 'ProcessId-DocuSignSendEnvelope') {
        return this.$t('DocuSign');
      }
      switch (this.elementImplementation) {
        case 'connector-send-email/processmaker-communication-email-send':
          return this.$t('Send Email Task');
        case 'connector-slack/processmaker-communication-slack':
          return this.$t('Slack Connector');
        case 'package-decision-engine/decision-table':
          return this.$t('Decision Table');
        case 'package-rpa/processmaker-communication-rpa':
          return this.$t('Communication RPA');
        case 'package-data-sources/data-source-task-service':
          return this.$t('Data Source');
        case 'package-ai/processmaker-ai-task':
        case 'package-ai/processmaker-ai-assistant':
          return this.$t('FlowGenie');
        case 'connector-pdf-print/processmaker-communication-pdf-print':
          return this.$t('PDF Connector');
        case 'connector-idp/processmaker-communication-idp':
          return this.$t('IDP Connector');
        default:
          return this.elementType.includes('Intermediate') 
            ? this.$t('Intermediate Event')
            : this.elementType.replace(/([A-Z])/g, ' $1').trim();
      }
    },
    iconType() {
      switch (this.elementType) {
        case 'StartEvent':
          return this.startEventIcon;
        case 'EndEvent':
          return this.endEventIcon;
        case 'IntermediateEvent':
        case 'IntermediateTimerEvent':
        case 'IntermediateCatchEvent':
        case 'IntermediateThrowEvent':
        case 'IntermediateMessageCatchEvent':
        case 'IntermediateMessageThrowEvent':
        case 'IntermediateConditionalCatchEvent':
          return this.intermediateEventIcon;
        case 'Task':
        case 'CallActivity':
          return this.getCalledElementIcon();
        case 'ServiceTask':
          return this.getImplementationIcon();
        case 'ScriptTask':
          return this.taskIcon;
        case 'ExclusiveGateway':
        case 'ParallelGateway':
        case 'InclusiveGateway':
        case 'EventBasedGateway':
          return this.gatewayIcon;
        case 'DataStoreReference':
          return this.dataStoreIcon;
        case 'DataObjectReference':
          return this.dataObjectIcon;
        default:
          return '';
      }
    },
  },
};
</script>

<style scoped>
.card-styling {
  min-height: 140px;
  min-width: 350px;
}
.border-radius-13 {
  border-radius: 13 !important;
}
.card-number {
  display: flex;
  background: #cdddee;
  width: 50px;
  justify-content: center;
  align-items: center;
  padding: 0 8px;
  gap: 10px;
  order: 0;
  border-radius: 10px 0 0 10px;
}
.icon {
  background: #1572c2;
  color: white;
  font-family: "Open Sans", sans-serif;
  font-size: 20px;
  font-weight: 700;
  width: 35px;
  height: 35px;
  align-items: center;
  text-align: center;
  vertical-align: middle;
  border-radius: 100%;
  padding-top: 2px;
}

.bpmn-icon {
  width: 1.25em;
}

.card-documentation {
  background: white;
  border-radius: 0 10px 10px 0;
}

.element-type {
  display: inline-block;
  height: 30px;
  text-align: left;
  font-family: "Open Sans", serif;
  font-style: normal;
  font-weight: 400;
  font-size: 15px;
  line-height: 20px;
  letter-spacing: -0.02em;
  color: #556271;
  padding: 4px 7px;
  gap: 8px;
  background: #ebeff4;
  border-radius: 4px;
}

.element-title {
  height: 36px;
  padding: 5px 0 0 5px;
  font-family: "Open Sans", serif;
  font-style: normal;
  font-weight: 700;
  font-size: 18px;
  line-height: 25px;
  letter-spacing: -0.02em;
  color: #556271;
  flex: none;
  order: 1;
  align-self: stretch;
  flex-grow: 0;
}

.element-description {
  font-family: "Open Sans", serif;
  font-style: normal;
  font-weight: 400;
  font-size: 15px;
  letter-spacing: -0.02em;
  color: #556271;
}
</style>
