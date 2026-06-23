import { registerEnumType } from '@nestjs/graphql'

export enum SetupWizardIntegrationDataTypeEnum {
  TOTAL_ASSETS = 'TOTAL_ASSETS',
  RUNNING = 'RUNNING',
  ALERT_STOP = 'ALERT_STOP',
  TOTAL_COST = 'TOTAL_COST',
  TOTAL_MEMBER = 'TOTAL_MEMBER',
  TOTAL_PROJECT = 'TOTAL_PROJECT',
}

registerEnumType(SetupWizardIntegrationDataTypeEnum, {
  name: 'SetupWizardIntegrationDataTypeEnum',
})
