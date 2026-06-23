import { registerEnumType } from '@nestjs/graphql'

export enum ThresholdType {
  Idle = 'Idle',
  IdlePaaS = 'IdlePaaS',
  Underutilised = 'Underutilised',
  UnderutilizedPaaS = 'UnderutilizedPaaS',
  UnderutilizedIaaS = 'UnderutilizedIaaS',
  PurchasePlanning = 'PurchasePlanning',
  BigQuery = 'BigQuery',
  AzureAppService = 'AzureAppService',
  Spot = 'Spot',
}

registerEnumType(ThresholdType, {
  name: 'ThresholdType',
  description: undefined,
})
