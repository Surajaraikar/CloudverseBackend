import { AssetUsageUnit } from '@common/enums/asset.enum'

export type AssetFinancialAttribule = {
  resourceDataId?: number
  trueCost: number
  onDemandCost: number
  usageQuantity: number
  usageUnit: AssetUsageUnit
}
