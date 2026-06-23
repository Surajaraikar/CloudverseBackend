import { ResourceDrilldownTypeEnum } from '@common/constants/resource-drilldown-seed.constant'
import { CloudProvider } from '@prisma/client'

export type ProductCostDailyEntity = {
  productId: number
  resourceDrilldownType?: ResourceDrilldownTypeEnum
  resourceDrilldownId?: number
  provider: CloudProvider
  date: Date
  cost: number
  onDemandCost: number
  tax?: number
}

export type CostProductEntity = {
  productId: number
  date: Date
  cost: number
  onDemandCost: number
}
