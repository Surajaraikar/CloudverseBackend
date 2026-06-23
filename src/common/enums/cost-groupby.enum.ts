import { registerEnumType } from '@nestjs/graphql'

export enum CostGroupByEnum {
  INTEGRATION_ID = 'integrationId',
  PROVIDER = 'provider',
  REGION_NAME = 'regionName',
  ZONE_ID = 'zoneId',
  DEPARTMENT = 'department',
  RESOURCE_ID = 'resourceId',
  RESOURCE_TYPE = 'resourceType',
}

export enum CostGranularityEnum {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  YEARLY = 'yearly',
  HALF_YEAR = 'half_year',
}

export enum AnomalyGranularityEnum {
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
}

export enum CostTypeEnum {
  TENANT = 'tenant',
  PRODUCT = 'product',
}

registerEnumType(CostGroupByEnum, { name: 'CostGroupByEnum' })
registerEnumType(CostGranularityEnum, { name: 'CostGranularityEnum' })
registerEnumType(AnomalyGranularityEnum, { name: 'AnomalyGranularityEnum' })
registerEnumType(CostTypeEnum, { name: 'CostTypeEnum' })
