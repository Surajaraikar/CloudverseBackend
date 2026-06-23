import { registerEnumType } from '@nestjs/graphql'

export enum ScopeTypeEnum {
  TENANT = 'TENANT',
  DEPARTMENT = 'DEPARTMENT',
  RESOURCE_GROUP = 'RESOURCE_GROUP',
  PROVIDER = 'PROVIDER',
  ACCOUNT = 'ACCOUNT',
  BILLING_ACCOUNT = 'BILLING_ACCOUNT',
  REGION = 'REGION',
  AZ = 'AZ',
  CATEGORY = 'CATEGORY',
  PRODUCT = 'PRODUCT',
  CUSTOMER = 'CUSTOMER',
  ASSET = 'ASSET',
  TAG = 'TAG',
  COST_ANALYTIC_CATEGORY = 'COST_ANALYTIC_CATEGORY',
  PERSPECTIVE = 'PERSPECTIVE',
  PERSPECTIVE_TYPE = 'PERSPECTIVE_TYPE',
  PERSPECTIVE_CATEGORY = 'PERSPECTIVE_CATEGORY',
  PERSPECTIVES = 'PERSPECTIVES',
  PERSPECTIVE_ENTITY = 'PERSPECTIVE_ENTITY',
  ORGANIZATIONAL_PERSPECTIVE = 'ORGANIZATIONAL_PERSPECTIVE',
  ACCOUNT_TAG = 'ACCOUNT_TAG',
  SERVICES = 'SERVICE',
  BILLING_ENTITY = 'BILLING_ENTITY',
  PERSPECTIVE_HIERARCHY = 'PERSPECTIVE_HIERARCHY',
  DATE = 'DATE',
  ID = 'ID',

  // For Line Item Filter
  OPERATION = 'OPERATION',
  TYPE = 'TYPE',
  INTEGRATION_ID = 'INTEGRATION_ID',
}

registerEnumType(ScopeTypeEnum, {
  name: 'ScopeTypeEnum',
  description: undefined,
})

export const ScopeTypeColumn = {
  [ScopeTypeEnum.ACCOUNT]: 'integrationId',
  [ScopeTypeEnum.ASSET]: 'id',
  [ScopeTypeEnum.AZ]: 'zoneId',
  [ScopeTypeEnum.CATEGORY]: 'resourceTypeName',
  [ScopeTypeEnum.PROVIDER]: 'provider',
  [ScopeTypeEnum.REGION]: 'regionId',
  [ScopeTypeEnum.TENANT]: 'orgId',
}
