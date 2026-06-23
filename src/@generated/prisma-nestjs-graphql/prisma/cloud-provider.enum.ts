import { registerEnumType } from '@nestjs/graphql'

export enum CloudProvider {
  AWS = 'AWS',
  GCP = 'GCP',
  DO = 'DO',
  AZURE = 'AZURE',
  ALC = 'ALC',
  TCC = 'TCC',
  HUAWEI = 'HUAWEI',
  HUAWEI_EU = 'HUAWEI_EU',
  DATABRICKS = 'DATABRICKS',
  ORACLE = 'ORACLE',
  DATADOG = 'DATADOG',
}

registerEnumType(CloudProvider, {
  name: 'CloudProvider',
  description: undefined,
})
