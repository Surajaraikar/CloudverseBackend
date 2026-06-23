import { registerEnumType } from '@nestjs/graphql'

export enum CustomCloudProvider {
  AWS = 'AWS',
  GCP = 'GCP',
  DO = 'DO',
  AZURE = 'AZURE',
  ALC = 'ALC',
  TCC = 'TCC',
  HUAWEI = 'HUAWEI',
  DATABRICKS = 'DATABRICKS',
  ORACLE = 'ORACLE',
  ALL_PROVIDERS = 'ALL_PROVIDERS',
}

registerEnumType(CustomCloudProvider, {
  name: 'CustomCloudProvider',
  description: undefined,
})
