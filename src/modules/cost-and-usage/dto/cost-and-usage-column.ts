import { CostAndUsageLineItemColumn } from '../../../common/enums/cost-and-usage-lineitem-column.enum'
import { ScopeTypeEnum } from '../../../common/enums/scope-type.enum'
import { COST_AND_USAGE_TABLE_MAPPING } from '../constants/cost-and-usage.constant'

export type CostAndUsageColumnType = {
  [key in keyof typeof CostAndUsageLineItemColumn]: string
}

export type CostAndUsageColumnMappingType = {
  [key in keyof typeof COST_AND_USAGE_TABLE_MAPPING]: CostAndUsageColumnType
}

export type CostAndUsageConditionColumnType = {
  [ScopeTypeEnum.ID]: string
  [ScopeTypeEnum.PROVIDER]: string
  [ScopeTypeEnum.ACCOUNT]: string
  [ScopeTypeEnum.TAG]: string
  [ScopeTypeEnum.REGION]: string
  [ScopeTypeEnum.DATE]: string
  [ScopeTypeEnum.BILLING_ACCOUNT]: string
  [ScopeTypeEnum.CATEGORY]: string

  // Optional for each provider
  [ScopeTypeEnum.RESOURCE_GROUP]?: string // AZURE
}

export type CostAndUsageConditionColumnMappingType = {
  [key in keyof typeof COST_AND_USAGE_TABLE_MAPPING]: CostAndUsageConditionColumnType
}
